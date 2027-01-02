/**
 * v14 open sky: in a world with weather, the sky behind the scene does not stop at the glass. The same sun, cloud and hour go on to
 * every edge of the display, the land lies under it, rain and snow fall across it, and they meet the controls: drops burst on a
 * bar's top edge and drip from its lower one, snow settles on it and thaws when the air is warm.
 *
 * For the eye only. It reads the weather and never writes it; nothing here is in a save, a hash or a replay. Every drop's place is
 * worked out in the vertex shader from its number and a clock that stops with the world, so a frame costs no upload.
 */
import type { World } from '../sim/world';
import { airWarmth, EV, seasonOf, SKY, SNOW, sunOf, type Env } from '../sim/env';
import { program, type Program } from '../render/gl/util';
import { hourTint, skyPicture, type WeatherLayer } from './weather13';

type GL = WebGL2RenderingContext;
type V3 = [number, number, number];
/** The most controls weather can land on. */
export const LEDGES = 8;

const SKY_VS = `#version 300 es
precision highp float;
out vec2 v_p;
void main() {
  v_p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  gl_Position = vec4(v_p, 1.0, 1.0);
}`;
/** The sky of weather13's plate, as GLSL: one function for inside and outside, so they meet without a seam. */
const landFs = (sky: string): string => `#version 300 es
precision highp float;
uniform mat4 u_inv;
uniform vec3 u_eye;
uniform vec2 u_size;
uniform vec3 u_near; // the land: near, far, and how wet or white it is
uniform vec3 u_far;
uniform vec2 u_cover; // snow, wet
in vec2 v_p;
${sky}
const float RIM = 2.6;
float N(vec2 p) { return texture(u_n, p).a; }
void main() {
  // where the ray through this pixel meets the plate the inner sky is painted on
  vec4 b = u_inv * vec4(v_p, 1.0, 1.0);
  vec3 r = b.xyz / b.w - u_eye, w = u_eye + r * ((0.55 - u_eye.z) / r.z);
  // inside the glass everything is the scene's; the bench it stood on is gone, so the sky comes up to its rim
  vec3 g3 = u_eye + r * ((RIM - u_eye.z) / r.z);
  vec2 in2 = min(g3.xy * vec2(1.0, -1.0), u_size - g3.xy * vec2(1.0, -1.0));
  float inside = min(in2.x, in2.y), wide = fwidth(inside) + 1e-4;
  if (inside > wide) discard;
  vec2 q = vec2((w.x - 1.0) / (u_size.x - 2.0), 1.0 - (-w.y - 1.0) / (u_size.y - 2.0));
  vec3 c = skyAt(q);
  float aa = fwidth(q.y) + 1e-4;
  // three ridges, each nearer, darker and less in the haze than the one behind it
  for (int i = 0; i < 3; i++) {
    float k = float(i), up = 0.040 - 0.052 * k + (0.085 - 0.012 * k) * (N(vec2(q.x * (0.17 + 0.05 * k) + 0.37 * k, 0.11 + 0.31 * k)) - 0.45) + 0.012 * (N(vec2(q.x * 1.3 + k, 0.7)) - 0.5);
    float m = smoothstep(-aa, aa, up - q.y);
    if (m <= 0.0) continue;
    float deep = up - q.y, far = 1.0 / (deep + 0.06); // the ground runs away from the eye, so what is on it does too
    float g = N(vec2(q.x * far * 0.05 + k * 0.3, far * 0.045)) * 0.6 + N(vec2(q.x * far * 0.17 + k, far * 0.15)) * 0.4;
    vec3 l = mix(u_far, u_near, k * 0.5) * (0.80 + 0.40 * g);
    l = mix(l, u_low * 0.55 + vec3(0.10, 0.115, 0.14), u_cover.x * smoothstep(0.95, 0.55, g + 0.35 * (1.0 - u_cover.x)) * 0.92);
    l = mix(l, u_low * 0.8, u_cover.y * 0.22 * smoothstep(0.50, 0.62, g)); // standing water shows the sky
    l = mix(l, u_low * (1.0 - 0.25 * u_cover.y), (0.72 - 0.22 * k) * exp(-deep * (5.0 + 2.0 * k)));
    l *= 1.0 - 0.72 * smoothstep(0.02, 0.50, deep); // toward the viewer's feet, and behind the controls
    c = mix(c, l, m);
  }
  c *= 1.0 - 0.45 * smoothstep(-5.0 * wide, 0.0, inside) * step(-9.0, inside); // the rim's own shade
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0);
}`;

