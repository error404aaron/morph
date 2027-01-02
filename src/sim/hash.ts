import type { World } from './world';
import { FLUID_ARRAYS } from './fluid';
import { GROUND_ARRAYS, NODE_ARRAYS, PLANT_ARRAYS } from './plants';
import { CLIMATE_KEYS, DROP_ARRAYS, ENV_NUMBERS } from './env';
import { LIFE_ARRAYS, LIFE_NUMBERS } from './life';

function fnv(h: number, bytes: Uint8Array): number {
  for (let i = 0; i < bytes.length; i++) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

const bytesOf = (a: ArrayBufferView) => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);

/** The liquid layer's part, added after matter's: a world without the layer keeps the hash it always had. */
function hashFluid(h: number, w: World): number {
  const f = w.ext!.fluid!;
  for (const k of FLUID_ARRAYS) h = fnv(h, bytesOf(f[k]));
  h = fnv(h, bytesOf(f.rng));
  const meta = [f.rules, f.added, f.taps.length];
  for (const t of f.taps) meta.push(t.x, t.y, t.r, t.rate, t.kind, t.temp);
  for (const t of f.tips) meta.push(t.p, t.dir, t.g, t.a, t.v, ...t.shape, ...t.at);
  return fnv(h, bytesOf(new Float64Array(meta)));
}

/** The plant layer's part, after the liquid's. Only the nodes in use count. */
function hashPlants(h: number, w: World): number {
  const p = w.ext!.plants!;
  for (const k of NODE_ARRAYS) h = fnv(h, bytesOf(p[k].subarray(0, p.n)));
  for (const k of PLANT_ARRAYS) h = fnv(h, bytesOf(p[k]));
  for (const k of GROUND_ARRAYS) h = fnv(h, bytesOf(p[k]));
  h = fnv(h, bytesOf(p.rng));
  return fnv(h, bytesOf(new Float64Array([p.rules, p.sun, p.roof, p.n, p.air, p.given])));
}

/** The weather's part, after the plants'. Only the drops in the air count. */
function hashEnv(h: number, w: World): number {
  const e = w.ext!.env!;
  for (const k of DROP_ARRAYS) h = fnv(h, bytesOf(e[k].subarray(0, e.n)));
  h = fnv(h, bytesOf(e.snow));
  h = fnv(h, bytesOf(e.rng));
  return fnv(h, bytesOf(new Float64Array([...ENV_NUMBERS.map((k) => e[k]), ...CLIMATE_KEYS.map((k) => e.climate[k])])));
}

/** v14's part, last. */
function hashLife(h: number, w: World): number {
  const l = w.ext!.life!;
  for (const k of LIFE_ARRAYS) h = fnv(h, bytesOf(l[k]));
  h = fnv(h, bytesOf(l.rng));
  return fnv(h, bytesOf(new Float64Array([...LIFE_NUMBERS.map((k) => l[k]), ...l.custom.flatMap((r) => [r.a, r.b, r.when, r.odds, r.to, r.bto])])));
}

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
  if (w.ext?.fluid) h = hashFluid(h, w);
  if (w.ext?.plants) h = hashPlants(h, w);
  if (w.ext?.env) h = hashEnv(h, w);
  if (w.ext?.life) h = hashLife(h, w);
  if (w.ext?.strikes) { const s = w.ext.strikes; h = fnv(fnv(fnv(h, bytesOf(s.fire)), bytesOf(s.glass)), bytesOf(s.rng)); h = fnv(h, bytesOf(new Float64Array([s.bolts, s.next]))); }
  return h.toString(16).padStart(8, '0');
}
