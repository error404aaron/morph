// Per-frame CPU of sim tick + visual adapter + matter dynamics, run in the browser's own JS engine (debug probe).
import { Engine } from '../src/sim/engine';
import { VisualState } from '../src/engine/adapter';
import { MatterDynamics } from '../src/engine/physics';
import { EXPERIMENTS } from '../src/sim/experiments';
const out: Record<string, unknown>[] = [];
const pc = (a: number[], q: number) => a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * q))];
for (const ex of EXPERIMENTS) {
  const e = new Engine(ex.id, 1);
  for (let i = 0; i < 300; i++) e.tick();
  const w = e.world as unknown as { w?: number; h?: number };
  const vs = new VisualState(w.w ?? 128, w.h ?? 176);
  const dy = new MatterDynamics(w.w ?? 128, w.h ?? 176);
  const touch = { x: 0, y: 0, on: false };
  for (let i = 0; i < 120; i++) { e.tick(); const j = vs.update(e.world, 16.7); dy.update(e.world, vs, 16.7, j, touch); }
  const tk: number[] = [], ad: number[] = [], dn: number[] = [], tot: number[] = [];
  for (let i = 0; i < 1200; i++) {
    const t0 = performance.now(); e.tick(); const t1 = performance.now();
    const j = vs.update(e.world, 16.7); const t2 = performance.now();
    dy.update(e.world, vs, 16.7, j, touch); const t3 = performance.now();
    tk.push(t1 - t0); ad.push(t2 - t1); dn.push(t3 - t2); tot.push(t3 - t0);
  }
  const big = tot.map((v, i) => [v, i] as [number, number]).filter(([v]) => v > pc(tot, 0.5) * 2).length;
  out.push({ exp: ex.id, tick: [pc(tk, .5), pc(tk, .95), pc(tk, .99)], adapter: [pc(ad, .5), pc(ad, .95), pc(ad, .99)], dynamics: [pc(dn, .5), pc(dn, .95), pc(dn, .99)], total: [pc(tot, .5), pc(tot, .95), pc(tot, .99), Math.max(...tot)], over2xMedian: big });
}
(window as unknown as { __cpu: unknown }).__cpu = out;
document.title = 'done';