const FALL_VS = `#version 300 es
precision highp float;
uniform vec4 u_view; // width, height, clock, lean
uniform vec4 u_kind; // snow, in front, how many, pixels a point
uniform vec3 u_c;
out vec2 v_q;
out vec2 v_at;
out float v_a;
float hash(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  float id = float(gl_InstanceID) + u_kind.y * 911.0, d = pow(hash(id * 1.37), 1.6), snow = u_kind.x;
  if (u_kind.y > 0.5) d = 0.55 + 0.45 * d;
  float H = u_view.y + 120.0, speed = snow > 0.5 ? mix(26.0, 74.0, d) : mix(620.0, 1500.0, d);
  float t = u_view.z * speed / H + hash(id * 3.11), n = floor(t), y = fract(t) * H - 60.0;
  float slope = u_view.w * (snow > 0.5 ? 1.1 : 0.34), x = hash(id * 7.77 + n * 1.618) * (u_view.x + 260.0) - 130.0 + slope * (y - 0.5 * H);
  if (snow > 0.5) x += (5.0 + 9.0 * d) * sin(u_view.z * (0.5 + hash(id)) + id);
  vec2 p = vec2(x, y), dir = normalize(vec2(slope, 1.0)), side = vec2(dir.y, -dir.x);
  float wide = snow > 0.5 ? mix(0.9, 3.1, d) : mix(0.45, 1.05, d), len = snow > 0.5 ? wide : mix(6.0, 21.0, d);
  p += side * c.x * max(wide, 0.7 / u_kind.w) + dir * c.y * len;
  v_q = c; v_at = p;
  v_a = snow > 0.5 ? mix(0.35, 0.95, d) : mix(0.20, 0.62, d);
  gl_Position = vec4(p.x / u_view.x * 2.0 - 1.0, 1.0 - p.y / u_view.y * 2.0, u_kind.y > 0.5 ? -1.0 : 0.99999, 1.0);
}`;
const FALL_FS = `#version 300 es
precision highp float;
uniform vec4 u_led[${LEDGES}];
uniform vec4 u_kind;
uniform vec3 u_c;
in vec2 v_q;
in vec2 v_at;
in float v_a;
out vec4 o;
void main() {
  // what falls on a control ends there
  for (int i = 0; i < ${LEDGES}; i++) if (v_at.x > u_led[i].x && v_at.x < u_led[i].y && v_at.y > u_led[i].z && v_at.y < u_led[i].w) discard;
  float a = u_kind.x > 0.5 ? smoothstep(1.0, 0.25, length(v_q)) : (1.0 - v_q.x * v_q.x) * smoothstep(-1.0, 0.75, v_q.y) * smoothstep(1.0, 0.9, v_q.y);
  a *= v_a;
  o = vec4(u_c * a, a);
}`;

// drops that burst on a top edge, four beads to a burst, and a few that gather on the lower edge and let go
const BURST_VS = `#version 300 es
precision highp float;
uniform vec4 u_led[${LEDGES}];
uniform vec4 u_view;
uniform vec4 u_kind; // drips, total length of the edges, -, pixels a point
out vec2 v_q;
out float v_a;
float hash(float n) { return fract(sin(n * 12.9898 + 1.7171) * 43758.5453); }
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  bool drip = u_kind.x > 0.5;
  float bead = float(gl_InstanceID), hit = drip ? bead + 77.0 : floor(bead / 4.0);
  float life = drip ? 1.6 + 2.2 * hash(hit * 2.3) : 0.34 + 0.22 * hash(hit * 2.3);
  float t = u_view.z / life + hash(hit * 5.7), n = floor(t), f = fract(t);
  float s = hash(hit * 1.9 + n * 0.731) * u_kind.y;
  vec4 L = u_led[0];
  for (int i = 0; i < ${LEDGES}; i++) { float w = max(0.0, u_led[i].y - u_led[i].x); L = u_led[i]; if (s < w) break; s -= w; }
  float r = min(14.0, 0.3 * (L.w - L.z)), x = L.x + r + (L.y - L.x - 2.0 * r) * clamp(s / max(1.0, L.y - L.x), 0.0, 1.0);
  vec2 p; float size;
  if (drip) {
    float g = smoothstep(0.0, 0.62, f), down = max(0.0, f - 0.62) * life;
    p = vec2(x, L.w + 1.0 + 2.2 * g + 420.0 * down * down); size = 0.5 + 1.0 * g; v_a = 0.75 * g * (1.0 - smoothstep(0.9, 1.0, f));
    c.y *= 1.0 + 26.0 * down;
  } else {
    float a = mix(-1.15, 1.15, hash(bead * 3.3 + n)), v = mix(26.0, 78.0, hash(bead * 9.1 + n)), T = f * life;
    p = vec2(x + sin(a) * v * T + u_view.w * 16.0 * T, L.z - 0.5 - cos(a) * v * T + 190.0 * T * T);
    size = mix(0.9, 1.9, hash(bead * 4.7 + n)) * (1.0 - 0.45 * f); v_a = (1.0 - f) * step(p.y, L.z + 1.0) * 0.85;
  }
  p += c * max(size, 0.75 / u_kind.w);
  v_q = c;
  gl_Position = vec4(p.x / u_view.x * 2.0 - 1.0, 1.0 - p.y / u_view.y * 2.0, -1.0, 1.0);
}`;
const BURST_FS = `#version 300 es
precision highp float;
uniform vec3 u_c;
in vec2 v_q;
in float v_a;
out vec4 o;
void main() { float a = smoothstep(1.0, 0.1, length(v_q)) * v_a; o = vec4(u_c * a, a); }`;

