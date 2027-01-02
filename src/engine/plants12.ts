/**
 * v12 plants, drawn. Reads the plant layer and never writes it.
 *
 * Every stretch of stem or root is one instance of a curved, tapering tube that meets its neighbours without a seam; every
 * leaf and petal is one instance of a small folded mesh whose outline is in the geometry, so nothing is discarded and a
 * tile-based GPU can reject what lies behind. A shadow map seen from the key light, redrawn only when the plants change, puts
 * soft shade on the plants themselves, on the ground and on the plate. Wind is a sway in the vertex shader only.
 *
 * The depth of a plant (toward the viewer) is made up here from each node's random byte: the simulation is flat.
 */
import type { World } from '../sim/world';
import { COS, G, GENES, leafDir, NF, NK, PS, SIN, U, type Plants } from '../sim/plants';
import { EV, seasonWarmth, yearAngle } from '../sim/env';
import { program, type Program } from '../render/gl/util';

type GL = WebGL2RenderingContext;
const TUBES = 4600, LEAVES = 9000;
const TUBE_F = 12, LEAF_F = 11; // floats an instance
const SEGS = 4, ROWS = 6;
const SM_W = 512, SM_H = 640;

const COMMON_VS = `
uniform mat4 u_viewProj;
uniform vec4 u_wind; // two slow swings and their quarter turns
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec4 u_sm; // light plane: offset x, y, scale x, y
uniform float u_pix; // size of a drawn pixel, for each unit of distance
// the swing at a place: sin(time + place) from sines taken once a frame, so no large angles here
vec2 sway(vec2 p, float w) {
  float a = p.x * 0.055 + p.y * 0.021, b = p.x * 0.13 - p.y * 0.047;
  return vec2(u_wind.x * cos(a) + u_wind.y * sin(a) + 0.45 * (u_wind.z * cos(b) + u_wind.w * sin(b)), 0.0) * w;
}
#ifdef SHADOW
void emit(vec3 p) {
  vec2 q = p.xy - u_lightDir.xy / u_lightDir.z * p.z;
  gl_Position = vec4((q - u_sm.xy) * u_sm.zw * 2.0 - 1.0, 1.0 - p.z / 12.0 * 2.0, 1.0); // nearest the light wins
}
#endif
`;
const TUBE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a_p0; // start, radius
layout(location=1) in vec4 a_p1; // end, radius
layout(location=2) in vec4 a_t; // direction at the start, direction at the end
layout(location=3) in vec2 a_sw; // sway at either end
layout(location=4) in vec4 a_col; // colour, woodiness
${COMMON_VS}
out vec3 v_p;
out vec3 v_side;
out vec3 v_out;
out float v_x;
out float v_l;
flat out vec4 v_col;
void main() {
  float t = float(gl_VertexID >> 1) / ${SEGS.toFixed(1)}, s = float(gl_VertexID & 1) * 2.0 - 1.0;
  vec3 a = a_p0.xyz, b = a_p1.xyz;
  a.xy += sway(a.xy, a_sw.x); b.xy += sway(b.xy, a_sw.y);
  float L = length(b - a);
  vec3 ta = vec3(a_t.xy, 0.0) * L * 0.8, tb = vec3(a_t.zw, 0.0) * L * 0.8;
  float t2 = t * t, t3 = t2 * t;
  vec3 c = a * (2.0 * t3 - 3.0 * t2 + 1.0) + ta * (t3 - 2.0 * t2 + t) + b * (3.0 * t2 - 2.0 * t3) + tb * (t3 - t2);
  vec3 d = a * (6.0 * t2 - 6.0 * t) + ta * (3.0 * t2 - 4.0 * t + 1.0) + b * (6.0 * t - 6.0 * t2) + tb * (3.0 * t2 - 2.0 * t);
  d = normalize(d + vec3(0.0, 1e-5, 0.0));
  float r = mix(a_p0.w, a_p1.w, t);
#ifndef SHADOW
  r = max(r, 0.75 * u_pix * (u_viewProj * vec4(c, 1.0)).w); // never thinner than a pixel, so fine roots stay whole lines
#endif
#ifdef SHADOW
  vec3 side = normalize(cross(d, u_lightDir));
  emit(c + side * s * r);
#else
  vec3 V = normalize(u_eye - c);
  vec3 side = normalize(cross(d, V));
  vec3 up = cross(side, d);
  vec3 p = c + side * s * r + V * r * 0.6;
  v_p = p; v_side = side; v_out = up; v_x = s; v_l = t * L; v_col = a_col;
  gl_Position = u_viewProj * vec4(p, 1.0);
#endif
}`;
const LEAF_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a_p; // foot, length
layout(location=1) in vec4 a_d; // direction, half width as a share of the length
layout(location=2) in float a_sw;
layout(location=3) in vec4 a_col; // colour, shine
layout(location=4) in vec4 a_s; // shape: where it is widest, how pointed, roll, droop
${COMMON_VS}
out vec3 v_p;
out vec3 v_n;
out vec2 v_q;
flat out vec4 v_col;
void main() {
  float t = float(gl_VertexID / 3) / ${ROWS.toFixed(1)}, s = float(gl_VertexID % 3) - 1.0;
  float L = a_p.w;
  vec3 D = a_d.xyz;
  // the blade's own cross direction, rolled toward or away from the viewer
  vec3 Z = vec3(0.0, 0.0, 1.0);
  vec3 B0 = normalize(cross(Z, D) + vec3(1e-5, 0.0, 0.0)), N0 = cross(D, B0);
  float ro = (a_s.z - 0.5) * 3.1;
  float cr = cos(ro), sr = sin(ro);
  vec3 B = B0 * cr + N0 * sr, N = N0 * cr - B0 * sr;
  float k = mix(0.45, 1.7, a_s.x), e = mix(0.35, 1.5, a_s.y);
  float tm = k / (k + e);
  float w = pow(t + 1e-4, k) * pow(1.0 - t + 1e-4, e) / (pow(tm, k) * pow(1.0 - tm, e));
  float half_ = a_d.w * L * w;
  float droop = a_s.w * 1.3;
  vec3 c = a_p.xyz + D * L * t * (1.0 - 0.25 * droop * t) + vec3(0.0, -1.0, 0.0) * L * droop * t * t * 0.55 + N * L * (a_s.z > 0.85 ? 0.03 : 0.16) * sin(3.14159 * t);
  float fold = a_s.z > 0.85 ? -0.08 : 0.35; // a floating leaf lies flat
  vec3 p = c + B * s * half_ + N * abs(s) * half_ * fold;
  vec2 w2 = sway(a_p.xy, a_sw);
  w2 += vec2(u_wind.z * cos(a_p.x * 0.7) + u_wind.w * sin(a_p.y * 0.9), u_wind.x * sin(a_p.x * 0.5)) * 0.05 * L * t * min(a_sw * 2.0, 1.0); // leaves flutter a little more than what they hang on
  p.xy += w2;
#ifdef SHADOW
  emit(p);
#else
  vec3 n = normalize(N - B * s * fold * 1.4 - D * 0.5 * cos(3.14159 * t) * 0.4);
  v_p = p; v_n = n; v_q = vec2(s * w, t); v_col = a_col;
  gl_Position = u_viewProj * vec4(p, 1.0);
#endif
}`;
const SHADOW_FS = `#version 300 es
precision mediump float;
void main() {}`;

