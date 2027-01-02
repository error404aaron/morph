import { seedState } from './rng';
import { cloneFluid, copyFluid, type Fluid } from './fluid';
import { clonePlants, copyPlants, type Plants } from './plants';
import { cloneEnv, copyEnv, type Env } from './env';
import { cloneStrikes, copyStrikes, type Strikes } from './strike';
import { cloneLife, copyLife, type Life } from './life';

export const GRID_W = 128;
export const GRID_H = 176;

export interface Params {
  gx: number; // gravity x: -1, 0, 1
  gy: number; // gravity y
  mutation: number; // per-mille chance a child genome flips one bit
  ambient: number; // ambient temperature 0..1
}

/** Optional parts of a world (v11). Absent in every world made before v11 and in the six original scenes. */
export interface WorldExt {
  fluid?: Fluid;
  /** v12, only together with a liquid layer. */
  plants?: Plants;
  /** v13: weather, soil and seasons; only together with a liquid layer. */
  env?: Env;
  strikes?: Strikes;
  /** v14: structure, threads, genes and a person's own rules; only together with a liquid layer. */
  life?: Life;
}

export interface World {
  w: number;
  h: number;
  n: number;
  tick: number;
  type: Uint8Array;
  energy: Uint8Array;
  gene: Uint8Array;
  age: Uint16Array;
  blue: Uint8Array; // blueprint (material id the cell should hold), used by mesh repair
  temp: Float32Array;
  fx: Int8Array;
  fy: Int8Array;
  rng: Uint32Array;
  params: Params;
  // scratch (not part of state)
  tempB: Float32Array;
  stamp: Uint32Array;
  ext?: WorldExt;
}

export function defaultParams(): Params {
  return { gx: 0, gy: 1, mutation: 10, ambient: 0.2 };
}

export function createWorld(seed: number, w = GRID_W, h = GRID_H, params: Params = defaultParams()): World {
  const n = w * h;
  const world: World = {
    w,
    h,
    n,
    tick: 0,
    type: new Uint8Array(n),
    energy: new Uint8Array(n),
    gene: new Uint8Array(n),
    age: new Uint16Array(n),
    blue: new Uint8Array(n),
    temp: new Float32Array(n),
    fx: new Int8Array(n),
    fy: new Int8Array(n),
    rng: seedState(seed),
    params: { ...params },
    tempB: new Float32Array(n),
    stamp: new Uint32Array(n),
  };
  world.temp.fill(params.ambient);
  return world;
}

export function cloneWorld(src: World): World {
  const c: World = {
    w: src.w,
    h: src.h,
    n: src.n,
    tick: src.tick,
    type: src.type.slice(),
    energy: src.energy.slice(),
    gene: src.gene.slice(),
    age: src.age.slice(),
    blue: src.blue.slice(),
    temp: src.temp.slice(),
    fx: src.fx.slice(),
    fy: src.fy.slice(),
    rng: src.rng.slice(),
    params: { ...src.params },
    tempB: new Float32Array(src.n),
    stamp: new Uint32Array(src.n),
  };
  if (src.ext) c.ext = cloneExt(src.ext);
  return c;
}

function cloneExt(e: WorldExt): WorldExt {
  const c: WorldExt = e.fluid ? { fluid: cloneFluid(e.fluid) } : {};
  if (e.plants) c.plants = clonePlants(e.plants);
  if (e.env) c.env = cloneEnv(e.env);
  if (e.life) c.life = cloneLife(e.life);
  if (e.strikes) c.strikes = cloneStrikes(e.strikes);
  return c;
}

/** Copy state of src into dst (same dimensions). */
export function copyInto(dst: World, src: World): void {
  dst.tick = src.tick;
  dst.type.set(src.type);
  dst.energy.set(src.energy);
  dst.gene.set(src.gene);
  dst.age.set(src.age);
  dst.blue.set(src.blue);
  dst.temp.set(src.temp);
  dst.fx.set(src.fx);
  dst.fy.set(src.fy);
  dst.rng.set(src.rng);
  dst.params = { ...src.params };
  dst.stamp.fill(0);
  if (!src.ext) delete dst.ext;
  else if (dst.ext?.fluid && src.ext.fluid && !dst.ext.plants === !src.ext.plants && !dst.ext.env === !src.ext.env && !dst.ext.life === !src.ext.life && !dst.ext.strikes === !src.ext.strikes) {
    copyFluid(dst.ext.fluid, src.ext.fluid);
    if (dst.ext.plants && src.ext.plants) copyPlants(dst.ext.plants, src.ext.plants);
    if (dst.ext.env && src.ext.env) copyEnv(dst.ext.env, src.ext.env);
    if (dst.ext.life && src.ext.life) copyLife(dst.ext.life, src.ext.life);
    if (dst.ext.strikes && src.ext.strikes) copyStrikes(dst.ext.strikes, src.ext.strikes);
  }
  else dst.ext = cloneExt(src.ext);
}

export function countMaterial(w: World, m: number): number {
  let c = 0;
  const t = w.type;
  for (let i = 0; i < w.n; i++) if (t[i] === m) c++;
  return c;
}
