/**
 * v15: getting back after something went wrong. Pure rules here, no screen: what counts as a failed start, which autosave to keep, which one to
 * open. main.ts and storage.ts act on them.
 */
/** Starts in a row that did not get as far as a few seconds of running before the app opens in safe mode. */
export const FAILS = 2;
/** So long the world must have run before a start counts as good. */
export const GOOD_MS = 4000;

export interface BootNote { fails: number; at: number; v: string }
/** What to write down when the app starts, and whether this start is to be a safe one. An update clears the count: the new build may be the cure. */
export function bootStart(raw: string | null, now: number, version: string): { note: BootNote; safe: boolean } {
  let old: BootNote | null = null;
  try { const o = JSON.parse(raw ?? 'null') as BootNote | null; if (o && Number.isFinite(o.fails) && Number.isFinite(o.at)) old = o; } catch { /* unreadable: as if it were not there */ }
  const fails = old && old.v === version && now - old.at < 3_600_000 && now >= old.at ? old.fails : 0;
  return { note: { fails: fails + 1, at: now, v: version }, safe: fails >= FAILS };
}

/** 32-bit FNV-1a, to tell whether what was stored is what was written. */
export function sumOf(b: Uint8Array): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < b.length; i++) h = Math.imul(h ^ b[i], 0x01000193);
  return h >>> 0;
}

export const AUTOS = ['autosave', 'autosave-2', 'autosave-3'] as const;
/** How old a copy must be before the next one may push it on: so the three lie minutes apart, not seconds. */
export const STEP_MS = [60_000, 300_000];
interface Kept { id: string; createdAt: string; bytes: Uint8Array; sum?: number }
/** What an autosave has to write: itself, and the older ones moved on when it is time. Newest first. */
export function rotate<T extends Kept>(now: T, have: readonly (T | undefined)[]): T[] {
  const [a, b] = have, out: T[] = [now], t = Date.parse(now.createdAt), age = (r: T | undefined): number => (r ? t - Date.parse(r.createdAt) : Infinity);
  if (a && age(b) >= STEP_MS[0] + 1 && a.createdAt !== b?.createdAt) { out.push({ ...a, id: AUTOS[1] }); if (b && age(have[2]) >= STEP_MS[1] + 1) out.push({ ...b, id: AUTOS[2] }); }
  return out;
}
export const whole = (r: Kept): boolean => r.sum === undefined || r.sum === sumOf(r.bytes);
