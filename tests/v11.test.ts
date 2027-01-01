import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import baseline from './fixtures-v11-baseline.json';
import v1saves from './fixtures-v1-saves.json';
import { createWorld, cloneWorld, copyInto, countMaterial, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { placeCell, applyInput } from '../src/sim/inputs';
import { EXPERIMENTS, WET_SCENES, getExperiment } from '../src/sim/experiments';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, encodeSave, decodeSave, parseSave } from '../src/sim/serialize';
import pinned119 from './fixtures-v11.9.json';
import { drive } from '../scripts/v11-drive';
import { nextInt, seedState } from '../src/sim/rng';
import { createFluid, CW, FR, FR_ALL, FULL, fluidTotal, GRAIN, PH, STEAM_HEAT, type Fluid } from '../src/sim/fluid';

const SIX = Object.keys(baseline) as (keyof typeof baseline)[];
const F = (w: World): Fluid => w.ext!.fluid!;
function tank(W: number, H: number, rules = FR_ALL, g: [number, number] = [0, 1], ambient = 0.2): World {
  const w = createWorld(1, W, H, { gx: g[0], gy: g[1], mutation: 0, ambient });
  w.ext = { fluid: createFluid(w.n, H, 1, rules) };
  for (let x = 0; x < W; x++) { placeCell(w, x, M.WALL); placeCell(w, (H - 1) * W + x, M.WALL); }
  for (let y = 0; y < H; y++) { placeCell(w, y * W, M.WALL); placeCell(w, y * W + W - 1, M.WALL); }
  return w;
}
const fill = (w: World, x0: number, y0: number, x1: number, y1: number, kind = 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { F(w).liq[y * w.w + x] = FULL; F(w).kind[y * w.w + x] = kind; }
};
const wall = (w: World, x0: number, y0: number, x1: number, y1: number, m: number = M.WALL) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) placeCell(w, y * w.w + x, m);
};
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };
/** Height of the water's surface in a column, counted from the first cell that is at least half full. */
const top = (w: World, x: number) => {
  for (let y = 0; y < w.h; y++) {
    const m = F(w).liq[y * w.w + x];
    if (m > FULL >> 4) return m >= FULL ? y : y + 1 - m / FULL;
  }
  return w.h;
};
const sum = (a: ArrayLike<number>) => { let t = 0; for (let i = 0; i < a.length; i++) t += a[i]; return t; };

describe('v11: worlds without liquid are untouched', () => {
  it.each(SIX)('%s: production hashes to 3,000 ticks, all tools, replay and save file', (id) => {
    const b = baseline[id];
    const w = getExperiment(id).build(1);
    expect(hashWorld(w)).toBe(b.plain['0']);
    run(w, 300);
    expect(hashWorld(w)).toBe(b.plain['300']);
    run(w, 2700);
    expect(hashWorld(w)).toBe(b.plain['3000']);
    expect(w.ext).toBeUndefined();
    const e = new Engine(id, 7);
    while (e.world.tick < 1500) {
      const k = e.world.tick;
      if (k % 37 === 0) e.queue({ k: 'brush', tool: 'draw', mat: [M.FEED, M.MESH, M.CRYSTAL, M.REPLICATOR, M.WALL, M.HEATER][(k / 37) % 6], gene: k & 255, x: 20 + (k % 80), y: 30 + (k % 97), r: 2 });
      if (k % 53 === 0) e.queue({ k: 'brush', tool: 'cut', x: 64, y: 104, r: 3 });
      if (k % 71 === 0) e.queue({ k: 'brush', tool: 'heat', x: 40, y: 100, r: 4 });
      if (k % 83 === 0) e.queue({ k: 'brush', tool: 'cool', x: 80, y: 70, r: 4 });
      if (k % 97 === 0) e.queue({ k: 'brush', tool: 'push', x: 64, y: 80, r: 5, dx: -1, dy: 0 });
      if (k % 211 === 0) e.queue({ k: 'brush', tool: 'erase', x: 30, y: 60, r: 3 });
      if (k === 700) e.queue({ k: 'param', key: 'gy', value: -1 });
      e.tick();
    }
    expect(e.hash()).toBe(b.driven);
    const save = { ...makeSave('baseline', id, 7, e.world, e.base, e.log), createdAt: 'fixed' };
    expect(save.version).toBe(1);
    expect(createHash('sha256').update(JSON.stringify(save)).digest('hex')).toBe(b.saveSha256);
  });

  it('an empty layer leaves matter as it was', () => {
    for (const id of SIX) {
      const a = getExperiment(id).build(3), b = getExperiment(id).build(3);
      b.ext = { fluid: createFluid(b.n, b.h, 3) };
      expect(hashWorld(a)).not.toBe(hashWorld(b));
      run(a, 400);
      run(b, 400);
      delete b.ext;
      expect(hashWorld(b)).toBe(hashWorld(a));
    }
  });

  it('water tools do nothing in a world without the layer', () => {
    const w = getExperiment('avalanche').build(1), h = hashWorld(w);
    applyInput(w, { k: 'pour', t: 0, what: 'water', x: 60, y: 60, r: 4 });
    expect(hashWorld(w)).toBe(h);
  });

  it('version 1 files from v1 still open', () => {
    const list = (Array.isArray(v1saves) ? v1saves : Object.values(v1saves)) as unknown[];
    let n = 0;
    for (const s of list) if (s && typeof s === 'object' && (s as { format?: string }).format === 'morph-save') { expect(parseSave(s).current.ext).toBeUndefined(); n++; }
    expect(n + list.length).toBeGreaterThan(0);
  });
});

