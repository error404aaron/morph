/**
 * v9.1 sky and atmosphere. An environment layer around the plate, kept apart from the simulation: it reads only the
 * camera, the style's key light and its own settings.
 *
 * World space here is the renderer's: X right, Y up (the simulation's "down" is -Y), Z toward the viewer. The plate is
 * a vertical slab standing in open air; the sun is the style's key light, so the sky agrees with the light on matter.
 *
 * Cost model (v8 lesson: bake, don't compute per pixel): the sky is evaluated only when its inputs change, into a
 * small RGBM cube. Per frame the backdrop costs one cube fetch per uncovered pixel plus a sun-disc test; with the
 * environment part on, the sky also replaces the studio's dark surroundings inside the existing v8 reflection cube
 * (baked on change, so reflections still cost one fetch). Nothing here is compiled in while v9 effects are off.
 */

/** v9 effects (bit mask). 0 = the v8 image exactly: no v9 code is compiled in. */
export const FX9 = { sky: 1, skyEnv: 2, skyGlow: 4, terrain: 8, ground: 16, rain: 32, snow: 64 } as const;

/** Sky look: colours are linear HDR radiance in the same units as the scene (key light colour ~1). */
export interface SkyLook {
  id: string;
  name: string;
  zenith: [number, number, number];
  horizon: [number, number, number];
  ground: [number, number, number];
  /** horizon band sharpness: higher brings the zenith colour closer to the horizon */
  falloff: number;
  /** Mie asymmetry (0..0.95): how tight the bright aureole around the sun is */
  mieG: number;
  /** Mie aureole strength */
  mie: number;
  /** haze: how far the horizon colour climbs into the sky (0..1) */
  haze: number;
  /** sun disc radiance multiplier (times the key light colour) */
  sun: number;
}

export const SKY_LOOKS: SkyLook[] = [
  // A clear afternoon: pale bright horizon turning blue within a few degrees, sunlit land under light haze
  { id: 'clear', name: 'Clear afternoon', zenith: [0.09, 0.2, 0.5], horizon: [0.55, 0.63, 0.72], ground: [0.075, 0.08, 0.055], falloff: 9, mieG: 0.78, mie: 0.9, haze: 0.2, sun: 40 },
  // Deep atmosphere: a darker high-altitude sky (deep blue zenith, a warm haze band at the horizon) at lower
  // luminance, so v8's contrast, bloom and crystal glints keep their weight
  { id: 'deep', name: 'Deep atmosphere', zenith: [0.012, 0.035, 0.11], horizon: [0.30, 0.22, 0.17], ground: [0.028, 0.026, 0.026], falloff: 22, mieG: 0.86, mie: 1.4, haze: 0.1, sun: 30 },
];

/** GLSL: the analytic sky (needs SKY9_UNIFORMS). d must be normalized, world space. */
export const SKY9_FN = `
vec3 sky9(vec3 d) {
  float y = d.y;
  float mu = dot(d, u_sun9);
  float ya = max(y, 0.0);
  // horizon blend: the horizon colour fades into the zenith colour within a few degrees; haze widens the band
  float t = pow(exp(-ya * u_skyA9.w), 1.0 - 0.75 * u_skyC9.w);
  vec3 up = mix(u_skyA9.rgb, u_skyB9.rgb, t) * (0.88 + 0.24 * mu * mu);
  // aureole around the sun (Henyey-Greenstein shape), brighter near the horizon where the air is thicker
  float g = u_sunA9.w;
  float hg = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * mu, 1e-4), 1.5);
  up += u_sunA9.rgb * hg * 0.012 * u_skyB9.w * (0.45 + 0.55 * t);
  // below the horizon: distant sunlit land under haze. Near the horizon the haze colour, further down the ground,
  // a little darker toward the nadir
  float yn = min(y, 0.0);
  vec3 grd = u_skyC9.rgb * (0.35 + 0.65 * max(u_sun9.y, 0.0)) * (0.7 + 0.3 * exp(yn * 2.5));
  vec3 dn = mix(u_skyB9.rgb * 0.8, grd, 1.0 - exp(yn * u_skyA9.w * 0.4));
  return mix(dn, up, smoothstep(-0.01, 0.01, y));
}
`;

export const SKY9_UNIFORMS = `
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // strengths: sky, (reserved) x3
`;

/** Defines (and uniform declarations) for a v9 effect mask; '' when none are on. */
export function fx9Defines(fx: number): string {
  if (!fx) return '';
  let d = '#define V9 1\n';
  for (const [k, bit] of Object.entries(FX9)) if (fx & bit) d += `#define V9_${k.toUpperCase()} 1\n`;
  return d;
}

