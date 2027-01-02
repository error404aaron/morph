/**
 * v13 scenes: the only ones with weather. No older scene is given any.
 */
import { M } from './materials';
import { nextInt } from './rng';
import { placeCell } from './inputs';
import type { World } from './world';
import { FULL } from './fluid';
import type { Plants } from './plants';
import { createEnv, DAY, MILD, SNOW, type Climate, type Env } from './env';
import { pour, rect, wet, world, type Experiment } from './experiments';
import { green, hump, KIND, plant, soil, stone } from './scenes12';

/** Gives a world weather. `damp` and `cloud` are the cells of water it starts with in the air and in the sky. */
function weather(w: World, seed: number, c: Partial<Climate>, hour: number, day = 0, damp = 8, cloud = 0): Env {
  const e = createEnv(w.n, w.w, seed, { ...MILD, ...c });
  e.clock = day * DAY + Math.round((hour * DAY) / 24);
  e.hum = damp * FULL; e.sky = cloud * FULL;
  w.ext!.fluid!.added += (damp + cloud) * FULL;
  w.ext!.env = e;
  return e;
}
/** Bedrock: everything below row `top(x)`. Water stands on it, so thin soil over it soaks through and runs. */
function rock(w: World, top: (x: number) => number): void {
  for (let x = 1; x < w.w - 1; x++) for (let y = Math.round(top(x)); y < w.h - 1; y++) placeCell(w, y * w.w + x, M.WALL);
}
const sowAll = (w: World, p: Plants, list: [number, number][]): void => list.forEach(([k, x]) => plant(w, p, k, x));

