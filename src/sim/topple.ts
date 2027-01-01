import { M } from './materials';
import { chance } from './rng';
import { FULL, THICK, type Fluid } from './fluid';
import type { World } from './world';

/**
 * v11.10: a piece of ice that lands on its end, or floats on end, tips over.
 *
 * The piece turns as a whole about the point it stands on. Each angle is worked out from the shape it had when it started,
 * with three whole-number shears, which move every cell to a cell of its own: nothing overlaps, nothing is lost, and every
 * device gets the same answer (the sines are written out below, never computed). What the ice moves into goes to the cells
 * it leaves. It stops at the first thing it would hit, so it can also come to lean.
 */
export interface Tip {
  /** Cell it turns about, the side it falls to (1 or -1) and the gravity it started under. */
  p: number;
  dir: number;
  g: number;
  /** Angle in 1/1024 of a right angle, and its speed in sixteenths of that a tick. */
  a: number;
  v: number;
  /** Shape at the start, two numbers a cell: toward the side it falls to, and up. And where each cell is now. */
  shape: number[];
  at: number[];
}
export const copyTip = (t: Tip): Tip => ({ ...t, shape: t.shape.slice(), at: t.at.slice() });

const SIN = [0, 1608, 3216, 4821, 6424, 8022, 9616, 11204, 12785, 14359, 15924, 17479, 19024, 20557, 22078, 23586, 25080, 26558, 28020, 29466, 30893, 32303, 33692, 35062, 36410, 37736, 39040, 40320, 41576, 42806, 44011, 45190, 46341, 47464, 48559, 49624, 50660, 51665, 52639, 53581, 54491, 55368, 56212, 57022, 57798, 58538, 59244, 59914, 60547, 61145, 61705, 62228, 62714, 63162, 63572, 63944, 64277, 64571, 64827, 65043, 65220, 65358, 65457, 65516, 65536];
const TAN_HALF = [0, 804, 1609, 2414, 3220, 4026, 4834, 5644, 6455, 7268, 8083, 8901, 9721, 10545, 11372, 12202, 13036, 13874, 14717, 15564, 16416, 17273, 18136, 19005, 19880, 20762, 21650, 22546, 23449, 24360, 25280, 26208, 27146, 28093, 29050, 30018, 30996, 31986, 32988, 34002, 35030, 36071, 37126, 38196, 39281, 40382, 41500, 42636, 43790, 44963, 46156, 47369, 48605, 49863, 51145, 52451, 53784, 55144, 56532, 57950, 59398, 60880, 62395, 63947, 65536];
const TURN = 1024;
const SPEED = 896;
const TOP_SPEED = 64 * 16;
/** Shorter than this it may stand. */
const TALL = 6;
/** Ice cells in its way that it breaks off in a tick; more than that stops it. */
const BREAKS = 3;

const look = (t: number[], a: number): number => {
  const k = a >> 4, r = a & 15;
  return k >= 64 ? t[64] : t[k] + (((t[k + 1] - t[k]) * r) >> 4);
};
const part = (v: number, k: number): number => Math.floor((v * k + 32768) / 65536);

/** Starts a piece tipping if it stands too tall for what holds it up. `q[from..tail)` are its cells, marked with one number. */
export function tipOver(w: World, f: Fluid, q: Int32Array, from: number, tail: number, mark: Int32Array, floating: boolean): void {
  const { gx, gy } = w.params;
  if (gx !== 0 && gy !== 0) return;
  const W = w.w, g = gy * W + gx, id = mark[q[from]];
  const side = (i: number): number => (gy !== 0 ? i % W : (i / W) | 0);
  const up = (i: number): number => (gy !== 0 ? -gy * ((i / W) | 0) : -gx * (i % W));
  let u0 = 1 << 30, u1 = -(1 << 30), h0 = 1 << 30, h1 = -(1 << 30), sum = 0, high = 0, ss = 0, uu = 0;
  for (let h = from; h < tail; h++) {
    const c = q[h], s = side(c), u = up(c), j = c + g;
    sum += s; high += u; ss += s * s; uu += u * u;
    if (u < u0) u0 = u;
    if (u > u1) u1 = u;
    if (j >= 0 && j < w.n && mark[j] !== id && (w.type[j] !== M.EMPTY || (f.ice[j] >= THICK && mark[j] === 1))) {
      if (s < h0) h0 = s;
      if (s > h1) h1 = s;
    }
  }
  const n = tail - from, tall = u1 - u0 + 1;
  if (tall < TALL) return;
  let dir: number, ps: number, pu: number;
  if (floating) {
    // on end: spread at least twice as far up and down as sideways (squares compared, whole numbers)
    if (uu * n - high * high <= 2 * (ss * n - sum * sum)) return;
    dir = 0;
    ps = Math.floor(sum / n);
    pu = Math.floor(high / n);
  } else {
    if (h1 < h0) return; // still falling
    const over = sum < h0 * n || sum > h1 * n;
    if (!over && tall <= (h1 - h0 + 1) * 3) return;
    dir = Math.sign(sum * 2 - (h0 + h1) * n);
    ps = dir < 0 ? h0 : h1;
    pu = 0;
  }
  if (dir === 0) {
    dir = chance(f.rng, 32768) ? 1 : -1;
    if (!floating && dir < 0) ps = h0;
  }
  if (!floating) {
    pu = 1 << 30;
    for (let h = from; h < tail; h++) if (side(q[h]) === ps && up(q[h]) < pu) pu = up(q[h]);
  }
  const shape: number[] = [], at: number[] = [];
  for (let h = from; h < tail; h++) { shape.push((side(q[h]) - ps) * dir, up(q[h]) - pu); at.push(q[h]); }
  f.tips.push({ p: gy !== 0 ? -gy * pu * W + ps : ps * W - gx * pu, dir, g, a: 0, v: 0, shape, at });
}

