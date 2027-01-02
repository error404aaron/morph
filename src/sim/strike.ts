/**
 * v14 strikes: lightning that the world feels. A layer of its own, made only when somebody switches it on, so a world that never had it
 * is exactly what it was. It has its own random numbers, is saved and replayed like everything else, and decides when and where a bolt
 * comes down; the picture (engine/storm14.ts) only shows it.
 *
 * A bolt looks for the tallest thing near where it comes down. What it finds there decides the rest:
 *   a plant burns, and fire goes from leaf to leaf where they are dry;
 *   dry sand melts along the bolt's way down and is left as a branch of glass;
 *   damp ground and water are heated past boiling, so they steam by the same rules as ever;
 *   built walls crack; rock only glows.
 * Nothing is made or lost but heat: burnt parts of a plant leave their water and nutrients where they stood.
 */
import { chance, nextInt, seedState } from './rng';
import { M } from './materials';
import type { World } from './world';
import { DAMP_GROUND, FULL, type Fluid } from './fluid';
import { drynessOf } from './env';
import { burnPlants, NK, NF, type Plants } from './plants';
import { placeCell } from './inputs';

export interface Strikes {
  /** 0 none, 1 now and then, 2 often. */
  bolts: number;
  /** Ticks until the next. */
  next: number;
  rng: Uint32Array;
  /** Ticks each cell goes on burning, and what has been melted to glass. */
  fire: Uint8Array;
  glass: Uint8Array;
  /** How many cells burn; less than 0 when that has to be looked up. Follows from `fire`. */
  burning: number;
  /** Used within a step only. */
  lit: Int32Array;
  reach: Uint8Array;
  // ---- the last bolt, for the eye: not state, nothing in the world reads it ----
  seq: number;
  x: number;
  y: number;
}
export const STRIKE_ARRAYS = ['fire', 'glass'] as const;
export const STRIKE_NUMBERS = ['bolts', 'next'] as const;
/** Ticks between bolts, least and most: the same as the picture's own storms at normal speed. */
const GAPS = [[0, 0], [660, 1560], [240, 540]];
const LOOK = 16; // how far aside it turns for something taller
const LEAF_BURNS = 46, WOOD_BURNS = 110;

export function createStrikes(cells: number, seed: number): Strikes {
  return { bolts: 0, next: 0, rng: seedState((seed ^ 0x2f6d1c83) >>> 0), fire: new Uint8Array(cells), glass: new Uint8Array(cells), lit: new Int32Array(cells), reach: new Uint8Array(cells), seq: 0, x: 0, y: 0, burning: -1 };
}
export function copyStrikes(d: Strikes, s: Strikes): void {
  d.bolts = s.bolts; d.next = s.next;
  d.burning = -1; // looked up again
  d.rng.set(s.rng); d.fire.set(s.fire); d.glass.set(s.glass);
}
export function cloneStrikes(s: Strikes): Strikes { const d = createStrikes(s.fire.length, 0); copyStrikes(d, s); return d; }

/** Switches them: 0 off, 1 now and then, 2 often, and 3 to 255 one bolt now, at that column less 3. Fires already burning go on. */
export function setBolts(w: World, value: number): void {
  const x = w.ext;
  if (!x?.env || !x.fluid) return;
  const v = Math.round(value);
  if (!(v >= 0 && v < w.w + 3)) return;
  const s = (x.strikes ??= createStrikes(w.n, w.rng[0] ^ w.tick));
  if (v >= 3) strike(w, x.fluid, s, v - 3, 0);
  else { s.bolts = v; s.next = v === 0 ? 0 : 60 + nextInt(s.rng, 120); }
}

export function stepStrikes(w: World, f: Fluid, s: Strikes): void {
  if (s.bolts > 0 && --s.next <= 0) {
    const [a, b] = GAPS[s.bolts] ?? GAPS[1];
    s.next = a + nextInt(s.rng, b - a);
    strike(w, f, s, 3 + nextInt(s.rng, w.w - 6), LOOK);
  }
  burn(w, f, s);
}

