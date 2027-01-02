/**
 * v11 liquid layer: water, ice and steam as whole-number amounts beside today's matter.
 *
 * The layer is optional (`world.ext`). A world without it never reaches this file, so it runs, hashes and saves exactly
 * as v8 to v10 did. Amounts are integers and every rule only moves them between cells or between the three states, so
 * liquid + ice + vapour changes only by what a tool or a spring adds and an eraser or a drain removes (`added`).
 *
 * Pressure is a slight compression (at most 1/256 of a cell per cell of depth) and every cell edge remembers its flow, which is
 * what lets a tall column push water up the other side of a tube within seconds. Nothing here draws from matter's
 * random sequence: the layer has a generator of its own.
 */
import { M } from './materials';
import { copyTip, stepTips, tipOver, type Tip } from './topple';
import { chance, seedState } from './rng';
import type { World } from './world';
import { AIR_PULL, GROUND_PULL } from './rates';

/** One full cell of liquid. */
export const FULL = 1 << 20;
/** Pressure of one cell of depth. */
export const HEAD = FULL >> 8;
/** What the gaps between grains hold. */
export const PORE = FULL >> 2;
/** v12: where plants grow, the ground holds this much of it. */
export const DAMP_GROUND = (PORE >> 3) * 3;
/** Smallest amount that wets a dry neighbour sideways. */
const WET_MIN = FULL >> 6;
const SLIDE = FULL >> 4; // oil that runs down its own side, a tick
const RUN = FULL >> 3;
const DRIP = FULL >> 2;
/** A cell this overfull takes nothing more in. */
const OVER = FULL * 8;
/** Less than this beside a fuller neighbour joins it. */
const CRUMB = FULL >> 7;

// ---- heat and phases (temperature runs 0 to 1 as in v1) ----
/** Heat a full cell of water or ice holds per degree, against 1 for the cell itself. */
export const CW = 3;
export const PH = {
  FREEZE: 0.1,
  MELT: 0.12,
  BOIL: 0.62,
  /** Air holds steam above this, more the hotter it is. */
  DAMP: 0.3,
  L_ICE: 0.6, // heat a full cell gives off when it freezes
  L_STEAM: 1.2, // heat a full cell takes up when it boils
} as const;
/** Heat a full cell's worth of steam carries: what it took to boil it. */
export const STEAM_HEAT = PH.L_STEAM + CW * PH.BOIL;
/** Grains carried by the flow: this much is one cell of feed. */
export const GRAIN = 4096;
const CARRY_MAX = GRAIN * 2;
const ERODE_AT = (FULL >> 4) * 3; // flow past a grain in a tick that lifts it
const DRAG_AT = FULL >> 3; // flow that rolls it along
const REST_AT = FULL >> 4; // slower than this it settles

/** Rules, one switch each, stored with the scene. */
export const FR = {
  tension: 1,
  seep: 2,
  heat: 4,
  phase: 8,
  erode: 16,
  react: 32,
  drag: 64,
  floats: 128, // loose matter rises in liquid instead of sinking (a scene's choice, not part of FR_ALL)
  pour: 256, // v11.10: oil falls as one body and sinks into itself faster
  topple: 512, // v11.10: ice that lands on its end tips over
} as const;
/** What new worlds start with. A save keeps the rules it was made with, so a v11.9 save (127) goes on exactly as it did. */
export const FR_ALL = 127 | 256 | 512;
export const FR_KNOWN = 1023;

export const LIQUID = { WATER: 0, OIL: 1 } as const;
export const LIQUID_NAMES = ['Water', 'Oil'];

export interface Tap {
  x: number;
  y: number;
  r: number;
  rate: number; // units per cell and tick; negative drains, and takes grains with the water
  kind: number;
  temp: number;
}

export interface Fluid {
  rules: number;
  liq: Int32Array;
  ice: Int32Array;
  vap: Int32Array;
  kind: Uint8Array;
  sed: Int32Array;
  /** Flow memory on the edge to the right of and below each cell, in units a step for a full cell. */
  fr: Int32Array;
  fd: Int32Array;
  rng: Uint32Array;
  taps: Tap[];
  /** v11.10: pieces of ice on their way over (see topple.ts). */
  tips: Tip[];
  /** Units added minus removed since the layer was made (scenes, tools, springs). */
  added: number;
  // scratch, not state
  cls: Uint8Array;
  p: Int32Array;
  qr: Int32Array;
  qd: Int32Array;
  out: Int32Array;
  s: Int32Array;
  /** Net flow over each edge in the last tick. */
  tr: Int32Array;
  td: Int32Array;
  hin: Float64Array;
  sin: Int32Array;
  /** What the world holds this tick, so rules with nothing to do are skipped. */
  two: boolean;
  oil: boolean;
  carries: boolean;
  anyIce: boolean;
  anyVap: boolean;
  /** v12: what damp ground keeps against its weight. 0 in every world without plants. */
  hold: number;
  /** v13 (EV.soil): most water that open ground takes in from above it in one pass; the rest runs off. */
  tight: number;
  /** First and last column with liquid in each row (x1 < x0: none), widened as liquid moves within a tick. */
  x0: Int16Array;
  x1: Int16Array;
}

const SOLID = 0;
const PORES = 1;
const OPEN = 2;
const ICED = 3;
const CLS_OF = new Uint8Array([OPEN, SOLID, PORES, SOLID, SOLID, PORES, SOLID, SOLID]);

/** More than can ever move at once: under pressure that can be more than a full cell. */
const NO_LIMIT = 0x7fffffff;

export function createFluid(n: number, h: number, seed: number, rules = FR_ALL): Fluid {
  return {
    rules,
    liq: new Int32Array(n),
    ice: new Int32Array(n),
    vap: new Int32Array(n),
    kind: new Uint8Array(n),
    sed: new Int32Array(n),
    fr: new Int32Array(n),
    fd: new Int32Array(n),
    rng: seedState((seed ^ 0x5f3759df) >>> 0),
    taps: [],
    tips: [],
    added: 0,
    cls: new Uint8Array(n),
    p: new Int32Array(n),
    qr: new Int32Array(n),
    qd: new Int32Array(n),
    out: new Int32Array(n),
    s: new Int32Array(n),
    tr: new Int32Array(n),
    td: new Int32Array(n),
    hin: new Float64Array(n),
    sin: new Int32Array(n),
    two: false,
    oil: false,
    carries: false,
    anyIce: false,
    anyVap: false,
    hold: 0,
    tight: NO_LIMIT,
    x0: new Int16Array(h),
    x1: new Int16Array(h),
  };
}

export const FLUID_ARRAYS = ['liq', 'ice', 'vap', 'kind', 'sed', 'fr', 'fd'] as const;

export function copyFluid(dst: Fluid, src: Fluid): void {
  dst.rules = src.rules;
  for (const k of FLUID_ARRAYS) dst[k].set(src[k]);
  dst.rng.set(src.rng);
  dst.taps = src.taps.map((t) => ({ ...t }));
  dst.tips = src.tips.map(copyTip);
  dst.added = src.added;
}
export function cloneFluid(src: Fluid): Fluid {
  const f = createFluid(src.liq.length, src.x0.length, 0, src.rules);
  copyFluid(f, src);
  return f;
}

/** Liquid + ice + vapour, exact. */
export function fluidTotal(f: Fluid): number {
  let t = 0;
  for (let i = 0; i < f.liq.length; i++) t += f.liq[i] + f.ice[i] + f.vap[i];
  return t;
}

