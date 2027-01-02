// The middle time of a tick, in turns of thirty ticks: <ticks grown> <ticks timed> <scene>…
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
const [at, n, ...ids] = process.argv.slice(2);
for (const id of ids) { const w = getExperiment(id).build(1); while (w.tick < +at) step(w); const a: number[] = []; for (let i = 0; i < +n; i += 30) { const t = performance.now(); for (let k = 0; k < 30; k++) step(w); a.push((performance.now() - t) / 30); } a.sort((x, y) => x - y); console.log(id.padEnd(16), 'middle', a[a.length >> 1].toFixed(3), 'best', a[a.length >> 3].toFixed(3)); }