export const WEATHER_SCENES: Experiment[] = [
  {
    id: 'hillside',
    name: 'Hillside',
    blurb: 'Clouds gather, rain runs off the slope and a pond fills below.',
    hint: 'Tap the weather line at the top and make it pour.',
    sky: 3,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 158 - 52 * hump(x, 8, 92) - 30 * hump(x, 126, 34);
      rock(w, (x) => Math.min(168, top(x) + 9 + 3 * hump(x, 92, 20)));
      soil(w, f, p, top, w.h - 2, 170, 1700);
      sowAll(w, p, [[KIND.TREE, 20], [KIND.GRASS, 9], [KIND.FERN, 34], [KIND.FLOWER, 46], [KIND.GRASS, 58], [KIND.FLOWER, 112], [KIND.GRASS, 119]]);
      weather(w, seed, { base: 200, season: 0, swing: 14, cloud: 80, windy: 60 }, 8, 1, 10, 130);
      return w;
    },
  },
  {
    id: 'dunes',
    name: 'Dunes',
    blurb: 'Dry sand, two stones and a wind that will not rest.',
    hint: 'Turn the wind round, or wet the sand and see it hold.',
    sky: 2,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.22 });
      wet(w, seed);
      const p = green(w, seed);
      rect(w, 1, 158, w.w - 2, w.h - 2, M.WALL);
      stone(w, 84, 152, 6, 9); stone(w, 108, 156, 4, 5);
      for (let x = 1; x < w.w - 1; x++) {
        const y0 = Math.round(154 - 26 * hump(x, 34, 27) - 5 * hump(x, 64, 14));
        for (let y = y0; y < 158; y++) if (w.type[y * w.w + x] === M.EMPTY) placeCell(w, y * w.w + x, M.FEED);
      }
      void p;
      const e = weather(w, seed, { base: 230, season: 0, swing: 40, cloud: 400, windy: 170 }, 9, 1, 4);
      e.wind = e.gust = 170;
      return w;
    },
  },
  {
    id: 'snowfield',
    name: 'Snowfield',
    blurb: 'The last snow of winter lies over sleeping seeds.',
    hint: 'Wait for spring, or let it snow again in Weather.',
    sky: 4,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.1, mutation: 15 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 150 - 34 * hump(x, 24, 40) - 14 * hump(x, 92, 30);
      stone(w, 62, 146, 7, 6);
      soil(w, f, p, top, w.h - 2, 156, 1500);
      const e = weather(w, seed, { base: 160, season: 72, swing: 16, cloud: 26, windy: 80 }, 7, 6, 2, 34);
      w.temp.fill(Math.fround(0.104));
      for (let x = 1; x < w.w - 1; x++) {
        let y = 1;
        while (w.type[(y + 1) * w.w + x] === M.EMPTY) y++;
        for (let k = 0; k < 4; k++) { const i = (y - k) * w.w + x; e.snow[i] = SNOW; f.added += SNOW; }
      }
      sowAll(w, p, [[KIND.TREE, 26], [KIND.GRASS, 12], [KIND.GRASS, 40], [KIND.FERN, 80], [KIND.FLOWER, 92], [KIND.TREE, 104], [KIND.GRASS, 116]]);
      return w;
    },
  },
  {
    id: 'watershed',
    name: 'Watershed',
    blurb: 'Two slopes in the same rain. Only one of them has roots in it.',
    hint: 'Wait for rain and watch the bare side go.',
    sky: 6,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 156 - 50 * hump(Math.abs(x - 63.5), 0, 58);
      rock(w, (x) => Math.min(168, top(x) + 9));
      soil(w, f, p, top, w.h - 2, 167, 1900);
      for (let x = 12; x < 60; x += 4) plant(w, p, [KIND.GRASS, KIND.GRASS, KIND.FERN, KIND.FLOWER][nextInt(w.rng, 4)], x);
      weather(w, seed, { base: 205, season: 0, swing: 12, cloud: 110, windy: 40 }, 8, 1, 12, 112);
      return w;
    },
  },
  {
    id: 'longday',
    name: 'Long Day',
    blurb: 'Morning, noon, evening, night. A garden lives through them.',
    hint: 'Follow the shade, or set the hour in Weather.',
    sky: 7,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 142 - 8 * hump(x, 24, 30) + 5 * hump(x, 84, 24);
      soil(w, f, p, top, w.h - 2, 149, 1700);
      pour(w, f, 72, 145, 96, 152);
      sowAll(w, p, [[KIND.TREE, 24], [KIND.FERN, 14], [KIND.FERN, 36], [KIND.GRASS, 46], [KIND.FLOWER, 54], [KIND.GRASS, 62], [KIND.LILY, 84], [KIND.TREE, 110], [KIND.FLOWER, 102], [KIND.VINE, 119]]);
      weather(w, seed, { base: 200, season: 0, swing: 24, cloud: 70, windy: 50 }, 6, 1, 8);
      return w;
    },
  },
  {
    id: 'seasons',
    name: 'Four Seasons',
    blurb: 'A whole year in eight minutes: green, gold, white and green again.',
    hint: 'Speed it up, or jump to a season in Weather.',
    sky: 8,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.17, mutation: 25 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 142 - 14 * hump(x, 30, 38) - 8 * hump(x, 104, 34);
      soil(w, f, p, top, w.h - 2, 149, 1700);
      pour(w, f, 58, 141, 78, 150);
      sowAll(w, p, [[KIND.TREE, 30], [KIND.TREE, 104], [KIND.TREE, 13], [KIND.GRASS, 20], [KIND.FLOWER, 41], [KIND.FERN, 48], [KIND.GRASS, 54], [KIND.FLOWER, 84], [KIND.GRASS, 91], [KIND.FERN, 97], [KIND.FLOWER, 115], [KIND.GRASS, 121]]);
      weather(w, seed, { base: 168, season: 82, swing: 20, cloud: 45, windy: 70 }, 7, 0, 7, 10);
      return w;
    },
  },
  {
    id: 'valley',
    name: 'Living Valley',
    blurb: 'Wind, rain, snow, seasons and everything that grows, all at once.',
    hint: 'Switch one part off in Weather and see what depends on it.',
    sky: 9,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.175, mutation: 40 });
      const f = wet(w, seed), p = green(w, seed);
      const top = (x: number) => 158 - 40 * hump(x, 4, 52) - 34 * hump(x, 124, 48) - 5 * hump(x, 50, 12);
      stone(w, 20, 142, 7, 4); stone(w, 108, 146, 8, 4);
      soil(w, f, p, top, w.h - 2, 154, 1700);
      pour(w, f, 56, 149, 84, w.h - 2);
      sowAll(w, p, [[KIND.TREE, 12], [KIND.TREE, 114], [KIND.VINE, 122], [KIND.LILY, 66], [KIND.LILY, 76], [KIND.FERN, 20], [KIND.GRASS, 26], [KIND.FLOWER, 32], [KIND.FERN, 38], [KIND.GRASS, 44], [KIND.FLOWER, 49], [KIND.GRASS, 90], [KIND.FERN, 96], [KIND.FLOWER, 101], [KIND.GRASS, 107]]);
      weather(w, seed, { base: 172, season: 74, swing: 20, cloud: 40, windy: 90 }, 7, 0, 7, 16);
      return w;
    },
  },
];

