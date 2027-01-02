/**
 * v14 strikes, drawn: what a bolt leaves behind. Reads the strike layer and never writes it: flames and smoke where plants burn, and the
 * branch of glass in the sand, red while it is hot. Made only for a world that has the layer.
 */
import type { World } from '../sim/world';
import type { Strikes } from '../sim/strike';
import { program, type Program } from '../render/gl/util';

type GL = WebGL2RenderingContext;
const MAX = 420;

const FIRE_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a_i; // place, own number, strength (below 0: smoke)
uniform mat4 u_viewProj;
uniform float u_time;
uniform float u_wind;
out vec2 v_q;
flat out vec2 v_k;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  v_q = vec2(q.x * 2.0 - 1.0, q.y);
  v_k = a_i.zw;
  vec2 at = a_i.xy;
  if (a_i.w < 0.0) {
    float t = fract(u_time * 0.16 + a_i.z * 7.31), s = 3.5 + 9.0 * t;
    at += vec2(u_wind * 34.0 * t + sin(t * 6.0 + a_i.z * 40.0) * 2.5, -4.0 - 38.0 * t) + vec2((q.x - 0.5) * 2.0, 1.0 - 2.0 * q.y) * s;
    v_q.y = q.y * 2.0 - 1.0;
    v_k.y = -a_i.w * smoothstep(0.0, 0.15, t) * (1.0 - t);
    gl_Position = u_viewProj * vec4(at.x, -at.y, 1.3, 1.0);
    v_k.x = -1.0;
    return;
  }
  float h = (5.0 + 5.0 * fract(a_i.z * 9.7)) * (0.55 + 0.45 * a_i.w);
  at += vec2((q.x - 0.5) * 7.0 + q.y * q.y * u_wind * 9.0, 1.6 - q.y * h);
  gl_Position = u_viewProj * vec4(at.x, -at.y, 1.5, 1.0);
}`;
const FIRE_FS = (tonemap: string): string => `#version 300 es
precision highp float;
uniform float u_time;
uniform float u_hour; // how light it is
uniform int u_direct;
in vec2 v_q;
flat in vec2 v_k;
out vec4 o;
${tonemap}
float h1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.0), f.x), f.y); }
void main() {
  if (v_k.x < 0.0) { float a = exp(-3.2 * dot(v_q, v_q)) * (1.0 - smoothstep(0.7, 1.0, length(v_q))) * v_k.y; o = vec4(vec3(0.17, 0.16, 0.155) * (0.25 + 0.75 * u_hour) * a, a); return; }
  vec2 q = v_q;
  float s = v_k.x * 57.0, t = u_time * 2.6 + s;
  q.x += (noise(vec2(q.y * 2.6 - t, s)) - 0.5) * 0.9 * q.y;
  float n = noise(vec2(q.x * 2.2 + s, q.y * 3.0 - t * 1.5)) * 0.6 + noise(vec2(q.x * 5.0 - s, q.y * 6.0 - t * 2.3)) * 0.4;
  float wide = 0.62 * sqrt(max(q.y + 0.04, 0.0)) * (1.0 - q.y) * 2.1 + 0.02;
  float d = (1.0 - abs(q.x) / wide) * 1.25 - n * (0.35 + 1.15 * q.y);
  float f = smoothstep(0.0, 0.55, d) * v_k.y;
  float halo = exp(-4.5 * (v_q.x * v_q.x + (v_q.y - 0.3) * (v_q.y - 0.3) * 2.2)) * 0.05 * v_k.y * (1.0 - smoothstep(0.7, 1.0, abs(v_q.x))) * smoothstep(0.0, 0.12, v_q.y) * (1.0 - smoothstep(0.8, 1.0, v_q.y));
  vec3 c = mix(vec3(1.15, 0.16, 0.01), mix(vec3(1.9, 0.62, 0.06), vec3(2.6, 1.75, 0.62), smoothstep(0.5, 1.1, d)), smoothstep(0.1, 0.6, d)) * f + vec3(1.0, 0.38, 0.08) * halo;
  o = vec4(u_direct == 1 ? DISPLAY(c) : c, f * 0.85); // it stands before the sky rather than adding to it, so it keeps its colour by day
}`;
const GLASS_VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec4 u_rect;
out vec2 v_g;
out vec3 v_wp;
void main() { v_g = mix(u_rect.xy, u_rect.zw, vec2(gl_VertexID & 1, gl_VertexID >> 1)); v_wp = vec3(v_g.x, -v_g.y, 2.05); gl_Position = u_viewProj * vec4(v_wp, 1.0); }`;
const GLASS_FS = (tonemap: string): string => `#version 300 es
precision highp float;
uniform sampler2D u_s; // glass, how hot
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
float h1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.0), f.x), f.y); }
vec2 at(vec2 g) { return texture(u_s, g / u_size).rg; }
float body(vec2 g) { vec2 w = g + (vec2(noise(g * 1.1), noise(g * 1.1 + 7.0)) - 0.5) * 0.9; return (at(w).r + at(w + vec2(0.35, 0.0)).r + at(w - vec2(0.35, 0.0)).r) / 3.0 + (noise(g * 2.6) - 0.5) * 0.16; }
void main() {
  float c = body(v_g), a = smoothstep(0.42, 0.50, c);
  if (a < 0.01) discard;
  const float e = 0.16;
  vec2 d = vec2(body(v_g + vec2(e, 0.0)) - body(v_g - vec2(e, 0.0)), body(v_g + vec2(0.0, e)) - body(v_g - vec2(0.0, e))) / (2.0 * e);
  vec3 N = normalize(vec3(-d.x * 1.5, d.y * 1.5, 1.0)), V = normalize(u_eye - v_wp), H = normalize(u_lightDir + V);
  float l = max(dot(N, u_lightDir), 0.0), rim = pow(1.0 - max(dot(N, V), 0.0), 2.0);
  vec3 k = mix(vec3(0.16, 0.19, 0.155), vec3(0.50, 0.56, 0.44), noise(v_g * 1.7) * 0.6 + 0.4 * smoothstep(0.35, 0.9, c));
  k = k * (0.30 + 0.75 * l * u_lightCol) + rim * vec3(0.34, 0.40, 0.36) + pow(max(dot(N, H), 0.0), 46.0) * 1.5 * u_lightCol;
  float t = at(v_g).g;
  k = mix(k, vec3(1.7, 0.42, 0.04) + vec3(0.9, 0.75, 0.3) * smoothstep(0.75, 1.0, t), smoothstep(0.35, 0.95, t) * 0.85);
  o = vec4(u_direct == 1 ? DISPLAY(k) : k, 1.0) * a * 0.94;
}`;

