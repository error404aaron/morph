/**
 * v11 liquid layer, drawn. Reads the simulation's whole-number amounts and never writes them. One translucent sheet stands
 * in front of the plate, level with the tops of the grains, so walls and crystals rise out of it and grains and mesh are
 * seen through it. Water is not part of the surface cache: moving water would dirty every tile of it on every frame.
 *
 * Three small textures carry the state (nine bytes a cell). The shader rebuilds a smooth outline from the amounts with a
 * quadratic B-spline, tilts the edge like a meniscus, and takes its ripples from a table moved along by the flow (no sines).
 */
import { M } from '../sim/materials';
import type { World } from '../sim/world';
import { FULL, GRAIN, PORE, type Fluid } from '../sim/fluid';
import { program, type Program } from '../render/gl/util';

type GL = WebGL2RenderingContext;
const SHEET_Z = 2.15;
const STEAM_Z = 4.2;

const VS = `#version 300 es
precision highp float;
uniform mat4 u_viewProj;
uniform vec4 u_rect; // grid x0, y0, x1, y1
uniform float u_z;
out vec2 v_g;
out vec3 v_wp;
void main() {
  vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  v_g = mix(u_rect.xy, u_rect.zw, q);
  v_wp = vec3(v_g.x, -v_g.y, u_z);
  gl_Position = u_viewProj * vec4(v_wp, 1.0);
}`;

