/**
 * v15 scene editor, the part without a screen. A scene somebody made is not a picture of cells but a short list: where it starts, which layers it
 * has, what was drawn, and how weather, gravity and rules are set. Built from the same list and seed it is the same world everywhere.
 */
import { M } from './materials';
import type { World } from './world';
import { createFluid, DAMP_GROUND, eraseLiquid, FULL, LIQUID, pourCell, type Pour } from './fluid';
import { burnPlants, createPlants, feedSoil, mapRoots, sow, SPECIES } from './plants';
import { createEnv, DAY, eraseSnow, EV_ALL, EV_KNOWN, MILD, pourSnow, setEnv } from './env';
import { createLife, dropFrame, LV, LV_ALL, makeFrame, MAX_RULES } from './life';
import { cleanRule, setRules, type Rule } from './custom';
import { setBolts } from './strike';
import { placeCell } from './inputs';
import { world } from './experiments';

export const LAYER = { water: 1, plants: 2, weather: 4, structure: 8 } as const;
export const LAYER_NAMES: [keyof typeof LAYER, string, string][] = [['water', 'Water', 'liquids, ice and steam'], ['plants', 'Plants', 'needs water'], ['weather', 'Weather', 'sky, rain, day and night; needs water'], ['structure', 'Structure', 'walls that bear, threads, genes, own rules; needs water']];
export type Shape = 'path' | 'box' | 'oval' | 'fill';
/** What a stroke puts down: matter, damp rich soil, a liquid, a seed, or nothing. */
export type What = { m: number } | { soil: 1 } | { p: Pour | 'snow' } | { s: number } | { e: 1 };
export interface Op { s: Shape; w: What; r: number; solid: boolean; xy: number[] }
export interface Recipe {
  v: 1; name: string; seed: number; layers: number;
  /** A scene of MORPH it starts from, or '' for an empty box. */
  base: string;
  gx: number; gy: number; ambient: number; mutation: number;
  sky?: { mode: number; hour: number; season: number; wind: number; warm: number; rules: number; bolts: number };
  life?: { rules: number; custom: Rule[] };
  ops: Op[];
}
export const MAX_OPS = 400, MAX_POINTS = 4000;
const POURS = ['water', 'oil', 'ice', 'steam', 'snow'];

export function emptyRecipe(seed: number): Recipe {
  return { v: 1, name: 'My scene', seed, layers: LAYER.water, base: '', gx: 0, gy: 1, ambient: 0.2, mutation: 0, ops: [] };
}
/** Layers that others stand on come with them. */
export const closeLayers = (l: number): number => (l & (LAYER.plants | LAYER.weather | LAYER.structure) ? l | LAYER.water : l) & 15;

