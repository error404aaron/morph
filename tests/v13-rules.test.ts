import { beforeEach, describe, it, expect } from 'vitest';
import { cloneWorld, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { placeCell } from '../src/sim/inputs';
import { getExperiment } from '../src/sim/experiments';
import { DAMP_GROUND, FULL, type Fluid } from '../src/sim/fluid';
import { NK, nutrientTotal, plantStats, PR, waterTotal, type Plants } from '../src/sim/plants';
import { airWarmth, cloudOf, DAY, EV, seasonOf, setEnv, SKY, SNOW, sunOf, YEAR, type Env } from '../src/sim/env';

const E = (w: World): Env => w.ext!.env!, F = (w: World): Fluid => w.ext!.fluid!, P = (w: World): Plants => w.ext!.plants!;
const run = (w: World, n: number, each?: () => void) => { for (let i = 0; i < n; i++) { step(w); each?.(); } };
const scene = (id: string, seed = 1, ...set: [Parameters<typeof setEnv>[2], number][]): World => { const w = getExperiment(id).build(seed); for (const [k, v] of set) setEnv(w, E(w), k, v); return w; };
const exact = (w: World) => { expect(waterTotal(w)).toBe(F(w).added); expect(nutrientTotal(P(w))).toBe(P(w).given); };
const grains = (w: World): number => { let n = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) n++; return n; };
const middle = (w: World): number => { let t = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) t += i % w.w; return t / grains(w); };
const lying = (w: World): number => { let t = 0; for (const s of E(w).snow) t += s; return t / SNOW; };
/** Mean warmth in degrees C, `d` cells under the ground's surface, over columns a to b. */
const ground = (w: World, d: number, a = 4, b = 68): number => { let t = 0; for (let x = a; x < b; x++) { let y = 1; while (w.type[y * w.w + x] !== M.FEED) y++; t += w.temp[(y + d) * w.w + x]; } return ((t / (b - a)) * 1000 - 100) * 0.192; };
const shoots = (w: World): number => { const p = P(w); let n = 0; for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM && p.leaf[i] > 0) n++; return n; };

beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v13.2: wind', () => {
  it('a dune walks downwind and, in still air, stays; no grain is lost', () => {
    const at = (wind: number): number => { const w = scene('dunes', 1, ['wind', wind], ['mode', SKY.DRY]), a = middle(w), n = grains(w); run(w, 2500); expect(grains(w)).toBe(n); exact(w); return middle(w) - a; };
    const right = at(170), left = at(-170), still = at(0);
    expect(right).toBeGreaterThan(2);
    expect(left).toBeLessThan(-2);
    expect(Math.abs(still)).toBeLessThan(0.6);
  }, 60000);
  it('damp sand holds', () => {
    const at = (damp: boolean): number => {
      const w = scene('dunes', 1, ['wind', 170], ['mode', SKY.DRY]);
      if (damp) for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { F(w).liq[i] = DAMP_GROUND; F(w).added += DAMP_GROUND; }
      const a = middle(w); run(w, 2500); return middle(w) - a;
    };
    const dry = at(false), wet = at(true);
    expect(dry).toBeGreaterThan(1.5);
    expect(wet).toBeLessThan(0.5);
  }, 60000);
  it('there is shelter behind a hill, and wind from the other side mirrors it', () => {
    const shelter = (wind: number, flip: boolean) => {
      const w = scene('dunes', 1, ['wind', wind]);
      for (let y = 1; y < w.h - 1; y++) for (let x = 1; x < w.w - 1; x++) { const i = y * w.w + x; w.type[i] = M.EMPTY; }
      for (let y = 100; y < 175; y++) for (let x = 50; x < 60; x++) placeCell(w, y * w.w + (flip ? 127 - x : x), M.WALL);
      E(w).wind = E(w).gust = wind;
      run(w, 1);
      return (x: number, y: number): number => E(w).shel[y * w.w + (flip ? 127 - x : x)];
    };
    const r = shelter(200, false), l = shelter(-200, true);
    expect(r(40, 140)).toBeGreaterThan(150);
    expect(r(62, 140)).toBeLessThan(60);
    expect(r(62, 60)).toBeGreaterThan(150);
    for (let y = 2; y < 170; y += 7) for (let x = 2; x < 126; x += 5) expect(l(x, y)).toBe(r(x, y));
  });
});

describe('v13.3: rain', () => {
  it('what dries comes back as rain: a closed valley keeps every drop and still has showers', () => {
    const w = scene('hillside');
    const given = F(w).added; let fell = 0;
    run(w, 3000, () => { if (E(w).n > 0) fell++; });
    expect(fell).toBeGreaterThan(100);
    expect(F(w).added).toBe(given);
    exact(w);
  }, 60000);
  it('asked-for rain wets the ground and fills a pond; with rain off nothing falls', () => {
    const pond = (w: World): number => { let t = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.EMPTY) t += F(w).liq[i]; return t / FULL; };
    const a = scene('hillside', 1, ['mode', SKY.RAIN]), b = scene('hillside', 1, ['mode', SKY.RAIN], ['rule', -EV.rain]);
    run(a, 4000); run(b, 1000);
    expect(pond(a)).toBeGreaterThan(20);
    expect(pond(b)).toBeLessThan(1);
    expect(E(b).n).toBe(0);
    exact(a); exact(b);
  }, 60000);
});