const CAP_VS = `#version 300 es
precision highp float;
uniform vec4 u_led[${LEDGES}];
uniform float u_deep[${LEDGES}];
uniform vec4 u_view;
out vec3 v_q; // along and up in points, width
flat out float v_h;
flat out float v_i;
flat out float v_r;
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 L = u_led[gl_InstanceID]; float h = u_deep[gl_InstanceID];
  float w = max(0.0, L.y - L.x), up = h > 0.05 && w > 0.0 ? 28.0 : 0.0;
  v_q = vec3(c.x * w, c.y * up - 19.0, w); v_r = min(18.0, 0.5 * (L.w - L.z)); v_h = h; v_i = float(gl_InstanceID);
  vec2 p = vec2(L.x + v_q.x, L.z - v_q.y);
  gl_Position = vec4(p.x / u_view.x * 2.0 - 1.0, 1.0 - p.y / u_view.y * 2.0, -1.0, 1.0);
}`;
const CAP_FS = `#version 300 es
precision highp float;
uniform sampler2D u_n;
uniform vec3 u_c;
in vec3 v_q;
flat in float v_h;
flat in float v_i;
flat in float v_r;
out vec4 o;
void main() {
  float r = v_r, e = min(v_q.x, v_q.z - v_q.x), side = max(0.0, r - e), dip = r - sqrt(max(0.0, r * r - side * side)); // the bar's rounded end
  float n = texture(u_n, vec2(v_q.x * 0.0105 + v_i * 0.31, 0.2 + v_i * 0.17)).a * 0.7 + texture(u_n, vec2(v_q.x * 0.043, v_i * 0.13)).a * 0.3;
  // it lies only where the bar is flat enough to hold it, and rounds off there
  float k = clamp((e - 0.46 * r) / (0.54 * r), 0.0, 1.0), thick = v_h * (0.12 + 1.75 * n * n) * k * (2.0 - k), top = thick - dip, y = v_q.y;
  float a = smoothstep(top + 0.5, top - 0.5, y) * smoothstep(-dip - 0.8, -dip + 0.2, y) * smoothstep(0.2, 0.9, thick);
  float s = clamp((top - y) / max(1.5, thick), 0.0, 1.0);
  o = vec4(u_c * mix(1.06, 0.66, s * s), 1.0) * a * 0.97;
}`;

export class OpenSky {
  private progs = new Map<string, Program>();
  private clock = 0;
  private last = -1;
  private moved = -1e9;
  private settled = new Float32Array(LEDGES);
  private led = new Float32Array(LEDGES * 4);
  private edges = 0;
  private fresh: World | null = null;
  rain = 0;
  snow = 0;
  /** Lightning brings its own dark cloud, rain or none; and how bright a flash is now. */
  stormy = false;
  brew = 0;
  flash = 0;
  get seconds(): number { return this.clock; }
  /** How much of the blue the weather takes. */
  get pour(): number { return Math.min(1, Math.max(this.rain * 1.1, this.snow * 0.9, this.brew)); }
  get white(): number { return this.snow / (this.snow + this.rain + 1e-3); }
  /** What was drawn last, for the checks. */
  drawn = { rain: 0, snow: 0, bursts: 0, caps: 0 };
  /** 0 to 1: fewer drops where the frame is short of time; none at all when the person asks the phone for less motion. */
  share = 1;
  still = false;

