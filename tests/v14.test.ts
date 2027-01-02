import { beforeEach, describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import skyPins from './fixtures-v14-sky.json';
import { cloneWorld, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { M } from '../src/sim/materials';
import { EXPERIMENTS, WET_SCENES, getExperiment } from '../src/sim/experiments';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { LIFE_SCENES } from '../src/sim/scenes14';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, parseSave } from '../src/sim/serialize';
import { nutrientTotal, waterTotal } from '../src/sim/plants';
import { boundTotal, createLife, LV, LV_ALL, LV_NAMES, webNutrients, type Life } from '../src/sim/life';
import { cleanRule, PRESETS, type Rule } from '../src/sim/custom';

const L = (w: World): Life => w.ext!.life!;
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };
const exact = (w: World) => {
  const e = w.ext!, l = e.life;
  expect(waterTotal(w)).toBe(e.fluid!.added);
  if (e.plants) expect(nutrientTotal(e.plants) + (l ? webNutrients(l) : 0)).toBe(e.plants.given);
  if (l) expect(boundTotal(l)).toBe(l.bound);
};
const sha = (v: object) => createHash('sha256').update(JSON.stringify({ ...v, createdAt: '' })).digest('hex');
const RULES: Rule[] = [{ a: M.FEED, b: 7, when: 0, odds: 1, to: M.CRYSTAL, bto: 7 }, { a: M.WALL, b: 8, when: 7, odds: 0, to: M.FEED, bto: 7 }, { a: M.CRYSTAL, b: 0, when: 8, odds: 2, to: M.REPLICATOR, bto: M.FEED }];

beforeEach(() => new Promise<void>((r) => setTimeout(r, 5)));

describe('v14: worlds without the layer are untouched', () => {
  it.each(Object.keys(skyPins) as (keyof typeof skyPins)[])('%s gives what v13 gave, to 1,000 ticks', (id) => {
    const w = getExperiment(id).build(1);
    if (w.ext!.plants) w.ext!.plants.rules &= 255; // with the plant rules v13 had
    expect(hashWorld(w)).toBe(skyPins[id]['0']);
    run(w, 300); expect(hashWorld(w)).toBe(skyPins[id]['300']);
    run(w, 700); expect(hashWorld(w)).toBe(skyPins[id]['1000']);
  }, 60000);
  it('none of the 27 older scenes has the layer, and every new one has', () => {
    const old = [...EXPERIMENTS, ...WET_SCENES, ...PLANT_SCENES, ...WEATHER_SCENES];
    expect(old.length).toBe(27);
    for (const e of old) expect(e.build(1).ext?.life).toBeUndefined();
    expect(LIFE_SCENES.length).toBe(8);
    for (const e of LIFE_SCENES) expect(L(e.build(1))).toBeDefined();
  });
  it('a layer with every part off leaves everything else bit for bit as it was', () => {
    for (const id of ['basin', 'thaw', 'pond', 'valley']) {
      const a = getExperiment(id).build(1), b = getExperiment(id).build(1);
      b.ext!.life = createLife(b.n, 1, 0);
      if (b.ext!.plants) b.ext!.life.rules = LV.select; // for plants, "off" is the plain kind; this part on is how they were
      run(a, 400); run(b, 400);
      delete b.ext!.life;
      expect(hashWorld(b)).toBe(hashWorld(a));
    }
  }, 60000);
});

describe('v14.10: repeat, save and replay', () => {
  it.each(LIFE_SCENES.map((s) => s.id))('%s: saved at any of eight ticks in a row, it goes on exactly', (id) => {
    const a = getExperiment(id).build(3);
    L(a).custom = RULES.map((r) => ({ ...r }));
    run(a, 240);
    applyInput(a, { k: 'brush', tool: 'cut', x: 64, y: 112, r: 6, t: 0 });
    run(a, 20);
    for (let p = 0; p < 8; p++) {
      const s = makeSave('x', id, 3, a, a, []);
      expect(s.version).toBe(5);
      const b = parseSave(JSON.parse(JSON.stringify(s))).current, c = cloneWorld(a);
      expect(hashWorld(b)).toBe(hashWorld(a));
      run(b, 24); run(c, 24);
      expect(hashWorld(b)).toBe(hashWorld(c));
      expect(sha(makeSave('x', id, 3, b, b, []))).toBe(sha(makeSave('x', id, 3, c, c, [])));
      step(a);
    }
    exact(a);
  }, 90000);
  it('a run with switches, rules, building and cutting replays to the same state', () => {
    const e = new Engine('city', 5);
    while (e.world.tick < 900) {
      const t = e.world.tick;
      if (t % 61 === 30) e.queue({ k: 'life', key: 'rule', value: [-LV.heal, LV.heal, -LV.adapt, LV.adapt, -LV.web, LV.web, LV.breed][((t / 61) | 0) % 7] });
      if (t === 200) e.queue({ k: 'rules', rules: RULES });
      if (t === 500) e.queue({ k: 'rules', rules: PRESETS[0].rules });
      if (t === 210) e.queue({ k: 'life', key: 'rule', value: LV.custom });
      if (t % 97 === 0) e.queue({ k: 'brush', tool: 'draw', mat: M.WALL, x: 20 + (t % 90), y: 90, r: 2 });
      if (t % 151 === 0) e.queue({ k: 'brush', tool: 'cut', x: 48, y: 128, r: 5 });
      if (t % 171 === 0) e.queue({ k: 'brush', tool: 'draw', mat: M.REPLICATOR, x: 64, y: 60, r: 2 });
      if (t === 400) e.queue({ k: 'env', key: 'mode', value: 2 });
      e.tick();
    }
    expect(hashWorld(e.replay())).toBe(e.hash());
    exact(e.world);
  }, 60000);
  it('refuses a damaged save, one with parts from a later version and one with a rule that is none', () => {
    const w = getExperiment('bench').build(1); run(w, 50);
    const s = JSON.parse(JSON.stringify(makeSave('x', 'bench', 1, w, w, [])));
    const bad = (f: (e: { v: Record<string, number>; custom: Record<string, unknown>[] }) => void) => { const c = JSON.parse(JSON.stringify(s)); f(c.current.life); return () => parseSave(c); };
    expect(bad((e) => { e.v.bound = NaN; })).toThrow();
    expect(bad((e) => { e.v.rules = 1 << 14; })).toThrow(/newer/);
    expect(bad((e) => { e.custom[0].to = 99; })).toThrow(/bad rule/);
    expect(bad((e) => { e.v.carriers = 1e9; })).toThrow();
  });
  it('controls of the layer do nothing in a world without it', () => {
    const a = getExperiment('pond').build(1), b = getExperiment('pond').build(1);
    applyInput(b, { k: 'life', key: 'rule', value: LV_ALL, t: 0 });
    applyInput(b, { k: 'rules', rules: RULES, t: 0 });
    run(a, 20); run(b, 20);
    expect(hashWorld(b)).toBe(hashWorld(a));
  });
  it('each part has one switch, and rules outside the lists are turned away', () => {
    expect(LV_NAMES.reduce((t, [k]) => t | LV[k], 0)).toBe(LV_ALL);
    for (const r of [null, 7, {}, { ...RULES[0], a: 0 }, { ...RULES[0], b: 9 }, { ...RULES[0], when: -1 }, { ...RULES[0], odds: 1.5 }, { ...RULES[0], to: '1' }]) expect(cleanRule(r)).toBeNull();
    for (const p of PRESETS) for (const r of p.rules) expect(cleanRule(r)).toEqual(r);
  });
});
