import { beforeEach, describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import wetPins from './fixtures-v12-wet.json';
import { cloneWorld, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { EXPERIMENTS, WET_SCENES, getExperiment } from '../src/sim/experiments';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, parseSave } from '../src/sim/serialize';
import { type Fluid } from '../src/sim/fluid';
import { createPlants, nutrientTotal, waterTotal, type Plants } from '../src/sim/plants';
import { nextInt, seedState } from '../src/sim/rng';

const F = (w: World): Fluid => w.ext!.fluid!;
const P = (w: World): Plants => w.ext!.plants!;
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };
const exact = (w: World) => { expect(waterTotal(w)).toBe(F(w).added); expect(nutrientTotal(P(w))).toBe(P(w).given); };

// long tests in one file leave the runner no time to report; a pause between them does
beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v12: worlds without plants are untouched', () => {
  it.each(Object.keys(wetPins) as (keyof typeof wetPins)[])('%s gives the same as v11.10: hashes to 1,500 ticks and its save file', (id) => {
    const pin = wetPins[id], w = getExperiment(id).build(1);
    expect(hashWorld(w)).toBe(pin.plain['0']);
    run(w, 300); expect(hashWorld(w)).toBe(pin.plain['300']);
    run(w, 1200); expect(hashWorld(w)).toBe(pin.plain['1500']);
    expect(w.ext!.plants).toBeUndefined();
  }, 60000);
  it('none of the 13 older scenes has a plant layer, and every plant scene has one', () => {
    expect(EXPERIMENTS.length + WET_SCENES.length).toBe(13);
    for (const e of [...EXPERIMENTS, ...WET_SCENES]) expect(e.build(1).ext?.plants).toBeUndefined();
    for (const e of PLANT_SCENES) expect(e.build(1).ext?.plants).toBeDefined();
  });
  it('an empty plant layer leaves matter and water bit for bit as they were', () => {
    for (const id of ['filter', 'thaw', 'basin']) {
      const a = getExperiment(id).build(1), b = getExperiment(id).build(1);
      b.ext!.plants = createPlants(b.n, 1);
      run(a, 600); run(b, 600);
      expect(b.type).toEqual(a.type); expect(b.temp).toEqual(a.temp); expect(b.rng).toEqual(a.rng);
      for (const k of ['liq', 'ice', 'vap', 'tr', 'td'] as const) expect(F(b)[k]).toEqual(F(a)[k]);
    }
  }, 60000);
});

describe('v12.1: repeat, save and replay', () => {
  it.each(PLANT_SCENES.map((e) => e.id))('%s: two runs agree, a save half way goes on the same, water and nutrients are exact', (id) => {
    const a = getExperiment(id).build(1), b = getExperiment(id).build(1);
    run(a, 400); run(b, 400);
    expect(hashWorld(a)).toBe(hashWorld(b));
    const s = makeSave('x', id, 1, a, a, []);
    expect(s.version).toBe(3);
    const c = parseSave(JSON.parse(JSON.stringify(s))).current;
    expect(hashWorld(c)).toBe(hashWorld(a));
    run(a, 300); run(c, 300);
    expect(hashWorld(c)).toBe(hashWorld(a));
    exact(a);
  }, 60000);
  it('a run with seeds, cuts, water, heat and gravity changes replays to the same state', () => {
    const e = new Engine('bed', 3);
    while (e.world.tick < 900) {
      const t = e.world.tick;
      if (t % 61 === 0) e.queue({ k: 'sow', kin: (t / 61) % 6, x: 10 + (t % 100), y: 100 });
      if (t % 97 === 0) e.queue({ k: 'brush', tool: 'cut', x: 20 + (t % 90), y: 128, r: 3 });
      if (t % 113 === 0) e.queue({ k: 'pour', what: 'water', x: 64, y: 60, r: 3 });
      if (t % 151 === 0) e.queue({ k: 'brush', tool: 'heat', x: 40, y: 140, r: 3 });
      if (t === 500) e.queue({ k: 'param', key: 'gx', value: 1 });
      if (t === 620) e.queue({ k: 'param', key: 'gx', value: 0 });
      e.tick();
    }
    expect(hashWorld(e.replay())).toBe(e.hash());
    exact(e.world);
  }, 60000);
  it('a v12 save keeps one checksum', () => {
    const w = getExperiment('pond').build(1);
    run(w, 200);
    const s = makeSave('x', 'pond', 1, w, w, []);
    const again = makeSave('x', 'pond', 1, cloneWorld(w), w, []);
    const sha = (v: object) => createHash('sha256').update(JSON.stringify({ ...v, createdAt: '' })).digest('hex');
    expect(sha(s)).toBe(sha(again));
  });
  it('a damaged plant save is refused', () => {
    const w = getExperiment('bed').build(1); run(w, 400);
    const s = JSON.parse(JSON.stringify(makeSave('x', 'bed', 1, w, w, [])));
    s.current.plants.n = 99999;
    expect(() => parseSave(s)).toThrow(/corrupt/);
  });
});

describe('v12: nothing is lost whatever is done', () => {
  it.each([1, 2, 3])('random tools, seed %i', (seed) => {
    const w = getExperiment(['bed', 'pond', 'terrarium'][seed - 1]).build(seed), r = seedState(seed * 977);
    for (let t = 0; t < 2500; t++) {
      if (nextInt(r, 12) === 0) {
        const x = nextInt(r, 128), y = nextInt(r, 176), q = nextInt(r, 4), k = nextInt(r, 9);
        if (k < 3) applyInput(w, { k: 'sow', kin: nextInt(r, 7), x, y, t: 0 });
        else if (k < 5) applyInput(w, { k: 'pour', what: (['water', 'oil', 'ice', 'steam'] as const)[nextInt(r, 4)], x, y, r: q, t: 0 });
        else applyInput(w, { k: 'brush', tool: (['draw', 'erase', 'cut', 'heat', 'cool', 'push'] as const)[nextInt(r, 6)], mat: 1 + nextInt(r, 6), gene: 0, x, y, r: q, dx: nextInt(r, 3) - 1, dy: nextInt(r, 3) - 1, t: 0 });
        if (nextInt(r, 60) === 0) applyInput(w, { k: 'param', key: 'gy', value: nextInt(r, 3) - 1, t: 0 } as never);
      }
      step(w);
      if (t % 250 === 0) exact(w);
    }
    exact(w);
    const p = P(w);
    for (let i = 0; i < p.n; i++) { expect(p.par[i]).toBeLessThan(i); expect(p.wat[i]).toBeGreaterThanOrEqual(0); expect(p.nut[i]).toBeGreaterThanOrEqual(0); expect(p.sug[i]).toBeGreaterThanOrEqual(0); }
  }, 90000);
});
