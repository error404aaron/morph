/**
 * v12 plants: a layer of living graphs beside v11's water (`world.ext.plants`, only ever together with `world.ext.fluid`).
 *
 * A plant is a tree of short segments (nodes) that starts at its collar, the point where shoot and root meet. Each node holds
 * whole amounts of water, sugar and nutrients. A child always has a higher number than its parent, so one loop down the
 * list and one loop up it carry sap through every plant within a step.
 *
 * Everything is integers, angles come from a table, and the layer has a generator of its own: a world without plants never
 * reaches this file, and neither matter's nor water's random sequence is touched. Water only moves between the liquid
 * layer, plants, seeds and the air; nutrients only between the ground, litter, plants and seeds. Both totals are exact.
 * Sugar is made from light and is used up.
 */
import { LV } from './life';
import { M } from './materials';
import { chance, nextInt, nextU32, seedState } from './rng';
import type { World } from './world';
import { drynessOf, envWater, EV, seasonWarmth, slantOf, SNOW, sunOf, windOf, winters, type Env } from './env';
import { DAMP_GROUND, fluidTotal, FULL, LIQUID, PORE, type Fluid } from './fluid';

export const MAX_NODES = 4096;
export const MAX_PLANTS = 160;
/** Node positions are in 1/64 cell. */
export const U = 64;
/** Plants move on every 4th tick. */
export const EVERY = 4;

export const NK = { STEM: 1, ROOT: 2, FLOWER: 3 } as const;
/** Node marks. */
export const NF = {
  TIP: 1, // still growing at its end
  BUD: 2, // may start a side branch
  SIDE: 4, // leaf on the right-hand side
  BARE: 8, // has dropped its leaf
  TILLER: 16, // first segment of a shoot from the collar
  FLOAT: 32, // leaf that lies on the water
} as const;
export const PS = { NONE: 0, SEED: 1, GROWING: 2 } as const;

/** Rules, one switch each, stored with the scene. */
export const PR = { grow: 1, root: 2, carry: 4, adapt: 8, seed: 16, compete: 32, cycle: 64, niche: 128, rare: 256 } as const;
/** Every rule v12 had. Saves keep the rules they were made with. */
export const PR_V12 = 127;
export const PR_ALL = 511;
export const PR_KNOWN = 511;

// ---- genome: 16 bytes ----
export const GENES = 16;
export const G = { HUE: 0, LEAF: 1, SHAPE: 2, STEP: 3, ANGLE: 4, APEX: 5, WOOD: 6, LEAN: 7, ROOT: 8, WARM: 9, THIRST: 10, SEED: 11, TUFT: 12, FLOAT: 13, PETAL: 14, PALE: 15 } as const;
export interface Species {
  name: string;
  genes: number[];
}
//                                     HUE LEAF SHAP STEP ANGL APEX WOOD LEAN ROOT WARM THIR SEED TUFT FLOT PETL PALE
export const SPECIES: Species[] = [
  { name: 'Grass', genes: /*  */ [90, 190, 20, 30, 28, 250, 8, 70, 60, 110, 120, 200, 200, 0, 20, 120] },
  { name: 'Fern', genes: /*   */ [110, 70, 200, 60, 120, 250, 34, 150, 70, 90, 150, 90, 150, 0, 0, 60] },
  { name: 'Flower', genes: /* */ [100, 110, 120, 105, 110, 40, 44, 60, 110, 130, 130, 120, 60, 0, 220, 90] },
  { name: 'Tree', genes: /*   */ [80, 100, 110, 130, 130, 20, 160, 40, 170, 120, 140, 60, 0, 0, 130, 40] },
  { name: 'Vine', genes: /*   */ [120, 90, 150, 120, 130, 70, 110, 235, 90, 140, 120, 90, 90, 0, 170, 70] },
  { name: 'Lily', genes: /*   */ [100, 170, 150, 150, 90, 255, 60, 30, 80, 130, 160, 40, 130, 220, 250, 80] },
];

// prettier-ignore
const QUARTER = [0, 25, 50, 75, 100, 125, 150, 175, 200, 224, 249, 273, 297, 321, 345, 369, 392, 415, 438, 460, 483, 505, 526, 548, 569, 590, 610, 630, 650, 669, 688, 706, 724, 742, 759, 775, 792, 807, 822, 837, 851, 865, 878, 891, 903, 915, 926, 936, 946, 955, 964, 972, 980, 987, 993, 999, 1004, 1009, 1013, 1016, 1019, 1021, 1023, 1024, 1024];
/** 1024 x cosine and sine for 256 directions: 0 right, 64 down the screen, 128 left, 192 up. */
export const COS = new Int16Array(256);
export const SIN = new Int16Array(256);
for (let a = 0; a < 256; a++) {
  const k = a & 63, q = a >> 6;
  const s = QUARTER[k], c = QUARTER[64 - k];
  SIN[a] = q === 0 ? s : q === 1 ? c : q === 2 ? -s : -c;
  COS[a] = q === 0 ? c : q === 1 ? -s : q === 2 ? -c : s;
}

export interface Plants {
  rules: number;
  /** Where the light comes from: 0 straight above, up to 8 from the left, down to -8 from the right. */
  sun: number;
  /** Last row of a lid: light comes through it and dew drips from it. 0 when the scene is open. */
  roof: number;
  // nodes
  n: number;
  x: Int16Array;
  y: Int16Array;
  par: Int16Array;
  who: Uint8Array;
  kind: Uint8Array;
  dir: Uint8Array;
  len: Uint8Array; // how far this segment has grown, 255 = all of it; how open a flower is
  form: Uint8Array;
  ord: Uint8Array; // 0 main axis, 1 its branches ...
  idx: Uint8Array; // segment number along its axis
  rnd: Uint8Array; // for the drawing only
  ill: Uint8Array;
  leaf: Uint8Array; // leaf length now, 1/16 cell
  big: Uint8Array; // leaf length when grown
  age: Uint16Array;
  gir: Uint16Array; // radius, 1/64 cell
  wat: Int32Array;
  sug: Int32Array;
  nut: Int32Array;
  // plants and seeds
  st: Uint8Array;
  gene: Uint8Array;
  kin: Uint8Array; // the kind it descends from
  gen: Uint8Array;
  hard: Uint8Array; // how used to cold it is
  made: Uint8Array; // shoots started at the collar
  kids: Uint8Array; // seeds set
  wait: Uint16Array;
  old: Int32Array;
  sx: Int16Array;
  sy: Int16Array;
  sw: Int32Array; // what a seed carries: water, sugar, nutrients
  ss: Int32Array;
  sn: Int32Array;
  // ground and air
  soil: Int32Array;
  lit: Int32Array;
  air: number;
  /** Nutrients put in minus taken out by tools and scenes. */
  given: number;
  rng: Uint32Array;
  // ---- worked out again whenever it is needed, not state ----
  light: Uint16Array;
  cov: Uint16Array;
  /** Roots in each cell: a pure function of the nodes, kept up to date for the rule that holds grains. */
  roots: Uint8Array;
  beam: Uint16Array;
  area: Int32Array;
  near: Uint8Array; // segments to the nearest living tip above
  aim: Uint16Array; // the girth what hangs on it calls for
  green: Int32Array; // leaf area on and above a node
  rU: Int32Array; rV: Int32Array; rS: Int32Array; rW: Int32Array; rN: Int32Array; // wanted from the parent
  cU: Float64Array; cV: Float64Array; cS: Float64Array; cW: Float64Array; cN: Float64Array; // wanted by the children
  aS: Int32Array; aW: Int32Array; aN: Int32Array; // what it can hand out
  own: Int32Array; // sugar it keeps for itself
  dead: Uint8Array;
  map: Int16Array;
  col: Int16Array; // node number of each plant's collar
  needy: Uint8Array; // short of water or nutrients: its root tips are fed before its leaves
  share: Uint8Array; // how the sugar is split between root and shoot
  many: Uint16Array; // nodes each plant has, and how many of them are roots
  under: Uint16Array;
  tips: Uint16Array; // growing tips of its shoots, and of its roots
  dips: Uint16Array;
  /** v13 niches: living parts of each kind in each stretch of 8 columns, and how well each plant's spot suits it (256 = fully). */
  crowd: Uint16Array;
  suit: Uint16Array;
  /** v14: living plants of each kind, then plants and seeds together. Counted anew every step. */
  kinds: Uint16Array;
  /** Leaf area on and above a node once its buds have opened. */
  buds: Int32Array;
}

export const NODE_ARRAYS = ['x', 'y', 'par', 'who', 'kind', 'dir', 'len', 'form', 'ord', 'idx', 'rnd', 'ill', 'leaf', 'big', 'age', 'gir', 'wat', 'sug', 'nut'] as const;
export const PLANT_ARRAYS = ['st', 'gene', 'kin', 'gen', 'hard', 'made', 'kids', 'wait', 'old', 'sx', 'sy', 'sw', 'ss', 'sn'] as const;
export const GROUND_ARRAYS = ['soil', 'lit'] as const;

/** Stretches of 8 columns that crowding is counted in. */
const CROWD_W = 64;