/** A recipe from a file or from storage, rebuilt field by field; null when it is none. */
export function checkRecipe(raw: unknown): Recipe | null {
  const o = raw as Record<string, any> | null, int = (v: unknown, lo: number, hi: number): boolean => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi, num = (v: unknown, lo: number, hi: number): boolean => typeof v === 'number' && v >= lo && v <= hi;
  if (!o || typeof o !== 'object' || o.v !== 1 || typeof o.name !== 'string' || typeof o.base !== 'string' || o.base.length > 40 || !int(o.seed, 0, 2 ** 32) || !int(o.layers, 0, 15)) return null;
  if (!int(o.gx, -1, 1) || !int(o.gy, -1, 1) || !num(o.ambient, 0, 1) || !int(o.mutation, 0, 1000) || !Array.isArray(o.ops) || o.ops.length > MAX_OPS) return null;
  const ops: Op[] = [];
  let points = 0;
  for (const p of o.ops as Record<string, any>[]) {
    if (!p || !['path', 'box', 'oval', 'fill'].includes(p.s) || !int(p.r, 0, 16) || !Array.isArray(p.xy) || p.xy.length < 2 || p.xy.length & 1 || (points += p.xy.length / 2) > MAX_POINTS || p.xy.some((v: unknown) => !int(v, -64, 1024))) return null;
    const w = p.w as Record<string, unknown> | null;
    const what: What | null = !w ? null : int(w.m, 1, 6) ? { m: w.m as number } : w.soil === 1 ? { soil: 1 } : POURS.includes(w.p as string) ? { p: w.p as Pour } : int(w.s, 0, SPECIES.length - 1) ? { s: w.s as number } : w.e === 1 ? { e: 1 } : null;
    if (!what) return null;
    ops.push({ s: p.s, w: what, r: p.r, solid: !!p.solid, xy: p.xy.slice() });
  }
  const r: Recipe = { v: 1, name: o.name.slice(0, 40) || 'My scene', seed: o.seed, layers: closeLayers(o.layers), base: o.base, gx: o.gx, gy: o.gy, ambient: o.ambient, mutation: o.mutation, ops };
  const k = o.sky;
  if (k) { if (!int(k.mode, 0, 3) || !int(k.hour, 0, 23) || !int(k.season, 0, 3) || !int(k.wind, -256, 999) || !int(k.warm, -150, 150) || !int(k.rules, 0, EV_KNOWN) || !int(k.bolts, 0, 2)) return null; r.sky = { mode: k.mode, hour: k.hour, season: k.season, wind: k.wind, warm: k.warm, rules: k.rules, bolts: k.bolts }; }
  const l = o.life;
  if (l) { if (!int(l.rules, 0, 0xffff) || !Array.isArray(l.custom) || l.custom.length > MAX_RULES) return null; const custom = l.custom.map(cleanRule); if (custom.some((c: Rule | null) => c === null)) return null; r.life = { rules: l.rules, custom: custom as Rule[] }; }
  return r;
}

/** The cells a stroke covers, inside the walls of the box. */
export function cellsOf(w: World, op: Op): number[] {
  const W = w.w, H = w.h, got = new Uint8Array(w.n), out: number[] = [];
  const put = (x: number, y: number): void => { if (x < 1 || y < 1 || x > W - 2 || y > H - 2) return; const i = y * W + x; if (!got[i]) { got[i] = 1; out.push(i); } };
  const dab = (cx: number, cy: number): void => { for (let y = -op.r; y <= op.r; y++) for (let x = -op.r; x <= op.r; x++) if (x * x + y * y <= op.r * op.r + op.r * 0.5) put(cx + x, cy + y); };
  const line = (ax: number, ay: number, bx: number, by: number): void => { const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1); for (let k = 0; k <= n; k++) dab(Math.round(ax + ((bx - ax) * k) / n), Math.round(ay + ((by - ay) * k) / n)); };
  const q = op.xy;
  if (op.s === 'path') { if (q.length === 2) dab(q[0], q[1]); for (let k = 2; k < q.length; k += 2) line(q[k - 2], q[k - 1], q[k], q[k + 1]); return out; }
  if (op.s === 'fill') {
    const at = q[1] * W + q[0], f = w.ext?.fluid;
    if (q[0] < 1 || q[1] < 1 || q[0] > W - 2 || q[1] > H - 2) return out;
    const like = (i: number): boolean => w.type[i] === w.type[at] && (!f || (f.liq[i] > FULL >> 2) === (f.liq[at] > FULL >> 2));
    const todo = [at]; put(q[0], q[1]);
    while (todo.length) { const i = todo.pop()!; for (const j of [i - 1, i + 1, i - W, i + W]) { const x = j % W, y = (j / W) | 0; if (x < 1 || y < 1 || x > W - 2 || y > H - 2 || got[j] || !like(j)) continue; put(x, y); todo.push(j); } }
    return out;
  }
  const [ax, ay, bx, by] = [q[0], q[1], q[q.length - 2], q[q.length - 1]], x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), y0 = Math.min(ay, by), y1 = Math.max(ay, by);
  if (op.s === 'box') {
    if (op.solid) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(x, y);
    else { line(x0, y0, x1, y0); line(x1, y0, x1, y1); line(x1, y1, x0, y1); line(x0, y1, x0, y0); }
    return out;
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = Math.max(0.5, (x1 - x0) / 2), ry = Math.max(0.5, (y1 - y0) / 2);
  if (op.solid) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.03) put(x, y); return out; }
  const n = Math.ceil(7 * Math.max(rx, ry));
  for (let k = 0; k <= n; k++) { const a = (k / n) * Math.PI * 2; dab(Math.round(cx + rx * Math.cos(a)), Math.round(cy + ry * Math.sin(a))); }
  return out;
}

