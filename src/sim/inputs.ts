import { M } from './materials';
import { chance } from './rng';
import type { Params, World } from './world';
import { eraseLiquid, pourCell, type Pour } from './fluid';
import { cutPlants, sow } from './plants';
import { setBolts } from './strike';
import { eraseSnow, pourSnow, setEnv, type EnvKey } from './env';
import { dropFrame, LV, makeFrame, setLife, type LifeKey } from './life';
import { setRules, type Rule } from './custom';

export type Tool = 'draw' | 'erase' | 'cut' | 'heat' | 'cool' | 'push';

export interface BrushInput {
  k: 'brush';
  t: number; // tick at which it applies (before stepping that tick)
  tool: Tool;
  mat?: number;
  gene?: number;
  x: number;
  y: number;
  r: number;
  dx?: number;
  dy?: number;
}
export interface ParamInput {
  k: 'param';
  t: number;
  key: keyof Params;
  value: number;
}
/** v11: puts liquid, ice or steam down, or sets a spring or a drain. Does nothing in a world without a liquid layer. */
export interface PourInput {
  k: 'pour';
  t: number;
  /** 'snow' (v13) needs a world with weather. */
  what: Pour | 'snow';
  x: number;
  y: number;
  r: number;
}
/** v12: sets one seed of a kind. Does nothing in a world without a plant layer. */
export interface SowInput {
  k: 'sow';
  t: number;
  kin: number;
  x: number;
  y: number;
}
/** v13: changes the weather, the time or one of the layer's switches. Does nothing in a world without the layer. */
export interface EnvInput {
  k: 'env';
  t: number;
  key: EnvKey;
  value: number;
}
/** v14: changes one of the layer's switches, or puts in a person's own rules. Does nothing in a world without the layer. */
export interface LifeInput {
  k: 'life';
  t: number;
  key: LifeKey;
  value: number;
}
export interface RulesInput {
  k: 'rules';
  t: number;
  rules: Rule[];
}
export type Input = BrushInput | ParamInput | PourInput | SowInput | EnvInput | LifeInput | RulesInput;
export type InputDraft = Omit<BrushInput, 't'> | Omit<ParamInput, 't'> | Omit<PourInput, 't'> | Omit<SowInput, 't'> | Omit<EnvInput, 't'> | Omit<LifeInput, 't'> | Omit<RulesInput, 't'>;

export function applyInput(w: World, inp: Input): void {
  if (inp.k === 'param') {
    applyParam(w, inp.key, inp.value);
    return;
  }
  if (inp.k === 'sow') {
    if (w.ext?.plants) sow(w, w.ext.plants, inp.kin | 0, inp.x | 0, inp.y | 0);
    return;
  }
  if (inp.k === 'env') {
    if (inp.key === 'bolts') setBolts(w, inp.value); else if (w.ext?.env) setEnv(w, w.ext.env, inp.key, inp.value);
    return;
  }
  if (inp.k === 'life') {
    if (w.ext?.life) setLife(w.ext.life, inp.key, inp.value);
    return;
  }
  if (inp.k === 'rules') {
    if (w.ext?.life) setRules(w.ext.life, inp.rules);
    return;
  }
  if (inp.k === 'pour' && !w.ext?.fluid) return;
  const r = Math.max(0, Math.min(8, inp.r | 0));
  const r2 = r * r + r; // rounder discs
  const cx = inp.x | 0;
  const cy = inp.y | 0;
  for (let oy = -r; oy <= r; oy++) {
    for (let ox = -r; ox <= r; ox++) {
      if (ox * ox + oy * oy > r2) continue;
      const x = cx + ox;
      const y = cy + oy;
      if (x < 0 || y < 0 || x >= w.w || y >= w.h) continue;
      const i = y * w.w + x;
      if (inp.k === 'pour') {
        if (inp.what !== 'snow') pourCell(w, w.ext!.fluid!, inp.what, i);
        else if (w.ext!.env) pourSnow(w, w.ext!.fluid!, w.ext!.env, i);
      }
      else {
        brushCell(w, inp, i);
        if (w.ext?.life) shapeCell(w, inp, i, x, y);
        if (inp.tool === 'erase' && w.ext?.fluid) eraseLiquid(w.ext.fluid, i);
        if (inp.tool === 'erase' && w.ext?.env) eraseSnow(w.ext.fluid!, w.ext.env, i);
      }
    }
  }
  if (inp.k === 'brush' && w.ext?.plants && (inp.tool === 'cut' || inp.tool === 'erase')) cutPlants(w, w.ext.plants, cx, cy, r, inp.tool === 'erase');
}

function applyParam(w: World, key: keyof Params, value: number): void {
  const p = w.params;
  if (key === 'gx' || key === 'gy') p[key] = value > 0 ? 1 : value < 0 ? -1 : 0;
  else if (key === 'mutation') p.mutation = Math.max(0, Math.min(1000, Math.round(value)));
  else if (key === 'ambient') p.ambient = Math.max(0, Math.min(1, Math.fround(value)));
}

function clearCell(w: World, i: number): void {
  w.type[i] = M.EMPTY;
  w.energy[i] = 0;
  w.gene[i] = 0;
  w.age[i] = 0;
}

export function placeCell(w: World, i: number, mat: number, gene = 0): void {
  w.type[i] = mat;
  w.gene[i] = gene & 255;
  w.age[i] = 0;
  w.energy[i] = mat === M.MESH ? 60 : mat === M.REPLICATOR ? 40 : 0;
  w.blue[i] = mat === M.MESH ? M.MESH : 0;
}

/** v14: a wall drawn where structure lives is structure; cutting it leaves the memory of it, erasing takes that too. */
function shapeCell(w: World, inp: BrushInput, i: number, x: number, y: number): void {
  const l = w.ext!.life!;
  if ((l.rules & (LV.stress | LV.heal | LV.adapt)) === 0 || x < 1 || y < 1 || x > w.w - 2 || y > w.h - 2) return;
  if (inp.tool === 'draw' && w.type[i] === M.WALL) { if (l.frame[i] === 0) makeFrame(l, i); } else if (inp.tool === 'cut' && l.frame[i] === 1) { dropFrame(l, i); clearCell(w, i); } else if (inp.tool === 'erase' || (inp.tool === 'draw' && w.type[i] !== M.WALL && w.type[i] !== M.EMPTY)) l.plan[i] = 0;
}

function brushCell(w: World, inp: BrushInput, i: number): void {
  switch (inp.tool) {
    case 'draw': {
      const mat = inp.mat ?? M.FEED;
      const cur = w.type[i];
      if (mat === M.FEED) {
        // feed is sprayed at 50% density so it reads as granular matter
        if (cur === M.EMPTY && chance(w.rng, 32768)) placeCell(w, i, mat);
      } else if (cur === M.EMPTY || cur === M.FEED || mat === M.WALL || mat === M.HEATER) {
        placeCell(w, i, mat, inp.gene ?? 0);
      }
      break;
    }
    case 'erase':
      clearCell(w, i);
      w.blue[i] = 0;
      break;
    case 'cut':
      if (w.type[i] !== M.WALL && w.type[i] !== M.HEATER) clearCell(w, i);
      break;
    case 'heat':
      w.temp[i] = Math.min(1, w.temp[i] + 0.35);
      break;
    case 'cool':
      w.temp[i] = Math.max(0, w.temp[i] - 0.35);
      break;
    case 'push': {
      const dx = Math.sign(inp.dx ?? 0);
      const dy = Math.sign(inp.dy ?? 0);
      w.fx[i] = dx * 6;
      w.fy[i] = dy * 6;
      break;
    }
  }
}
