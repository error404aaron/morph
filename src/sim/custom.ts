/**
 * v14.9: rules a person makes. Each is one line: this, beside that, in such a place, with such a chance, turns into this, and the
 * other into that. They are picked from fixed lists, never written as code, so a rule can do only what a brush can, and a shared
 * save can hold no surprise. Water and nutrients are never made or lost by one.
 */
import { DX8, DY8, M } from './materials';
import { chance, nextInt } from './rng';
import type { World } from './world';
import { placeCell } from './inputs';
import { FULL } from './fluid';
import { EV, sunOf } from './env';
import { LV, makeFrame, MAX_RULES, type Life } from './life';

export interface Rule {
  /** Material it is about, 1 to 6. */
  a: number;
  /** Material beside it, 0 to 6; 7 water, 8 anything. */
  b: number;
  /** Where or when: index into WHENS. */
  when: number;
  /** How often: index into ODDS. */
  odds: number;
  /** What the two become, 0 to 6; 7 stays as it is. */
  to: number;
  bto: number;
}
export const WHENS = ['always', 'where it is warm', 'where it freezes', 'where it is wet', 'where it is dry', 'by day', 'at night', 'in a crowd', 'when alone'];
export const ODDS = ['hardly ever', 'now and then', 'often', 'at once'];
const CHANCE = [40, 700, 6500, 65536];
export const BESIDE = ['empty space', 'wall', 'grains', 'crystal', 'mesh', 'replicators', 'a heater', 'water', 'anything'];
export const TURNS = ['nothing', 'wall', 'grains', 'crystal', 'mesh', 'a replicator', 'a heater', 'what it was'];
export const STAYS = 7;

export const PRESETS: { name: string; rules: Rule[] }[] = [
  { name: 'Fire', rules: [{ a: M.MESH, b: M.HEATER, when: 0, odds: 2, to: M.HEATER, bto: STAYS }, { a: M.FEED, b: M.HEATER, when: 4, odds: 1, to: M.HEATER, bto: STAYS }, { a: M.HEATER, b: 8, when: 0, odds: 1, to: M.EMPTY, bto: STAYS }] },
  { name: 'Moss', rules: [{ a: M.FEED, b: M.MESH, when: 3, odds: 1, to: M.MESH, bto: STAYS }, { a: M.MESH, b: 8, when: 7, odds: 0, to: M.FEED, bto: STAYS }] },
  { name: 'Coral', rules: [{ a: M.FEED, b: M.CRYSTAL, when: 8, odds: 2, to: M.CRYSTAL, bto: STAYS }, { a: M.FEED, b: M.CRYSTAL, when: 0, odds: 0, to: M.CRYSTAL, bto: STAYS }] },
  { name: 'Rust', rules: [{ a: M.WALL, b: 7, when: 0, odds: 0, to: M.FEED, bto: STAYS }] },
];

/** A rule as given, brought inside the lists; null if it is not one. */
export function cleanRule(r: unknown): Rule | null {
  const o = r as Record<string, unknown> | null;
  if (!o || typeof o !== 'object') return null;
  const ok = (v: unknown, lo: number, hi: number): boolean => Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi;
  if (!ok(o.a, 1, 6) || !ok(o.b, 0, 8) || !ok(o.when, 0, WHENS.length - 1) || !ok(o.odds, 0, ODDS.length - 1) || !ok(o.to, 0, 7) || !ok(o.bto, 0, 7)) return null;
  return { a: o.a as number, b: o.b as number, when: o.when as number, odds: o.odds as number, to: o.to as number, bto: o.bto as number };
}
export function setRules(l: Life, list: unknown): void {
  if (!Array.isArray(list)) return;
  const out: Rule[] = [];
  for (const r of list.slice(0, MAX_RULES)) { const c = cleanRule(r); if (c) out.push(c); }
  l.custom = out;
}

export function stepRules(w: World, l: Life): void {
  const { type, temp, stamp } = w, { rng } = l, W = w.w, H = w.h, f = w.ext!.fluid!, e = w.ext!.env, mark = (w.tick + 1) >>> 0;
  let about = 0;
  for (const r of l.custom) about |= 1 << r.a;
  const day = !e || (e.rules & EV.day) === 0 || sunOf(e) > 0;
  const wet = (i: number): boolean => f.liq[i] > (type[i] === M.EMPTY ? FULL >> 3 : FULL >> 5) || f.liq[i - 1] > FULL >> 2 || f.liq[i + 1] > FULL >> 2 || f.liq[i - W] > FULL >> 2;
  const met = (i: number, when: number): boolean => {
    switch (when) {
      case 1: return temp[i] > 0.35;
      case 2: return temp[i] < 0.1;
      case 3: return wet(i);
      case 4: return !wet(i);
      case 5: return day;
      case 6: return !day;
      case 7: case 8: { let c = 0; for (let k = 0; k < 8; k++) if (type[i + DY8[k] * W + DX8[k]] === type[i]) c++; return when === 7 ? c >= 5 : c <= 2; }
      default: return true;
    }
  };
  const turn = (i: number, m: number): void => {
    stamp[i] = mark;
    if (m === STAYS || m === type[i]) return;
    placeCell(w, i, m);
    if (m === M.WALL && l.rules & LV.stress) makeFrame(l, i);
  };
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x, t = type[i];
    if ((about >> t & 1) === 0 || stamp[i] === mark) continue;
    const d = nextInt(rng, 4) * 2, j = i + DY8[d] * W + DX8[d], jx = x + DX8[d], jy = y + DY8[d];
    for (const r of l.custom) {
      if (r.a !== t || !(r.b === 8 || (r.b === 7 ? f.liq[j] > FULL >> 3 && type[j] === M.EMPTY : type[j] === r.b && (r.b !== 0 || f.liq[j] === 0)))) continue;
      if (!met(i, r.when) || !chance(rng, CHANCE[r.odds])) continue;
      if (r.bto !== STAYS && jx > 0 && jy > 0 && jx < W - 1 && jy < H - 1) turn(j, r.bto);
      turn(i, r.to);
      break;
    }
  }
}