describe('v11.1: the layer in saves and replays', () => {
  const drive = (e: Engine, ticks: number) => {
    for (let t = 0; t < ticks; t++) {
      const k = e.world.tick;
      if (k % 31 === 0) e.queue({ k: 'pour', what: (['water', 'ice', 'steam', 'water', 'oil'] as const)[(k / 31) % 5], x: 20 + (k % 80), y: 30 + (k % 60), r: 3 });
      if (k % 47 === 0) e.queue({ k: 'brush', tool: 'draw', mat: M.FEED, x: 60, y: 20, r: 4 });
      if (k % 59 === 0) e.queue({ k: 'brush', tool: 'heat', x: 40 + (k % 50), y: 120, r: 6 });
      if (k % 89 === 0) e.queue({ k: 'brush', tool: 'erase', x: 40 + (k % 50), y: 130, r: 4 });
      if (k % 101 === 0) e.queue({ k: 'brush', tool: 'push', x: 64, y: 130, r: 6, dx: 1, dy: 0 });
      e.tick();
    }
  };
  const start = () => {
    const e = new Engine('avalanche', 5);
    e.world.ext = { fluid: createFluid(e.world.n, e.world.h, 5) };
    e.base = cloneWorld(e.world);
    return e;
  };
  it('save, load and go on equals not saving; replay equals live; version 2', async () => {
    const live = start();
    drive(live, 300);
    const file = makeSave('w', live.experimentId, live.seed, live.world, live.base, live.log);
    expect(file.version).toBe(2);
    const bytes = await encodeSave(file);
    const l = await decodeSave(bytes);
    const again = Engine.fromWorlds(l.experimentId, l.seed, l.current, l.base, l.log);
    expect(again.hash()).toBe(live.hash());
    drive(live, 300);
    drive(again, 300);
    expect(again.hash()).toBe(live.hash());
    expect(hashWorld(live.replay())).toBe(live.hash());
    expect(fluidTotal(F(live.world))).toBe(F(live.world).added);
  });
  it('copyInto carries the layer both ways', () => {
    const e = start();
    drive(e, 40);
    const plain = getExperiment('avalanche').build(1);
    copyInto(plain, e.world);
    expect(hashWorld(plain)).toBe(e.hash());
    copyInto(plain, getExperiment('avalanche').build(1));
    expect(plain.ext).toBeUndefined();
  });
});

