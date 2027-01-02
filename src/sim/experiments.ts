import { M } from './materials';
import { nextInt, chance } from './rng';
import { createWorld, defaultParams, GRID_H, type Params, type World } from './world';
import { placeCell } from './inputs';
import { REL11, rulesOf } from './rel11';
import { createFluid, FULL, HEAD, LIQUID, type Fluid } from './fluid';
import { PLANT_SCENES } from './scenes12';
import { WEATHER_SCENES } from './scenes13';
import { LIFE_SCENES } from './scenes14';

const Y = (f: number) => Math.round(GRID_H * f);
/** Key coordinates, exported so tests and docs can target structures. */
export const LAYOUT = {
  bridgeDeckY: Y(0.6),
  fireLatticeTop: Y(0.2),
  fireLatticeBottom: Y(0.76),
  fireFloorY: Y(0.9),
} as const;

export interface Experiment {
  /** v11: a scene with the liquid layer, and the release it belongs to. */
  wet?: number;
  /** v12: a scene with plants, and the release it belongs to. */
  green?: number;
  /** v13: a scene with weather, and the release it belongs to. */
  sky?: number;
  /** v14: a scene with structure, threads, genes or own rules, and the release it belongs to. */
  life?: number;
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

export function rect(w: World, x0: number, y0: number, x1: number, y1: number, mat: number, gene = 0): void {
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

export function world(seed: number, p: Partial<Params>): World {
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

/** Gives a world the liquid layer. Everything after this may place liquid. */
export function wet(w: World, seed: number, rules = rulesOf(REL11)): Fluid {
  const f = createFluid(w.n, w.h, seed, rules);
  w.ext = { fluid: f };
  return f;
}
export function pour(w: World, f: Fluid, x0: number, y0: number, x1: number, y1: number, to: 'liq' | 'ice' = 'liq', kind: number = LIQUID.WATER): void {
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      const i = y * w.w + x;
      if (w.type[i] !== M.EMPTY || f.liq[i] + f.ice[i] > 0) continue;
      // standing water starts with the pressure of the water above it, so a pool is still from the first tick
      const up = i - w.w;
      const m = to === 'liq' && w.params.gy > 0 && f.liq[up] >= FULL ? f.liq[up] + HEAD : FULL;
      f[to][i] = m;
      f.kind[i] = kind;
      f.added += m;
    }
}
function drop(w: World, f: Fluid, cx: number, cy: number, r: number, kind: number = LIQUID.WATER, rx = r): void {
  for (let y = cy - r; y <= cy + r; y++) {
    const h = Math.floor(rx * Math.sqrt(Math.max(0, 1 - ((y - cy) * (y - cy)) / (r * r + r))));
    pour(w, f, cx - h, y, cx + h, y, 'liq', kind);
  }
}
/** A wall drawn as a slope, `t` cells thick. */
export function ramp(w: World, x0: number, y0: number, x1: number, y1: number, t: number, mat: number = M.WALL): void {
  const n = Math.abs(x1 - x0);
  for (let k = 0; k <= n; k++) {
    const x = x0 + (x1 > x0 ? k : -k), y = Math.round(y0 + ((y1 - y0) * k) / n);
    rect(w, x, y, x, y + t - 1, mat);
  }
}

/** v11 scenes: the only ones with a liquid layer. The six above are never given one. */
const WET: Experiment[] = [
  {
    id: 'dam',
    name: 'The Dam',
    blurb: 'A mesh dam holds back a lake above a dry valley.',
    hint: 'Pick Cut and open the dam.',
    wet: 2,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed);
      rect(w, 1, 104, 57, w.h - 2, M.WALL);
      ramp(w, 58, 104, 84, 140, w.h - 141);
      rect(w, 85, 140, w.w - 2, w.h - 2, M.WALL);
      for (let x = 58; x < 85; x++) for (let y = 139; y < w.h - 1; y++) placeCell(w, y * w.w + x, M.WALL);
      for (let y = 141; y < 164; y++) for (let x = 90; x < 121; x++) placeCell(w, y * w.w + x, M.EMPTY);
      for (let x = 90; x < 121; x++) placeCell(w, 140 * w.w + x, M.EMPTY);
      rect(w, 50, 52, 55, 103, M.MESH);
      pour(w, f, 1, 58, 49, 103);
      // grains in the valley for the flood to move
      for (let k = 0; k < 12; k++) rect(w, 94 + k, 163 - k, 116 - k, 163 - k, M.FEED);
      return w;
    },
  },
  {
    id: 'drops',
    name: 'Drops',
    blurb: 'Water and oil without weight pull themselves round.',
    hint: 'Push the drops together, or pour a new one.',
    wet: 3,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 0, ambient: 0.2 });
      const f = wet(w, seed);
      pour(w, f, 16, 22, 46, 52);
      pour(w, f, 76, 30, 112, 42);
      pour(w, f, 20, 80, 30, 120);
      drop(w, f, 82, 84, 18, LIQUID.OIL);
      pour(w, f, 40, 134, 60, 154);
      drop(w, f, 96, 132, 6, LIQUID.OIL, 17);
      for (let k = 0; k < 14; k++) {
        const x = 6 + nextInt(w.rng, w.w - 16), y = 6 + nextInt(w.rng, w.h - 16), r = 2 + nextInt(w.rng, 3);
        pour(w, f, x, y, x + r, y + r);
      }
      return w;
    },
  },
  {
    id: 'filter',
    name: 'Sand Filter',
    blurb: 'Water seeps through grains and drips out below.',
    hint: 'Drop feed into the water, or cut the mesh floor.',
    wet: 4,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed);
      ramp(w, 1, 40, 44, 82, 4);
      ramp(w, w.w - 2, 40, w.w - 45, 82, 4);
      rect(w, 41, 82, 44, 112, M.WALL);
      rect(w, w.w - 45, 82, w.w - 42, 112, M.WALL);
      // the floor has slots with a ledge under each: a grain comes to rest on the ledge, water runs off its sides
      for (let x = 45; x < w.w - 45; x++) if (x % 9 !== 4) placeCell(w, 112 * w.w + x, M.WALL);
      for (let x = 49; x < w.w - 45; x += 9) rect(w, x - 2, 114, x + 2, 114, M.WALL);
      rect(w, 45, 84, w.w - 46, 111, M.FEED);
      for (let y = 14; y < 84; y++) for (let x = 1; x < w.w - 1; x++) {
        const edge = Math.min(x, w.w - 1 - x);
        if (y >= 30 && (y < 40 || edge > y - 40)) pour(w, f, x, y, x, y);
      }
      ramp(w, 20, 128, 70, 140, 3);
      ramp(w, 108, 146, 58, 158, 3);
      rect(w, 88, 118, 104, 122, M.FEED);
      return w;
    },
  },
  {
    id: 'thaw',
    name: 'Thaw',
    blurb: 'Ice hangs in the cold. Heaters melt it, and drips freeze again.',
    hint: 'Heat the ice or cool the pool.',
    wet: 6,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.08 });
      const f = wet(w, seed);
      rect(w, 1, 14, w.w - 2, 18, M.WALL);
      rect(w, 27, 44, 33, 47, M.HEATER);
      rect(w, 64, 34, 70, 37, M.HEATER);
      rect(w, 99, 50, 105, 53, M.HEATER);
      for (let k = 0; k < 9; k++) {
        const x = 9 + k * 13 + nextInt(w.rng, 5), len = 22 + nextInt(w.rng, 34), r = 3 + nextInt(w.rng, 3);
        for (let y = 19; y < 19 + len; y++) {
          const h = Math.max(0, Math.round(r * (1 - (y - 19) / len)));
          pour(w, f, Math.max(1, x - h), y, Math.min(w.w - 2, x + h), y, 'ice');
        }
      }
      ramp(w, 8, 112, 58, 122, 3);
      ramp(w, 119, 128, 70, 138, 3);
      pour(w, f, 1, 150, w.w - 2, 162);
      pour(w, f, 1, 163, w.w - 2, w.h - 2);
      w.temp.fill(Math.fround(0.08));
      for (let y = 140; y < w.h; y++) for (let x = 0; x < w.w; x++) w.temp[y * w.w + x] = Math.fround(0.14);
      return w;
    },
  },
  {
    id: 'still',
    name: 'The Still',
    blurb: 'A heater boils the pool; steam cools on the roof and runs down the far side.',
    hint: 'Watch the right tank fill. Cool the roof to speed it up.',
    wet: 6,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed);
      rect(w, 72, 112, 76, w.h - 2, M.WALL);
      ramp(w, 1, 100, 98, 78, 4);
      ramp(w, 99, 78, w.w - 2, 90, 4);
      rect(w, 1, w.h - 6, 71, w.h - 2, M.WALL);
      rect(w, 18, w.h - 7, 54, w.h - 5, M.HEATER);
      pour(w, f, 1, 124, 71, w.h - 7);
      rect(w, 77, w.h - 6, w.w - 2, w.h - 2, M.WALL);
      // the pool starts warm, so the first steam comes within seconds
      for (let y = 124; y < w.h - 6; y++) for (let x = 1; x < 72; x++) w.temp[y * w.w + x] = Math.fround(0.56);
      return w;
    },
  },
  {
    id: 'river',
    name: 'River',
    blurb: 'A spring cuts its bed and lays the grains down where it slows.',
    hint: 'Put a wall in the stream and see where it goes.',
    wet: 7,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed);
      for (let x = 1; x < w.w - 1; x++) {
        const top = 58 + Math.round(x * 0.52 + 5 * Math.max(0, 1 - Math.abs(x - 52) / 12));
        rect(w, x, top, x, w.h - 2, M.FEED);
      }
      rect(w, 1, 150, w.w - 2, w.h - 2, M.WALL);
      rect(w, 1, 70, 5, 149, M.WALL);
      // the stream leaves over a sill into a drained shaft
      rect(w, 108, 60, w.w - 2, 149, M.EMPTY);
      rect(w, 106, 118, 108, 149, M.WALL);
      rect(w, 78, 112, 88, 118, M.WALL);
      rect(w, 1, 24, 14, 26, M.WALL);
      f.taps.push({ x: 13, y: 21, r: 2, rate: FULL >> 3, kind: LIQUID.WATER, temp: 0.2 }, ...[112, 118, 124].map((x) => ({ x, y: 146, r: 3, rate: -(FULL >> 1), kind: LIQUID.WATER, temp: 0.2 })));
      return w;
    },
  },
  {
    id: 'basin',
    name: 'Open Basin',
    blurb: 'An empty tank, a little water and some grains. Yours to fill.',
    hint: 'Pour water and build around it.',
    wet: 1,
    build(seed) {
      const w = world(seed, { gx: 0, gy: 1, ambient: 0.2 });
      const f = wet(w, seed);
      ramp(w, 1, 130, 40, w.h - 6, 5);
      ramp(w, w.w - 2, 130, w.w - 41, w.h - 6, 5);
      for (let y = 131; y < w.h - 1; y++) for (let x = 1; x < w.w - 1; x++) {
        const e = Math.min(x, w.w - 1 - x);
        if (w.type[y * w.w + x] === M.EMPTY && e < 40 && y > 130 + e) placeCell(w, y * w.w + x, M.WALL);
      }
      pour(w, f, 1, 150, w.w - 2, w.h - 2);
      rect(w, 6, 122, 26, 129, M.FEED);
      return w;
    },
  },
];
export const WET_SCENES = WET.filter((e) => (e.wet ?? 0) <= REL11);
/** Every scene by id: the six originals, the wet ones, the ones with plants, then the ones with weather. */
/** v15: a scene somebody made. There is one at a time: the one that is open. Its id is the same for all; what it is stands in its recipe. */
export const CUSTOM = 'custom';
let custom: Experiment = { id: CUSTOM, name: 'My scene', blurb: '', hint: '', build: (seed) => world(seed, { gx: 0, gy: 1, ambient: 0.2 }) };
export function setCustom(name: string, build: (seed: number) => World): void {
  custom = { id: CUSTOM, name, blurb: 'Made here.', hint: `${name}: made by you.`, build };
}
export const hasExperiment = (id: string): boolean => id === CUSTOM || [EXPERIMENTS, WET_SCENES, PLANT_SCENES, WEATHER_SCENES, LIFE_SCENES].some((l) => l.some((x) => x.id === id));

export function getExperiment(id: string): Experiment {
  if (id === CUSTOM) return custom;
  const e = EXPERIMENTS.find((x) => x.id === id) ?? WET_SCENES.find((x) => x.id === id) ?? PLANT_SCENES.find((x) => x.id === id) ?? WEATHER_SCENES.find((x) => x.id === id) ?? LIFE_SCENES.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown experiment: ${id}`);
  return e;
}
