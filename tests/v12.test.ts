import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import wetPins from './fixtures-v12-wet.json';
import { createWorld, cloneWorld, type World } from '../src/sim/world';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { placeCell, applyInput } from '../src/sim/inputs';
import { EXPERIMENTS, WET_SCENES, getExperiment } from '../src/sim/experiments';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { hashWorld } from '../src/sim/hash';
import { Engine } from '../src/sim/engine';
import { makeSave, parseSave } from '../src/sim/serialize';
import { createFluid, DAMP_GROUND, FR_ALL, FULL, LIQUID, PORE, type Fluid } from '../src/sim/fluid';
import { createPlants, cutPlants, feedSoil, GENES, leafArea, NF, NK, nutrientTotal, plantStats, PR, PR_ALL, PS, sow, SPECIES, waterTotal, type Plants } from '../src/sim/plants';
import { nextInt, seedState } from '../src/sim/rng';

const F = (w: World): Fluid => w.ext!.fluid!;
const P = (w: World): Plants => w.ext!.plants!;
const run = (w: World, n: number) => { for (let i = 0; i < n; i++) step(w); };
const KIN = { GRASS: 0, FERN: 1, FLOWER: 2, TREE: 3, VINE: 4, LILY: 5 };
interface Plot { W?: number; H?: number; seed?: number; rules?: number; top?: number; table?: number; damp?: number | ((x: number, y: number) => number); rich?: number; ambient?: number; mutation?: number }
/** A walled box with level ground from row `top` down. */
function plot(o: Plot = {}): World {
  const { W = 64, H = 120, seed = 1, rules = PR_ALL, top = 80, table = 110, damp = DAMP_GROUND, rich = 1500, ambient = 0.2, mutation = 0 } = o;
  const w = createWorld(seed, W, H, { gx: 0, gy: 1, mutation, ambient });
  const f = createFluid(w.n, H, seed, FR_ALL), p = createPlants(w.n, seed, rules);
  w.ext = { fluid: f, plants: p };
  for (let x = 0; x < W; x++) { placeCell(w, x, M.WALL); placeCell(w, (H - 1) * W + x, M.WALL); }
  for (let y = 0; y < H; y++) { placeCell(w, y * W, M.WALL); placeCell(w, y * W + W - 1, M.WALL); }
  for (let y = top; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x, m = y >= table ? PORE : typeof damp === 'number' ? damp : damp(x, y);
    placeCell(w, i, M.FEED);
    if (m > 0) { f.liq[i] = m; f.kind[i] = LIQUID.WATER; f.added += m; }
  }
  if (rich > 0) feedSoil(w, p, 1, top, W - 2, H - 2, rich);
  return w;
}
const grown = (o: Plot, seeds: [number, number][], ticks: number, before?: (w: World) => void): World => {
  const w = plot(o);
  for (const [k, x] of seeds) sow(w, P(w), k, x, (o.top ?? 80) - 1);
  before?.(w);
  run(w, ticks);
  return w;
};
const nodes = (w: World, kind: number, who = -1): number[] => { const p = P(w), a: number[] = []; for (let i = 0; i < p.n; i++) if (p.kind[i] === kind && (who < 0 || p.who[i] === who)) a.push(i); return a; };
const leaves = (w: World, who = -1): number => nodes(w, NK.STEM, who).reduce((t, i) => t + leafArea(P(w).leaf[i]) / 16, 0);
const height = (w: World, top = 80, who = -1): number => nodes(w, NK.STEM, who).reduce((t, i) => Math.max(t, top - P(w).y[i] / 64), 0);
const exact = (w: World) => { expect(waterTotal(w)).toBe(F(w).added); expect(nutrientTotal(P(w))).toBe(P(w).given); };
const mean = (a: number[]): number => a.reduce((t, v) => t + v, 0) / Math.max(1, a.length);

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

