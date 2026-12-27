// Long run: a water scene for many ticks with random input every 40 ticks; the units must always equal what was added.
// Usage (bundle with esbuild first): node v11-long.mjs <scene> <ticks>
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { applyInput, type Tool } from '../src/sim/inputs';
import { hashWorld } from '../src/sim/hash';
import { fluidTotal, FULL, type Pour } from '../src/sim/fluid';
const [, , id, n] = process.argv, N = Number(n);
const w = getExperiment(id).build(1), f = w.ext!.fluid!;
let z = 12345; const rnd = (k: number) => { z = (Math.imul(z, 1103515245) + 12345) >>> 0; return (z >>> 12) % k; };
const TOOLS: Tool[] = ['draw', 'erase', 'cut', 'heat', 'cool', 'push'], POURS: Pour[] = ['water', 'water', 'oil', 'ice', 'steam'];
let worst = 0, low = 0, bad = 0; const t0 = performance.now();
for (let t = 0; t < N; t++) {
  if (t % 40 === 0) {
    const x = rnd(w.w), y = rnd(w.h), r = rnd(4);
    if (rnd(3) === 0) applyInput(w, { k: 'pour', t, what: POURS[rnd(5)], x, y, r });
    else applyInput(w, { k: 'brush', t, tool: TOOLS[rnd(6)], mat: 1 + rnd(6), gene: rnd(256), x, y, r, dx: rnd(3) - 1, dy: rnd(3) - 1 });
    if (rnd(60) === 0) applyInput(w, { k: 'param', t, key: rnd(2) ? 'gx' : 'gy', value: rnd(3) - 1 });
  }
  step(w);
  if (t % 100 === 99) { if (fluidTotal(f) !== f.added) bad++; }
  if (t % 5000 === 4999) for (let i = 0; i < w.n; i++) { const m = f.liq[i] + f.ice[i]; if (m > worst) worst = m; if (Math.min(f.liq[i], f.ice[i], f.vap[i], f.sed[i]) < 0) low++; if (!Number.isFinite(w.temp[i])) bad++; }
}
console.log(id, N, 'ticks; checks failed', bad, '; negative cells', low, '; fullest cell', (worst / FULL).toFixed(2), '; total', (fluidTotal(f) / FULL).toFixed(1), 'cells; hash', hashWorld(w), ((performance.now() - t0) / 1000).toFixed(0), 's');
