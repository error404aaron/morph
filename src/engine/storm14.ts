/**
 * v14 lightning: a light of its own, apart from rain. Now and then a bolt stands in the sky and, for a moment, everything is seen by it:
 * the cloud round it from inside, the land, matter, water and plants, what is falling, and the controls.
 *
 * For the eye only, like the open sky: it is in no save, hash or replay, and nothing in the world feels it. In a world whose strikes act
 * (sim/strike.ts) the order is turned round: the world strikes, and this shows that bolt and no other, ending where it came down.
 *
 * Flashing light can harm. The published limit (WCAG 2.3.1) is three flashes in any second, whatever their size. Real lightning flickers
 * many times more often than that, so it is not copied: a strike here is one flash and at most one weaker one after it, and the next
 * strike is at least four seconds away. With less motion asked for on the phone it is a single slow glow, without a bolt.
 */
import type { Env } from '../sim/env';
import { program, type Program } from '../render/gl/util';
import { hourTint } from './weather13';

type GL = WebGL2RenderingContext;
/** How often: off, now and then, often. */
export const STORMS = ['Off', 'Now and then', 'Often'];
/** Seconds between strikes, least and most. */
const GAPS: [number, number][] = [[1e9, 1e9], [11, 26], [4, 9]];
/** The least time between two strikes, and when the second, weaker flash of a strike comes. */
export const LEAST_GAP = 4, AGAIN = 0.42;
const LASTS = 1.5, CALM_LASTS = 3;

/** How bright a strike is, `t` seconds after it began: up in a twentieth of a second, down in a third. 0 to 1. */
export function flashAt(t: number, twice: boolean, calm: boolean): number {
  if (t < 0) return 0;
  if (calm) return t >= CALM_LASTS ? 0 : 0.34 * Math.sin(Math.PI * Math.min(1, t / CALM_LASTS)) ** 2;
  if (t >= LASTS) return 0;
  const one = (s: number): number => (s < 0 ? 0 : s < 0.05 ? s / 0.05 : Math.exp(-(s - 0.05) / 0.13));
  return Math.min(1, Math.max(one(t), twice ? 0.55 * one(t - AGAIN) : 0) * Math.min(1, (LASTS - t) / 0.3));
}

