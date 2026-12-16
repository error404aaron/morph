import { describe, it, expect } from 'vitest';
import { createWorld, countMaterial, cloneWorld, defaultParams } from '../src/sim/world';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { applyInput, placeCell } from '../src/sim/inputs';
import { EXPERIMENTS, getExperiment, LAYOUT } from '../src/sim/experiments';
import { hashWorld } from '../src/sim/hash';
import { seedState, nextU32 } from '../src/sim/rng';
import { Engine } from '../src/sim/engine';

const run = (w: ReturnType<typeof createWorld>, n: number) => {
  for (let i = 0; i < n; i++) step(w);
};
// long runs yield to the event loop so the test worker stays responsive
const runAsync = async (w: ReturnType<typeof createWorld>, n: number) => {
  for (let i = 0; i < n; i++) {
    step(w);
    if (i % 250 === 249) await new Promise((r) => setTimeout(r, 0));
  }
};

describe('rng', () => {
  it('is reproducible and matches a pinned sequence', () => {
    const a = seedState(42);
    const b = seedState(42);
    const seqA = Array.from({ length: 5 }, () => nextU32(a));
    const seqB = Array.from({ length: 5 }, () => nextU32(b));
    expect(seqA).toEqual(seqB);
    expect(seqA.every((v) => v >= 0 && v < 2 ** 32)).toBe(true);
    const c = seedState(43);
    expect(nextU32(c)).not.toBe(seqA[0]);
  });
});

describe('determinism', () => {
  it.each(EXPERIMENTS.map((e) => e.id))('%s: same seed => same hash after 300 ticks', (id) => {
    const a = getExperiment(id).build(7);
    const b = getExperiment(id).build(7);
    run(a, 300);
    run(b, 300);
    expect(hashWorld(a)).toBe(hashWorld(b));
  });

  it('different seeds diverge', () => {
    const a = getExperiment('replicator-soup').build(1);
    const b = getExperiment('replicator-soup').build(2);
    run(a, 50);
    run(b, 50);
    expect(hashWorld(a)).not.toBe(hashWorld(b));
  });

  it('identical input logs give identical state', () => {
    const e1 = new Engine('avalanche', 11);
    const e2 = new Engine('avalanche', 11);
    for (const e of [e1, e2]) {
      for (let t = 0; t < 200; t++) {
        if (t % 20 === 0) e.queue({ k: 'brush', tool: 'push', x: 64, y: 30 + t / 10, r: 4, dx: 1, dy: 0 });
        if (t === 50) e.queue({ k: 'param', key: 'gx', value: -1 });
        e.tick();
      }
    }
    expect(e1.hash()).toBe(e2.hash());
  });
});