export class StrikeLayer {
  private seen: Float32Array;
  private inst = new Float32Array(MAX * 2 * 4);
  n = 0;
  glasses = 0;
  private rect: [number, number, number, number] = [0, 0, 0, 0];
  private buf: WebGLBuffer | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private tex: WebGLTexture | null = null;
  private data: Uint8Array;
  private progs = new Map<string, Program>();
  private wasLit = false;

  constructor(private gl: GL, readonly gw: number, readonly gh: number, private tonemap: string) { this.seen = new Float32Array(gw * gh); this.data = new Uint8Array(gw * gh * 2); }
  private prog(key: string, vs: string, fs: string): Program {
    let p = this.progs.get(key);
    if (!p) { p = program(this.gl, vs, fs, 'strike14-' + key); this.progs.set(key, p); }
    return p;
  }

  /** Once a frame. `sec` is how long the last one was; nothing moves while the world stands still because the fire does not. */
  prepare(w: World, s: Strikes, sec: number): void {
    const { seen, inst, data } = this, W = this.gw, k = 1 - Math.exp(-sec * 9);
    this.n = 0;
    if (s.burning !== 0 || this.wasLit) {
      let m = 0, lit = false;
      for (let i = 0; i < w.n; i++) {
        const t = s.fire[i], want = t === 0 ? 0 : t > 16 ? 1 : 0.3 + t / 23;
        let v = seen[i];
        if (v === 0 && want === 0) continue;
        v += (want - v) * k;
        seen[i] = v = v < 0.02 && want === 0 ? 0 : v;
        if (v === 0) continue;
        lit = true;
        const own = ((Math.imul(i + 1, 2654435761) >>> 8) & 0xffff) / 65536, x = (i % W) + 0.5, y = Math.floor(i / W) + 0.5;
        if (m < MAX) inst.set([x, y, own, v], m++ * 4);
        if (own < 0.3 && m < MAX) inst.set([x, y, own, -0.5 * v], m++ * 4);
      }
      this.n = m; this.wasLit = lit;
      // smoke first, so the flames stand in front of it
      if (m > 0) { const a: number[][] = []; for (let j = 0; j < m; j++) a.push(Array.from(inst.subarray(j * 4, j * 4 + 4))); a.sort((p, q) => (p[3] < 0 ? 0 : 1) - (q[3] < 0 ? 0 : 1)); a.forEach((v, j) => inst.set(v, j * 4)); }
    }
    let g = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (let i = 0; i < w.n; i++) {
      const on = s.glass[i] !== 0;
      data[i * 2] = on ? 255 : 0;
      data[i * 2 + 1] = Math.max(0, Math.min(255, w.temp[i] * 255));
      if (!on) continue;
      g++; const x = i % W, y = (i / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    this.glasses = g; this.rect = [x0 - 1, y0 - 1, x1 + 2, y1 + 2];
  }

  drawGlass(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject }): number {
    if (this.glasses === 0) return 0;
    const gl = this.gl, p = this.prog('glass', GLASS_VS, GLASS_FS(this.tonemap)), u = p.u;
    gl.activeTexture(gl.TEXTURE0);
    if (!this.tex) {
      this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG8, this.gw, this.gh);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    } else gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RG, gl.UNSIGNED_BYTE, this.data);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform4f(u.u_rect, ...this.rect);
    gl.uniform1i(u.u_s, 0);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
    gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
    gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
    gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
    gl.bindVertexArray(s.quad);
    gl.depthMask(false); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    return 1;
  }

  drawFire(s: { viewProj: Float32Array; time: number; wind: number; hour: number; direct: boolean }): number {
    if (this.n === 0) return 0;
    const gl = this.gl, p = this.prog('fire', FIRE_VS, FIRE_FS(this.tonemap)), u = p.u;
    if (!this.buf) {
      this.buf = gl.createBuffer(); this.vao = gl.createVertexArray();
      gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
      gl.bufferData(gl.ARRAY_BUFFER, this.inst.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(0, 1);
    }
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.inst, 0, this.n * 4);
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform1f(u.u_time, s.time); gl.uniform1f(u.u_wind, s.wind); gl.uniform1f(u.u_hour, s.hour); gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.n);
    gl.disable(gl.BLEND); gl.depthMask(true);
    return 1;
  }

  dispose(): void {
    const gl = this.gl;
    if (this.buf) gl.deleteBuffer(this.buf);
    if (this.vao) gl.deleteVertexArray(this.vao);
    if (this.tex) gl.deleteTexture(this.tex);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
  }
}
