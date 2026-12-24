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
export const FX9 = { sky: 1, skyEnv: 2, skyGlow: 4 } as const;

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
export const SKY9_BAKE_FS = `#version 300 es
precision highp float;
${SKY9_UNIFORMS}
uniform int u_face;
uniform float u_size;
out vec4 o;
${SKY9_FN}
void main() {
  vec2 st = gl_FragCoord.xy / u_size * 2.0 - 1.0;
  float sc = st.x, tc = st.y;
  vec3 d = u_face == 0 ? vec3(1.0, -tc, -sc) : u_face == 1 ? vec3(-1.0, -tc, sc) : u_face == 2 ? vec3(sc, 1.0, tc)
         : u_face == 3 ? vec3(sc, -1.0, -tc) : u_face == 4 ? vec3(sc, -tc, 1.0) : vec3(-sc, -tc, -1.0);
  vec3 c = sky9(normalize(d));
  float m = clamp(max(max(c.r, c.g), max(c.b, 1e-6)) / 8.0, 1.0 / 255.0, 1.0);
  m = ceil(m * 255.0) / 255.0;
  o = vec4(c / (m * 8.0), m);
}`;
