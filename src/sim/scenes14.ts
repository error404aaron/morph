/**
 * v14 scenes: the only ones where matter carries load, heals by plan, lives by its own genes or obeys rules of your own.
 */
import { M } from './materials';
import { chance, nextInt } from './rng';
import { placeCell } from './inputs';
import type { World } from './world';
import { FULL } from './fluid';
import type { Plants } from './plants';
import { createEnv, DAY, MILD } from './env';
import { pour, rect, wet, world, type Experiment } from './experiments';
import { green, hump, KIND, plant, soil, stone } from './scenes12';
import { createLife, LV, makeFrame, type Life } from './life';
import { dnaOf, setDna } from './cells';
import { PRESETS } from './custom';

/** Gives a world the layer, with the switches the scene is about. */
function alive(w: World, seed: number, rules: number): Life {
  const l = createLife(w.n, seed, rules);
  w.ext!.life = l;
  return l;
}
/** A still sky: the weather layer with every part off, so it changes nothing until somebody turns a part on. */
function still(w: World, seed: number): void {
  const e = createEnv(w.n, w.w, seed, { ...MILD, base: 200, season: 0 }, 0);
  e.clock = Math.round(DAY * 0.42);
  w.ext!.env = e;
}
/** Built structure: a block of wall that bears, cracks and remembers its shape. */
function built(w: World, l: Life, x0: number, y0: number, x1: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * w.w + x; placeCell(w, i, M.WALL); makeFrame(l, i); }
}
function hole(w: World, l: Life, x0: number, y0: number, x1: number, y1: number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * w.w + x; if (!l.frame[i]) continue; l.bound -= l.str[i]; l.str[i] = l.frame[i] = l.plan[i] = 0; placeCell(w, i, M.EMPTY); }
}
/** A half ring of built wall with its feet at row `y`. */
function arch(w: World, l: Life, cx: number, y: number, r: number, t: number): void {
  for (let b = y - r - t; b <= y; b++) for (let a = cx - r - t; a <= cx + r + t; a++) { const d = Math.sqrt((a - cx) * (a - cx) + (b - y) * (b - y)); if (d >= r && d < r + t) { const i = b * w.w + a; placeCell(w, i, M.WALL); makeFrame(l, i); } }
}
/** Grains strewn in a box, and a few replicators with genes of their own. */
function broth(w: World, l: Life, x0: number, y0: number, x1: number, y1: number, n: number, gene: (k: number) => number): void {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * w.w + x; if (w.type[i] === M.EMPTY && chance(w.rng, 40000)) placeCell(w, i, M.FEED); }
  for (let k = 0; k < n; k++) {
    const i = (y0 + 2 + nextInt(w.rng, y1 - y0 - 3)) * w.w + x0 + 2 + nextInt(w.rng, x1 - x0 - 3);
    placeCell(w, i, M.REPLICATOR); w.energy[i] = 60; setDna(w, l, i, gene(k));
  }
}
const BUILT = LV.stress | LV.adapt | LV.heal;

