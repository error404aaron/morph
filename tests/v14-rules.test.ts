// v14: each part against its prediction, each with a control where it is off. The longer runs are in scripts/v14-measure.ts.
import { beforeEach, describe, it, expect } from 'vitest';
import { rect, world } from '../src/sim/experiments';
import { createFluid, DAMP_GROUND, FR_ALL, LIQUID } from '../src/sim/fluid';
import { boundTotal, createLife, LV, makeFrame, webNutrients, type Life } from '../src/sim/life';
import { createPlants, feedSoil, nutrientTotal, PR_ALL } from '../src/sim/plants';
import { stepWeb } from '../src/sim/web';
import { cellStats, dnaOf, setDna, stepCells } from '../src/sim/cells';
import { chance, nextInt } from '../src/sim/rng';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import type { World } from '../src/sim/world';
import { applyInput } from '../src/sim/inputs';
import { PRESETS } from '../src/sim/custom';

beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));
const site = (rules: number): [World, Life] => { const w = world(1, { gx: 0, gy: 1 }), l = createLife(w.n, 1, rules); w.ext = { fluid: createFluid(w.n, w.h, 1, FR_ALL), life: l }; return [w, l]; };
const build = (w: World, l: Life, x0: number, y0: number, x1: number, y1: number): void => { rect(w, x0, y0, x1, y1, M.WALL); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) makeFrame(l, y * w.w + x); };
const falls = (rules: number, long: number, deep: number, ticks = 900): boolean => { const [w, l] = site(rules); build(w, l, 1, 60, long, 59 + deep); for (let t = 0; t < ticks; t++) { step(w); if (l.falling > 0) return true; } return false; };