const STEPS = 4;

export function stepFluid(w: World, f: Fluid): void {
  const R = f.rules;
  const grown = w.ext!.plants;
  f.hold = grown && grown.given > 0 ? DAMP_GROUND : 0; // an empty layer changes nothing
  if (w.ext!.env && w.ext!.env.rules & 2) f.hold = DAMP_GROUND; // v13 (EV.rain): rained-on ground is at rest once it holds its share
  f.tight = w.ext!.env && w.ext!.env.rules & 16 ? PORE >> 7 : NO_LIMIT;
  if (R & FR.phase) changeState(w, f);
  survey(f);
  classify(w, f);
  if (f.taps.length) runTaps(w, f);
  const weight = w.params.gx !== 0 || w.params.gy !== 0;
  if (R & FR.phase) {
    if (f.anyVap) for (let k = 0; k < 2; k++) moveSteam(w, f);
    if (!weight || !f.anyIce) f.tips.length = 0;
    if (f.anyIce && weight) {
      if (f.tips.length) stepTips(w, f);
      moveIce(w, f);
      dropIce(w, f);
    }
  }
  if (f.two && weight) riseOil(w, f);
  f.tr.fill(0);
  f.td.fill(0);
  f.qr.fill(0);
  f.qd.fill(0);
  if (spans(w, f)) {
    if ((w.tick & 1) === 0) {
      sweep(w, f);
      if (f.hold !== 0) widen(w, f); // v12: a crumb can have woken a cell at the edge of what was looked at
    }
    // drops without weight move slowly enough for half the steps
    for (let k = weight ? 0 : 2; k < STEPS; k++) {
      if (k > 0) widen(w, f);
      if (!weight && R & FR.tension) cohesion(w, f);
      flow(w, f, weight);
      if (weight && k & 1) {
        widen(w, f);
        fall(w, f);
      }
    }
    if (f.oil && weight && R & FR.pour) slump(w, f);
    if (R & (FR.drag | FR.erode)) carryGrains(w, f);
  }
  if (f.carries) settle(w, f);
}

/** Finds the wet stretch of every row, one cell wider on each side and taking in the rows above and below. */
export function spans(w: World, f: Fluid): boolean {
  return f.hold !== 0 ? loose(w, f) : extent(w, f, f.liq);
}
/** v12: where plants grow nearly all ground is damp, and damp ground is at rest: only what is free to move counts as wet. */
function loose(w: World, f: Fluid): boolean {
  const { liq, cls, x0, x1, hold } = f;
  const W = w.w, H = w.h;
  let any = false;
  for (let y = 0; y < H; y++) {
    const r = y * W;
    let a = 0, b = W - 1;
    while (a < W && (liq[r + a] === 0 || (cls[r + a] === PORES && liq[r + a] <= hold))) a++;
    if (a === W) { x0[y] = W; x1[y] = -1; continue; }
    while (liq[r + b] === 0 || (cls[r + b] === PORES && liq[r + b] <= hold)) b--;
    x0[y] = a;
    x1[y] = b;
    any = true;
  }
  if (any) widen(w, f);
  return any;
}
function extent(w: World, f: Fluid, also: Int32Array): boolean {
  const { liq, x0, x1 } = f;
  const W = w.w, H = w.h;
  let any = false;
  for (let y = 0; y < H; y++) {
    const r = y * W;
    let a = 0, b = W - 1;
    while (a < W && (liq[r + a] | also[r + a]) === 0) a++;
    if (a === W) { x0[y] = W; x1[y] = -1; continue; }
    while ((liq[r + b] | also[r + b]) === 0) b--;
    x0[y] = a;
    x1[y] = b;
    any = true;
  }
  if (any) widen(w, f);
  return any;
}

function widen(w: World, f: Fluid): void {
  const { x0, x1 } = f;
  const W = w.w, H = w.h;
  let pa = W, pb = -1; // the row above, before widening
  for (let y = 0; y < H; y++) {
    const ca = x0[y], cb = x1[y];
    const na = y < H - 1 ? x0[y + 1] : W, nb = y < H - 1 ? x1[y + 1] : -1;
    let a = ca < pa ? ca : pa, b = cb > pb ? cb : pb;
    if (na < a) a = na;
    if (nb > b) b = nb;
    pa = ca; pb = cb;
    x0[y] = b < a ? W : a > 0 ? a - 1 : 0;
    x1[y] = b < a ? -1 : b < W - 1 ? b + 1 : W - 1;
  }
}

/**
 * Crumbs join the fullest neighbour, so a body keeps a clean edge instead of trailing a film too thin to see. Read from
 * the amounts before the pass; between two equal neighbours a crumb stays, which keeps mirrored worlds mirrored.
 */
function sweep(w: World, f: Fluid): void {
  const { liq, kind, cls, p, x0, x1 } = f;
  const W = w.w, H = w.h;
  p.set(liq);
  for (let y = 0; y < H; y++) {
    const r = y * W;
    for (let x = x0[y]; x <= x1[y]; x++) {
      const i = r + x;
      const m = p[i];
      if (m === 0 || m >= CRUMB || cls[i] === SOLID) continue;
      if (m <= f.hold && cls[i] === PORES) continue; // v12: what the ground holds stays
      let best = m, to = -1;
      for (let d = 0; d < 4; d++) {
        if ((d === 0 && x === 0) || (d === 1 && x === W - 1) || (d === 2 && y === 0) || (d === 3 && y === H - 1)) continue;
        const j = d === 0 ? i - 1 : d === 1 ? i + 1 : d === 2 ? i - W : i + W;
        const o = p[j];
        if (o < best || cls[j] < PORES || cls[j] === ICED || kind[j] !== kind[i]) continue;
        if (o === best) { to = -1; continue; }
        best = o;
        to = j;
      }
      if (to < 0) continue;
      if (f.rules & FR.heat) w.temp[to] = mixed(w.temp[to], liq[to] + f.ice[to], w.temp[i], m);
      f.sed[to] += f.sed[i];
      f.sed[i] = 0;
      liq[i] -= m;
      liq[to] += m;
    }
  }
}

function classify(w: World, f: Fluid): void {
  const { type } = w;
  const { cls, ice } = f;
  const n = cls.length;
  for (let i = 0; i < n; i++) cls[i] = CLS_OF[type[i]];
  if (!f.anyIce) return;
  for (let i = 0; i < n; i++) {
    const z = ice[i];
    if (z === 0) continue;
    const c = cls[i];
    if (c !== SOLID && z >= (c === OPEN ? (FULL >> 2) * 3 : (PORE >> 2) * 3)) cls[i] = ICED;
  }
}

/** Looks over the whole layer once a tick: what is there, and in which rows. */
function survey(f: Fluid): void {
  const { liq, ice, vap, sed, kind } = f;
  let z = 0, v = 0, g = 0, k = 0;
  for (let i = 0; i < liq.length; i++) {
    z |= ice[i];
    v |= vap[i];
    g |= sed[i];
    if (liq[i] !== 0) k |= 1 << kind[i];
  }
  for (const t of f.taps) if (t.rate > 0) k |= 1 << t.kind;
  f.anyIce = z !== 0;
  f.anyVap = v !== 0;
  f.carries = g !== 0;
  f.two = k === 3;
  f.oil = (k & 2) !== 0;
}

const capOf = (c: number, ice: number): number => (c === OPEN ? FULL - ice : c === PORES ? PORE - ice : 0);