export function createPlants(cells: number, seed: number, rules = PR_ALL): Plants {
  const N = MAX_NODES, P = MAX_PLANTS;
  return {
    rules, sun: 0, roof: 0, n: 0,
    x: new Int16Array(N), y: new Int16Array(N), par: new Int16Array(N), who: new Uint8Array(N), kind: new Uint8Array(N), dir: new Uint8Array(N),
    len: new Uint8Array(N), form: new Uint8Array(N), ord: new Uint8Array(N), idx: new Uint8Array(N), rnd: new Uint8Array(N), ill: new Uint8Array(N),
    leaf: new Uint8Array(N), big: new Uint8Array(N), age: new Uint16Array(N), gir: new Uint16Array(N),
    wat: new Int32Array(N), sug: new Int32Array(N), nut: new Int32Array(N),
    st: new Uint8Array(P), gene: new Uint8Array(P * GENES), kin: new Uint8Array(P), gen: new Uint8Array(P), hard: new Uint8Array(P), made: new Uint8Array(P),
    kids: new Uint8Array(P), wait: new Uint16Array(P), old: new Int32Array(P), sx: new Int16Array(P), sy: new Int16Array(P),
    sw: new Int32Array(P), ss: new Int32Array(P), sn: new Int32Array(P),
    soil: new Int32Array(cells), lit: new Int32Array(cells), air: 0, given: 0,
    rng: seedState((seed ^ 0x2c1b3c6d) >>> 0),
    light: new Uint16Array(cells), cov: new Uint16Array(cells), roots: new Uint8Array(cells), beam: new Uint16Array(1024),
    area: new Int32Array(N), near: new Uint8Array(N), green: new Int32Array(N), aim: new Uint16Array(N),
    rU: new Int32Array(N), rV: new Int32Array(N), rS: new Int32Array(N), rW: new Int32Array(N), rN: new Int32Array(N), cU: new Float64Array(N), cV: new Float64Array(N), cS: new Float64Array(N), cW: new Float64Array(N), cN: new Float64Array(N),
    aS: new Int32Array(N), own: new Int32Array(N), aW: new Int32Array(N), aN: new Int32Array(N), dead: new Uint8Array(N), map: new Int16Array(N), col: new Int16Array(P), share: new Uint8Array(P), needy: new Uint8Array(P), many: new Uint16Array(P), under: new Uint16Array(P), tips: new Uint16Array(P), dips: new Uint16Array(P),
    crowd: new Uint16Array(CROWD_W * 8), suit: new Uint16Array(P), kinds: new Uint16Array(512), buds: new Int32Array(N),
  };
}

export function copyPlants(dst: Plants, src: Plants): void {
  dst.rules = src.rules;
  dst.sun = src.sun;
  dst.roof = src.roof;
  dst.n = src.n;
  for (const k of NODE_ARRAYS) dst[k].set(src[k]);
  for (const k of PLANT_ARRAYS) dst[k].set(src[k]);
  for (const k of GROUND_ARRAYS) dst[k].set(src[k]);
  dst.air = src.air;
  dst.given = src.given;
  dst.rng.set(src.rng);
  dst.roots.set(src.roots);
}
export function clonePlants(src: Plants): Plants {
  const p = createPlants(src.soil.length, 0, src.rules);
  copyPlants(p, src);
  return p;
}

// ---------- totals ----------
/** Water in plants, seeds and the air. With the liquid layer's own total this equals what was ever added. */
export function plantWater(p: Plants): number {
  let t = p.air;
  for (let i = 0; i < p.n; i++) t += p.wat[i];
  for (let k = 0; k < MAX_PLANTS; k++) t += p.sw[k];
  return t;
}
export function nutrientTotal(p: Plants): number {
  let t = 0;
  for (let i = 0; i < p.soil.length; i++) t += p.soil[i] + p.lit[i];
  for (let i = 0; i < p.n; i++) t += p.nut[i];
  for (let k = 0; k < MAX_PLANTS; k++) t += p.sn[k];
  return t;
}
/** All water in a world, in any layer and state. */
export function waterTotal(w: World): number {
  const e = w.ext;
  return (e?.fluid ? fluidTotal(e.fluid) : 0) + (e?.plants ? plantWater(e.plants) : 0) + (e?.env ? envWater(e.env) : 0);
}

// ---------- what the genes mean ----------
const gen = (p: Plants, k: number, g: number): number => p.gene[k * GENES + g];
export const leafMax = (g: number): number => 24 + ((g * 11) >> 4); // 1.5 to 12 cells, in 1/16
export const segLen = (g: number): number => 40 + ((g * 5) >> 3); // 0.6 to 3 cells, in 1/64
export const branchAngle = (g: number): number => 12 + (g >> 2);
const tallest = (g: number): number => 4 + ((g * 3) >> 4); // segments on the main axis
const orders = (g: number): number => (g < 40 ? 0 : g < 120 ? 1 : 2);
/** Steps a plant lives; a second is 15 of them. */
export const lifeOf = (g: number): number => 900 + ((g * g) >> 2);
const LEAF_LIFE = 700;
/** Leaf area in 1/16 cell. */
export const leafArea = (leaf: number): number => ((leaf * leaf) / 48) | 0;

const S_SEG = 420; // sugar for one segment
const N_SEG = 40;
const S_LEAF = 7; // for each 1/16 cell of leaf
const N_LEAF = 3;
const W0 = FULL >> 7; // water a bare segment likes to hold
const W_LEAF = FULL >> 11; // and for each 1/16 cell of leaf
const DRINK = FULL >> 7; // most water a young root takes from one cell in a step
const PIPE_S = 3, PIPE_W = 260, PIPE_N = 2; // carried in a step for each unit of radius squared
export const SEED_WATER = FULL >> 4;
export const SEED_FOOD = 7200;
export const SEED_NUT = 900;

const seedsOf = (p: Plants, k: number): number => 1 + (gen(p, k, G.SEED) >> 6);
const seedFood = (p: Plants, k: number): number => 3000 + gen(p, k, G.WOOD) * 16;

/** A water plant that has no leaf on the surface yet: everything goes into the stalk. */
const young = (p: Plants, k: number): boolean => gen(p, k, G.FLOAT) > 128 && p.old[k] < 400 && p.under[k] > 2 && p.made[k] < 2;

const keepW = (p: Plants, i: number): number =>
  W0 + p.gir[i] * 64 + (p.kind[i] === NK.STEM && !(p.form[i] & NF.TIP) ? leafArea(p.big[i] > p.leaf[i] ? p.leaf[i] + 8 : p.leaf[i]) * W_LEAF : p.kind[i] === NK.FLOWER && p.len[i] === 255 ? SEED_WATER * seedsOf(p, p.who[i]) : 0);

const cellOf = (w: World, x: number, y: number): number => {
  const cx = x >> 6, cy = y >> 6;
  return cx < 0 || cy < 0 || cx >= w.w || cy >= w.h ? -1 : cy * w.w + cx;
};

// ---------- a step ----------
export function stepPlants(w: World, p: Plants): void {
  const f = w.ext!.fluid!;
  const phase = w.tick & (EVERY - 1);
  if (phase === 2) {
    if (p.given > 0) ground(w, f, p); // an empty layer changes nothing
    return;
  }
  if (phase !== 0) return;
  let any = false;
  for (let k = 0; k < MAX_PLANTS; k++) if (p.st[k] !== PS.NONE) { any = true; break; }
  if (any) {
    if (p.rules & PR.rare) {
      p.kinds.fill(0);
      for (let k = 0; k < MAX_PLANTS; k++) if (p.st[k] !== PS.NONE) { p.kinds[256 + p.kin[k]]++; if (p.st[k] === PS.GROWING) p.kinds[p.kin[k]]++; }
    }
    shine(w, f, p);
    for (let k = 0; k < MAX_PLANTS; k++) if (p.st[k] === PS.SEED) moveSeed(w, f, p, k);
    if (p.rules & PR.grow) {
      live(w, f, p);
      const e = w.ext!.env;
      carry(p, e && e.rules & EV.day ? 60 : 0); // v13: something put by for the night
      grow(w, f, p);
    }
    mapRoots(w, p);
  }
  if (p.air > 0 && p.rules & PR.cycle) dew(w, f, p);
  if (w.ext!.env) w.ext!.env.known = false;
}

/** Light comes down row by row and is dimmed by what it passes. Worked out on the spot each step, so it is never state. */
function shine(w: World, f: Fluid, p: Plants): void {
  const { light, cov, beam } = p;
  const { type } = w;
  const W = w.w, H = w.h;
  cov.fill(0);
  if (p.rules & PR.compete) {
    for (let i = 0; i < p.n; i++) {
      const l = p.leaf[i];
      if (l < 8 || p.kind[i] !== NK.STEM) continue;
      const a = leafDir(p, i), r = l << 2; // 1/16 to 1/64 cell
      const each = leafArea(l) / 3 | 0;
      for (let k = 1; k < 4; k++) {
        const j = cellOf(w, p.x[i] + ((COS[a] * r * k) >> 12), p.y[i] + ((SIN[a] * r * k) >> 12));
        if (j >= 0) cov[j] += each;
      }
    }
  }
  const e = w.ext!.env, snow = e && e.anySnow ? e.snow : null;
  const s = e && e.rules & EV.day ? slantOf(e) : p.sun, a = 2 + (s > 0 ? s : 0), c = 2 + (s < 0 ? -s : 0), b = 16 - a - c;
  const FULL_L = 65280;
  for (let x = 0; x < W; x++) { light[x] = FULL_L; beam[x] = FULL_L; }
  for (let y = 1; y < H; y++) {
    let left = FULL_L; // the beam above and to the left, before this row replaces it
    for (let x = 0, i = y * W; x < W; x++, i++) {
      const up = beam[x], right = x < W - 1 ? beam[x + 1] : FULL_L;
      let l = (a * left + b * up + c * right) >> 4;
      left = up;
      light[i] = l;
      if (x === 0 || x === W - 1) { beam[x] = FULL_L; continue; } // the frame lets light in
      const t = type[i];
      if (y <= p.roof) { beam[x] = l; continue; } // a lid with lamps in it
      if (t !== M.EMPTY) l = t === M.MESH || t === M.REPLICATOR ? l >> 1 : t === M.CRYSTAL ? l - (l >> 3) : 0;
      else if ((f.liq[i] | f.ice[i]) !== 0) l -= f.liq[i] + f.ice[i] > FULL >> 1 ? l >> 6 : l >> 8;
      if (snow !== null && snow[i] > SNOW >> 1) l -= l >> 3;
      if (cov[i] !== 0) l = Math.floor((l * 160) / (160 + cov[i]));
      beam[x] = l;
    }
  }
}

/** Direction a leaf points in. */
export function leafDir(p: Plants, i: number): number {
  if (p.form[i] & NF.FLOAT) return p.form[i] & NF.SIDE ? 0 : 128;
  const g = p.gene[p.who[i] * GENES + G.ANGLE];
  const a = 14 + (g >> 2);
  return (p.dir[i] + (p.form[i] & NF.SIDE ? a : -a)) & 255;
}

