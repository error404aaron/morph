import { describe, it, expect } from 'vitest';
import { Engine } from '../src/sim/engine';
import { hashWorld } from '../src/sim/hash';
import { M } from '../src/sim/materials';
import { VisualState } from '../src/engine/adapter';
import { MatterDynamics } from '../src/engine/physics';
import { STYLES } from '../src/engine/materials';

const noTouch = { x: 0, y: 0, on: false };
function decodeU(b: number): number { return (b - 128) / 98; }

describe('v6 matter dynamics', () => {
  it('never changes the simulation (hashes match with and without dynamics)', () => {
    for (const id of ['replicator-soup', 'healing-bridge', 'fire-lattice']) {
      const a = new Engine(id, 1), b = new Engine(id, 1);
      const vs = new VisualState(a.world.w, a.world.h);
      const md = new MatterDynamics(a.world.w, a.world.h);
      for (let t = 0; t < 240; t++) {
        a.tick(); vs.update(a.world, 16.7);
        md.update(a.world, vs, 16.7, t === 0, { x: 64, y: 100, on: t % 40 < 20 });
        b.tick();
      }
      expect(hashWorld(a.world)).toBe(hashWorld(b.world));
    }
  });

  it('packs rest state as neutral texels and stays bounded under touch', () => {
    const e = new Engine('healing-bridge', 1);
    const vs = new VisualState(e.world.w, e.world.h);
    const md = new MatterDynamics(e.world.w, e.world.h);
    vs.update(e.world, 16); md.update(e.world, vs, 16, true, noTouch);
    let maxU = 0;
    for (let f = 0; f < 120; f++) {
      vs.update(e.world, 16.7);
      md.update(e.world, vs, 16.7, false, { x: 40 + f * 0.4, y: 105, on: true });
      for (let i = 0; i < md.n; i++) maxU = Math.max(maxU, Math.abs(decodeU(md.phys[i * 4])), Math.abs(decodeU(md.phys[i * 4 + 1])));
    }
    expect(maxU).toBeGreaterThan(0.05); // touch visibly deforms matter
    expect(maxU).toBeLessThanOrEqual(1.31);
    // after release the field settles back to rest
    for (let f = 0; f < 600; f++) { vs.update(e.world, 16.7); md.update(e.world, vs, 16.7, false, noTouch); }
    let moving = 0;
    for (let i = 0; i < md.n; i++) if (Math.abs(decodeU(md.phys[i * 4])) > 0.05) moving++;
    expect(moving).toBe(0);
  });

  it('cuts through crystal leave cracks that heal back to zero', () => {
    const e = new Engine('crystal-garden', 1);
    for (let t = 0; t < 400; t++) e.tick();
    const vs = new VisualState(e.world.w, e.world.h);
    const md = new MatterDynamics(e.world.w, e.world.h);
    vs.update(e.world, 16); md.update(e.world, vs, 16, true, noTouch);
    // find a crystal cell and cut there
    let cx = -1, cy = -1;
    for (let i = 0; i < e.world.type.length; i++) if (e.world.type[i] === M.CRYSTAL) { cx = i % e.world.w; cy = (i / e.world.w) | 0; break; }
    expect(cx).toBeGreaterThan(0);
    e.queue({ k: 'brush', tool: 'cut', x: cx, y: cy, r: 3 });
    let peak = 0;
    for (let f = 0; f < 30; f++) {
      e.tick(); vs.update(e.world, 16.7); md.update(e.world, vs, 16.7, false, noTouch);
      let dmg = 0; for (let i = 0; i < md.n; i++) if (md.phys[i * 4 + 3] > 100) dmg++;
      peak = Math.max(peak, dmg);
    }
    expect(peak).toBeGreaterThan(0);
    for (let f = 0; f < 900; f++) { vs.update(e.world, 16.7); md.update(e.world, vs, 16.7, false, noTouch); }
    let left = 0; for (let i = 0; i < md.n; i++) if (md.phys[i * 4 + 3] > 0) left++;
    expect(left).toBe(0);
  });

  it('heat drives a thermal front and melt in the fire lattice', () => {
    const e = new Engine('fire-lattice', 1);
    const vs = new VisualState(e.world.w, e.world.h);
    const md = new MatterDynamics(e.world.w, e.world.h);
    let front = 0, melt = 0;
    for (let t = 0; t < 600; t++) {
      if (t === 100) e.queue({ k: 'brush', tool: 'heat', x: 64, y: 90, r: 8 });
      e.tick(); vs.update(e.world, 16.7); md.update(e.world, vs, 16.7, t === 0, noTouch);
      for (let i = 0; i < md.n; i++) { front = Math.max(front, md.flow[i * 4 + 1]); melt = Math.max(melt, md.flow[i * 4 + 3]); }
    }
    expect(front).toBeGreaterThan(10);
    expect(melt).toBeGreaterThan(10);
  });

  it('only the materials style turns dynamics on', () => {
    expect(STYLES.materials.phys).toBe(1);
    for (const k of Object.keys(STYLES)) if (k !== 'materials') expect(STYLES[k as keyof typeof STYLES].phys ?? 0).toBe(0);
  });
});
