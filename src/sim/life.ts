/**
 * v14 emergent behaviour: an optional layer (`world.ext.life`, only ever together with `world.ext.fluid`). It holds what matter
 * remembers about itself: which walls are built structure and how strong each cell of them has grown, a web of threads in the ground,
 * the genes of replicators and plants, and the rules a person has made. Everything in it is a local rule: a cell sees itself and its
 * neighbours. Nothing outside the app takes part.
 *
 * Strength, stores and the web's nutrients are whole numbers with a total that must stay put. Loads and pressures are kept as
 * 32-bit floats worked out with +, -, *, / and square root only, which every engine rounds alike. A world without the layer never
 * reaches this file.
 */
import { M } from './materials';
import { seedState } from './rng';
import type { World } from './world';
import { stepFrame } from './frame';
import { CARRIERS, stepWeb } from './web';
import { stepCells } from './cells';
import { stepRules, type Rule } from './custom';

/** Switches, one each, stored with the world and changeable while it runs. */
export const LV = { adapt: 1, heal: 2, stress: 4, web: 8, breed: 16, vary: 32, select: 64, share: 128, custom: 256 } as const;
export const LV_ALL = 511;
export const LV_KNOWN = 511;
export const LV_NAMES: [keyof typeof LV, string][] = [['stress', 'Load and breaking'], ['adapt', 'Growing stronger'], ['heal', 'Healing'], ['web', 'Thread web'], ['breed', 'Copying with errors'], ['vary', 'Plant families'], ['select', 'Selection'], ['share', 'Sharing'], ['custom', 'My rules']];

/** What a fresh cell of structure is worth: one grain. */
export const BASE = 256;
export const MAX_RULES = 8;

export interface Life {
  rules: number;
  /** Structure: 1 where a wall is built matter that bears and breaks. Walls without it are bedrock. */
  frame: Uint8Array;
  /** The body's memory of where it was built. */
  plan: Uint8Array;
  /** Strength, and stored matter to heal with. */
  str: Uint16Array;
  fed: Uint16Array;
  /** Load flowing through each cell, as a pressure that falls toward what holds it. */
  pot: Float32Array;
  /** Broken bonds: 1 to the cell on the right, 2 to the cell below; and how long each has been overloaded. */
  brk: Uint8Array;
  th: Uint8Array;
  tv: Uint8Array;
  /** Call for help, loudest beside a gap; and how far a loose part has fallen. */
  call: Uint8Array;
  drop: Uint8Array;
  falling: number;
  /** How much warmer the right-hand side is kept than the left, in thousandths of the scale. */
  tilt: number;
  /** What all strength and stores add up to. */
  bound: number;
  /** Threads in the ground, the ones that lead to rich places and the ones that lead to hungry ones. */
  toRich: Uint16Array;
  toNeed: Uint16Array;
  /** Carriers: how many, where (1/64 cell), which way, what nutrients they have with them, and how lately they were somewhere. */
  carriers: number;
  cx: Int16Array;
  cy: Int16Array;
  cd: Uint8Array;
  cn: Int32Array;
  cf: Uint16Array;
  /** Genes of each replicator: best warmth, pace, giving, and how often it errs. */
  dna: Uint32Array;
  custom: Rule[];
  rng: Uint32Array;
  // ---- worked out again in the step that uses it, not state ----
  list: Int32Array;
  n: number;
  deep: Uint8Array;
  use: Float32Array;
  lab: Int32Array;
  stack: Int32Array;
  weight: Float32Array;
}
/** Everything kept per cell, in the order it is hashed and saved. */
export const LIFE_ARRAYS = ['frame', 'plan', 'str', 'fed', 'pot', 'brk', 'th', 'tv', 'call', 'drop', 'toRich', 'toNeed', 'dna', 'cx', 'cy', 'cd', 'cn', 'cf'] as const;
export const LIFE_NUMBERS = ['rules', 'falling', 'tilt', 'bound', 'carriers'] as const;