/** Drinking, sugar making, upkeep and stress, node by node. */
function live(w: World, f: Fluid, p: Plants): void {
  const { rules } = p;
  const carryOn = (rules & PR.carry) !== 0;
  p.many.fill(0);
  p.under.fill(0);
  p.tips.fill(0);
  p.dips.fill(0);
  for (let i = 0; i < p.n; i++) {
    p.many[p.who[i]]++;
    if (p.kind[i] === NK.ROOT) p.under[p.who[i]]++;
    if (p.form[i] & NF.TIP) (p.kind[i] === NK.ROOT ? p.dips : p.tips)[p.who[i]]++;
    if (p.par[i] < 0) p.col[p.who[i]] = i;
  }
  const e = w.ext!.env;
  const niche = (rules & PR.niche) !== 0;
  // v14: with selection off every plant counts as the plain one of its kind; with families on, each fits its own place more closely
  const life = w.ext!.life, plain = life !== undefined && (life.rules & LV.select) === 0, sharp = life !== undefined && !plain && (life.rules & LV.vary) !== 0;
  // v13: night, dry air, wind and the cold season
  const sun = e && e.rules & EV.day ? sunOf(e) : 100;
  const night = sun < 12;
  const thirstOf = e && e.rules & EV.eco ? 128 + drynessOf(e) + (Math.abs(windOf(e)) >> 1) : 256;
  const gale = e && (e.rules & (EV.eco | EV.wind)) === (EV.eco | EV.wind) && Math.abs(e.wind) > 110 ? Math.abs(e.wind) : 0;
  if (niche) crowdAndSuit(w, f, p);
  for (let k = 0; k < MAX_PLANTS; k++) {
    if (p.st[k] !== PS.GROWING) continue;
    if (!resting(e, p, k) || (p.old[k] & 3) === 0) p.old[k]++; // a plant at rest ages slowly
    // cold that does not kill makes it hardier, warmth undoes that
    if (rules & PR.adapt && (p.old[k] & 7) === 0) {
      const c = p.col[k], j = cellOf(w, p.x[c], p.y[c]);
      const t = j < 0 ? 200 : (w.temp[j] * 1000) | 0;
      if (t < 150) { if (p.hard[k] < 90) p.hard[k]++; } else if (p.hard[k] > 0 && t > 180) p.hard[k]--;
    }
  }
  for (let i = 0; i < p.n; i++) {
    const k = p.who[i], j = cellOf(w, p.x[i], p.y[i]);
    if (p.age[i] < 65535) p.age[i]++;
    let hurt = 0;
    if (j < 0) { p.ill[i] = 255; continue; }
    const t = (w.temp[j] * 1000) | 0;
    const warm = plain ? SPECIES[p.kin[k]].genes[G.WARM] : gen(p, k, G.WARM); // what it likes: 0.11 to 0.30
    const like = 110 + ((warm * 3) >> 2);
    const kill = 20 + (warm >> 2) - ((p.hard[k] * 2) / 3 | 0); // colder than this hurts
    if (t < kill) hurt += 3 + ((kill - t) >> 4);
    if (t > 460) hurt += 4 + ((t - 460) >> 4);
    if (p.old[k] > (lifeOf(gen(p, k, G.WOOD)) * (176 + p.rnd[p.col[k]]) * (niche ? 384 - gen(p, k, G.PALE) : 256)) / 65536) hurt += 3; // its time is up: 0.7 to 1.7 of its kind's, so a field does not die in one go
    const off = t > like ? t - like : (like - t) * 2;
    let ease = off < 40 ? 256 : off > 296 ? 0 : 296 - off; // 0 to 256
    if (sharp) ease = off < 16 ? 256 : off > 120 ? 32 : 292 - ((off * 9) >> 2);
    if (niche) ease = (ease * p.suit[k]) >> 8;
    const rest = resting(e, p, k);
    if (p.kind[i] === NK.ROOT || (gen(p, k, G.FLOAT) > 128 && f.liq[j] > FULL >> 1)) {
      const c = p.col[k];
      drink(w, f, p, i, j, p.wat[c] < FULL + p.many[k] * W0, carryOn && p.nut[c] < 6000);
    }
    const leaf = p.leaf[i];
    let cost = 1 + (p.gir[i] >> 5);
    if (leaf > 0 && p.kind[i] === NK.STEM) {
      const a = leafDir(p, i), r = leaf << 1;
      const jl = cellOf(w, p.x[i] + ((COS[a] * r) >> 10), p.y[i] + ((SIN[a] * r) >> 10));
      let l = jl < 0 || (w.type[jl] !== M.EMPTY && w.type[jl] !== M.MESH) ? 0 : p.light[jl] >> 8; // 0 to 255
      if (niche) l = lightUse(gen(p, k, G.PALE), l);
      if (sun !== 100) l = (l * sun) / 100 | 0;
      const la = leafArea(leaf);
      const thirst = 96 + gen(p, k, G.THIRST); // 96 to 351 of 256
      let need = (la * l * thirst) >> 12;
      if (thirstOf !== 256) need = (need * thirstOf) >> 8;
      // short of water it shuts its pores: it loses less and makes less
      const have = p.wat[i], keep = W_LEAF * la;
      let open = 256;
      if (have < keep && rules & PR.adapt) open = Math.floor((have * 256) / keep);
      need = (need * open) >> 8;
      const use = need < have ? need : have;
      p.wat[i] = have - use;
      p.air += use;
      if (need > 0) {
        // thirsty kinds make more sugar in good light, thrifty ones waste less
        let made = ((la * l) >> 8) * (160 + (gen(p, k, G.THIRST) >> 1)) / 680 | 0;
        made = Math.floor((((made * open) >> 8) * use) / need);
        if (f.liq[jl] > FULL >> 1 && !(p.form[i] & NF.FLOAT)) made >>= 2; // drowned
        p.sug[i] += (made * ease) >> 8;
      }
      cost += la >> 5;
      if (p.wat[i] < keep >> 3 && !rest) hurt += 1;
      if (gale !== 0 && jl >= 0) {
        // a storm tears leaves off whoever stands tall and thin in it, and a strong one breaks the stem
        const v = (gale * e!.shel[jl]) >> 8, arm = Math.abs(p.y[i] - p.y[p.col[k]]) >> 6;
        const pull = v > 110 ? ((v - 100) * (v - 100) * la * (4 + arm)) >> 14 : 0, holds = p.gir[i] * p.gir[i] * 2;
        if (pull > holds * 3) hurt += 2;
        if (pull > holds && nextInt(p.rng, 90) === 0) {
          const have = Math.min(p.nut[i], la * N_LEAF) >> 1;
          p.nut[i] -= have; p.lit[j] += have;
          p.leaf[i] = 0; // it grows again from the bud
        }
      }
    }
    // in the dark and in the cold season it lives slowly
    if (night || rest) cost = ((p.age[i] + i) & 7) === 0 ? 1 : 0;
    const s = p.sug[i] - cost;
    p.sug[i] = s < 0 ? 0 : s;
    if (s < 0) hurt += 1;
    if (hurt > 0) { const v = p.ill[i] + hurt; p.ill[i] = v > 255 ? 255 : v; } else if (p.ill[i] > 0) p.ill[i] -= p.ill[i] > 2 ? 2 : 1;
  }
}

/** v13: warm-blooded kinds stop for the cold part of the year; what likes it cool rests later. A function of the clock alone. */
function resting(e: Env | undefined, p: Plants, k: number): boolean {
  return winters(e) && seasonWarmth(e) < 112 + (gen(p, k, G.WARM) >> 2);
}
/**
 * v13 niches: how a kind uses light. Dark leaves (shade plants) reach their most in little light, pale ones gain on and on.
 * Takes and gives 0 to 255.
 */
function lightUse(pale: number, l: number): number {
  const full = 70 + pale; // where it has enough
  return ((Math.min(l, full) * (150 + ((pale * 3) >> 2))) / full) | 0;
}
/** Dampness a kind likes at its roots, of 256: grass in dry ground, lilies under water. */
const likesWet = (thirst: number): number => Math.max(20, Math.min(256, (thirst - 112) * 4));

/**
 * v13 niches: how well the spot of each plant suits its kind (damp at its roots), less what it loses to its own kind standing
 * close by. In a real field that is soil pests and the same roots at the same depth; here it is what keeps one kind
 * from taking everything.
 */
function crowdAndSuit(w: World, f: Fluid, p: Plants): void {
  const { crowd, suit, n } = p;
  const life = w.ext!.life, plain = life !== undefined && (life.rules & LV.select) === 0; // v14
  crowd.fill(0);
  suit.fill(0);
  for (let i = 0; i < n; i++) {
    if (p.leaf[i] === 0) continue;
    const a = leafArea(p.leaf[i]) >> 3;
    crowd[p.kin[p.who[i]] * CROWD_W + (p.x[i] >> 9)] += a;
    suit[p.who[i]] += a;
  }
  const g = w.params.gy * w.w + w.params.gx;
  for (let k = 0; k < MAX_PLANTS; k++) {
    if (p.st[k] !== PS.GROWING) continue;
    const c = p.col[k], b = p.x[c] >> 9, row = p.kin[k] * CROWD_W;
    let wet = 0, seen = 0;
    for (let d = 2, j = cellOf(w, p.x[c], p.y[c]) + g * 2; d < 10; d += 2, j += g * 2) {
      if (j < 0 || j >= w.n || (w.type[j] !== M.FEED && w.type[j] !== M.EMPTY)) break;
      wet += w.type[j] === M.FEED ? Math.min(256, Math.floor((f.liq[j] * 256) / PORE)) : f.liq[j] > FULL >> 1 ? 256 : 0;
      seen++;
    }
    if (seen > 0) wet = (wet / seen) | 0;
    const off = Math.abs(wet - likesWet(plain ? SPECIES[p.kin[k]].genes[G.THIRST] : gen(p, k, G.THIRST)));
    const own = crowd[row + b] * 2 + (b > 0 ? crowd[row + b - 1] : 0) + crowd[row + b + 1];
    const press = Math.max(0, own - suit[k] * 2); // less its own leaves: a plant alone loses nothing
    suit[k] = Math.max(48, 256 - Math.max(0, off - 40) - Math.min(140, press >> 2));
    if (p.rules & PR.rare && p.kinds[p.kin[k]] <= FEW) suit[k] += suit[k] >> 1; // v14: what eats a kind has died out with it
  }
}

