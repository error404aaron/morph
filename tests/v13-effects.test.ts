/** Eight effects of the weather that the v13 review took out without any test failing. Each has its own test here; `review/mutants.py` on branch review/v13 is the list. */
import { describe, expect, it } from 'vitest';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { M } from '../src/sim/materials';
import { DAY, drynessOf, EV, SNOW, stepEnv, type EnvKey } from '../src/sim/env';
import { FULL, PORE, stepFluid } from '../src/sim/fluid';
import { NF, NK, PS, sow } from '../src/sim/plants';
import { cloneWorld, type World } from '../src/sim/world';

const env = (w: World, key: EnvKey, value: number): void => applyInput(w, { k: 'env', key, value, t: 0 });
const run = (w: World, n: number): void => { for (let i = 0; i < n; i++) step(w); };
const blown = (w: World, wind: number): void => { const e = w.ext!.env!; env(w, 'wind', wind); e.wind = e.gust = wind; };
const grown = ((): (() => World) => { let g: World | null = null; return () => { if (!g) { g = getExperiment('longday').build(1); env(g, 'mode', 1); run(g, 1600); while (g.tick & 3) step(g); } return cloneWorld(g); }; })();

describe('v13: each effect of the weather shows', () => {
  it('a storm tears leaves off, calm air does not', () => {
    const torn = [256, 109].map((wind) => { const w = grown(), p = w.ext!.plants!; blown(w, wind); let n = 0; for (let t = 0; t < 200; t++) { const m = p.n, leaf = p.leaf.slice(0, m); step(w); if (p.n === m) for (let i = 0; i < m; i++) if (leaf[i] > 6 && p.leaf[i] === 0 && !(p.form[i] & NF.BARE)) n++; } return n; });
    expect(torn[0]).toBeGreaterThan(torn[1] + 20); // 109 is just short of a storm
  }, 30000);
  it('a storm breaks thin stems', () => {
    // it takes some minutes of storm to bring one down; what is seen here is the harm it does each moment
    const harm = [256, 0].map((wind) => { const w = grown(), p = w.ext!.plants!; blown(w, wind); p.ill.fill(0); for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM && p.leaf[i] > 30) { p.gir[i] = 1; p.leaf[i] = 120; p.wat[i] = Math.max(p.wat[i], 1 << 16); p.sug[i] = Math.max(p.sug[i], 2000); } run(w, 16); let n = 0; for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM && p.ill[i] >= 6) n++; return n; });
    expect(harm[0]).toBeGreaterThan(harm[1] + 20);
  }, 30000);
  it('dry air makes plants thirsty, damp air spares them', () => {
    const given = (set: (w: World) => void): number => { const w = grown(); w.ext!.plants!.air = 0; blown(w, 0); set(w); step(w); return w.ext!.plants!.air; };
    const even = given((w) => env(w, 'rule', -EV.eco)), damp = given((w) => { w.ext!.env!.hum += 4000 * FULL; }), windy = given((w) => blown(w, 256));
    expect(even).toBeGreaterThan(0); expect(damp).toBeLessThan(even * 0.7); expect(windy).toBeGreaterThan(damp * 1.3);
  }, 30000);
  it('the wind carries seeds, the same way it blows', () => {
    const at = [220, 0, -220].map((wind) => { const w = grown(), p = w.ext!.plants!; p.n = 0; p.st.fill(PS.NONE); blown(w, wind); for (let k = 0; k < 6; k++) sow(w, p, k % 4, 40 + k * 8, 40); run(w, 80); let x = 0, n = 0; for (let k = 0; k < p.st.length; k++) if (p.st[k] === PS.SEED) { x += p.sx[k] / 64; n++; } expect(n).toBe(6); return x / n; });
    expect(at[0]).toBeGreaterThan(at[1] + 3); expect(at[2]).toBeLessThan(at[1] - 3);
  }, 30000);
  it('lying snow shades what is under it', () => {
    const light = [0, SNOW].map((s) => { const w = grown(), e = w.ext!.env!; env(w, 'hour', DAY / 2); e.snow.fill(s, 40 * w.w + 1, 41 * w.w - 1); run(w, 4); return w.ext!.plants!.light[46 * w.w + 64]; });
    expect(light[1]).toBeLessThan(light[0] * 0.95);
  });
  it('a clear damp night leaves dew on dry ground', () => {
    const wet = [EV.heat, 0].map((off) => { const w = getExperiment('dunes').build(1), f = w.ext!.fluid!, e = w.ext!.env!; env(w, 'mode', 1); env(w, 'hour', 0); blown(w, 0); if (off) env(w, 'rule', -off); while (drynessOf(e) > 0) e.hum += FULL; e.hum += 6 * FULL; f.liq.fill(0); run(w, 120); let n = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED && f.liq[i] > PORE >> 6) n++; return n; });
    expect(wet[0]).toBe(0); expect(wet[1]).toBeGreaterThan(10);
  });
  it('the wind raises waves on open water', () => {
    const pushed = [220, 0].map((wind) => { const w = getExperiment('valley').build(1), f = w.ext!.fluid!; env(w, 'mode', 1); w.ext!.plants!.n = 0; w.ext!.plants!.st.fill(PS.NONE); w.type.fill(M.EMPTY, w.w * 2, w.w * 150); /* no hills round the pond to keep the wind off */ run(w, 200); while (w.tick & 3) step(w); blown(w, wind); stepFluid(w, f); stepEnv(w, f, w.ext!.env!); let n = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.EMPTY && f.liq[i] >= FULL >> 1 && w.fx[i] > 0) n++; return n; });
    expect(pushed[0]).toBeGreaterThan(5); expect(pushed[1]).toBe(0);
  });
  it('runoff carries loose grains down a slope', () => {
    const w = getExperiment('hillside').build(1); w.ext!.plants!.n = 0; w.ext!.plants!.st.fill(PS.NONE); w.ext!.plants!.roots.fill(0); blown(w, 0); env(w, 'mode', 2); run(w, 300); let n = 0;
    const top = w.ext!.env!.top; let high = 4; for (let x = 4; x < w.w - 4; x++) if (top[x] < top[high]) high = x; // a stream from the top of the hill
    for (let t = 0; t < 400; t++) { if (t % 2 === 0) applyInput(w, { k: 'pour', what: 'water', x: high, y: Math.max(5, top[high] - 4), r: 3, t: 0 }); step(w); if ((w.tick & 3) !== 0) continue; const c = cloneWorld(w); stepFluid(c, c.ext!.fluid!); c.fx.fill(0); c.fy.fill(0); c.ext!.env!.n = 0; /* the splash of drops moves grains too */ stepEnv(c, c.ext!.fluid!, c.ext!.env!); for (let i = 0; i < c.n; i++) if (c.type[i] === M.FEED && Math.abs(c.fx[i]) === 2 && c.fy[i] === -1) n++; }
    expect(n).toBeGreaterThan(0); // rare: soaked ground, nothing growing, fast water; without the rule never
  }, 30000);
});
