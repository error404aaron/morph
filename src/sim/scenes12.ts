/**
 * v12 scenes: the only ones with plants. Every older scene stays as it was; none of them is given a plant layer.
 */
import { M } from './materials';
import { nextInt } from './rng';
import { placeCell } from './inputs';
import type { World } from './world';
import { DAMP_GROUND, LIQUID, PORE, type Fluid } from './fluid';
import { createPlants, feedSoil, sow, type Plants } from './plants';
import { plantRulesOf, REL12 } from './rel12';
import { pour, rect, wet, world, type Experiment } from './experiments';

export const KIND = { GRASS: 0, FERN: 1, FLOWER: 2, TREE: 3, VINE: 4, LILY: 5 } as const;

export function green(w: World, seed: number): Plants {
  const p = createPlants(w.n, seed, plantRulesOf(REL12));
  w.ext!.plants = p;
  return p;
}
/** Ground from `top(x)` down to `bottom`: full of water from row `table` down, damp above it, with nutrients in every grain. */
export function soil(w: World, f: Fluid, p: Plants, top: (x: number) => number, bottom: number, table: number, rich: number, x0 = 1, x1 = w.w - 2, damp = DAMP_GROUND): void {
  for (let x = x0; x <= x1; x++) for (let y = Math.round(top(x)); y <= bottom; y++) {
    const i = y * w.w + x;
    if (w.type[i] !== M.EMPTY || f.liq[i] > 0) continue;
    placeCell(w, i, M.FEED);
    const m = y >= table ? PORE : damp;
    f.liq[i] = m;
    f.kind[i] = LIQUID.WATER;
    f.added += m;
  }
  feedSoil(w, p, x0, 1, x1, bottom, rich);
}
/** A seed on the ground under column x. */
export function plant(w: World, p: Plants, kin: number, x: number): void {
  let y = p.roof + 2;
  while (y < w.h - 2 && w.type[(y + 1) * w.w + x] === M.EMPTY) y++;
  sow(w, p, kin, x, y);
}
export function stone(w: World, cx: number, cy: number, rx: number, ry: number): void {
  for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) {
    const a = (x - cx) / (rx + 0.5), b = (y - cy) / (ry + 0.5);
    if (a * a + b * b <= 1) placeCell(w, y * w.w + x, M.WALL);
  }
}
/** A soft hump between 0 and 1, from whole-number steps, so every device builds the same ground. */
export const hump = (x: number, c: number, r: number): number => { const t = Math.max(0, 1 - Math.abs(x - c) / r); return t * t * (3 - 2 * t); };