/** Height of the first thing in each column that a bolt could reach, plants too. */
function tallest(w: World, f: Fluid, x: number, plant: Int16Array | null): number {
  let y = 1;
  for (let i = w.w + x; y < w.h - 1 && w.type[i] === M.EMPTY && f.ice[i] < FULL >> 2 && f.liq[i] < FULL >> 2; i += w.w) y++;
  return plant && plant[x] < y ? plant[x] : y;
}

function strike(w: World, f: Fluid, s: Strikes, at: number, look: number): void {
  const W = w.w, H = w.h, p = w.ext!.plants, l = w.ext!.life;
  let crown: Int16Array | null = null;
  if (p) {
    crown = new Int16Array(W).fill(H);
    for (let k = 0; k < p.n; k++) { if (p.kind[k] === NK.ROOT) continue; const x = p.x[k] >> 6, y = p.y[k] >> 6; if (x >= 0 && x < W && y >= 1 && y < crown[x]) crown[x] = y; }
  }
  let x = at, best = -1e9;
  for (let d = -look; d <= look; d++) {
    const c = at + d;
    if (c < 1 || c > W - 2) continue;
    const v = (H - tallest(w, f, c, crown)) * 4 - Math.abs(d) * 3;
    if (v > best) { best = v; x = c; }
  }
  const y = Math.min(H - 2, tallest(w, f, x, crown)), i = y * W + x;
  s.seq++; s.x = x; s.y = y;
  const near = (r: number, each: (j: number, d: number) => void): void => { for (let b = Math.max(1, y - r); b <= Math.min(H - 2, y + r); b++) for (let a = Math.max(1, x - r); a <= Math.min(W - 2, x + r); a++) { const d = (a - x) * (a - x) + (b - y) * (b - y); if (d <= r * r + 1) each(b * W + a, d); } };
  if (crown && crown[x] <= y && w.type[i] === M.EMPTY) { // a plant: it catches, down from the crown, whatever the weather
    near(3, (j) => { if (w.type[j] === M.EMPTY) w.temp[j] = Math.max(w.temp[j], 0.85); });
    for (let k = 0; k < p!.n; k++) { if (p!.kind[k] === NK.ROOT || p!.par[k] < 0) continue; const a = p!.x[k] >> 6, b = p!.y[k] >> 6; if (Math.abs(a - x) <= 3 && b >= y - 1 && b <= y + 9) s.fire[b * W + a] = burnFor(p!, k, s.rng); }
    s.burning = 1;
    return;
  }
  const t = w.type[i];
  if (t === M.FEED) {
    near(3, (j, d) => { w.temp[j] = Math.max(w.temp[j], 1 - d * 0.04); if (w.type[j] === M.FEED && !p?.roots[j]) { w.fy[j] = -4; w.fx[j] = (j % W) > x ? 3 : (j % W) < x ? -3 : 0; } });
    // the way down through dry grains, a step to one side now and then, sometimes a second arm
    const melt = (a: number, b: number, deep: number): void => {
      for (let q = 0; q < deep && b < H - 2; q++) {
        const j = b * W + a;
        if (s.glass[j] === 0) {
          if (w.type[j] !== M.FEED || f.liq[j] > DAMP_GROUND >> 1) return;
          placeCell(w, j, M.WALL);
          s.glass[j] = 1; w.temp[j] = 1; w.fx[j] = w.fy[j] = 0;
        }
        const turn = nextInt(s.rng, 5);
        if (turn === 0 && a > 2) { a--; if (nextInt(s.rng, 2)) b++; } else if (turn === 1 && a < W - 3) { a++; if (nextInt(s.rng, 2)) b++; } else b++;
        if ((q === 3 || q === 8) && deep > 9 && nextInt(s.rng, 3) !== 0) { const side = nextInt(s.rng, 2) ? 1 : -1; for (let g = 1, n = 2 + nextInt(s.rng, 4); g <= n; g++) melt(a + side * g, b + (g >> 1), 1); }
      }
    };
    melt(x, y, 13 + nextInt(s.rng, 9));
  } else if (t === M.EMPTY) near(3, (j) => { if (f.liq[j] > 0) { w.temp[j] = 1; w.fy[j] = -5; } }); // water, or ice
  else if (l && l.frame[i]) near(2, (j) => { if (l.frame[j]) { l.brk[j] |= 3; w.temp[j] = Math.max(w.temp[j], 0.7); } });
  else near(2, (j, d) => { w.temp[j] = Math.max(w.temp[j], 1 - d * 0.06); });
}