/** Uniform values for a look and key light (call per program that declares SKY9_UNIFORMS). */
export function skyUniforms(look: SkyLook, lightDir: readonly number[], lightCol: readonly number[]) {
  return {
    sun: new Float32Array(lightDir),
    A: new Float32Array([...look.zenith, look.falloff]),
    B: new Float32Array([...look.horizon, look.mie]),
    C: new Float32Array([...look.ground, look.haze]),
    S: new Float32Array([lightCol[0], lightCol[1], lightCol[2], look.mieG]),
  };
}

/** Sky cube bake (RGBM x8, like the v8 studio cube). */
const SKY9_BAKE_SRC = `#version 300 es
precision highp float;
${SKY9_UNIFORMS}
uniform int u_face;
uniform float u_size;
out vec4 o;
${SKY9_FN}
#ifdef V9_TERRAIN
__TERRAIN__
#endif
void main() {
  vec2 st = gl_FragCoord.xy / u_size * 2.0 - 1.0;
  float sc = st.x, tc = st.y;
  vec3 d = u_face == 0 ? vec3(1.0, -tc, -sc) : u_face == 1 ? vec3(-1.0, -tc, sc) : u_face == 2 ? vec3(sc, 1.0, tc)
         : u_face == 3 ? vec3(sc, -1.0, -tc) : u_face == 4 ? vec3(sc, -tc, 1.0) : vec3(-sc, -tc, -1.0);
  vec3 c = sky9(normalize(d));
#ifdef V9_TERRAIN
  float cv;
  c = terrain9(normalize(d), vec3(0.0, u_ter9.x + TERRAIN9_EYE, 0.0), c, 2.0, cv);
#endif
  float m = clamp(max(max(c.r, c.g), max(c.b, 1e-6)) / 8.0, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  o = vec4(c / (m * 8.0), m);
}`;

/**
 * v9.2 terrain backdrop. Distant land seen from the plate: three ridgeline layers that rise a few degrees above the
 * horizon (the strip above the plate) and a valley floor far below (the area under the plate), both procedural and
 * baked once per context into small textures:
 * - ridge profile, 2048 x 1: heights of the far, middle and near ridgelines by compass direction;
 * - ground, 512 x 512 tiling, mipmapped: height and slope of a ridged landscape plus a colour variation.
 * Per frame the backdrop reads one texel of each on the pixels nothing covers. The sky cube and the v8 reflection cube
 * also take the terrain in (at their resolution), so reflections show it, and under load the backdrop can fall back to
 * the sky cube alone (detail off) without the land disappearing.
 */
export const TERRAIN9_UNIFORMS = `
uniform sampler2D u_ridge9;
uniform sampler2D u_ground9;
uniform vec4 u_ter9; // x ground plane height (world Y), y ground tile size (world units), z haze distance, w strength
uniform vec4 u_terA9; // v9.3 landscape: lowland albedo (x the look's ground colour), slope relief
uniform vec4 u_terB9; // rock albedo (x ground colour), snow line (ground height; above 1 = none)
uniform vec4 u_terC9; // ridge tint (x ridge colour), snow cap on the near ridges (share of their height; 0 = none)
`;

/** GLSL: terrain over the sky (needs SKY9_UNIFORMS, TERRAIN9_UNIFORMS). Returns the colour seen along d from eye;
 *  sky is the sky colour already found for d. lod < 0 uses the hardware mip choice (derivatives taken by the caller in
 *  uniform control flow). */