function runTaps(w: World, f: Fluid): void {
  const { liq, kind, cls, ice } = f;
  for (const t of f.taps) {
    for (let y = Math.max(0, t.y - t.r); y <= Math.min(w.h - 1, t.y + t.r); y++) {
      for (let x = Math.max(0, t.x - t.r); x <= Math.min(w.w - 1, t.x + t.r); x++) {
        const i = y * w.w + x;
        if (t.rate < 0) {
          const d = Math.min(liq[i], -t.rate);
          liq[i] -= d;
          f.added -= d;
          // a drain takes the grains the water brings as well, or a stream would soon bury it
          if (f.rules & FR.erode && t.kind === LIQUID.WATER) {
            f.sed[i] = 0;
            if (w.type[i] === M.FEED) { w.type[i] = M.EMPTY; w.energy[i] = 0; w.gene[i] = 0; w.age[i] = 0; cls[i] = OPEN; }
          }
        } else if (cls[i] === OPEN && (liq[i] === 0 || kind[i] === t.kind)) {
          const d = Math.max(0, Math.min(t.rate, FULL - ice[i] - liq[i]));
          if (d === 0) continue;
          liq[i] += d;
          kind[i] = t.kind;
          f.added += d;
        }
      }
    }
  }
}

/**
 * Cohesion, as a potential that liquid moves down: liquid prefers company (GATHER) and every edge costs
 * (EDGE, a Laplacian), so loose liquid gathers and a drop pulls itself round. The edge it forms is about
 * three cells wide, because a sharper one would stick to the grid and stay square. Worlds with
 * gravity skip this: at this scale the weight of one cell of water outdoes it.
 */
function cohesion(w: World, f: Fluid): void {
  const { liq, s, cls, x0, x1 } = f;
  const W = w.w, H = w.h;
  for (let y = 0; y < H; y++) {
    const r = y * W;
    const xe = x1[y];
    for (let x = x0[y]; x <= xe; x++) {
      const i = r + x;
      const c = liq[i] > FULL ? FULL : liq[i];
      let l = 0;
      if (x > 0 && cls[i - 1] !== SOLID) l += (liq[i - 1] > FULL ? FULL : liq[i - 1]) - c;
      if (x < W - 1 && cls[i + 1] !== SOLID) l += (liq[i + 1] > FULL ? FULL : liq[i + 1]) - c;
      if (y > 0 && cls[i - W] !== SOLID) l += (liq[i - W] > FULL ? FULL : liq[i - W]) - c;
      if (y < H - 1 && cls[i + W] !== SOLID) l += (liq[i + W] > FULL ? FULL : liq[i + W]) - c;
      // the diagonals too, so the pull is the same in every direction and a large drop ends round, not square
      let k = 0;
      if (y > 0) {
        if (x > 0 && cls[i - W - 1] !== SOLID) k += (liq[i - W - 1] > FULL ? FULL : liq[i - W - 1]) - c;
        if (x < W - 1 && cls[i - W + 1] !== SOLID) k += (liq[i - W + 1] > FULL ? FULL : liq[i - W + 1]) - c;
      }
      if (y < H - 1) {
        if (x > 0 && cls[i + W - 1] !== SOLID) k += (liq[i + W - 1] > FULL ? FULL : liq[i + W - 1]) - c;
        if (x < W - 1 && cls[i + W + 1] !== SOLID) k += (liq[i + W + 1] > FULL ? FULL : liq[i + W + 1]) - c;
      }
      s[i] = ((-c / GATHER) | 0) - (((4 * l + k) / EDGE) | 0);
    }
  }
}
const GATHER = 48;
const EDGE = 128;

/** What every cell wants to hand on to the right and below, from the amounts as they are. True where a cell would give more than it holds. */
export function wishes(w: World, f: Fluid, weight: boolean): boolean {
  const { liq, cls, ice, p, qr, qd, out, s, x0, x1, fr, fd } = f;
  const W = w.w, H = w.h;
  const { gx, gy } = w.params;
  const tension = !weight && (f.rules & FR.tension) !== 0;
  const { fx, fy } = w;
  const base = weight ? HEAD : 0;

  for (let y = 0; y < H; y++) {
    const r = y * W;
    for (let i = r + x0[y], e = r + x1[y]; i <= e; i++) {
      const m = liq[i];
      out[i] = 0;
      let v = 0;
      if (m !== 0) {
        const c = cls[i], z = ice[i];
        if (c === OPEN) v = m + z <= FULL ? (weight ? (m + z) >> 8 : 0) : base + m + z - FULL;
        else if (c === PORES) v = m + z <= PORE ? (weight ? (m + z) >> 6 : 0) : base + m + z - PORE;
        else v = HEAD + m;
      }
      p[i] = tension ? v + s[i] : v;
    }
  }

  // v15: the edges to the right and the edges below, one kind at a time. What an edge carries depends on nothing but the
  // amounts before the step, so the order changes no result, and each pass asks fewer questions per cell.
  const a = edges(w, f, 0, 1, gx, fx, qr, fr, weight), b = edges(w, f, 1, W, gy, fy, qd, fd, weight);
  return a || b;
}

/**
 * One step: what crosses the edge to the right of and below every cell, worked out from the amounts before the step, so the
 * order of the cells does not matter. Then all of it at once.
 */
function flow(w: World, f: Fluid, weight: boolean): void {
  const { liq, qr, qd, out, x0, x1 } = f;
  const W = w.w, H = w.h;
  const over = wishes(w, f, weight);

  // a cell never gives more than it holds
  if (over) for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let a = row + x0[y], e = row + x1[y]; a <= e; a++) {
      const t = qr[a], d = qd[a];
      if (t !== 0) {
        const from = t > 0 ? a : a + 1, m = liq[from], o = out[from];
        if (o > m) qr[a] = t > 0 ? Math.floor((t * m) / o) : -Math.floor((-t * m) / o);
      }
      if (d !== 0) {
        const from = d > 0 ? a : a + W, m = liq[from], o = out[from];
        if (o > m) qd[a] = d > 0 ? Math.floor((d * m) / o) : -Math.floor((-d * m) / o);
      }
    }
  }
  if (f.two) keepApart(w, f);
  apply(w, f);
}