export function createLife(cells: number, seed: number, rules = LV_ALL): Life {
  return {
    rules, falling: 0, tilt: 0, bound: 0, carriers: 0,
    frame: new Uint8Array(cells), plan: new Uint8Array(cells), str: new Uint16Array(cells), fed: new Uint16Array(cells),
    pot: new Float32Array(cells), brk: new Uint8Array(cells), th: new Uint8Array(cells), tv: new Uint8Array(cells),
    call: new Uint8Array(cells), drop: new Uint8Array(cells),
    toRich: new Uint16Array(cells), toNeed: new Uint16Array(cells),
    cx: new Int16Array(CARRIERS), cy: new Int16Array(CARRIERS), cd: new Uint8Array(CARRIERS), cn: new Int32Array(CARRIERS), cf: new Uint16Array(CARRIERS),
    dna: new Uint32Array(cells), custom: [], rng: seedState((seed ^ 0x3c6ef372) >>> 0),
    list: new Int32Array(cells), n: 0, deep: new Uint8Array(cells), use: new Float32Array(cells), lab: new Int32Array(cells), stack: new Int32Array(cells),
    weight: new Float32Array(cells),
  };
}
export function copyLife(dst: Life, src: Life): void {
  for (const k of LIFE_ARRAYS) (dst[k] as Uint8Array).set(src[k]);
  for (const k of LIFE_NUMBERS) dst[k] = src[k];
  dst.custom = src.custom.map((r) => ({ ...r }));
  dst.rng.set(src.rng);
}
export function cloneLife(src: Life): Life {
  const l = createLife(src.frame.length, 0);
  copyLife(l, src);
  return l;
}
/** Strength and stores of all structure: must equal `bound`. */
export function boundTotal(l: Life): number {
  let t = 0;
  for (let i = 0; i < l.str.length; i++) t += l.str[i] + l.fed[i];
  return t;
}
/** Nutrients the carriers have with them, part of the plants' total. */
export function webNutrients(l: Life): number {
  let t = 0;
  for (let i = 0; i < l.carriers; i++) t += l.cn[i];
  return t;
}

export function stepLife(w: World, l: Life): void {
  const R = l.rules;
  if (l.tilt !== 0) { // two climates in one dish
    const W = w.w, a = w.params.ambient, t = l.tilt / 1000;
    for (let y = w.tick & 3; y < w.h; y += 4) for (let x = 0, i = y * W; x < W; x++, i++) if (w.type[i] !== M.HEATER) w.temp[i] += 0.05 * (a + t * (x / (W - 1) - 0.5) - w.temp[i]);
  }
  if (R & (LV.stress | LV.heal | LV.adapt)) stepFrame(w, l);
  if (R & LV.web && w.ext!.plants) stepWeb(w, l, w.ext!.plants);
  if (R & LV.breed) stepCells(w, l);
  if (R & LV.custom && l.custom.length > 0) stepRules(w, l);
}

// ---------- making and changing structure ----------
/** Makes the wall in a cell built structure, remembered as part of the body. */
export function makeFrame(l: Life, i: number): void {
  if (l.frame[i] === 0) { l.frame[i] = 1; l.str[i] = BASE; l.fed[i] = 0; l.bound += BASE; }
  l.plan[i] = 1;
  l.pot[i] = 0; l.drop[i] = 0;
  join(l, i);
}
/** Mends every bond of a cell. */
export function join(l: Life, i: number): void {
  l.brk[i] = 0; l.th[i] = 0; l.tv[i] = 0;
}
/** A cell stops being structure. What it held leaves the count. */
export function dropFrame(l: Life, i: number): void {
  l.bound -= l.str[i] + l.fed[i];
  l.frame[i] = l.str[i] = l.fed[i] = l.brk[i] = l.th[i] = l.tv[i] = l.call[i] = l.drop[i] = 0;
  l.pot[i] = 0;
}
export type LifeKey = 'rule';
export function setLife(l: Life, key: LifeKey, value: number): void {
  const v = Math.round(value);
  if (key === 'rule') { const b = Math.abs(v) & LV_KNOWN; l.rules = v > 0 ? l.rules | b : l.rules & ~b; }
}
export const isFrame = (w: World, i: number): boolean => w.type[i] === M.WALL && !!w.ext?.life && w.ext.life.frame[i] === 1;