const fs = (env: boolean, tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
${env ? 'uniform samplerCube u_env8;' : ''}
uniform sampler2D u_wa; // liquid, ice, steam, dome (how far inside the body, rounded)
uniform sampler2D u_wc; // thick liquid
uniform sampler2D u_wb; // flow x, flow y, damp grains, carried grains
uniform sampler2D u_rip; // slope x, slope y, height, caustic
uniform vec2 u_size;
uniform vec3 u_eye;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform float u_time;
uniform int u_steam;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
// quadratic-smooth lookup from four bilinear reads (cubic B-spline weights)
vec4 smoothTex(sampler2D t, vec2 g) {
  vec2 p = g - 0.5, i = floor(p), f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3;
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 pa = (i - 0.5 + w1 / a) / u_size, pb = (i + 1.5 + w3 / b) / u_size;
  return (texture(t, vec2(pa.x, pa.y)) * a.x + texture(t, vec2(pb.x, pa.y)) * b.x) * a.y
       + (texture(t, vec2(pa.x, pb.y)) * a.x + texture(t, vec2(pb.x, pb.y)) * b.x) * b.y;
}
vec3 env(vec3 r, float rough) {
${env ? '  vec4 e = textureLod(u_env8, r, sqrt(rough) * 5.0); return e.rgb * (e.a * 8.0);' : '  return mix(vec3(0.06, 0.07, 0.09), vec3(0.5, 0.56, 0.66), smoothstep(-0.2, 0.9, r.y)) * (1.0 - 0.4 * rough);'}
}
void main() {
  vec4 a = smoothTex(u_wa, v_g);
  vec3 V = normalize(u_eye - v_wp), L = u_lightDir, H = normalize(L + V);
  if (u_steam == 1) {
    if (a.b < 0.004) discard;
    vec2 q = v_g * 0.045;
    float n = texture(u_rip, q + vec2(0.0, u_time * 0.05)).z * 0.6 + texture(u_rip, q * 2.3 + vec2(0.03, u_time * 0.11)).z * 0.4;
    float k = 1.0 - exp(-a.b * 2.6 * smoothstep(0.1, 0.95, n + a.b * 0.2));
    k *= 1.0 - 0.75 * smoothstep(0.2, 0.7, a.r); // bubbles inside the water stay faint
    vec3 c = mix(vec3(0.34, 0.37, 0.42), vec3(0.95, 0.93, 0.9) * u_lightCol, 0.35 + 0.4 * n);
    k *= 0.5;
    if (u_direct == 1) c = DISPLAY(c);
    o = vec4(c * k, k);
    return;
  }
  vec4 b = smoothTex(u_wb, v_g);
  float damp = b.b * 0.5;
  float f = a.r, z = a.g, all = f + z;
  if (all < 0.12) { // only damp grains here
    if (damp < 0.01) discard;
    o = vec4(0.0, 0.0, 0.0, damp);
    return;
  }
  const float ISO = 0.33;
  float w = clamp(fwidth(all), 0.02, 0.25);
  float m = smoothstep(ISO - w, ISO + w, all);
  float ice = smoothstep(0.3, 0.55, z / max(all, 1e-3));
  // slope of the outline: the sheet curves down to the plate at its edge
  float e = 0.75;
  vec4 ax = smoothTex(u_wa, v_g + vec2(e, 0.0)), ay = smoothTex(u_wa, v_g + vec2(0.0, e));
  vec2 gr = (vec2(ax.r + ax.g, ay.r + ay.g) - all) / e;
  vec2 gd = (vec2(ax.a, ay.a) - a.a) / e;
  float rim = 1.0 - smoothstep(ISO, 0.92, all), dome = a.a;
  vec2 flow = (b.rg - 0.50196) * 4.0; // cells a tick
  float speed = length(flow);
  // ripples carried by the flow, in two overlapping phases so they never stretch
  float t0 = fract(u_time * 0.7), t1 = fract(u_time * 0.7 + 0.5), mixT = abs(t0 * 2.0 - 1.0);
  vec2 base = v_g * 0.031 + vec2(u_time * 0.006, u_time * 0.004), adv = flow * 1.9;
  vec4 r0 = texture(u_rip, base - adv * t0), r1 = texture(u_rip, base + 0.37 - adv * t1);
  vec4 rp = mix(r0, r1, mixT);
  vec4 r2 = texture(u_rip, v_g * 0.083 - vec2(u_time * 0.013, -u_time * 0.009) - adv * 0.5);
  float thick = f > 0.05 ? texture(u_wc, v_g / u_size).r : 0.0;
  float amp = (0.045 + min(speed, 1.2) * 0.5) * (1.0 - 0.85 * thick) * (1.0 - ice);
  vec2 sl = (rp.xy - 0.5) * 2.0 * amp + (r2.xy - 0.5) * amp;
  vec2 tilt = -gr * (0.7 + 1.2 * rim) * rim - gd * 3.6 + sl;
  if (ice > 0.0) {
    // ice: flat facets and a rough skin
    vec2 c = floor(v_g * 0.23 + (rp.xy * 0.0) + texture(u_rip, v_g * 0.02).xy * 2.0);
    vec2 fc = texture(u_rip, c * 0.137).xy - 0.5;
    tilt = mix(tilt, -gr * rim * 1.0 - gd * 2.2 + fc * 0.55 + (texture(u_rip, v_g * 0.12).xy - 0.5) * 0.25, ice);
  }
  vec3 N = normalize(vec3(tilt.x, -tilt.y, 1.0));
  float NoV = max(dot(N, V), 0.0), NoH = max(dot(N, H), 0.0), NoL = max(dot(N, L), 0.0);
  float F = 0.03 + 0.97 * pow(1.0 - NoV, 5.0);
  vec3 refl = env(reflect(-V, N), mix(0.02, 0.2, ice));
  float body = smoothstep(ISO, 1.0, all);
  // water: light that enters is tinted by depth; still water shows faint light patterns on what lies behind it
  float ca = rp.w * r2.w;
  vec3 deep = vec3(0.008, 0.075, 0.15), shallow = vec3(0.04, 0.27, 0.34);
  float in_ = smoothstep(0.0, 1.0, dome);
  vec3 col = mix(shallow, deep, in_) * (0.45 + 0.8 * NoL * u_lightCol) + vec3(0.08, 0.3, 0.36) * u_lightCol * ca * 0.4 * (1.0 - 0.6 * in_);
  float al = mix(0.3, 0.68, in_) * (0.6 + 0.4 * body);
  float mud = clamp(b.a * 1.6, 0.0, 0.85);
  col = mix(col, vec3(0.2, 0.125, 0.06) * (0.5 + 0.7 * NoL), mud); al = mix(al, 0.86, mud);
  col = mix(col, mix(vec3(0.72, 0.36, 0.05), vec3(0.4, 0.13, 0.008), in_) * (0.3 + 0.95 * NoL * u_lightCol), thick); al = mix(al, 0.86, thick);
  // broken water where it runs fast
  float foam = smoothstep(0.55, 1.5, speed) * smoothstep(0.42, 0.72, rp.z + 0.25 * rim) * (1.0 - thick);
  col = mix(col, vec3(0.62, 0.7, 0.74) * (0.35 + 0.75 * NoL), foam * 0.7); al = mix(al, 0.88, foam * 0.7);
  float gloss = pow(NoH, 240.0) * 6.0 * (1.0 - foam);
  if (ice > 0.0) {
    float frost = texture(u_rip, v_g * 0.06).z * 0.6 + texture(u_rip, v_g * 0.21).z * 0.4;
    vec3 ic = mix(vec3(0.2, 0.36, 0.45), vec3(0.66, 0.78, 0.84), 0.25 + 0.6 * smoothstep(0.35, 0.8, frost) + 0.35 * rim) * (0.35 + 0.8 * NoL * u_lightCol);
    col = mix(col, ic, ice); al = mix(al, 0.7 + 0.2 * frost, ice);
    gloss = mix(gloss, pow(NoH, 60.0) * 1.3, ice);
  }
  vec3 c = col * al + refl * (F + 0.02 * ice) + u_lightCol * gloss;
  al = 1.0 - (1.0 - al) * (1.0 - F);
  if (u_direct == 1) c = DISPLAY(c / max(al, 1e-3)) * al;
  o = vec4(c * m, max(al * m, damp * (1.0 - m)));
}`;

/** Distance to the open side in half cells, up to seven cells, as the height of a dome. */
const DOME_MAX = 14;
const DOME = new Uint8Array(256);

const DROP = FULL >> 3;

export class WaterLayer {
  private a: Uint8Array;
  private b: Uint8Array;
  private fx: Float32Array;
  private fy: Float32Array;
  private ta: WebGLTexture | null = null;
  private tb: WebGLTexture | null = null;
  private tc: WebGLTexture | null = null;
  private c: Uint8Array;
  private dist: Uint8Array;
  private rip: WebGLTexture | null = null;
  private progs = new Map<string, Program>();
  private rows: [number, number] = [0, -1];
  private hasSteam = false;
  /** Drawn last frame (for readings). */
  drawn = 0;
  packMs = 0;

  constructor(private gl: GL, readonly gw: number, readonly gh: number, private tonemap: string) {
    const n = gw * gh;
    this.a = new Uint8Array(n * 4);
    this.b = new Uint8Array(n * 4);
    this.c = new Uint8Array(n);
    this.dist = new Uint8Array(n);
    for (let k = 0; k < 256; k++) { const d = Math.min(1, k / DOME_MAX); DOME[k] = Math.round(Math.sqrt(1 - (1 - d) * (1 - d)) * 255); }
    this.fx = new Float32Array(n);
    this.fy = new Float32Array(n);
  }

  private tex(fmt: number): WebGLTexture {
    const gl = this.gl, t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, fmt, this.gw, this.gh);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  }

  /** The ripple table: smooth noise that repeats, its slope, and the bright lines of light through moving water. */
  private makeRipples(): void {
    const gl = this.gl, n = 128, h = new Float32Array(n * n), h2 = new Float32Array(n * n);
    let s = 12345;
    const rnd = () => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 0x1000000; };
    const add = (dst: Float32Array, cells: number, amp: number) => {
      const g = Float32Array.from({ length: cells * cells }, rnd), k = cells / n;
      const cub = (t: number) => t * t * (3 - 2 * t);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const px = x * k, py = y * k, ix = Math.floor(px), iy = Math.floor(py), fx = cub(px - ix), fy = cub(py - iy);
        const at = (i: number, j: number) => g[((iy + j) % cells) * cells + ((ix + i) % cells)];
        dst[y * n + x] += amp * ((at(0, 0) * (1 - fx) + at(1, 0) * fx) * (1 - fy) + (at(0, 1) * (1 - fx) + at(1, 1) * fx) * fy);
      }
    };
    for (const [c, a] of [[8, 0.5], [16, 0.3], [32, 0.2]]) { add(h, c, a); add(h2, c, a); }
    const d = new Uint8Array(n * n * 4), at = (x: number, y: number) => h[((y + n) % n) * n + ((x + n) % n)];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const o = (y * n + x) * 4, sx = (at(x + 1, y) - at(x - 1, y)) * 7, sy = (at(x, y + 1) - at(x, y - 1)) * 7;
      d[o] = Math.max(0, Math.min(255, 127.5 + sx * 127));
      d[o + 1] = Math.max(0, Math.min(255, 127.5 + sy * 127));
      d[o + 2] = Math.max(0, Math.min(255, h[y * n + x] * 255));
      d[o + 3] = Math.pow(Math.max(0, 1 - Math.abs(h[y * n + x] - h2[y * n + x]) * 5), 3) * 255;
    }
    this.rip = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.rip);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.REPEAT);
  }

  /** Pack the amounts for the shader. Only rows with something in them are written and uploaded. */
  private pack(w: World, f: Fluid): boolean {
    const { liq, ice, vap, kind, sed, tr, td } = f;
    const { type } = w;
    const W = this.gw, H = this.gh, a = this.a, b = this.b;
    let y0 = H, y1 = -1;
    this.hasSteam = false;
    const g = w.params.gy * W + w.params.gx;
    for (let y = 0; y < H; y++) {
      let any = false;
      for (let i = y * W, e = i + W; i < e; i++) if ((liq[i] | ice[i] | vap[i]) !== 0) { any = true; break; }
      if (any) { if (y < y0) y0 = y; y1 = y; }
    }
    const [p0, p1] = this.rows;
    this.rows = [Math.max(0, y0 - 2), Math.min(H - 1, y1 + 2)];
    if (y1 < 0) { this.rows = [0, -1]; return false; }
    const from = Math.min(this.rows[0], p1 >= p0 ? p0 : H), to = Math.max(this.rows[1], p1);
    for (let y = from; y <= to; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, o = i * 4, t = type[i];
      let m = liq[i], z = ice[i], k = kind[i], dampG = 0;
      const v = vap[i];
      if (t === M.EMPTY) {
        // a thin falling stream is drawn as wide as it looks at speed, a pool's surface as high as it stands
        if (m < FULL && g !== 0) {
          const j = i + g, j2 = j + g;
          if (j >= 0 && j < w.n && type[j] === M.EMPTY && liq[j] + ice[j] < FULL >> 1) {
            if (m > 0) m = Math.min(FULL, m * 5);
            // a drop on its way down is drawn with a short tail, or one cell of it would hardly show
            if (m < FULL >> 1 && liq[j] >= DROP && j2 >= 0 && j2 < w.n && type[j2] === M.EMPTY && liq[j2] < FULL >> 1) { m = (FULL >> 3) * 7; k = kind[j]; }
          }
        }
      } else {
        // matter hides the sheet behind its own body: carry the neighbours' level under its edge, so no gap shows
        let bm = 0, bz = 0;
        if (t === M.FEED) dampG = Math.min(1, (m + z) / PORE);
        for (let d = 0; d < 8; d++) {
          const nx = x + (d === 0 || d === 4 || d === 6 ? -1 : d === 1 || d === 5 || d === 7 ? 1 : 0), ny = y + (d === 2 || d === 4 || d === 5 ? -1 : d === 3 || d > 5 ? 1 : 0);
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const j = ny * W + nx;
          if (type[j] !== M.EMPTY) continue;
          if (liq[j] > bm) { bm = liq[j]; k = kind[j]; }
          if (ice[j] > bz) bz = ice[j];
        }
        m = bm; z = bz;
      }
      const l = m >= FULL ? 255 : (m / FULL) * 255;
      a[o] = l; a[o + 1] = z >= FULL ? 255 : (z / FULL) * 255;
      if (v > 0) this.hasSteam = true;
      a[o + 2] = v > 0 ? Math.min(255, Math.sqrt(v / FULL) * 255) : 0;
      this.c[i] = k ? 255 : 0;
      // open air is 0; liquid, ice and matter start far away and are walked down below
      this.dist[i] = t === M.EMPTY && m + z < FULL >> 1 ? 0 : 255;
      const vx = m > 0 ? (tr[i] + (x > 0 ? tr[i - 1] : 0)) / (2 * FULL) : 0, vy = m > 0 ? (td[i] + (y > 0 ? td[i - W] : 0)) / (2 * FULL) : 0;
      this.fx[i] += (vx - this.fx[i]) * 0.2;
      this.fy[i] += (vy - this.fy[i]) * 0.2;
      b[o] = Math.max(0, Math.min(255, 128 + this.fx[i] * 64));
      b[o + 1] = Math.max(0, Math.min(255, 128 + this.fy[i] * 64));
      b[o + 2] = dampG * 255;
      b[o + 3] = Math.min(255, (sed[i] / (GRAIN * 2)) * 255);
    }
    const D = this.dist;
    for (let y = from; y <= to; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      let d = D[i];
      if (d === 0) continue;
      if (x > 0 && D[i - 1] + 2 < d) d = D[i - 1] + 2;
      if (y > from) { if (D[i - W] + 2 < d) d = D[i - W] + 2; if (x > 0 && D[i - W - 1] + 3 < d) d = D[i - W - 1] + 3; if (x < W - 1 && D[i - W + 1] + 3 < d) d = D[i - W + 1] + 3; }
      D[i] = d;
    }
    for (let y = to; y >= from; y--) for (let x = W - 1; x >= 0; x--) {
      const i = y * W + x;
      let d = D[i];
      if (d !== 0) {
        if (x < W - 1 && D[i + 1] + 2 < d) d = D[i + 1] + 2;
        if (y < to) { if (D[i + W] + 2 < d) d = D[i + W] + 2; if (x < W - 1 && D[i + W + 1] + 3 < d) d = D[i + W + 1] + 3; if (x > 0 && D[i + W - 1] + 3 < d) d = D[i + W - 1] + 3; }
        D[i] = d;
      }
      a[i * 4 + 3] = DOME[d];
    }
    const gl = this.gl;
    if (!this.ta) { gl.activeTexture(gl.TEXTURE0); this.ta = this.tex(gl.RGBA8); this.tb = this.tex(gl.RGBA8); this.tc = this.tex(gl.R8); this.makeRipples(); }
    gl.activeTexture(gl.TEXTURE0);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    for (const [t, d] of [[this.ta, a], [this.tb!, b]] as [WebGLTexture, Uint8Array][]) {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, from, W, to - from + 1, gl.RGBA, gl.UNSIGNED_BYTE, d, from * W * 4);
    }
    gl.bindTexture(gl.TEXTURE_2D, this.tc);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, from, W, to - from + 1, gl.RED, gl.UNSIGNED_BYTE, this.c, from * W);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    return true;
  }

  /** Liquid, ice and steam by cell, for what is drawn in front of the sheet (v12 plants). */
  get state(): WebGLTexture | null { return this.drawn ? this.ta : null; }

  /** Upload the state; call before the scene pass. Returns false when there is nothing to draw. */
  prepare(w: World): boolean {
    const f = w.ext?.fluid, t0 = performance.now();
    this.drawn = 0;
    const ok = !!f && this.pack(w, f);
    this.packMs = this.packMs * 0.9 + (performance.now() - t0) * 0.1;
    return ok;
  }

  draw(s: { viewProj: Float32Array; eye: ArrayLike<number>; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; time: number; direct: boolean; env: WebGLTexture | null; quad: WebGLVertexArrayObject }): number {
    const gl = this.gl, key = s.env ? 'env' : 'plain';
    let p = this.progs.get(key);
    if (!p) { p = program(gl, VS, fs(!!s.env, this.tonemap), 'water11-' + key); this.progs.set(key, p); }
    const u = p.u;
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
    gl.uniform4f(u.u_rect, 0, this.rows[0], this.gw, this.rows[1] + 1);
    gl.uniform2f(u.u_size, this.gw, this.gh);
    gl.uniform3f(u.u_eye, s.eye[0], s.eye[1], s.eye[2]);
    gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
    gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
    gl.uniform1f(u.u_time, s.time);
    gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.ta); gl.uniform1i(u.u_wa, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tb); gl.uniform1i(u.u_wb, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.rip); gl.uniform1i(u.u_rip, 2);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.tc); gl.uniform1i(u.u_wc, 3);
    if (s.env) { gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_CUBE_MAP, s.env); gl.uniform1i(u.u_env8, 9); }
    gl.bindVertexArray(s.quad);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1i(u.u_steam, 0); gl.uniform1f(u.u_z, SHEET_Z);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    let n = 1;
    if (this.hasSteam) {
      gl.uniform1i(u.u_steam, 1); gl.uniform1f(u.u_z, STEAM_Z);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      n++;
    }
    gl.depthMask(true); gl.disable(gl.BLEND);
    this.drawn = n;
    return n;
  }

  dispose(): void {
    const gl = this.gl;
    for (const t of [this.ta, this.tb, this.tc, this.rip]) if (t) gl.deleteTexture(t);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
    this.ta = this.tb = this.tc = this.rip = null;
  }
}
