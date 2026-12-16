import { M } from './materials';
import { nextInt, chance } from './rng';
import { createWorld, defaultParams, GRID_H, type Params, type World } from './world';
import { placeCell } from './inputs';

const Y = (f: number) => Math.round(GRID_H * f);
/** Key coordinates, exported so tests and docs can target structures. */
export const LAYOUT = {
  bridgeDeckY: Y(0.6),
  fireLatticeTop: Y(0.2),
  fireLatticeBottom: Y(0.76),
  fireFloorY: Y(0.9),
} as const;

export interface Experiment {
  id: string;
  name: string;
  blurb: string;
  hint: string;
  build: (seed: number) => World;
}

function frame(w: World): void {
  for (let x = 0; x < w.w; x++) {
    placeCell(w, x, M.WALL);
    placeCell(w, (w.h - 1) * w.w + x, M.WALL);
  }
  for (let y = 0; y < w.h; y++) {
    placeCell(w, y * w.w, M.WALL);
    placeCell(w, y * w.w + w.w - 1, M.WALL);
  }
}

function rect(w: World, x0: number, y0: number, x1: number, y1: number, mat: number, gene = 0): void {
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) if (x >= 0 && y >= 0 && x < w.w && y < w.h) placeCell(w, y * w.w + x, mat, gene);
}

function scatter(w: World, x0: number, y0: number, x1: number, y1: number, mat: number, p16: number): void {
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = y * w.w + x;
      if (w.type[i] === M.EMPTY && chance(w.rng, p16)) placeCell(w, i, mat);
    }
}

function world(seed: number, p: Partial<Params>): World {
  const w = createWorld(seed, undefined, undefined, { ...defaultParams(), ...p });
  frame(w);
  return w;
}

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'crystal-garden',
    name: 'Crystal Garden',
    blurb: 'Seeds capture drifting feed and grow lattices.',
    hint: 'Draw crystal seeds or heat a branch to melt it.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.15 });
      scatter(w, 1, 1, w.w - 2, w.h - 2, M.FEED, Math.floor(65536 * 0.28));
      for (let k = 0; k < 6; k++) {
        const x = 12 + nextInt(w.rng, w.w - 24);
        const y = 20 + nextInt(w.rng, w.h - 40);
        placeCell(w, y * w.w + x, M.CRYSTAL, k & 3);
      }
      return w;
    },
  },
  {
    id: 'healing-bridge',
    name: 'Self-Healing Bridge',
    blurb: 'Bonded mesh stores feed and rebuilds missing cells.',
    hint: 'Use Cut on the bridge and watch it regrow.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const d = LAYOUT.bridgeDeckY;
      rect(w, 1, d, 14, w.h - 2, M.WALL);
      rect(w, w.w - 15, d, w.w - 2, w.h - 2, M.WALL);
      rect(w, 15, d - 4, w.w - 16, d + 1, M.MESH);
      for (let x = 20; x < w.w - 20; x += 12) rect(w, x, d - 14, x + 1, d - 5, M.MESH);
      rect(w, 15, d - 16, w.w - 16, d - 15, M.MESH);
      scatter(w, 16, 12, w.w - 17, d - 40, M.FEED, Math.floor(65536 * 0.4));
      return w;
    },
  },
  {
    id: 'fire-lattice',
    name: 'Fire Lattice',
    blurb: 'Heat burns mesh to debris; it rebuilds once it cools.',
    hint: 'Heat the lattice, or erase the heater to let it heal.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const top = LAYOUT.fireLatticeTop;
      const bot = LAYOUT.fireLatticeBottom;
      const floor = LAYOUT.fireFloorY;
      for (let y = top; y <= bot; y += 10) rect(w, 10, y, w.w - 11, y + 1, M.MESH);
      for (let x = 10; x <= w.w - 11; x += 12) rect(w, x, top, x + 1, bot + 1, M.MESH);
      rect(w, 1, floor, w.w - 2, w.h - 2, M.WALL);
      scatter(w, 2, bot + 8, w.w - 3, floor - 1, M.FEED, Math.floor(65536 * 0.6));
      scatter(w, 2, 3, w.w - 3, top - 6, M.FEED, Math.floor(65536 * 0.3));
      rect(w, 58, floor - 4, 69, floor - 1, M.HEATER);
      return w;
    },
  },
  {
    id: 'replicator-soup',
    name: 'Replicator Soup',
    blurb: 'Replicators copy their genome into feed, with mutation.',
    hint: 'Colours are lineages. Raise mutation in the menu.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.2, mutation: 25 });
      scatter(w, 1, 1, w.w - 2, w.h - 2, M.FEED, Math.floor(65536 * 0.33));
      for (let k = 0; k < 8; k++) {
        const x = 8 + nextInt(w.rng, w.w - 16);
        const y = 8 + nextInt(w.rng, w.h - 16);
        placeCell(w, y * w.w + x, M.REPLICATOR, (k * 37) & 0b11100111);
      }
      return w;
    },
  },
  {
    id: 'avalanche',
    name: 'Avalanche',
    blurb: 'Loose matter under gravity, deflected by shelves.',
    hint: 'Push matter around or change gravity in the menu.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      scatter(w, 20, 3, w.w - 21, Y(0.3), M.FEED, Math.floor(65536 * 0.7));
      for (let k = 0; k < 6; k++) {
        const y = Y(0.36) + k * 16;
        const left = k % 2 === 0;
        for (let s = 0; s < 50; s++) {
          const x = left ? 8 + s : w.w - 9 - s;
          rect(w, x, y + (s >> 2), x, y + (s >> 2), M.WALL);
        }
      }
      rect(w, 40, w.h - 12, 87, w.h - 10, M.MESH);
      return w;
    },
  },
  {
    id: 'selection-pressure',
    name: 'Selection Pressure',
    blurb: 'A hot zone lets only heat-tolerant lineages survive.',
    hint: 'Watch new colours take the warm side over time.',
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.2, mutation: 60 });
      rect(w, 1, 1, 2, w.h - 2, M.HEATER);
      // dotted heater columns widen the hot zone without walling it off
      for (const hx of [18, 34, 50]) for (let y = 3; y < w.h - 3; y += 5) placeCell(w, y * w.w + hx, M.HEATER);
      scatter(w, 3, 1, w.w - 2, w.h - 2, M.FEED, Math.floor(65536 * 0.35));
      for (let k = 0; k < 10; k++) {
        const x = 70 + nextInt(w.rng, 50);
        const y = 10 + nextInt(w.rng, w.h - 20);
        placeCell(w, y * w.w + x, M.REPLICATOR, 0b00000010 | ((k & 1) << 6));
      }
      // pre-warm the heat field so the gradient exists at tick 0
      for (let y = 0; y < w.h; y++)
        for (let x = 0; x < w.w; x++) {
          const t = 0.2 + 0.75 * Math.max(0, 1 - x / 64);
          w.temp[y * w.w + x] = Math.fround(t);
        }
      return w;
    },
  },
];

export function getExperiment(id: string): Experiment {
  const e = EXPERIMENTS.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown experiment: ${id}`);
  return e;
}