const HALF = FULL >> 1;
/** What crosses every edge towards the cell `off` further on. True where some cell would give more than it holds. */
function edges(w: World, f: Fluid, axis: number, off: number, G: number, force: Int16Array | Int8Array | Float32Array | Int32Array, q: Int32Array, v: Int32Array, weight: boolean): boolean {
  const { liq, kind, cls, ice, p, out, x0, x1, hold, tight } = f;
  const W = w.w, H = w.h, n = w.n;
  const seep = (f.rules & FR.seep) !== 0;
  const thin = (f.rules & FR.pour) !== 0 ? 14 : 4;
  const below = w.params.gy * W + w.params.gx;
  const level = weight && G === 0, drop = G * HEAD, slow = weight ? 8 : 5;
  let over = false;
  for (let y = 0; y < H; y++) {
    const row = y * W, e = row + x1[y];
    // the last cell of a row, or the last row, has nothing further on
    const end = axis === 1 && y === H - 1 ? row - 1 : axis === 0 && x1[y] === W - 1 ? e - 1 : e;
    for (let a = end + 1 > row + x0[y] ? end + 1 : row + x0[y]; a <= e; a++) { q[a] = 0; v[a] = 0; }
    for (let a = row + x0[y]; a <= end; a++) {
      const b = a + off, ma = liq[a], mb = liq[b];
      if ((ma | mb) === 0) { q[a] = 0; v[a] = 0; continue; }
      const ca = cls[a], cb = cls[b];
      if (cb === ICED || ca === ICED || (ma !== 0 && mb !== 0 && kind[a] !== kind[b])) { q[a] = 0; v[a] = 0; continue; }
      // v12: two cells at rest (dry, or ground that holds its damp) stay at rest; nothing else here may look at them
      if (hold !== 0 && (ma === 0 || (ca === PORES && ma <= hold)) && (mb === 0 || (cb === PORES && mb <= hold))) { q[a] = 0; v[a] = 0; continue; }
      let u = 0, t = 0;
      if (ca === OPEN && cb === OPEN) {
        const thick = kind[ma !== 0 ? a : b] === LIQUID.OIL;
        u = (v[a] + ((Math.imul((p[a] + drop - p[b]) | 0, 3) / 8) | 0)) | 0;
        if (thick) u -= (u / thin) | 0;
        else {
          const g = u < 0 ? -u : u, k = g >> 10;
          // a little drag, and more the faster it runs; the last unit always goes, so still water comes to a full stop
          const loss = (g >> slow) + ((k * k) >> 4) + 1;
          u = g <= loss ? 0 : u < 0 ? u + loss : u - loss;
        }
        const push = force[a] + force[b];
        if (push !== 0) u = (u + push * (FULL >> 8)) | 0;
        if (u > HALF) u = HALF; else if (u < -HALF) u = -HALF;
        t = u;
        const m = u > 0 ? ma : mb;
        if (m < FULL) {
          const g = ((u < 0 ? -u : u) >> 6) * (m >> 6) >> 8;
          t = u < 0 ? -g : g;
        }
        // a shallow surface evens out faster than its small weight alone would drive it
        if (level && !thick && (ma < FULL || mb < FULL)) {
          const ba = a + below, bb = b + below;
          if (ba >= 0 && ba < n && bb >= 0 && bb < n && (cls[ba] !== OPEN || liq[ba] >= FULL - ice[ba] - WET_MIN || ma === 0) && (cls[bb] !== OPEN || liq[bb] >= FULL - ice[bb] - WET_MIN || mb === 0)) {
            const ha = ma + ice[a] > FULL ? FULL : ma + ice[a], hb = mb + ice[b] > FULL ? FULL : mb + ice[b];
            t += ((ha - hb) / 8) | 0;
          }
        }
      } else if (ca === SOLID || cb === SOLID) {
        // matter that moved onto liquid pushes it out; nothing flows into a solid
        t = ca === cb ? 0 : ca === SOLID ? ma >> 2 : -(mb >> 2);
      } else if (seep) {
        // through grains: half of the speed goes every step, so it creeps
        u = (v[a] + ((Math.imul((p[a] + drop - p[b]) | 0, 3) / 8) | 0)) | 0;
        u = (u / 2) | 0;
        t = u;
        if (ca === OPEN && t > tight) t = tight; else if (cb === OPEN && -t > tight) t = -tight;
        if (hold !== 0) {
          if (t > 0 && ca === PORES) t = ma <= hold ? 0 : Math.min(t, ma - hold);
          else if (t < 0 && cb === PORES) t = mb <= hold ? 0 : Math.max(t, hold - mb);
        }
      }
      if (t > 0) {
        if (ma === 0 || mb > OVER || (mb === 0 && level && t < WET_MIN && ca === OPEN)) t = 0;
        if (ma === 0) u = 0;
        if (mb === 0 && G > 0 && ma < DRIP && ca === OPEN) t = 0; // the fall pass moves thin water down
        if (t > ma) t = ma;
        if ((out[a] += t) > ma) over = true;
      } else if (t < 0) {
        if (mb === 0 || ma > OVER || (ma === 0 && level && -t < WET_MIN && cb === OPEN)) t = 0;
        if (mb === 0) u = 0;
        if (ma === 0 && G < 0 && mb < DRIP && cb === OPEN) t = 0;
        if (-t > mb) t = -mb;
        if ((out[b] -= t) > mb) over = true;
      }
      v[a] = u;
      q[a] = t;
    }
  }
  return over;
}

/** Two different liquids never enter one empty cell together: the thicker one goes first. */
function keepApart(w: World, f: Fluid): void {
  const { liq, kind, qr, qd, x0, x1 } = f;
  const W = w.w;
  for (let y = 0; y < w.h; y++) {
    const row = y * W;
    for (let x = x0[y]; x <= x1[y]; x++) {
      const a = row + x;
      if (liq[a] !== 0) continue;
      let k = 0;
      const l = x > 0 && qr[a - 1] > 0, r = qr[a] < 0, u = y > 0 && qd[a - W] > 0, d = qd[a] < 0;
      if (l) k |= 1 << kind[a - 1];
      if (r) k |= 1 << kind[a + 1];
      if (u) k |= 1 << kind[a - W];
      if (d) k |= 1 << kind[a + W];
      if (k !== 3) continue;
      if (l && kind[a - 1] === 0) qr[a - 1] = 0;
      if (r && kind[a + 1] === 0) qr[a] = 0;
      if (u && kind[a - W] === 0) qd[a - W] = 0;
      if (d && kind[a + W] === 0) qd[a] = 0;
    }
  }
}

/** Temperature of a cell that holds `have` and takes in `d` at temperature `tin`; heat in equals heat out. */
export function mixed(t: number, have: number, tin: number, d: number): number {
  const c = 1 + (CW * have) / FULL, e = (CW * d) / FULL;
  return (t * c + tin * e) / (c + e);
}

/** Moves everything at once: the new amount of a cell, with the heat and the grains that came along, from the old ones. */
function apply(w: World, f: Fluid): void {
  const { liq, kind, qr, qd, out, x0, x1, tr, td, sed, hin, sin, ice } = f;
  const W = w.w, H = w.h;
  const heat = (f.rules & FR.heat) !== 0, grains = f.carries;
  const temp = w.temp;
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let a = row + x0[y], e = row + x1[y]; a <= e; a++) {
      const R = qr[a], D = qd[a], L = a > row ? qr[a - 1] : 0, U = y > 0 ? qd[a - W] : 0;
      const m = liq[a];
      if ((R | D | L | U) === 0) { out[a] = -1; continue; }
      tr[a] += R;
      td[a] += D;
      const now = m + L + U - R - D;
      out[a] = now;
      if (heat) {
        // what comes in from each side, or nothing, without a question to guess wrong
        const l = L & ~(L >> 31), r = -(R & (R >> 31)), u = U & ~(U >> 31), d = -(D & (D >> 31)), inn = l + r + u + d;
        if (inn === 0) hin[a] = temp[a];
        else {
          const h = (a > 0 ? l * temp[a - 1] : 0) + (R < 0 ? r * temp[a + 1] : 0) + (y > 0 ? u * temp[a - W] : 0) + (y < H - 1 ? d * temp[a + W] : 0);
          const c = FULL + CW * (now - inn + ice[a]);
          hin[a] = (temp[a] * c + CW * h) / (c + CW * inn);
        }
      }
      if (grains) {
        // both sides of an edge work out the same whole number, so no grain is lost
        let g = sed[a];
        if (R > 0) g -= share(sed[a], R, m); else if (R < 0) g += share(sed[a + 1], -R, liq[a + 1]);
        if (D > 0) g -= share(sed[a], D, m); else if (D < 0) g += share(sed[a + W], -D, liq[a + W]);
        if (L > 0) g += share(sed[a - 1], L, liq[a - 1]); else if (L < 0) g -= share(sed[a], -L, m);
        if (U > 0) g += share(sed[a - W], U, liq[a - W]); else if (U < 0) g -= share(sed[a], -U, m);
        sin[a] = g;
      }
    }
  }
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let a = row + x0[y], e = row + x1[y]; a <= e; a++) {
      const now = out[a];
      if (now < 0) continue;
      if (liq[a] === 0 && now > 0) kind[a] = (a > row && qr[a - 1] > 0) ? kind[a - 1] : qr[a] < 0 ? kind[a + 1] : (y > 0 && qd[a - W] > 0) ? kind[a - W] : kind[a + W];
      if (heat) temp[a] = hin[a];
      if (grains) sed[a] = sin[a];
      liq[a] = now;
    }
  }
}

