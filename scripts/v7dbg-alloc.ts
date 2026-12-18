// Allocation and per-frame CPU cost of the per-frame JS outside WebGL: sim tick, visual adapter, matter dynamics.
// Node/V8, not JavaScriptCore: relative figures only.
import { Engine } from '../src/sim/engine';
import { VisualState } from '../src/engine/adapter';
import { MatterDynamics } from '../src/engine/physics';
import { EXPERIMENTS } from '../src/sim/experiments';
import v8 from 'node:v8';
const alloc = () => (v8.getHeapStatistics() as unknown as { total_allocated_bytes?: number }).total_allocated_bytes;
const rows: string[] = [];
for (const ex of EXPERIMENTS) {
  const e = new Engine(ex.id, 1);
  for (let i = 0; i < 300; i++) e.tick();
  const w = e.world;
  const vs = new VisualState(w.w ?? 128, w.h ?? 176);
  const dy = new MatterDynamics(w.w ?? 128, w.h ?? 176);
  const touch = { x: 0, y: 0, on: false };
  for (let i = 0; i < 120; i++) { e.tick(); const j = vs.update(w, 16.7); dy.update(w, vs, 16.7, j, touch); }
  const N = 600;
  const tk: number[] = [], ad: number[] = [], dn: number[] = [];
  let hu0 = process.memoryUsage().heapUsed; const a0 = alloc();
  for (let i = 0; i < N; i++) {
    const t0 = performance.now(); e.tick(); const t1 = performance.now();
    const j = vs.update(w, 16.7); const t2 = performance.now();
    dy.update(w, vs, 16.7, j, touch); const t3 = performance.now();
    tk.push(t1 - t0); ad.push(t2 - t1); dn.push(t3 - t2);
  }
  const a1 = alloc();
  const pc = (a: number[], q: number) => a.slice().sort((x, y) => x - y)[Math.floor(a.length * q)].toFixed(2);
  rows.push(`${ex.id.padEnd(20)} tick p50 ${pc(tk, .5)} p99 ${pc(tk, .99)} · adapter p50 ${pc(ad, .5)} p99 ${pc(ad, .99)} · dynamics p50 ${pc(dn, .5)} p99 ${pc(dn, .99)} ms · alloc ${a0 !== undefined && a1 !== undefined ? ((a1 - a0) / N / 1024).toFixed(1) + ' KB/frame' : 'n/a'} (heapUsed delta ${((process.memoryUsage().heapUsed - hu0) / N / 1024).toFixed(1)} KB/frame)`);
}
console.log(rows.join('\n'));
