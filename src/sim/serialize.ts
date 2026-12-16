import type { Input } from './inputs';
import { createWorld, type Params, type World } from './world';
import { hashWorld } from './hash';

export const SAVE_FORMAT = 'morph-save';
export const SAVE_VERSION = 1;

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

export interface SaveFileV1 {
  format: typeof SAVE_FORMAT;
  version: 1;
  name: string;
  createdAt: string;
  experimentId: string;
  seed: number;
  hash: string;
  current: SnapshotV1;
  base: SnapshotV1;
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

export function snapshot(w: World): SnapshotV1 {
  return {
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
}

export function restore(s: SnapshotV1): World {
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
  return w;
}

export function makeSave(
  name: string,
  experimentId: string,
  seed: number,
  current: World,
  base: World,
  log: Input[],
): SaveFileV1 {
  return {
    format: SAVE_FORMAT,
    version: 1,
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

/** Migrations from older versions would go here; v1 is the first format. */
const MIGRATIONS: Record<number, (s: unknown) => unknown> = {};

export function parseSave(raw: unknown): LoadedSave {
  if (!raw || typeof raw !== 'object') throw new Error('Not a MORPH save');
  let obj = raw as { format?: string; version?: number };
  if (obj.format !== SAVE_FORMAT) throw new Error('Not a MORPH save');
  while (typeof obj.version === 'number' && obj.version < SAVE_VERSION && MIGRATIONS[obj.version]) {
    obj = MIGRATIONS[obj.version](obj) as typeof obj;
  }
  if (obj.version !== SAVE_VERSION) {
    throw new Error(`Unsupported save version ${String(obj.version)} (this build reads version ${SAVE_VERSION})`);
  }
  const s = obj as SaveFileV1;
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

export async function encodeSave(save: SaveFileV1): Promise<Uint8Array> {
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