const share = (g: number, d: number, m: number): number => (g === 0 ? 0 : Math.floor((g * d) / m));

/** Liquid with room below drops into it, the side that gravity points to first, so a falling body keeps its shape. */
function fall(w: World, f: Fluid): void {
  const { gx, gy } = w.params;
  if (gy !== 0) fallAxis(w, f, gy > 0 ? w.h - 2 : 1, -gy, w.h - 1, w.w, 1, w.w, gy * w.w);
  if (gx !== 0) fallAxis(w, f, gx > 0 ? w.w - 2 : 1, -gx, w.w - 1, 1, w.w, w.h, gx);
}

function fallAxis(w: World, f: Fluid, start: number, dir: number, count: number, lineStride: number, cellStride: number, cells: number, down: number): void {
  const { liq, kind, cls, ice, x0, x1 } = f;
  const rows = cellStride === 1;
  const seep = (f.rules & FR.seep) !== 0;
  const heat = (f.rules & FR.heat) !== 0;
  const slow = (f.rules & FR.pour) === 0;
  const tq = rows ? f.td : f.tr;
  const temp = w.temp;
  const sed = f.sed;
  for (let k = 0, l = start; k < count; k++, l += dir) {
    const base = l * lineStride;
    const ce = rows ? x1[l] : cells - 1;
    for (let c = rows ? x0[l] : 0; c <= ce; c++) {
      const a = base + c * cellStride;
      const m = liq[a];
      if (m === 0) continue;
      const ca = cls[a];
      if (ca === ICED || ca === SOLID) continue;
      const b = a + down;
      const cb = cls[b];
      if (cb === ICED || cb === SOLID) continue;
      const mb = liq[b];
      if (mb > 0 && kind[b] !== kind[a]) continue;
      // a film under a ledge clings until there is enough of it for a drop
      if (m < DRIP && mb === 0 && ca === OPEN && cb === OPEN && a - down >= 0 && a - down < cls.length && cls[a - down] !== OPEN) continue;
      const room = capOf(cb, ice[b]) - mb;
      if (room <= 0) continue;
      let d = m < room ? m : room;
      if (ca === PORES || cb === PORES) {
        if (!seep) continue;
        if (d > PORE >> 4) d = PORE >> 4;
        if (ca === OPEN && d > f.tight) d = f.tight;
        if (f.hold !== 0 && ca === PORES) {
          if (m <= f.hold) continue;
          if (d > m - f.hold) d = m - f.hold;
        }
      }
      else if (slow && kind[a] === LIQUID.OIL && d > FULL >> 3 && mb > 0) d = FULL >> 3;
      if (mb === 0) kind[b] = kind[a];
      if (heat && temp[a] !== temp[b]) temp[b] = mixed(temp[b], mb + ice[b], temp[a], d);
      if (sed[a] > 0) {
        const g = d === m ? sed[a] : Math.floor((sed[a] * d) / m);
        sed[a] -= g;
        sed[b] += g;
      }
      liq[a] = m - d;
      liq[b] = mb + d;
      tq[down > 0 ? a : b] += down > 0 ? d : -d;
    }
  }
}

/**
 * Oil that stands steeper than 45 degrees runs down its own side, so a poured column sinks into a mound instead of standing
 * like a post. Oil still falling is left alone: it keeps its shape until it lands.
 */
function slump(w: World, f: Fluid): void {
  const { liq, kind, cls, tr, td, sed, x0, x1 } = f;
  const { gx, gy } = w.params;
  if (gx !== 0 && gy !== 0) return;
  const W = w.w, H = w.h, g = gy * W + gx, v = gy !== 0 ? td : tr, side = gy !== 0 ? 1 : W;
  const heat = (f.rules & FR.heat) !== 0;
  for (let y = 1; y < H - 1; y++) {
    const r = y * W;
    for (let x = Math.max(1, x0[y]); x <= Math.min(W - 2, x1[y]); x++) {
      const a = r + x, m = liq[a];
      if (m < FULL >> 1 || kind[a] !== LIQUID.OIL || cls[a] !== OPEN) continue;
      const moved = g > 0 ? v[a] : v[a + g];
      if (moved > RUN || moved < -RUN) continue;
      for (let k = -1; k <= 1; k += 2) {
        const b = a + k * side, c = b + g;
        if (cls[b] !== OPEN || cls[c] !== OPEN || liq[b] > FULL >> 2 || liq[c] > FULL >> 1 || (liq[b] > 0 && kind[b] !== LIQUID.OIL) || (liq[c] > 0 && kind[c] !== LIQUID.OIL)) continue;
        const d = SLIDE;
        if (heat) w.temp[b] = mixed(w.temp[b], liq[b] + f.ice[b], w.temp[a], d);
        const q = share(sed[a], d, liq[a]);
        sed[a] -= q; sed[b] += q;
        if (liq[b] === 0) kind[b] = LIQUID.OIL;
        liq[a] -= d; liq[b] += d;
      }
    }
  }
}

// ---------- matter in liquid ----------
/** Ice thick enough to stand on. */
export function iceBlocks(w: World, i: number): boolean {
  return w.ext!.fluid!.ice[i] > FULL >> 1;
}

/**
 * Whether a loose grain stays where it is this tick: frozen in, sinking slowly, or clinging because it is damp. A grain
 * that floats is sent up instead. Draws nothing from matter's random sequence.
 */
export function holdLoose(w: World, i: number): boolean {
  const f = w.ext?.fluid;
  if (!f) return false;
  if (f.ice[i] > PORE >> 1) return true;
  if (w.fx[i] !== 0 || w.fy[i] !== 0) return false;
  const m = f.liq[i];
  if (m === 0) return false;
  const W = w.w;
  const { gx, gy } = w.params;
  const x = i % W, y = (i / W) | 0;
  if (gx === 0 && gy === 0) return ((w.tick + x * 5 + y) & 3) !== 0;
  const ax = x - gx, ay = y - gy;
  const over = ax >= 0 && ay >= 0 && ax < W && ay < w.h ? ay * W + ax : -1;
  const under = over >= 0 && f.liq[over] > FULL >> 2 && w.type[over] === M.EMPTY;
  if (under && f.rules & FR.floats) {
    w.fx[i] = -gx;
    w.fy[i] = -gy;
    return ((w.tick + x) & 1) !== 0;
  }
  if (under || m >= PORE - (PORE >> 3)) return ((w.tick + x * 5 + y) & 3) !== 0;
  if (f.rules & FR.react && m > PORE >> 2) {
    // damp grains cling: they drop straight down but do not slide off a slope
    const bx = x + gx, by = y + gy;
    if (bx >= 0 && by >= 0 && bx < W && by < w.h && w.type[by * W + bx] !== M.EMPTY) return true;
  }
  return false;
}