describe('v12.2: growth and branching', () => {
  it('a seed opens its first leaf within 300 ticks; in the dark, or with the rule off, it does not grow up', () => {
    const w = grown({}, [[KIN.FLOWER, 32]], 300);
    expect(leaves(w)).toBeGreaterThan(0);
    const off = grown({ rules: PR_ALL & ~PR.grow }, [[KIN.FLOWER, 32]], 300);
    expect(leaves(off)).toBe(0);
    const lit = grown({}, [[KIN.FLOWER, 32]], 2400);
    const dark = grown({}, [[KIN.FLOWER, 32]], 2400, (v) => { for (let x = 1; x < 63; x++) placeCell(v, 20 * 64 + x, M.WALL); });
    expect(leaves(lit)).toBeGreaterThan(20);
    expect(leaves(dark)).toBeLessThan(leaves(lit) / 10);
  }, 60000);
  it('a tree passes 60 cells within 3,600 ticks and branches; grass does not branch', () => {
    const t = grown({ W: 96, H: 176, top: 130, table: 160 }, [[KIN.TREE, 48]], 3600);
    expect(height(t, 130)).toBeGreaterThan(60);
    expect(nodes(t, NK.STEM).filter((i) => P(t).ord[i] > 0).length).toBeGreaterThan(20);
    const g = grown({}, [[KIN.GRASS, 32]], 2000);
    expect(nodes(g, NK.STEM).filter((i) => P(g).ord[i] > 0).length).toBe(0);
    expect(nodes(g, NK.STEM).filter((i) => P(g).form[i] & NF.TILLER).length).toBeGreaterThan(2);
  }, 60000);
  it('light from one side draws the tip to that side; the other side mirrors it', () => {
    const lean = (sun: number): number => mean([1, 2, 3].map((seed) => {
      const w = grown({ seed, W: 96, H: 140, top: 100, table: 130 }, [[KIN.TREE, 48]], 2000, (v) => { P(v).sun = sun; });
      const s = nodes(w, NK.STEM).filter((i) => P(w).ord[i] === 0), hi = s.reduce((a, i) => (P(w).y[i] < P(w).y[a] ? i : a), s[0]);
      return P(w).x[hi] / 64 - 48.5;
    }));
    const l = lean(8), r = lean(-8), m = lean(0);
    expect(l).toBeLessThan(-4);
    expect(r).toBeGreaterThan(4);
    expect(Math.abs(m)).toBeLessThan(Math.min(-l, r));
  }, 60000);
  it('a cut stem grows again from a bud below the cut; with every node gone it does not', () => {
    const w = grown({}, [[KIN.FLOWER, 32]], 1500), h = height(w);
    cutPlants(w, P(w), 32, Math.round(80 - h * 0.7), 4, false);
    for (let x = 1; x < 63; x += 5) for (let y = 30; y < 80 - h * 0.45; y += 5) cutPlants(w, P(w), x, y, 4, false);
    const low = height(w);
    exact(w);
    expect(low).toBeLessThan(h * 0.6);
    run(w, 1200);
    expect(height(w)).toBeGreaterThan(low + 4);
    for (let x = 1; x < 64; x += 5) for (let y = 30; y < 120; y += 5) cutPlants(w, P(w), x, y, 5, false);
    run(w, 400);
    expect(plantStats(P(w)).plants).toBe(0);
    exact(w);
  }, 60000);
});