const ROOT_LIFE = 260; // steps a stretch of root keeps its fine hairs

function drink(w: World, f: Fluid, p: Plants, i: number, j: number, thirsty: boolean, hungry: boolean): void {
  const step = (w.tick >> 2) + p.rnd[i];
  const W = w.w;
  const old = p.age[i] > ROOT_LIFE;
  const rate = old ? DRINK >> 3 : DRINK;
  // its own cell and one beside it, a different one each step
  const beside = (step & 3) === 0 ? 1 : (step & 3) === 1 ? -1 : (step & 3) === 2 ? W : -W;
  for (let q = 0; q < 2; q++) {
    const c = q === 0 ? j : j + beside;
    if (c < 0 || c >= w.n) continue;
    const have = f.liq[c];
    if (thirsty && have > 0 && f.kind[c] === LIQUID.WATER) {
      // a cell lets go of its last water only slowly
      const d = Math.min(have >> 2, rate, Math.max(0, keepW(p, i) * 3 - p.wat[i]));
      if (d > 0) { f.liq[c] -= d; p.wat[i] += d; }
    }
    if (hungry) {
      const s = p.soil[c];
      if (s > 0) {
        const d = Math.min((s >> 6) + 1, old ? 2 : 12, Math.max(0, 200 - p.nut[i]));
        p.soil[c] -= d;
        p.nut[i] += d;
      }
    }
  }
}

/**
 * Sap. Going up the list backwards every node passes what it does not need to its parent and adds up what it wants; going
 * forwards each node hands out what it has, in proportion to what is wanted above, never more than the branch lets through.
 */
function carry(p: Plants, keep: number): void {
  const { n, par, kind, form, ord, leaf, big, gir, wat, sug, nut, area, near, green, buds, aim, own, rU, rV, rS, rW, rN, cU, cV, cS, cW, cN, aS, aW, aN, who } = p;
  const N = (p.rules & PR.carry) !== 0;
  cU.fill(0, 0, n); cV.fill(0, 0, n); cS.fill(0, 0, n); cW.fill(0, 0, n); cN.fill(0, 0, n);
  area.fill(1, 0, n); near.fill(255, 0, n); green.fill(0, 0, n); buds.fill(0, 0, n);
  for (let c = 0; c < n; c++) {
    if (par[c] >= 0) continue;
    const k = who[c];
    p.needy[k] = wat[c] < keepW(p, c) * 2 || (N && nut[c] < 400) ? 1 : 0;
    let b = 96 + (p.gene[k * GENES + G.ROOT] >> 2);
    if (p.rules & PR.adapt) {
      // what was left over at the collar after the last step tells what is scarce
      if (wat[c] < keepW(p, c) || (N && nut[c] < N_SEG * 2)) b += 64;
      else if (sug[c] < S_SEG) b -= 32;
    }
    p.share[k] = b;
  }
  for (let i = n - 1; i >= 0; i--) {
    const q = par[i], root = kind[i] === NK.ROOT, tip = (form[i] & NF.TIP) !== 0;
    const g2 = gir[i] * gir[i] + 60;
    const la = leafArea(leaf[i]);
    green[i] += la;
    buds[i] += big[i] > leaf[i] ? leafArea(big[i]) : la;
    area[i] += la >> 5;
    if (tip || kind[i] === NK.FLOWER) near[i] = 0;
    // what it holds on to
    // upkeep comes first, and root tips when the plant is short of what they bring; then young leaves, then everything else
    const tU = 12 + keep + (gir[i] >> 2) + (tip && root && p.needy[who[i]] ? 90 : 0);
    let tV = tU, tS = tU, tN = 0;
    if (tip && !(root && young(p, who[i]))) { tS += 120; tN += N_SEG * 2; if (root) tV += 40; else if (ord[i] === 0) tV += 30; } // the leader has a claim of its own
    if (kind[i] === NK.FLOWER) { const m = p.len[i] < 255 ? 0 : seedsOf(p, who[i]); tS += 300 + m * seedFood(p, who[i]); tN += m * SEED_NUT; }
    if (!tip && kind[i] === NK.STEM && big[i] > leaf[i]) { const d = leafArea(Math.min(big[i], leaf[i] + 6)) - la; tS += d * S_LEAF; tV += d * S_LEAF; tN += d * N_LEAF; }
    if (kind[i] === NK.FLOWER) tV = tS;
    own[i] = tV;
    const wood = p.gene[who[i] * GENES + G.WOOD];
    const want = kind[i] === NK.FLOWER ? 0 : Math.min(250, Math.floor(Math.sqrt(area[i] * 64) * (root ? 4 : wood < 90 ? 4 : 6 + (wood >> 6))) >> 3);
    aim[i] = want;
    if (gir[i] < want) tS += 8 + (gir[i] >> 3);
    const tW = keepW(p, i);
    if (q >= 0) {
      let d = Math.min(sug[i] - tV, g2 * PIPE_S); // what thickens it or feeds its tip has to come back from the collar
      if (d > 0) { sug[i] -= d; sug[q] += d; }
      if (root) {
        d = Math.min(wat[i] - tW, N ? g2 * PIPE_W : FULL);
        if (d > 0) { wat[i] -= d; wat[q] += d; }
        d = Math.min(nut[i] - tN, g2 * PIPE_N);
        if (d > 0) { nut[i] -= d; nut[q] += d; }
      }
    }
    const wU = Math.max(0, tU - sug[i]), wV = Math.max(0, tV - sug[i]) - wU, wS = Math.max(0, tS - sug[i]) - wU - wV, wW = Math.max(0, tW - wat[i]), wN = Math.max(0, tN - nut[i]);
    rU[i] = Math.min(wU + cU[i], g2 * PIPE_S);
    rV[i] = Math.min(wV + cV[i], g2 * PIPE_S - rU[i]);
    rS[i] = Math.min(wS + cS[i], g2 * PIPE_S - rU[i] - rV[i]);
    rW[i] = Math.min(wW + cW[i], N ? g2 * PIPE_W : 1 << 30);
    rN[i] = Math.min(wN + cN[i], g2 * PIPE_N);
    if (q >= 0) {
      // the balance of root and shoot: whichever brings in what is scarce gets the larger share of the sugar
      if (root !== (kind[q] === NK.ROOT)) {
        const b = p.share[who[i]]; // 128 is even
        rV[i] = (rV[i] * (root ? b : 256 - b)) >> 7;
        rS[i] = (rS[i] * (root ? b : 256 - b)) >> 7;
      }
      cU[q] += rU[i]; cV[q] += rV[i]; cS[q] += rS[i]; cW[q] += rW[i]; cN[q] += rN[i];
      area[q] += area[i];
      green[q] += green[i];
      buds[q] += buds[i];
      if (near[i] < 254 && near[i] + 1 < near[q] && !root) near[q] = near[i] + 1;
    }
  }
  for (let i = 0; i < n; i++) {
    const q = par[i];
    if (q >= 0) {
      let d: number;
      const a = aS[q] - cU[q], b = a - cV[q];
      if (a < 0) d = Math.floor((aS[q] * rU[i]) / cU[q]);
      else if (b < 0) d = rU[i] + Math.floor((a * rV[i]) / cV[q]);
      else d = rU[i] + rV[i] + (cS[q] > b ? Math.floor((b * rS[i]) / cS[q]) : rS[i]);
      if (d > 0) { sug[q] -= d; sug[i] += d; }
      d = cW[q] > aW[q] ? Math.floor((aW[q] * rW[i]) / cW[q]) : rW[i];
      if (d > 0) { wat[q] -= d; wat[i] += d; }
      d = cN[q] > aN[q] ? Math.floor((aN[q] * rN[i]) / cN[q]) : rN[i];
      if (d > 0) { nut[q] -= d; nut[i] += d; }
    }
    aS[i] = Math.max(0, sug[i] - own[i]);
    aW[i] = Math.max(0, wat[i] - (q < 0 ? 0 : keepW(p, i) >> 1));
    aN[i] = nut[i];
  }
}

// ---------- growth ----------
function addNode(p: Plants, k: number, par: number, kind: number, dir: number, ord: number, idx: number, form: number, big: number): number {
  const i = p.n++;
  p.par[i] = par; p.who[i] = k; p.kind[i] = kind; p.dir[i] = dir & 255; p.ord[i] = ord; p.idx[i] = idx > 255 ? 255 : idx;
  p.form[i] = form; p.big[i] = big > 255 ? 255 : big; p.rnd[i] = nextU32(p.rng) >>> 24;
  p.len[i] = 0; p.ill[i] = 0; p.leaf[i] = 0; p.age[i] = 0; p.gir[i] = kind === NK.ROOT ? 5 : 7;
  p.wat[i] = 0; p.sug[i] = 0; p.nut[i] = 0;
  p.x[i] = par < 0 ? p.sx[k] : p.x[par];
  p.y[i] = par < 0 ? p.sy[k] : p.y[par];
  p.many[k]++;
  if (kind === NK.ROOT) p.under[k]++;
  if (form & NF.TIP) (kind === NK.ROOT ? p.dips : p.tips)[k]++;
  return i;
}
/** The largest plant of this kind, in nodes; roots may take two fifths of it. */
const sizeOf = (wood: number): number => 90 + ((wood * wood) / 50 | 0);
const roomFor = (p: Plants, k: number): boolean => p.n < MAX_NODES - 8 && p.many[k] < sizeOf(gen(p, k, G.WOOD));
const rootRoom = (p: Plants, k: number): boolean => roomFor(p, k) && p.under[k] * 5 < sizeOf(gen(p, k, G.WOOD)) * 2 && p.under[k] < 14 + p.many[k] - p.under[k];

/** A plant starts another tip only when its leaves can pay for it. A seedling lives on its seed until they can. */
const affords = (p: Plants, k: number, tips: number): boolean => p.green[p.col[k]] > (tips + 1) * 260;

