// What each part of the weather costs, in Node: node cost <scene> <ticks grown> [n]. Each switch off in turn on copies of one grown world, best of 5.
import { getExperiment } from '../src/sim/experiments';
import { cloneWorld } from '../src/sim/world';
import { step } from '../src/sim/step';
import { EV, setEnv, type EnvKey } from '../src/sim/env';
const [id, at, n = '400'] = process.argv.slice(2);
const w = getExperiment(id).build(1);
while (w.tick < Number(at)) step(w);
const N = Number(n), keys = ['all', ...Object.keys(EV), 'no weather'] as const, best: Record<string, number> = {};
for (let r = 0; r < 5; r++) for (const k of keys) {
  const c = cloneWorld(w);
  if (k === 'no weather') delete c.ext!.env; else if (k !== 'all') setEnv(c, c.ext!.env!, 'rule' as EnvKey, -EV[k as keyof typeof EV]);
  const t = performance.now();
  for (let i = 0; i < N; i++) step(c);
  best[k] = Math.min(best[k] ?? 1e9, (performance.now() - t) / N);
}
console.log(`${id}@${at}: whole ${best.all.toFixed(3)} ms a tick, without the layer ${best['no weather'].toFixed(3)}; ${Object.keys(EV).map((k) => `${k} ${(best.all - best[k]).toFixed(3)}`).join(', ')}`);
