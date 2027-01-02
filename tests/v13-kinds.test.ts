import { it, expect } from 'vitest';
import { step } from '../src/sim/step';
import { getExperiment } from '../src/sim/experiments';
import { plantStats, PR } from '../src/sim/plants';

it.each([1, 2])('v13.9: kinds share the ground: more kinds are left with the niches than without, seed %i', async (seed) => {
  const left = async (niche: boolean): Promise<number> => {
    const w = getExperiment('meadow').build(seed), p = w.ext!.plants!;
    if (!niche) p.rules &= ~PR.niche;
    for (let i = 0; i < 12000; i++) { step(w); if (i % 2000 === 0) await new Promise((r) => setTimeout(r)); }
    const s = plantStats(p).kinds, all = s.reduce((t, v) => t + v, 0);
    return all === 0 ? 0 : Math.exp(-s.reduce((t, v) => t + (v ? (v / all) * Math.log(v / all) : 0), 0));
  };
  expect(await left(true)).toBeGreaterThan((await left(false)) + 0.5);
}, 240000);
