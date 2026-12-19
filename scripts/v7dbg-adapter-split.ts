// Where the visual adapter's per-frame CPU goes (Node/V8; relative only).
import { Engine } from '../src/sim/engine';
import { VisualState } from '../src/engine/adapter';
import { EXPERIMENTS } from '../src/sim/experiments';
for (const ex of EXPERIMENTS) {
  const e = new Engine(ex.id, 1);
  for (let i = 0; i < 300; i++) e.tick();
  const vs = new VisualState(e.world.w ?? 128, e.world.h ?? 176) as unknown as Record<string, (...a: unknown[]) => unknown> & VisualState;
  const acc: Record<string, number> = { closeGaps: 0, deform: 0 };
  for (const k of ['closeGaps', 'deform']) {
    const f = (vs as Record<string, (...a: unknown[]) => unknown>)[k].bind(vs);
    (vs as Record<string, unknown>)[k] = (...a: unknown[]) => { const t = performance.now(); const r = f(...a); acc[k] += performance.now() - t; return r; };
  }
  for (let i = 0; i < 120; i++) { e.tick(); vs.update(e.world, 16.7); }
  acc.closeGaps = 0; acc.deform = 0;
  let tot = 0; const N = 600;
  for (let i = 0; i < N; i++) { e.tick(); const t = performance.now(); vs.update(e.world, 16.7); tot += performance.now() - t; }
  console.log(`${ex.id.padEnd(20)} adapter ${(tot / N).toFixed(2)} ms = cell loop ${((tot - acc.closeGaps - acc.deform) / N).toFixed(2)} + closeGaps ${(acc.closeGaps / N).toFixed(2)} + deform ${(acc.deform / N).toFixed(2)}`);
}