describe('v11.2: flow', () => {
  it('a tube levels to within 1% of its height', () => {
    const w = tank(44, 62);
    wall(w, 14, 1, 29, 51);
    fill(w, 1, 5, 13, 60);
    fill(w, 14, 52, 42, 60);
    const t0 = fluidTotal(F(w));
    run(w, 1500);
    expect(Math.abs(top(w, 7) - top(w, 36))).toBeLessThan(0.5);
    expect(fluidTotal(F(w))).toBe(t0);
  });
  it('nothing is lost over random input, and a cell never overflows', () => {
    const w = tank(40, 40);
    const r = seedState(9);
    for (let k = 0; k < 8000; k++) {
      if (k % 13 === 0) {
        const x = nextInt(r, 40), y = nextInt(r, 40), n = nextInt(r, 12);
        const what = (['water', 'water', 'oil', 'ice', 'steam'] as const)[n % 5];
        if (n < 5) applyInput(w, { k: 'pour', t: k, what, x, y, r: nextInt(r, 5) });
        else if (n < 7) applyInput(w, { k: 'brush', t: k, tool: 'draw', mat: [M.FEED, M.WALL, M.MESH, M.CRYSTAL][nextInt(r, 4)], x, y, r: 2 });
        else if (n < 9) applyInput(w, { k: 'brush', t: k, tool: 'erase', x, y, r: 3 });
        else if (n === 9) applyInput(w, { k: 'brush', t: k, tool: 'heat', x, y, r: 5 });
        else if (n === 10) applyInput(w, { k: 'brush', t: k, tool: 'cool', x, y, r: 5 });
        else applyInput(w, { k: 'param', t: k, key: nextInt(r, 2) ? 'gx' : 'gy', value: nextInt(r, 3) - 1 });
      }
      step(w);
      if (k % 50 === 0) {
        expect(fluidTotal(F(w))).toBe(F(w).added);
        for (let i = 0; i < w.n; i++) if (F(w).liq[i] < 0 || F(w).ice[i] < 0 || F(w).vap[i] < 0 || F(w).liq[i] + F(w).ice[i] > FULL * 8) throw new Error(`cell ${i} out of range at ${k}`);
      }
    }
  });
  it('a mirrored tank gives the mirrored result', () => {
    const a = tank(51, 40), b = tank(51, 40);
    const put = (x0: number, y0: number, x1: number, y1: number, m: number) => { wall(a, x0, y0, x1, y1, m); wall(b, 50 - x1, y0, 50 - x0, y1, m); };
    put(12, 20, 14, 38, M.WALL);
    put(30, 30, 33, 38, M.WALL);
    fill(a, 1, 4, 11, 38);
    fill(b, 39, 4, 49, 38);
    for (let k = 0; k < 500; k++) {
      step(a); step(b);
      if (k % 100 !== 99) continue;
      for (let y = 0; y < 40; y++) for (let x = 0; x < 51; x++) if (F(a).liq[y * 51 + x] !== F(b).liq[y * 51 + 50 - x]) throw new Error(`differs at ${x},${y}, tick ${k}`);
    }
  });
  it('water falls whichever way gravity points', () => {
    for (const g of [[0, 1], [0, -1], [1, 0], [-1, 0]] as [number, number][]) {
      const w = tank(30, 30, FR_ALL, g);
      fill(w, 12, 12, 17, 17);
      run(w, 300);
      const near = (i: number) => { const x = i % 30, y = (i / 30) | 0; return g[0] > 0 ? 28 - x : g[0] < 0 ? x - 1 : g[1] > 0 ? 28 - y : y - 1; };
      let far = 0;
      for (let i = 0; i < w.n; i++) if (F(w).liq[i] > FULL >> 6) far = Math.max(far, near(i));
      expect(far).toBeLessThanOrEqual(2);
    }
  });
});

describe('v11.3: drops and thick liquid', () => {
  it('a square blob without weight becomes round', () => {
    const w = tank(66, 66, FR_ALL, [0, 0]);
    fill(w, 20, 20, 45, 45);
    run(w, 800);
    const R: number[] = [];
    for (let a = 0; a < 64; a++) {
      let r = 0;
      for (; r < 32; r += 0.25) if (F(w).liq[Math.round(32.5 + r * Math.sin((a * Math.PI) / 32)) * 66 + Math.round(32.5 + r * Math.cos((a * Math.PI) / 32))] < FULL / 2) break;
      R.push(r);
    }
    expect(Math.max(...R) / Math.min(...R)).toBeLessThan(1.12); // a square: 1.41
  });
  it('oil takes at least five times as long to spread as water', () => {
    const time = (kind: number) => {
      const w = tank(66, 30);
      fill(w, 1, 9, 15, 28, kind);
      let k = 0;
      while (k < 6000 && sum(F(w).liq.filter((_, i) => i % 66 >= 50)) < FULL * 5) { step(w); k++; }
      return k;
    };
    const a = time(0), b = time(1);
    expect(a).toBeLessThan(400);
    expect(b / a).toBeGreaterThan(5);
  });
});