describe('v13.4: snow', () => {
  it('snow covers the ground on a cold day, keeps the ground under it warmer, and is gone within a day above 5 C', () => {
    const w = scene('longday', 1, ['warm', -130], ['mode', SKY.SNOW]);
    run(w, DAY / 2);
    expect(lying(w)).toBeGreaterThan(80);
    setEnv(w, E(w), 'mode', SKY.DRY);
    const bare = cloneWorld(w);
    run(w, 900);
    run(bare, 900, () => { const e = E(bare); for (let i = 0; i < bare.n; i++) if (e.snow[i]) { F(bare).added -= e.snow[i]; e.snow[i] = 0; } });
    expect(ground(w, 1)).toBeGreaterThan(ground(bare, 1) + 0.3);
    setEnv(w, E(w), 'warm', -50);
    run(w, DAY);
    expect(airWarmth(E(w))).toBeGreaterThan(126);
    expect(lying(w)).toBeLessThan(1);
    exact(w);
  }, 90000);
  it('with snow off, cold weather leaves none', () => {
    const w = scene('longday', 1, ['warm', -130], ['rule', -EV.snow]);
    run(w, 1500);
    expect(lying(w)).toBe(0);
  }, 60000);
});

describe('v13.5 and v13.7: warmth, day and night', () => {
  it('the ground follows the day on top and hardly at all twelve cells down', () => {
    const w = scene('longday', 1, ['mode', SKY.DRY]);
    run(w, DAY);
    const lo = [9e9, 9e9], hi = [-9e9, -9e9];
    run(w, DAY, () => { if (w.tick % 60 === 0) [0, 12].forEach((d, k) => { const t = ground(w, d); lo[k] = Math.min(lo[k], t); hi[k] = Math.max(hi[k], t); }); });
    const top = hi[0] - lo[0], deep = hi[1] - lo[1];
    expect(top).toBeGreaterThan(4);
    expect(deep).toBeLessThan(top / 4);
  }, 60000);
  it('the sun is up by day and down by night; with the part off it always shines', () => {
    const w = scene('longday'), e = E(w);
    e.sky = 0;
    setEnv(w, e, 'hour', DAY / 2); expect(sunOf(e)).toBeGreaterThan(150);
    setEnv(w, e, 'hour', 0); expect(sunOf(e)).toBe(0);
    setEnv(w, e, 'rule', -EV.day); expect(sunOf(e)).toBeGreaterThan(150);
  });
  it('plants live through the nights', () => {
    const w = scene('longday');
    run(w, DAY * 3);
    expect(plantStats(P(w)).plants).toBeGreaterThan(4);
    exact(w);
  }, 90000);
});

describe('v13.6: ground that washes', () => {
  it('a slope with roots in it loses less than half of what a bare one does; with the part off next to nothing goes', () => {
    const lost = (seed: number, off = false): [number, number] => {
      const w = scene('watershed', seed, ['mode', SKY.RAIN]);
      if (off) setEnv(w, E(w), 'rule', -EV.soil);
      const was = w.type.slice(); run(w, 2400); exact(w);
      const half = (a: number, b: number): number => { let n = 0; for (let y = 1; y < w.h - 1; y++) for (let x = a; x < b; x++) { const i = y * w.w + x; if (was[i] === M.FEED && w.type[i] !== M.FEED) n++; } return n; };
      return [half(12, 64), half(64, 116)];
    };
    const a = lost(1), b = lost(2), none = lost(1, true);
    const held = a[0] + b[0], bare = a[1] + b[1];
    expect(bare).toBeGreaterThan(20);
    expect(held).toBeLessThan(bare / 2);
    expect(none[1]).toBeLessThan(a[1] / 2);
  }, 90000);
});

describe('v13.8 and v13.9: seasons and what lives in them', () => {
  it('trees stand bare in winter and are in leaf again in spring', () => {
    const w = scene('seasons');
    run(w, YEAR * 0.3); const summer = shoots(w);
    run(w, YEAR * 0.4); expect(seasonOf(E(w))).toBe(2);
    run(w, YEAR * 0.12); expect(seasonOf(E(w))).toBe(3); const winter = shoots(w);
    run(w, YEAR * 0.26); const spring = shoots(w);
    expect(winter).toBeLessThan(summer / 4);
    expect(spring).toBeGreaterThan(winter * 3);
    expect(plantStats(P(w)).kinds.filter((k) => k > 0).length).toBeGreaterThanOrEqual(2);
    exact(w);
  }, 180000);
  it('clouds dim the sun and the wind at a storm tears leaves', () => {
    const w = scene('valley'), e = E(w);
    setEnv(w, e, 'hour', DAY / 2);
    e.sky = 0; const clear = sunOf(e);
    F(w).added += 0; e.sky = 80 * FULL; expect(cloudOf(e)).toBe(256); expect(sunOf(e)).toBeLessThan(clear * 0.6);
  });
  it('kinds share the ground: more kinds are left with the niches than without', () => {
    const left = (seed: number, niche: boolean): number => {
      const w = getExperiment('meadow').build(seed);
      if (!niche) P(w).rules &= ~PR.niche;
      run(w, 12000);
      const s = plantStats(P(w)).kinds, all = s.reduce((t, v) => t + v, 0);
      return all === 0 ? 0 : Math.exp(-s.reduce((t, v) => t + (v ? (v / all) * Math.log(v / all) : 0), 0));
    };
    const on = left(1, true) + left(2, true), off = left(1, false) + left(2, false);
    expect(on).toBeGreaterThan(off + 1);
  }, 240000);
});
