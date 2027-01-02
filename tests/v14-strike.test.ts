import { describe, it, expect } from 'vitest';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { applyInput, type Input } from '../src/sim/inputs';
import { hashWorld } from '../src/sim/hash';
import { cloneWorld, copyInto, type World } from '../src/sim/world';
import { makeSave, restore, snapshot } from '../src/sim/serialize';
import { M } from '../src/sim/materials';
import { DAMP_GROUND, FULL } from '../src/sim/fluid';
import { NK, nutrientTotal, waterTotal } from '../src/sim/plants';
import { webNutrients } from '../src/sim/life';
import { Storm } from '../src/engine/storm14';

const env = (w: World, key: 'bolts' | 'mode', value: number): void => applyInput(w, { k: 'env', key, value } as Input);
const exact = (w: World): boolean => waterTotal(w) === w.ext!.fluid!.added && (!w.ext!.plants || nutrientTotal(w.ext!.plants) + (w.ext!.life ? webNutrients(w.ext!.life) : 0) === w.ext!.plants.given);
const run = (w: World, n: number): void => { for (let i = 0; i < n; i++) step(w); };
const tallest = (w: World): { who: number; x: number } => { const p = w.ext!.plants!; let b = -1; for (let i = 0; i < p.n; i++) if (p.kind[i] !== NK.ROOT && (b < 0 || p.y[i] < p.y[b])) b = i; return { who: p.who[b], x: p.x[b] >> 6 }; };
const parts = (w: World, who: number): number => { const p = w.ext!.plants!; let n = 0; for (let i = 0; i < p.n; i++) if (p.kind[i] !== NK.ROOT && p.who[i] === who) n++; return n; };

describe('v14 strikes act on the world', () => {
  it('a world where nobody switched them on has no such layer, and its save says nothing of one', () => {
    const w = getExperiment('valley').build(1); run(w, 200);
    expect(w.ext!.strikes).toBeUndefined(); expect(snapshot(w).strikes).toBeUndefined(); expect(makeSave('a', 'valley', 1, w, w, []).version).toBe(4);
    const c = getExperiment('valley').build(1); delete c.ext; env(c, 'bolts', 2); expect(c.ext).toBeUndefined();
  });
  it('a dry tree loses more than half of itself and comes back from its foot; in rain it loses less than a fifth', () => {
    const left = [1, 2].map((mode) => { const w = getExperiment('longday').build(1); env(w, 'mode', mode); if (mode === 1) applyInput(w, { k: 'env', key: 'warm', value: 60 } as Input); run(w, 3000); const t = tallest(w), n = parts(w, t.who); env(w, 'bolts', t.x + 3); let least = n; for (let i = 0; i < 600; i++) { step(w); if (i % 20 === 0) least = Math.min(least, parts(w, t.who)); } expect(exact(w)).toBe(true); return { share: least / n, still: parts(w, t.who), burning: w.ext!.strikes!.burning }; });
    expect(left[0].share).toBeLessThan(0.5); expect(left[0].still).toBeGreaterThan(0); expect(left[1].share).toBeGreaterThan(0.8); expect(left[1].burning).toBe(0);
  }, 60000);
  it('dry sand melts to a branch of glass that stays; damp sand does not', () => {
    const glass = [0, 1].map((damp) => { const w = getExperiment('dunes').build(1), f = w.ext!.fluid!; if (damp) for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { f.liq[i] += DAMP_GROUND; f.added += DAMP_GROUND; } run(w, 40); env(w, 'bolts', 43); const n = w.ext!.strikes!.glass.reduce((a, b) => a + b, 0); run(w, 400); expect(w.ext!.strikes!.glass.reduce((a, b) => a + b, 0)).toBe(n); expect(exact(w)).toBe(true); return { w, n }; });
    expect(glass[0].n).toBeGreaterThanOrEqual(4); expect(glass[1].n).toBe(0);
    const { w } = glass[0], s = w.ext!.strikes!; // erased glass is gone for good
    applyInput(w, { k: 'brush', tool: 'erase', x: s.x, y: s.y, r: 12 } as Input); run(w, 40); expect(s.glass.reduce((a, b) => a + b, 0)).toBeLessThan(glass[0].n);
  });
  it('a pool gives off at least a cell of steam, and no water is lost', () => {
    const w = getExperiment('valley').build(1); env(w, 'mode', 1); run(w, 300); const f = w.ext!.fluid!, steam = (): number => f.vap.reduce((a, b) => a + b, 0) / FULL, before = steam();
    env(w, 'bolts', 67); run(w, 60); expect(steam() - before).toBeGreaterThan(1); expect(exact(w)).toBe(true);
  });
  it('a built wall cracks where it is struck', () => {
    const w = getExperiment('city').build(1), l = w.ext!.life!; w.ext!.env ??= getExperiment('valley').build(1).ext!.env; run(w, 20); let best = -1; for (let i = 0; i < w.n && best < 0; i++) if (l.frame[i]) best = i; const broken = (): number => l.brk.reduce((a, b) => a + (b ? 1 : 0), 0), n = broken(); env(w, 'bolts', (best % w.w) + 3); expect(broken()).toBeGreaterThan(n);
  });
  it('stormy worlds replay and load exactly, half way through a fire too, and keep every drop and nutrient', () => {
    for (const name of ['longday', 'valley']) {
      const a = getExperiment(name).build(3); run(a, name === 'longday' ? 2400 : 300); env(a, 'bolts', 2); const b = cloneWorld(a), other = getExperiment(name).build(1); let hot = 0, c: World | null = null;
      for (let i = 0; i < 1300; i++) { step(a); step(b); if (!c && a.ext!.strikes!.burning > 5) { c = restore(JSON.parse(JSON.stringify(snapshot(a)))); hot = i; copyInto(other, a); expect(hashWorld(c)).toBe(hashWorld(a)); expect(hashWorld(other)).toBe(hashWorld(a)); } else if (c) { step(c); step(other); } }
      expect(a.ext!.strikes!.seq).toBeGreaterThan(1); expect(hashWorld(b)).toBe(hashWorld(a)); expect(exact(a)).toBe(true);
      if (c) { expect(hot).toBeGreaterThan(0); expect(hashWorld(c)).toBe(hashWorld(a)); expect(hashWorld(other)).toBe(hashWorld(a)); } else expect(name).not.toBe('longday');
      const s = makeSave('s', name, 3, a, a, []); expect(s.version).toBe(5);
    }
  }, 90000);
  it('refuses a damaged record', () => {
    const w = getExperiment('dunes').build(1); env(w, 'bolts', 1); const s = snapshot(w); s.strikes!.v.next = 1e9; expect(() => restore(s)).toThrow(/corrupt/);
  });
  it('the bolt that is seen is the one that burns, and a fast world does not flash faster', () => {
    const s = new Storm(null as never, 128, 176); s.often = 2; s.acts = true; for (let t = 0; t < 60; t += 1 / 60) s.step(t); expect(s.strikes).toBe(0); // nothing of its own
    expect(s.land(60, 40, 90)).toBe(true); expect(Math.round(1 + s.x * 126 - 0.5)).toBe(40);
    for (let k = 1; k < 8; k++) expect(s.land(60 + k * 0.5, 20, 90)).toBe(false); expect(s.land(64, 20, 90)).toBe(true); s.often = 0; expect(s.land(80, 20, 90)).toBe(false);
  });
});
