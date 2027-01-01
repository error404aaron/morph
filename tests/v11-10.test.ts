import { afterEach, describe, it, expect } from 'vitest';
import pinned119 from './fixtures-v11.9.json';
import { drive } from '../scripts/v11-drive';
import { createWorld, cloneWorld, copyInto, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { placeCell, applyInput } from '../src/sim/inputs';
import { WET_SCENES } from '../src/sim/experiments';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, encodeSave, decodeSave, parseSave } from '../src/sim/serialize';
import { createFluid, FR, FR_ALL, FULL, fluidTotal, type Fluid } from '../src/sim/fluid';

// a long run of tests without a pause starves the runner's own messages, which it then reports as errors
afterEach(() => new Promise((r) => setTimeout(r, 0)));
const F = (w: World): Fluid => w.ext!.fluid!;
function tank(W: number, H: number, rules = FR_ALL, g: [number, number] = [0, 1], ambient = 0.2): World {
  const w = createWorld(1, W, H, { gx: g[0], gy: g[1], mutation: 0, ambient });
  w.ext = { fluid: createFluid(w.n, H, 1, rules) };
  for (let x = 0; x < W; x++) { placeCell(w, x, M.WALL); placeCell(w, (H - 1) * W + x, M.WALL); }
  for (let y = 0; y < H; y++) { placeCell(w, y * W, M.WALL); placeCell(w, y * W + W - 1, M.WALL); }
  return w;
}
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };

describe('v11.10: older water saves keep their rules', () => {
  const OLD = 127;
  it.each(WET_SCENES.map((e) => e.id))('%s: v11.9 rules give v11.9 hashes; new worlds start with the new rules', (id) => {
    const e = new Engine(id, 1);
    expect(F(e.world).rules & ~FR.floats).toBe(FR_ALL);
    F(e.world).rules &= ~(FR.pour | FR.topple);
    for (let t = 0; t < 600; t++) { drive(e, t); e.tick(); if (t % 200 === 199) expect(e.hash()).toBe((pinned119.scenes as Record<string, string[]>)[id][(t / 200) | 0]); }
  });
  it.each(['thaw', 'basin'] as const)('%s: a whole v11.9 save opens, keeps its rules, and its replay ends where it did', async (id) => {
    const s = await decodeSave(new Uint8Array(Buffer.from(pinned119.saves[id], 'base64')));
    expect(F(s.current).rules & (FR_ALL & ~OLD)).toBe(0);
    expect(hashWorld(s.current)).toBe((pinned119.scenes as Record<string, string[]>)[id][2]);
    const r = cloneWorld(s.base);
    let k = 0;
    while (r.tick < s.current.tick) { while (k < s.log.length && s.log[k].t === r.tick) applyInput(r, s.log[k++]); step(r); }
    expect(hashWorld(r)).toBe(hashWorld(s.current));
  });
  it('a save with rules from a later version is refused in words', () => {
    const e = new Engine('dam', 1);
    F(e.world).rules |= 1 << 20;
    expect(() => parseSave(makeSave('x', 'dam', 1, e.world, e.base, e.log))).toThrow(/newer MORPH/);
  });
});

