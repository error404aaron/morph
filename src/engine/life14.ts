/**
 * v14, drawn. Reads the structure layer and never writes it: built walls as pale masonry with the cracks that are really there, the load
 * in them when asked for, and the threads in the ground. Separate sheets, like v13's: nothing here dirties the surface cache.
 */
import type { World } from '../sim/world';
import { M } from '../sim/materials';
import { LV, type Life } from '../sim/life';
import { program, type Program } from '../render/gl/util';

type GL = WebGL2RenderingContext;

const VS = `#version 300 es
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
const wallFs = (tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D u_s; // built, load, cracks (1 right, 2 below), strength
uniform sampler2D u_n;
uniform vec2 u_size;
uniform vec3 u_lightDir;
uniform vec3 u_lightCol;
uniform float u_show; // how much of the load to show
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
float is(vec2 c) { return step(0.5, texelFetch(u_s, ivec2(clamp(c, vec2(0.0), u_size - 1.0)), 0).r); }
float cover(vec2 g) { vec2 p = g - 0.5, i = floor(p), f = p - i; return mix(mix(is(i), is(i + vec2(1, 0)), f.x), mix(is(i + vec2(0, 1)), is(i + 1.0), f.x), f.y); }
// courses of blocks, three cells high and five long, every other course half a block on
vec2 block(vec2 g, out vec2 id) {
  float row = floor(g.y / 3.0);
  float x = g.x / 5.0 + 0.5 * mod(row, 2.0);
  id = vec2(floor(x), row);
  return vec2(min(fract(x), 1.0 - fract(x)) * 5.0, min(fract(g.y / 3.0), 1.0 - fract(g.y / 3.0)) * 3.0);
}
float high(vec2 g) {
  vec2 id, e = block(g, id);
  float r = texture(u_n, (id + 0.5) / 128.0).r;
  return smoothstep(0.02, 0.34, min(e.x, e.y)) * 0.55 + 0.22 * r + 0.35 * texture(u_n, g * 0.13).a + 0.18 * texture(u_n, g * 0.41).a;
}
float crack(vec2 g, vec2 c) { // distance to the nearest broken bond round the cell, along a ragged line
  vec3 n = texture(u_n, g * 0.09).rgb;
  vec2 q = g + (texture(u_n, g * 0.21).aa - 0.5) * 0.9 + (texture(u_n, g.yx * 0.17 + 0.3).aa - 0.5) * vec2(0.5, -0.5), f = q - c;
  float d = 9.0;
  int a = int(texelFetch(u_s, ivec2(c), 0).b * 255.0 + 0.5), l = int(texelFetch(u_s, ivec2(c - vec2(1, 0)), 0).b * 255.0 + 0.5), u = int(texelFetch(u_s, ivec2(c - vec2(0, 1)), 0).b * 255.0 + 0.5);
  if ((a & 1) == 1) d = min(d, abs(1.0 - f.x));
  if ((a & 2) == 2) d = min(d, abs(1.0 - f.y));
  if ((l & 1) == 1) d = min(d, abs(f.x));
  if ((u & 2) == 2) d = min(d, abs(f.y));
  return d + n.r * 0.02;
}
void main() {
  float c = cover(v_g);
  if (c < 0.05) discard;
  float w = clamp(fwidth(c), 0.02, 0.3), m = smoothstep(0.36 - w, 0.36 + w, c);
  vec2 cell = floor(v_g), id;
  vec4 s = texelFetch(u_s, ivec2(cell), 0);
  const float e = 0.22;
  float h = high(v_g);
  vec2 d = vec2(high(v_g + vec2(e, 0.0)) - h, high(v_g + vec2(0.0, e)) - h) / e;
  d += vec2(cover(v_g + vec2(0.6, 0.0)) - cover(v_g - vec2(0.6, 0.0)), cover(v_g + vec2(0.0, 0.6)) - cover(v_g - vec2(0.0, 0.6))) * 1.1;
  vec3 N = normalize(vec3(-d.x, d.y, 1.5));
  float l = max(dot(N, u_lightDir), 0.0);
  block(v_g, id);
  vec3 tint = texture(u_n, (id + 0.5) / 128.0).gbr;
  vec3 a = mix(vec3(0.40, 0.345, 0.27), vec3(0.53, 0.485, 0.41), tint.x) * (0.82 + 0.32 * texture(u_n, v_g * 0.19).a);
  a = mix(a, vec3(0.34, 0.33, 0.33), 0.35 * step(0.82, tint.y));
  a *= mix(1.0, 0.72, smoothstep(0.30, 0.62, s.a) * 0.55); // grown denser where it bears much
  vec3 col = a * ((0.34 + 0.24 * N.y) * vec3(0.78, 0.88, 1.0) + 1.1 * l * u_lightCol) * (0.5 + 0.5 * smoothstep(0.1, 0.75, h)) * (0.72 + 0.28 * smoothstep(0.3, 1.0, c));
  float k = crack(v_g, cell), cw = max(fwidth(v_g.x) * 0.8, 0.05);
  col *= 1.0 - 0.9 * (1.0 - smoothstep(0.07, 0.07 + cw * 2.0, k));
  if (u_show > 0.0) {
    float t = s.g;
    vec3 heat = mix(mix(vec3(0.05, 0.22, 0.52), vec3(0.10, 0.62, 0.34), smoothstep(0.0, 0.35, t)), mix(vec3(0.95, 0.72, 0.10), vec3(0.95, 0.14, 0.06), smoothstep(0.65, 1.0, t)), smoothstep(0.35, 0.7, t));
    col = mix(col, heat * (0.35 + 0.75 * l), 0.72 * u_show);
  }
  if (u_direct == 1) col = DISPLAY(col);
  o = vec4(col, 1.0) * m;
}`;
const threadFs = (tonemap: string): string => `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D u_s;
uniform sampler2D u_n;
uniform vec2 u_size;
uniform vec3 u_lightCol;
uniform int u_direct;
in vec2 v_g;
in vec3 v_wp;
out vec4 o;
${tonemap}
float at(vec2 g) {
  vec2 p = g - 0.5, i = floor(p), f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3, a = w0 + w1, b = w2 + w3;
  vec2 pa = (i - 0.5 + w1 / a) / u_size, pb = (i + 1.5 + w3 / b) / u_size;
  return (texture(u_s, pa).r * a.x + texture(u_s, vec2(pb.x, pa.y)).r * b.x) * a.y + (texture(u_s, vec2(pa.x, pb.y)).r * a.x + texture(u_s, pb).r * b.x) * b.y;
}
void main() {
  vec2 g = v_g + (texture(u_n, v_g * 0.07).aa - 0.5) * 0.7;
  float s = at(g);
  if (s < 0.06) discard;
  // the crest of a busy way is a bright cord, its flanks a fine felt
  vec2 d = vec2(at(g + vec2(0.7, 0.0)) - at(g - vec2(0.7, 0.0)), at(g + vec2(0.0, 0.7)) - at(g - vec2(0.0, 0.7)));
  float crest = smoothstep(0.30, 0.05, length(d)) * smoothstep(0.30, 0.75, s), fibre = texture(u_n, vec2(dot(v_g, vec2(0.31, 0.08)), dot(v_g, vec2(-0.05, 0.27)))).a;
  float a = 0.5 * smoothstep(0.08, 0.7, s) * (0.45 + 0.75 * fibre) + 0.42 * crest;
  vec3 c = mix(vec3(0.62, 0.50, 0.33), vec3(0.98, 0.90, 0.70), crest) * (0.45 + 0.42 * u_lightCol);
  if (u_direct == 1) c = DISPLAY(c);
  o = vec4(c, 1.0) * min(a, 0.92);
}`;

