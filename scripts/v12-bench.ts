// Cost of each layer on grown plants, in Node: node bench <scene> <ticks grown>. Each layer is timed alone on a copy, three times.
import { getExperiment } from '../src/sim/experiments';
import { cloneWorld } from '../src/sim/world';
import { step } from '../src/sim/step';
import { stepFluid } from '../src/sim/fluid';
import { plantStats, stepPlants } from '../src/sim/plants';
const [id, at, n = '400'] = process.argv.slice(2);
const w = getExperiment(id).build(1);
while (w.tick < Number(at)) step(w);
const N = Number(n), best = { all: 1e9, water: 1e9, plants: 1e9 };
for (let k = 0; k < 3; k++) for (const what of ['all', 'water', 'plants'] as const) {
  const c = cloneWorld(w), t = performance.now();
  for (let i = 0; i < N; i++) { if (what === 'all') step(c); else { if (what === 'water') stepFluid(c, c.ext!.fluid!); else stepPlants(c, c.ext!.plants!); c.tick++; } }
  best[what] = Math.min(best[what], (performance.now() - t) / N);
}
const s = plantStats(w.ext!.plants!);
console.log(`${id}@${at} nodes ${s.nodes} plants ${s.plants}: ms a tick: all ${best.all.toFixed(3)}, water ${best.water.toFixed(3)}, plants ${best.plants.toFixed(3)}`);