/** Whether a shoot can pass: air, water, a mesh to climb through, or the ground it is still coming out of. */
function openTo(w: World, f: Fluid, j: number, young: boolean): boolean {
  if (j < 0) return false;
  const t = w.type[j];
  return (t === M.EMPTY || t === M.MESH || (t === M.FEED && young)) && f.ice[j] <= FULL >> 1;
}
const upOf = (w: World): number => (w.params.gy > 0 ? 192 : w.params.gy < 0 ? 64 : w.params.gx > 0 ? 128 : w.params.gx < 0 ? 0 : 192);
const turnTo = (d: number, to: number, most: number): number => {
  const e = ((to - d + 128) & 255) - 128;
  return d + (e > most ? most : e < -most ? -most : e);
};

/** The next direction of a shoot: up, toward the light, or hanging, whichever its genes ask for. -1 when it is shut in. */
function steerShoot(w: World, f: Fluid, p: Plants, k: number, at: number, dir: number, ord: number, idx: number, L: number): number {
  const lean = gen(p, k, G.LEAN), x = p.x[at], y = p.y[at];
  const up = upOf(w);
  const here = cellOf(w, x, y);
  let d = dir;
  const lit = here >= 0 ? p.light[here] : 0;
  if (w.params.gx !== 0 || w.params.gy !== 0) {
    if (lean > 160 && idx > 2) d = turnTo(d, up + 128, (lean - 150) >> 4);
    else d = turnTo(d, lit > 4096 ? up - ((p.sun * 19) >> 3) : up, Math.max(1, (176 - lean) >> (ord > 0 ? 6 : 4)));
  }
  // toward the brighter side
  const la = cellOf(w, x + ((COS[(d - 30) & 255] * 5) >> 4), y + ((SIN[(d - 30) & 255] * 5) >> 4));
  const lb = cellOf(w, x + ((COS[(d + 30) & 255] * 5) >> 4), y + ((SIN[(d + 30) & 255] * 5) >> 4));
  const e = ((lb < 0 ? 0 : p.light[lb]) - (la < 0 ? 0 : p.light[la])) >> 11;
  d += e > 8 ? 8 : e < -8 ? -8 : e;
  d += nextInt(p.rng, 9) - 4;
  const flip = nextU32(p.rng) & 1 ? 1 : -1;
  for (const o of [0, 14, -14, 28, -28, 44, -44, 64, -64]) {
    const a = (d + o * flip) & 255;
    const j1 = cellOf(w, x + ((COS[a] * L) >> 11), y + ((SIN[a] * L) >> 11)), j2 = cellOf(w, x + ((COS[a] * L) >> 10), y + ((SIN[a] * L) >> 10));
    if (openTo(w, f, j1, idx < 3 && ord === 0) && openTo(w, f, j2, idx < 3 && ord === 0)) return a;
  }
  return -1;
}

/** The next direction of a root: of five ways the one with the most water and nutrients, then down, and never out into dry air. */
function steerRoot(w: World, f: Fluid, p: Plants, k: number, at: number, dir: number, ord: number, L: number): number {
  const x = p.x[at], y = p.y[at];
  const down = (upOf(w) + 128) & 255, deep = gen(p, k, G.ROOT);
  let best = -1e9, to = -1;
  for (const o of [0, -22, 22, -44, 44]) {
    const a = (dir + o) & 255;
    let s = nextInt(p.rng, 24) - (o < 0 ? -o : o) / 4;
    let shut = false;
    for (let r = 1; r < 5; r++) {
      const q = r === 1 ? L : L + (r - 1) * 2 * U;
      const j = cellOf(w, x + ((COS[a] * q) >> 10), y + ((SIN[a] * q) >> 10));
      const t = j < 0 ? M.WALL : w.type[j];
      if (t !== M.FEED && t !== M.EMPTY) { if (r === 1) shut = true; else s -= 30 / r; break; }
      const m = f.liq[j];
      if (t === M.EMPTY && m === 0) { s -= r === 1 ? 90 : 30; continue; }
      s += Math.min(24, Math.floor((m * 24) / PORE)) / r + Math.min(16, p.soil[j] >> 7) / r;
      if (r === 1) s -= Math.min(60, p.roots[j] * 14);
    }
    if (shut) continue;
    const e = ((down - a + 128) & 255) - 128;
    s += ((64 - (e < 0 ? -e : e)) * deep) >> (ord === 0 ? 9 : 11);
    if (s > best) { best = s; to = a; }
  }
  return to;
}

function segOf(p: Plants, k: number, lit: number): number {
  const L = segLen(gen(p, k, G.STEP));
  // in the shade it stretches
  return p.rules & PR.adapt && lit < 30000 ? L + ((L * (30000 - lit)) >> 16) : L;
}

/** Ends a segment: gives it its leaf and bud, and starts the next one or a flower. */
function finish(w: World, f: Fluid, p: Plants, i: number): void {
  const k = p.who[i], c = p.col[k];
  p.form[i] &= ~NF.TIP;
  (p.kind[i] === NK.ROOT ? p.dips : p.tips)[k]--;
  const j = cellOf(w, p.x[i], p.y[i]);
  const ord = p.ord[i], idx = p.idx[i];
  if (p.kind[i] === NK.ROOT) {
    const most = (14 + (gen(p, k, G.ROOT) >> 3)) >> ord;
    const L = p.big[i];
    if (idx < most && rootRoom(p, k)) {
      const d = steerRoot(w, f, p, k, i, p.dir[i], ord, L);
      if (d >= 0) addNode(p, k, i, NK.ROOT, d, ord, idx + 1, NF.TIP, L);
      else p.form[i] |= NF.BUD;
    }
    if (ord < 2 && idx % 2 === 1 && rootRoom(p, k) && (affords(p, k, p.dips[k]) || (ord === 0 && idx === 1))) {
      const side = nextU32(p.rng) & 1 ? 1 : -1;
      const d = steerRoot(w, f, p, k, i, p.dir[i] + side * (40 + nextInt(p.rng, 24)), ord + 1, L);
      if (d >= 0) addNode(p, k, i, NK.ROOT, d, ord + 1, 0, NF.TIP, L);
    }
    return;
  }
  const wood = gen(p, k, G.WOOD), swims = gen(p, k, G.FLOAT) > 128;
  const lit = j < 0 ? 0 : p.light[j];
  let most = tallest(wood) >> ord;
  if (ord > 0) most = Math.min(most, 3 + (most * (200 + p.rnd[i])) >> 9);
  let last = idx >= most;
  let full = leafMax(gen(p, k, G.LEAF));
  if (swims) {
    const up = j - w.w;
    const wet = j >= 0 && f.liq[j] > FULL >> 1;
    last = !wet || up < 0 || f.liq[up] < FULL >> 1;
    if (last) p.form[i] |= NF.FLOAT;
    else full = 0;
  } else {
    full = (full * (256 - ord * 48)) >> 8;
    if (ord === 0 && idx < 4) full = (full * (150 + idx * 30)) >> 8; // seed leaves are small
    if (p.rules & PR.adapt) {
      if (lit < 30000) full = (full * 300) >> 8; // broad in the shade
      if (p.wat[c] < W0) full = (full * 170) >> 8; // small in a drought
    }
  }
  p.form[i] ^= (idx & 1) !== 0 ? NF.SIDE : 0;
  p.big[i] = full > 255 ? 255 : full;
  if (ord < orders(wood) && idx >= 2 && !swims) p.form[i] |= NF.BUD;
  const grown = p.old[k] > 150 + wood * 3;
  if (last) {
    // a grown plant ends its shoots in flowers
    const third = swims ? p.made[k] % 3 === 2 : ord > 0 || wood < 120;
    if (p.rules & PR.seed && grown && third && roomFor(p, k) && (wood < 120 || chance(p.rng, 24000))) {
      if (swims) p.big[i] = 0;
      addNode(p, k, i, NK.FLOWER, swims ? 192 : p.dir[i], ord, idx, 0, 60);
    }
    return;
  }
  if (!roomFor(p, k)) return;
  const L = segOf(p, k, lit);
  const d = steerShoot(w, f, p, k, i, p.dir[i], ord, idx, L);
  if (d >= 0) addNode(p, k, i, NK.STEM, d, ord, idx + 1, NF.TIP | (p.form[i] & NF.SIDE), L);
  else p.form[i] |= NF.BUD;
}

