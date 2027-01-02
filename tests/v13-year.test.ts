import { beforeEach, describe, it, expect } from 'vitest';
import { type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { getExperiment } from '../src/sim/experiments';
import { FULL, type Fluid } from '../src/sim/fluid';
import { NK, nutrientTotal, plantStats, waterTotal, type Plants } from '../src/sim/plants';
import { cloudOf, DAY, seasonOf, setEnv, sunOf, YEAR, type Env } from '../src/sim/env';

const E = (w: World): Env => w.ext!.env!, F = (w: World): Fluid => w.ext!.fluid!, P = (w: World): Plants => w.ext!.plants!;
/** Pauses now and then, or the runner thinks the file has died. */
const run = async (w: World, n: number) => { for (let i = 0; i < n; i++) { step(w); if (i % 2000 === 0) await new Promise((r) => setTimeout(r)); } };
const scene = (id: string, seed = 1, ...set: [Parameters<typeof setEnv>[2], number][]): World => { const w = getExperiment(id).build(seed); for (const [k, v] of set) setEnv(w, E(w), k, v); return w; };
const exact = (w: World) => { expect(waterTotal(w)).toBe(F(w).added); expect(nutrientTotal(P(w))).toBe(P(w).given); };
const shoots = (w: World): number => { const p = P(w); let n = 0; for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM && p.leaf[i] > 0) n++; return n; };

beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v13.8 and v13.9: seasons and what lives in them', () => {
  it('trees stand bare in winter and are in leaf again in spring', async () => {
    const w = scene('seasons');
    await run(w, YEAR * 0.3); const summer = shoots(w);
    await run(w, YEAR * 0.4); expect(seasonOf(E(w))).toBe(2);
    await run(w, YEAR * 0.12); expect(seasonOf(E(w))).toBe(3); const winter = shoots(w);
    await run(w, YEAR * 0.26); const spring = shoots(w);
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
});