describe('v11.10: oil pours smoothly, icicles lie down', () => {
  it('a falling disc of oil never stands in spikes', () => {
    const roughest = (rules: number) => {
      const w = tank(80, 80, rules);
      applyInput(w, { k: 'pour', t: 0, what: 'oil', x: 40, y: 25, r: 12 });
      const t0 = fluidTotal(F(w));
      let worst = 0;
      for (let k = 0; k < 500; k++) {
        step(w);
        // the top as an eye sees it: inside the blob, how far a column stands over both its neighbours
        const h: number[] = [];
        for (let x = 0; x < 80; x++) { let y = 1; while (y < 79 && F(w).liq[y * 80 + x] < FULL >> 2) y++; h.push(79 - y); }
        for (let x = 2; x < 78; x++) if (h[x - 1] > 0 && h[x + 1] > 0) worst = Math.max(worst, h[x] - Math.max(h[x - 1], h[x + 1]));
      }
      expect(fluidTotal(F(w))).toBe(t0);
      return worst;
    };
    const now = roughest(FR_ALL), before = roughest(127);
    expect(now).toBeLessThanOrEqual(3);
    expect(before).toBeGreaterThan(now);
  });
  /** A tapered icicle, tip down, in a cold tank; `wet` fills the lower half. */
  const icicle = (g: [number, number], wet: boolean, rules = FR_ALL) => {
    const w = tank(60, 60, rules, g, 0.11);
    w.temp.fill(0.11);
    const put = (s: number, d: number, a: Int32Array) => { // s across, d down
      const x = g[1] ? s : g[0] > 0 ? d : 59 - d, y = g[1] > 0 ? d : g[1] < 0 ? 59 - d : s;
      F(w).liq[y * 60 + x] = 0;
      a[y * 60 + x] = FULL;
    };
    if (wet) for (let d = 32; d < 59; d++) for (let s = 1; s < 59; s++) put(s, d, F(w).liq);
    for (let k = 0; k < 20; k++) { const r = Math.round(3 * (1 - k / 20)); for (let s = 30 - r; s <= 30 + r; s++) put(s, 8 + k, F(w).ice); }
    return w;
  };
  const size = (w: World) => {
    let x0 = 99, x1 = -1, y0 = 99, y1 = -1, n = 0;
    for (let i = 0; i < w.n; i++) if (F(w).ice[i] > 0) { const x = i % 60, y = (i / 60) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; }
    return { wide: x1 - x0 + 1, high: y1 - y0 + 1, n };
  };
  it.each([[0, 1], [0, -1], [1, 0], [-1, 0]] as [number, number][])('on the ground and in a pool, with gravity %i,%i', (gx, gy) => {
    for (const wet of [false, true]) {
      const w = icicle([gx, gy], wet), t0 = fluidTotal(F(w)), n = size(w).n;
      run(w, 120 + 40);
      const s = size(w), [long, thick] = gy ? [s.wide, s.high] : [s.high, s.wide];
      expect(s.n).toBe(n);
      expect(long).toBeGreaterThanOrEqual(19);
      expect(thick).toBeLessThanOrEqual(8);
      expect(F(w).tips.length).toBe(0);
      expect(fluidTotal(F(w))).toBe(t0);
    }
    const old = icicle([gx, gy], false, 127);
    run(old, 160);
    expect(gy ? size(old).high : size(old).wide).toBe(20);
  });
  it('a save made half way over goes on as if it had not been saved', async () => {
    const w = icicle([0, 1], false);
    while (!F(w).tips.length || F(w).tips[0].a < 300) step(w);
    const e = new Engine('dam', 1);
    const s = await decodeSave(await encodeSave(makeSave('x', 'dam', 1, w, e.base, [])));
    expect(F(s.current).tips).toEqual(F(w).tips);
    const c = cloneWorld(w), d = createWorld(1, 60, 60, { ...w.params });
    copyInto(d, w);
    for (const v of [w, s.current, c, d]) run(v, 300);
    for (const v of [s.current, c, d]) expect(hashWorld(v)).toBe(hashWorld(w));
  });
  it('tools on a piece while it turns lose nothing', () => {
    const w = icicle([0, 1], true), other = fluidTotal(F(w)) - F(w).added;
    for (let k = 0; k < 400; k++) {
      if (k % 9 === 0) applyInput(w, { k: 'brush', t: k, tool: (['cut', 'heat', 'erase', 'push', 'draw'] as const)[(k / 9) % 5], mat: M.WALL, x: 30 + ((k / 9) % 7), y: 40, r: 1, dx: 1, dy: 0 } as never);
      if (k % 31 === 0) applyInput(w, { k: 'pour', t: k, what: 'ice', x: 30, y: 20, r: 3 });
      step(w);
      expect(fluidTotal(F(w))).toBe(other + F(w).added);
    }
  });
});
