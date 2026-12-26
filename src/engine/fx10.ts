/**
 * v10 rendering architecture (docs/v10/ARCHITECTURE.md): switches, defines and small CPU-side pieces.
 * Rendering only: nothing here reads or changes the simulation. 0 = the v9 image exactly (no v10 code is compiled in).
 */
export const FX10 = {
  pbr: 1, // 10.1 physically based materials
  micro: 2, // 10.2 microstructure shadows (cache light target)
  ao: 4, // 10.4 horizon ambient occlusion (cache light target)
  ssr: 8, // 10.3 reflections of matter (history)
  refr: 16, // 10.6 crystal refraction of the scene (history)
  taa: 32, // 10.7 temporal smoothing of reflected light (history)
  vol: 64, // 10.5 volumetric light (quarter-size air pass)
  edge: 128, // 10.7 edge anti-aliasing (composite)
  p3: 256, // 10.8 Display P3 (composite)
  lean: 512, // 10.10 the same picture drawn cheaper (set by the renderer with any other part, never by the user)
} as const;
/** parts that live in the composite (and, for the air, a small pass of its own), so switching them never rebuilds the scene's shaders */
export const FX10_POST = FX10.edge | FX10.p3 | FX10.vol;
/** parts that need the cache light target, and parts that need the last frame */
export const FX10_LIGHT = FX10.micro | FX10.ao;
export const FX10_HIST = FX10.ssr | FX10.refr | FX10.taa;

/** 10.9: what is given up at each shed step (index = step, strengths by S10 index); nothing here needs a recompile */
export const SHED10: readonly (readonly number[])[] = [[2, 3], [4, 5]];
export const FX10_SHED = FX10.ssr | FX10.refr | FX10.taa | FX10.vol;

/** v10.10: parts that march or reread the last frame at every pixel. They cost far more than they show on a phone, so they are
 *  off (not compiled) until chosen, and never drawn at Low and Medium. */
export const FX10_RAYS = FX10.ssr | FX10.refr | FX10.taa;
/** strengths, in the order the shaders read them: u_fx10a = (micro, ao, reflections, refraction), u_fx10b = (temporal, air, edge, wide colour) */
export const S10 = { micro: 0, ao: 1, ssr: 2, refr: 3, taa: 4, vol: 5, edge: 6, p3: 7 } as const;
export const S10_DEF = [1, 1, 1, 1, 1, 1, 1, 1];

export function fx10Defines(fx: number): string {
  if (!fx) return '';
  let d = '#define V10 1\nuniform vec4 u_fx10a;\nuniform vec4 u_fx10b;\n';
  for (const [k, bit] of Object.entries(FX10)) if (fx & bit) d += `#define V10_${k.toUpperCase()} 1\n`;
  return d;
}

/** 10.1: measured normal-incidence reflectance (linear) in place of the hand-set metal colours of the materials style.
 *  Index = material id (1 wall steel, 2 feed brass, 6 heater copper); the others keep their own models. */
export const METALS10: Record<number, [number, number, number]> = {
  1: [0.56, 0.57, 0.58], // steel / iron alloy
  2: [0.93, 0.71, 0.38], // brass
  6: [0.955, 0.638, 0.538], // copper
};

/** 10.1: second-order spherical harmonics of an environment given as six RGBM(x8) faces of size n (GL cube face order and
 *  orientation, as the bake writes them), already convolved with the cosine lobe and divided by pi: evaluating them at a
 *  normal gives the diffuse light to multiply an albedo by. (Ramamoorthi and Hanrahan 2001; own code.) */
export function shFromFaces(faces: Uint8Array[], n: number): Float32Array {
  const c = new Float64Array(27);
  for (let f = 0; f < 6; f++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const s = ((x + 0.5) / n) * 2 - 1, t = ((y + 0.5) / n) * 2 - 1;
    const d = f === 0 ? [1, -t, -s] : f === 1 ? [-1, -t, s] : f === 2 ? [s, 1, t] : f === 3 ? [s, -1, -t] : f === 4 ? [s, -t, 1] : [-s, -t, -1];
    const l2 = 1 + s * s + t * t, l = Math.sqrt(l2), w = 4 / (n * n * l2 * l); // solid angle of the texel
    const X = d[0] / l, Y = d[1] / l, Z = d[2] / l;
    const b = [0.282095, 0.488603 * Y, 0.488603 * Z, 0.488603 * X, 1.092548 * X * Y, 1.092548 * Y * Z, 0.315392 * (3 * Z * Z - 1), 1.092548 * X * Z, 0.546274 * (X * X - Y * Y)];
    const i = (y * n + x) * 4, F = faces[f], m = (F[i + 3] / 255) * 8;
    for (let k = 0; k < 9; k++) for (let ch = 0; ch < 3; ch++) c[k * 3 + ch] += (F[i + ch] / 255) * m * b[k] * w;
  }
  // cosine lobe (pi, 2pi/3, pi/4) over pi, times the basis constants, so the shader only needs polynomials of the normal
  const A = [1, 2 / 3, 2 / 3, 2 / 3, 0.25, 0.25, 0.25, 0.25, 0.25];
  const B = [0.282095, 0.488603, 0.488603, 0.488603, 1.092548, 1.092548, 0.315392, 1.092548, 0.546274];
  const o = new Float32Array(27);
  for (let k = 0; k < 9; k++) for (let ch = 0; ch < 3; ch++) o[k * 3 + ch] = c[k * 3 + ch] * A[k] * B[k];
  return o;
}

