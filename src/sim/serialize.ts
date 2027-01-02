import type { Input } from './inputs';
import { createWorld, type Params, type World } from './world';
import { hashWorld } from './hash';
import { createFluid, FLUID_ARRAYS, FR_KNOWN, type Tap } from './fluid';
import { createPlants, GROUND_ARRAYS, mapRoots, MAX_NODES, NODE_ARRAYS, PLANT_ARRAYS, PR_KNOWN } from './plants';
import { copyTip, type Tip } from './topple';
import { createStrikes } from './strike';
import { CLIMATE_KEYS, createEnv, DROP_ARRAYS, ENV_NUMBERS, EV_KNOWN, MAX_DROPS, type Climate } from './env';
import { createLife, LIFE_ARRAYS, LIFE_NUMBERS, LV_KNOWN, MAX_RULES } from './life';
import { cleanRule, type Rule } from './custom';

export const SAVE_FORMAT = 'morph-save';
/** Newest version this build reads. A world without a liquid layer is still written as version 1, byte for byte, so every
 *  earlier build can open it; version 2 (v11) adds the layer, and earlier builds refuse it by its number. Version 3
 *  (v12) adds plants; water without plants is still written as version 2. Version 4 (v13) adds
 *  weather; plants without weather are still written as version 3. Version 5 (v14) adds structure, threads, genes and own rules. */
export const SAVE_VERSION = 5;

interface SnapshotV1 {
  w: number;
  h: number;
  tick: number;
  params: Params;
  rng: string;
  type: string;
  energy: string;
  gene: string;
  age: string;
  blue: string;
  temp: string;
  fx: string;
  fy: string;
}

interface FluidSnap {
  rules: number;
  rng: string;
  taps: Tap[];
  /** v11.10: ice on its way over; left out when there is none. */
  tips?: Tip[];
  added: number;
  liq: string;
  ice: string;
  vap: string;
  kind: string;
  sed: string;
  fr: string;
  fd: string;
}
interface SnapshotV2 extends SnapshotV1 {
  fluid?: FluidSnap;
  plants?: PlantSnap;
  env?: EnvSnap;
  /** v14 strikes. */
  strikes?: { v: Record<string, number>; rng: string; fire: string; glass: string };
  life?: LifeSnap;
}
interface LifeSnap {
  v: Record<string, number>;
  rng: string;
  custom: Rule[];
  a: Record<string, string>;
}
interface EnvSnap {
  v: Record<string, number>;
  climate: Climate;
  rng: string;
  snow: string;
  a: Record<string, string>;
}
interface PlantSnap {
  rules: number;
  sun: number;
  roof: number;
  n: number;
  air: number;
  given: number;
  rng: string;
  a: Record<string, string>;
}

export interface SaveFile {
  format: typeof SAVE_FORMAT;
  version: 1 | 2 | 3 | 4 | 5;
  name: string;
  createdAt: string;
  experimentId: string;
  seed: number;
  hash: string;
  current: SnapshotV2;
  base: SnapshotV2;
  log: Input[];
  /** v15: the list a scene of one's own is built from. */
  scene?: unknown;
}

export interface LoadedSave {
  scene?: unknown;
  name: string;
  createdAt: string;
  experimentId: string;
  seed: number;
  hash: string;
  current: World;
  base: World;
  log: Input[];
}

// --- base64 for typed arrays (works in browsers and Node) ---
function toB64(a: ArrayBufferView): string {
  const u8 = new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
  let s = '';
  const CH = 0x8000;
  for (let i = 0; i < u8.length; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, i + CH) as unknown as number[]);
  return btoa(s);
}
function fromB64(s: string): Uint8Array {
  const bin = atob(s);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8;
}
function fill<T extends ArrayBufferView>(dst: T, b64: string, name: string): void {
  const src = fromB64(b64);
  if (src.byteLength !== dst.byteLength) throw new Error(`Save is corrupt: ${name} has wrong size`);
  new Uint8Array(dst.buffer, dst.byteOffset, dst.byteLength).set(src);
}