describe('v12.3: roots', () => {
  it('most new root grows into the wet half of the ground; with both halves alike it does not take a side', () => {
    const share = (wetSide: boolean): number => mean([1, 2, 3, 4].map((seed) => {
      const w = grown({ seed, table: 999, damp: wetSide ? (x) => (x >= 32 ? DAMP_GROUND : x >= 28 ? PORE >> 4 : 0) : DAMP_GROUND }, [[KIN.FLOWER, 31]], 1500);
      const r = nodes(w, NK.ROOT), right = r.filter((i) => P(w).x[i] >= 31.5 * 64).length;
      return right / Math.max(1, r.length);
    }));
    const wet = share(true), even = share(false);
    expect(wet).toBeGreaterThan(0.6);
    expect(Math.abs(even - 0.5)).toBeLessThan(wet - 0.5);
  }, 60000);
  it('without roots a plant dries out; with them it drinks', () => {
    const on = grown({}, [[KIN.FLOWER, 32]], 2000), off = grown({ rules: PR_ALL & ~PR.root }, [[KIN.FLOWER, 32]], 2000);
    expect(leaves(on)).toBeGreaterThan(20);
    expect(leaves(off)).toBeLessThan(leaves(on) / 5);
    exact(off);
  }, 60000);
  it('roots hold the grains of a bank that water washes', () => {
    // a slope under a spring, with and without roots in it: grains that left their place
    const moved = (green: boolean, rules = PR_ALL): number => {
      const w = plot({ W: 64, H: 90, top: 999, rich: 0, rules }), f = F(w);
      for (let x = 1; x < 63; x++) for (let y = 40 + Math.floor(x * 0.55); y < 89; y++) { const i = y * 64 + x; placeCell(w, i, M.FEED); f.liq[i] = DAMP_GROUND; f.added += DAMP_GROUND; }
      feedSoil(w, P(w), 1, 40, 62, 88, 1500);
      if (green) for (let x = 4; x < 60; x += 5) sow(w, P(w), KIN.GRASS, x, 39 + Math.floor(x * 0.55));
      run(w, 1500);
      const was = w.type.slice();
      for (let k = 0; k < 700; k++) { for (let x = 2; x < 5; x++) applyInput(w, { k: 'pour', what: 'water', x, y: 30, r: 0, t: 0 }); step(w); }
      let n = 0;
      for (let i = 0; i < w.n; i++) if (was[i] === M.FEED && w.type[i] !== M.FEED) n++;
      exact(w);
      return n;
    };
    const bare = moved(false), held = moved(true);
    expect(bare).toBeGreaterThan(20);
    expect(held).toBeLessThan(bare / 2);
  }, 90000);
});

describe('v12.4: nutrients', () => {
  it('poor ground grows a smaller plant; with the rule off the ground makes no difference', () => {
    const rich = grown({ rich: 1800 }, [[KIN.FLOWER, 32]], 2400), poor = grown({ rich: 1 }, [[KIN.FLOWER, 32]], 2400);
    expect(leaves(poor)).toBeLessThan(leaves(rich) * 0.6);
    const a = grown({ rich: 1800, rules: PR_ALL & ~PR.carry }, [[KIN.FLOWER, 32]], 1200), b = grown({ rich: 1, rules: PR_ALL & ~PR.carry }, [[KIN.FLOWER, 32]], 1200);
    expect(Math.abs(leaves(a) - leaves(b))).toBeLessThan(leaves(a) * 0.5);
    exact(rich); exact(poor);
  }, 60000);
  it('the ground round the roots is drawn down, and dead plants give back all they took', () => {
    const w = grown({}, [[KIN.TREE, 32]], 2400), p = P(w);
    let held = 0;
    for (let i = 0; i < p.n; i++) held += p.nut[i];
    expect(held).toBeGreaterThan(2000);
    for (let x = 1; x < 64; x += 5) for (let y = 10; y < 120; y += 5) cutPlants(w, p, x, y, 5, false);
    expect(p.n).toBe(0);
    exact(w);
    let ground = 0;
    for (let i = 0; i < w.n; i++) ground += p.soil[i] + p.lit[i];
    for (let k = 0; k < p.st.length; k++) ground += p.sn[k];
    expect(ground).toBe(p.given);
  }, 60000);
});

