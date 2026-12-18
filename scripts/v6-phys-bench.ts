// CPU cost of the v6 matter dynamics per frame (node, sim playing, touch strokes half the time).
// Usage: npx vite-node scripts/v6-phys-bench.ts
import { Engine } from '../src/sim/engine';
import { VisualState } from '../src/engine/adapter';
import { MatterDynamics } from '../src/engine/physics';
for (const id of ['replicator-soup','selection-pressure','fire-lattice','healing-bridge','crystal-garden','avalanche']) {
  const e = new Engine(id, 1);
  for (let i = 0; i < 300; i++) e.tick();
  const vs = new VisualState(e.world.w, e.world.h);
  const md = new MatterDynamics(e.world.w, e.world.h);
  vs.update(e.world, 16); md.update(e.world, vs, 16, true, { x: 0, y: 0, on: false });
  // warm
  const times: number[] = [], base: number[] = [];
  for (let f = 0; f < 400; f++) {
    const s0 = performance.now(); e.tick(); vs.update(e.world, 16.7); const s1 = performance.now();
    if (f > 100) base.push(s1 - s0);
    const touch = { x: 64 + Math.sin(f / 10) * 20, y: 100, on: f % 100 < 50 };
    const t0 = performance.now(); md.update(e.world, vs, 16.7, false, touch); const t1 = performance.now();
    if (f > 100) times.push(t1 - t0);
  }
  times.sort((a, b) => a - b);
  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  console.log(id.padEnd(20), 'avg', avg.toFixed(3), 'p50', times[times.length>>1].toFixed(3), 'p95', times[Math.floor(times.length*0.95)].toFixed(3), '| sim+adapter avg', (base.reduce((a, b) => a + b, 0) / base.length).toFixed(3));
}