/** GLSL for 10.1, placed inside SHADING after the v8 helpers (needs envStudio, envBRDFApprox, D_GGX, u_lightDir, u_lightCol). */
export const PBR10 = `
uniform vec3 u_sh10[9]; // ambient light: the sky, land and studio panels the reflections show, as spherical harmonics
vec3 ambient10(vec3 n) {
  vec3 c = u_sh10[0] + u_sh10[1] * n.y + u_sh10[2] * n.z + u_sh10[3] * n.x
         + u_sh10[4] * (n.x * n.y) + u_sh10[5] * (n.y * n.z) + u_sh10[6] * (3.0 * n.z * n.z - 1.0)
         + u_sh10[7] * (n.x * n.z) + u_sh10[8] * (n.x * n.x - n.y * n.y);
  return max(c, vec3(0.0));
}
// Fresnel for metals with a tint near grazing (the "F82" form: Kutz, Hasan and Edmondson 2021), so coloured metals keep
// their hue toward the edge instead of washing out to white; dielectrics use tint 1, which is Schlick's formula
vec3 fresnel10(vec3 F0, float c, float tint) {
  float m = 1.0 - c, m2 = m * m, m5 = m2 * m2 * m;
  vec3 f = F0 + (1.0 - F0) * m5;
  // value Schlick gives at cos = 1/7, pulled down by the tint
  vec3 fb = F0 + (1.0 - F0) * 0.462664;
  return clamp(f - fb * (1.0 - tint) * 17.6513 * c * m5 * m, 0.0, 1.0);
}
// height-correlated Smith visibility (Heitz 2014)
float vis10(float NoV, float NoL, float a) {
  float a2 = a * a;
  return 0.5 / max(NoL * sqrt(NoV * NoV * (1.0 - a2) + a2) + NoV * sqrt(NoL * NoL * (1.0 - a2) + a2), 1e-4);
}
vec3 pbr10(vec3 N, vec3 V, vec3 albedo, float metal, float rough, float shadow, float ao) {
  rough = clamp(rough, 0.045, 1.0);
  float a = rough * rough;
  vec3 L = u_lightDir, H = normalize(L + V);
  float NoV = max(dot(N, V), 1e-3), NoL = max(dot(N, L), 0.0), NoH = max(dot(N, H), 0.0), VoH = max(dot(V, H), 0.0);
  vec3 F0 = mix(vec3(0.04), albedo, metal);
  float tint = mix(1.0, 0.72, metal);
  // directional reflectance of the rough surface, and what bounces between its facets instead of being lost
  float dfg0 = envBRDFApprox(vec3(0.0), rough, NoV).r, dfg1 = envBRDFApprox(vec3(1.0), rough, NoV).r;
  vec3 ess = mix(vec3(dfg0), vec3(dfg1), F0); // the approximation is linear in F0
  float gz = 1.0 - NoV; gz *= gz; gz *= gz; // near grazing a coloured metal keeps its hue
  ess *= 1.0 - (1.0 - tint) * 0.7 * gz;
  vec3 comp = 1.0 + F0 * (1.0 / max(dfg1, 0.2) - 1.0);
  // the key light is a softbox that the reflection cube already holds, so its highlight comes from the cube (one light, one
  // highlight); a narrow part stands for the sun behind it, which the cube cannot hold
  vec3 spec = D_GGX(NoH, a) * vis10(NoV, NoL, a) * fresnel10(F0, VoH, tint) * comp * 0.5;
  vec3 kd = (1.0 - ess * comp) * (1.0 - metal);  // light that was not reflected is what is left to scatter
  vec3 direct = (kd * albedo / PI + spec) * u_lightCol * 3.2 * NoL * shadow;
#ifdef V8_MAT
  vec3 R = reflect(-V, dot(g_bent8, g_bent8) > 0.0 ? g_bent8 : N);
#else
  vec3 R = reflect(-V, N);
#endif
#ifdef V10_AO
  // 10.4: ambient light arrives from the open direction; a reflection is hidden when it looks outside the open cone
  vec3 Nb = dot(g_bent10, g_bent10) > 0.0 ? normalize(mix(N, g_bent10, u_fx10a.y * 0.8)) : N;
  float cone = sqrt(max(1.0 - ao, 0.0));
  float so = mix(1.0, smoothstep(cone - 0.25 - a, cone + 0.25 + a, dot(R, Nb)), smoothstep(0.98, 0.7, ao)) * mix(1.0, ao, sqrt(a));
  vec3 envS = envStudio(R, rough) * ess * comp * mix(0.6, 1.0, shadow) * so;
  vec3 envD = ambient10(Nb) * albedo * kd * aoTint10(ao, albedo);
#else
  float so = clamp(pow(NoV + ao, exp2(-16.0 * a - 1.0)) - 1.0 + ao, 0.0, 1.0);
  vec3 envS = envStudio(R, rough) * ess * comp * mix(0.6, 1.0, shadow) * so;
  vec3 envD = ambient10(N) * albedo * kd * ao;
#endif
  return direct + envS + envD;
}
`;