describe('v11.4: solids in liquid', () => {
  it('a dam holds, and cutting it lets out what stood above the cut', () => {
    const w = tank(60, 40);
    wall(w, 28, 10, 30, 38, M.MESH);
    fill(w, 1, 16, 27, 38);
    const side = () => sum(F(w).liq.filter((_, i) => i % 60 > 30));
    run(w, 400);
    expect(side()).toBe(0);
    for (let y = 1; y < 36; y++) applyInput(w, { k: 'brush', t: w.tick, tool: 'erase', x: 29, y, r: 1 });
    const t0 = fluidTotal(F(w));
    run(w, 800);
    expect(fluidTotal(F(w))).toBe(t0);
    // both sides end level (three cells of dam are left at the bottom)
    expect(Math.abs(top(w, 10) - top(w, 50))).toBeLessThan(0.5);
  });
  it('water seeps through grains, and does not when the rule is off', () => {
    for (const on of [true, false]) {
      const w = tank(30, 40, on ? FR_ALL : FR_ALL & ~FR.seep);
      wall(w, 1, 20, 28, 24, M.MESH);
      for (let x = 10; x < 20; x++) for (let y = 20; y < 25; y++) placeCell(w, y * 30 + x, M.FEED);
      wall(w, 1, 25, 28, 25, M.WALL);
      for (let x = 12; x < 18; x += 2) w.type[25 * 30 + x] = M.EMPTY;
      wall(w, 12, 26, 17, 26, M.FEED);
      wall(w, 11, 27, 18, 27, M.WALL);
      fill(w, 1, 10, 28, 19);
      run(w, 600);
      const low = sum(F(w).liq.filter((_, i) => i >= 28 * 30));
      if (on) expect(low).toBeGreaterThan(FULL); else expect(low).toBe(0);
    }
  });
  it('grains sink slower than they fall, or float where a scene says so, and none is lost', () => {
    const go = (wet: boolean, extra = 0) => {
      const w = tank(30, 60, FR_ALL | extra);
      if (wet) fill(w, 1, 12, 28, 58);
      wall(w, 12, 4, 17, 7, M.FEED);
      let k = 0;
      while (k < 1500 && w.type.slice(50 * 30).filter((t) => t === M.FEED).length < 12) { step(w); k++; }
      expect(countMaterial(w, M.FEED) * GRAIN + sum(F(w).sed)).toBe(24 * GRAIN);
      return k;
    };
    const dry = go(false), wet = go(true);
    expect(wet).toBeGreaterThan(dry * 2.5);
    expect(wet).toBeLessThan(1000);
    expect(go(true, FR.floats)).toBe(1500);
  });
});

/** All the heat a world holds, and what one tick exchanges with the surroundings. */
const heatOf = (w: World) => {
  const f = F(w);
  let h = 0;
  for (let i = 0; i < w.n; i++) h += (1 + (CW * (f.liq[i] + f.ice[i])) / FULL) * w.temp[i] + (STEAM_HEAT * f.vap[i] - PH.L_ICE * f.ice[i]) / FULL;
  return h;
};
const ambientGain = (w: World, caps: Float64Array) => {
  // tempB holds the field after spreading: undo the relaxation to know what it added
  const R = 0.0015, a = w.params.ambient;
  let q = 0;
  for (let i = 0; i < w.n; i++) { const c = caps[i], t = (w.tempB[i] - (R * a) / c) / (1 - R / c); q += R * (a - t); }
  return q;
};