export function snapshot(w: World): SnapshotV2 {
  const s: SnapshotV2 = {
    w: w.w,
    h: w.h,
    tick: w.tick,
    params: { ...w.params },
    rng: toB64(w.rng),
    type: toB64(w.type),
    energy: toB64(w.energy),
    gene: toB64(w.gene),
    age: toB64(w.age),
    blue: toB64(w.blue),
    temp: toB64(w.temp),
    fx: toB64(w.fx),
    fy: toB64(w.fy),
  };
  const f = w.ext?.fluid;
  if (f) {
    const a = Object.fromEntries(FLUID_ARRAYS.map((k) => [k, toB64(f[k])])) as Record<(typeof FLUID_ARRAYS)[number], string>;
    s.fluid = { rules: f.rules, rng: toB64(f.rng), taps: f.taps.map((t) => ({ ...t })), ...(f.tips.length ? { tips: f.tips.map(copyTip) } : {}), added: f.added, ...a };
  }
  const p = w.ext?.plants;
  if (p) {
    const a: Record<string, string> = {};
    for (const k of NODE_ARRAYS) a[k] = toB64(p[k].subarray(0, p.n));
    for (const k of PLANT_ARRAYS) a[k] = toB64(p[k]);
    for (const k of GROUND_ARRAYS) a[k] = toB64(p[k]);
    s.plants = { rules: p.rules, sun: p.sun, roof: p.roof, n: p.n, air: p.air, given: p.given, rng: toB64(p.rng), a };
  }
  const e = w.ext?.env;
  if (e) s.env = { v: Object.fromEntries(ENV_NUMBERS.map((k) => [k, e[k]])), climate: { ...e.climate }, rng: toB64(e.rng), snow: toB64(e.snow), a: Object.fromEntries(DROP_ARRAYS.map((k) => [k, toB64(e[k].subarray(0, e.n))])) };
  const k = w.ext?.strikes;
  if (k) s.strikes = { v: { bolts: k.bolts, next: k.next }, rng: toB64(k.rng), fire: toB64(k.fire), glass: toB64(k.glass) };
  const l = w.ext?.life;
  if (l) s.life = { v: Object.fromEntries(LIFE_NUMBERS.map((k) => [k, l[k]])), rng: toB64(l.rng), custom: l.custom.map((r) => ({ ...r })), a: Object.fromEntries(LIFE_ARRAYS.map((k) => [k, toB64(l[k])])) };
  return s;
}

export function restore(s: SnapshotV2): World {
  if (!(s.w > 0 && s.h > 0 && s.w * s.h <= 1 << 20)) throw new Error('Save is corrupt: bad grid size');
  const w = createWorld(0, s.w, s.h, s.params);
  w.tick = s.tick;
  fill(w.rng, s.rng, 'rng');
  fill(w.type, s.type, 'type');
  fill(w.energy, s.energy, 'energy');
  fill(w.gene, s.gene, 'gene');
  fill(w.age, s.age, 'age');
  fill(w.blue, s.blue, 'blue');
  fill(w.temp, s.temp, 'temp');
  fill(w.fx, s.fx, 'fx');
  fill(w.fy, s.fy, 'fy');
  if (s.fluid) {
    if (s.fluid.rules & ~FR_KNOWN) throw new Error('This save was made by a newer MORPH; update to open it');
    const f = createFluid(w.n, w.h, 0, s.fluid.rules);
    for (const k of FLUID_ARRAYS) fill(f[k], s.fluid[k], k);
    fill(f.rng, s.fluid.rng, 'liquid rng');
    f.taps = s.fluid.taps.map((t) => ({ ...t }));
    f.tips = (s.fluid.tips ?? []).map(copyTip);
    if (f.tips.some((t) => t.shape.length !== t.at.length * 2 || t.at.some((i) => !(i >= 0 && i < w.n)))) throw new Error('Save is corrupt: bad ice');
    f.added = s.fluid.added;
    w.ext = { fluid: f };
    const q = s.plants;
    if (q) {
      if (!(q.n >= 0 && q.n <= MAX_NODES)) throw new Error('Save is corrupt: bad plant count');
      if (q.rules & ~PR_KNOWN) throw new Error('This save was made by a newer MORPH; update to open it');
      const p = createPlants(w.n, 0, q.rules);
      p.sun = q.sun; p.roof = q.roof; p.n = q.n; p.air = q.air; p.given = q.given;
      fill(p.rng, q.rng, 'plant rng');
      for (const k of NODE_ARRAYS) fill(p[k].subarray(0, p.n), q.a[k], k);
      for (const k of PLANT_ARRAYS) fill(p[k], q.a[k], k);
      for (const k of GROUND_ARRAYS) fill(p[k], q.a[k], k);
      for (let i = 0; i < p.n; i++) if (p.par[i] >= i || p.who[i] >= p.st.length) throw new Error('Save is corrupt: bad plant');
      mapRoots(w, p);
      w.ext.plants = p;
    }
    const v = s.env;
    if (v) {
      if (!(v.v.n >= 0 && v.v.n <= MAX_DROPS) || ENV_NUMBERS.some((k) => !Number.isFinite(v.v[k])) || CLIMATE_KEYS.some((k) => !Number.isFinite(v.climate[k]))) throw new Error('Save is corrupt: bad weather');
      if (v.v.rules & ~EV_KNOWN) throw new Error('This save was made by a newer MORPH; update to open it');
      const e = createEnv(w.n, w.w, 0, v.climate);
      for (const k of ENV_NUMBERS) e[k] = v.v[k];
      fill(e.rng, v.rng, 'weather rng');
      fill(e.snow, v.snow, 'snow');
      for (const k of DROP_ARRAYS) fill(e[k].subarray(0, e.n), v.a[k], k);
      for (let k = 0; k < e.n; k++) if (e.dx[k] < 0 || e.dy[k] < 0 || e.dx[k] >> 6 >= w.w || e.dy[k] >> 6 >= w.h) throw new Error('Save is corrupt: bad weather');
      e.anySnow = true;
      w.ext.env = e;
    }
    const z = s.strikes;
    if (z && v) {
      if (!(z.v.bolts >= 0 && z.v.bolts <= 2) || !(z.v.next >= 0 && z.v.next <= 1e4)) throw new Error('Save is corrupt: bad strikes');
      const k = createStrikes(w.n, 0);
      k.bolts = z.v.bolts; k.next = z.v.next;
      fill(k.rng, z.rng, 'strike rng'); fill(k.fire, z.fire, 'fire'); fill(k.glass, z.glass, 'glass');
      if (k.glass.some((g) => g > 1)) throw new Error('Save is corrupt: bad strikes');
      w.ext.strikes = k;
    }
    const u = s.life;
    if (u) {
      if (LIFE_NUMBERS.some((k) => !Number.isFinite(u.v[k])) || !Array.isArray(u.custom) || u.custom.length > MAX_RULES) throw new Error('Save is corrupt: bad structure');
      if (u.v.rules & ~LV_KNOWN) throw new Error('This save was made by a newer MORPH; update to open it');
      const l = createLife(w.n, 0);
      for (const k of LIFE_NUMBERS) l[k] = u.v[k];
      fill(l.rng, u.rng, 'structure rng');
      for (const k of LIFE_ARRAYS) fill(l[k], u.a[k], k);
      for (const r of u.custom) { const c = cleanRule(r); if (!c) throw new Error('Save is corrupt: bad rule'); l.custom.push(c); }
      for (let i = 0; i < w.n; i++) { const x = i % w.w; if (l.frame[i] && (x === 0 || x === w.w - 1 || i < w.w || i >= w.n - w.w)) throw new Error('Save is corrupt: bad structure'); }
      w.ext.life = l;
    }
  }
  return w;
}