const lit = (env: boolean, tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
precision highp sampler2DShadow;
${env ? 'uniform samplerCube u_env8;' : ''}
uniform sampler2DShadow u_smap;
uniform sampler2D u_wa; // v11's liquid, ice, steam
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform vec4 u_sm;
uniform int u_direct;
uniform int u_shadow;
out vec4 o;
${tonemap}
vec3 env(vec3 r, float rough) {
${env ? '  vec4 e = textureLod(u_env8, r, sqrt(rough) * 5.0); return e.rgb * (e.a * 8.0);' : '  return mix(vec3(0.06, 0.07, 0.09), vec3(0.5, 0.56, 0.66), smoothstep(-0.2, 0.9, r.y)) * (1.0 - 0.4 * rough);'}
}
float shade(vec3 p) {
  if (u_shadow == 0) return 1.0;
  vec2 q = (p.xy - u_lightDir.xy / u_lightDir.z * p.z - u_sm.xy) * u_sm.zw;
  float z = 1.0 - p.z / 12.0 - 0.035;
  const vec2 e = vec2(1.0 / ${SM_W.toFixed(1)}, 1.0 / ${SM_H.toFixed(1)});
  return 0.25 * (texture(u_smap, vec3(q + e * vec2(-0.75, -0.25), z)) + texture(u_smap, vec3(q + e * vec2(0.25, -0.75), z)) + texture(u_smap, vec3(q + e * vec2(0.75, 0.25), z)) + texture(u_smap, vec3(q + e * vec2(-0.25, 0.75), z)));
}
// what stands in water is seen through it
vec3 wade(vec3 c, vec3 p) {
  float f = texture(u_wa, vec2(p.x, -p.y) / u_size).r;
  return mix(c, c * vec3(0.22, 0.42, 0.5) + vec3(0.004, 0.04, 0.075), smoothstep(0.35, 0.65, f));
}
void done(vec3 c, vec3 p) {
  c = wade(c, p);
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`;
const tubeFs = (env: boolean, tm: string): string => `${lit(env, tm)}
in vec3 v_p;
in vec3 v_side;
in vec3 v_out;
in float v_x;
in float v_l;
flat in vec4 v_col;
void main() {
  float x = clamp(v_x, -1.0, 1.0);
  vec3 N = normalize(v_side * x + v_out * sqrt(1.0 - x * x));
  vec3 V = normalize(u_eye - v_p), H = normalize(V + u_lightDir);
  float wood = v_col.a;
  // bark: long uneven ridges round the stem, from a few multiplications
  vec2 q = vec2((x + 2.0) * 3.0, v_p.y * 0.55 + v_p.x * 0.2);
  vec2 i = floor(q); vec2 f = fract(q);
  float h0 = fract(i.x * 0.3183 + i.y * 0.7071), h1 = fract(i.x * 0.3183 + (i.y + 1.0) * 0.7071);
  float ridge = abs(f.x - 0.5) * 2.0, m = mix(h0, h1, f.y * f.y * (3.0 - 2.0 * f.y));
  float bark = wood * (0.45 * smoothstep(0.55, 1.0, ridge) + 0.3 * m);
  vec3 c = v_col.rgb * (1.0 - bark);
  float s = shade(v_p);
  float d = dot(N, u_lightDir);
  vec3 amb = env(N, 0.9) * 0.55 + 0.05;
  vec3 k = c * (u_lightCol * (max(d, 0.0) * 0.95 * s + mix(0.10, 0.0, wood) * max(0.0, 0.4 - d) * s) * 1.5 + amb);
  float g = mix(0.22, 0.05, wood);
  k += u_lightCol * s * g * pow(max(dot(N, H), 0.0), mix(28.0, 10.0, wood)) + env(reflect(-V, N), 0.5) * 0.05 * (1.0 - wood);
  done(k, v_p);
}`;
const leafFs = (env: boolean, tm: string): string => `${lit(env, tm)}
in vec3 v_p;
in vec3 v_n;
in vec2 v_q;
flat in vec4 v_col;
void main() {
  vec3 V = normalize(u_eye - v_p);
  vec3 N = normalize(v_n);
  if (dot(N, V) < 0.0) N = -N;
  vec3 H = normalize(V + u_lightDir);
  float s = shade(v_p);
  float d = dot(N, u_lightDir);
  float ax = abs(v_q.x);
  // midrib and side veins
  float rib = 1.0 - smoothstep(0.02, 0.10, ax);
  float vein = abs(fract((v_q.y - ax * 0.35) * 7.0) - 0.5) * 2.0;
  float pale = rib * 0.35 + (1.0 - smoothstep(0.0, 0.22, vein)) * 0.10 * v_col.a;
  vec3 c = mix(v_col.rgb, v_col.rgb * 1.5 + 0.03, pale);
  c *= 0.86 + 0.2 * v_q.y;
  vec3 amb = env(N, 0.9) * 0.55 + 0.05;
  // light from behind shines through, warmer than the leaf itself
  float through = max(-d, 0.0) * 0.8 + 0.06;
  vec3 k = c * (u_lightCol * max(d, 0.0) * 1.45 * s + amb) + c * vec3(1.3, 1.1, 0.4) * u_lightCol * through * 0.75 * s;
  k += u_lightCol * s * 0.16 * v_col.a * pow(max(dot(N, H), 0.0), 22.0) + env(reflect(-V, N), 0.35) * 0.06 * v_col.a;
  done(k, v_p);
}`;
const GROUND_VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec2 u_size;
out vec3 v_p;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * u_size;
  v_p = vec3(q.x, -q.y, 0.9);
  gl_Position = u_viewProj * vec4(q.x, -q.y, 2.12, 1.0);
}`;
const GROUND_FS = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
uniform sampler2DShadow u_smap;
uniform vec3 u_lightDir;
uniform vec4 u_sm;
in vec3 v_p;
out vec4 o;
void main() {
  vec2 q = (v_p.xy - u_lightDir.xy / u_lightDir.z * v_p.z - u_sm.xy) * u_sm.zw;
  float z = 1.0 - v_p.z / 12.0 - 0.03, s = 0.0;
  const vec2 e = vec2(1.6 / ${SM_W.toFixed(1)}, 1.6 / ${SM_H.toFixed(1)});
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) s += texture(u_smap, vec3(q + e * vec2(float(i) + 0.3 * float(j), float(j) - 0.3 * float(i)), z));
  o = vec4(0.0, 0.0, 0.0, 0.62 * (1.0 - s / 9.0));
}`;

/** Petal colours along the gene, as stops: fern brown, straw, yellow, blossom, violet, magenta, rose white. */
const PETALS: [number, number, number, number][] = [[0, 0.20, 0.11, 0.03], [30, 0.50, 0.36, 0.12], [85, 0.90, 0.58, 0.04], [130, 0.92, 0.66, 0.70], [175, 0.30, 0.16, 0.72], [220, 0.85, 0.07, 0.26], [255, 0.95, 0.62, 0.72]];
function petalColour(g: number): [number, number, number] {
  let k = 1;
  while (k < PETALS.length - 1 && PETALS[k][0] < g) k++;
  const a = PETALS[k - 1], b = PETALS[k], t = (g - a[0]) / (b[0] - a[0]);
  return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
}
/** Leaf colour from two genes: from yellow green to blue green, dark to pale. */
export function leafColour(hue: number, pale: number): [number, number, number] {
  const t = Math.max(0, Math.min(1, (hue - 50) / 130)), v = 0.62 + pale / 260;
  return [(0.150 - 0.115 * t) * v, (0.215 - 0.05 * t) * v, (0.030 + 0.055 * t) * v];
}

export class PlantLayer {
  private tf = new Float32Array(TUBES * TUBE_F);
  private tu = new Uint8Array(this.tf.buffer);
  private lf = new Float32Array(LEAVES * LEAF_F);
  private lu = new Uint8Array(this.lf.buffer);
  private nt = 0;
  private nl = 0;
  private z: Float32Array;
  private dz: Float32Array;
  private sway: Float32Array;
  private tubeBuf: WebGLBuffer | null = null;
  private leafBuf: WebGLBuffer | null = null;
  private idx: WebGLBuffer | null = null;
  private tubeVao: WebGLVertexArrayObject | null = null;
  private leafVao: WebGLVertexArrayObject | null = null;
  private blank: WebGLTexture | null = null;
  private smap: WebGLTexture | null = null;
  private sfb: WebGLFramebuffer | null = null;
  private progs = new Map<string, Program>();
  private lastTick = -1;
  private lastN = -1;
  private lastGiven = -1;
  private from: Plants | null = null;
  private stale = true;
  /** For readings: instances and time of the last pack. */
  drawn = { tubes: 0, leaves: 0 };
  packMs = 0;

  constructor(private gl: GL, readonly gw: number, readonly gh: number, private tonemap: string) {
    this.z = new Float32Array(4096);
    this.dz = new Float32Array(4096);
    this.sway = new Float32Array(4096);
  }

  private tube(ax: number, ay: number, az: number, ar: number, bx: number, by: number, bz: number, br: number, tx: number, ty: number, ux: number, uy: number, sa: number, sb: number, r: number, g: number, b: number, wood: number): void {
    if (this.nt >= TUBES) return;
    const f = this.tf, o = this.nt++ * TUBE_F;
    f[o] = ax; f[o + 1] = -ay; f[o + 2] = az; f[o + 3] = ar;
    f[o + 4] = bx; f[o + 5] = -by; f[o + 6] = bz; f[o + 7] = br;
    // directions are stored as signed bytes, colour as bytes, sway as floats
    const u = this.tu, q = (o + 8) * 4;
    f[o + 8] = 0;
    u[q] = (tx * 127) & 255; u[q + 1] = (-ty * 127) & 255; u[q + 2] = (ux * 127) & 255; u[q + 3] = (-uy * 127) & 255;
    f[o + 9] = sa; f[o + 10] = sb;
    const c = (o + 11) * 4;
    u[c] = lin(r); u[c + 1] = lin(g); u[c + 2] = lin(b); u[c + 3] = wood * 255;
  }
  private leaf(x: number, y: number, z: number, L: number, dx: number, dy: number, dz: number, wide: number, sw: number, r: number, g: number, b: number, shine: number, peak: number, point: number, roll: number, droop: number): void {
    if (this.nl >= LEAVES || L <= 0.05) return;
    const f = this.lf, o = this.nl++ * LEAF_F;
    const n = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);
    f[o] = x; f[o + 1] = -y; f[o + 2] = z; f[o + 3] = L;
    f[o + 4] = dx * n; f[o + 5] = -dy * n; f[o + 6] = dz * n; f[o + 7] = wide;
    f[o + 8] = sw;
    const u = this.lu, c = (o + 9) * 4;
    u[c] = lin(r); u[c + 1] = lin(g); u[c + 2] = lin(b); u[c + 3] = shine * 255;
    u[c + 4] = clamp01(peak) * 255; u[c + 5] = clamp01(point) * 255; u[c + 6] = clamp01(roll) * 255; u[c + 7] = clamp01(droop) * 255;
  }

  /** Turns the plants into instances. Only when they have changed. */
  private pack(w: World, p: Plants): void {
    this.nt = this.nl = 0;
    const { z, dz, sway } = this;
    const f = w.ext!.fluid!;
    // v13: as the cold season comes, woody kinds turn, each leaf in its own time
    const env = w.ext!.env, fall = env && env.rules & EV.year && yearAngle(env) > 112 && yearAngle(env) < 226 ? Math.max(0, Math.min(1, (env.climate.base + env.warm + 18 - seasonWarmth(env)) / 46)) : 0;
    const many = p.n > 2600; // with very many plants each twig carries one leaf instead of three
    for (let i = 0; i < p.n; i++) {
      const k = p.who[i], q = p.par[i], kind = p.kind[i], o = k * GENES, rn = p.rnd[i] / 255;
      const x = p.x[i] / U, y = p.y[i] / U, gene = p.gene;
      const wood = gene[o + G.WOOD];
      const root = kind === NK.ROOT;
      const cell = Math.min(w.n - 1, Math.max(0, (y | 0) * w.w + (x | 0)));
      const wet = f.liq[cell] > 1 << 19;
      if (q < 0) {
        z[i] = 2.5 + (k % 5) * 0.28;
        dz[i] = 0;
        sway[i] = 0;
        continue;
      }
      const x0 = p.x[q] / U, y0 = p.y[q] / U;
      const fresh = p.par[q] < 0 || p.ord[i] !== p.ord[q];
      // a new branch sets off toward the viewer or away, and straightens as it goes
      dz[i] = root ? 0 : fresh ? (rn - 0.42) * (p.ord[i] === 0 ? 0.5 : 1.5) : dz[q] * 0.8 + (rn - 0.5) * 0.12;
      z[i] = root ? 1.72 + rn * 0.25 : Math.max(2.1, Math.min(7.5, z[q] + dz[i] * (p.len[i] / 255)));
      sway[i] = root || wet ? 0 : Math.min(3, sway[q] + 0.012 + 0.05 / (1 + p.gir[i] / 14));
      const ill = Math.min(1, Math.max(0, (p.ill[i] - 24) / 150));
      const lc = leafColour(gene[o + G.HUE], gene[o + G.PALE]);
      const r1 = Math.max(0.1, p.gir[i] / U) * (p.form[i] & NF.TIP ? 0.75 : 1), r0 = p.par[q] < 0 || fresh ? r1 * 1.12 : Math.max(r1, Math.min(p.gir[q] / U, r1 * 1.5));
      const c1 = COS[p.dir[i]] / 1024, s1 = SIN[p.dir[i]] / 1024;
      const pd = fresh ? p.dir[i] : p.dir[q];
      const c0 = COS[pd] / 1024, s0 = SIN[pd] / 1024;
      const len = p.len[i] / 255;
      if (kind !== NK.FLOWER) {
        let r: number, g: number, b: number, hard = 0;
        if (root) { const t = Math.min(1, p.gir[i] / 40); r = 0.50 - 0.28 * t; g = 0.40 - 0.26 * t; b = 0.26 - 0.18 * t; hard = t * 0.8; }
        else {
          hard = wood > 90 ? Math.min(1, Math.max(0, (p.gir[i] - 14) / 26)) : 0;
          r = lc[0] * 1.25 + (0.21 - lc[0] * 1.25) * hard; g = lc[1] * 0.95 + (0.145 - lc[1] * 0.95) * hard; b = lc[2] * 1.1 + (0.095 - lc[2] * 1.1) * hard;
        }
        r += (0.24 - r) * ill; g += (0.15 - g) * ill; b += (0.06 - b) * ill;
        this.tube(x0, y0, z[q] > 0 && !root ? z[q] : z[i], r0, x, y, z[i], r1, c0, s0, c1, s1, root ? 0 : sway[q], sway[i], r, g, b, hard);
      }
      const sw = sway[i];
      if (kind === NK.FLOWER) { this.bloom(p, i, k, x0, y0, z[q], sway[q], len, ill); continue; }
      if (root || p.leaf[i] < 4) continue;
      // ---- leaves
      const L = p.leaf[i] / 16, shape = gene[o + G.SHAPE];
      const dry = p.wat[i] < 400 * ((p.leaf[i] * p.leaf[i]) / 48) ? 0.35 : 0;
      const old = Math.min(1, ill * 1.6);
      const v = 0.86 + 0.3 * rn;
      let r = lc[0] * v, g = lc[1] * v, b = lc[2] * v;
      // yellow first, then brown
      const y1 = Math.min(1, old * 2), br = Math.max(0, old * 2 - 1);
      r += (0.42 - r) * y1; g += (0.28 - g) * y1; b += (0.03 - b) * y1;
      r += (0.16 - r) * br; g += (0.085 - g) * br; b += (0.03 - b) * br;
      if (fall > 0 && wood > 90) {
        const t = Math.max(0, Math.min(1, fall * 1.9 - rn * 0.9)), u = (p.rnd[i] * 7 + k * 53) % 256 / 256;
        r += (0.34 + 0.22 * u - r) * t; g += (0.05 + 0.2 * (1 - u) - g) * t; b += (0.015 - b) * t;
      }
      if (p.form[i] & NF.FLOAT) {
        const s = p.form[i] & NF.SIDE ? 1 : -1;
        this.leaf(x - s * L * 0.3, y - 0.1, 2.6 + rn * 1.6, L, s, 0, 0, 0.36, 0, r, g, b, 0.9, 0.12, 0.05, 0.93, 0);
        continue;
      }
      const a = leafDir(p, i), ca = COS[a] / 1024, sa = SIN[a] / 1024;
      const tilt = (rn - 0.35) * 0.9;
      const blade = shape < 64;
      const wide = blade ? 0.055 + shape / 1800 : 0.15 + Math.min(shape, 170) / 900;
      const peak = blade ? 0.12 : 0.3, point = blade ? 0.35 : 0.55;
      const droop = Math.min(1, (blade ? 0.3 : 0.16) + dry + old * 0.5 + (shape > 160 ? 0.15 : 0));
      const roll = 0.5 + (rn - 0.5) * 0.55;
      const e = p.gir[i] / U * 0.7;
      const put = (da: number, size: number, dt: number): void => {
        const cd = Math.cos(da), sd = Math.sin(da);
        const ux = ca * cd - sa * sd, uy = ca * sd + sa * cd;
        this.leaf(x + ux * e, y + uy * e, z[i] + (dt > 0 ? 0.12 : 0), L * size, ux, uy, tilt + dt, wide, sw, r, g, b, 0.75, peak, point, roll + dt * 0.3, droop);
      };
      if (wood > 100 && shape < 160 && !many) { put(-0.55, 0.78, 0.35); put(0.5, 0.82, -0.3); put(0, 1, 0.1); }
      else put(0, 1, 0);
      if (shape > 160) {
        // leaflets stand in pairs along the stalk
        const ang = (((a - p.dir[i] + 128) & 255) - 128) * (Math.PI / 128);
        put(-2 * ang, 1, 0.15);
      }
    }
    // seeds
    for (let k = 0; k < p.st.length; k++) {
      if (p.st[k] !== PS.SEED) continue;
      const x = p.sx[k] / U, y = p.sy[k] / U, a = (k * 37 + p.wait[k] * 2) & 255, c = COS[a] / 1024 * 0.75, s = SIN[a] / 1024 * 0.75;
      // drawn a little larger than it is, and pale, so a sown seed can be seen on dark ground
      const t = p.gene[k * GENES + G.HUE] / 255, sr = 0.42 - 0.12 * t, sg = 0.27, sb = 0.10 + 0.05 * t;
      this.tube(x - c, y - s, 2.5, 0.18, x, y, 2.6, 0.46, c * 2, s * 2, c * 2, s * 2, 0, 0, sr, sg, sb, 0.15);
      this.tube(x, y, 2.6, 0.46, x + c, y + s, 2.5, 0.12, c * 2, s * 2, c * 2, s * 2, 0, 0, sr, sg, sb, 0.15);
      if (p.gene[k * GENES + G.SEED] > 100 && p.old[k] === 0 && f.liq[Math.min(w.n - 1, (y | 0) * w.w + (x | 0))] === 0) {
        // a flying seed still has its plume
        for (let m = -1; m <= 1; m++) this.leaf(x, y - 0.3, 2.4, 1.5, m * 0.55, -1, 0.2, 0.05, 0, 0.62, 0.6, 0.55, 0.2, 0.9, 0.3, 0.5, 0);
      }
    }
  }

  private bloom(p: Plants, i: number, k: number, x: number, y: number, z: number, sw: number, open: number, ill: number): void {
    const o = k * GENES, g = p.gene[o + G.PETAL], rn = p.rnd[i] / 255;
    const c = petalColour(g);
    const a = p.dir[i], ux = COS[a] / 1024, uy = SIN[a] / 1024;
    const fade = (v: number, to: number) => v + (to - v) * ill;
    const grow = 0.35 + 0.65 * open;
    if (g < 60) {
      // a spike of small husks
      for (let m = 0; m < 9; m++) {
        const t = m / 9 * 3.4 * grow, s = m & 1 ? 1 : -1;
        this.leaf(x + ux * t, y + uy * t, z + 0.1, 1.15 * grow, ux + -uy * s * 0.5, uy + ux * s * 0.5, 0.25, 0.16, sw, fade(c[0], 0.2), fade(c[1], 0.12), fade(c[2], 0.04), 0.2, 0.4, 0.6, 0.5, 0.1);
      }
      return;
    }
    const lily = p.gene[o + G.FLOAT] > 128;
    const n = lily ? 11 : 5 + (g % 4), size = (lily ? 3.4 : 1.7 + (g / 255) * 1.2) * grow;
    // the face of the flower turns a little toward the viewer
    let ax = ux * 0.62, ay = uy * 0.62 - 0.1, az = 0.78;
    const an = 1 / Math.hypot(ax, ay, az); ax *= an; ay *= an; az *= an;
    // two directions across it
    let bx = -ay, by = ax, bz = 0;
    const bn = 1 / Math.max(1e-4, Math.hypot(bx, by)); bx *= bn; by *= bn;
    const dx = ay * bz - az * by, dy = az * bx - ax * bz, dz = ax * by - ay * bx;
    for (let ring = lily ? 1 : 0; ring >= 0; ring--) {
      const cup = (1 - open) * 1.6 + (lily ? 0.35 + ring * 0.0 + (1 - ring) * 0.5 : 0.25);
      for (let m = 0; m < n; m++) {
        const th = ((m + ring * 0.5) / n) * Math.PI * 2 + rn * 6, ct = Math.cos(th), st = Math.sin(th);
        const v = 0.85 + 0.25 * ((m * 7 + i) % 5) / 5;
        this.leaf(x + ax * 0.15, y + ay * 0.15, z + 0.35 + (1 - ring) * 0.1, size * (ring ? 1 : lily ? 0.8 : 1), bx * ct + dx * st + ax * cup, by * ct + dy * st + ay * cup, bz * ct + dz * st + az * cup, lily ? 0.19 : 0.3, sw, fade(c[0] * v, 0.25), fade(c[1] * v, 0.15), fade(c[2] * v, 0.06), 0.25, 0.75, lily ? 0.5 : 0.12, 0.5, 0.05);
      }
    }
    // the eye of it
    const e = size * 0.16;
    this.tube(x + ax * 0.1, y + ay * 0.1, z + 0.45, e * 0.9, x + ax * e * 1.6, y + ay * e * 1.6, z + 0.5 + az * e * 1.4, e * 1.15, ax, ay, ax, ay, sw, sw, fade(0.85, 0.2), fade(0.5, 0.12), fade(0.05, 0.03), 0);
  }

  private setup(): void {
    const gl = this.gl;
    this.tubeBuf = gl.createBuffer(); this.leafBuf = gl.createBuffer(); this.idx = gl.createBuffer();
    this.tubeVao = gl.createVertexArray(); this.leafVao = gl.createVertexArray();
    gl.bindVertexArray(this.tubeVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.tubeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.tf.byteLength, gl.DYNAMIC_DRAW);
    const S = TUBE_F * 4;
    const at = (l: number, n: number, t: number, norm: boolean, stride: number, off: number) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, t, norm, stride, off); gl.vertexAttribDivisor(l, 1); };
    at(0, 4, gl.FLOAT, false, S, 0); at(1, 4, gl.FLOAT, false, S, 16); at(2, 4, gl.BYTE, true, S, 32); at(3, 2, gl.FLOAT, false, S, 36); at(4, 4, gl.UNSIGNED_BYTE, true, S, 44);
    gl.bindVertexArray(this.leafVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.leafBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.lf.byteLength, gl.DYNAMIC_DRAW);
    const T = LEAF_F * 4;
    at(0, 4, gl.FLOAT, false, T, 0); at(1, 4, gl.FLOAT, false, T, 16); at(2, 1, gl.FLOAT, false, T, 32); at(3, 4, gl.UNSIGNED_BYTE, true, T, 36); at(4, 4, gl.UNSIGNED_BYTE, true, T, 40);
    const ix: number[] = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < 2; c++) { const a = r * 3 + c; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.idx);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    gl.activeTexture(gl.TEXTURE0);
    this.smap = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.smap);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT16, SM_W, SM_H);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v);
    this.blank = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.blank);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    const was = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null;
    this.sfb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sfb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.smap, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, was);
  }

  private prog(key: string, vs: string, fs: string): Program {
    let p = this.progs.get(key);
    if (!p) { p = program(this.gl, vs, fs, 'plants12-' + key); this.progs.set(key, p); }
    return p;
  }
  /** Light plane: the grid, leaned over by the light, plus room for what stands out of it. */
  private plane(l: ArrayLike<number>): [number, number, number, number] {
    const kx = l[0] / l[2], ky = l[1] / l[2], h = 9;
    const x0 = Math.min(0, -kx * h) - 2, x1 = this.gw + Math.max(0, -kx * h) + 2, y0 = -this.gh + Math.min(0, -ky * h) - 2, y1 = Math.max(0, -ky * h) + 2;
    return [x0, y0, 1 / (x1 - x0), 1 / (y1 - y0)];
  }

  /** Packs and uploads what changed, and redraws the shadow map. Call before the scene target is bound. */
  prepare(w: World, lightDir: ArrayLike<number>, quality: { shadow: boolean }): boolean {
    const p = w.ext?.plants;
    if (!p) return false;
    const gl = this.gl;
    if (!this.tubeBuf) { this.setup(); this.stale = true; }
    if (this.stale || this.from !== p || (w.tick >> 2) !== this.lastTick || p.n !== this.lastN || p.given !== this.lastGiven) {
      const t0 = performance.now();
      this.pack(w, p);
      this.from = p; this.lastTick = w.tick >> 2; this.lastN = p.n; this.lastGiven = p.given; this.stale = false;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.tubeBuf);
      if (this.nt) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.tf, 0, this.nt * TUBE_F);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.leafBuf);
      if (this.nl) gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.lf, 0, this.nl * LEAF_F);
      this.packMs = this.packMs * 0.9 + (performance.now() - t0) * 0.1;
      if (quality.shadow) this.drawShadow(lightDir);
    }
    this.drawn = { tubes: this.nt, leaves: this.nl };
    return this.nt + this.nl > 0;
  }
  /** Forces a fresh pack (after an edit while paused, or a graphics change). */
  touch(): void { this.stale = true; }

  private drawShadow(l: ArrayLike<number>): void {
    const gl = this.gl, sm = this.plane(l);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sfb);
    gl.viewport(0, 0, SM_W, SM_H);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const def = (s: string) => s.replace('precision highp float;', 'precision highp float;\n#define SHADOW');
    for (const leaf of [false, true]) {
      const n = leaf ? this.nl : this.nt;
      if (!n) continue;
      const p = this.prog(leaf ? 'sl' : 'st', def(leaf ? LEAF_VS : TUBE_VS), SHADOW_FS), u = p.u;
      gl.useProgram(p.prog);
      gl.uniform3f(u.u_lightDir, l[0], l[1], l[2]);
      gl.uniform4f(u.u_sm, sm[0], sm[1], sm[2], sm[3]);
      gl.uniform4f(u.u_wind, 0, 0, 0, 0);
      gl.bindVertexArray(leaf ? this.leafVao : this.tubeVao);
      if (leaf) gl.drawElementsInstanced(gl.TRIANGLES, ROWS * 12, gl.UNSIGNED_SHORT, 0, n);
      else gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGS + 1) * 2, n);
    }
    gl.bindVertexArray(null);
  }

  /** Shade on the ground and the plate: over the finished matter, under the water. */
  drawGround(s: { viewProj: Float32Array; lightDir: ArrayLike<number>; quad: WebGLVertexArrayObject }): number {
    const gl = this.gl, p = this.prog('ground', GROUND_VS, GROUND_FS), u = p.u, sm = this.plane(s.lightDir);
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
    gl.uniform4f(u.u_sm, sm[0], sm[1], sm[2], sm[3]);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.smap); gl.uniform1i(u.u_smap, 0);
    gl.bindVertexArray(s.quad);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true); gl.disable(gl.BLEND);
    return 1;
  }

  draw(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; time: number; wind: number; height: number; direct: boolean; env: WebGLTexture | null; water: WebGLTexture | null; shadow: boolean; leaves: boolean }): number {
    const gl = this.gl, sm = this.plane(s.lightDir), key = s.env ? 'e' : 'p';
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    const amp = 0.35 + 0.65 * Math.abs(s.wind), a = s.time * 1.15, b = s.time * 2.3 + 1;
    let n = 0;
    for (const leaf of [true, false]) {
      const c = leaf ? (s.leaves ? this.nl : 0) : this.nt;
      if (!c) continue;
      const p = leaf ? this.prog('l' + key, LEAF_VS, leafFs(!!s.env, this.tonemap)) : this.prog('t' + key, TUBE_VS, tubeFs(!!s.env, this.tonemap));
      const u = p.u;
      gl.useProgram(p.prog);
      gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
      gl.uniform4f(u.u_wind, Math.sin(a) * amp + s.wind * 0.8, Math.cos(a) * amp, Math.sin(b) * amp, Math.cos(b) * amp);
      gl.uniform1f(u.u_pix, 2 / (s.height * Math.hypot(s.viewProj[1], s.viewProj[5], s.viewProj[9])));
      gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
      gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
      gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
      gl.uniform4f(u.u_sm, sm[0], sm[1], sm[2], sm[3]);
      gl.uniform2f(u.u_size, this.gw, this.gh);
      gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
      gl.uniform1i(u.u_shadow, s.shadow ? 1 : 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.smap); gl.uniform1i(u.u_smap, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.water ?? this.blank); gl.uniform1i(u.u_wa, 1);
      if (s.env) { gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_CUBE_MAP, s.env); gl.uniform1i(u.u_env8, 9); }
      gl.bindVertexArray(leaf ? this.leafVao : this.tubeVao);
      if (leaf) gl.drawElementsInstanced(gl.TRIANGLES, ROWS * 12, gl.UNSIGNED_SHORT, 0, c);
      else gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGS + 1) * 2, c);
      n++;
    }
    gl.bindVertexArray(null);
    return n;
  }

  dispose(): void {
    const gl = this.gl;
    for (const t of [this.smap, this.blank]) if (t) gl.deleteTexture(t);
    for (const b of [this.tubeBuf, this.leafBuf, this.idx]) if (b) gl.deleteBuffer(b);
    for (const v of [this.tubeVao, this.leafVao]) if (v) gl.deleteVertexArray(v);
    if (this.sfb) gl.deleteFramebuffer(this.sfb);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
    this.tubeBuf = this.leafBuf = this.idx = null;
    this.tubeVao = this.leafVao = null;
    this.smap = this.blank = null;
    this.sfb = null;
  }
}

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);
/** Colours are linear light; bytes hold them as they are, which is fine enough at leaf brightness. */
const lin = (v: number): number => (v <= 0 ? 0 : v >= 1 ? 255 : v * 255);
