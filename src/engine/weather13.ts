/**
 * v13 weather, drawn. Reads the weather layer and never writes it: lying snow as a soft sheet over what it covers, every drop
 * and flake the simulation has in the air, and the light of the hour as one tint over the finished scene.
 *
 * All of it is separate from the surface cache, so a changing sky never dirties a tile. Nothing here uses a sine of a
 * large number.
 */
import type { World } from '../sim/world';
import { cloudOf, DAY, EV, SNOW, sunOf, type Env } from '../sim/env';
import { M } from '../sim/materials';
import { program, type Program } from '../render/gl/util';

type GL = WebGL2RenderingContext;

const SNOW_VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec4 u_rect;
uniform float u_z;
out vec2 v_g;
out vec3 v_wp;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  v_g = mix(u_rect.xy, u_rect.zw, q);
  v_wp = vec3(v_g.x, -v_g.y, u_z);
  gl_Position = u_viewProj * vec4(v_wp, 1.0);
}`;
const snowFs = (tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D u_s; // amount, sparkle seed
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
float smoothTex(vec2 g) {
  vec2 p = g - 0.5, i = floor(p), f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3;
  vec2 pa = (i - 0.5 + w1 / a) / u_size, pb = (i + 1.5 + w3 / b) / u_size;
  return (texture(u_s, pa).r * a.x + texture(u_s, vec2(pb.x, pa.y)).r * b.x) * a.y + (texture(u_s, vec2(pa.x, pb.y)).r * a.x + texture(u_s, pb).r * b.x) * b.y;
}
void main() {
  float s = smoothTex(v_g);
  if (s < 0.1) discard;
  float w = clamp(fwidth(s), 0.02, 0.25), m = smoothstep(0.26 - w, 0.26 + w, s);
  const float e = 0.8;
  vec2 g = vec2(smoothTex(v_g + vec2(e, 0.0)) - smoothTex(v_g - vec2(e, 0.0)), smoothTex(v_g + vec2(0.0, e)) - smoothTex(v_g - vec2(0.0, e))) / e;
  // grains of light, fixed to the snow
  vec2 c = floor(v_g * 5.0);
  vec2 h = fract(c * vec2(0.1031, 0.1137)); h += dot(h, h.yx + 19.19);
  float r = fract((h.x + h.y) * h.x * 7.0);
  vec3 N = normalize(vec3(-g.x * 1.5 + (r - 0.5) * 0.14, g.y * 1.5 + (fract(r * 7.0) - 0.5) * 0.14, 1.0));
  vec3 V = normalize(u_eye - v_wp), H = normalize(V + u_lightDir);
  float d = max(dot(N, u_lightDir), 0.0), body = smoothstep(0.26, 0.85, s);
  vec3 col = mix(vec3(0.36, 0.46, 0.62), vec3(0.80, 0.84, 0.90), 0.3 + 0.7 * d) * (0.42 + 0.62 * d * u_lightCol) * (0.82 + 0.18 * body);
  col += u_lightCol * step(0.985, r) * pow(max(dot(N, H), 0.0), 12.0) * 0.9;
  if (u_direct == 1) col = DISPLAY(col);
  o = vec4(col, 1.0) * m * 0.97;
}`;