export function makeSave(
  name: string,
  experimentId: string,
  seed: number,
  current: World,
  base: World,
  log: Input[],
): SaveFile {
  return {
    format: SAVE_FORMAT,
    version: current.ext?.life || base.ext?.life || current.ext?.strikes || base.ext?.strikes ? 5 : current.ext?.env || base.ext?.env ? 4 : current.ext?.plants || base.ext?.plants ? 3 : current.ext || base.ext ? 2 : 1,
    name,
    createdAt: new Date().toISOString(),
    experimentId,
    seed,
    hash: hashWorld(current),
    current: snapshot(current),
    base: snapshot(base),
    log: log.slice(),
  };
}

export function parseSave(raw: unknown): LoadedSave {
  if (!raw || typeof raw !== 'object') throw new Error('Not a MORPH save');
  const obj = raw as { format?: string; version?: number };
  if (obj.format !== SAVE_FORMAT) throw new Error('Not a MORPH save');
  if (obj.version !== 1 && obj.version !== 2 && obj.version !== 3 && obj.version !== 4 && obj.version !== 5) {
    throw new Error(`Unsupported save version ${String(obj.version)} (this build reads versions 1 to ${SAVE_VERSION})`);
  }
  const s = obj as SaveFile;
  const current = restore(s.current);
  const base = restore(s.base);
  const h = hashWorld(current);
  if (h !== s.hash) throw new Error('Save is corrupt: state hash mismatch');
  return { name: s.name, createdAt: s.createdAt, experimentId: s.experimentId, seed: s.seed, hash: h, current, base, log: s.log, ...(s.scene !== undefined ? { scene: s.scene } : {}) };
}

// --- gzip codec (CompressionStream exists in Safari 16.4+, Chromium 80+, Node 18+) ---
async function pipe(data: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Response(new Blob([data as BlobPart]).stream().pipeThrough(stream));
  return new Uint8Array(await out.arrayBuffer());
}

export async function encodeSave(save: SaveFile): Promise<Uint8Array> {
  const json = new TextEncoder().encode(JSON.stringify(save));
  return pipe(json, new CompressionStream('gzip'));
}

export async function decodeSave(bytes: Uint8Array): Promise<LoadedSave> {
  let text: string;
  try {
    text = new TextDecoder().decode(await pipe(bytes, new DecompressionStream('gzip')));
  } catch {
    throw new Error('Save is corrupt: cannot decompress');
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('Save is corrupt: bad JSON');
  }
  return parseSave(raw);
}
