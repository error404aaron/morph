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
export const FX9 = { sky: 1, skyEnv: 2, skyGlow: 4, terrain: 8, ground: 16, rain: 32, snow: 64, veg: 128, clouds: 256, shadows: 512, detail: 1024 } as const;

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
#ifdef V9_CLOUDS
// v9.5 cloud deck: fractal value noise (after Inigo Quilez's articles on noise and fbm; own code) on a plane above the
// land, seen through d. Clouds crowd and thin toward the horizon and fade into its haze; the sun lights their edges,
// thicker parts darken, and weather adds cover and darkens them. They drift with the wind slider.
float h9c(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9c(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h9c(i), h9c(i + vec2(1, 0)), u.x), mix(h9c(i + vec2(0, 1)), h9c(i + vec2(1, 1)), u.x), u.y);
}
vec3 clouds9(vec3 d, vec3 up) {
  if (d.y <= 0.0 || u_cl9.y <= 0.0) return up;
  vec2 p = d.xz / (d.y + 0.03) * 0.14 + vec2(u_cl9.x * 0.003 * (0.15 + u_cl9.w), u_cl9.x * 0.0008);
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { f += a * vn9c(p); p = mat2(1.6, -1.2, 1.2, 1.6) * p; a *= 0.5; }
  float th = 0.6 - u_cl9.y * 0.45; // cover 0.35 -> threshold 0.44 (fbm mean about 0.47)
  float dens = smoothstep(th, th + 0.16, f) * smoothstep(0.0, 0.02, d.y);
  float thick = smoothstep(th + 0.06, th + 0.35, f);
  float mu = max(dot(d, u_sun9), 0.0);
  vec3 lit = u_skyB9.rgb * 1.45 + u_sunA9.rgb * 0.04 * mu;
  vec3 cc = mix(lit, u_skyB9.rgb * 0.5, thick * 0.8) * (1.0 - 0.45 * u_cl9.z);
  cc = mix(cc, u_skyB9.rgb, exp(-d.y * 40.0) * 0.45);
  return mix(up, cc, dens * (0.85 + 0.15 * u_cl9.z));
}
#endif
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
#ifdef V9_CLOUDS
  up = clouds9(d, up);
#endif
  return mix(dn, up, smoothstep(-0.01, 0.01, y));
}
`;

export const SKY9_UNIFORMS = `
uniform vec3 u_sun9;   // direction toward the sun (the key light)
uniform vec4 u_skyA9;  // zenith rgb, horizon falloff
uniform vec4 u_skyB9;  // horizon rgb, aureole strength
uniform vec4 u_skyC9;  // ground rgb, haze
uniform vec4 u_sunA9;  // sun colour rgb, aureole asymmetry
uniform vec4 u_fx9;    // sky strength, sun disc, terrain detail on, sky skip where land covers (v9.9; 0 only in tests)
uniform vec4 u_cl9;    // v9.5 clouds: time (s), coverage 0..1, storm darkening 0..1, wind 0..1
`;

/** Defines (and uniform declarations) for a v9 effect mask; '' when none are on. */
export function fx9Defines(fx: number): string {
  if (!fx) return '';
  let d = '#define V9 1\n';
  for (const [k, bit] of Object.entries(FX9)) if (fx & bit) d += `#define V9_${k.toUpperCase()} 1\n`;
  return d;
}