export class LifeLayer {
  private progs = new Map<string, Program>();
  private wall: WebGLTexture | null = null;
  private web: WebGLTexture | null = null;
  private d: Uint8Array;
  private t: Uint8Array;
  private up: Uint8Array;
  private mean: Int32Array;
  private across: Int32Array;
  private cell: Int32Array;
  private rows: [number, number] = [0, -1];
  private threads: [number, number] = [0, -1];
  drawn = { built: 0, broken: 0, threads: 0 };

  constructor(private gl: GL, readonly gw: number, readonly gh: number, private tonemap: string) {
    this.d = new Uint8Array(gw * gh * 4);
    this.t = new Uint8Array(gw * gh);
    this.up = new Uint8Array(gw * gh);
    this.mean = new Int32Array(gw * gh);
    this.across = new Int32Array(gw);
    this.cell = new Int32Array(gw * gh);
  }
  private texture(format: number): WebGLTexture {
    const gl = this.gl, t = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, this.gw, this.gh);
    const f = format === gl.R8 ? gl.LINEAR : gl.NEAREST;
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, f);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  }

  prepare(w: World): boolean {
    const l = w.ext?.life;
    if (!l) return false;
    const gl = this.gl, W = this.gw, H = this.gh, { d, t } = this;
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const built = rowsOf(l.frame, W, H);
    this.drawn = { built: 0, broken: 0, threads: 0 };
    if (built[1] >= built[0]) {
      const y0 = Math.max(0, built[0] - 2), y1 = Math.min(H - 1, built[1] + 2);
      for (let i = y0 * W, k = i * 4, e = (y1 + 1) * W; i < e; i++, k += 4) {
        if (l.frame[i] !== 0 && w.type[i] === M.WALL) { d[k] = 255; d[k + 1] = Math.min(255, l.use[i] * 255); d[k + 2] = l.brk[i]; d[k + 3] = l.str[i] >> 2; this.drawn.built++; if (l.brk[i]) this.drawn.broken++; } else d[k] = d[k + 1] = d[k + 2] = d[k + 3] = 0;
      }
      this.wall ??= this.texture(gl.RGBA8);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.wall);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y0, W, y1 - y0 + 1, gl.RGBA, gl.UNSIGNED_BYTE, d, y0 * W * 4);
      this.rows = [y0, y1];
    } else this.rows = [0, -1];
    if (l.rules & LV.web && w.ext!.plants) {
      let y0 = H, y1 = -1;
      for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const v = Math.max(l.toRich[i], l.toNeed[i]); t[i] = v >> 4; if (v > 200) { if (y < y0) y0 = y; y1 = y; this.drawn.threads++; } }
      this.threads = y1 < 0 ? [0, -1] : [Math.max(0, y0 - 2), Math.min(H - 1, y1 + 2)];
      if (y1 >= 0) {
        // what stands out from its surroundings is a way; ground that is trodden everywhere, as at the start, stays ground
        // (sums of a window of 13 by 13; how many of its cells are soil is counted in the upper half of the same number)
        const R = 6, m = this.mean, a = this.across, c = this.cell, { type } = w;
        a.fill(0);
        for (let i = 0; i < c.length; i++) c[i] = type[i] === M.FEED ? t[i] + 65536 : 0;
        for (let y = 0; y < H; y++) { let q = 0; const o = y * W; for (let x = 0; x < R; x++) q += c[o + x]; for (let x = 0; x < W; x++) { q += (x + R < W ? c[o + x + R] : 0) - (x > R ? c[o + x - R - 1] : 0); m[o + x] = q; } }
        for (let y = 0; y < R; y++) for (let x = 0; x < W; x++) a[x] += m[y * W + x];
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { a[x] += (y + R < H ? m[(y + R) * W + x] : 0) - (y > R ? m[(y - R - 1) * W + x] : 0); const i = y * W + x, v = ((t[i] - ((a[x] & 65535) * 0.82) / Math.max(1, a[x] >> 16)) * 1.75) | 0; this.up[i] = v < 0 ? 0 : v > 255 ? 255 : v; }
        this.web ??= this.texture(gl.R8);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.web);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, W, H, gl.RED, gl.UNSIGNED_BYTE, this.up);
      }
    } else this.threads = [0, -1];
    return this.rows[1] >= 0 || this.threads[1] >= 0;
  }

  draw(s: { viewProj: Float32Array; lightDir: ArrayLike<number>; lightCol: ArrayLike<number>; direct: boolean; quad: WebGLVertexArrayObject; noise: WebGLTexture; load: boolean }): number {
    const gl = this.gl;
    let n = 0;
    for (const [key, rows, tex, z] of [['threads', this.threads, this.web, 2.3], ['wall', this.rows, this.wall, 3.8]] as const) {
      if (rows[1] < rows[0] || !tex) continue;
      let p = this.progs.get(key);
      if (!p) { p = program(gl, VS, (key === 'wall' ? wallFs : threadFs)(this.tonemap), 'life14-' + key); this.progs.set(key, p); }
      const u = p.u;
      gl.useProgram(p.prog);
      gl.uniformMatrix4fv(u.u_viewProj, false, s.viewProj);
      gl.uniform4f(u.u_rect, 0, rows[0], this.gw, rows[1] + 1);
      gl.uniform1f(u.u_z, z);
      gl.uniform2f(u.u_size, this.gw, this.gh);
      if (u.u_lightDir) gl.uniform3f(u.u_lightDir, s.lightDir[0], s.lightDir[1], s.lightDir[2]);
      gl.uniform3f(u.u_lightCol, s.lightCol[0], s.lightCol[1], s.lightCol[2]);
      if (u.u_show) gl.uniform1f(u.u_show, s.load ? 1 : 0);
      gl.uniform1i(u.u_direct, s.direct ? 1 : 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.noise); gl.uniform1i(u.u_n, 1);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.u_s, 0);
      gl.bindVertexArray(s.quad);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.depthMask(true); gl.disable(gl.BLEND);
      n++;
    }
    return n;
  }

  dispose(): void {
    const gl = this.gl;
    for (const t of [this.wall, this.web]) if (t) gl.deleteTexture(t);
    for (const p of this.progs.values()) gl.deleteProgram(p.prog);
    this.progs.clear();
    this.wall = this.web = null;
  }
}
function rowsOf(a: Life['frame'], W: number, H: number): [number, number] {
  let y0 = H, y1 = -1;
  for (let y = 0; y < H; y++) for (let i = y * W, e = i + W; i < e; i++) if (a[i] !== 0) { if (y < y0) y0 = y; y1 = y; break; }
  return [y0, y1];
}
