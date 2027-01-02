/**
 * v15: a file can come from anywhere, so what it says is checked before the simulation may run on it. Sizes and layer counts are checked by
 * serialize.ts; here: every value lies where the rules expect it, and every entry of the log is one the app itself could have made.
 * A file holds numbers only. Nothing in it is ever run.
 */
import type { Input } from './inputs';
import type { World } from './world';
import { cleanRule } from './custom';
import { MAX_RULES } from './life';
import { SPECIES } from './plants';

const fin = (v: unknown, lo: number, hi: number): v is number => typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi;
const TOOLS = ['draw', 'erase', 'cut', 'heat', 'cool', 'push'], POURS = ['water', 'oil', 'ice', 'steam', 'spring', 'drain', 'snow'];
const KEYS: Record<string, string[]> = { param: ['gx', 'gy', 'mutation', 'ambient'], env: ['rule', 'mode', 'wind', 'warm', 'hour', 'season', 'bolts'] };
/** As many entries as a day of steady drawing makes. */
export const MAX_LOG = 400_000;

/** One entry of the log, rebuilt field by field, or null when it is none. */
export function checkInput(raw: unknown): Input | null {
  const o = raw as Record<string, unknown> | null;
  if (!o || typeof o !== 'object' || !fin(o.t, 0, 2 ** 40) || !Number.isInteger(o.t)) return null;
  const at = fin(o.x, -4096, 4096) && fin(o.y, -4096, 4096), t = o.t as number, x = o.x as number, y = o.y as number;
  const small = (v: unknown, lo: number, hi: number): boolean => v === undefined || fin(v, lo, hi);
  switch (o.k) {
    case 'brush':
      if (!at || !fin(o.r, 0, 64) || !TOOLS.includes(o.tool as string) || !small(o.mat, 0, 6) || !small(o.gene, 0, 255) || !small(o.dx, -4096, 4096) || !small(o.dy, -4096, 4096)) return null;
      return { k: 'brush', t, tool: o.tool, x, y, r: o.r, ...(o.mat !== undefined ? { mat: o.mat } : {}), ...(o.gene !== undefined ? { gene: o.gene } : {}), ...(o.dx !== undefined ? { dx: o.dx } : {}), ...(o.dy !== undefined ? { dy: o.dy } : {}) } as Input;
    case 'pour': return at && fin(o.r, 0, 64) && POURS.includes(o.what as string) ? ({ k: 'pour', t, what: o.what, x, y, r: o.r } as Input) : null;
    case 'sow': return at && fin(o.kin, 0, SPECIES.length - 1) ? { k: 'sow', t, kin: o.kin, x, y } : null;
    case 'param': case 'env': return KEYS[o.k].includes(o.key as string) && fin(o.value, -1e9, 1e9) ? ({ k: o.k, t, key: o.key, value: o.value } as Input) : null;
    case 'life': return typeof o.key === 'string' && o.key.length < 24 && fin(o.value, -1e9, 1e9) ? ({ k: 'life', t, key: o.key, value: o.value } as Input) : null;
    case 'rules': { if (!Array.isArray(o.rules) || o.rules.length > MAX_RULES) return null; const rules = o.rules.map(cleanRule); return rules.some((r) => r === null) ? null : ({ k: 'rules', t, rules } as Input); }
    default: return null;
  }
}
/** The whole log, in order; throws when any part of it is not one. */
export function checkLog(raw: unknown): Input[] {
  if (!Array.isArray(raw) || raw.length > MAX_LOG) throw new Error('The file is damaged: its record cannot be read');
  let last = 0;
  return raw.map((r) => { const i = checkInput(r); if (!i || i.t < last) throw new Error('The file is damaged: its record cannot be read'); last = i.t; return i; });
}

/** Throws when a value in a world is one the rules cannot meet. */
export function checkWorld(w: World): void {
  const bad = (what: string): never => { throw new Error(`The file is damaged: ${what}`); };
  const { ext, params: p } = w;
  if (!Number.isInteger(w.tick) || w.tick < 0 || w.tick > 2 ** 40) bad('its time');
  if (![p.gx, p.gy].every((g) => g === 0 || g === 1 || g === -1) || !fin(p.mutation, 0, 1000) || !fin(p.ambient, 0, 1)) bad('its settings');
  for (let i = 0; i < w.n; i++) { if (w.type[i] > 7) bad('its matter'); if (!(w.temp[i] >= 0 && w.temp[i] <= 1)) bad('its warmth'); }
  const f = ext?.fluid;
  if (f) {
    for (let i = 0; i < w.n; i++) if (f.liq[i] < 0 || f.ice[i] < 0 || f.vap[i] < 0) bad('its water');
    if (f.taps.length > 64 || f.taps.some((t) => !fin(t.x, 0, w.w) || !fin(t.y, 0, w.h) || !fin(t.r, 0, 64) || !fin(t.rate, -1e9, 1e9) || !fin(t.temp, 0, 1))) bad('its springs');
  }
  const q = ext?.plants;
  if (q) {
    for (let i = 0; i < q.n; i++) if (q.x[i] < 0 || q.y[i] < 0 || q.x[i] >> 6 >= w.w || q.y[i] >> 6 >= w.h || q.kind[i] < 1 || q.kind[i] > 3) bad('its plants');
    for (let k = 0; k < q.st.length; k++) if (q.st[k] > 2 || q.kin[k] >= SPECIES.length) bad('its plants');
  }
}