/** Uniform values for a look and key light (call per program that declares SKY9_UNIFORMS). */
export function skyUniforms(look: SkyLook, lightDir: readonly number[], lightCol: readonly number[], storm = 0, vacuum = 0) {
  // v9.5 weather-dependent light: rain or snow greys and darkens the sky, dims the sun on the land and thickens the
  // haze (storm 0 = the look exactly, so the earlier images are unchanged with weather off)
  const w = Math.min(1, Math.max(0, storm));
  const lum = (c: readonly number[]) => c[0] * 0.3 + c[1] * 0.6 + c[2] * 0.1;
  const grey = (c: readonly number[], k: number) => { const l = lum(c) * k; return [c[0] + (l - c[0]) * w * 0.85, c[1] + (l - c[1]) * w * 0.85, c[2] + (l - c[2]) * w * 0.85]; };
  const z = grey(look.zenith, 1.6 - 0.9 * w), h = grey(look.horizon, 0.75), g = grey(look.ground, 0.8);
  const sd = 1 - 0.6 * w;
  // v9.6 lunar: no air, so the sky goes almost black and loses its haze and aureole (the sun still lights the land)
  if (vacuum > 0) { const kz = 1 - 0.93 * vacuum, kh = 1 - 0.9 * vacuum; for (let i = 0; i < 3; i++) { z[i] *= kz; h[i] *= kh; } }
  return {
    sun: new Float32Array(lightDir),
    A: new Float32Array([...z, look.falloff * (1 - 0.5 * w)]),
    B: new Float32Array([...h, look.mie * (1 - 0.7 * w) * (1 - vacuum)]),
    C: new Float32Array([...g, Math.min(1, look.haze + 0.6 * w) * (1 - vacuum)]),
    S: new Float32Array([lightCol[0] * sd, lightCol[1] * sd, lightCol[2] * sd, look.mieG]),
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
 * - ridge profile, 4096 x 2 (repeated 8 times round the horizon): heights and slopes of the far, middle and near ridgelines by compass direction;
 * - ground, 512 x 512 tiling, mipmapped: height and slope of a ridged landscape plus a colour variation.
 * Per frame the backdrop reads one texel of each on the pixels nothing covers. The sky cube and the v8 reflection cube
 * also take the terrain in (at their resolution), so reflections show it, and under load the backdrop can fall back to
 * the sky cube alone (detail off) without the land disappearing.
 */
export const TERRAIN9_UNIFORMS = `
uniform sampler2D u_ridge9;
uniform sampler2D u_ground9;
uniform vec4 u_ter9; // x ground plane height (world Y), y ground tile size (world units), z haze distance, w strength
// v9.3 landscapes (owner's terrain specification, Dec 24): palette albedos are real surface colours, scaled by the sky
// look's brightness, so a landscape keeps its colours under any look
uniform vec4 u_terA9; // low palette colour (valleys, sand, soil), slope relief of the valley floor
uniform vec4 u_terB9; // mid palette colour (rock, cliff faces), snow line on the valley floor (ground height; > 1 none)
uniform vec4 u_terC9; // high palette colour (grass, accent band, ice), strata bands per unit height (0 none)
uniform vec4 u_terD9; // ridge height scale, snow cap from this share of a ridge's height (0 none), fracture detail, haze depth
uniform vec4 u_terF9; // v9.6 lava glow in low ground (0 none); v9.7 strata contrast, erosion amount; v9.8 shadow strength (0 off, as under load)
uniform vec4 u_terE9; // the landscape's air: haze tint (rgb, its hue only; brightness follows the look's horizon), how much it tints
`;

/** GLSL (v9.8): sun shadow on the valley floor from the baked ground height (needs SKY9_UNIFORMS, TERRAIN9_UNIFORMS).
 *  A short march toward the sun in the ground texture: the ground is lit where its horizon toward the sun stays below the
 *  sun's elevation. Height per texture unit matches the floor's lighting normal (slope relief x 6 x 2/512), so shadows
 *  agree with the shading. Soft edges widen with distance from the occluder (penumbra); far samples read coarser mips.
 *  n: samples (3 to 7). Returns 1 lit .. 0 shadowed. Technique: heightfield horizon test, as in Inigo Quilez's soft
 *  shadow articles (own code). */
export const SHADOW9_FN = `
float shadow9(vec2 uv, float h0, int n) {
  vec2 L = u_sun9.xz; float lh = length(L);
  if (u_sun9.y <= 0.0) return 0.0;
  if (lh < 1e-3) return 1.0;
  L /= lh;
  float tanE = u_sun9.y / lh, K = 0.0234 * u_terA9.w, res = 1.0, s = 0.0016;
  for (int i = 0; i < 7; i++) {
    if (i >= n) break;
    float hs = textureLod(u_ground9, uv + L * s, 1.0 + float(i) * 0.6).r;
    res = min(res, smoothstep(-0.06, 0.1, tanE - (hs - h0) * K / s));
    s *= 1.75;
  }
  return res;
}
`;

/** GLSL: terrain over the sky (needs SKY9_UNIFORMS, TERRAIN9_UNIFORMS). Returns the colour seen along d from eye;
 *  sky is the sky colour already found for d. lod < 0 uses the hardware mip choice (derivatives taken by the caller in
 *  uniform control flow). */
export const TERRAIN9_FN = `
const float TAU9 = 6.2831853;
const float RIDGE9_REPEAT = 8.0;
float hash9(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn9(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash9(i), hash9(i + vec2(1, 0)), u.x), mix(hash9(i + vec2(0, 1)), hash9(i + vec2(1, 1)), u.x), u.y);
}
#ifdef V9_SHADOWS
${SHADOW9_FN}
// v9.8 ridge self-shadow: along the ridgeline toward the sun's side, a higher stretch of the same layer shades this point
// when it rises above the sun's line (the profile seen edge-on stands in for the range's cross-section)
float rshadow9(float phi, float e, int k) {
  float sg = sign(u_sun9.x + 1e-4), tanE = max(u_sun9.y, 0.0) / max(abs(u_sun9.x), 0.05), res = 1.0;
  float da = 0.004;
  for (int i = 0; i < 4; i++) {
    float hr = textureLod(u_ridge9, vec2(phi + sg * da * RIDGE9_REPEAT / TAU9, 0.25), 0.0)[k] * 0.085 * u_terD9.x;
    res = min(res, smoothstep(-0.25, 0.25, (da * tanE - (hr - e)) / da));
    da *= 2.2;
  }
  return res;
}
#endif
// v9.9: true where terrain9 will cover this direction (the valley floor, or a ridge layer), by the same tests it uses;
// the caller then skips the analytic sky there, which those pixels never show (at full terrain strength)
bool covered9(vec3 d) {
  float e = d.y;
#ifdef V9_GROUND
  if (e < 0.0) return true;
#endif
  float hmax = 0.085 * u_terD9.x;
  if (e < 0.0 || e >= hmax) return false;
  float phi = (atan(d.x, -d.z) / TAU9 + 0.5) * RIDGE9_REPEAT;
  vec4 rh = textureLod(u_ridge9, vec2(phi, 0.25), 0.0) * hmax;
  return e < max(max(rh.x, rh.y), max(rh.z, rh.w));
}
vec3 terrain9(vec3 d, vec3 eye, vec3 sky, float lod, out float cover) {
  // each landscape has its own air (owner's spec: atmospheric character per type): the look's horizon colour takes
  // the landscape's haze hue at the same brightness (blue-grey mist, thin cool air, golden dust, rust dust)
  const vec3 LW9 = vec3(0.3, 0.6, 0.1);
  vec3 hz = mix(u_skyB9.rgb, u_terE9.rgb / max(dot(u_terE9.rgb, LW9), 1e-3) * dot(u_skyB9.rgb, LW9), u_terE9.w);
  float e = d.y;
  // the look's brightness: palettes are surface colours, lit as bright as this look's land
  float lb = dot(u_skyC9.rgb, vec3(0.3, 0.6, 0.1)) / 0.077;
  vec3 pLow = u_terA9.rgb * lb, pMid = u_terB9.rgb * lb, pHigh = u_terC9.rgb * lb;
  vec3 amb = mix(vec3(dot(u_skyC9.rgb, LW9)), hz, 0.5) * 0.9; // grey land bounce, so palettes keep their colours
  // ground-plane coordinates and their screen derivatives are taken here, in uniform control flow, so the branches
  // below can skip work per pixel without leaving the mip choice undefined (v8 cycle 8 lesson on derivatives)
  float dy = min(e, -1e-4);
  float t = (u_ter9.x - eye.y) / dy;
  vec2 uv = (eye.xz + d.xz * t) / u_ter9.y;
  vec2 gx = lod < 0.0 ? dFdx(uv) : vec2(0.0), gy = lod < 0.0 ? dFdy(uv) : vec2(0.0);
  cover = 0.0;
  // the landscape's haze also colours the low sky
  vec3 c = mix(sky, hz, exp(-max(e, 0.0) / 0.035) * 0.6 * u_terE9.w);
#ifdef V9_GROUND
  if (e < 0.0) {
    // valley floor: height and slope from the baked ground, coloured by height (low, mid, high) with strata bands and
    // snow by elevation, lit by the sun, fading into the horizon haze with distance (atmospheric perspective)
    vec4 g = lod < 0.0 ? textureGrad(u_ground9, uv, gx, gy) : textureLod(u_ground9, uv, lod);
    vec3 n = normalize(vec3((g.g - 0.5) * u_terA9.w, 1.0, (g.b - 0.5) * u_terA9.w));
    float lam = max(dot(n, u_sun9), 0.0);
#ifdef V9_SHADOWS
    // v9.8 environmental shadow: the sun hidden by higher ground toward it, and hollows that see less of the sky
    // (ground below its broad surroundings, from a coarse mip); fewer samples on far ground when distance detail is on
    float aoS = 1.0;
    if (u_terF9.w > 0.0) {
      float fogA = 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0));
#ifdef V9_DETAIL
      int ns = fogA > 0.85 ? 0 : fogA > 0.5 ? 3 : 7;
#else
      int ns = 7;
#endif
      if (lam > 0.0 && ns > 0) lam *= mix(1.0, shadow9(uv, g.r, ns), u_terF9.w);
      float hb = textureLod(u_ground9, uv, 5.0).r;
      aoS = 1.0 - 0.45 * smoothstep(0.0, 0.12, hb - g.r) * u_terF9.w;
    }
#endif
    vec3 alb = mix(pLow, pMid, smoothstep(0.35, 0.7, g.r));
    alb = mix(alb, pHigh, smoothstep(0.55, 0.85, n.y) * (1.0 - smoothstep(0.55, 0.8, g.r)) * 0.6);
    if (u_terC9.w > 0.0) alb *= mix(1.0, 0.8 + 0.35 * smoothstep(0.35, 0.65, fract(g.r * u_terC9.w)), u_terF9.y); // terraced beds
    alb = mix(alb, pMid * 0.6, smoothstep(0.75, 0.45, n.y)); // steep faces show bare rock
    alb *= 0.8 + 0.4 * g.a;
#ifdef V9_SHADOWS
    vec3 land = alb * (u_sunA9.rgb * lam * 1.25 + amb * 0.6 * aoS);
#else
    vec3 land = alb * (u_sunA9.rgb * lam * 1.25 + amb * 0.6);
#endif
    vec3 snow = vec3(0.92, 0.96, 1.0) * lb * 0.55 * (u_sunA9.rgb * lam + amb * 0.8);
    land = mix(land, snow, smoothstep(u_terB9.w, u_terB9.w + 0.06, g.r) * smoothstep(0.5, 0.8, n.y));
    // v9.6 volcanic: lava glowing in the low channels between basalt flows, brighter in thin cracks
    // (the ground's alpha holds the crack network for this landscape: lava shows in the seams, more in the low flows)
    if (u_terF9.x > 0.0) land = mix(land, vec3(1.0, 0.3, 0.05) * lb * 2.2, u_terF9.x * g.a * (0.35 + 0.65 * smoothstep(0.36, 0.22, g.r)));
    c = mix(land, hz * 0.8, 1.0 - exp(-t * u_terD9.w / (u_ter9.z * 3.0))); // far ground meets the ridges' misty feet
    cover = 1.0;
  }
#endif
  float hmax = 0.085 * u_terD9.x;
  if (e >= 0.0 && e < hmax) { // ridges stand on the horizon (no band drawn over the ground: that left a hard line)
    // ridgelines, four layers far to near: silhouettes of the landscape's shape, lit faces (slope against the sun's
    // side), rock fracture detail, strata on cliffs, snow on high near ridges, mist at the foot and more haze with
    // distance, so depth and scale read from the strip above the plate
    float phi = (atan(d.x, -d.z) / TAU9 + 0.5) * RIDGE9_REPEAT; // repeats around the horizon
    vec4 rh = textureLod(u_ridge9, vec2(phi, 0.25), 0.0) * hmax;
    vec4 rs = (textureLod(u_ridge9, vec2(phi, 0.75), 0.0) - 0.5) * 64.0 * hmax / (TAU9 / RIDGE9_REPEAT); // screen slope
    vec2 fq = vec2(phi * TAU9 / RIDGE9_REPEAT, e) * 300.0; // fracture noise in angle units, cells of about 10 px
    const vec4 hzK = vec4(0.7, 0.5, 0.28, 0.08);
    float side = -sign(u_sun9.x + 1e-4); // faces turned toward the sun's side are lit
    // only the nearest layer that covers this pixel is shaded (one set of noise, not four)
    int k = e < rh.w ? 3 : e < rh.z ? 2 : e < rh.y ? 1 : e < rh.x ? 0 : -1;
    if (k >= 0) {
      float h = rh[k], slope = rs[k], fk = float(k);
      float fy = clamp(max(e, 0.0) / max(h, 1e-4), 0.0, 1.0);
      // rock relief in two dimensions: fracture noise gives albedo, its sideways gradient tilts the faces, so a face
      // is not one brightness top to bottom
      vec2 q = fq + fk * 17.0;
      // noise on rotated axes (no grid look), plus erosion runnels: noise stretched down the face
      vec2 qr = mat2(0.8, -0.6, 0.6, 0.8) * q;
#ifdef V9_DETAIL
      // v9.8 distance detail: the two farthest layers are a few pixels tall and deep in haze; one noise read serves both
      float n0 = vn9(qr), run = k <= 1 ? n0 : vn9(vec2(q.x * 0.9, q.y * 0.18));
#else
      float n0 = vn9(qr), run = vn9(vec2(q.x * 0.9, q.y * 0.18)); // two noise reads per pixel (cost)
#endif
      float frac = (n0 * 0.75 + run * 0.25) * u_terD9.z;
      float tilt = slope * 1.4 + (run - 0.5) * 0.9 * u_terD9.z;
      float lit = clamp(0.58 + 0.42 * tanh(tilt * side), 0.25, 1.0);
#ifdef V9_SHADOWS
#ifdef V9_DETAIL
      if (u_terF9.w > 0.0 && k >= 1) lit *= 1.0 - 0.45 * (1.0 - rshadow9(phi, e, k)) * u_terF9.w; // shade, not black: sky light still reaches it
#else
      if (u_terF9.w > 0.0) lit *= 1.0 - 0.45 * (1.0 - rshadow9(phi, e, k)) * u_terF9.w; // shade, not black: sky light still reaches it
#endif
#endif
      vec3 alb = mix(pMid, pLow, 0.35) * (1.0 - frac * 0.45);
      // v9.7 stratification: sedimentary or flow layers, gently folded and broken by the rock noise, with thin partings
      // between beds; contrast per landscape (strong in mesas and canyons, faint in alpine gneiss and volcanic flows)
      if (u_terC9.w > 0.0) {
        float sp = e / hmax * u_terC9.w * 2.2 + fk * 0.3 + 0.08 * sin(q.x * 0.015 + fk * 2.0) + (n0 - 0.5) * 0.12;
        float bed = smoothstep(0.42, 0.5, fract(sp)) * (1.0 - smoothstep(0.92, 1.0, fract(sp)));
        float parting = 1.0 - smoothstep(0.0, 0.06, abs(fract(sp * 3.0) - 0.5) - 0.42);
        alb = mix(alb, pHigh, (0.45 * bed + 0.15 * parting) * u_terF9.y);
      }
      // gentle upper slopes carry the landscape's high colour (grass on Highlands, ice on Alpine, bright sand on Dunes)
      if (u_terC9.w <= 0.0) alb = mix(alb, pHigh * 1.15, (1.0 - smoothstep(0.4, 1.6, abs(slope))) * fy * 0.55);
      alb = mix(alb, pMid * 0.6, smoothstep(1.5, 4.0, abs(slope)) * 0.6); // cliff faces darker
      // v9.7 erosion: gullies cut down steep faces (the runnel noise, darker in its troughs) and lighter talus aprons of
      // finer debris at the feet of steep slopes
      alb *= 1.0 - 0.35 * smoothstep(0.42, 0.22, run) * smoothstep(0.5, 2.0, abs(slope)) * u_terF9.z;
      alb = mix(alb, pLow * 1.1, (1.0 - smoothstep(0.0, 0.3, fy)) * smoothstep(0.8, 2.5, abs(slope)) * 0.4 * u_terF9.z);
      vec3 rc = alb * (u_sunA9.rgb * lit * (0.6 + 0.4 * fy) + amb * 0.65);
      if (u_terD9.y > 0.0) {
        // permanent snow above an elevation (a share of the landscape's height) that wanders along the range, runs
        // down in gullies (noise stretched vertically) and thins on steep faces
        float gully = run - 0.5;
        float sl = hmax * (1.0 - u_terD9.y) + (vn9(vec2(q.x * 0.08, fk)) - 0.5) * hmax * 0.25 - gully * hmax * 0.08
                   + frac * hmax * 0.06 - (3.0 - fk) * hmax * 0.05;
        float sn = smoothstep(sl, sl + hmax * 0.05, e) * (1.0 - smoothstep(1.2, 2.6, abs(slope)) * 0.75);
        rc = mix(rc, vec3(0.9, 0.95, 1.0) * lb * 0.6 * (u_sunA9.rgb * lit + amb * 0.9), sn);
      }
      rc = mix(rc, hz * 0.95, hzK[k] * mix(1.0, 0.7, fy) * min(1.0, u_terD9.w * 1.2)); // thin air (lunar) keeps far ridges crisp // atmospheric perspective: further and lower is hazier
      // mist at the ridges' feet, the same colour as the far ground; its depth wanders along the range and differs per
      // layer, so the feet fade unevenly instead of along one level line
      float mh = hmax * (0.06 + 0.22 * vn9(vec2(q.x * 0.04 + fk * 7.0, fk * 3.0)));
      rc = mix(rc, hz * 0.8, exp(-e / mh) * min(1.0, u_terD9.w * 1.2)); // fully the far-ground colour at the horizon itself: no line where they meet
      c = rc;
      cover = 1.0;
    }
  }
  return mix(sky, c, u_ter9.w);
}
`;

/** Ridge and ground bake (once per context). u_mode 0 = ridge profile (4096 x 2), 1 = ground (512 x 512). */
export const TERRAIN9_BAKE_FS = `#version 300 es
precision highp float;
uniform int u_mode;
uniform int u_kind; // v9.3 landscape: 0 highlands (9.2), 1 alpine, 2 dunes, 3 mesas; v9.6: 4 volcanic, 5 tundra, 6 grasslands, 7 canyons, 8 lunar
uniform vec2 u_size;
out vec4 o;
// periodic value noise (lattice wraps at p), so both textures tile seamlessly
// integer hash (PCG): the same bits on every GPU, so a landscape bakes identically on the phone and in tests (a sin()
// hash differs between GPUs at these magnitudes); arguments are whole numbers
uint pcg9(uint v) { uint t = v * 747796405u + 2891336453u; uint w = ((t >> ((t >> 28u) + 4u)) ^ t) * 277803737u; return (w >> 22u) ^ w; }
float h1(float x) { return float(pcg9(uint(int(x) + 65536)) >> 8u) / 16777216.0; }
float h2(vec2 q) { return float(pcg9(uint(int(q.x) + 65536) + pcg9(uint(int(q.y) + 65536))) >> 8u) / 16777216.0; }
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
  float t = h * 3.0; // three broad tiers with soft risers: an eroded plain of benches, not contour rings
  return (floor(t) + smoothstep(0.55, 1.0, fract(t))) / 3.0 * 0.85 + 0.1 * n2(q * 24.0, 24.0);
}
// v9.6 cellular noise (periodic): distance to the nearest feature point (F1) and the gap to the second (F2 - F1)
vec2 vor9(vec2 x, float p, out float rnd) {
  vec2 i = floor(x), f = fract(x);
  float d1 = 8.0, d2 = 8.0; rnd = 0.0;
  for (int yy = -1; yy <= 1; yy++) for (int xx = -1; xx <= 1; xx++) {
    vec2 g = vec2(float(xx), float(yy)), c = mod(i + g, p);
    vec2 o = vec2(h2(c), h2(c + 19.0));
    float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; rnd = h2(c + 37.0); } else if (d < d2) d2 = d;
  }
  return vec2(d1, d2 - d1);
}
// volcanic: rough fractured basalt in flows, lower channels (where lava glows)
float groundH4(vec2 q) { return 0.3 + groundH1(q) * 0.35 - smoothstep(0.55, 0.78, n2(q * 5.0, 5.0) * 0.7 + n2(q * 10.0, 10.0) * 0.3) * 0.22; }
// tundra: patterned ground, frost polygons with raised centres and troughs along their edges
float groundH5(vec2 q) { float r; vec2 v = vor9(q * 26.0, 26.0, r); return 0.34 + groundH0(q) * 0.16 + 0.08 * smoothstep(0.0, 0.25, v.y) + 0.05 * r; }
// grasslands: gentle open plain
float groundH6(vec2 q) { return 0.3 + groundH0(q) * 0.35; }
// canyons: benches with a river channel winding through
float groundH7(vec2 q) { float c = abs(n2(q * 3.0, 3.0) * 0.8 + n2(q * 9.0, 9.0) * 0.2 - 0.5); return groundH3(q) * 0.9 - smoothstep(0.05, 0.0, c) * 0.25; }
// lunar: craters at two scales (bowls with raised rims) on smooth regolith
float crater9(vec2 q, float p) { float r; vec2 v = vor9(q * p, p, r); float rad = 0.18 + 0.3 * r; float d = v.x / rad; return r > 0.35 ? 0.12 * smoothstep(1.4, 1.0, d) * smoothstep(0.7, 1.0, d) - 0.16 * smoothstep(1.0, 0.0, d) : 0.0; }
float groundH8(vec2 q) { return 0.45 + 0.08 * n2(q * 8.0, 8.0) + crater9(q, 9.0) + 0.5 * crater9(q + 0.37, 27.0); }
// v9.7 erosion on the valley floor: a branching drainage pattern (a warped noise contour) cut into the ground
float chan9(vec2 q) {
  vec2 w = vec2(n2(q * 6.0, 6.0), n2(q * 6.0 + 7.0, 6.0)) * 0.6;
  return smoothstep(0.035, 0.0, abs(n2(q * 3.0 + w, 3.0) - 0.5)) + 0.5 * smoothstep(0.025, 0.0, abs(n2(q * 7.0 + w * 2.0, 7.0) - 0.5));
}
float groundH(vec2 q) {
  if (u_kind == 0 || u_kind == 1 || u_kind == 5 || u_kind == 6) return (u_kind == 0 ? groundH0(q) : u_kind == 1 ? groundH1(q) : u_kind == 5 ? groundH5(q) : groundH6(q)) - 0.07 * chan9(q);
  if (u_kind == 2) return groundH2(q) + 0.012 * sin(q.y * 1800.0 + n2(q * 64.0, 64.0) * 6.0); // wind ripples on the sand
  if (u_kind >= 4) return u_kind == 4 ? groundH4(q) : u_kind == 5 ? groundH5(q) : u_kind == 6 ? groundH6(q) : u_kind == 7 ? groundH7(q) : groundH8(q);
  return u_kind == 1 ? groundH1(q) : u_kind == 3 ? groundH3(q) : groundH0(q);
}
// v9.3 rework: the profile repeats RIDGE9_REPEAT times around the horizon, so the narrow portrait view (about 16
// degrees across) sees about a third of one repeat, and each layer has whole-number feature counts per repeat (so it
// tiles). f = features per repeat for this layer; far layers carry more, smaller features than near ones.
// phase of each layer per landscape, chosen so the fixed view (about 0.18 of a repeat either side of straight ahead)
// frames a full feature on the near layer with a dip that shows the layers behind (scored offline, rk.py in the
// cycle notes)
const float RIDGE9_OFF[36] = float[36](0.52, 0.16, 0.22, 0.8,  0.01, 0.29, 0.66, 0.06,  0.73, 0.58, 0.24, 0.69,  0.74, 0.12, 0.14, 0.44,
  0.16, 0.62, 0.76, 0.62,  0.79, 0.93, 0.98, 0.94,  0.76, 0.96, 0.01, 0.24,  0.83, 0.24, 0.96, 0.08,  0.62, 0.18, 0.0, 0.23); // v9.6 rows: rk2.py
float ridgeK(float x, int k);
// v9.7 geometry: foothills and talus aprons, the profile never falls below 90% of its own local average, so slopes
// spread at their feet like weathered ground (not for dunes and mesas, whose feet are already shaped)
float ridgeA(float x, int k) {
  float h = ridgeK(x, k);
  if (u_kind == 2 || u_kind == 3) return h;
  float b = (ridgeK(fract(x + 0.012), k) + ridgeK(fract(x - 0.012 + 1.0), k) + ridgeK(fract(x + 0.03), k) + ridgeK(fract(x - 0.03 + 1.0), k)) * 0.25;
  return max(h, b * 0.9);
}
float ridgeK(float x, int k) {
  float seed = float(k) * 23.0 + 3.0;
  x = fract(x + RIDGE9_OFF[u_kind * 4 + k]);
  if (u_kind == 0) {
    // highlands: rounded, uneven hills, broad valleys between them
    float f0 = float(10 - k - (k > 1 ? 1 : 0));
    float s = 0.0, a = 0.56, f = 1.0;
    for (int i = 0; i < 5; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.42; f *= 2.0; }
    float hill = smoothstep(0.18, 0.9, s);
    return 0.12 + 0.88 * hill * hill * (3.0 - 2.0 * hill) * 0.9 + 0.1 * hill;
  }
  if (u_kind == 1) {
    // alpine: big peak shapes from two ridged octaves (sharp crests, deep notches), small jagged detail on top that
    // grows with height, so faces stay readable instead of breaking into spikes
    float f0 = k < 3 ? float(7 - k) : 4.0;
    float s = 0.0, a = 0.62, f = 1.0;
    for (int i = 0; i < 2; i++) { s += a * (1.0 - abs(n1(x * f * f0 + seed, f0 * f) * 2.0 - 1.0)); a *= 0.45; f *= 2.0; }
    float dt = 0.0; a = 0.5; f = 4.0;
    for (int i = 0; i < 4; i++) { dt += a * (1.0 - abs(n1(x * f * f0 + seed + 7.0, f0 * f) * 2.0 - 1.0)); a *= 0.5; f *= 2.0; }
    float pk = clamp(s / 0.9, 0.0, 1.0);
    return clamp(0.05 + pow(pk, 1.8) * 1.05 + (dt - 0.45) * 0.12 * (0.4 + pk), 0.0, 1.0);
  }
  if (u_kind == 2) {
    // dunes: sweeping asymmetric crests, a long windward rise and a short slip face, each crest its own height
    float f0 = float(10 - k - (k > 1 ? 1 : 0));
    float w = x * f0 + (n1(x * 3.0 + seed, 3.0) - 0.5) * 0.8;
    float c = fract(w);
    float crest = pow(smoothstep(0.0, 0.8, c), 1.4) * (1.0 - smoothstep(0.8, 1.0, c));
    return 0.08 + (0.4 + 0.6 * h1(mod(floor(w), f0) + seed)) * crest * 0.85;
  }
  if (u_kind == 3) {
    // mesas: flat plateaus with abrupt vertical faces and a scree slope at their feet, open plain between buttes
    float f0 = float(6 - (k > 0 ? 1 : 0) - (k > 1 ? 1 : 0));
    float s = 0.0, a = 0.6, f = 1.0;
    for (int i = 0; i < 4; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.45; f *= 2.0; }
    float cliff = smoothstep(0.52, 0.535, s);
    float scree = smoothstep(0.42, 0.52, s);
    float top = 0.62 + 0.3 * smoothstep(0.66, 0.68, s); // some buttes stand a tier higher
    return 0.05 + scree * 0.18 + cliff * (top - 0.18);
  }
  if (u_kind == 4) {
    // volcanic (v9.6): stratovolcano cones with concave flanks and a crater notch at the summit, over a low lava plain
    float f0 = k < 2 ? 5.0 : k == 2 ? 4.0 : 3.0;
    float h = 0.04 + 0.08 * n1(x * 8.0 + seed, 8.0);
    float cx = x * f0, ci = floor(cx);
    for (int j = -1; j <= 1; j++) {
      float c = ci + float(j), cm = mod(c, f0);
      float pos = c + 0.3 + 0.4 * h1(cm + seed);
      float ht = 0.45 + 0.55 * h1(cm + seed + 11.0);
      float w = 0.35 + 0.3 * h1(cm + seed + 5.0);
      float dd = abs(cx - pos) / w;
      h = max(h, ht * pow(max(1.0 - dd, 0.0), 1.7) - ht * 0.14 * smoothstep(0.12, 0.0, dd));
    }
    return h;
  }
  if (u_kind == 5 || u_kind == 6) {
    // tundra: low rolling ground; grasslands: broader, gentler swells (heights kept low by the landscape's height)
    float f0 = u_kind == 5 ? float(6 - (k > 1 ? 1 : 0)) : float(4 - (k > 2 ? 1 : 0));
    float s = 0.0, a = 0.62, f = 1.0;
    for (int i = 0; i < 4; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= u_kind == 5 ? 0.42 : 0.32; f *= 2.0; }
    return 0.1 + 0.6 * smoothstep(0.18, 0.88, s);
  }
  if (u_kind == 7) {
    // canyons: a high, nearly level rim cut by deep gorges, a bench stepping down before each
    float f0 = float(5 - (k > 1 ? 1 : 0));
    float s = 0.0, a = 0.6, f = 1.0;
    for (int i = 0; i < 4; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.45; f *= 2.0; }
    float rim = 0.74 + 0.05 * n1(x * 40.0 + seed, 40.0);
    return clamp(rim - smoothstep(0.43, 0.41, s) * 0.18 - smoothstep(0.37, 0.33, s) * 0.5, 0.05, 1.0);
  }
  // lunar: old rounded hills worn smooth, crater rims standing on the skyline
  float f0 = float(5 - (k > 1 ? 1 : 0));
  float s = 0.0, a = 0.6, f = 1.0;
  for (int i = 0; i < 3; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= 0.4; f *= 2.0; }
  float h = 0.1 + 0.45 * smoothstep(0.2, 0.85, s);
  float cx = x * f0 * 2.0, ci = floor(cx), cm = mod(ci, f0 * 2.0);
  if (h1(cm + seed + 3.0) > 0.45) {
    float dd = abs(cx - ci - 0.5) / (0.3 + 0.15 * h1(cm + seed));
    h += 0.14 * smoothstep(1.0, 0.75, dd) * smoothstep(0.35, 0.7, dd) - 0.08 * smoothstep(0.7, 0.2, dd);
  }
  return clamp(h, 0.02, 1.0);
}
void main() {
  vec2 st = gl_FragCoord.xy / u_size;
  if (u_mode == 0) {
    // row 0: four layers far to near, heights as a share of the landscape's maximum (far ridges sit lower);
    // row 1: each layer's slope (rise in layer heights per repeat, / 64 around 0.5), found here in float so the
    // lighting has no 8-bit steps
    const vec4 sc = vec4(0.42, 0.6, 0.8, 1.0);
    float dx = 0.5 / u_size.x;
    vec4 hA, hB, hC;
    for (int k = 0; k < 4; k++) { hA[k] = ridgeA(st.x, k); hB[k] = ridgeA(fract(st.x + dx * 96.0), k); hC[k] = ridgeA(fract(st.x - dx * 96.0 + 1.0), k); }
    o = st.y < 0.5 ? clamp(hA * sc, 0.0, 1.0) : clamp(0.5 + (hB - hC) * sc / (dx * 192.0) / 64.0, 0.0, 1.0);
  } else {
    float e = 1.0 / u_size.x;
    float h = groundH(st);
    float hx = groundH(st + vec2(e, 0.0)) - groundH(st - vec2(e, 0.0));
    float hz = groundH(st + vec2(0.0, e)) - groundH(st - vec2(0.0, e));
    // alpha: colour variation; for volcanic ground the crack network instead (cells of cooled basalt, glowing seams)
    float va = n2(st * 32.0, 32.0);
    if (u_kind == 4) { float r; vec2 v = vor9(st * 22.0, 22.0, r); va = 1.0 - smoothstep(0.0, 0.07, v.y); }
    o = vec4(clamp(h, 0.0, 1.0), clamp(0.5 - hx * 6.0, 0.0, 1.0), clamp(0.5 - hz * 6.0, 0.0, 1.0), va);
  }
}`;

/** height of a typical eye above the ground plane, for bakes (the backdrop pass uses the real eye) */
export const TERRAIN9_EYE_ABOVE = 960;
/** Sky cube bake (RGBM x8, like the v8 studio cube); with V9_TERRAIN defined it bakes the terrain in too. */
export const SKY9_BAKE_FS = SKY9_BAKE_SRC.replace('__TERRAIN__', TERRAIN9_UNIFORMS + `const float TERRAIN9_EYE = ${TERRAIN9_EYE_ABOVE.toFixed(1)};\n` + TERRAIN9_FN);
/** terrain constants: ground plane height (world Y), ground tile size and haze distance (world units) */
export const TERRAIN9 = { groundY: -1000, tile: 2400, haze: 5200 } as const;

/** v9.3 landscapes (owner's terrain specification, Dec 24 19:07 UTC). Palette colours are linear surface albedos for a
 *  clear afternoon; the shader scales them by the sky look's brightness. air = the landscape's haze hue and how much it
 *  tints the horizon (atmospheric character per type). Heights keep the near peaks inside today's view (the strip above
 *  the plate shows up to about +5.5 degrees; ridge height = 0.085 x height rad). */
export interface Landscape {
  id: string; name: string;
  low: [number, number, number]; mid: [number, number, number]; high: [number, number, number];
  slope: number; snowLine: number; strata: number; height: number; snowCap: number; fracture: number; haze: number;
  air: [number, number, number]; airAmt: number;
  /** v9.6: lava glow (volcanic), vacuum (lunar: near-black sky, no haze) */
  lava?: number; vacuum?: number;
  /** v9.7: strata contrast (0..1) and erosion (gullies, talus) amount (0..1) */
  strataK?: number; erosion?: number;
}
export const LANDSCAPES: Landscape[] = [
  // rolling hills, exposed rock, broad valleys; earthy brown, muted green, grey; soft blue-grey mist
  { id: 'highlands', name: 'Highlands', low: [0.10, 0.085, 0.06], mid: [0.13, 0.125, 0.12], high: [0.07, 0.09, 0.05], slope: 3, snowLine: 9, strata: 0, height: 1.0, snowCap: 0, fracture: 0.35, haze: 1.1, air: [0.62, 0.68, 0.75], airAmt: 0.55, strataK: 0, erosion: 0.5 },
  // steep slopes, sharp ridges, permanent snow high up; slate grey, white, cool blue; thin clear cold air
  { id: 'alpine', name: 'Alpine', low: [0.085, 0.1, 0.125], mid: [0.14, 0.155, 0.18], high: [0.12, 0.15, 0.2], slope: 3.6, snowLine: 0.7, strata: 3, height: 0.95, snowCap: 0.42, fracture: 0.6, haze: 0.6, air: [0.6, 0.72, 0.92], airAmt: 0.65, strataK: 0.3, erosion: 0.8 },
  // wind-shaped sand, sweeping asymmetric crests, ripples; gold, ochre, warm brown; golden dust haze
  { id: 'dunes', name: 'Dunes', low: [0.3, 0.2, 0.09], mid: [0.36, 0.25, 0.11], high: [0.4, 0.3, 0.14], slope: 2.4, snowLine: 9, strata: 0, height: 0.7, snowCap: 0, fracture: 0.05, haze: 1.3, air: [0.95, 0.76, 0.45], airAmt: 0.6, strataK: 0, erosion: 0 },
  // flat plateaus, abrupt faces, layered sandstone; terracotta, rust, burnt orange; rust-coloured dust
  { id: 'mesas', name: 'Mesas', low: [0.26, 0.11, 0.055], mid: [0.2, 0.085, 0.045], high: [0.32, 0.16, 0.07], slope: 3, snowLine: 9, strata: 6, height: 1.0, snowCap: 0, fracture: 0.3, haze: 1.0, air: [0.95, 0.6, 0.4], airAmt: 0.5, strataK: 1, erosion: 0.6 },
  // v9.6 (owner's roadmap): basalt formations, fractured ground, cooled and glowing lava flows; smoky air
  { id: 'volcanic', name: 'Volcanic', low: [0.025, 0.023, 0.022], mid: [0.05, 0.046, 0.043], high: [0.09, 0.05, 0.035], slope: 3.4, snowLine: 9, strata: 4, height: 1.0, snowCap: 0, fracture: 0.55, haze: 1.2, air: [0.72, 0.6, 0.54], airAmt: 0.28, lava: 1, vacuum: 0, strataK: 0.35, erosion: 0.4 },
  // frozen soil in frost polygons, exposed stone, snow patches, sparse low growth; cold pale air
  { id: 'tundra', name: 'Tundra', low: [0.07, 0.062, 0.05], mid: [0.095, 0.092, 0.088], high: [0.075, 0.085, 0.06], slope: 2.0, snowLine: 0.53, strata: 0, height: 0.6, snowCap: 0.35, fracture: 0.3, haze: 1.0, air: [0.7, 0.78, 0.92], airAmt: 0.55, lava: 0, vacuum: 0, strataK: 0, erosion: 0.3 },
  // open plains, gentle slopes, wind-swept grass; soft blue air
  { id: 'grasslands', name: 'Grasslands', low: [0.06, 0.08, 0.03], mid: [0.1, 0.105, 0.05], high: [0.09, 0.11, 0.04], slope: 2.2, snowLine: 9, strata: 0, height: 0.6, snowCap: 0, fracture: 0.15, haze: 0.9, air: [0.65, 0.72, 0.85], airAmt: 0.45, lava: 0, vacuum: 0, strataK: 0, erosion: 0.2 },
  // deep gorges, stratified cliffs, eroded rock; warm dusty air
  { id: 'canyons', name: 'Canyons', low: [0.22, 0.13, 0.07], mid: [0.24, 0.1, 0.05], high: [0.3, 0.2, 0.12], slope: 3.2, snowLine: 9, strata: 8, height: 1.0, snowCap: 0, fracture: 0.3, haze: 1.0, air: [0.95, 0.65, 0.45], airAmt: 0.45, lava: 0, vacuum: 0, strataK: 1, erosion: 0.8 },
  // impact craters, grey regolith, scattered rocks, a barren horizon under a black sky
  { id: 'lunar', name: 'Lunar', low: [0.2, 0.195, 0.19], mid: [0.26, 0.255, 0.25], high: [0.3, 0.3, 0.3], slope: 3.0, snowLine: 9, strata: 0, height: 0.7, snowCap: 0, fracture: 0.2, haze: 0.08, air: [0.5, 0.5, 0.5], airAmt: 0, lava: 0, vacuum: 1, strataK: 0, erosion: 0 },
];