describe('v12.5: adapting', () => {
  it('in the shade a plant is taller for its girth; with the rule off less so', () => {
    const slender = (shade: boolean, rules: number): number => mean([1, 2, 3].map((seed) => {
      const w = grown({ seed, rules }, [[KIN.FLOWER, 32]], 1100, (v) => { if (shade) for (let x = 1; x < 63; x++) { placeCell(v, 20 * 64 + x, M.MESH); placeCell(v, 21 * 64 + x, M.MESH); } });
      const main = nodes(w, NK.STEM).filter((i) => P(w).ord[i] === 0 && P(w).par[i] >= 0);
      return height(w) / mean(main.map((i) => P(w).gir[i] / 64));
    }));
    const on = slender(true, PR_ALL) / slender(false, PR_ALL), off = slender(true, PR_ALL & ~PR.adapt) / slender(false, PR_ALL & ~PR.adapt);
    expect(on).toBeGreaterThan(1.15);
    expect(on).toBeGreaterThan(off);
  }, 60000);
  it('cold hardens: a plant kept cool lives through a frost that kills one kept warm', () => {
    const after = (ambient: number, rules = PR_ALL): number => {
      const w = grown({ ambient }, [[KIN.FLOWER, 32]], 1200);
      P(w).rules = rules;
      w.params.ambient = 0.03;
      for (let t = 0; t < 400; t++) { w.temp.fill(0.03); step(w); }
      return leaves(w);
    };
    const warm = after(0.25), cool = after(0.13);
    expect(cool).toBeGreaterThan(warm);
  }, 60000);
});

describe('v12.6: seeds', () => {
  it('a plant flowers, sets seed and has grown children within 6,000 ticks; with the rule off it stays alone', () => {
    const w = grown({ W: 96 }, [[KIN.FLOWER, 48]], 6000);
    const s = plantStats(P(w));
    expect(s.oldest).toBeGreaterThan(0);
    exact(w);
    const off = grown({ W: 96, rules: PR_ALL & ~PR.seed }, [[KIN.FLOWER, 48]], 4000);
    expect(plantStats(P(off)).plants).toBeLessThanOrEqual(1);
    expect(nodes(off, NK.FLOWER).length).toBe(0);
  }, 90000);
  it('without mutation a child of one plant has its genes; with it some change', () => {
    const genes = (mutation: number): number => {
      const w = plot({ W: 96, mutation });
      sow(w, P(w), KIN.FLOWER, 48, 79);
      let diff = 0, kids = 0;
      const seen = new Set<string>();
      for (let t = 0; t < 4500; t++) {
        step(w);
        if (t % 50) continue;
        const p = P(w);
        for (let k = 0; k < p.st.length; k++) if (p.st[k] !== PS.NONE && p.gen[k] > 0) {
          const g = Array.from(p.gene.subarray(k * GENES, (k + 1) * GENES)).join();
          kids++;
          if (!seen.has(g)) { seen.add(g); if (g !== SPECIES[KIN.FLOWER].genes.join()) diff++; }
        }
      }
      expect(kids).toBeGreaterThan(0);
      return diff;
    };
    expect(genes(0)).toBe(0);
    expect(genes(120)).toBeGreaterThan(0);
  }, 90000);
});

describe('v12.7: competition', () => {
  it('close together each plant keeps under three quarters of the leaf it has alone; with the rule off the crowd costs less', () => {
    const ratio = (rules: number): number => {
      const alone = mean([1, 2].map((seed) => leaves(grown({ seed, W: 96, rules, rich: 700 }, [[KIN.FLOWER, 48]], 2000))));
      const crowd = mean([1, 2].map((seed) => leaves(grown({ seed, W: 96, rules, rich: 700 }, [[KIN.FLOWER, 42], [KIN.FLOWER, 45], [KIN.FLOWER, 48], [KIN.FLOWER, 51], [KIN.FLOWER, 54]], 2000)) / 5));
      return crowd / alone;
    };
    const on = ratio(PR_ALL & ~PR.seed), off = ratio(PR_ALL & ~PR.seed & ~PR.compete);
    expect(on).toBeLessThan(0.75);
    expect(off).toBeGreaterThan(on);
  }, 90000);
});

describe('v12.8: the closed case', () => {
  it('what leaves give off comes back as water; with the rule off it stays in the air', () => {
    const w = getExperiment('terrarium').build(1);
    run(w, 3000);
    exact(w);
    const on = P(w).air;
    const v = getExperiment('terrarium').build(1);
    P(v).rules &= ~PR.cycle;
    run(v, 3000);
    exact(v);
    expect(P(v).air).toBeGreaterThan(on * 4);
    expect(on).toBeLessThan(40 * FULL);
  }, 90000);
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
