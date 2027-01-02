/**
 * v15.2: the water step's dearest part on the graphics chip: what crosses every edge, in whole numbers, the same as
 * `wishes()` in sim/fluid.ts to the last bit. It is measured on the phone by the Checks page and used for nothing else:
 * the processor has to wait for the answer four times a tick, and that wait has to be shorter than the work it saves.
 */
import { DAMP_GROUND, FULL, HEAD, PORE, spans, wishes, FR, type Fluid } from '../sim/fluid';
import { step } from '../sim/step';
import { cloneWorld, type World } from '../sim/world';
import type { Line } from './diagnostics';

const VS = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`;
/** A = liquid, ice, class | kind | push right | push down, speed right. B = speed down. */
const FS = `#version 300 es
precision highp float; precision highp int; precision highp isampler2D;
uniform isampler2D A; uniform isampler2D B;
uniform ivec2 size, g; uniform int thin, hold, tight, seep;
out ivec4 o;
const int FULL = ${FULL}, PORE = ${PORE}, HEAD = ${HEAD}, OVER = FULL * 8, DRIP = FULL >> 2, WET = FULL >> 6, HALF = FULL >> 1;
const int SOLID = 0, PORES = 1, OPEN = 2, ICED = 3; // as in sim/fluid.ts
int cls(ivec4 c) { return c.z & 3; }
int oil(ivec4 c) { return (c.z >> 2) & 1; }
int pressure(ivec4 c) {
  int s = c.x + c.y; if (c.x == 0) return 0;
  if (cls(c) == OPEN) return s <= FULL ? s >> 8 : HEAD + s - FULL;
  if (cls(c) == PORES) return s <= PORE ? s >> 6 : HEAD + s - PORE;
  return HEAD + c.x;
}
bool still(ivec4 c) { return c.x == 0 || (cls(c) == PORES && c.x <= hold); }
/** Standing on something: what is under this cell holds it up, or there is nothing in it. */
bool held(ivec2 at, ivec4 c) {
  // the processor counts cells in one long row, so a step sideways at the rim lands in the next line
  int i = at.y * size.x + at.x + g.y * size.x + g.x; if (i < 0 || i >= size.x * size.y) return false;
  ivec4 b = texelFetch(A, ivec2(i % size.x, i / size.x), 0);
  return cls(b) != OPEN || b.x >= FULL - b.y - WET || c.x == 0;
}
ivec2 edge(ivec2 at, ivec4 a, ivec2 to, int speed, int G, int push) {
  if (to.x >= size.x || to.y >= size.y) return ivec2(0);
  ivec4 b = texelFetch(A, to, 0); int ma = a.x, mb = b.x, ca = cls(a), cb = cls(b);
  if ((ma | mb) == 0 || ca == ICED || cb == ICED || (ma != 0 && mb != 0 && oil(a) != oil(b))) return ivec2(0);
  if (hold != 0 && still(a) && still(b)) return ivec2(0);
  int u = 0, t = 0, dp = pressure(a) + G * HEAD - pressure(b); bool level = G == 0;
  if (ca == OPEN && cb == OPEN) {
    bool thick = (ma != 0 ? oil(a) : oil(b)) == 1;
    u = speed + (dp * 3) / 8;
    if (thick) u -= u / thin;
    else { int q = abs(u), k = q >> 10, loss = (q >> 8) + ((k * k) >> 4) + 1; u = q <= loss ? 0 : u < 0 ? u + loss : u - loss; }
    u = clamp(u + push * (FULL >> 8), -HALF, HALF);
    t = u; int m = u > 0 ? ma : mb;
    if (m < FULL) { int q = ((abs(u) >> 6) * (m >> 6)) >> 8; t = u < 0 ? -q : q; }
    if (level && !thick && (ma < FULL || mb < FULL) && held(at, a) && held(to, b)) t += (min(ma + a.y, FULL) - min(mb + b.y, FULL)) / 8;
  } else if (ca == SOLID || cb == SOLID) t = ca == cb ? 0 : ca == SOLID ? ma >> 2 : -(mb >> 2);
  else if (seep == 1) {
    u = (speed + (dp * 3) / 8) / 2; t = u;
    if (ca == OPEN && t > tight) t = tight; else if (cb == OPEN && -t > tight) t = -tight;
    if (hold != 0) { if (t > 0 && ca == PORES) t = ma <= hold ? 0 : min(t, ma - hold); else if (t < 0 && cb == PORES) t = mb <= hold ? 0 : max(t, hold - mb); }
  }
  if (t > 0) {
    if (ma == 0 || mb > OVER || (mb == 0 && level && t < WET && ca == OPEN)) t = 0;
    if (ma == 0) u = 0;
    if (mb == 0 && G > 0 && ma < DRIP && ca == OPEN) t = 0;
    t = min(t, ma);
  } else if (t < 0) {
    if (mb == 0 || ma > OVER || (ma == 0 && level && -t < WET && cb == OPEN)) t = 0;
    if (mb == 0) u = 0;
    if (ma == 0 && G < 0 && mb < DRIP && cb == OPEN) t = 0;
    t = max(t, -mb);
  }
  return ivec2(t, u);
}
int px(int z) { return ((z >> 8) & 255) - 128; }
int py(int z) { return ((z >> 16) & 255) - 128; }
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy); ivec4 a = texelFetch(A, at, 0);
  ivec2 r = at + ivec2(1, 0), d = at + ivec2(0, 1);
  o.xy = edge(at, a, r, a.w, g.x, px(a.z) + (r.x < size.x ? px(texelFetch(A, r, 0).z) : 0));
  o.zw = edge(at, a, d, texelFetch(B, at, 0).x, g.y, py(a.z) + (d.y < size.y ? py(texelFetch(A, d, 0).z) : 0));
}`;

export class GpuWater {
  readonly answer: Int32Array;
  private readonly gl: WebGL2RenderingContext;
  private readonly a: Int32Array;
  private readonly tex: WebGLTexture[] = [];
  private readonly at: (n: string) => WebGLUniformLocation | null;
  constructor(readonly w: number, readonly h: number) {
    const gl = new OffscreenCanvasOr(w, h).getContext('webgl2', { antialias: false, depth: false, powerPreference: 'high-performance' }) as WebGL2RenderingContext | null;
    if (!gl) throw new Error('no WebGL 2');
    this.gl = gl;
    const p = gl.createProgram()!;
    for (const [kind, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader'); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    gl.useProgram(p); this.at = (n) => gl.getUniformLocation(p, n);
    for (const f of [gl.RGBA32I, gl.R32I, gl.RGBA32I]) { const t = gl.createTexture()!; this.tex.push(t); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, f, w, h); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer()); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex[2], 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('whole numbers cannot be drawn');
    gl.bindVertexArray(gl.createVertexArray()); gl.viewport(0, 0, w, h);
    gl.uniform1i(this.at('A'), 0); gl.uniform1i(this.at('B'), 1); gl.uniform2i(this.at('size'), w, h);
    this.a = new Int32Array(w * h * 4); this.answer = new Int32Array(w * h * 4);
  }
  /** Right: amount and speed, below: amount and speed, for every cell. Only for worlds with weight. */
  run(w: World, f: Fluid): Int32Array {
    const { gl, a } = this, { liq, ice, cls, kind, fr, fd } = f, { fx, fy } = w;
    for (let i = 0, k = 0; i < liq.length; i++, k += 4) { a[k] = liq[i]; a[k + 1] = ice[i]; a[k + 2] = cls[i] | (kind[i] << 2) | ((fx[i] + 128) << 8) | ((fy[i] + 128) << 16); a[k + 3] = fr[i]; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[0]); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.w, this.h, gl.RGBA_INTEGER, gl.INT, a);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex[1]); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.w, this.h, gl.RED_INTEGER, gl.INT, fd);
    gl.uniform2i(this.at('g'), w.params.gx, w.params.gy); gl.uniform1i(this.at('thin'), (f.rules & FR.pour) !== 0 ? 14 : 4); gl.uniform1i(this.at('hold'), f.hold); gl.uniform1i(this.at('tight'), Math.min(f.tight, 0x7fffffff)); gl.uniform1i(this.at('seep'), (f.rules & FR.seep) !== 0 ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.readPixels(0, 0, this.w, this.h, gl.RGBA_INTEGER, gl.INT, this.answer);
    return this.answer;
  }
  dispose(): void { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
/** A canvas of its own, never the one on screen. */
const OffscreenCanvasOr = function (w: number, h: number): HTMLCanvasElement { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; } as unknown as new (w: number, h: number) => HTMLCanvasElement;

export interface Race { wrong: number; cells: number; chip: number; processor: number }
/** The same step both ways, `turns` ticks long, on a copy. Wrong answers are counted cell by cell. */
export function race(from: World, turns = 40, damp = true): Race {
  const w = cloneWorld(from), f = w.ext!.fluid!, g = new GpuWater(w.w, w.h), r: Race = { wrong: 0, cells: 0, chip: 0, processor: 0 };
  if (!damp) f.hold = 0; else if (w.ext!.plants) f.hold = DAMP_GROUND;
  try {
    g.run(w, f); // the first run compiles
    for (let k = 0; k < turns; k++) {
      step(w);
      spans(w, f); // as a step does: the wet stretch of every row, one cell wider
      const fr = f.fr.slice(), fd = f.fd.slice();
      let t = performance.now(); const o = g.run(w, f); r.chip += performance.now() - t;
      t = performance.now(); wishes(w, f, true); r.processor += performance.now() - t;
      for (let y = 0; y < w.h; y++) for (let i = y * w.w + f.x0[y], e = y * w.w + f.x1[y]; i <= e; i++) { r.cells++; if (o[i * 4] !== f.qr[i] || o[i * 4 + 1] !== f.fr[i] || o[i * 4 + 2] !== f.qd[i] || o[i * 4 + 3] !== f.fd[i]) r.wrong++; }
      f.fr.set(fr); f.fd.set(fd);
    }
  } finally { g.dispose(); }
  r.chip /= turns; r.processor /= turns;
  return r;
}
export function chipLine(w: World): Line {
  const name = 'Water on the graphics chip';
  try {
    const r = race(w);
    return { name, ok: r.wrong ? null : true, text: `${r.wrong ? `${r.wrong} of ${r.cells} answers differ` : 'Exact'}. ${r.chip.toFixed(2)} ms a step, the processor ${r.processor.toFixed(2)}. ${r.wrong || r.chip >= r.processor ? 'The processor keeps the work.' : 'The chip is faster here: worth telling the maker.'}` };
  } catch (e) { return { name, ok: null, text: `Not possible here (${(e as Error).message}). The processor does the work.` }; }
}