  constructor(private gl: GL, readonly gw: number, readonly gh: number) {}

  private prog(key: string, vs: string, fs: string): Program {
    let p = this.progs.get(key);
    if (!p) { p = program(this.gl, vs, fs, 'open14-' + key); this.progs.set(key, p); }
    return p;
  }

  /** Where the controls are, in points: left, right, top, bottom of each. */
  setLedges(list: ArrayLike<number>): void {
    this.led.fill(0);
    this.edges = 0;
    for (let i = 0; i < Math.min(list.length, LEDGES * 4); i++) this.led[i] = list[i];
    for (let i = 0; i < LEDGES; i++) this.edges += Math.max(0, this.led[i * 4 + 1] - this.led[i * 4]);
  }

  /** The weather as the eye will see it: eased, and standing still while the world does. */
  prepare(w: World, e: Env, sec: number): void {
    const now = performance.now();
    if (e.clock !== this.last) this.moved = now;
    this.last = e.clock;
    const runs = now - this.moved < 300, dt = runs ? Math.min(sec, 0.1) : 0;
    this.clock = (this.clock + dt) % 900;
    this.brew += ((this.stormy ? 0.62 : 0) - this.brew) * (this.fresh === w ? 1 - Math.exp(-dt * 0.9) : 1);
    let r = 0, s = 0;
    for (let k = 0; k < e.n; k++) if (e.dk[k]) s++; else r++;
    // a cloudburst fills the sky; the numbers are what each scene's own storms reach
    const wantR = Math.min(1, r / 70), wantS = Math.min(1, s / 90), ease = this.fresh === w ? 1 - Math.exp(-dt * 1.6) : 1;
    this.rain += (wantR - this.rain) * ease; this.snow += (wantS - this.snow) * ease;
    const warm = airWarmth(e) > 112, grow = dt * (warm ? -0.55 : this.snow * 0.42);
    if (this.fresh !== w) { let lies = 0; if (e.anySnow || e.mode === SKY.SNOW) for (let i = 0; i < w.n; i += 7) if (e.snow[i] >= SNOW >> 1) lies++; this.settled.fill(warm ? 0 : Math.min(3.5, lies / 12)); this.fresh = w; }
    for (let i = 0; i < LEDGES; i++) this.settled[i] = Math.max(0, Math.min(5.5, this.settled[i] + grow));
  }

