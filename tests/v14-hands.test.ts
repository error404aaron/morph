import { beforeEach, describe, it, expect } from 'vitest';
import type { World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { getExperiment } from '../src/sim/experiments';
import { LIFE_SCENES } from '../src/sim/scenes14';
import { nutrientTotal, waterTotal } from '../src/sim/plants';
import { boundTotal, LV, webNutrients } from '../src/sim/life';
import { nextInt, seedState } from '../src/sim/rng';

const exact = (w: World) => {
  const e = w.ext!, l = e.life!;
  expect(waterTotal(w)).toBe(e.fluid!.added);
  if (e.plants) expect(nutrientTotal(e.plants) + webNutrients(l)).toBe(e.plants.given);
  expect(boundTotal(l)).toBe(l.bound);
};
beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v14: nothing is lost whatever the hand, the weather and the rules do', () => {
  it.each([1, 2, 3, 4, 5, 6, 7, 8])('random tools, switches and rules, seed %i', async (seed) => {
    const w = getExperiment(LIFE_SCENES[seed - 1].id).build(seed), l = w.ext!.life!, r = seedState(seed * 5113);
    for (let t = 0; t < 2000; t++) {
      if (nextInt(r, 12) === 0) {
        const x = nextInt(r, 128), y = nextInt(r, 176), q = nextInt(r, 5), k = nextInt(r, 14);
        if (k < 1) applyInput(w, { k: 'sow', kin: nextInt(r, 7), x, y, t: 0 });
        else if (k < 3) applyInput(w, { k: 'pour', what: (['water', 'oil', 'ice', 'steam', 'snow'] as const)[nextInt(r, 5)], x, y, r: q, t: 0 });
        else if (k < 10) applyInput(w, { k: 'brush', tool: (['draw', 'draw', 'erase', 'cut', 'heat', 'cool', 'push'] as const)[nextInt(r, 7)], mat: 1 + nextInt(r, 6), gene: 0, x, y, r: q, dx: nextInt(r, 3) - 1, dy: nextInt(r, 3) - 1, t: 0 });
        else if (k < 11) applyInput(w, { k: 'life', key: 'rule', value: (nextInt(r, 3) === 0 ? -1 : 1) * (1 << nextInt(r, 9)), t: 0 });
        else if (k < 12) applyInput(w, { k: 'rules', rules: Array.from({ length: nextInt(r, 5) }, () => ({ a: 1 + nextInt(r, 6), b: nextInt(r, 9), when: nextInt(r, 9), odds: nextInt(r, 4), to: nextInt(r, 8), bto: nextInt(r, 8) })), t: 0 });
        else applyInput(w, { k: 'env', key: 'rule', value: (nextInt(r, 2) ? -1 : 1) * (1 << nextInt(r, 8)), t: 0 });
        if (nextInt(r, 60) === 0) applyInput(w, { k: 'param', key: nextInt(r, 2) ? 'gy' : 'gx', value: nextInt(r, 3) - 1, t: 0 });
      }
      step(w);
      if (t % 100 === 0) { exact(w); await new Promise((ok) => setTimeout(ok)); }
    }
    exact(w);
    for (let i = 0; i < w.n; i++) if ((l.frame[i] && w.type[i] !== 1) || (!l.frame[i] && (l.str[i] || l.fed[i])) || !Number.isFinite(l.pot[i]) || !(w.temp[i] >= 0 && w.temp[i] <= 1)) throw new Error(`cell ${i}`);
    expect(l.rules & ~(LV.custom * 2 - 1)).toBe(0);
  }, 90000);
});
