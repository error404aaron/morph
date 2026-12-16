// Headless simulation benchmark: ms per tick for each experiment (after warm-up).
import { EXPERIMENTS } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { countMaterial, GRID_W, GRID_H } from '../src/sim/world';
import { M } from '../src/sim/materials';

const WARM = 600;
const N = 600;
const rows: string[] = [];
for (const ex of EXPERIMENTS) {
  const w = ex.build(1);
  for (let i = 0; i < WARM; i++) step(w);
  const times: number[] = [];
  for (let i = 0; i < N; i++) {
    const t0 = performance.now();
    step(w);
    times.push(performance.now() - t0);
  }
  times.sort((a, b) => a - b);
  const mean = times.reduce((a, b) => a + b, 0) / N;
  const p95 = times[Math.floor(N * 0.95)];
  const live = w.n - countMaterial(w, M.EMPTY);
  rows.push(`| ${ex.name} | ${mean.toFixed(3)} | ${p95.toFixed(3)} | ${live} |`);
}
console.log(`Node ${process.version}, ${N} ticks after ${WARM} warm-up, grid ${GRID_W}x${GRID_H}`);
console.log('| Experiment | mean ms/tick | p95 ms/tick | non-empty cells |');
console.log('|---|---|---|---|');
console.log(rows.join('\n'));