describe('v14.3 load and failure', () => {
  it('a shelf holds at a length its depth can bear and comes down past it; with the part off it never does', () => {
    expect(falls(LV.stress, 8, 1)).toBe(false);
    expect(falls(LV.stress, 44, 1)).toBe(true);
    expect(falls(LV.stress, 30, 9)).toBe(false);
    expect(falls(0, 44, 1, 300)).toBe(false);
  }, 30000);
  it('a block let go falls in one piece, breaks on landing into grains, and the count holds', () => {
    const [w, l] = site(LV.stress);
    build(w, l, 40, 60, 60, 66);
    const n = l.frame.reduce((t, v) => t + v, 0);
    for (let t = 0; t < 30; t++) step(w);
    expect(l.frame.reduce((t, v) => t + v, 0)).toBe(n); // still whole in the air
    for (let t = 0; t < 400; t++) step(w);
    let wall = 0, grains = 0; for (let i = 0; i < w.n; i++) { if (l.frame[i]) wall++; if (w.type[i] === M.FEED) grains++; }
    expect(wall + grains).toBe(n); expect(grains).toBeGreaterThan(0);
    expect(boundTotal(l)).toBe(l.bound);
  });
});
describe('v14.1 and 14.2 growing stronger and healing', () => {
  const trained = (rules: number): number => { const [w, l] = site(rules); rect(w, 1, 90, 20, 174, M.WALL); rect(w, 61, 90, 126, 174, M.WALL); build(w, l, 21, 90, 60, 93); for (let t = 0; t < 3000; t++) step(w); const b = l.bound; l.rules &= ~LV.adapt; for (let k = 0; k < 24; k++) { for (let t = 0; t < 500; t++) { step(w); if (l.falling) return k + b * 1e-9; } for (let x = 24; x < 58; x++) { let y = 89; while (w.type[y * 128 + x] !== M.EMPTY) y--; w.type[y * 128 + x] = M.CRYSTAL; } } return 99; };
  it('a bridge that stood under its load bears at least 30% more layers than one that could not adapt, with the same binder in it', () => {
    const a = trained(LV.stress | LV.adapt), b = trained(LV.stress);
    expect(Math.floor(a)).toBeGreaterThanOrEqual(Math.floor(b) * 1.3);
    expect(a % 1).toBeCloseTo(b % 1, 8);
  }, 90000);
  it('a hole closes to the old shape when there are grains to build from, and stays when there are none or the part is off', () => {
    const left = (rules: number, feed: boolean): number => { const [w, l] = site(rules); rect(w, 1, 140, 126, 174, M.WALL); build(w, l, 40, 100, 80, 139); if (feed) rect(w, 20, 125, 39, 139, M.FEED); const was = l.frame.slice(); for (let t = 0; t < 100; t++) step(w); applyInput(w, { k: 'brush', tool: 'draw', mat: M.WALL, x: 10, y: 20, r: 0, t: 0 });
      for (let y = 115; y < 120; y++) for (let x = 55; x < 60; x++) { const i = y * 128 + x; l.bound -= l.str[i] + l.fed[i]; l.str[i] = l.fed[i] = l.frame[i] = l.brk[i] = 0; w.type[i] = 0; }
      for (let t = 0; t < 1500; t++) step(w); let n = 0; for (let i = 0; i < w.n; i++) if (was[i] && !l.frame[i]) n++; expect(boundTotal(l)).toBe(l.bound); return n; };
    expect(left(LV.stress | LV.heal, true)).toBe(0);
    expect(left(LV.stress | LV.heal, false)).toBeGreaterThan(15);
    expect(left(LV.stress, true)).toBe(25);
  }, 60000);
});
describe('v14.4 a web nobody laid out', () => {
  it('most loads go by few ways, and a cut way is replaced', () => {
    const w = world(1, { gx: 0, gy: 1 }), f = createFluid(w.n, w.h, 1, FR_ALL), p = createPlants(w.n, 1, PR_ALL), l = createLife(w.n, 1, LV.web); w.ext = { fluid: f, plants: p, life: l };
    rect(w, 1, 60, 126, 174, M.FEED); for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { f.liq[i] = DAMP_GROUND; f.kind[i] = LIQUID.WATER; f.added += DAMP_GROUND; }
    feedSoil(w, p, 1, 60, 126, 174, 300); for (const [x, y] of [[20, 140], [64, 90], [105, 150]]) feedSoil(w, p, x - 4, y - 4, x + 4, y + 4, 200000);
    const go = (n: number, seen?: Uint32Array): number => { let got = 0; for (let t = 0; t < n; t++) { for (const [x, y] of [[20, 80], [100, 80], [64, 160]]) for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const i = (y + b) * 128 + x + a; p.roots[i] = 1; if (w.tick % 4 === 0) { const d = Math.min(p.soil[i], 3); p.soil[i] -= d; p.given -= d; got += d; } } stepWeb(w, l, p); w.tick++; if (seen) for (let c = 0; c < l.carriers; c++) if (l.cn[c]) seen[(l.cy[c] >> 6) * 128 + (l.cx[c] >> 6)]++; } return got; };
    const first = new Uint32Array(w.n), late = new Uint32Array(w.n); go(400); go(1000, first); go(3600); const before = go(1000, late);
    const s = [...late].sort((a, b) => b - a), all = s.reduce((a, b) => a + b, 0); let n = 0, q = 0; while (q < all * 0.8) q += s[n++];
    expect(n).toBeLessThan(first.reduce((t, v) => t + (v ? 1 : 0), 0) * 0.3);
    for (let y = 84; y < 108; y++) for (let x = 89; x <= 91; x++) { const i = y * 128 + x; w.type[i] = M.WALL; p.given -= p.soil[i]; p.soil[i] = 0; l.toRich[i] = l.toNeed[i] = 0; }
    expect(go(3000)).toBeGreaterThan(before * 3 * 0.7);
    expect(nutrientTotal(p) + webNutrients(l)).toBe(p.given);
  }, 60000);
});
describe('v14.5, 14.7 and 14.8 replicators', () => {
  const dish = (seed: number, rules: number, left: number, right: number, mut: number, give: boolean, ticks: number, stir = false): [number, number, number] => {
    const w = world(seed, { gx: 0, gy: 0, mutation: mut }), l = createLife(w.n, seed, rules); w.ext = { fluid: createFluid(w.n, w.h, seed, FR_ALL), life: l };
    for (let y = 1; y < 175; y++) for (let x = 1; x < 127; x++) { const i = y * 128 + x; w.temp[i] = left + ((right - left) * x) / 127; if (chance(w.rng, 42000)) w.type[i] = M.FEED; }
    for (let k = 0; k < 60; k++) { const i = (4 + nextInt(w.rng, 168)) * 128 + 4 + nextInt(w.rng, 120); w.type[i] = M.REPLICATOR; w.energy[i] = 60; setDna(w, l, i, dnaOf(give ? 124 : 90 + nextInt(w.rng, 80), 110 + nextInt(w.rng, 30), give ? (k & 1 ? 200 : 4) : 40, 120)); }
    for (let t = 0; t < ticks; t++) { stepCells(w, l); w.tick++; if (stir) for (let q = 0; q < 400; q++) { const a = (1 + nextInt(w.rng, 174)) * 128 + 1 + nextInt(w.rng, 126), b = (1 + nextInt(w.rng, 174)) * 128 + 1 + nextInt(w.rng, 126); for (const arr of [w.type, w.energy, w.gene, w.age, l.dna] as Uint8Array[]) { const v = arr[a]; arr[a] = arr[b]; arr[b] = v; } } }
    return [cellStats(w, l, 1, 63).mean[0], cellStats(w, l, 64, 127).mean[0], cellStats(w, l).mean[2]];
  };
  it('a dish cool on one side and warm on the other ends with two sorts; the same warmth, or no selection, does not', () => {
    const [a, b] = dish(1, LV.breed | LV.select, 0.2, 0.45, 200, false, 8000); expect(b - a).toBeGreaterThan(51);
    const [c, d] = dish(1, LV.breed | LV.select, 0.32, 0.32, 200, false, 8000); expect(Math.abs(d - c)).toBeLessThan(18);
    const [e, f] = dish(1, LV.breed, 0.2, 0.45, 200, false, 8000); expect(Math.abs(f - e)).toBeLessThan(18);
  }, 90000);
  it('giving spreads when offspring stay near and is lost when they are stirred', () => {
    for (const seed of [1, 2]) { expect(dish(seed, LV.breed | LV.select | LV.share, 0.3, 0.3, 0, true, 3000)[2]).toBeGreaterThan(115); expect(dish(seed, LV.breed | LV.select | LV.share, 0.3, 0.3, 0, true, 3000, true)[2]).toBeLessThan(90); }
  }, 90000);
});
describe('v14.9 own rules', () => {
  it('fire burns along mesh and goes out; with the part off nothing burns', () => {
    const burnt = (rules: number): [number, number] => { const [w, l] = site(rules); rect(w, 30, 100, 90, 102, M.MESH); rect(w, 30, 99, 49, 99, M.HEATER); l.custom = PRESETS[0].rules.map((r) => ({ ...r })); for (let t = 0; t < 2500; t++) step(w); let m = 0, h = 0; for (let i = 0; i < w.n; i++) { if (w.type[i] === M.MESH) m++; if (w.type[i] === M.HEATER) h++; } return [m, h]; };
    const [m, h] = burnt(LV.custom); expect(m).toBeLessThan(90); expect(h).toBeLessThan(20);
    const [m0, h0] = burnt(0); expect(m0).toBeGreaterThan(150); expect(h0).toBe(20); // heat alone melts a little mesh, as it always has
  });
});