/** The release this build is: 10.1 to 10.9 were built on one code base, and a build offers the parts up to its own release. */
export const REL10 = 9;
/** Menu rows: name, short note, strength index and range (no index: a switch only), release the part belongs to. */
export const FX10_ROWS: { bit: number; name: string; rel: number; note?: string; idx?: number; max?: number; def?: number }[] = [
  { bit: FX10.pbr, rel: 1, name: 'Physical materials', note: 'measured metals, light from the sky and land' },
  { bit: FX10.micro, rel: 2, name: 'Fine shadows', idx: S10.micro },
  { bit: FX10.ssr, rel: 3, name: 'Reflections of matter', note: 'costly', idx: S10.ssr },
  { bit: FX10.ao, rel: 4, name: 'Ambient occlusion', idx: S10.ao },
  { bit: FX10.vol, rel: 5, name: 'Light in the air', idx: S10.vol, max: 200 },
  { bit: FX10.refr, rel: 6, name: 'Crystal refraction', note: 'costly', idx: S10.refr },
  { bit: FX10.taa, rel: 7, name: 'Steady reflections', note: 'costly, with the two above' },
  { bit: FX10.edge, rel: 7, name: 'Smooth edges' },
  { bit: FX10.p3, rel: 8, name: 'Wide colour', idx: S10.p3 },
].filter((r) => r.rel <= REL10);
export const FX10_ALL = FX10_ROWS.reduce((a, r) => a | r.bit, 0);
/** what is on until the user chooses */
export const FX10_DEF = FX10_ALL & ~FX10_RAYS;

/** v10.10: the bare plate is flat, so its lighting changes slowly across it. The vertex shader works it out once per cell (the
 *  same terms as pbr10: key light, mirrored studio, ambient) and the pixels only apply shadow, occlusion and the brushed grain. */
export const PLATE10_VS = `
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec4 u_plate;
uniform samplerCube u_env8;
uniform vec3 u_sh10[9];
out vec3 v_pD; out vec3 v_pS; out vec3 v_pA;
vec2 dfgAB(float rough, float NoV) {
  vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  return vec2(-1.04, 1.04) * a004 + r.zw;
}
void plate10(vec2 g) {
  vec3 V = normalize(u_eye - vec3(g.x, -g.y, 0.0)), L = u_lightDir, H = normalize(L + V);
  float rough = u_plate.z, metal = u_plate.y, a = rough * rough, a2 = a * a, alb = u_plate.x;
  float NoV = max(V.z, 1e-3), NoL = max(L.z, 0.0), NoH = max(H.z, 0.0), VoH = max(dot(V, H), 0.0);
  float F0 = mix(0.04, alb, metal), tint = mix(1.0, 0.72, metal);
  vec2 ab = dfgAB(rough, NoV);
  float ess = F0 * ab.x + ab.y, gz = 1.0 - NoV; gz *= gz; gz *= gz;
  ess *= 1.0 - (1.0 - tint) * 0.7 * gz;
  float comp = 1.0 + F0 * (1.0 / max(ab.x + ab.y, 0.2) - 1.0);
  float d = NoH * NoH * (a2 - 1.0) + 1.0, D = a2 / (3.14159265 * d * d);
  float vis = 0.5 / max(NoL * sqrt(NoV * NoV * (1.0 - a2) + a2) + NoV * sqrt(NoL * NoL * (1.0 - a2) + a2), 1e-4);
  float m1 = 1.0 - VoH, m5 = m1 * m1 * m1 * m1 * m1, fb = F0 + (1.0 - F0) * 0.462664;
  float F = clamp(F0 + (1.0 - F0) * m5 - fb * (1.0 - tint) * 17.6513 * VoH * m5 * m1, 0.0, 1.0);
  float kd = (1.0 - ess * comp) * (1.0 - metal);
  v_pD = (kd * alb / 3.14159265 + D * vis * F * comp * 0.5) * u_lightCol * 3.2 * NoL;
  vec4 e = textureLod(u_env8, vec3(-V.x, -V.y, V.z), sqrt(clamp(rough, 0.0, 1.0)) * 5.0);
  v_pS = e.rgb * (e.a * 8.0) * ess * comp;
  v_pA = max(u_sh10[0] + u_sh10[2] + 2.0 * u_sh10[6], vec3(0.0)) * alb * kd;
}
`;
