import { beforeEach, describe, it, expect } from 'vitest';
import type { World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { getExperiment } from '../src/sim/experiments';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { nutrientTotal, waterTotal } from '../src/sim/plants';
import { nextInt, seedState } from '../src/sim/rng';

const exact = (w: World) => { expect(waterTotal(w)).toBe(w.ext!.fluid!.added); expect(nutrientTotal(w.ext!.plants!)).toBe(w.ext!.plants!.given); };
beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v13: nothing is lost whatever the weather and the hand do', () => {
  it.each([1, 2, 3, 4, 5, 6, 7])('random tools, weather and switches, seed %i', (seed) => {
    const w = getExperiment(WEATHER_SCENES[seed - 1].id).build(seed), r = seedState(seed * 4241);
    for (let t = 0; t < 2000; t++) {
      if (nextInt(r, 12) === 0) {
        const x = nextInt(r, 128), y = nextInt(r, 176), q = nextInt(r, 4), k = nextInt(r, 12);
        if (k < 2) applyInput(w, { k: 'sow', kin: nextInt(r, 7), x, y, t: 0 });
        else if (k < 5) applyInput(w, { k: 'pour', what: (['water', 'oil', 'ice', 'steam', 'snow'] as const)[nextInt(r, 5)], x, y, r: q, t: 0 });
        else if (k < 9) applyInput(w, { k: 'brush', tool: (['draw', 'erase', 'cut', 'heat', 'cool', 'push'] as const)[nextInt(r, 6)], mat: 1 + nextInt(r, 6), gene: 0, x, y, r: q, dx: nextInt(r, 3) - 1, dy: nextInt(r, 3) - 1, t: 0 });
        else {
          const key = (['rule', 'mode', 'wind', 'warm', 'hour', 'season'] as const)[nextInt(r, 6)];
          const value = { rule: (nextInt(r, 3) === 0 ? -1 : 1) * (1 << nextInt(r, 8)), mode: nextInt(r, 4), wind: nextInt(r, 4) === 0 ? 999 : nextInt(r, 600) - 300, warm: nextInt(r, 400) - 200, hour: nextInt(r, 3600), season: nextInt(r, 4) }[key];
          applyInput(w, { k: 'env', key, value, t: 0 });
        }
        if (nextInt(r, 60) === 0) applyInput(w, { k: 'param', key: nextInt(r, 2) ? 'gy' : 'gx', value: nextInt(r, 3) - 1, t: 0 });
      }
      step(w);
      if (t % 200 === 0) exact(w);
    }
    exact(w);
    const e = w.ext!.env!;
    expect(Math.min(e.hum, e.sky, ...e.snow.subarray(0, 4096))).toBeGreaterThanOrEqual(0);
    for (let i = 0; i < w.n; i++) if (e.snow[i] < 0 || !(w.temp[i] >= 0 && w.temp[i] <= 1)) throw new Error(`cell ${i}: snow ${e.snow[i]}, temp ${w.temp[i]}`);
  }, 90000);
});