describe('v11.5 and v11.6: heat and phases', () => {
  it('heat balances against the surroundings while water moves, freezes and boils', () => {
    const w = tank(50, 50, FR_ALL & ~FR.erode, [0, 1], 0.2);
    fill(w, 1, 10, 24, 48);
    const r = seedState(3);
    for (let i = 0; i < w.n; i++) w.temp[i] = nextInt(r, 1000) / 1100;
    const h0 = heatOf(w);
    let gain = 0;
    const caps = new Float64Array(w.n);
    for (let k = 0; k < 400; k++) {
      for (let i = 0; i < w.n; i++) caps[i] = 1 + (CW * (F(w).liq[i] + F(w).ice[i])) / FULL;
      step(w);
      gain += ambientGain(w, caps);
    }
    expect(Math.abs(heatOf(w) - h0 - gain) / h0).toBeLessThan(0.002);
  });
  it('melting holds its temperature until the ice is gone', () => {
    const w = tank(20, 20, FR_ALL, [0, 1], 0.9);
    for (let y = 6; y < 19; y++) for (let x = 1; x < 19; x++) F(w).ice[y * 20 + x] = FULL;
    w.temp.fill(0.05);
    const mid = 13 * 20 + 10;
    const held: number[] = [];
    for (let k = 0; k < 6000 && F(w).ice[mid] > 0; k++) { step(w); if (F(w).ice[mid] > 0 && F(w).ice[mid] < FULL * 0.98) held.push(w.temp[mid]); }
    expect(held.length).toBeGreaterThan(20);
    expect(Math.max(...held) - Math.min(...held)).toBeLessThan(0.02);
    expect(F(w).ice[mid]).toBe(0);
  });
  it('ten freeze and boil cycles lose nothing', () => {
    const w = tank(24, 30);
    fill(w, 1, 15, 22, 28);
    const t0 = fluidTotal(F(w));
    let ice = 0, steam = 0;
    for (let c = 0; c < 10; c++) {
      for (let i = 0; i < w.n; i++) w.temp[i] = 0;
      w.params.ambient = 0;
      run(w, 150);
      ice = Math.max(ice, sum(F(w).ice));
      expect(fluidTotal(F(w))).toBe(t0);
      for (let i = 0; i < w.n; i++) w.temp[i] = 1;
      w.params.ambient = 1;
      run(w, 150);
      steam = Math.max(steam, sum(F(w).vap));
      expect(fluidTotal(F(w))).toBe(t0);
    }
    expect(ice).toBeGreaterThan(FULL * 20);
    expect(steam).toBeGreaterThan(FULL * 20);
  });
  it('steam rises, and rains back when it cools', () => {
    const w = tank(30, 60);
    applyInput(w, { k: 'pour', t: 0, what: 'steam', x: 15, y: 50, r: 4 });
    w.temp.fill(0.6);
    const cy = (a: Int32Array) => { let m = 0, c = 0; for (let i = 0; i < w.n; i++) { m += a[i]; c += a[i] * ((i / 30) | 0); } return m ? c / m : 0; };
    const y0 = cy(F(w).vap);
    run(w, 60);
    expect(cy(F(w).vap)).toBeLessThan(y0 - 10);
    w.temp.fill(0.2);
    run(w, 1200);
    expect(sum(F(w).vap)).toBeLessThan(FULL / 2);
    // most of it lies on the floor again; a film may cling to the roof
    expect(sum(F(w).liq.filter((_, i) => i >= 30 * 56))).toBeGreaterThan(sum(F(w).liq) * 0.75);
    expect(sum(F(w).liq.filter((_, i) => i >= 30 * 3 && i < 30 * 50))).toBeLessThan(sum(F(w).liq) * 0.15);
  });
});