function grow(w: World, f: Fluid, p: Plants): void {
  const { rules, rng, dead } = p;
  const n0 = p.n;
  const N = (rules & PR.carry) !== 0;
  const e = w.ext!.env, seasons = winters(e);
  dead.fill(0, 0, n0);
  let lost = false;
  for (let i = 0; i < n0; i++) {
    const q = p.par[i], k = p.who[i], kind = p.kind[i];
    if (q >= 0 && dead[q]) { dead[i] = 1; continue; }
    const j = cellOf(w, p.x[i], p.y[i]);
    const lit = j < 0 ? 0 : p.light[j];
    const wood = gen(p, k, G.WOOD);
    if (kind === NK.ROOT && j >= 0 && w.type[j] !== M.FEED && f.liq[j] === 0 && p.age[i] > 40) p.ill[i] = Math.min(255, p.ill[i] + 5); // bare in dry air
    if (kind === NK.STEM && q >= 0 && p.near[i] === 255 && (seasons ? p.buds[i] : p.green[i]) === 0 && p.age[i] > 150 && p.big[i] <= p.leaf[i]) p.ill[i] = Math.min(255, p.ill[i] + 5); // nothing left to carry
    if (p.ill[i] >= 240) { dead[i] = 1; lost = true; continue; }
    const rest = seasons && resting(e, p, k);
    const well = p.ill[i] < 24 && !rest;
    if (rest && kind === NK.STEM && p.leaf[i] > 0 && wood > 90 && nextInt(rng, 100) === 0) {
      // v13: woody kinds take back what is in a leaf and let it go; the bud stays and opens in spring
      const have = Math.min(p.nut[i], leafArea(p.leaf[i]) * N_LEAF);
      p.nut[i] -= have >> 2;
      if (j >= 0) p.lit[j] += have >> 2; else p.nut[i] += have >> 2;
      p.leaf[i] = 0;
      p.age[i] = 0;
    }

    if (kind === NK.STEM && p.leaf[i] > 0) {
      const old = (p.age[i] > LEAF_LIFE + p.rnd[i] * 2 && wood > 60) || (p.gir[i] > 72 && wood > 90); // or the stem has turned to wood
      const dark = (p.age[i] & 31) === 0 && p.age[i] > 90 && lit < 5000 && !(p.form[i] & NF.FLOAT) && f.liq[j] === 0;
      if (p.ill[i] > 150 || old || dark) {
        const again = old && !dark && p.ill[i] < 24 && p.gir[i] < 48; // a twig puts out a new leaf for the old one
        // it takes half of the leaf's nutrients back; the rest falls
        const have = Math.min(p.nut[i], leafArea(p.leaf[i]) * N_LEAF);
        p.nut[i] -= have >> 1;
        if (j >= 0) p.lit[j] += have >> 1; else p.nut[i] += have >> 1;
        p.leaf[i] = 0;
        if (again) p.age[i] = 0;
        else {
          p.big[i] = 0;
          p.form[i] |= NF.BARE;
        }
      }
    }
    if (kind === NK.STEM && !(p.form[i] & (NF.TIP | NF.BARE)) && p.leaf[i] < p.big[i] && well) {
      const to = Math.min(p.big[i], p.leaf[i] + (p.big[i] > 90 ? 2 : 1));
      const d = leafArea(to) - leafArea(p.leaf[i]);
      if (p.sug[i] >= d * S_LEAF && (!N || p.nut[i] >= d * N_LEAF) && p.wat[i] > W0 >> 1) {
        p.sug[i] -= d * S_LEAF;
        p.leaf[i] = to;
      }
    }
    if (well && p.gir[i] < p.aim[i] && (q < 0 || p.par[q] < 0 || p.gir[i] < p.gir[q])) {
      // never thicker than what it grows from
      const cost = 1 + (p.gir[i] >> 4);
      if (p.sug[i] > cost + 12) { p.gir[i]++; p.sug[i] -= cost; }
    }

    if (p.form[i] & NF.TIP) {
      if (!well) continue;
      const root = kind === NK.ROOT, L = p.big[i];
      const swims = !root && gen(p, k, G.FLOAT) > 128; // a stalk held up by water is thin, cheap and quick
      let r = root ? 30 - p.ord[i] * 4 : swims ? 48 : 32 - p.ord[i] * 6;
      if (!root && rules & PR.adapt && lit < 30000) r += 8;
      const cs = 1 + Math.floor((S_SEG * r * L) / (swims ? 255 * 900 : 255 * 128)), cn = N ? 1 + Math.floor((N_SEG * r * L) / (255 * 128)) : 0;
      // nutrients become part of the plant: they stay in the node's store, which is why growth needs them there
      if (p.sug[i] < cs || p.nut[i] < (N ? Math.floor((N_SEG * p.len[i]) / 255) + cn : 0) || p.wat[i] < W0 >> 2) continue;
      const len = Math.min(255, p.len[i] + r);
      const x = p.x[q] + Math.trunc((COS[p.dir[i]] * L * len) / (1024 * 255)), y = p.y[q] + Math.trunc((SIN[p.dir[i]] * L * len) / (1024 * 255));
      const to = cellOf(w, x, y);
      const free = root ? to >= 0 && (w.type[to] === M.FEED || w.type[to] === M.EMPTY) : openTo(w, f, to, p.idx[i] < 3 && p.ord[i] === 0);
      p.sug[i] -= cs;
      if (!free) {
        p.form[i] = (p.form[i] & ~NF.TIP) | (root ? 0 : NF.BUD);
        p.big[i] = root ? L : 0;
        continue;
      }
      p.len[i] = len;
      p.x[i] = x;
      p.y[i] = y;
      if (len === 255) finish(w, f, p, i);
      continue;
    }

    if (kind === NK.FLOWER) {
      if (!rest) flower(w, p, i);
      continue;
    }

    if (kind === NK.STEM && p.form[i] & NF.BUD && well && p.near[i] > 1 + (gen(p, k, G.APEX) >> 4) && lit > 12000 && affords(p, k, p.tips[k]) && roomFor(p, k) && chance(rng, 6000)) {
      const ord = p.near[i] === 255 && p.ord[i] === 0 && p.idx[i] + 1 < tallest(wood) >> 1 ? 0 : Math.min(3, p.ord[i] + 1); // the highest bud of a cut stem takes over as leader
      const a = branchAngle(gen(p, k, G.ANGLE)) >> (ord === 0 ? 1 : 0);
      const L = segOf(p, k, lit);
      const d = steerShoot(w, f, p, k, i, p.dir[i] + (p.form[i] & NF.SIDE ? a : -a), ord, 1, L);
      p.form[i] &= ~NF.BUD;
      if (d >= 0) { addNode(p, k, i, NK.STEM, d, ord, ord === 0 ? p.idx[i] + 1 : 0, NF.TIP | (p.form[i] & NF.SIDE), L); p.near[i] = 0; }
    }
    if (rest) continue;
    if (q < 0 && p.old[k] % 20 === 10 && rules & PR.root && p.dips[k] === 0 && p.sug[i] > 60 && rootRoom(p, k) && (p.under[k] < 4 || p.wat[i] < W0 * 2 || (N && p.nut[i] < 400))) {
      // thirsty or hungry, and no root on its way: a new one starts at the collar
      const d = steerRoot(w, f, p, k, i, upOf(w) + 128 + nextInt(rng, 101) - 50, 0, 120);
      if (d >= 0) addNode(p, k, i, NK.ROOT, d, 0, 0, NF.TIP, 120);
    }
    if (q < 0 && p.old[k] % 10 === 0) {
      // more shoots from the collar: as many as the genes say, or a new one when all are gone
      const gone = p.near[i] === 255 && p.green[i] === 0 && p.old[k] > 60;
      const most = gen(p, k, G.TUFT) >> 4;
      if (((p.made[k] < most && affords(p, k, p.tips[k] * 2)) || (gone && p.sug[i] > S_SEG)) && roomFor(p, k)) {
        const m = p.made[k]++;
        const side = m & 1 ? 1 : -1;
        const a = Math.min(70, ((m + 1) >> 1) * (4 + (gen(p, k, G.ANGLE) >> 5)) + nextInt(rng, 8));
        const L = segOf(p, k, lit);
        const d = steerShoot(w, f, p, k, i, upOf(w) + (gone ? 0 : side * a), 0, 0, L);
        if (d >= 0) addNode(p, k, i, NK.STEM, d, 0, 0, NF.TIP | NF.TILLER | (side > 0 ? NF.SIDE : 0), L);
      }
    }
  }
  if (lost) clear(w, f, p, false);
}

// ---------- death ----------
/** Takes the marked nodes out. Their water runs off, their nutrients become litter. `gone`: taken out of the world instead. */
function clear(w: World, f: Fluid, p: Plants, gone: boolean): void {
  const { dead, map } = p;
  let m = 0;
  while (m < p.n && dead[m] === 0) { map[m] = m; m++; } // nothing before the first loss moves
  for (let i = m; i < p.n; i++) {
    const q = p.par[i];
    if (q >= 0 && dead[q]) dead[i] = 1;
    if (dead[i]) {
      map[i] = -1;
      if (q < 0) {
        const k = p.who[i];
        p.st[k] = PS.NONE; p.sw[k] = p.ss[k] = p.sn[k] = 0;
        if (!gone && p.rules & PR.rare && lastOf(p, k)) { // v14: the last of its kind leaves a seed where it stood, out of what it held
          const wt = Math.min(SEED_WATER, Math.max(0, p.wat[i])), nt = Math.min(SEED_NUT, Math.max(0, p.nut[i]));
          p.wat[i] -= wt; p.nut[i] -= nt;
          p.st[k] = PS.SEED; p.sw[k] = wt; p.sn[k] = nt; p.ss[k] = seedFood(p, k);
          p.sx[k] = p.x[i]; p.sy[k] = p.y[i];
          p.hard[k] = 0; p.made[k] = 0; p.kids[k] = 0; p.wait[k] = 0; p.old[k] = 0;
        }
      }
      give(w, f, p, cellOf(w, p.x[i], p.y[i]), p.wat[i], p.nut[i], gone);
      continue;
    }
    map[i] = m;
    if (m !== i) {
      for (const k of NODE_ARRAYS) p[k][m] = p[k][i];
      p.near[m] = p.near[i]; p.green[m] = p.green[i]; p.buds[m] = p.buds[i];
    }
    p.par[m] = q < 0 ? -1 : map[q];
    if (q < 0) p.col[p.who[i]] = m;
    m++;
  }
  p.n = m;
}

/** Whether no other plant or seed of this one's kind is left. */
function lastOf(p: Plants, k: number): boolean {
  for (let m = 0; m < MAX_PLANTS; m++) if (m !== k && p.st[m] !== PS.NONE && p.kin[m] === p.kin[k]) return false;
  return true;
}

/** Water and nutrients that leave a plant at a cell. */
function give(w: World, f: Fluid, p: Plants, at: number, water: number, nut: number, gone: boolean): void {
  if (gone) { f.added -= water; p.given -= nut; return; }
  const j = at < 0 ? w.w * (w.h >> 1) + (w.w >> 1) : at;
  if (f.liq[j] > 0 ? f.kind[j] !== LIQUID.WATER : w.type[j] === M.EMPTY && (p.rules & PR.cycle) !== 0) p.air += water; // what stood in the air dries off; it comes back as dew
  else if (water > 0) { if (f.liq[j] === 0) f.kind[j] = LIQUID.WATER; f.liq[j] += water; }
  p.lit[j] += nut;
}