export function stepTips(w: World, f: Fluid): void {
  const g = w.params.gy * w.w + w.params.gx;
  f.tips = f.tips.filter((t) => t.g === g && turn(w, f, t));
}

/** One tick of the turn. False when it is over. */
function turn(w: World, f: Fluid, t: Tip): boolean {
  const { ice } = f;
  const { type } = w;
  const W = w.w, H = w.h, own = f.out;
  // what has melted or been rubbed out on the way is no longer part of it
  let n = 0, tall = 1;
  for (let k = 0; k < t.at.length; k++) {
    if (ice[t.at[k]] === 0) continue;
    t.at[n] = t.at[k];
    t.shape[n * 2] = t.shape[k * 2];
    t.shape[n * 2 + 1] = t.shape[k * 2 + 1];
    tall = Math.max(tall, Math.abs(t.shape[k * 2 + 1]));
    n++;
  }
  t.at.length = n;
  t.shape.length = n * 2;
  if (n < TALL) return false;
  const s0 = look(SIN, t.a);
  t.v = Math.min(TOP_SPEED, t.v + Math.max(1, Math.floor((SPEED * (s0 + 8192)) / 65536 / tall)));
  t.a = Math.min(TURN, t.a + (t.v >> 4));
  const S = look(SIN, t.a), T = look(TAN_HALF, t.a);
  const vert = w.params.gy !== 0, px = t.p % W, py = (t.p / W) | 0;
  own.fill(0);
  for (const i of t.at) own[i] = 1;
  const to: number[] = new Array(n);
  const place = (lift: number): boolean => {
    let hit = 0;
    for (let k = 0; k < n; k++) {
      let s = t.shape[k * 2], u = t.shape[k * 2 + 1];
      s += part(u, T);
      u -= part(s, S);
      s += part(u, T);
      u += lift;
      const x = vert ? px + s * t.dir : px - w.params.gx * u, y = vert ? py - w.params.gy * u : py + s * t.dir;
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      const i = y * W + x;
      if (type[i] !== M.EMPTY || (ice[i] >= THICK && own[i] === 0 && ++hit > BREAKS)) return false;
      to[k] = i;
    }
    return true;
  };
  // the corner it turns on may dip a cell or two into the ground: then it rides up by as much
  if (!place(0) && !place(1) && !place(2)) { rise(w, f, t); return false; }
  shift(w, f, t.at, to, own);
  t.at = to;
  if (t.a < TURN) return true;
  rise(w, f, t);
  return false;
}

/** A piece that ends its turn under water comes off the bottom by a cell, so it can float up. */
function rise(w: World, f: Fluid, t: Tip): void {
  const own = f.out;
  own.fill(0);
  for (const i of t.at) own[i] = 1;
  const to = t.at.map((i) => i - t.g);
  for (const i of to) if (i < 0 || i >= w.n || w.type[i] !== M.EMPTY || (own[i] === 0 && (f.liq[i] <= FULL >> 1 || f.ice[i] >= THICK))) return;
  shift(w, f, t.at, to, own);
  t.at = to;
}

/** Moves the content of cells `a` to cells `b` (each used once); what was in the way goes to the cells left behind. */
function shift(w: World, f: Fluid, a: number[], b: number[], own: Int32Array): void {
  const fields = [f.liq, f.ice, f.vap, f.kind, f.sed, f.cls, w.temp];
  const out: number[] = [];
  for (const i of b) { if (own[i] === 0) out.push(i); own[i] = 2; }
  const left = a.filter((i) => own[i] === 1);
  for (const q of fields) {
    const mine = a.map((i) => q[i]), theirs = out.map((i) => q[i]);
    for (let k = 0; k < b.length; k++) q[b[k]] = mine[k];
    for (let k = 0; k < left.length; k++) q[left[k]] = theirs[k];
  }
}