const BOLT_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a_p; // place, across (-1 to 1), brightness
uniform mat4 u_viewProj;
out vec2 v_g;
out vec2 v_q;
void main() { v_g = a_p.xy; v_q = a_p.zw; gl_Position = u_viewProj * vec4(a_p.x, -a_p.y, 0.56, 1.0); }`;
const BOLT_FS = `#version 300 es
precision highp float;
uniform mat4 u_inv;
uniform vec3 u_eye;
uniform vec4 u_k; // brightness, wide, width and height of the world
uniform int u_out; // 1 draws what lies past the glass, 0 what lies behind the scene
in vec2 v_g;
in vec2 v_q;
out vec4 o;
void main() {
  vec3 r = vec3(v_g.x, -v_g.y, 0.56) - u_eye, g = u_eye + r * ((2.6 - u_eye.z) / r.z);
  vec2 e = min(vec2(g.x, -g.y), u_k.zw - vec2(g.x, -g.y));
  if ((min(e.x, e.y) < 0.0) != (u_out == 1)) discard;
  float d = abs(v_q.x), core = smoothstep(0.16 + fwidth(v_q.x) * 0.6, 0.05, d), halo = exp(-d * 5.0) * (1.0 - d);
  float ends = smoothstep(0.0, 9.0, v_g.y + 34.0);
  o = vec4((vec3(1.0, 1.0, 1.05) * 2.6 * core + vec3(0.42, 0.52, 1.0) * 0.55 * halo) * v_q.y * u_k.x * ends, 1.0);
}`;
const LIT_VS = `#version 300 es
precision highp float;
out vec2 v_q;
void main() { v_q = vec2(gl_VertexID & 1, gl_VertexID >> 1); gl_Position = vec4(v_q * 2.0 - 1.0, 0.0, 1.0); }`;
// takes the place of the hour's tint while it flashes: toward a cold, hard light, most on the side it comes from
const LIT_FS = `#version 300 es
precision highp float;
uniform vec3 u_low;
uniform vec3 u_high;
uniform vec3 u_from; // where, across and up, and how bright
uniform float u_wide;
in vec2 v_q;
out vec4 o;
void main() {
  vec3 hour = mix(u_low, u_high, smoothstep(0.35, 1.0, v_q.y));
  float near = exp(-0.95 * length((v_q - u_from.xy) * vec2(u_wide, 0.8)));
  o = vec4(mix(hour, max(hour, vec3(0.80, 0.90, 1.18)), u_from.z * (0.5 + 0.5 * near)), 1.0);
}`;

const MAX_V = 6 * 260;

export class Storm {
  /** 0 off, 1 now and then, 2 often. */
  often = 0;
  calm = false;
  /** How bright it is now, and where the light stands: across and up in the sky of weather13. */
  flash = 0;
  x = 0.5;
  y = 0.9;
  strikes = 0;
  /** The world decides when and where (sim/strike.ts); this only shows it. */
  acts = false;
  private foot = 0; // how far down the bolt ends; 0 for the ground
  private bolt = false;
  private twice = false;
  private start = -1e9;
  private next = -1;
  private seed = 77;
  private v = new Float32Array(MAX_V * 4);
  private n = 0;
  private dirty = false;
  private buf: WebGLBuffer | null = null;
  private vao: WebGLVertexArrayObject | null = null;
  private progs = new Map<string, Program>();

  constructor(private gl: GL, readonly gw: number, readonly gh: number) {}
  private rnd(): number { this.seed = (Math.imul(this.seed, 1103515245) + 12345) >>> 0; return (this.seed >>> 8) / 0x1000000; }

  /** `clock` runs in seconds while the world runs; a strike that has begun stands still with it. */
  step(clock: number): void {
    if (this.often === 0 && this.flash === 0) { this.next = -1; return; }
    const [a, b] = GAPS[this.often] ?? GAPS[0];
    if (this.next > clock + 60 || clock < this.start) { this.next = -1; this.start = -1e9; } // the clock began again
    if (this.acts) this.next = -1;
    else if (this.often > 0 && this.next < 0) this.next = clock + Math.max(1.2, Math.min(a * 0.5, LEAST_GAP) * (0.4 + this.rnd()), this.start + LEAST_GAP - clock);
    if (!this.acts && this.often > 0 && clock >= this.next) { this.strike(clock); this.next = clock + Math.max(LEAST_GAP, a + (b - a) * this.rnd()); }
    this.flash = flashAt(clock - this.start, this.twice, this.calm);
  }
  /** One strike, now. */
  strike(clock: number): void {
    this.start = clock;
    this.strikes++;
    this.bolt = this.rnd() < 0.72;
    this.twice = this.rnd() < 0.6;
    this.x = 0.12 + 0.76 * this.rnd();
    this.y = this.bolt ? 0.86 : 0.62 + 0.3 * this.rnd();
    this.foot = 0;
    this.n = 0;
    if (this.bolt) this.grow();
  }
  /** A strike of the world, at a cell. Too soon after the last one it is not shown, however fast the world runs: the limit on flashes stands. */
  land(clock: number, x: number, y: number): boolean {
    if (this.often === 0 || (clock >= this.start && clock - this.start < LEAST_GAP)) return false;
    this.start = clock;
    this.strikes++;
    this.bolt = true;
    this.twice = this.rnd() < 0.6;
    this.x = Math.max(0, Math.min(1, (x - 0.5) / (this.gw - 2)));
    this.y = 0.86;
    this.foot = y + 0.8;
    this.n = 0;
    this.grow();
    return true;
  }

  /** A bolt: a broken line from cloud to ground, each half thrown to one side of the last, and a few branches that do not arrive. */
  private grow(): void {
    const line = (x0: number, y0: number, x1: number, y1: number, rough: number, wide: number, lit: number, forks: number): void => {
      let p = [[x0, y0], [x1, y1]];
      for (let r = rough; p.length < 40; r *= 0.6) { const q = [p[0]]; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], s = (this.rnd() - 0.5) * 2 * r; q.push([(a[0] + b[0]) / 2 + s, (a[1] + b[1]) / 2 + s * 0.2], b); } p = q; }
      const m = p.length - 1;
      for (let i = 0; i < m && this.n < MAX_V - 6; i++) {
        const a = p[i], b = p[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = wide * (1 - (0.55 * i) / m), nx = (-(b[1] - a[1]) / L) * w, ny = ((b[0] - a[0]) / L) * w, k = lit * (forks > 0 ? 1 : 1 - (0.85 * i) / m);
        for (const [q, s] of [[a, -1], [a, 1], [b, -1], [b, -1], [a, 1], [b, 1]] as [number[], number][]) this.v.set([q[0] + nx * s, q[1] + ny * s, s, k], this.n++ * 4);
      }
      for (let f = 0; f < forks; f++) { const i = Math.floor(m * (0.15 + 0.6 * this.rnd())), a = p[i], side = this.rnd() < 0.5 ? -1 : 1, far = 16 + 26 * this.rnd(); line(a[0], a[1], a[0] + side * far * (0.5 + 0.5 * this.rnd()), a[1] + far * (0.7 + 0.6 * this.rnd()), 5, wide * 0.55, lit * 0.5, 0); }
    };
    const W = this.gw - 2, H = this.gh - 2, x = 1 + this.x * W;
    if (this.foot > 0) line(x + (this.rnd() - 0.5) * 30, 1 - 0.22 * H, x, this.foot, 15, 3.1, 1, 3);
    else line(x, 1 - 0.22 * H, x + (this.rnd() - 0.5) * 46, 1 + 0.975 * H, 17, 3.1, 1, 3);
    this.dirty = true;
  }

  private prog(key: string, vs: string, fs: string): Program {
    let p = this.progs.get(key);
    if (!p) { p = program(this.gl, vs, fs, 'storm14-' + key); this.progs.set(key, p); }
    return p;
  }

  drawBolt(s: { viewProj: Float32Array; inv: Float32Array; eye: ArrayLike<number>; open: boolean }): number {
    if (!this.bolt || this.calm || this.n === 0 || this.flash < 0.03) return 0;
    const gl = this.gl, p = this.prog('bolt', BOLT_VS, BOLT_FS), u = p.u;
    if (!this.buf) {
      this.buf = gl.createBuffer(); this.vao = gl.createVertexArray();
      gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
      gl.bufferData(gl.ARRAY_BUFFER, this.v.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    }
    gl.bindVertexArray(this.vao);
    if (this.dirty) { gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.v, 0, this.n * 4); this.dirty = false; }
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
    gl.uniform4f(u.u_k, Math.min(1, this.flash * 1.25), 0, this.gw, this.gh);
    gl.depthMask(false); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.uniform1i(u.u_out, 0); gl.drawArrays(gl.TRIANGLES, 0, this.n);
    if (s.open) { gl.disable(gl.DEPTH_TEST); gl.uniform1i(u.u_out, 1); gl.drawArrays(gl.TRIANGLES, 0, this.n); gl.enable(gl.DEPTH_TEST); }
    gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); gl.depthMask(true);
    return s.open ? 2 : 1;
  }

  /** The hour's light with the flash in it, in place of WeatherLayer.drawTint. `at` is where the light stands on the screen, 0 to 1. */
  drawLit(e: Env, quad: WebGLVertexArrayObject, at: [number, number], wide: number): number {
    const t = hourTint(e), gl = this.gl, p = this.prog('lit', LIT_VS, LIT_FS), u = p.u;
    gl.useProgram(p.prog);
    gl.uniform3f(u.u_low, ...t.low);
    gl.uniform3f(u.u_high, ...t.high);
    gl.uniform3f(u.u_from, at[0], at[1], this.flash);
    gl.uniform1f(u.u_wide, wide);
    gl.bindVertexArray(quad);
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.SRC_COLOR);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
    return 1;
  }

  dispose(): void {
    const gl = this.gl;
    if (this.buf) gl.deleteBuffer(this.buf);
    if (this.vao) gl.deleteVertexArray(this.vao);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
  }
}
