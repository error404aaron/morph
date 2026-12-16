import { describe, it, expect } from 'vitest';
import { Engine } from '../src/sim/engine';
import { createWorld } from '../src/sim/world';
import { hashWorld } from '../src/sim/hash';
import { M } from '../src/sim/materials';
import { MatterTracker, bondMask, EV_BIRTH, EV_DEATH, EV_STRIDE } from '../src/render/v3/tracker';
import { V3_LEVELS } from '../src/render/v3/livingRenderer';
import { LEVELS } from '../src/render/quality';

function events(t: MatterTracker) {
  const out: { kind: number; x: number; y: number; mat: number; other: number }[] = [];
  for (let e = 0; e < t.eventCount; e++) {
    const o = e * EV_STRIDE;
    out.push({ kind: t.events[o], x: t.events[o + 1], y: t.events[o + 2], mat: t.events[o + 3], other: t.events[o + 4] });
  }
  return out;
}

describe('v3 matter tracker', () => {
  it('a moved cell keeps its identity and eases in from where it was', () => {
    const w = createWorld(1, 16, 16);
    const a = 5 * 16 + 5;
    w.type[a] = M.FEED;
    const t = new MatterTracker(16, 16);
    t.update(w, 1 / 60, true);
    const seed = t.seed[a];
    w.type[a] = M.EMPTY;
    const b = 6 * 16 + 5; // fell one cell
    w.type[b] = M.FEED;
    t.update(w, 0, false);
    expect(t.moves).toBe(1);
    expect(t.eventCount).toBe(0);
    expect(t.seed[b]).toBe(seed);
    expect(t.oy[b]).toBeCloseTo(-1, 5); // drawn where it came from
    for (let i = 0; i < 30; i++) t.update(w, 1 / 60, false);
    expect(Math.abs(t.oy[b])).toBeLessThan(0.01); // and has arrived half a second later
  });

  it('appearing and vanishing matter become birth and death events', () => {
    const w = createWorld(1, 16, 16);
    const t = new MatterTracker(16, 16);
    t.update(w, 1 / 60, true);
    w.type[3 * 16 + 3] = M.CRYSTAL;
    t.update(w, 1 / 60);
    expect(events(t)).toEqual([{ kind: EV_BIRTH, x: 3, y: 3, mat: M.CRYSTAL, other: M.EMPTY }]);
    expect(t.grow[3 * 16 + 3]).toBeLessThan(0.2); // grows in
    w.type[3 * 16 + 3] = M.EMPTY;
    t.update(w, 1 / 60);
    expect(events(t)[0]).toMatchObject({ kind: EV_DEATH, x: 3, y: 3, mat: M.CRYSTAL });
  });

  it('transformation in place is a birth carrying the old material', () => {
    const w = createWorld(1, 16, 16);
    w.type[40] = M.FEED;
    const t = new MatterTracker(16, 16);
    t.update(w, 1 / 60, true);
    w.type[40] = M.CRYSTAL;
    t.update(w, 1 / 60);
    expect(events(t)).toEqual([{ kind: EV_BIRTH, x: 40 % 16, y: 2, mat: M.CRYSTAL, other: M.FEED }]);
  });

  it('bond masks mirror the simulation rules', () => {
    const w = createWorld(1, 8, 8);
    w.type.fill(M.EMPTY);
    w.type[3 * 8 + 3] = M.MESH;
    w.type[3 * 8 + 4] = M.MESH; // east
    w.type[4 * 8 + 4] = M.MESH; // south-east: meshes bond orthogonally only
    w.type[2 * 8 + 3] = M.WALL; // north wall anchors mesh
    const m = bondMask(w, 3, 3);
    expect(m & 1).toBe(1); // east
    expect(m & 2).toBe(0); // diagonal: no bond
    expect(m & 64).toBe(64); // north (dy -1) wall
  });

  it('tracking a long run never changes the simulation', () => {
    const a = new Engine('selection-pressure', 5);
    const b = new Engine('selection-pressure', 5);
    const t = new MatterTracker(a.world.w, a.world.h);
    t.update(a.world, 1 / 60, true);
    for (let i = 0; i < 400; i++) {
      a.tick();
      b.tick();
      t.update(a.world, 1 / 60);
      for (let k = 0; k < a.world.n; k++) bondMask(a.world, k % a.world.w, (k / a.world.w) | 0);
    }
    expect(hashWorld(a.world)).toBe(hashWorld(b.world));
    expect(t.moves + t.births + t.deaths).toBeGreaterThanOrEqual(0);
  });

  it('v3 quality ladder lines up with the shared controller', () => {
    expect(V3_LEVELS.map((l) => l.name)).toEqual(LEVELS.map((l) => l.name));
    for (let i = 1; i < V3_LEVELS.length; i++) expect(V3_LEVELS[i].particles).toBeGreaterThan(V3_LEVELS[i - 1].particles);
  });
});