export const TERRAIN9_FN = `
const float TAU9 = 6.2831853;
vec3 terrain9(vec3 d, vec3 eye, vec3 sky, float lod, out float cover) {
  vec3 hz = u_skyB9.rgb;
  float e = d.y;
  // ground-plane coordinates and their screen derivatives are taken here, in uniform control flow, so the branches
  // below can skip work per pixel without leaving the mip choice undefined (v8 cycle 8 lesson on derivatives)
  float dy = min(e, -1e-4);
  float t = (u_ter9.x - eye.y) / dy;
  vec2 uv = (eye.xz + d.xz * t) / u_ter9.y;
  vec2 gx = lod < 0.0 ? dFdx(uv) : vec2(0.0), gy = lod < 0.0 ? dFdy(uv) : vec2(0.0);
  cover = 0.0;
  vec3 c = sky;
#ifdef V9_GROUND
  if (e < 0.0) {
    // valley floor: the ground plane below, lit by the sun, fading into haze with distance
    vec4 g = lod < 0.0 ? textureGrad(u_ground9, uv, gx, gy) : textureLod(u_ground9, uv, lod);
    vec3 n = normalize(vec3((g.g - 0.5) * u_terA9.w, 1.0, (g.b - 0.5) * u_terA9.w));
    float lam = max(dot(n, u_sun9), 0.0);
    vec3 alb = mix(u_skyC9.rgb * u_terA9.rgb, u_skyC9.rgb * u_terB9.rgb, smoothstep(0.45, 0.8, g.r)) * (0.75 + 0.5 * g.a);
    vec3 amb = mix(u_skyC9.rgb, hz, 0.5) * 0.9;
    vec3 land = alb * (u_sunA9.rgb * lam * 1.3 + amb * 0.55);
    // snow above the landscape's snow line, on slopes that face up
    vec3 snow = vec3(0.95, 0.97, 1.0) * (u_sunA9.rgb * lam * 0.32 + hz * 0.22);
    land = mix(land, snow, smoothstep(u_terB9.w, u_terB9.w + 0.06, g.r) * smoothstep(0.55, 0.85, n.y));
    c = mix(land, hz * 0.5, 1.0 - exp(-t / u_ter9.z));
    cover = 1.0;
  }
#endif
  if (e >= -0.02 && e < 0.09) {
    // ridgelines, far to near: each a silhouette above the horizon, hazier with distance, mist at the foot, a lit rim
    float phi = atan(d.x, -d.z) / TAU9 + 0.5;
    vec3 rh = textureLod(u_ridge9, vec2(phi, 0.5), 0.0).rgb * 0.085;
    const vec3 hzK = vec3(0.62, 0.4, 0.2);
    for (int k = 0; k < 3; k++) {
      float h = rh[k];
      if (e < h) {
        vec3 dark = u_skyC9.rgb * (1.2 + 0.4 * float(k)) * u_terC9.rgb;
        vec3 rc = mix(dark, hz, hzK[k]);
        // snow caps on the upper part of a ridge (near layers show it most; the haze below still applies)
        rc = mix(rc, mix(hz * 1.25, hz, hzK[k]), step(h * (1.0 - u_terC9.w), e) * step(0.001, u_terC9.w));
        rc = mix(rc, hz * 0.9, exp(-max(e, 0.0) / 0.012) * 0.45);
        rc += u_sunA9.rgb * 0.05 * (1.0 - hzK[k]) * smoothstep(h - 0.004, h, e);
        c = rc;
        cover = 1.0;
      }
    }
  }
  return mix(sky, c, u_ter9.w * cover);
}
`;