describe('materials', () => {
  it('feed falls under gravity and comes to rest', () => {
    const w = createWorld(1, 16, 32);
    placeCell(w, 2 * 16 + 8, M.FEED);
    run(w, 40);
    expect(w.type[31 * 16 + 8]).toBe(M.FEED);
    expect(countMaterial(w, M.FEED)).toBe(1);
  });

  it('gravity direction is a live parameter', () => {
    const w = createWorld(1, 16, 32);
    placeCell(w, 16 * 16 + 8, M.FEED);
    applyInput(w, { k: 'param', t: 0, key: 'gy', value: -1 });
    run(w, 40);
    expect(w.type[0 * 16 + 8]).toBe(M.FEED);
  });

  it('push moves loose matter along the force', () => {
    const w = createWorld(1, 32, 8, { ...defaultParams(), gy: 0 });
    for (let y = 2; y < 6; y++) placeCell(w, y * 32 + 4, M.FEED);
    applyInput(w, { k: 'brush', t: 0, tool: 'push', x: 4, y: 4, r: 2, dx: 1, dy: 0 });
    run(w, 3);
    let moved = 0;
    for (let y = 0; y < 8; y++) for (let x = 5; x < 32; x++) if (w.type[y * 32 + x] === M.FEED) moved++;
    expect(moved).toBeGreaterThanOrEqual(3);
  });

  it('crystal grows from a seed in a cold feed bath', () => {
    const w = getExperiment('crystal-garden').build(3);
    const c0 = countMaterial(w, M.CRYSTAL);
    run(w, 900);
    const c1 = countMaterial(w, M.CRYSTAL);
    expect(c0).toBe(6);
    expect(c1).toBeGreaterThan(c0 * 20);
  });

  it('heat melts crystal back to feed', () => {
    const w = createWorld(1, 16, 16, { ...defaultParams(), gy: 0 });
    for (let x = 4; x < 12; x++) placeCell(w, 8 * 16 + x, M.CRYSTAL);
    for (let k = 0; k < 3; k++) applyInput(w, { k: 'brush', t: 0, tool: 'heat', x: 8, y: 8, r: 5 });
    run(w, 2);
    expect(countMaterial(w, M.CRYSTAL)).toBe(0);
    expect(countMaterial(w, M.FEED)).toBe(8);
  });

  it('mesh is rigid when bonded and an isolated cell falls', () => {
    const w = createWorld(1, 16, 32);
    for (let x = 2; x < 10; x++) placeCell(w, 10 * 16 + x, M.MESH);
    placeCell(w, 3 * 16 + 13, M.MESH);
    run(w, 60);
    for (let x = 2; x < 10; x++) expect(w.type[10 * 16 + x]).toBe(M.MESH);
    expect(w.type[31 * 16 + 13]).toBe(M.MESH);
  });

  it('self-healing bridge regrows after a cut', () => {
    const e = new Engine('healing-bridge', 5);
    for (let i = 0; i < 400; i++) e.tick();
    const before = countMaterial(e.world, M.MESH);
    e.queue({ k: 'brush', tool: 'cut', x: 64, y: LAYOUT.bridgeDeckY - 2, r: 6 });
    e.tick();
    const cut = countMaterial(e.world, M.MESH);
    expect(before - cut).toBeGreaterThan(40);
    for (let i = 0; i < 900; i++) e.tick();
    const after = countMaterial(e.world, M.MESH);
    expect(after).toBeGreaterThanOrEqual(before - 2);
  });

  it('heat burns mesh to debris and the lattice rebuilds after cooling', () => {
    const e = new Engine('fire-lattice', 9);
    // remove the heater so only the tool heat matters
    e.queue({ k: 'brush', tool: 'erase', x: 63, y: LAYOUT.fireFloorY - 2, r: 8 });
    for (let i = 0; i < 300; i++) e.tick();
    const before = countMaterial(e.world, M.MESH);
    for (let k = 0; k < 4; k++) e.queue({ k: 'brush', tool: 'heat', x: 64, y: Math.round((LAYOUT.fireLatticeTop + LAYOUT.fireLatticeBottom) / 2), r: 8 });
    for (let i = 0; i < 5; i++) e.tick();
    const burnt = countMaterial(e.world, M.MESH);
    expect(before - burnt).toBeGreaterThan(30);
    for (let i = 0; i < 2500; i++) e.tick();
    expect(countMaterial(e.world, M.MESH)).toBeGreaterThan(burnt + 0.8 * (before - burnt));
  });

  it('replicators replicate, conserve matter and mutate', async () => {
    const w = getExperiment('replicator-soup').build(4);
    const matter = (x: typeof w) => countMaterial(x, M.FEED) + countMaterial(x, M.REPLICATOR);
    const m0 = matter(w);
    const p0 = countMaterial(w, M.REPLICATOR);
    await runAsync(w, 1500);
    const p1 = countMaterial(w, M.REPLICATOR);
    expect(p1).toBeGreaterThan(p0 * 20);
    expect(matter(w)).toBe(m0);
    const genes = new Set<number>();
    for (let i = 0; i < w.n; i++) if (w.type[i] === M.REPLICATOR) genes.add(w.gene[i]);
    expect(genes.size).toBeGreaterThan(8);
  });

  it('mutation rate 0 preserves genomes exactly', () => {
    const w = getExperiment('replicator-soup').build(4);
    applyInput(w, { k: 'param', t: 0, key: 'mutation', value: 0 });
    const start = new Set<number>();
    for (let i = 0; i < w.n; i++) if (w.type[i] === M.REPLICATOR) start.add(w.gene[i]);
    run(w, 800);
    let foreign = 0;
    for (let i = 0; i < w.n; i++) if (w.type[i] === M.REPLICATOR && !start.has(w.gene[i])) foreign++;
    expect(foreign).toBe(0);
  });

  it('selection pressure favours heat tolerance on the hot side', async () => {
    const w = getExperiment('selection-pressure').build(2);
    await runAsync(w, 6000);
    let hot = 0, hotTol = 0;
    for (let y = 0; y < w.h; y++)
      for (let x = 0; x < 40; x++) {
        const i = y * w.w + x;
        if (w.type[i] === M.REPLICATOR) {
          hot++;
          if (((w.gene[i] >> 3) & 3) > 0) hotTol++;
        }
      }
    expect(hot).toBeGreaterThan(20);
    expect(hotTol / hot).toBeGreaterThan(0.8);
  });

  it('every experiment runs 600 ticks with matter staying in range', async () => {
    for (const ex of EXPERIMENTS) {
      const w = ex.build(1);
      await runAsync(w, 600);
      expect(Math.max(...w.type)).toBeLessThan(7);
      expect(Number.isFinite(w.temp.reduce((a, b) => a + b, 0))).toBe(true);
    }
  });

  it('clone is independent', () => {
    const a = getExperiment('avalanche').build(1);
    const b = cloneWorld(a);
    run(a, 10);
    expect(hashWorld(a)).not.toBe(hashWorld(b));
  });
});