// ---------- flowers and seeds ----------
function flower(w: World, p: Plants, i: number): void {
  const k = p.who[i];
  if (p.ill[i] > 0) return;
  if (p.len[i] < 255) {
    if (p.sug[i] < 8) return;
    p.sug[i] -= 8;
    p.len[i] = Math.min(255, p.len[i] + 4);
    p.age[i] = 0;
    return;
  }
  // open: it fills its seeds, and lets them go when they are full or its time is up
  const food = seedFood(p, k), most = seedsOf(p, k);
  if (p.age[i] < 90 + (p.rnd[i] >> 2) || (p.age[i] < 420 && p.sug[i] < food * most)) return;
  let left = Math.min(most, Math.floor(p.sug[i] / food));
  if (p.rules & PR.niche) left = Math.min(left, placesLeft(p, p.kin[k]));
  const apart = w.ext!.life !== undefined && (w.ext!.life.rules & LV.vary) !== 0;
  // pollen from the nearest open flower of its kind, if one is near enough
  let mate = -1, far = (52 * U) * (52 * U);
  for (let m = 0; m < p.n; m++) {
    if (p.kind[m] !== NK.FLOWER || p.len[m] < 128 || p.who[m] === k || p.kin[p.who[m]] !== p.kin[k]) continue;
    const dx = p.x[m] - p.x[i], dy = p.y[m] - p.y[i], d = dx * dx + dy * dy;
    if (d < far && (!apart || kindred(p, k, p.who[m]))) { far = d; mate = p.who[m]; }
  }
  for (let s = 0; s < MAX_PLANTS && left > 0; s++) {
    if (p.st[s] !== PS.NONE) continue;
    const wt = Math.min(SEED_WATER, p.wat[i]), nt = Math.min(SEED_NUT, p.nut[i]);
    p.sug[i] -= food; p.wat[i] -= wt; p.nut[i] -= nt;
    p.st[s] = PS.SEED;
    p.sw[s] = wt; p.ss[s] = food; p.sn[s] = nt;
    p.sx[s] = p.x[i]; p.sy[s] = p.y[i];
    p.kin[s] = p.kin[k]; p.gen[s] = Math.min(255, p.gen[k] + 1);
    p.hard[s] = 0; p.made[s] = 0; p.kids[s] = 0; p.wait[s] = 0; p.old[s] = 0;
    for (let b = 0; b < GENES; b++) {
      let v = gen(p, mate >= 0 && nextU32(p.rng) & 1 ? mate : k, b);
      if (w.params.mutation > 0 && nextInt(p.rng, 1000) < w.params.mutation) {
        v += nextInt(p.rng, 65) - 32;
        v = v < 0 ? 0 : v > 255 ? 255 : v;
      }
      p.gene[s * GENES + b] = v;
    }
    if (p.kids[k] < 255) p.kids[k]++;
    left--;
  }
  p.sug[p.col[k]] += p.sug[i];
  p.sug[i] = 0;
  p.ill[i] = 255; // spent
}

/** v14: families that have grown too far apart no longer cross. */
export const TOO_FAR = 360;
function kindred(p: Plants, a: number, b: number): boolean {
  let t = 0;
  for (let g = 0; g < GENES; g++) t += Math.abs(gen(p, a, g) - gen(p, b, g));
  return t < TOO_FAR;
}

/** v13: while other kinds live, one kind holds at most this many of the places for plants and seeds, so nobody is shut out. */
const KIND_MOST = 26;
function placesLeft(p: Plants, kin: number): number {
  let mine = 0, other = false;
  for (let k = 0; k < MAX_PLANTS; k++) {
    if (p.st[k] === PS.NONE) continue;
    if (p.kin[k] === kin) mine++; else other = true;
  }
  return other ? Math.max(0, KIND_MOST - mine) : MAX_PLANTS;
}

const SPROUT = 24;
const SEED_LIFE = 700;
/** v13 niches: seeds in the ground wait much longer, and sprout when there is light enough for their kind. So a gap is filled by whoever lies there. */
const SEED_BANK = 9000;
/**
 * v14: a kind that has become rare is not lost by bad luck. Its last few seeds keep for as long as they have to, they make do with less
 * light, and while few of it grow they thrive, since the pests and moulds that live on a kind go when it goes.
 */
const FEW = 2, LAST_SEEDS = 5;

/** A seed falls, glides or floats until it lies on ground, then waits for damp, warmth and room. */
function moveSeed(w: World, f: Fluid, p: Plants, k: number): void {
  const W = w.w;
  const wing = gen(p, k, G.SEED), swims = gen(p, k, G.FLOAT) > 128;
  let x = p.sx[k], y = p.sy[k];
  const i = cellOf(w, x, y);
  if (i < 0) { rot(w, f, p, k); return; }
  const e = w.ext!.env;
  const winter = winters(e) && seasonWarmth(e) < 122 + (gen(p, k, G.WARM) >> 2);
  if (!winter || (w.tick & 28) === 0) p.wait[k] = Math.min(65535, p.wait[k] + 1); // v13: a seed in cold ground keeps
  const gx = w.params.gx, gy = w.params.gy;
  const free = (j: number): boolean => j >= 0 && w.type[j] === M.EMPTY && f.ice[j] <= FULL >> 1;
  let dx = 0, dy = 0;
  const wet = f.liq[i] > FULL >> 1;
  const under = cellOf(w, x + gx * U, y + gy * U);
  if (wet) {
    // the current takes it along; light seeds come up, the others go down
    const vx = f.tr[i] >> 14, vy = f.td[i] >> 14;
    dx = (vx > 60 ? 60 : vx < -60 ? -60 : vx) + nextInt(p.rng, 9) - 4;
    dy = (vy > 60 ? 60 : vy < -60 ? -60 : vy) + (wing > 96 && !swims ? -gy * 20 : gy * 14);
    if (wing > 96 && !swims) { const a = i - gy * W; if (a >= 0 && a < w.n && f.liq[a] < FULL >> 1 && dy * gy < 0) dy = 0; }
  } else if (free(under)) {
    const fall = 60 - (wing >> 3) - (wing > 150 ? 14 : 0);
    dy = gy * fall; dx = gx * fall;
    const drift = wing >> 2;
    if (drift > 0) { const s = ((p.wait[k] >> 4) * 37 + k * 91) & 255; dx += ((COS[s] * drift) >> 10) + nextInt(p.rng, 7) - 3; }
    if (e && e.rules & EV.wind && e.wind !== 0) { const b = (e.wind * e.shel[i] * (64 + wing)) >> 18; dx += b > 50 ? 50 : b < -50 ? -50 : b; } // v13
  }
  if (dx !== 0 && free(cellOf(w, x + dx, y))) x += dx;
  if (dy !== 0 && free(cellOf(w, x, y + dy))) y += dy;
  p.sx[k] = x; p.sy[k] = y;
  if (w.type[i] !== M.EMPTY && w.type[i] !== M.FEED) { rot(w, f, p, k); return; }
  const rare = (p.rules & PR.rare) !== 0 && p.kinds[p.kin[k]] <= FEW;
  if (p.wait[k] > (p.rules & PR.niche ? SEED_BANK : SEED_LIFE) && !(p.rules & PR.rare && p.kinds[256 + p.kin[k]] <= LAST_SEEDS)) { rot(w, f, p, k); return; }
  const j = cellOf(w, x, y), b = cellOf(w, x + gx * U, y + gy * U);
  const lies = b >= 0 && (w.type[b] === M.FEED || w.type[j] === M.FEED);
  const drowned = f.liq[j] > FULL >> 1, soaked = drowned || (w.type[j] === M.FEED && f.liq[j] >= PORE);
  if (!lies || (swims ? !soaked : drowned)) { p.old[k] = 0; return; }
  // damp within a few cells below
  let damp = false;
  for (let d = 0, c = b; d < 7 && c >= 0 && c < w.n && w.type[c] === M.FEED; d++, c += gy * W + gx) if (f.liq[c] > PORE >> 3) { damp = true; break; }
  const t = (w.temp[j] * 1000) | 0, warm = gen(p, k, G.WARM);
  if (!damp || winter || t < 60 + (warm >> 2) || t > 420) { p.old[k] = 0; return; }
  if (++p.old[k] < SPROUT) return;
  let close = 0;
  for (let m = 0; m < p.n; m++) if (p.par[m] < 0 && Math.abs(p.x[m] - x) < 2 * U && Math.abs(p.y[m] - y) < 3 * U) close++;
  if (p.rules & PR.niche && close === 0) {
    // among many of its own kind a seedling has poor chances
    let kin = 0;
    for (let m = 0; m < p.n; m++) if (p.par[m] < 0 && p.kin[p.who[m]] === p.kin[k] && Math.abs(p.x[m] - x) < 9 * U) kin++;
    const a = w.type[j] === M.EMPTY ? j : j - gy * W - gx;
    const need = (50 + ((gen(p, k, G.PALE) * 3) >> 2)) >> (rare ? 1 : 0);
    if (kin > 2 || (a >= 0 && a < w.n && p.light[a] >> 8 < need)) { p.old[k] = 0; return; }
  }
  if (close > 0 || p.n > MAX_NODES - 64) { p.old[k] = 0; return; }
  sprout(p, k, upOf(w));
}

function rot(w: World, f: Fluid, p: Plants, k: number): void {
  give(w, f, p, cellOf(w, p.sx[k], p.sy[k]), p.sw[k], p.sn[k], false);
  p.sw[k] = p.ss[k] = p.sn[k] = 0;
  p.st[k] = PS.NONE;
}

function sprout(p: Plants, k: number, up: number): void {
  p.st[k] = PS.GROWING;
  p.old[k] = 0; p.made[k] = 1; p.hard[k] = 0;
  p.sy[k] = (p.sy[k] & ~63) + 58;
  const c = addNode(p, k, -1, NK.STEM, up, 0, 0, NF.BARE, 0);
  p.len[c] = 255;
  p.wat[c] = p.sw[k]; p.sug[c] = p.ss[k]; p.nut[c] = p.sn[k];
  p.sw[k] = p.ss[k] = p.sn[k] = 0;
  p.col[k] = c;
  if (p.rules & PR.root) addNode(p, k, c, NK.ROOT, up + 128, 0, 0, NF.TIP, 120);
  addNode(p, k, c, NK.STEM, up + nextInt(p.rng, 13) - 6, 0, 0, NF.TIP | NF.TILLER, segLen(gen(p, k, G.STEP)));
}