const burnFor = (p: Plants, k: number, rng: Uint32Array): number => { const woody = p.gir[k] > 40 && p.leaf[k] === 0; return (woody ? WOOD_BURNS : LEAF_BURNS) + nextInt(rng, woody ? 60 : 30); };

/** Fire: it heats what it touches, goes to dry leaves beside and above it, and goes out in rain, snow and water. */
function burn(w: World, f: Fluid, s: Strikes): void {
  const { fire, glass } = s, W = w.w, e = w.ext!.env!, p = w.ext!.plants;
  if (s.burning === 0 && (w.tick & 31) !== 0) return; // nothing burns; glass is only looked over now and then
  let any = 0, ash = false;
  if ((w.tick & 31) === 0) for (let i = 0; i < w.n; i++) if (glass[i] && w.type[i] !== M.WALL) glass[i] = 0; // cut, erased or changed
  const lit = s.lit, reach = s.reach;
  const out = e.n > 24 ? 9000 : 0; // in real rain
  for (let i = W; i < w.n - W; i++) {
    const t = fire[i];
    if (t === 0) continue;
    if (f.liq[i] > FULL >> 3 || e.snow[i] > 0 || w.type[i] !== M.EMPTY || (out > 0 && chance(s.rng, out))) { fire[i] = 0; continue; }
    if (t === 1 && (w.tick & 7) !== 7) { lit[any++] = i; continue; } // what is burnt out goes all at once, every eighth tick
    fire[i] = t - 1;
    if (t === 1) { fire[i] = 0; glass[i] |= 2; ash = true; } // burnt out: the mark is taken off again below, in this same step
    else { lit[any++] = i; if (w.temp[i] < 0.62) w.temp[i] = 0.62; }
  }
  if (p && ash) { burnPlants(w, p, (c) => (glass[c] & 2) !== 0); for (let i = 0; i < w.n; i++) glass[i] &= 1; }
  s.burning = any;
  if (!p || any === 0) return;
  const base = e.n > 24 ? 90 : 110 + Math.min(1400, drynessOf(e) * 13); // of 65,536 a tick, for each share of fire that reaches it
  const at = (k: number): number => { if (p.kind[k] === NK.ROOT || p.par[k] < 0 || p.form[k] & NF.FLOAT) return -1; const i = (p.y[k] >> 6) * W + (p.x[k] >> 6); return i < 2 * W || i >= w.n - 2 * W || w.type[i] !== M.EMPTY || f.liq[i] > FULL >> 3 ? -1 : i; };
  // how much fire stands close to each cell; what burns below counts twice
  for (let c = 0; c < any; c++) for (let b = -2; b <= 2; b++) for (let a = -2, j = lit[c] - b * W - 2; a <= 2; a++, j++) if (j >= 0) reach[j] += b > 0 ? 2 : 1;
  for (let k = 0; k < p.n; k++) {
    const near = (p.y[k] >> 6) * W + (p.x[k] >> 6), i = reach[near] === 0 && (p.par[k] < 0 || fire[(p.y[p.par[k]] >> 6) * W + (p.x[p.par[k]] >> 6)] === 0) ? -1 : at(k);
    if (i < 0) continue;
    // along the branch, and more easily up it than down
    const q = at(p.par[k]);
    if (q >= 0 && fire[i] === 0 !== (fire[q] === 0)) {
      if (fire[i] === 0) { if (chance(s.rng, 6 * base)) fire[i] = burnFor(p, k, s.rng); } else if (chance(s.rng, 4 * base)) fire[q] = burnFor(p, p.par[k], s.rng);
    }
    if (fire[i] !== 0) continue;
    // from what burns close by
    const n = reach[i];
    if (n > 0 && chance(s.rng, Math.min(n, 8) * base)) fire[i] = burnFor(p, k, s.rng);
  }
  for (let c = 0; c < any; c++) for (let b = -2; b <= 2; b++) reach.fill(0, Math.max(0, lit[c] - b * W - 2), Math.max(0, lit[c] - b * W + 3));
}