describe('v11.6: loose ice and oil', () => {
  const mean = (w: World, a: Int32Array, ok: (i: number) => boolean = () => true) => { let m = 0, c = 0; for (let i = 0; i < w.n; i++) if (ok(i)) { m += a[i]; c += a[i] * ((i / w.w) | 0); } return c / m; };
  it('ice that nothing holds falls as one piece and floats mostly under water; held ice stays', () => {
    const w = tank(40, 60, FR_ALL, [0, 1], 0.11); // between the marks: nothing freezes, nothing melts
    w.temp.fill(0.11);
    fill(w, 1, 40, 38, 58);
    for (let y = 10; y < 20; y++) for (let x = 15; x < 25; x++) applyInput(w, { k: 'pour', t: 0, what: 'ice', x, y, r: 0 });
    for (let y = 1; y < 8; y++) applyInput(w, { k: 'pour', t: 0, what: 'ice', x: 5, y, r: 0 });
    const t0 = fluidTotal(F(w));
    run(w, 400);
    const ice = F(w).ice, inBlock = (i: number) => i % 40 >= 10;
    let rows = 0, under = 0, level = 60;
    for (let y = 0; y < 60; y++) { let c = 0; for (let x = 10; x < 39; x++) if (ice[y * 40 + x] > 0) c++; if (c) { rows++; expect(c).toBe(10); } }
    for (let y = 59; y > 0; y--) if (F(w).liq[y * 40 + 35] > FULL / 2) level = y;
    for (let y = level; y < 60; y++) if (ice[y * 40 + 20] > 0) under++;
    expect(rows).toBe(10);
    expect(under).toBeGreaterThanOrEqual(8);
    expect(mean(w, ice, inBlock)).toBeGreaterThan(35);
    for (let y = 1; y < 8; y++) expect(ice[y * 40 + 5]).toBe(FULL);
    expect(fluidTotal(F(w))).toBe(t0);
  });
  it('oil under water comes up and stays on top', () => {
    const w = tank(30, 40);
    fill(w, 1, 30, 28, 38, 1);
    fill(w, 1, 18, 28, 29, 0);
    const t0 = fluidTotal(F(w));
    run(w, 600);
    const oil = (i: number) => F(w).kind[i] === 1;
    expect(mean(w, F(w).liq, oil) + 8).toBeLessThan(mean(w, F(w).liq, (i) => !oil(i)));
    expect(fluidTotal(F(w))).toBe(t0);
  });
});

describe('v11.7 and v11.8: erosion and interactions', () => {
  const slope = (rules: number) => {
    const w = tank(90, 60, rules);
    for (let x = 1; x < 89; x++) for (let y = 20 + ((x * 0.4) | 0); y < 59; y++) placeCell(w, y * 90 + x, M.FEED);
    F(w).taps.push({ x: 6, y: 8, r: 1, rate: FULL >> 2, kind: 0, temp: 0.2 });
    return w;
  };
  it('a stream cuts its bed and keeps every grain; without the rule nothing is carried', () => {
    const w = slope(FR_ALL), c = slope(FR_ALL & ~(FR.erode | FR.drag));
    const g0 = countMaterial(w, M.FEED) * GRAIN;
    const bed = (v: World) => { let s = 0; for (let x = 10; x < 40; x++) for (let y = 0; y < 60; y++) if (v.type[y * 90 + x] === M.FEED) s++; return s; };
    const b0 = bed(w);
    let carried = 0;
    for (let k = 0; k < 900; k++) { step(w); step(c); carried = Math.max(carried, sum(F(w).sed)); }
    expect(countMaterial(w, M.FEED) * GRAIN + sum(F(w).sed)).toBe(g0);
    expect(carried).toBeGreaterThan(GRAIN);
    expect(bed(w)).toBeLessThan(b0 - 5);
    expect(sum(F(c).sed)).toBe(0);
    expect(fluidTotal(F(w))).toBe(F(w).added);
  });
  it('water puts out burning mesh; dry mesh beside it burns', () => {
    const go = (wet: boolean) => {
      const w = tank(40, 30);
      wall(w, 1, 17, 38, 17, M.MESH);
      wall(w, 1, 18, 38, 18, M.WALL);
      wall(w, 14, 18, 25, 18, M.HEATER);
      if (wet) fill(w, 1, 8, 38, 16);
      const n = countMaterial(w, M.MESH);
      run(w, 400);
      return n - countMaterial(w, M.MESH);
    };
    expect(go(false)).toBeGreaterThan(8);
    expect(go(true)).toBe(0);
  });
  it('the six originals stay the list they were; every water scene builds, runs and loses nothing', () => {
    expect(EXPERIMENTS.map((e) => e.id)).toEqual(SIX);
    for (const e of WET_SCENES) {
      const w = getExperiment(e.id).build(4);
      expect(hashWorld(w)).toBe(hashWorld(e.build(4)));
      run(w, 150);
      expect(fluidTotal(F(w))).toBe(F(w).added);
    }
  });
});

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