  drawLand(e: Env, w: World, air: WeatherLayer, s: { inv: Float32Array; eye: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject }): number {
    const gl = this.gl, p = this.prog('land', SKY_VS, landFs(air.skyGlsl)), u = p.u;
    gl.useProgram(p.prog);
    air.setSky(u, e, s.direct);
    gl.uniformMatrix4fv(u.u_inv, false, s.inv);
    gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    const k = e.rules & EV.year ? seasonOf(e) : 1, near = ([[0.078, 0.100, 0.062], [0.072, 0.090, 0.052], [0.120, 0.086, 0.050], [0.088, 0.082, 0.072]] as V3[])[k];
    gl.uniform3f(u.u_near, ...near);
    gl.uniform3f(u.u_far, near[0] * 1.15 + 0.01, near[1] * 1.1 + 0.02, near[2] * 1.3 + 0.05);
    let lies = 0;
    if (e.anySnow) for (let i = 0; i < w.n; i += 7) if (e.snow[i] >= SNOW >> 1) lies++;
    gl.uniform2f(u.u_cover, Math.min(1, lies / 26), this.rain);
    gl.bindVertexArray(s.quad);
    gl.disable(gl.DEPTH_TEST);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST);
    return 1;
  }

  /** The colour of what falls: the light of the hour, caught a little. */
  private caught(e: Env, k: number): V3 {
    const a = skyPicture(e, this.pour, this.white), t = hourTint(e), lit = 0.10 + 0.20 * Math.min(1, sunOf(e) / 190);
    return [0, 1, 2].map((i) => Math.min(1.1, (a.low[i] * t.high[i] * 1.5 + lit * [0.9, 0.97, 1.08][i]) * k)) as V3;
  }

  /** Rain and snow: behind the glass where the scene leaves room (depth tested), then a few nearer than it. */
  drawFall(e: Env, s: { cssW: number; cssH: number; height: number; quad: WebGLVertexArrayObject; direct: boolean }): number {
    this.drawn = { rain: 0, snow: 0, bursts: 0, caps: 0 };
    const gl = this.gl, lean = e.rules & EV.wind ? e.wind / 256 : 0, px = s.height / s.cssH;
    let draws = 0;
    gl.bindVertexArray(s.quad);
    gl.depthMask(false); gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const snow of [0, 1]) {
      const amount = snow ? this.snow : this.rain;
      if (amount < 0.02 || this.still) continue;
      const p = this.prog('fall', FALL_VS, FALL_FS), u = p.u;
      gl.useProgram(p.prog);
      gl.uniform4fv(u.u_led, this.led);
      gl.uniform4f(u.u_view, s.cssW, s.cssH, this.clock, lean);
      const c = this.caught(e, (snow ? 1.9 : 1.25) * (1 + 1.6 * this.flash));
      gl.uniform3f(u.u_c, ...c);
      for (const front of [0, 1]) {
        const n = Math.round((snow ? [220, 46] : [300, 34])[front] * amount * this.share);
        if (n === 0) continue;
        if (front) gl.disable(gl.DEPTH_TEST); else gl.enable(gl.DEPTH_TEST);
        gl.uniform4f(u.u_kind, snow, front, n, px);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
        draws++; if (snow) this.drawn.snow += n; else this.drawn.rain += n;
      }
    }
    gl.disable(gl.DEPTH_TEST);
    if (this.edges > 0) {
      if (this.rain > 0.05 && !this.still) {
        const p = this.prog('burst', BURST_VS, BURST_FS), u = p.u;
        gl.useProgram(p.prog);
        gl.uniform4fv(u.u_led, this.led);
        gl.uniform4f(u.u_view, s.cssW, s.cssH, this.clock, lean);
        gl.uniform3f(u.u_c, ...this.caught(e, 2.1));
        for (const drip of [0, 1]) {
          const n = drip ? Math.round(9 * this.rain) : Math.round(26 * this.rain * this.share) * 4;
          gl.uniform4f(u.u_kind, drip, this.edges, 0, px);
          gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
          draws++; this.drawn.bursts += n;
        }
      }
      if (this.settled[0] > 0.3) {
        const p = this.prog('cap', CAP_VS, CAP_FS), u = p.u, a = this.caught(e, 1), m = Math.max(...a, 0.001), lit = 0.26 + 0.70 * Math.sqrt(Math.min(1, sunOf(e) / 120));
        gl.useProgram(p.prog);
        gl.uniform4fv(u.u_led, this.led);
        gl.uniform1fv(u.u_deep, this.settled);
        gl.uniform4f(u.u_view, s.cssW, s.cssH, this.clock, lean);
        gl.uniform3f(u.u_c, lit * (0.75 + 0.25 * a[0] / m), lit * (0.78 + 0.22 * a[1] / m), lit * (0.88 + 0.12 * a[2] / m) + 0.04);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, LEDGES);
        draws++; this.drawn.caps = LEDGES;
      }
    }
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
    return draws;
  }

  dispose(): void { for (const p of this.progs.values()) this.gl.deleteProgram(p.prog); this.progs.clear(); }
}

/** The colour the controls take on: the sky they float over, kept dark enough that white letters stay easy to read. 0 to 255. */
export function glassTint(e: Env, pour = 0, white = 0): { bar: V3; sky: V3 } {
  const a = skyPicture(e, pour, white), t = hourTint(e), grey = a.cover * 0.35;
  const sky = [0, 1, 2].map((i) => { const v = (a.top[i] * 0.45 + a.low[i] * 0.55) * (1 - grey) + a.cloud[i] * 0.5 * grey, c = v * t.high[i]; return Math.pow(c / (c + 0.35) * 1.15, 1 / 2.0); });
  const lum = 0.2126 * sky[0] ** 2.2 + 0.7152 * sky[1] ** 2.2 + 0.0722 * sky[2] ** 2.2, k = Math.min(0.62, Math.pow(0.055 / Math.max(lum, 1e-3), 1 / 2.2));
  return { bar: sky.map((v) => Math.round(255 * Math.min(1, v * k))) as V3, sky: sky.map((v) => Math.round(255 * Math.min(1, v))) as V3 };
}
