import type { World } from './world';

function fnv(h: number, bytes: Uint8Array): number {
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const bytesOf = (a: ArrayBufferView) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);

/** 32-bit FNV-1a over every state array, RNG, tick and params. */
export function hashWorld(w: World): string {
  let h = 0x811c9dc5;
  h = fnv(h, bytesOf(w.type));
  h = fnv(h, bytesOf(w.energy));
  h = fnv(h, bytesOf(w.gene));
  h = fnv(h, bytesOf(w.age));
  h = fnv(h, bytesOf(w.blue));
  h = fnv(h, bytesOf(w.temp));
  h = fnv(h, bytesOf(w.fx));
  h = fnv(h, bytesOf(w.fy));
  h = fnv(h, bytesOf(w.rng));
  const p = w.params;
  const meta = new Float64Array([w.tick, w.w, w.h, p.gx, p.gy, p.mutation, p.ambient]);
  h = fnv(h, bytesOf(meta));
  return h.toString(16).padStart(8, '0');
}
