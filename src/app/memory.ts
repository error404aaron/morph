/** v15: what MORPH holds in memory, counted and not guessed: every list of numbers in a world, and every picture the renderer has asked the graphics chip for. */
import type { World } from '../sim/world';

const size = (o: object, deep: number, seen: Set<object>): number => {
  let n = 0;
  for (const v of Object.values(o)) {
    if (!v || typeof v !== 'object' || seen.has(v)) continue;
    if (ArrayBuffer.isView(v)) { if (!seen.has(v.buffer)) { seen.add(v.buffer); n += v.buffer.byteLength; } } else if (deep > 0) { seen.add(v); n += size(v, deep - 1, seen); }
  }
  return n;
};
/** Bytes of each layer of a world, and of its matter. */
export function worldBytes(w: World): Record<string, number> {
  const { ext, ...own } = w, out: Record<string, number> = { matter: size(own, 1, new Set()) };
  for (const [k, v] of Object.entries(ext ?? {})) out[k] = size(v as object, 2, new Set());
  return out;
}

type GL = WebGL2RenderingContext;
const PER: Record<number, number> = { 0x8229: 1, 0x822b: 2, 0x8058: 4, 0x8c43: 4, 0x881a: 8, 0x822d: 2, 0x822f: 4, 0x8c3a: 4, 0x822e: 4, 0x8230: 8, 0x8814: 16, 0x8d82: 16, 0x81a5: 2, 0x81a6: 4, 0x8cac: 4, 0x88f0: 4, 0x1908: 4, 0x1907: 3, 0x8051: 3 };
/** Counts textures and render buffers from the calls that make and drop them. It asks the chip nothing while a frame is drawn that makes none. */
export class GpuCount {
  private tex = new Map<object, number>();
  private unknown = new Set<number>();
  constructor(gl: GL) {
    const put = (o: object | null, n: number): void => { if (o) this.tex.set(o, n); };
    const per = (f: number): number => { const p = PER[f]; if (p === undefined) this.unknown.add(f); return p ?? 4; };
    const at = (t: number): object | null => gl.getParameter(t === gl.TEXTURE_2D ? gl.TEXTURE_BINDING_2D : t === gl.TEXTURE_2D_ARRAY ? gl.TEXTURE_BINDING_2D_ARRAY : gl.TEXTURE_BINDING_CUBE_MAP) as object | null;
    const g = gl as unknown as Record<string, (...a: number[]) => unknown>, wrap = (name: string, after: (a: number[]) => void): void => { const f = g[name].bind(gl); g[name] = (...a: number[]) => { const r = f(...a); after(a); return r; }; };
    wrap('texStorage2D', (a) => { let n = 0; for (let l = 0; l < a[1]; l++) n += Math.max(1, a[3] >> l) * Math.max(1, a[4] >> l); put(at(a[0]), n * per(a[2]) * (a[0] === gl.TEXTURE_CUBE_MAP ? 6 : 1)); });
    wrap('texImage2D', (a) => { if (a[1] === 0 && a.length === 9) { const cube = a[0] !== gl.TEXTURE_2D; put(at(cube ? gl.TEXTURE_CUBE_MAP : a[0]), a[3] * a[4] * per(a[2]) * (cube ? 6 : 1)); } });
    wrap('renderbufferStorage', (a) => put(gl.getParameter(gl.RENDERBUFFER_BINDING) as object, a[2] * a[3] * per(a[1])));
    wrap('renderbufferStorageMultisample', (a) => put(gl.getParameter(gl.RENDERBUFFER_BINDING) as object, a[1] * a[3] * a[4] * per(a[2])));
    wrap('deleteTexture', (a) => { this.tex.delete(a[0] as unknown as object); });
    wrap('deleteRenderbuffer', (a) => { this.tex.delete(a[0] as unknown as object); });
  }
  get bytes(): number { let n = 0; for (const v of this.tex.values()) n += v; return n; }
  get count(): number { return this.tex.size; }
}
export const mb = (n: number): string => (n < 1e5 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);
