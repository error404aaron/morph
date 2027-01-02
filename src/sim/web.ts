/**
 * v14.4: a web of threads in the ground that nobody lays out. Small carriers wander through the soil. One that finds rich ground takes
 * a little of it and, as it goes on, leaves a thread that is strongest where it just was; one that has brought its load to hungry roots
 * leaves the other sort of thread in the same way. Carriers with a load turn toward the second sort, empty ones toward the first. Busy ways are
 * renewed, idle ones fade. What is left is a few ways between rich and hungry places; cut them and the carriers find others.
 *
 * What they carry are the plants' own nutrients. Everything here is a whole number, angles come from v12's table.
 */
import { M } from './materials';
import { chance, nextInt, nextU32 } from './rng';
import type { World } from './world';
import { COS, SIN, type Plants } from './plants';
import type { Life } from './life';

export const CARRIERS = 420;
/** Ground counts as rich above this, and as hungry below it where there are roots, in nutrients a cell. */
export const RICH = 1400, HUNGRY = 700;
const LOAD = 60;
/** Positions are in 1/64 cell. How far ahead they feel, how sharply they turn, how far they go in a tick. */
const AHEAD = 5, FEEL = 26, TURN = 20, PACE = 52;
/** A thread's greatest strength, and for how many ticks a carrier goes on laying after it was somewhere worth it. */
const MOST = 4000, FRESH = 700;

export function stepWeb(w: World, l: Life, p: Plants): void {
  const { toRich, toNeed, cx, cy, cd, cn, cf, rng } = l, { type } = w, { soil, roots } = p, W = w.w, n = w.n;
  // fading, a quarter of the rows a tick
  for (let y = 1 + (w.tick & 3); y < w.h - 1; y += 4) for (let i = y * W + 1, e = i + W - 2; i < e; i++) {
    const a = toRich[i], b = toNeed[i];
    if (a !== 0) toRich[i] = type[i] === M.FEED ? a - (a >> 7) - 1 : 0;
    if (b !== 0) toNeed[i] = type[i] === M.FEED ? b - (b >> 7) - 1 : 0;
  }
  if (l.carriers < CARRIERS) for (let q = 0; q < 6 && l.carriers < CARRIERS; q++) {
    const i = W + (nextU32(rng) % (n - 2 * W));
    if (type[i] !== M.FEED) continue;
    const c = l.carriers++;
    cx[c] = (i % W) * 64 + 32; cy[c] = ((i / W) | 0) * 64 + 32; cd[c] = nextInt(rng, 256); cn[c] = 0; cf[c] = 0;
  }
  for (let c = 0; c < l.carriers; c++) {
    const x = cx[c], y = cy[c], i = (y >> 6) * W + (x >> 6);
    if (type[i] !== M.FEED) { // dug out: what it had stays where it was
      soil[i] += cn[c];
      const z = --l.carriers;
      cx[c] = cx[z]; cy[c] = cy[z]; cd[c] = cd[z]; cn[c] = cn[z]; cf[c] = cf[z]; cn[z] = 0;
      c--;
      continue;
    }
    let d = cd[c];
    if (cn[c] === 0) { if (soil[i] > RICH) { cn[c] = Math.min(LOAD, soil[i] - RICH); soil[i] -= cn[c]; cf[c] = FRESH; d ^= 128; } } else if (soil[i] < HUNGRY && roots[i] !== 0) { soil[i] += cn[c]; cn[c] = 0; cf[c] = FRESH; d ^= 128; }
    const loaded = cn[c] > 0, follow = loaded ? toNeed : toRich, lay = loaded ? toRich : toNeed;
    const feel = (a: number): number => {
      const j = ((y + ((SIN[a & 255] * AHEAD) >> 4)) >> 6) * W + ((x + ((COS[a & 255] * AHEAD) >> 4)) >> 6);
      if (j < 0 || j >= n || type[j] !== M.FEED) return -1;
      return follow[j] + ((loaded ? soil[j] < HUNGRY && roots[j] !== 0 : soil[j] > RICH) ? MOST : 0);
    };
    const f = feel(d), a = feel(d - FEEL), b = feel(d + FEEL);
    if (f < a || f < b) d += a > b ? -TURN : b > a ? TURN : chance(rng, 32768) ? TURN : -TURN;
    else if (f <= 0) d += nextInt(rng, 25) - 12; // nothing to go by
    d += nextInt(rng, 9) - 4;
    const nx = x + ((COS[d & 255] * PACE) >> 10), ny = y + ((SIN[d & 255] * PACE) >> 10), j = (ny >> 6) * W + (nx >> 6);
    if (j >= 0 && j < n && type[j] === M.FEED) { cx[c] = nx; cy[c] = ny; } else d += 64 + nextInt(rng, 128);
    cd[c] = d & 255;
    if (cf[c] > 0) { cf[c]--; const s = cf[c] * 6 - (FRESH * 6 - MOST); if (s > lay[i]) lay[i] = s; } // the nearer to where it was, the stronger
  }
}
/** Strength of the thread in a cell, 0 to 1, for the eye. */
export const threadAt = (l: Life, i: number): number => Math.max(l.toRich[i], l.toNeed[i]) / MOST;
