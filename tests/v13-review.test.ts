/** Findings of the v13 review (MORPH/v13/REVIEW.md), each as a test that failed on v13.10.0-exp.1. */
import { describe, expect, it } from 'vitest';
import { Engine } from '../src/sim/engine';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { applyInput } from '../src/sim/inputs';
import { hashWorld } from '../src/sim/hash';
import { makeSave, parseSave } from '../src/sim/serialize';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { EV, EV_NAMES, winters, type EnvKey } from '../src/sim/env';
import { waterTotal } from '../src/sim/plants';
import type { World } from '../src/sim/world';

const env = (w: World, key: EnvKey, value: number): void => applyInput(w, { k: 'env', key, value, t: 0 });
const run = (w: World, n: number): void => { for (let i = 0; i < n; i++) step(w); };
/** Saved and opened again, as the app does it. */
const reopened = (w: World, id: string): World => parseSave(JSON.parse(JSON.stringify(makeSave('x', id, 1, w, w, [])))).current;
const ids = WEATHER_SCENES.map((s) => s.id);

describe('v13 review', () => {
  it.each(ids)('F1 %s: untouched, the replay is the run, from the very first tick', (id) => {
    for (const seed of [1, 2]) { const e = new Engine(id, seed); for (const t of [1, 2, 3, 4, 120]) { while (e.world.tick < t) e.tick(); expect(hashWorld(e.replay()), `tick ${t}`).toBe(e.hash()); } }
  }, 60000);
  it.each(ids)('F2 %s: with any one part switched off, a world that is saved and opened goes on as the one that was not', (id) => {
    const a = getExperiment(id).build(1); run(a, 200); // the world itself, not a copy: a copy would drop the same left-overs as a save
    for (const [k] of EV_NAMES) { env(a, 'rule', -EV[k]); run(a, 9); const b = reopened(a, id); run(a, 24); run(b, 24); expect(hashWorld(b), `${k} off`).toBe(hashWorld(a)); env(a, 'rule', EV[k]); run(a, 30); }
    expect(waterTotal(a)).toBe(a.ext!.fluid!.added);
  }, 60000);
  it('F3: without weather nothing limits what ground takes in, as in v12', () => {
    const w = getExperiment('terrarium').build(1); run(w, 2); expect(w.ext!.fluid!.tight).toBeGreaterThan(2 ** 30);
    const v = getExperiment('valley').build(1); run(v, 2); expect(v.ext!.fluid!.tight).toBeLessThan(2 ** 15); env(v, 'rule', -EV.soil); run(v, 2); expect(v.ext!.fluid!.tight).toBeGreaterThan(2 ** 30);
  });
  const falling = (w: World): [number, number] => { const e = w.ext!.env!; let rain = 0, snow = 0; for (let k = 0; k < e.n; k++) if (e.dk[k]) snow++; else rain++; return [rain, snow]; };
  it('F5: a part that is off stops, and takes no other part with it', () => {
    const cold = (off: number, mode: number): World => { const w = getExperiment('hillside').build(1); env(w, 'rule', -off); env(w, 'mode', mode); env(w, 'warm', -150); run(w, 500); return w; };
    const noSnow = cold(EV.snow, 3); expect(falling(noSnow)).toEqual([0, 0]); expect(noSnow.ext!.env!.snow.reduce((a, b) => a + b, 0)).toBe(0);
    const noRain = cold(EV.rain, 3); expect(falling(noRain)[1]).toBeGreaterThan(20); expect(falling(noRain)[0]).toBe(0);
    const dry = cold(EV.rain, 2); expect(falling(dry)).toEqual([0, 0]);
    // wind that is switched off neither dries nor is felt
    const left = [EV.wind, 0].map((off) => { const w = getExperiment('hillside').build(1); env(w, 'mode', 1); env(w, 'wind', 256); run(w, 300); if (off) env(w, 'rule', -off); else env(w, 'wind', 0); run(w, 900); return w.ext!.env!.hum; });
    expect(left[0]).toBeLessThan(left[1] * 1.15);
  }, 60000);
  it('F9: a very hot surface gives water to the air and never takes any', () => {
    const w = getExperiment('snowfield').build(1), e = w.ext!.env!; env(w, 'mode', 1); env(w, 'rule', -EV.day); w.ext!.plants!.air = 0; run(w, 8); while (w.tick & 3) step(w);
    for (let i = 0; i < w.n; i++) w.temp[i] = 1; const before = e.hum + e.sky; step(w); expect(e.hum + e.sky).toBeGreaterThan(before); expect(waterTotal(w)).toBe(w.ext!.fluid!.added);
  });
  it('F10: where the air has no temperature of its own, no winter sends plants to rest', () => {
    const e = getExperiment('seasons').build(1).ext!.env!; expect(winters(e)).toBe(true); e.rules &= ~EV.heat; expect(winters(e)).toBe(false); e.rules |= EV.heat; e.rules &= ~EV.year; expect(winters(e)).toBe(false); expect(winters(undefined)).toBe(false);
  });
});
