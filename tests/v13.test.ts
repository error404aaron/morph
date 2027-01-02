import { beforeEach, describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import greenPins from './fixtures-v13-green.json';
import { cloneWorld, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { M } from '../src/sim/materials';
import { EXPERIMENTS, WET_SCENES, getExperiment } from '../src/sim/experiments';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, parseSave } from '../src/sim/serialize';
import { nutrientTotal, PR_V12, waterTotal } from '../src/sim/plants';
import { createEnv, EV_ALL, EV_NAMES, type Env, type EnvKey } from '../src/sim/env';

const E = (w: World): Env => w.ext!.env!;
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };
const exact = (w: World) => {
  expect(waterTotal(w)).toBe(w.ext!.fluid!.added);
  if (w.ext!.plants) expect(nutrientTotal(w.ext!.plants)).toBe(w.ext!.plants.given);
};
const sha = (v: object) => createHash('sha256').update(JSON.stringify({ ...v, createdAt: '' })).digest('hex');

// long tests in one file leave the runner no time to report; a pause between them does
beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v13: worlds without weather are untouched', () => {
  it.each(Object.keys(greenPins) as (keyof typeof greenPins)[])('%s with the rules v12 knew gives what v12 gave, to 1,500 ticks', (id) => {
    const pin = greenPins[id].plain, w = getExperiment(id).build(1);
    w.ext!.plants!.rules &= PR_V12;
    expect(hashWorld(w)).toBe(pin['0']);
    run(w, 300); expect(hashWorld(w)).toBe(pin['300']);
    run(w, 1200); expect(hashWorld(w)).toBe(pin['1500']);
    expect(E(w)).toBeUndefined();
  }, 60000);
  it('none of the 20 older scenes has weather, and every weather scene has', () => {
    const old = [...EXPERIMENTS, ...WET_SCENES, ...PLANT_SCENES];
    expect(old.length).toBe(20);
    for (const e of old) expect(e.build(1).ext?.env).toBeUndefined();
    expect(WEATHER_SCENES.length).toBe(7);
    for (const e of WEATHER_SCENES) expect(E(e.build(1))).toBeDefined();
  });
  it('a weather layer with every part off leaves matter, water and plants bit for bit as they were', () => {
    for (const id of ['basin', 'thaw', 'pond', 'bed']) {
      const a = getExperiment(id).build(1), b = getExperiment(id).build(1);
      b.ext!.env = createEnv(b.n, b.w, 1, undefined, 0);
      run(a, 500); run(b, 500);
      expect(E(b).clock).toBe(createEnv(b.n, b.w, 1).clock);
      delete b.ext!.env;
      expect(hashWorld(b)).toBe(hashWorld(a));
    }
  }, 60000);
  it('a v12 save still opens, with no weather, and the rules it was made with', () => {
    const w = getExperiment('bed').build(1); w.ext!.plants!.rules &= PR_V12; run(w, 50);
    const s = makeSave('x', 'bed', 1, w, w, []);
    expect(s.version).toBe(3);
    const back = parseSave(JSON.parse(JSON.stringify(s))).current;
    expect(back.ext!.env).toBeUndefined();
    expect(back.ext!.plants!.rules).toBe(PR_V12);
  });
});

describe('v13.1: repeat, save and replay', () => {
  it.each(WEATHER_SCENES.map((s) => s.id))('%s: saved at any of the four phases, it goes on exactly', (id) => {
    const a = getExperiment(id).build(3);
    run(a, 400);
    for (let p = 0; p < 4; p++) {
      const s = makeSave('x', id, 3, a, a, []);
      expect(s.version).toBe(4);
      const b = parseSave(JSON.parse(JSON.stringify(s))).current, c = cloneWorld(a);
      expect(hashWorld(b)).toBe(hashWorld(a));
      run(b, 40); run(c, 40);
      expect(hashWorld(b)).toBe(hashWorld(c));
      expect(sha(makeSave('x', id, 3, b, b, []))).toBe(sha(makeSave('x', id, 3, c, c, [])));
      step(a);
    }
    exact(a);
  }, 60000);
  it('a run with every weather control and tool replays to the same state', () => {
    const e = new Engine('valley', 5);
    const keys: [EnvKey, number][] = [['wind', 200], ['mode', 2], ['hour', 2700], ['mode', 3], ['warm', -90], ['season', 2], ['rule', -8], ['wind', -180], ['mode', 1], ['rule', 8], ['warm', 60], ['wind', 999], ['mode', 0], ['rule', -32], ['rule', 32]];
    while (e.world.tick < 1000) {
      const t = e.world.tick;
      if (t % 61 === 30) { const [key, value] = keys[((t / 61) | 0) % keys.length]; e.queue({ k: 'env', key, value }); }
      if (t % 97 === 0) e.queue({ k: 'pour', what: 'snow', x: 20 + (t % 90), y: 60, r: 3 });
      if (t % 103 === 0) e.queue({ k: 'brush', tool: 'draw', mat: M.FEED, x: 20 + (t % 90), y: 80, r: 3 });
      if (t % 151 === 0) e.queue({ k: 'brush', tool: 'erase', x: 40, y: 130, r: 4 });
      if (t % 171 === 0) e.queue({ k: 'sow', kin: (t / 171) % 6, x: 64, y: 90 });
      e.tick();
    }
    expect(hashWorld(e.replay())).toBe(e.hash());
    exact(e.world);
  }, 60000);
  it('refuses a damaged weather save and one with parts from a later version', () => {
    const w = getExperiment('hillside').build(1); run(w, 200);
    const s = JSON.parse(JSON.stringify(makeSave('x', 'hillside', 1, w, w, [])));
    const bad = (f: (e: { v: Record<string, number> }) => void) => { const c = JSON.parse(JSON.stringify(s)); f(c.current.env); return () => parseSave(c); };
    expect(bad((e) => { e.v.n = 9999; })).toThrow();
    expect(bad((e) => { e.v.hum = NaN; })).toThrow();
    expect(bad((e) => { e.v.rules = 1 << 12; })).toThrow(/later|newer/i);
  });
  it('weather brushes and controls do nothing in a world without weather', () => {
    const a = getExperiment('pond').build(1), b = getExperiment('pond').build(1);
    applyInput(b, { k: 'env', key: 'mode', value: 2, t: 0 });
    applyInput(b, { k: 'pour', what: 'snow', x: 60, y: 40, r: 4, t: 0 });
    run(a, 20); run(b, 20);
    expect(hashWorld(b)).toBe(hashWorld(a));
  });
  it('each part has one switch, and together they are all of them', () => {
    expect(EV_NAMES.length).toBe(8);
    expect(EV_NAMES.reduce((t, [k]) => t | { wind: 1, rain: 2, snow: 4, heat: 8, soil: 16, day: 32, year: 64, eco: 128 }[k], 0)).toBe(EV_ALL);
  });
});
