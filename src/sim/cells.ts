/**
 * v14.5, 14.7 and 14.8 for replicators: each carries four inherited numbers and copies itself, with errors, into the grains beside it.
 * It does well where the warmth suits it and where neighbours leave it room, pays for what it is, and dies back into a grain.
 * Nobody picks winners: who leaves more copies is all there is.
 *
 * The genes, a byte each: the warmth it likes best; its pace (gains and spends faster, lives shorter); how much it gives to
 * neighbours; and how often its copies err, which is inherited and errs too.
 */
import { DX8, DY8, M } from './materials';
import { chance, nextInt } from './rng';
import type { World } from './world';
import { THICK } from './fluid';
import { moveCell } from './step';
import { LV, type Life } from './life';

export const geneWarm = (d: number): number => d & 255;
export const genePace = (d: number): number => (d >>> 8) & 255;
export const geneGive = (d: number): number => (d >>> 16) & 255;
export const geneErr = (d: number): number => d >>> 24;
export const dnaOf = (warm: number, pace: number, give: number, err: number): number => ((warm & 255) | ((pace & 255) << 8) | ((give & 255) << 16) | ((err & 255) << 24)) >>> 0;
/** The warmth (0 to 1) a gene likes best: 0 is just over freezing, 255 about 90 C. */
export const likes = (warm: number): number => 0.1 + warm * 0.0018;
/** Colour number of a genome: its family is drawn by the warmth it likes. */
const shade = (d: number): number => (geneWarm(d) >> 6) << 3 | ((geneWarm(d) >> 4) & 3) | (geneGive(d) >> 6) << 5;
/** What a giver spends 1 on does this much for each replicator beside it. */
const GIFT = 2;
/** Each cell lives in steps of this many ticks, a quarter of the rows at a time. */
const STEP = 4;
const READY = 96;

export function setDna(w: World, l: Life, i: number, d: number): void { l.dna[i] = d; w.gene[i] = shade(d); }

function copyWithErrors(w: World, l: Life, d: number): number {
  const rate = Math.min(60000, Math.floor((w.params.mutation * (64 + geneErr(d)) * 65536) / (1000 * 96)));
  if (rate === 0 || !chance(l.rng, rate)) return d;
  const at = nextInt(l.rng, 4) * 8, step = (1 + nextInt(l.rng, 24)) * (nextInt(l.rng, 2) ? 1 : -1);
  const v = Math.max(0, Math.min(255, ((d >>> at) & 255) + step));
  return ((d & ~(255 << at)) | (v << at)) >>> 0;
}

export function stepCells(w: World, l: Life): void {
  const { type, temp, energy, age, stamp, fx, fy } = w, { dna, rng } = l, W = w.w, H = w.h, f = w.ext!.fluid!;
  const mark = (w.tick + 1) >>> 0, turn = w.tick & (STEP - 1), pick = (l.rules & LV.select) !== 0, share = (l.rules & LV.share) !== 0, back = (w.tick & STEP) !== 0;
  for (let y = 1 + turn; y < H - 1; y += STEP) for (let q = 1; q < W - 1; q++) {
    const i = y * W + (back ? W - 1 - q : q);
    if (type[i] !== M.REPLICATOR) { if (dna[i] !== 0) dna[i] = 0; continue; }
    if (stamp[i] === mark) continue;
    let d = dna[i];
    if (d === 0) { d = dnaOf(64 + nextInt(rng, 128), 96 + nextInt(rng, 64), 32 + nextInt(rng, 64), 96 + nextInt(rng, 64)); setDna(w, l, i, d); }
    let room = 0;
    for (let k = 0; k < 8; k++) if (type[i + DY8[k] * W + DX8[k]] !== M.REPLICATOR) room++;
    const pace = genePace(d), off = Math.abs(temp[i] - likes(geneWarm(d)));
    const fit = pick ? Math.max(0, 256 - Math.floor(off * 1500)) : 150;
    const old = 500 + (255 - pace) * 2;
    const a = (age[i] = Math.min(65535, age[i] + STEP));
    // what it makes, less what it costs to be it, in 1/65536 of a unit a tick
    const net = STEP * (Math.min(65536, (fit * (96 + pace) * (2 + room)) >> 3) - 7000 - pace * 50);
    let e = energy[i];
    const size = net < 0 ? -net : net, units = (size >> 16) + (chance(rng, size & 65535) ? 1 : 0);
    e = net > 0 ? Math.min(255, e + units) : Math.max(0, e - units);
    if (e === 0 || temp[i] > 0.66 || (a > old && chance(rng, 600 * STEP))) {
      type[i] = M.FEED; energy[i] = w.gene[i] = 0; age[i] = 0; dna[i] = 0; stamp[i] = mark;
      continue;
    }
    if (share && e > 40) {
      const g = geneGive(d);
      if (g > 15 && chance(rng, g * 24 * STEP)) {
        e--; // the giver pays whether or not anybody is there
        for (let k = 0; k < 8; k++) { const j = i + DY8[k] * W + DX8[k]; if (type[j] === M.REPLICATOR) energy[j] = Math.min(255, energy[j] + GIFT); }
      }
    }
    if (e >= READY) {
      const s = nextInt(rng, 8);
      for (let k = 0; k < 8; k++) {
        const c = (s + k) & 7, j = i + DY8[c] * W + DX8[c], jx = j % W;
        if (type[j] !== M.FEED || jx === 0 || jx === W - 1 || j < W || j >= W * (H - 1)) continue;
        const half = e >> 1;
        type[j] = M.REPLICATOR; age[j] = 0; energy[j] = half; stamp[j] = mark;
        setDna(w, l, j, copyWithErrors(w, l, d));
        e -= half;
        break;
      }
    }
    energy[i] = e;
    stamp[i] = mark;
    // pushed, or drifting a little
    let dx = Math.sign(fx[i]), dy = Math.sign(fy[i]);
    if (dx === 0 && dy === 0) { if (!chance(rng, 1500 * STEP)) continue; const c = nextInt(rng, 8); dx = DX8[c]; dy = DY8[c]; }
    const j = i + dy * W + dx;
    if (type[j] === M.EMPTY && f.ice[j] < THICK) { moveCell(w, i, j, mark); dna[j] = d; dna[i] = 0; }
  }
}
export interface CellStats { n: number; mean: [number, number, number, number]; kinds: number }
/** Averages over the replicators of columns x0 to x1, and how many families (by colour number) make up most of them. */
export function cellStats(w: World, l: Life, x0 = 0, x1 = w.w): CellStats {
  const m: [number, number, number, number] = [0, 0, 0, 0], fam = new Map<number, number>();
  let n = 0;
  for (let i = 0; i < w.n; i++) {
    const x = i % w.w;
    if (w.type[i] !== M.REPLICATOR || x < x0 || x >= x1) continue;
    const d = l.dna[i];
    n++; m[0] += geneWarm(d); m[1] += genePace(d); m[2] += geneGive(d); m[3] += geneErr(d);
    fam.set(w.gene[i], (fam.get(w.gene[i]) ?? 0) + 1);
  }
  let h = 0;
  for (const c of fam.values()) h -= (c / n) * Math.log(c / n);
  return { n, mean: n ? (m.map((v) => v / n) as CellStats['mean']) : m, kinds: n ? Math.exp(h) : 0 };
}
