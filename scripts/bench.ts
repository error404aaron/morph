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

// v3 renderer CPU work per frame (GPU work is measured in the browser): matter tracking + bond masks for
// every occupied cell, at 1 tick per frame (60 FPS at 1x) and 4 ticks per frame (4x speed).
import { MatterTracker, bondMask } from '../src/render/v3/tracker';
const rows3: string[] = [];
for (const ex of EXPERIMENTS) {
  for (const tpf of [1, 4]) {
    const w = ex.build(1);
    for (let i = 0; i < WARM; i++) step(w);
    const t = new MatterTracker(w.w, w.h);
    t.update(w, 1 / 60, true);
    const times: number[] = [];
    let sink = 0;
    for (let f = 0; f < 300; f++) {
      for (let k = 0; k < tpf; k++) step(w);
      const t0 = performance.now();
      t.update(w, 1 / 60, false);
      for (let i = 0; i < w.n; i++) if (w.type[i] !== M.EMPTY) sink += bondMask(w, i % w.w, (i / w.w) | 0);
      times.push(performance.now() - t0);
    }
    times.sort((a, b) => a - b);
    const mean = times.reduce((a, b) => a + b, 0) / times.length;
    rows3.push(`| ${ex.name} | ${tpf} | ${mean.toFixed(3)} | ${times[Math.floor(times.length * 0.95)].toFixed(3)} |${sink < 0 ? '' : ''}`);
  }
}
console.log('\nv3 renderer CPU per frame (tracker + bonds), 300 frames');
console.log('| Experiment | ticks/frame | mean ms | p95 ms |');
console.log('|---|---|---|---|');
console.log(rows3.join('\n'));