/** Puts one stroke into a world. */
export function stamp(w: World, op: Op): void {
  const { fluid: f, plants: p, env: e, life: l } = w.ext ?? {}, what = op.w, W = w.w;
  if ('s' in what) {
    if (!p) return;
    // one seed where a stroke begins and then one every ten cells along it
    const q = op.xy; let far = 10;
    for (let k = 0; k < q.length; k += 2) { if (k > 0) far += Math.hypot(q[k] - q[k - 2], q[k + 1] - q[k - 1]); if (far >= 10) { sow(w, p, what.s, q[k], q[k + 1]); far = 0; } }
    return;
  }
  const cells = cellsOf(w, op);
  const clear = (i: number): void => { if (l && l.frame[i]) dropFrame(l, i); if (l) l.plan[i] = 0; w.type[i] = M.EMPTY; w.energy[i] = w.gene[i] = w.age[i] = 0; w.blue[i] = 0; if (f) eraseLiquid(f, i); if (f && e) eraseSnow(f, e, i); if (p) { p.given -= p.soil[i] + p.lit[i]; p.soil[i] = p.lit[i] = 0; } };
  if ('e' in what || 'm' in what || 'soil' in what) {
    if (p) { const in_ = new Uint8Array(w.n); for (const i of cells) in_[i] = 1; burnPlants(w, p, (c) => in_[c] !== 0); }
    for (const i of cells) clear(i);
  }
  if ('e' in what) { if (p) mapRoots(w, p); return; }
  if ('p' in what) { if (f) for (const i of cells) { if (what.p === 'snow') { if (e) pourSnow(w, f, e, i); } else pourCell(w, f, what.p, i); } return; }
  const mat = 'soil' in what ? M.FEED : what.m;
  for (const i of cells) {
    placeCell(w, i, mat);
    if (mat === M.WALL && l && l.rules & (LV.stress | LV.heal | LV.adapt)) makeFrame(l, i);
    if ('soil' in what) { if (f) { f.kind[i] = LIQUID.WATER; f.liq[i] = DAMP_GROUND; f.added += DAMP_GROUND; } if (p) feedSoil(w, p, i % W, (i / W) | 0, i % W, (i / W) | 0, 1300); }
  }
  if (p) mapRoots(w, p);
}

/** The world a recipe stands for. `start` builds the scene it begins from. */
export function buildRecipe(r: Recipe, seed: number, start: (id: string, seed: number) => World): World {
  const w = r.base ? start(r.base, seed) : world(seed, { gx: r.gx, gy: r.gy, ambient: r.ambient, mutation: r.mutation });
  w.params.gx = r.gx; w.params.gy = r.gy; w.params.mutation = r.mutation; w.params.ambient = Math.fround(r.ambient);
  const L = closeLayers(r.layers);
  if (L & LAYER.water) { w.ext ??= {}; w.ext.fluid ??= createFluid(w.n, w.h, seed); }
  if (L & LAYER.plants) w.ext!.plants ??= createPlants(w.n, seed);
  if (L & LAYER.weather && !w.ext!.env) { const e = createEnv(w.n, w.w, seed, { ...MILD }, EV_ALL); e.hum = 8 * FULL; w.ext!.fluid!.added += 8 * FULL; w.ext!.env = e; }
  if (L & LAYER.structure) w.ext!.life ??= createLife(w.n, seed, LV_ALL);
  const e = w.ext?.env, k = r.sky, l = w.ext?.life;
  if (e && k) { e.rules = k.rules; e.clock = k.season * 2 * DAY + DAY + Math.round((k.hour * DAY) / 24); setEnv(w, e, 'mode', k.mode); setEnv(w, e, 'wind', k.wind); setEnv(w, e, 'warm', k.warm); }
  if (l && r.life) { l.rules = r.life.rules & LV_ALL; setRules(l, r.life.custom); }
  for (const op of r.ops) stamp(w, op);
  if (e && k && k.bolts) setBolts(w, k.bolts);
  return w;
}