/** Matter that moves into liquid changes places with it, so a sinking grain makes no pressure jolt. */
export function tradePlaces(w: World, from: number, to: number): void {
  const f = w.ext?.fluid;
  if (!f) return;
  const keep = CLS_OF[w.type[to]] === PORES ? PORE : 0;
  const d = f.liq[to] - keep;
  if (d <= 0) return;
  if (f.liq[from] > 0 && f.kind[from] !== f.kind[to]) return;
  if (f.rules & FR.heat) w.temp[from] = mixed(w.temp[from], f.liq[from] + f.ice[from], w.temp[to], d);
  f.kind[from] = f.kind[to];
  f.liq[from] += d;
  f.liq[to] -= d;
}

/** Fastest flow past a grain: along its sides, in whole units a tick. */
function shear(w: World, f: Fluid, i: number, along: 0 | 1): number {
  const W = w.w;
  const { cls, liq, tr, td } = f;
  const x = i % W, y = (i / W) | 0;
  let best = 0;
  if (along === 0) {
    for (const j of [y > 0 ? i - W : -1, y < w.h - 1 ? i + W : -1]) {
      if (j < 0 || cls[j] !== OPEN || liq[j] < FULL >> 3) continue;
      const v = ((x > 0 ? tr[j - 1] : 0) + tr[j]) >> 1;
      if (Math.abs(v) > Math.abs(best)) best = v;
    }
  } else {
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1]) {
      if (j < 0 || cls[j] !== OPEN || liq[j] < FULL >> 3) continue;
      const v = ((y > 0 ? td[j - W] : 0) + td[j]) >> 1;
      if (Math.abs(v) > Math.abs(best)) best = v;
    }
  }
  return best;
}

/** A fast current rolls loose grains along; a faster one lifts them and carries them until it slows down. */
function carryGrains(w: World, f: Fluid): void {
  const { type } = w;
  const { x0, x1, sed, rng } = f;
  const W = w.w;
  const roots = w.ext!.plants && w.ext!.plants.rules & 64 ? w.ext!.plants.roots : null; // 64: PR.cycle
  const drag = (f.rules & FR.drag) !== 0, erode = (f.rules & FR.erode) !== 0;
  for (let y = 0; y < w.h; y++) {
    const r = y * W;
    for (let x = x0[y]; x <= x1[y]; x++) {
      const i = r + x;
      if (type[i] !== M.FEED || (roots && (roots[i] | roots[i - 1] | roots[i + 1]) !== 0)) continue; // v12: roots hold the bank
      const sx = shear(w, f, i, 0), sy = shear(w, f, i, 1);
      const ax = Math.abs(sx), ay = Math.abs(sy);
      const v = ax > ay ? ax : ay;
      if (v < DRAG_AT) continue;
      if (erode && v > ERODE_AT && sed[i] < CARRY_MAX && chance(rng, Math.min(16384, (v - ERODE_AT) >> 8))) {
        type[i] = M.EMPTY;
        w.energy[i] = 0;
        w.gene[i] = 0;
        w.age[i] = 0;
        sed[i] += GRAIN;
        continue;
      }
      if (drag && w.fx[i] === 0 && w.fy[i] === 0) {
        if (ax >= ay) w.fx[i] = sx > 0 ? 1 : -1;
        else w.fy[i] = sy > 0 ? 1 : -1;
      }
    }
  }
}

/** Carried grains sink where the water is slow and become a cell of feed again where enough of them lie. */
function settle(w: World, f: Fluid): void {
  const { sed, liq, cls, tr, td } = f;
  const { type } = w;
  const { gx, gy } = w.params;
  const W = w.w, H = w.h;
  const g = gy * W + gx;
  for (let k = 0; k < w.n; k++) {
    const i = g > 0 ? w.n - 1 - k : k; // the side gravity points to first
    const c = sed[i];
    if (c === 0) continue;
    const x = i % W, y = (i / W) | 0;
    const v = Math.max(Math.abs(tr[i]), Math.abs(td[i]), x > 0 ? Math.abs(tr[i - 1]) : 0, y > 0 ? Math.abs(td[i - W]) : 0);
    const wet = liq[i] > 0;
    const bx = x + gx, by = y + gy;
    const j = g !== 0 && bx >= 0 && by >= 0 && bx < W && by < H ? by * W + bx : -1;
    const open = j >= 0 && cls[j] === OPEN && type[j] === M.EMPTY;
    if (wet && v > REST_AT) continue;
    if (open) {
      const d = wet ? (c + 15) >> 4 : c;
      sed[i] = c - d;
      sed[j] += d;
    } else if (c >= GRAIN && type[i] === M.EMPTY && cls[i] === OPEN) {
      type[i] = M.FEED;
      w.energy[i] = 0;
      w.gene[i] = 0;
      w.age[i] = 0;
      sed[i] = c - GRAIN;
    }
  }
}

// ---------- heat ----------
const K_EDGE = 0.05; // the same spread as matter's: 0.2 shared over four sides
const RELAX = 0.0015;

/**
 * Heat where there is water or ice, after matter's own pass: a wet cell holds more heat, so it warms and cools more slowly,
 * and what leaves one cell enters its neighbour. Cells with no water in or beside them keep the value of matter's pass.
 */
export function diffuseWet(w: World, f: Fluid): void {
  if (!(f.rules & FR.heat)) return;
  const { temp, tempB, type } = w;
  const { liq, ice } = f;
  const W = w.w, H = w.h;
  const amb = w.params.ambient;
  const react = (f.rules & FR.react) !== 0;
  const env = w.ext!.env && w.ext!.env.rules & 8 ? w.ext!.env : undefined; // v13 (EV.heat)
  const deep = env ? Math.fround((env.climate.base + env.warm) / 1000) : 0;
  const wetAt = (j: number) => (liq[j] | ice[j]) !== 0;
  if (!extent(w, f, ice)) return;
  const { x0, x1 } = f;
  for (let y = 0; y < H; y++) {
    const r = y * W;
    for (let x = x0[y]; x <= x1[y]; x++) {
      const i = r + x;
      if (type[i] === M.HEATER) continue;
      const m = liq[i] + ice[i];
      const l = x > 0 ? i - 1 : -1, e = x < W - 1 ? i + 1 : -1, u = y > 0 ? i - W : -1, d = y < H - 1 ? i + W : -1;
      if (m === 0 && !((l >= 0 && wetAt(l)) || (e >= 0 && wetAt(e)) || (u >= 0 && wetAt(u)) || (d >= 0 && wetAt(d)))) continue;
      const t = temp[i];
      let q = 0;
      for (let k = 0; k < 4; k++) {
        const j = k === 0 ? l : k === 1 ? e : k === 2 ? u : d;
        if (j < 0) continue;
        // water boils hard against hot matter and pulls the heat out of it
        const hot = react && ((liq[i] > 0 && temp[j] > PH.BOIL && type[j] !== M.EMPTY && type[j] !== M.HEATER) || (liq[j] > 0 && t > PH.BOIL && type[i] !== M.EMPTY));
        q += (hot ? K_EDGE * 4 : K_EDGE) * (temp[j] - t);
      }
      const c = 1 + (CW * m) / FULL;
      let nt = t + q / c;
      nt += env ? (type[i] === M.EMPTY ? AIR_PULL * (amb - nt) : GROUND_PULL * (deep - nt)) / c : (RELAX * (amb - nt)) / c;
      tempB[i] = nt < 0 ? 0 : nt > 1 ? 1 : nt;
    }
  }
}

