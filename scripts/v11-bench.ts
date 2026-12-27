// Headless cost of the liquid layer: ms per tick for the water scenes, whole tick and the layer's share.
import { WET_SCENES, EXPERIMENTS } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { cloneWorld } from '../src/sim/world';
import { applyInput } from '../src/sim/inputs';
const only = process.argv[2];
const med = (a: number[]) => a.sort((x, y) => x - y)[a.length >> 1];
for (const ex of [...WET_SCENES, EXPERIMENTS[1]]) {
  if (only && ex.id !== only) continue;
  const w = ex.build(1);
  for (let i = 0; i < 100; i++) step(w);
  if (ex.id === 'dam') for (let y = 54; y < 104; y += 4) applyInput(w, { k: 'brush', t: 100, tool: 'cut', x: 52, y, r: 8 });
  for (let i = 0; i < 60; i++) step(w);
  const dry = cloneWorld(w); delete dry.ext;
  const a: number[] = [], b: number[] = [];
  
  for (let k = 0; k < 30; k++) {
    let t0 = performance.now(); for (let i = 0; i < 8; i++) step(w); a.push((performance.now() - t0) / 8);
    t0 = performance.now(); for (let i = 0; i < 8; i++) step(dry); b.push((performance.now() - t0) / 8);
  }
  
  const f = w.ext?.fluid; let wet = 0; if (f) for (let i = 0; i < w.n; i++) if (f.liq[i]) wet++;
  const A = med(a), B = med(b);
  console.log(ex.id.padEnd(16), 'tick', A.toFixed(2), 'without layer', B.toFixed(2), 'layer', (A - B).toFixed(2), 'ms; wet cells', Math.round((wet / w.n) * 100) + '%');
}