export const LIFE_SCENES: Experiment[] = [
  {
    id: 'span',
    name: 'Long Bridge',
    blurb: 'Every stone carries its share. Load it and it grows stronger where it must.',
    hint: 'Pick Grains and pile them on the deck. How much does it bear?',
    life: 1,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), l = alive(w, seed, LV.stress | LV.adapt);
      still(w, seed);
      for (let x = 1; x < 127; x++) { const t = x < 30 ? 96 : x > 97 ? 96 : 150 + Math.round(6 * hump(x, 64, 30)); for (let y = t; y < w.h - 1; y++) placeCell(w, y * w.w + x, M.WALL); }
      pour(w, f, 31, 138, 96, 149);
      built(w, l, 30, 92, 97, 95);
      arch(w, l, 47, 118, 15, 3); arch(w, l, 80, 118, 15, 3);
      built(w, l, 62, 96, 65, 149);
      for (let x = 34; x <= 94; x += 6) if (Math.abs(x - 47) > 6 && Math.abs(x - 80) > 6) for (let y = 96; y < 118; y++) { const i = y * w.w + x; if (w.type[i] === M.EMPTY) { built(w, l, x, y, x, y); } }
      return w;
    },
  },
  {
    id: 'arch',
    name: 'Arch and Beam',
    blurb: 'The same stone twice, bent and straight. See which one lasts.',
    hint: 'Drop the same load on both.',
    life: 3,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      wet(w, seed);
      const l = alive(w, seed, LV.stress);
      still(w, seed);
      rect(w, 1, 150, 126, w.h - 2, M.WALL);
      rect(w, 1, 110, 16, 149, M.WALL); rect(w, 56, 110, 71, 149, M.WALL); rect(w, 111, 110, 126, 149, M.WALL);
      arch(w, l, 36, 109, 20, 3);
      built(w, l, 68, 107, 114, 109);
      return w;
    },
  },
  {
    id: 'mending',
    name: 'Mending Wall',
    blurb: 'A wall that knows what it was, and builds it again from sand.',
    hint: 'Cut a hole in it and watch the edge call for grains.',
    life: 2,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      wet(w, seed);
      const l = alive(w, seed, BUILT);
      still(w, seed);
      rect(w, 1, 150, 126, w.h - 2, M.WALL);
      built(w, l, 40, 96, 87, 149);
      for (let x = 40; x < 86; x += 8) built(w, l, x, 91, x + 3, 95);
      hole(w, l, 58, 130, 69, 149); hole(w, l, 60, 127, 67, 129);
      for (const x of [47, 76]) hole(w, l, x, 108, x + 4, 116);
      for (const [x, r] of [[20, 17], [107, 17]] as const) for (let y = 150 - r; y < 150; y++) for (let a = -r; a <= r; a++) if (150 - y <= r - Math.abs(a) && x + a > 0 && x + a < 127) { const i = y * w.w + x + a; if (w.type[i] === M.EMPTY) placeCell(w, i, M.FEED); }
      return w;
    },
  },
  {
    id: 'threads',
    name: 'Thread Web',
    blurb: 'Under a poor field, carriers link the rich places with the hungry roots.',
    hint: 'Cut across a thread and see it find another way.',
    life: 4,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2, mutation: 30 });
      const f = wet(w, seed), p = green(w, seed), l = alive(w, seed, LV.web | LV.share | LV.vary | LV.select);
      still(w, seed);
      soil(w, f, p, (x) => 84 - 5 * hump(x, 30, 30) + 3 * hump(x, 92, 20), w.h - 2, 160, 420);
      stone(w, 46, 122, 9, 5); stone(w, 88, 132, 7, 6); stone(w, 20, 138, 6, 4);
      for (const [x, y] of [[16, 160], [64, 148], [112, 158], [108, 112]]) for (let b = -5; b <= 5; b++) for (let a = -6; a <= 6; a++) { const i = (y + b) * w.w + x + a; if (x + a > 0 && x + a < 127 && y + b < w.h - 1 && w.type[i] === M.FEED) { p.soil[i] += 26000; p.given += 26000; } }
      sow(w, p, [[KIND.TREE, 24], [KIND.FLOWER, 12], [KIND.GRASS, 38], [KIND.FERN, 50], [KIND.FLOWER, 62], [KIND.TREE, 78], [KIND.GRASS, 92], [KIND.FERN, 102], [KIND.FLOWER, 116]]);
      void l;
      return w;
    },
  },
  {
    id: 'climates',
    name: 'Two Climates',
    blurb: 'One family, cold on the left, hot on the right. Give it time.',
    hint: 'Run it at 4x. Colour is the warmth each one likes.',
    life: 7,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.32, mutation: 200 });
      wet(w, seed);
      const l = alive(w, seed, LV.breed | LV.select | LV.vary);
      l.tilt = 300;
      for (let x = 0; x < w.w; x++) for (let y = 0; y < w.h; y++) w.temp[y * w.w + x] = 0.32 + 0.3 * (x / 127 - 0.5);
      broth(w, l, 2, 40, 125, 136, 30, () => dnaOf(112 + nextInt(w.rng, 24), 116 + nextInt(w.rng, 24), 8, 120));
      return w;
    },
  },
  {
    id: 'givers',
    name: 'Givers and Takers',
    blurb: 'Half of them feed their neighbours at a cost. Who is left?',
    hint: 'Push them about to mix them, and giving stops paying.',
    life: 8,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.3, mutation: 0 });
      wet(w, seed);
      const l = alive(w, seed, LV.breed | LV.select | LV.share);
      broth(w, l, 14, 48, 113, 128, 70, (k) => dnaOf(k & 1 ? 30 : 200, 124, k & 1 ? 200 : 4, 120));
      for (let i = 0; i < w.n; i++) w.temp[i] = 0.3;
      // both sorts like the same warmth here; the colour tells them apart
      for (let i = 0; i < w.n; i++) if (w.type[i] === M.REPLICATOR) { const d = l.dna[i]; l.dna[i] = ((d & ~255) | 111) >>> 0; }
      return w;
    },
  },
  {
    id: 'bench',
    name: 'Rule Bench',
    blurb: 'Your own laws of nature, one line at a time.',
    hint: 'Open My rules at the top. It starts with fire.',
    life: 9,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), l = alive(w, seed, LV.custom);
      still(w, seed);
      rect(w, 1, 156, 126, w.h - 2, M.WALL);
      rect(w, 88, 140, 118, 155, M.EMPTY); pour(w, f, 90, 146, 118, 155); rect(w, 88, 142, 89, 155, M.WALL); rect(w, 119, 142, 120, 155, M.WALL);
      for (const x of [14, 34, 54, 74]) { rect(w, x, 88, x + 3, 155, M.MESH); for (let y = 92; y < 140; y += 12) rect(w, x - 7, y + ((x >> 1) & 3), x + 10, y + 1 + ((x >> 1) & 3), M.MESH); }
      for (let x = 92; x < 117; x++) for (let y = 128; y < 134; y++) if (chance(w.rng, 30000)) placeCell(w, y * w.w + x, M.FEED);
      rect(w, 14, 87, 17, 87, M.HEATER); rect(w, 55, 87, 56, 87, M.HEATER);
      l.custom = PRESETS[0].rules.map((r) => ({ ...r }));
      return w;
    },
  },
  {
    id: 'city',
    name: 'First City',
    blurb: 'Towers, trees, threads and weather on one piece of ground.',
    hint: 'Send a storm, or wash the ground from under a tower.',
    life: 10,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.19, mutation: 40 });
      const f = wet(w, seed), p = green(w, seed), l = alive(w, seed, BUILT | LV.web | LV.vary | LV.select | LV.share);
      const top = (x: number) => 146 - 10 * hump(x, 26, 30) - 6 * hump(x, 104, 26);
      for (let x = 1; x < 127; x++) for (let y = 168; y < w.h - 1; y++) placeCell(w, y * w.w + x, M.WALL);
      soil(w, f, p, top, 167, 160, 1300);
      const tower = (x: number, wide: number, high: number): void => {
        let g = 0;
        for (let a = x; a < x + wide; a++) g = Math.max(g, Math.round(top(a)));
        built(w, l, x, g - high, x + wide - 1, g + 5);
        for (let y = g - high + 3; y < g - 4; y += 6) for (let a = x + 2; a < x + wide - 2; a += 4) hole(w, l, a, y, a + 1, y + 2);
      };
      tower(8, 15, 46); tower(40, 19, 70); tower(74, 15, 38);
      built(w, l, 59, 112, 73, 114);
      pour(w, f, 62, 142, 71, 147);
      sow(w, p, [[KIND.TREE, 31], [KIND.FLOWER, 26], [KIND.GRASS, 36], [KIND.GRASS, 63], [KIND.FERN, 94], [KIND.TREE, 103], [KIND.FLOWER, 110], [KIND.GRASS, 116], [KIND.TREE, 122]]);
      const e = createEnv(w.n, w.w, seed, { ...MILD, base: 190, season: 60, swing: 16, cloud: 60, windy: 70 });
      e.clock = Math.round((8 * DAY) / 24);
      e.hum = 8 * FULL; e.sky = 24 * FULL; f.added += 32 * FULL;
      w.ext!.env = e;
      return w;
    },
  },
];
const sow = (w: World, p: Plants, list: [number, number][]): void => list.forEach(([k, x]) => plant(w, p, k, x));