/**
 * Freezing, melting, boiling and dew. Each only acts on the heat beyond its mark and hands back or takes up the heat of the
 * change, so the temperature waits at the mark until the change is done. Amounts are whole and never lost.
 */
function changeState(w: World, f: Fluid): void {
  const { liq, ice, vap, kind } = f;
  const { temp, type } = w;
  const W = w.w;
  for (let i = 0; i < w.n; i++) {
    let m = liq[i], z = ice[i], v = vap[i];
    if ((m | z | v) === 0) continue;
    const cl = CLS_OF[type[i]];
    if (cl === SOLID) continue;
    const water = m === 0 || kind[i] === LIQUID.WATER;
    let t = temp[i];
    let c = 1 + (CW * (m + z)) / FULL;
    if (water && m > 0 && t < PH.FREEZE) {
      const d = Math.min(m, Math.floor(((PH.FREEZE - t) * c * FULL) / PH.L_ICE));
      m -= d; z += d;
      t += (d * PH.L_ICE) / FULL / c;
    } else if (z > 0 && t > PH.MELT) {
      const d = Math.min(z, Math.floor(((t - PH.MELT) * c * FULL) / PH.L_ICE));
      if (d > 0 && water) {
        if (m === 0) kind[i] = LIQUID.WATER;
        m += d; z -= d;
        t -= (d * PH.L_ICE) / FULL / c;
      }
    } else if (water && m > 0 && t > PH.BOIL) {
      const d = Math.min(m, Math.floor(((t - PH.BOIL) * c * FULL) / PH.L_STEAM));
      m -= d; v += d;
      t = (t * c - (d * STEAM_HEAT) / FULL) / (c - (CW * d) / FULL);
      c -= (CW * d) / FULL;
    }
    if (v > 0 || (m > 0 && t > PH.DAMP)) {
      const holds = t > PH.DAMP ? Math.floor((t - PH.DAMP) * 1.5 * FULL) : 0;
      if (v > holds && water && m + z < FULL && z < (FULL >> 2) * 3) {
        // only where there is room for it, so water shut in by oil does not swell. Thick steam turns to mist in the air; thin steam only where it meets something: a wall, grains, ice or water
        let d = v - holds;
        if (d > CRUMB) d = meets(w, f, i) ? (d + 15) >> 4 : d > FULL >> 4 ? (d + 63) >> 6 : 0;
        else if (!meets(w, f, i)) d = 0;
        d = Math.min(d, Math.max(0, Math.floor(((PH.BOIL - t) * c * FULL) / PH.L_STEAM)));
        if (d > 0) {
          if (m === 0) kind[i] = LIQUID.WATER;
          m += d; v -= d;
          t = (t * c + (d * STEAM_HEAT) / FULL) / (c + (CW * d) / FULL);
        }
      } else if (water && v < holds && m > 0) {
        // a free surface dries slowly
        const x = i % W;
        if ((i >= W && type[i - W] === M.EMPTY && liq[i - W] < CRUMB) || (i < w.n - W && type[i + W] === M.EMPTY && liq[i + W] < CRUMB) || (x > 0 && type[i - 1] === M.EMPTY && liq[i - 1] < CRUMB) || (x < W - 1 && type[i + 1] === M.EMPTY && liq[i + 1] < CRUMB)) {
          const d = Math.min(m, (holds - v) >> 9);
          m -= d; v += d;
          t = (t * c - (d * STEAM_HEAT) / FULL) / (c - (CW * d) / FULL);
        }
      }
    }
    temp[i] = t;
    liq[i] = m; ice[i] = z; vap[i] = v;
  }
}

function meets(w: World, f: Fluid, i: number): boolean {
  if (f.liq[i] >= FULL >> 3 || f.ice[i] > 0 || w.type[i] !== M.EMPTY) return true;
  const W = w.w, x = i % W;
  const at = (j: number) => w.type[j] !== M.EMPTY || f.ice[j] > 0 || f.liq[j] >= FULL >> 1;
  return (x > 0 && at(i - 1)) || (x < W - 1 && at(i + 1)) || (i >= W && at(i - W)) || (i < w.n - W && at(i + W));
}

/** Steam spreads out and rises, through water as bubbles too. */
function moveSteam(w: World, f: Fluid): void {
  const { vap, cls, qr, qd } = f;
  const W = w.w, H = w.h, n = w.n;
  let lo = 0, hi = n - 1;
  while (lo < n && vap[lo] === 0) lo++;
  if (lo === n) return;
  while (vap[hi] === 0) hi--;
  const top = Math.max(0, ((lo / W) | 0) - 1), end = Math.min(H, ((hi / W) | 0) + 2);
  const { gx, gy } = w.params;
  const lift = gx !== 0 && gy !== 0 ? 4 : 3;
  for (let axis = 0; axis < 2; axis++) {
    const step = axis === 0 ? 1 : W, q = axis === 0 ? qr : qd, g = axis === 0 ? gx : gy;
    for (let y = top; y < (axis === 0 || end < H ? end : H - 1); y++) {
      for (let x = 0; x < (axis === 0 ? W - 1 : W); x++) {
        const a = y * W + x, b = a + step;
        const va = vap[a], vb = vap[b];
        if ((va | vb) === 0 || cls[a] === SOLID || cls[b] === SOLID || cls[a] === ICED || cls[b] === ICED) { q[a] = 0; continue; }
        // it spreads as fast as one pass can without a cell giving more than it holds, and rises an eighth a pass
        let t = (((va - vb) * 7) / 32) | 0;
        if (g > 0) t -= vb >> lift; else if (g < 0) t += va >> lift;
        q[a] = t;
      }
    }
  }
  for (let y = top; y < end; y++) for (let x = 0; x < W; x++) {
    const a = y * W + x;
    if (x < W - 1 && qr[a] !== 0) { vap[a] -= qr[a]; vap[a + 1] += qr[a]; }
    if (y < H - 1 && qd[a] !== 0) { vap[a] -= qd[a]; vap[a + W] += qd[a]; }
  }
}

/** Everything the layer holds in one cell changes places with another's, heat included. */
function swapCells(w: World, f: Fluid, a: number, b: number): void {
  const { liq, ice, vap, kind, sed, cls } = f;
  let t = liq[a]; liq[a] = liq[b]; liq[b] = t;
  t = ice[a]; ice[a] = ice[b]; ice[b] = t;
  t = vap[a]; vap[a] = vap[b]; vap[b] = t;
  t = kind[a]; kind[a] = kind[b]; kind[b] = t;
  t = sed[a]; sed[a] = sed[b]; sed[b] = t;
  t = cls[a]; cls[a] = cls[b]; cls[b] = t;
  if (f.rules & FR.heat) { t = w.temp[a]; w.temp[a] = w.temp[b]; w.temp[b] = t; }
}