// stone walls of a landscape: weathered, layered rock over the machined panels of the laboratory
const rockFs = (tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D u_s; // rock
uniform sampler2D u_n;
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
float N4(vec2 g) { return texture(u_n, g).a; }
float cover(vec2 g) {
  vec2 p = g / u_size, e = 0.5 / u_size;
  return 0.25 * (texture(u_s, p + e).r + texture(u_s, p - e).r + texture(u_s, p + vec2(e.x, -e.y)).r + texture(u_s, p + vec2(-e.x, e.y)).r);
}
// height of the face: beds of unequal thickness that bend, each broken by joints at its own places, and a rough skin
vec2 face(vec2 g) {
  float bend = (N4(g * vec2(0.0035, 0.006)) - 0.5) * 9.0 + (N4(g * vec2(0.013, 0.02)) - 0.5) * 2.4;
  float y = (g.y + bend) / 6.5, row = floor(y), fy = y - row;
  float r0 = texture(u_n, vec2((row + 0.5) / 128.0, 0.26)).r;
  float cut = 0.5 + 0.18 * (r0 - 0.5); // a thinner bed inside each
  float bed = min(min(fy, 1.0 - fy), abs(fy - cut) + 0.03) * 6.5;
  float x = g.x / (9.0 + 7.0 * r0) + r0 * 17.0 + (N4(g * 0.02 + r0) - 0.5) * 0.9, col = floor(x), fx = x - col;
  float side = step(cut, fy), r1 = texture(u_n, vec2((col + 0.5) / 128.0, fract((row * 2.0 + side + 0.5) / 128.0))).g;
  float joint = abs(fx - 0.25 - 0.5 * r1) * (9.0 + 7.0 * r0);
  float crack = min(bed * 0.8, joint);
  float skin = N4(g * 0.045) * 0.5 + N4(g * 0.11) * 0.3 + N4(g * 0.27) * 0.2;
  return vec2(0.9 * smoothstep(0.0, 0.75, crack) + 1.5 * skin + 0.35 * r1, r1 * 0.5 + 0.5 * texture(u_n, vec2((row + 0.5) / 128.0, 0.6)).b);
}
void main() {
  float c = cover(v_g);
  if (c < 0.05) discard;
  float w = clamp(fwidth(c), 0.02, 0.3), m = smoothstep(0.3 - w, 0.3 + w, c);
  const float e = 0.3;
  vec2 f = face(v_g);
  float edge = smoothstep(0.35, 1.0, c);
  vec2 d = vec2(face(v_g + vec2(e, 0.0)).x - f.x, face(v_g + vec2(0.0, e)).x - f.x) / e;
  d += vec2(cover(v_g + vec2(0.7, 0.0)) - cover(v_g - vec2(0.7, 0.0)), cover(v_g + vec2(0.0, 0.7)) - cover(v_g - vec2(0.0, 0.7))) * 1.3;
  vec3 N = normalize(vec3(-d.x, d.y, 1.25));
  float l = max(dot(N, u_lightDir), 0.0), tone = f.y;
  vec3 a = mix(vec3(0.150, 0.142, 0.135), vec3(0.285, 0.262, 0.232), tone);
  a = mix(a, vec3(0.21, 0.155, 0.11), 0.5 * smoothstep(0.55, 0.85, N4(v_g * 0.016 + 0.4))); // iron stain
  a *= 0.72 + 0.5 * N4(v_g * 0.3);
  vec3 col = a * ((0.30 + 0.25 * N.y) * vec3(0.75, 0.86, 1.0) + 1.15 * l * u_lightCol) * (0.55 + 0.45 * smoothstep(0.4, 1.5, f.x)) * (0.7 + 0.3 * edge);
  if (u_direct == 1) col = DISPLAY(col);
  o = vec4(col, 1.0) * m;
}`;

const DROP_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a_d; // place, kind, depth
uniform mat4 u_viewProj;
uniform vec3 u_eye;
uniform vec3 u_dir; // the way rain falls, its length in cells
uniform float u_pix;
out vec2 v_q;
flat out float v_k;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec3 p = vec3(a_d.x, -a_d.y, a_d.w);
  float w = (u_viewProj * vec4(p, 1.0)).w * u_pix;
  vec2 d = u_dir.xy, s = vec2(-d.y, d.x);
  if (a_d.z > 0.5) p.xy += c * max(0.34, 1.3 * w);
  else p.xy += s * c.x * max(0.085, 0.75 * w) + d * (c.y - 1.0) * 0.5 * u_dir.z;
  v_q = c; v_k = a_d.z;
  gl_Position = u_viewProj * vec4(p, 1.0);
}`;
const dropFs = (tonemap: string): string => `#version 300 es
precision highp float;
uniform vec3 u_lightCol;
uniform int u_direct;
in vec2 v_q;
flat in float v_k;
out vec4 o;
${tonemap}
void main() {
  float a;
  vec3 c;
  if (v_k > 0.5) { a = smoothstep(1.0, 0.35, length(v_q)); c = vec3(0.86, 0.9, 0.96) * (0.45 + 0.5 * u_lightCol); }
  else { a = (1.0 - v_q.x * v_q.x) * smoothstep(-1.0, 0.7, v_q.y) * 0.62; c = vec3(0.55, 0.68, 0.86) * (0.4 + 0.5 * u_lightCol); }
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c * a, a);
}`;

const TINT_VS = `#version 300 es
precision highp float;
out vec2 v_q;
void main() {
  v_q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  gl_Position = vec4(v_q * 2.0 - 1.0, 0.0, 1.0);
}`;
const TINT_FS = `#version 300 es
precision highp float;
uniform vec3 u_low;
uniform vec3 u_high;
in vec2 v_q;
out vec4 o;
void main() { o = vec4(mix(u_low, u_high, smoothstep(0.35, 1.0, v_q.y)), 1.0); }`;

// the sky on the plate behind everything: colour of the hour, sun or moon, stars, and cloud by how much there is
const AIR_VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec2 u_size;
out vec2 v_q;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  v_q = vec2(q.x, 1.0 - q.y);
  vec2 g = vec2(1.0) + q * (u_size - 2.0);
  gl_Position = u_viewProj * vec4(g.x, -g.y, 0.55, 1.0);
}`;
const AIR_GLSL = (tonemap: string): string => `uniform sampler2D u_n;
uniform vec3 u_top;
uniform vec3 u_low;
uniform vec3 u_cloud;
uniform vec4 u_sun; // place, how bright, moon instead of sun
uniform vec4 u_k; // cloud cover, drift, stars, width over height
uniform float u_pour;
uniform vec3 u_bolt; // v14 lightning: where it lights the cloud, and how bright
uniform int u_direct;
out vec4 o;
${tonemap}
vec3 skyAt(vec2 at) {
  float h = smoothstep(0.15, 1.0, at.y);
  vec3 c = mix(u_low, u_top, h);
  vec2 d = (at - u_sun.xy) * vec2(u_k.w, 1.0);
  float r = length(d);
  c += (u_sun.w > 0.5 ? vec3(1.15, 1.08, 0.95) : vec3(1.3, 1.0, 0.62)) * u_sun.z * (smoothstep(0.030, 0.024, r) + 0.16 * exp(-r * 9.0));
  if (u_k.z > 0.0) {
    vec2 g = at * vec2(u_k.w, 1.0) * 34.0, i = floor(g);
    vec3 n = texture(u_n, (i + 0.5) / 128.0).rgb;
    c += u_k.z * step(0.74, n.b) * smoothstep(0.10, 0.03, length(fract(g) - 0.25 - 0.5 * n.rg)) * (0.4 + n.r) * smoothstep(0.1, 0.5, at.y);
  }
  if (u_k.x > 0.01) {
    vec2 q = at * vec2(u_k.w, 1.9);
    float n = texture(u_n, q * 0.10 + vec2(u_k.y, 0.0)).a * 0.58 + texture(u_n, q * 0.27 + vec2(u_k.y * 1.7, 0.31)).a * 0.28 + texture(u_n, q * 0.71 + vec2(u_k.y * 2.3, 0.77)).a * 0.14;
    float a = smoothstep(0.78 - 0.5 * u_k.x, 1.02 - 0.5 * u_k.x, n + 0.16 * (at.y - 0.5)) * smoothstep(0.16, 0.5, at.y + 0.35 * u_k.x);
    c = mix(c, u_cloud * (0.62 + 0.75 * n), a * (0.5 + 0.42 * u_k.x));
  }
  if (u_pour > 0.0) { // rain cloud in heaps, lit from above and dark beneath, breaking up toward the ground
    vec2 q = at * vec2(u_k.w, 1.55);
    vec2 w = vec2(texture(u_n, q * 0.21 + vec2(u_k.y * 1.3, 0.4)).a, texture(u_n, q * 0.19 + vec2(0.6, u_k.y)).a) * 0.22;
    float a = texture(u_n, q * 0.33 + w + vec2(u_k.y * 2.0, 0.13)).a * 0.62 + texture(u_n, q * 0.93 + w * 2.0 + vec2(u_k.y * 3.1, 0.51)).a * 0.27 + texture(u_n, q * 2.3 + vec2(u_k.y * 4.0, 0.2)).a * 0.11;
    float b = texture(u_n, q * 0.33 + w + vec2(u_k.y * 2.0, 0.13) + vec2(0.0, 0.035)).a * 0.7 + 0.3 * a;
    float m = smoothstep(0.34, 0.66, a) * smoothstep(0.34, 0.80, at.y + 0.20 * (a - 0.5));
    float e = texture(u_n, q * 0.55 - w * 1.5 + vec2(u_k.y * 2.6, 0.83)).a;
    c = mix(c, c * (0.38 + 0.52 * a + 0.22 * e) + u_cloud * (0.10 + 0.34 * smoothstep(0.45, 0.85, e) * a + 3.4 * clamp(a - b, 0.0, 0.16)), m * 0.95 * u_pour);
  }
  if (u_bolt.z > 0.0) { // the cloud round a strike, lit from inside: bright where it is thin, its heaps standing out dark
    vec2 d = (at - u_bolt.xy) * vec2(u_k.w, 1.25);
    float r = length(d), n = texture(u_n, at * vec2(u_k.w, 1.4) * 0.47 + vec2(u_k.y * 2.0, 0.37)).a * 0.65 + texture(u_n, at * vec2(u_k.w, 1.4) * 1.3 + vec2(u_k.y * 3.0, 0.71)).a * 0.35;
    float lit = exp(-r * 3.4) * (0.35 + 1.5 * smoothstep(0.30, 0.78, n)) + 0.16 * exp(-r * 1.1) * (0.5 + n);
    c = c * (1.0 + 0.3 * u_bolt.z) + vec3(0.60, 0.69, 1.0) * lit * u_bolt.z * 0.92;
  }
  return c;
}`;
const airFs = (tonemap: string): string => `#version 300 es
precision highp float;
in vec2 v_q;
${AIR_GLSL(tonemap)}
void main() {
  vec3 c = skyAt(v_q);
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`;

const MAX = 512;

/** Colour of the light for the hour and the cloud: multiplies the finished picture. */
export function hourTint(e: Env): { low: [number, number, number]; high: [number, number, number]; key: [number, number, number]; slant: number } {
  const t = e.rules & EV.day ? (e.clock % DAY) / DAY : 0.5;
  const sun = Math.min(1, sunOf(e) / 190), cl = cloudOf(e) / 256;
  // 0 in full day and deep night, 1 while the sun stands at the edge
  const edge = e.rules & EV.day ? Math.max(0, 1 - Math.abs(Math.abs(t - 0.5) - 0.25) / 0.085) * (1 - 0.7 * cl) : 0;
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  const day = [1 - 0.22 * cl, 1 - 0.19 * cl, 1 - 0.12 * cl], night = [0.2, 0.255, 0.42];
  const k = Math.sqrt(sun);
  const low = [0, 1, 2].map((i) => mix(night[i], day[i], k)), high = low.slice();
  const warm = [1.18, 0.86, 0.62], glow = [1.05, 0.72, 0.66];
  for (let i = 0; i < 3; i++) { low[i] = mix(low[i], Math.max(low[i], 0.5) * warm[i], edge * 0.75); high[i] = mix(high[i] * (0.75 + 0.25 * k), Math.max(high[i], 0.42) * glow[i], edge * 0.6); }
  return { low: low as [number, number, number], high: high as [number, number, number], key: [1, 1, 1], slant: e.rules & EV.day ? Math.sin(t * Math.PI * 2) : 0 };
}

type V3 = [number, number, number];
/** What the sky behind the scene looks like, before the hour's tint goes over all of it. */
export function skyPicture(e: Env, pour = 0, white = 0): { top: V3; low: V3; cloud: V3; sun: [number, number, number, number]; cover: number; stars: number } {
  const t = e.rules & EV.day ? (e.clock % DAY) / DAY : 0.4, cover = cloudOf(e) / 256, sun = Math.min(1, sunOf(e) / 190);
  const edge = e.rules & EV.day ? Math.max(0, 1 - Math.abs(Math.abs(t - 0.5) - 0.25) / 0.1) : 0, night = sun === 0 ? 1 - edge * 0.5 : 0;
  const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const top = mix(mix([0.075, 0.19, 0.42], [0.10, 0.12, 0.30], edge), [0.030, 0.045, 0.115], night);
  const low = mix(mix([0.27, 0.42, 0.56], [0.72, 0.36, 0.20], edge), [0.055, 0.085, 0.17], night);
  const grey: V3 = [0.20, 0.23, 0.27];
  // the sun and the moon cross from left to right, half a day each
  const k = sun > 0 || Math.abs(t - 0.5) < 0.27 ? (t - 0.23) / 0.54 : ((t + 0.27) % 1) / 0.54, moon = !(sun > 0 || Math.abs(t - 0.5) < 0.27);
  const x = 0.06 + 0.88 * k, y = 0.42 + 0.5 * Math.sin(Math.PI * Math.max(0, Math.min(1, k)));
  if (pour > 0) { // v14: under rain the blue goes and the sun with it, as far as it pours
    const full = cover + (1 - cover) * pour, slate = mix([0.100, 0.122, 0.165], [0.245, 0.275, 0.325], white), dim: V3 = [0.030, 0.038, 0.062];
    return { top: mix(mix(top, slate, 0.88 * pour * (1 - night)), dim, 0.5 * pour * night), low: mix(mix(low, mix([0.20, 0.235, 0.285], [0.40, 0.44, 0.50], white), 0.85 * pour * (1 - night)), [0.050, 0.066, 0.105], 0.5 * pour * night), cloud: mix(mix([0.62, 0.66, 0.72], mix([0.25, 0.28, 0.335], [0.46, 0.50, 0.56], white), pour), [0.105, 0.120, 0.160], night), sun: [x, y, (1 - 0.85 * cover) * (moon ? 0.9 : 1) * Math.max(0, 1 - 1.6 * pour), moon ? 1 : 0], cover: full * 0.98, stars: night * (1 - 0.8 * cover) * Math.max(0, 1 - 1.6 * pour) };
  }
  return { top: mix(top, grey, cover * 0.6 * (1 - night)), low: mix(low, grey, cover * 0.55 * (1 - night)), cloud: mix([0.62, 0.66, 0.72], [0.10, 0.12, 0.17], Math.max(night, cover * 0.55)), sun: [x, y, (1 - 0.85 * cover) * (moon ? 0.9 : 1), moon ? 1 : 0], cover, stars: night * (1 - 0.8 * cover) };
}

export class WeatherLayer {
  private d: Uint8Array;
  private tex: WebGLTexture | null = null;
  noise: WebGLTexture | null = null;
  private drift = 0;
  /** v14 open sky: how hard it pours, 0 to 1. 0 keeps v13's picture. */
  pour = 0;
  /** v14 lightning: across, up, how bright. */
  bolt: [number, number, number] = [0, 0, 0];
  /** And how much of that is snow. */
  white = 0;
  private lastClock = -1;
  private buf: WebGLBuffer | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private f = new Float32Array(MAX * 4);
  private progs = new Map<string, Program>();
  private rows: [number, number] = [0, -1];
  private rock: [number, number] = [0, -1];
  private rockSum = 0;
  private rockTex: WebGLTexture | null = null;
  private n = 0;
  private lean = 0;
  drawn = { drops: 0, snow: false };

  constructor(private gl: GL, readonly gw: number, readonly gh: number, private tonemap: string) {
    this.d = new Uint8Array(gw * gh);
  }

  prepare(w: World): boolean {
    const e = w.ext?.env;
    if (!e) return false;
    const gl = this.gl, W = this.gw, H = this.gh, { snow } = e, { type } = w, d = this.d;
    let y0 = H, y1 = -1;
    for (let y = 1; y < H - 1; y++) for (let i = y * W, k = i + W; i < k; i++) if (snow[i] !== 0) { if (y < y0) y0 = y; y1 = y; break; }
    const [p0, p1] = this.rows;
    this.rows = y1 < 0 ? [0, -1] : [Math.max(0, y0 - 2), Math.min(H - 1, y1 + 2)];
    const from = Math.min(y1 < 0 ? H : this.rows[0], p1 < p0 ? H : p0), to = Math.max(this.rows[1], p1);
    if (to >= from) {
      for (let y = from; y <= to; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x;
        let s = snow[i];
        // the sheet goes on a little way under what it lies on, so no gap shows
        if (s === 0 && type[i] !== M.EMPTY && y > 0) s = Math.max(snow[i - W], x > 0 ? snow[i - 1] >> 1 : 0, x < W - 1 ? snow[i + 1] >> 1 : 0);
        d[i] = s >= SNOW ? 255 : (s * 255) / SNOW;
      }
      gl.activeTexture(gl.TEXTURE0);
      if (!this.tex) {
        this.tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.tex);
        gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, W, H);
        for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
        for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      }
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, from, W, to - from + 1, gl.RED, gl.UNSIGNED_BYTE, d, from * W);
    }
    // stone: taken again only when a cell of it has come or gone
    const built = w.ext!.life?.frame; // v14: built walls have a look of their own
    let rows0 = H, rows1 = -1, sum = 0;
    for (let y = 1; y < H - 1; y++) for (let i = y * W + 1, k = i + W - 2; i < k; i++) if (type[i] === M.WALL && !(built && built[i])) { sum = (Math.imul(sum, 31) + i) | 0; if (y < rows0) rows0 = y; rows1 = y; }
    if (sum !== this.rockSum || (rows1 >= 0 && !this.rockTex)) {
      this.rockSum = sum;
      this.rock = [Math.max(0, rows0 - 1), Math.min(H - 1, rows1 + 1)];
      if (rows1 < 0) this.rock = [0, -1];
      else {
        const b = new Uint8Array(W * H);
        // a cell's rock goes on under the frame, so the sheet has no edge there
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = Math.max(1, Math.min(H - 2, y)) * W + Math.max(1, Math.min(W - 2, x)); if (type[j] === M.WALL && !(built && built[j])) b[y * W + x] = 255; }
        gl.activeTexture(gl.TEXTURE0);
        if (!this.rockTex) {
          this.rockTex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, this.rockTex);
          gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, W, H);
          for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
          for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
        }
        gl.bindTexture(gl.TEXTURE_2D, this.rockTex);
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, H, gl.RED, gl.UNSIGNED_BYTE, b);
      }
    }
    this.n = Math.min(MAX, e.n);
    const f = this.f;
    for (let k = 0; k < this.n; k++) {
      f[k * 4] = e.dx[k] / 64; f[k * 4 + 1] = e.dy[k] / 64; f[k * 4 + 2] = e.dk[k];
      f[k * 4 + 3] = 2.3 + ((k * 7) % 16) * 0.4; // how far in front of the plate: for the eye only
    }
    this.lean = e.rules & EV.wind ? e.wind / 352 : 0;
    this.drawn = { drops: this.n, snow: y1 >= 0 };
    return true;
  }

  private prog(key: string, vs: string, fs: string): Program {
    let p = this.progs.get(key);
    if (!p) { p = program(this.gl, vs, fs, 'weather13-' + key); this.progs.set(key, p); }
    return p;
  }

  drawSnow(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject }): number {
    return this.sheet('snow', this.rows, this.tex, s);
  }
  drawRock(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject }): number {
    return this.sheet('rock', this.rock, this.rockTex, s);
  }
  private sheet(key: 'snow' | 'rock', rows: [number, number], tex: WebGLTexture | null, s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject }): number {
    if (rows[1] < rows[0] || !tex) return 0;
    const gl = this.gl, p = this.prog(key, SNOW_VS, (key === 'snow' ? snowFs : rockFs)(this.tonemap)), u = p.u;
    if (key === 'rock') {
      if (!this.noise) this.makeNoise();
    }
    gl.useProgram(p.prog);
    if (key === 'rock') { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.noise); gl.uniform1i(u.u_n, 1); }
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform1f(u.u_z, key === 'snow' ? 2.6 : 3.75);
    gl.uniform4f(u.u_rect, 0, rows[0], this.gw, rows[1] + 1);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
    gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
    gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
    gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.u_s, 0);
    gl.bindVertexArray(s.quad);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true); gl.disable(gl.BLEND);
    return 1;
  }

  drawDrops(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightCol: ArrayLike<number>; height: number; direct: boolean }): number {
    if (this.n === 0) return 0;
    const gl = this.gl, p = this.prog('drop', DROP_VS, dropFs(this.tonemap)), u = p.u;
    if (!this.buf) {
      this.buf = gl.createBuffer(); this.vao = gl.createVertexArray();
      gl.bindVertexArray(this.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
      gl.bufferData(gl.ARRAY_BUFFER, this.f.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(0, 1);
    }
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.f, 0, this.n * 4);
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    const k = 1 / Math.hypot(this.lean, 1);
    gl.uniform3f(u.u_dir, this.lean * k, -k, 4.2);
    gl.uniform1f(u.u_pix, 2 / (s.height * Math.hypot(s.viewProj[1], s.viewProj[5], s.viewProj[9])));
    gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
    gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.n);
    gl.depthMask(true); gl.disable(gl.BLEND);
    return 1;
  }

  /** Repeating noise: three rough channels for the stars, one smooth one for cloud. */
  makeNoise(): void {
    const gl = this.gl, n = 128, d = new Uint8Array(n * n * 4), h = new Float32Array(n * n);
    let s = 90210;
    const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 0x1000000; };
    for (const [cells, amp] of [[4, 0.5], [8, 0.27], [16, 0.14], [32, 0.09]]) {
      const g = Float32Array.from({ length: cells * cells }, rnd), k = cells / n, cub = (t: number) => t * t * (3 - 2 * t);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const px = x * k, py = y * k, ix = Math.floor(px), iy = Math.floor(py), fx = cub(px - ix), fy = cub(py - iy), at = (i: number, j: number) => g[((iy + j) % cells) * cells + ((ix + i) % cells)];
        h[y * n + x] += amp * ((at(0, 0) * (1 - fx) + at(1, 0) * fx) * (1 - fy) + (at(0, 1) * (1 - fx) + at(1, 1) * fx) * fy);
      }
    }
    let lo = 1, hi = 0;
    for (const v of h) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    for (let i = 0; i < n * n; i++) { d[i * 4] = rnd() * 255; d[i * 4 + 1] = rnd() * 255; d[i * 4 + 2] = rnd() * 255; d[i * 4 + 3] = ((h[i] - lo) / (hi - lo)) * 255; }
    this.noise = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.noise);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.REPEAT);
  }

  /** v14: the same sky for whoever draws it, inside the glass or out to the edges of the display. */
  get skyGlsl(): string { return AIR_GLSL(this.tonemap); }
  setSky(u: Program['u'], e: Env, direct: boolean): void {
    const gl = this.gl;
    if (!this.noise) this.makeNoise();
    // cloud goes with the wind, by the world's clock, so a paused world has a still sky
    if (this.lastClock >= 0 && e.clock > this.lastClock && e.clock - this.lastClock < 600) this.drift = (this.drift - (e.clock - this.lastClock) * (e.rules & EV.wind ? e.wind : 20) * 2.2e-7) % 1;
    this.lastClock = e.clock;
    const a = skyPicture(e, this.pour, this.white);
    gl.uniform3f(u.u_top, ...a.top);
    gl.uniform3f(u.u_low, ...a.low);
    gl.uniform3f(u.u_cloud, ...a.cloud);
    gl.uniform4f(u.u_sun, ...a.sun);
    gl.uniform4f(u.u_k, a.cover, this.drift, a.stars, this.gw / this.gh);
    gl.uniform1f(u.u_pour, this.pour);
    gl.uniform3f(u.u_bolt, this.bolt[0], this.bolt[1], this.bolt[2]);
    gl.uniform1i(u.u_direct, direct ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.noise); gl.uniform1i(u.u_n, 0);
  }

  drawAir(e: Env, s: { viewProj: Float32Array; direct: boolean; quad: WebGLVertexArrayObject }): number {
    const gl = this.gl, p = this.prog('air', AIR_VS, airFs(this.tonemap)), u = p.u;
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    this.setSky(u, e, s.direct);
    gl.bindVertexArray(s.quad);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true);
    return 1;
  }

  /** The hour's light over everything drawn so far. */
  drawTint(e: Env, quad: WebGLVertexArrayObject): number {
    const t = hourTint(e);
    if (Math.min(...t.low, ...t.high) > 0.995 && Math.max(...t.low, ...t.high) < 1.005) return 0;
    const gl = this.gl, p = this.prog('tint', TINT_VS, TINT_FS), u = p.u;
    gl.useProgram(p.prog);
    gl.uniform3f(u.u_low, ...t.low);
    gl.uniform3f(u.u_high, ...t.high);
    gl.bindVertexArray(quad);
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.SRC_COLOR);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
    return 1;
  }

  dispose(): void {
    const gl = this.gl;
    if (this.tex) gl.deleteTexture(this.tex);
    if (this.noise) gl.deleteTexture(this.noise);
    if (this.rockTex) gl.deleteTexture(this.rockTex);
    if (this.buf) gl.deleteBuffer(this.buf);
    if (this.vao) gl.deleteVertexArray(this.vao);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
    this.noise = this.rockTex = null;
    this.rockSum = 0;
    this.tex = this.buf = this.vao = null;
  }
}
