import { describe, it, expect } from 'vitest';
import { Engine } from '../src/sim/engine';
import { createWorld } from '../src/sim/world';
import { hashWorld } from '../src/sim/hash';
import { M } from '../src/sim/materials';
import { VisualState, EV_FRAGMENT, EV_ASSEMBLE } from '../src/engine/adapter';
import { STYLES } from '../src/engine/materials';
import { Viewport3D } from '../src/engine/camera3d';
import { Viewport } from '../src/render/types';
import { ENGINE_LEVELS } from '../src/engine/renderer';
import { QualityController, AUTO_START } from '../src/render/quality';

const shapesFor = (id: 'metal' | 'organic' | 'nano') => STYLES[id].mats.map((m) => (m ? m.shape : { depth: 0, cover: 0, grain: 0 }));

describe('v4 visual state adapter', () => {
  it('reads the world without ever changing it, across every experiment', () => {
    for (const id of ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure']) {
      const e = new Engine(id, 1);
      const vs = new VisualState(e.world.w, e.world.h);
      vs.shapes = shapesFor('metal');
      for (let t = 0; t < 120; t++) {
        e.tick();
        const before = hashWorld(e.world);
        vs.update(e.world, 1000 / 60);
        expect(hashWorld(e.world)).toBe(before);
      }
    }
  });

  it('fills the surface field for solid cells and leaves empty space flat', () => {
    const w = createWorld(1, 16, 16);
    w.type[5 * 16 + 5] = M.WALL;
    const vs = new VisualState(16, 16);
    vs.shapes = shapesFor('metal');
    expect(vs.update(w, 16)).toBe(true); // first update snaps
    expect(vs.field[(5 * 16 + 5) * 4]).toBe(255);
    expect(vs.field[(1 * 16 + 1) * 4]).toBe(0);
    expect(vs.attr[(5 * 16 + 5) * 4]).toBe(M.WALL);
  });

  it('turns a cut into fragment events and regrowth into assembly events', () => {
    const w = createWorld(1, 16, 16);
    for (let x = 2; x < 14; x++) w.type[8 * 16 + x] = M.MESH;
    const vs = new VisualState(16, 16);
    vs.shapes = shapesFor('metal');
    vs.update(w, 16);
    w.tick++;
    for (let x = 6; x < 9; x++) w.type[8 * 16 + x] = M.EMPTY;
    vs.update(w, 16);
    const kinds = Array.from(vs.events.kind.slice(0, vs.events.count));
    expect(kinds.filter((k) => k === EV_FRAGMENT).length).toBe(3);
    w.tick++;
    w.type[8 * 16 + 6] = M.MESH;
    vs.update(w, 16);
    expect(Array.from(vs.events.kind.slice(0, vs.events.count))).toContain(EV_ASSEMBLE);
  });

  it('fills gaps inside crystal growth in the field only, never in the world', () => {
    const w = createWorld(1, 12, 12);
    for (let y = 3; y < 9; y++) for (let x = 3; x < 9; x++) if ((x + y) % 2 === 0) w.type[y * 12 + x] = M.CRYSTAL;
    const before = hashWorld(w);
    const vs = new VisualState(12, 12);
    vs.shapes = shapesFor('metal');
    vs.update(w, 16);
    const gap = 5 * 12 + 4; // an empty cell inside the checkerboard
    expect(w.type[gap]).toBe(M.EMPTY);
    expect(vs.field[gap * 4]).toBeGreaterThan(100); // fillet between four solid neighbours
    // a single hole in a solid block is closed almost fully
    const w2 = createWorld(1, 12, 12);
    for (let y = 3; y < 9; y++) for (let x = 3; x < 9; x++) w2.type[y * 12 + x] = M.CRYSTAL;
    w2.type[5 * 12 + 5] = M.EMPTY;
    const vs2 = new VisualState(12, 12);
    vs2.shapes = shapesFor('metal');
    vs2.update(w2, 16);
    expect(vs2.field[(5 * 12 + 5) * 4]).toBeGreaterThan(200);
    expect(w2.type[5 * 12 + 5]).toBe(M.EMPTY);
    expect(hashWorld(w)).toBe(before);
  });

  it('eases presence in and out instead of popping', () => {
    const w = createWorld(1, 8, 8);
    const vs = new VisualState(8, 8);
    vs.shapes = shapesFor('metal');
    vs.update(w, 16);
    w.tick++;
    w.type[3 * 8 + 3] = M.FEED;
    vs.update(w, 16);
    const p1 = vs.presence[3 * 8 + 3];
    expect(p1).toBeGreaterThan(0.05);
    expect(p1).toBeLessThan(0.5);
    vs.update(w, 200);
    expect(vs.presence[3 * 8 + 3]).toBeGreaterThan(0.9);
  });
});

describe('v4 camera', () => {
  it('at zoom 1 frames the grid where the flat v1 layout puts it (slight tilt only)', () => {
    const flat = new Viewport(128, 176);
    const v = new Viewport3D(128, 176);
    flat.layout(390, 844, 3, 60, 200);
    v.layout(390, 844, 3, 60, 200);
    const r = flat.rect;
    const c = v.toGrid(r.x + r.w / 2, r.y + r.h / 2);
    expect(Math.abs(c.x - 64)).toBeLessThan(0.05);
    expect(Math.abs(c.y - 88)).toBeLessThan(1);
    for (const [px, py] of [[r.x + 4, r.y + 4], [r.x + r.w - 4, r.y + r.h - 4]]) {
      const a = flat.toGrid(px, py);
      const b = v.toGrid(px, py);
      expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(10); // perspective, not a different place
    }
  });

  it('round-trips grid points through projection and picking when zoomed and tilted', () => {
    const v = new Viewport3D(128, 176);
    v.layout(390, 844, 3, 60, 200);
    v.camera.zoomAt(4, 64, 100, true);
    v.orbit = { yaw: 0.3, pitch: 0.2 };
    v.update();
    for (const [gx, gy] of [[64, 100], [60, 96], [70, 104]]) {
      const s = v.project(gx, -gy, 1.2);
      const g = v.toGrid(s.x, s.y);
      expect(Math.abs(g.x - gx)).toBeLessThan(0.01);
      expect(Math.abs(g.y - gy)).toBeLessThan(0.01);
    }
  });
});

describe('v4 quality levels', () => {
  it('scale cost up from Low to Ultra', () => {
    expect(ENGINE_LEVELS.map((l) => l.name)).toEqual(['Low', 'Medium', 'High', 'Ultra']);
    expect(ENGINE_LEVELS[0].shadowSteps).toBeLessThan(ENGINE_LEVELS[3].shadowSteps);
    expect(ENGINE_LEVELS[0].bloom).toBe(false);
  });
});

describe('v4 adaptive quality on a very slow GPU', () => {
  it('steps down within seconds when every frame takes over 100 ms, and an isolated hitch does not', () => {
    const q = new QualityController();
    let now = 0;
    // as the app does: the frame interval reaches the controller capped at 250 ms
    const frame = (ms: number) => { now += ms; q.sample(Math.min(ms, 250), now); };
    for (let i = 0; i < 300; i++) frame(16.7);
    frame(400); // one hitch
    for (let i = 0; i < 120; i++) frame(16.7);
    expect(q.level).toBe(AUTO_START);
    const t0 = now;
    while (q.level > 0 && now - t0 < 60000) frame(1500); // a software GPU at 1.5 s per frame
    expect(q.level).toBe(0);
    expect(now - t0).toBeLessThan(25000); // the 10-frame window alone would take 15 s per step, 45 s in all
  });
});