/** Oil is lighter than water: where water lies on oil they change places, so oil comes up and stays on top. */
function riseOil(w: World, f: Fluid): void {
  const { liq, ice, kind } = f;
  const { gx, gy } = w.params;
  const W = w.w, H = w.h;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if ((x + y + w.tick) & 1) continue;
    const a = y * W + x, bx = x + gx, by = y + gy;
    if (liq[a] === 0 || kind[a] !== LIQUID.WATER || bx < 0 || by < 0 || bx >= W || by >= H) continue;
    const b = by * W + bx;
    if (liq[b] === 0 || kind[b] !== LIQUID.OIL || (ice[a] | ice[b]) !== 0 || w.type[a] !== M.EMPTY || w.type[b] !== M.EMPTY) continue;
    swapCells(w, f, a, b);
  }
}

export const THICK = FULL >> 2;
/**
 * A piece of ice that touches nothing that holds it falls as one body, a cell a tick. Water it lands in is pushed up past
 * it, so nothing is lost, and it floats with about nine tenths under the surface.
 */
function moveIce(w: World, f: Fluid): void {
  const { ice, liq, sin: mark, out: q } = f;
  const { type } = w;
  const { gx, gy } = w.params;
  const W = w.w, H = w.h, n = w.n;
  const g = gy * W + gx;
  mark.fill(0);
  let tail = 0;
  for (const t of f.tips) for (const i of t.at) mark[i] = -1; // on its way over: it neither holds nor falls
  const near = (i: number, k: number): number => {
    const x = i % W;
    if (k === 0) return x > 0 ? i - 1 : -1;
    if (k === 1) return x < W - 1 ? i + 1 : -1;
    if (k === 2) return i >= W ? i - W : -1;
    return i < n - W ? i + W : -1;
  };
  let loose = 0;
  for (let i = 0; i < n; i++) {
    if (ice[i] < THICK || mark[i] !== 0) continue;
    let held = type[i] !== M.EMPTY;
    for (let k = 0; k < 4 && !held; k++) { const j = near(i, k); held = j < 0 || type[j] !== M.EMPTY; }
    if (held) { mark[i] = 1; q[tail++] = i; } else loose++;
  }
  if (loose === 0) return;
  const spread = (from: number, id: number): void => {
    for (let h = from; h < tail; h++) for (let k = 0; k < 4; k++) {
      const j = near(q[h], k);
      if (j >= 0 && mark[j] === 0 && ice[j] >= THICK) { mark[j] = id; q[tail++] = j; }
    }
  };
  spread(0, 1);
  const depth = (i: number): number => gy * ((i / W) | 0) + gx * (i % W);
  const slush = (f.rules & FR.topple) !== 0; // v11.10: half-frozen water carries a piece as water does
  let id = 1;
  for (let k = 0; k < n; k++) {
    const i = g > 0 ? n - 1 - k : k;
    if (ice[i] < THICK || mark[i] !== 0) continue;
    const from = tail;
    mark[i] = ++id;
    q[tail++] = i;
    spread(from, id);
    let line = 1 << 30, top = 1 << 30, end = -(1 << 30), rim = 0, wet = 0, down = true, up = true;
    for (let h = from; h < tail; h++) {
      const c = q[h], x = c % W, y = (c / W) | 0;
      top = Math.min(top, depth(c));
      end = Math.max(end, depth(c));
      for (let e = 0; e < 4; e++) {
        const j = near(c, e);
        if (j < 0 || j === c - g || mark[j] === id) continue;
        rim++;
        if (liq[j] + (slush ? ice[j] : 0) > FULL >> 1) { line = Math.min(line, depth(j)); wet++; }
      }
      const clear = (sx: number, sy: number): number => {
        const bx = x + sx, by = y + sy;
        if (bx < 0 || by < 0 || bx >= W || by >= H) return -1;
        const j = by * W + bx;
        return mark[j] === id || (type[j] === M.EMPTY && ice[j] < THICK) ? j : -1;
      };
      if (clear(gx, gy) < 0) down = false;
      const j = clear(-gx, -gy);
      if (j < 0 || (mark[j] !== id && liq[j] <= FULL >> 1)) up = false;
    }
    // v11.10: a long piece floats once water stands along half of it, not when a drop runs past
    if (slush && end - top > 4 && wet * 2 <= rim) line = 1 << 30;
    if (down && line < 1 << 30) {
      let under = 0;
      for (let h = from; h < tail; h++) if (depth(q[h]) >= line - 1) under++;
      if (under * 10 > (tail - from) * 9) down = false;
    }
    if (line > top) up = false; // water that only lies on it does not lift it
    if (up) down = false;
    if (!up && !down) {
      if (line < 1 << 30 && f.rules & FR.topple) tipOver(w, f, q, from, tail, mark, true);
      continue;
    }
    const s = down ? g : -g, way = down ? -1 : 1;
    q.subarray(from, tail).sort((a, b) => way * (depth(a) - depth(b)) || a - b);
    for (let h = from; h < tail; h++) {
      const c = q[h];
      swapCells(w, f, c, c + s);
      mark[c + s] = id;
      q[h] = c + s;
    }
    if (down && f.rules & FR.topple) tipOver(w, f, q, from, tail, mark, false);
  }
}

/** Thin ice (a frozen drop, snow) drops whenever there is room under it. What lands on ice joins it. */
function dropIce(w: World, f: Fluid): void {
  const { ice, liq, cls } = f;
  const { gx, gy } = w.params;
  const W = w.w, H = w.h;
  const g = gy * W + gx;
  const heat = (f.rules & FR.heat) !== 0;
  for (let k = 0; k < w.n; k++) {
    const i = g > 0 ? w.n - 1 - k : k;
    const z = ice[i];
    if (z === 0 || z >= THICK || cls[i] === PORES || cls[i] === SOLID) continue;
    const x = i % W, y = (i / W) | 0;
    const bx = x + gx, by = y + gy;
    if (bx < 0 || by < 0 || bx >= W || by >= H) continue;
    const j = by * W + bx;
    if (cls[j] !== OPEN || ice[j] + z > FULL || liq[j] > FULL >> 2 || (liq[j] > 0 && f.kind[j] !== LIQUID.WATER)) continue;
    if (heat) w.temp[j] = mixed(w.temp[j], liq[j] + ice[j], w.temp[i], z);
    ice[j] += z;
    ice[i] = 0;
    cls[i] = OPEN;
    cls[j] = ice[j] >= (FULL >> 2) * 3 ? ICED : OPEN;
  }
}

// ---------- tools ----------
export type Pour = 'water' | 'oil' | 'ice' | 'steam';

export function pourCell(w: World, f: Fluid, what: Pour, i: number): void {
  if (w.type[i] !== M.EMPTY) return;
  const have = f.liq[i] + f.ice[i];
  if (what === 'steam') {
    const d = Math.max(0, FULL - f.vap[i]);
    f.vap[i] += d;
    f.added += d;
    return;
  }
  const d = Math.max(0, FULL - have);
  if (d === 0) return;
  if (what === 'ice') {
    if (f.liq[i] > 0 && f.kind[i] !== LIQUID.WATER) return;
    f.ice[i] += d;
  } else {
    const kind = what === 'oil' ? LIQUID.OIL : LIQUID.WATER;
    if (f.liq[i] > 0 && f.kind[i] !== kind) return;
    if (kind !== LIQUID.WATER && f.ice[i] > 0) return;
    f.liq[i] += d;
    f.kind[i] = kind;
  }
  f.added += d;
}

export function eraseLiquid(f: Fluid, i: number): void {
  f.added -= f.liq[i] + f.ice[i] + f.vap[i];
  f.liq[i] = 0;
  f.ice[i] = 0;
  f.vap[i] = 0;
  f.sed[i] = 0;
  f.fr[i] = 0;
  f.fd[i] = 0;
}
