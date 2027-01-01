import type { Input } from './inputs';
import { createWorld, type Params, type World } from './world';
import { hashWorld } from './hash';
import { createFluid, FLUID_ARRAYS, FR_KNOWN, type Tap } from './fluid';
import { copyTip, type Tip } from './topple';

export const SAVE_FORMAT = 'morph-save';
/** Newest version this build reads. A world without a liquid layer is still written as version 1, byte for byte, so every
 *  earlier build can open it; version 2 (v11) adds the layer, and earlier builds refuse it by its number. */
export const SAVE_VERSION = 2;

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
}

export interface SaveFile {
  format: typeof SAVE_FORMAT;
  version: 1 | 2;
  name: string;
  createdAt: string;
  experimentId: string;
  seed: number;
  hash: string;
  current: SnapshotV2;
  base: SnapshotV2;
  log: Input[];
}

export interface LoadedSave {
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
    version: current.ext || base.ext ? 2 : 1,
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
  if (obj.version !== 1 && obj.version !== 2) {
    throw new Error(`Unsupported save version ${String(obj.version)} (this build reads versions 1 to ${SAVE_VERSION})`);
  }
  const s = obj as SaveFile;
  const current = restore(s.current);
  const base = restore(s.base);
  const h = hashWorld(current);
  if (h !== s.hash) throw new Error('Save is corrupt: state hash mismatch');
  return { name: s.name, createdAt: s.createdAt, experimentId: s.experimentId, seed: s.seed, hash: h, current, base, log: s.log };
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