/** Ridge and ground bake (once per context). u_mode 0 = ridge profile (2048 x 1), 1 = ground (512 x 512). */
export const TERRAIN9_BAKE_FS = `#version 300 es
precision highp float;
uniform int u_mode;
uniform int u_kind; // v9.3 landscape: 0 highlands (9.2), 1 alpine, 2 dunes, 3 mesas
uniform vec2 u_size;
out vec4 o;
// periodic value noise (lattice wraps at p), so both textures tile seamlessly
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float n1(float x, float p) { float i = floor(x), f = fract(x); float u = f * f * (3.0 - 2.0 * f); return mix(h1(mod(i, p)), h1(mod(i + 1.0, p)), u); }
float n2(vec2 x, float p) {
  vec2 i = floor(x), f = fract(x), u = f * f * (3.0 - 2.0 * f);
  float a = h2(mod(i, p)), b = h2(mod(i + vec2(1, 0), p)), c = h2(mod(i + vec2(0, 1), p)), d = h2(mod(i + vec2(1, 1), p));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float ridgeH(float x, float base, float seed) {
  float s = 0.0, a = 0.5, f = 1.0;
  for (int i = 0; i < 6; i++) { s += a * n1(x * f * 24.0 + seed, 24.0 * f); a *= 0.5; f *= 2.0; }
  return base + (1.0 - base) * pow(s, 1.15);
}
float groundH0(vec2 q) {
  float s = 0.0, a = 0.55, f = 4.0;
  for (int i = 0; i < 6; i++) { float r = 1.0 - abs(n2(q * f, f) * 2.0 - 1.0); s += a * r * r; a *= 0.48; f *= 2.0; }
  return s;
}
// alpine: sharper, higher-frequency ridged relief
float groundH1(vec2 q) {
  float s = 0.0, a = 0.6, f = 6.0;
  for (int i = 0; i < 6; i++) { float r = 1.0 - abs(n2(q * f, f) * 2.0 - 1.0); s += a * r * r * r; a *= 0.5; f *= 2.0; }
  return s * 1.25;
}
// dunes: wind-aligned crests (a whole number of waves across the tile, so it still tiles), bent by noise
float groundH2(vec2 q) {
  float w = q.y * 26.0 + n2(q * 4.0, 4.0) * 5.0 + n2(q * 8.0, 8.0) * 1.4; // crests run across the view
  float c = fract(w);
  float crest = pow(c, 1.6) * (1.0 - smoothstep(0.86, 1.0, c)) * 1.15; // gentle windward side, steep slip face
  return 0.25 + 0.5 * crest + 0.12 * n2(q * 16.0, 16.0);
}
// mesas: terraced uplands with steep risers
float groundH3(vec2 q) {
  float h = groundH0(q) * 0.9;
  float t = h * 5.0;
  return (floor(t) + smoothstep(0.78, 1.0, fract(t))) / 5.0;
}
float groundH(vec2 q) { return u_kind == 1 ? groundH1(q) : u_kind == 2 ? groundH2(q) : u_kind == 3 ? groundH3(q) : groundH0(q); }
float ridgeK(float x, float base, float seed) {
  float r = ridgeH(x, base, seed);
  if (u_kind == 1) { float s = 0.0, a = 0.5, f = 1.0; for (int i = 0; i < 6; i++) { s += a * (1.0 - abs(n1(x * f * 30.0 + seed, 30.0 * f) * 2.0 - 1.0)); a *= 0.5; f *= 2.0; } return base * 0.5 + (1.0 - base * 0.5) * pow(s, 1.8) * 1.15; }
  if (u_kind == 2) return base * 0.4 + (r - base) * 0.3;
  if (u_kind == 3) { float t = r * 3.0; return (floor(t) + smoothstep(0.85, 1.0, fract(t))) / 3.0; }
  return r;
}
void main() {
  vec2 st = gl_FragCoord.xy / u_size;
  if (u_mode == 0) {
    // heights as a share of the layer's maximum (x 0.07 in the shader): far ridges low and smooth, near ridges taller
    o = vec4(clamp(ridgeK(st.x, 0.18, 3.0) * 0.55, 0.0, 1.0), clamp(ridgeK(st.x, 0.08, 17.0) * 0.8, 0.0, 1.0), clamp(ridgeK(st.x, 0.0, 41.0), 0.0, 1.0), 1.0);
  } else {
    float e = 1.0 / u_size.x;
    float h = groundH(st);
    float hx = groundH(st + vec2(e, 0.0)) - groundH(st - vec2(e, 0.0));
    float hz = groundH(st + vec2(0.0, e)) - groundH(st - vec2(0.0, e));
    o = vec4(clamp(h, 0.0, 1.0), clamp(0.5 - hx * 6.0, 0.0, 1.0), clamp(0.5 - hz * 6.0, 0.0, 1.0), n2(st * 32.0, 32.0));
  }
}`;

/** height of a typical eye above the ground plane, for bakes (the backdrop pass uses the real eye) */
export const TERRAIN9_EYE_ABOVE = 960;
/** Sky cube bake (RGBM x8, like the v8 studio cube); with V9_TERRAIN defined it bakes the terrain in too. */
export const SKY9_BAKE_FS = SKY9_BAKE_SRC.replace('__TERRAIN__', TERRAIN9_UNIFORMS + `const float TERRAIN9_EYE = ${TERRAIN9_EYE_ABOVE.toFixed(1)};\n` + TERRAIN9_FN);
/** terrain constants: ground plane height (world Y), ground tile size and haze distance (world units) */
export const TERRAIN9 = { groundY: -1000, tile: 2400, haze: 5200 } as const;

/** v9.3 landscapes. Colours multiply the sky look's ground colour (so each look tints them); index 0 is 9.2's land. */
export interface Landscape { id: string; name: string; low: [number, number, number]; rock: [number, number, number]; slope: number; snowLine: number; ridgeTint: [number, number, number]; snowCap: number }
export const LANDSCAPES: Landscape[] = [
  { id: 'highlands', name: 'Highlands', low: [0.8, 0.8, 0.8], rock: [1.5, 1.4, 1.25], slope: 3, snowLine: 9, ridgeTint: [1, 1, 1], snowCap: 0 },
  { id: 'alpine', name: 'Alpine', low: [0.7, 0.82, 0.74], rock: [1.3, 1.3, 1.38], slope: 3.4, snowLine: 0.62, ridgeTint: [0.9, 0.95, 1.08], snowCap: 0.3 },
  { id: 'dunes', name: 'Dunes', low: [2.3, 1.75, 1.1], rock: [2.7, 2.05, 1.3], slope: 2.2, snowLine: 9, ridgeTint: [1.9, 1.45, 1.0], snowCap: 0 },
  { id: 'mesas', name: 'Mesas', low: [2.0, 1.15, 0.78], rock: [2.5, 1.35, 0.9], slope: 3, snowLine: 9, ridgeTint: [1.8, 1.05, 0.72], snowCap: 0 },
];