const ALL: Experiment[] = [
  {
    id: 'sprout',
    name: 'First Sprout',
    blurb: 'One seed on a damp hill grows into a tree.',
    hint: 'Cut a branch and see where it grows again.',
    green: 2,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 142 - 12 * hump(x, 64, 60);
      soil(w, f, p, top, w.h - 2, 150, 1600);
      plant(w, p, KIND.TREE, 64);
      return w;
    },
  },
  {
    id: 'cellar',
    name: 'Root Cellar',
    blurb: 'Deep ground with stones in it. Roots feel their way round them.',
    hint: 'Pour water into the ground and watch the roots turn.',
    green: 3,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      for (const [x, y, a, b] of [[28, 116, 11, 5], [66, 108, 8, 4], [100, 122, 12, 6], [50, 134, 9, 4], [84, 142, 7, 4], [18, 144, 8, 5]]) stone(w, x, y, a, b);
      const top = (x: number) => 92 + 3 * hump(x, 20, 30) - 4 * hump(x, 90, 50);
      soil(w, f, p, top, w.h - 2, 132, 1200, 1, w.w - 2, 0);
      // a little rain has just fallen
      for (let x = 1; x < w.w - 1; x++) for (let y = Math.round(top(x)); y < top(x) + 7; y++) { const i = y * w.w + x; if (w.type[i] === M.FEED && f.liq[i] === 0) { f.liq[i] = PORE; f.added += PORE; } }
      [[KIND.TREE, 38], [KIND.FLOWER, 14], [KIND.GRASS, 60], [KIND.FLOWER, 76], [KIND.TREE, 98], [KIND.GRASS, 116]].forEach(([k, x]) => plant(w, p, k, x));
      return w;
    },
  },
  {
    id: 'frost',
    name: 'Frost Line',
    blurb: 'A warm pipe on the right, ice on the left. Plants creep toward the cold.',
    hint: 'Heat the cold side, or raise mutation in the menu.',
    green: 5,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.095, mutation: 90 });
      const f = wet(w, seed), p = green(w, seed);
      // a pipe just under the roots: warm enough to sow in, cased so that it does not boil the ground dry
      rect(w, 62, 136, w.w - 2, 138, M.WALL);
      for (let x = 64; x < w.w - 1; x += 7) rect(w, x, 137, Math.min(w.w - 2, x + 2), 137, M.HEATER);
      const top = (x: number) => 130 + 18 * hump(x, 26, 22) - 8 * hump(x, 104, 50);
      // the pond lies in a basin, or it would drain away into the ground
      for (let x = 2; x < 50; x++) { const y = Math.max(133, Math.round(top(x))); rect(w, x, y, x, y + 2, M.WALL); }
      soil(w, f, p, top, w.h - 2, 133, 1500, 1, 52);
      soil(w, f, p, top, w.h - 2, 150, 1500, 53);
      pour(w, f, 1, 134, 50, 148);
      for (let y = 0; y < w.h; y++) for (let x = 0; x < w.w; x++) {
        const t = x / w.w;
        w.temp[y * w.w + x] = Math.fround(0.085 + 0.17 * t * t);
      }
      [[KIND.GRASS, 44], [KIND.FERN, 52], [KIND.FLOWER, 62], [KIND.GRASS, 71], [KIND.TREE, 82], [KIND.FERN, 92], [KIND.FLOWER, 101], [KIND.GRASS, 109], [KIND.FLOWER, 118]].forEach(([k, x]) => plant(w, p, k, x));
      return w;
    },
  },
  {
    id: 'meadow',
    name: 'Meadow',
    blurb: 'Many seeds, one field. They race for light, water and room.',
    hint: 'Clear a gap with Erase and see who moves in.',
    green: 7,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2, mutation: 25 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 140 - 9 * hump(x, 24, 34) + 3 * hump(x, 66, 26) - 13 * hump(x, 106, 40);
      soil(w, f, p, top, w.h - 2, 148, 1500);
      plant(w, p, KIND.TREE, 106);
      plant(w, p, KIND.TREE, 20);
      for (let x = 7; x < w.w - 6; x += 5 + nextInt(w.rng, 3)) plant(w, p, [KIND.GRASS, KIND.FLOWER, KIND.FERN, KIND.FLOWER, KIND.GRASS][nextInt(w.rng, 5)], x);
      return w;
    },
  },
  {
    id: 'pond',
    name: 'Lily Pond',
    blurb: 'Lilies rise from the mud and lie on the water. Reeds line the bank.',
    hint: 'Drop seeds on the water, or pour more in.',
    green: 6,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 156 - 40 * hump(Math.max(0, x - 18), 0, 30) - 36 * hump(Math.max(0, 109 - x), 0, 26);
      soil(w, f, p, top, w.h - 2, 128, 1600);
      pour(w, f, 1, 126, w.w - 2, w.h - 2);
      for (const x of [50, 62, 76]) plant(w, p, KIND.LILY, x);
      for (const x of [18, 21, 24, 105, 108]) plant(w, p, KIND.GRASS, x);
      plant(w, p, KIND.TREE, 9);
      plant(w, p, KIND.FERN, 120);
      plant(w, p, KIND.FLOWER, 116);
      return w;
    },
  },
  {
    id: 'terrarium',
    name: 'Terrarium',
    blurb: 'A closed case under lamps. What the leaves give off drips from the lid.',
    hint: 'Nothing comes in or goes out. See how long it lasts.',
    green: 8,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2, mutation: 25 });
      const f = wet(w, seed), p = green(w, seed);
      rect(w, 1, 20, w.w - 2, 23, M.WALL);
      p.roof = 23;
      const top = (x: number) => 150 - 24 * hump(x, 116, 62) - 15 * hump(x, 12, 30);
      // a shelf high on the left, with a little ground on it
      for (let x = 1; x < 27; x++) for (let y = 74; y < 80; y++) if (x < 27 - (y - 74) * 3) placeCell(w, y * w.w + x, M.WALL);
      for (let x = 1; x < 23; x++) for (let y = 67; y < 74; y++) if (x < 23 - (73 - y) * 2) { const i = y * w.w + x; placeCell(w, i, M.FEED); f.liq[i] = DAMP_GROUND; f.added += DAMP_GROUND; }
      soil(w, f, p, top, w.h - 2, 146, 1500);
      pour(w, f, 1, 143, w.w - 2, w.h - 2);
      plant(w, p, KIND.TREE, 106);
      plant(w, p, KIND.VINE, 17);
      plant(w, p, KIND.LILY, 54);
      for (const [k, x] of [[KIND.FERN, 78], [KIND.FERN, 92], [KIND.GRASS, 84], [KIND.FLOWER, 98], [KIND.FLOWER, 117], [KIND.GRASS, 122], [KIND.GRASS, 6], [KIND.FERN, 11], [KIND.FLOWER, 31], [KIND.GRASS, 36]]) plant(w, p, k, x);
      return w;
    },
  },
  {
    id: 'bed',
    name: 'Garden Bed',
    blurb: 'One of each kind in rich ground, with room for more.',
    hint: 'Pick a seed and tap the ground.',
    green: 1,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 138 + 14 * hump(x, 92, 22);
      soil(w, f, p, top, w.h - 2, 146, 1800);
      pour(w, f, 72, 144, 112, 156);
      [[KIND.TREE, 16], [KIND.FERN, 34], [KIND.FLOWER, 50], [KIND.GRASS, 64], [KIND.LILY, 92], [KIND.VINE, 120]].forEach(([k, x]) => plant(w, p, k, x));
      return w;
    },
  },
];
export const PLANT_SCENES = ALL.filter((e) => (e.green ?? 0) <= REL12);