// ---------- ground and air ----------
/** Litter and loose nutrients come down, litter rots where it is damp, and what is dissolved spreads and goes with the water. */
function ground(w: World, f: Fluid, p: Plants): void {
  const { soil, lit } = p;
  const { type } = w;
  const { liq, tr, td } = f;
  const W = w.w, n = w.n;
  const g = w.params.gy * W + w.params.gx;
  const cycle = (p.rules & PR.cycle) !== 0;
  const WET = PORE >> 4;
  // damp creeps from grain to grain, upward too, until every grain holds its share
  for (let y = 1, turn = (w.tick >> 2) & 1; y < w.h - 1; y++) for (let x = 1 + ((y + turn) & 1); x < W - 1; x += 2) {
    const a = y * W + x;
    if (type[a] !== M.FEED) continue;
    for (let axis = 0; axis < 4; axis++) {
      const b = axis === 0 ? a + 1 : axis === 1 ? a - 1 : axis === 2 ? a + W : a - W;
      if (type[b] !== M.FEED || liq[a] === liq[b]) continue;
      const from = liq[a] > liq[b] ? a : b, to = from === a ? b : a;
      if (liq[to] >= DAMP_GROUND || f.kind[from] !== LIQUID.WATER || (liq[to] > 0 && f.kind[to] !== LIQUID.WATER) || f.ice[from] + f.ice[to] > 0) continue;
      const d = Math.min((liq[from] - liq[to]) >> 3, DAMP_GROUND - liq[to]);
      if (d < 64) continue;
      if (liq[to] === 0) f.kind[to] = LIQUID.WATER;
      liq[from] -= d;
      liq[to] += d;
    }
  }
  for (let q = 0; q < n; q++) {
    const i = g > 0 ? n - 1 - q : q;
    const l = lit[i], s = soil[i];
    if ((l | s) === 0) continue;
    const j = i + g;
    const below = g !== 0 && j >= 0 && j < n;
    const m = liq[i];
    if (type[i] === M.EMPTY && below && type[j] === M.EMPTY) {
      if (l > 0 && (m === 0 || (w.tick & 12) === 0)) { lit[j] += l; lit[i] = 0; }
      if (s > 0 && m === 0) { soil[j] += s; soil[i] = 0; continue; }
    } else if (l > 0 && cycle) {
      const to = below && type[j] === M.FEED ? j : i;
      if (m > 0 || liq[to] > 0) { const d = Math.min(l, (l >> 7) + 1); lit[i] -= d; soil[to] += d; }
    }
    if (s === 0) continue;
    if (type[i] === M.EMPTY && m === 0 && below && type[j] === M.FEED) { soil[j] += s; soil[i] = 0; continue; }
    if (m < WET) continue;
    for (let axis = 0; axis < 4; axis++) {
      const b = axis === 0 ? i + 1 : axis === 1 ? i - 1 : axis === 2 ? i + W : i - W;
      if (b < 0 || b >= n || liq[b] < WET || type[b] === M.WALL) continue;
      const flow = axis === 0 ? tr[i] : axis === 1 ? -tr[b] : axis === 2 ? td[i] : -td[b];
      let d = (soil[i] - soil[b]) >> 4;
      if (d < 0) d = 0;
      if (flow > 0) d += Math.floor((soil[i] * Math.min(flow, m)) / (m * 4));
      if (d > soil[i]) d = soil[i];
      soil[i] -= d;
      soil[b] += d;
    }
  }
}

/** What the leaves gave off comes back: as dew on open ground and water, or as drips from a roof. */
function dew(w: World, f: Fluid, p: Plants): void {
  const W = w.w;
  const part = (p.air >> 7) + 256;
  for (let q = 0; q < 8 && p.air > 0; q++) {
    const x = 1 + nextInt(p.rng, W - 2);
    if (p.roof > 0) {
      const i = (p.roof + 1) * W + x;
      if (p.air < FULL || q > 1 + p.air / (FULL * 4) || w.type[i] !== M.EMPTY || f.liq[i] >= FULL >> 1 || (f.liq[i] > 0 && f.kind[i] !== LIQUID.WATER)) continue; // a film left from the last drop is added to
      f.kind[i] = LIQUID.WATER;
      f.liq[i] += FULL >> 2;
      p.air -= FULL >> 2;
      continue;
    }
    for (let y = 1; y < w.h - 1; y++) {
      const i = y * W + x;
      if (w.type[i] === M.EMPTY && f.liq[i] < FULL >> 1 && f.ice[i] === 0) continue;
      const room = w.type[i] === M.FEED ? PORE - f.liq[i] : w.type[i] === M.EMPTY && f.liq[i] >= FULL >> 1 && f.liq[i] < FULL ? FULL - f.liq[i] : 0;
      if (room <= 0 || (f.liq[i] > 0 && f.kind[i] !== LIQUID.WATER)) break;
      const d = Math.min(room, part, p.air);
      if (f.liq[i] === 0) f.kind[i] = LIQUID.WATER;
      f.liq[i] += d;
      p.air -= d;
      break;
    }
  }
}

// ---------- matter and plants ----------
export function mapRoots(w: World, p: Plants): void {
  p.roots.fill(0);
  for (let i = 0; i < p.n; i++) {
    if (p.kind[i] !== NK.ROOT) continue;
    const j = cellOf(w, p.x[i], p.y[i]);
    if (j >= 0 && p.roots[j] < 255) p.roots[j]++;
  }
}
/** A grain with a root in it or beside it stays where it is, unless it is pushed hard. */
export function holdRoots(w: World, i: number): boolean {
  const p = w.ext?.plants;
  if (!p || !(p.rules & PR.cycle) || (p.roots[i] | p.roots[i - 1] | p.roots[i + 1]) === 0) return false;
  return w.fx[i] < 3 && w.fx[i] > -3 && w.fy[i] < 3 && w.fy[i] > -3;
}
/** A grain that moves takes its nutrients along. */
export function carrySoil(w: World, from: number, to: number): void {
  const p = w.ext?.plants;
  if (!p) return;
  const s = p.soil[from];
  p.soil[from] = p.soil[to];
  p.soil[to] = s;
}

// ---------- tools ----------
/** Sets a seed. Returns false when there is no room for one. */
export function sow(w: World, p: Plants, kin: number, x: number, y: number, genes = SPECIES[kin]?.genes): boolean {
  const i = y * w.w + x;
  if (!genes || x < 1 || y < 1 || x >= w.w - 1 || y >= w.h - 1 || (w.type[i] !== M.EMPTY && w.type[i] !== M.FEED)) return false;
  let s = 0;
  while (s < MAX_PLANTS && p.st[s] !== PS.NONE) s++;
  if (s === MAX_PLANTS) return false;
  p.st[s] = PS.SEED;
  p.kin[s] = kin; p.gen[s] = 0; p.hard[s] = 0; p.made[s] = 0; p.kids[s] = 0; p.wait[s] = 0; p.old[s] = 0;
  const life = w.ext!.life, vary = life && life.rules & LV.vary;
  for (let b = 0; b < GENES; b++) p.gene[s * GENES + b] = vary ? Math.max(0, Math.min(255, genes[b] + nextInt(life.rng, 41) - 20)) : genes[b]; // v14: no two seeds alike
  p.sx[s] = x * U + 32; p.sy[s] = y * U + 32;
  p.sw[s] = SEED_WATER; p.ss[s] = SEED_FOOD; p.sn[s] = SEED_NUT;
  w.ext!.fluid!.added += SEED_WATER;
  p.given += SEED_NUT;
  return true;
}

/** Cut or erase within a disc. What is cut falls to litter; what is erased leaves the world. */
export function cutPlants(w: World, p: Plants, cx: number, cy: number, r: number, gone: boolean): void {
  const f = w.ext!.fluid!;
  const X = cx * U + 32, Y = cy * U + 32, R = r * U + 40;
  p.dead.fill(0, 0, p.n);
  let any = false;
  for (let i = 0; i < p.n; i++) {
    const dx = p.x[i] - X, dy = p.y[i] - Y;
    if (dx * dx + dy * dy <= R * R) { p.dead[i] = 1; any = true; }
  }
  if (any) clear(w, f, p, gone);
  if (gone) {
    for (let k = 0; k < MAX_PLANTS; k++) {
      if (p.st[k] !== PS.SEED) continue;
      const dx = p.sx[k] - X, dy = p.sy[k] - Y;
      if (dx * dx + dy * dy > R * R) continue;
      f.added -= p.sw[k]; p.given -= p.sn[k];
      p.sw[k] = p.ss[k] = p.sn[k] = 0;
      p.st[k] = PS.NONE;
    }
    for (let y = Math.max(0, cy - r); y <= Math.min(w.h - 1, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(w.w - 1, cx + r); x++) {
      const i = y * w.w + x;
      p.given -= p.soil[i] + p.lit[i];
      p.soil[i] = p.lit[i] = 0;
    }
  }
  mapRoots(w, p);
  if (w.ext!.env) w.ext!.env.known = false;
}

/** v14: takes away every part above ground that stands in a burnt cell, with what it carried; water and nutrients stay where it stood. */
export function burnPlants(w: World, p: Plants, burnt: (cell: number) => boolean): void {
  p.dead.fill(0, 0, p.n);
  let any = false;
  for (let i = 0; i < p.n; i++) {
    if (p.kind[i] === NK.ROOT) continue;
    const c = cellOf(w, p.x[i], p.y[i]);
    if (c >= 0 && burnt(c)) { p.dead[i] = 1; any = true; }
  }
  if (!any) return;
  clear(w, w.ext!.fluid!, p, false);
  mapRoots(w, p);
  if (w.ext!.env) w.ext!.env.known = false;
}

/** Puts nutrients into every grain of a stretch of ground. */
export function feedSoil(w: World, p: Plants, x0: number, y0: number, x1: number, y1: number, each: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * w.w + x;
    if (w.type[i] !== M.FEED) continue;
    p.soil[i] += each;
    p.given += each;
  }
}

export interface PlantStats { plants: number; seeds: number; nodes: number; leaf: number; oldest: number; kinds: number[] }
export function plantStats(p: Plants): PlantStats {
  const s: PlantStats = { plants: 0, seeds: 0, nodes: p.n, leaf: 0, oldest: 0, kinds: SPECIES.map(() => 0) };
  for (let k = 0; k < MAX_PLANTS; k++) {
    if (p.st[k] === PS.SEED) s.seeds++;
    if (p.st[k] === PS.GROWING) { s.plants++; s.kinds[p.kin[k]]++; s.oldest = Math.max(s.oldest, p.gen[k]); }
  }
  for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM) s.leaf += leafArea(p.leaf[i]) / 16;
  return s;
}
