import { M, T, DX8, DY8, LATTICES, geneDir, geneTol, replThreshold, replMaxAge, replKillTemp } from './materials';
import { nextU32, nextInt, chance } from './rng';
import type { World } from './world';
import { diffuseWet, holdLoose, iceBlocks, stepFluid, tradePlaces } from './fluid';
import { carrySoil, holdRoots, stepPlants } from './plants';
import { EV, spreadHeat, stepEnv } from './env';
import { LV, stepLife } from './life';
import { stepStrikes } from './strike';

const DIFFUSE = 0.2;
const RELAX = 0.0015;
const MESH_ABSORB = 40;
const MESH_MAX_ENERGY = 220;
const MESH_REPAIR_COST = 30;

/** Advance the world by exactly one fixed tick. Pure function of state (deterministic). */
export function step(w: World): void {
  diffuseHeat(w);
  updateCells(w);
  decayForces(w);
  if (w.ext?.fluid) stepFluid(w, w.ext.fluid); // v11: only worlds with a liquid layer
  if (w.ext?.env) stepEnv(w, w.ext.fluid!, w.ext.env); // v13: only worlds with weather
  if (w.ext?.strikes) stepStrikes(w, w.ext.fluid!, w.ext.strikes); // v14: only worlds where somebody has switched them on
  if (w.ext?.life) stepLife(w, w.ext.life); // v14: only worlds with the layer
  if (w.ext?.plants) stepPlants(w, w.ext.plants); // v12: only worlds with a plant layer
  w.tick++;
}

/** v15: the same step in its parts, in the same order, for measuring what each costs. `step` stays as it is: a test holds the two together. */
export const PARTS: [string, (w: World) => void][] = [
  ['heat', diffuseHeat], ['matter', (w) => { updateCells(w); decayForces(w); }], ['fluid', (w) => { if (w.ext?.fluid) stepFluid(w, w.ext.fluid); }],
  ['env', (w) => { if (w.ext?.env) stepEnv(w, w.ext.fluid!, w.ext.env); }], ['strikes', (w) => { if (w.ext?.strikes) stepStrikes(w, w.ext.fluid!, w.ext.strikes); }],
  ['life', (w) => { if (w.ext?.life) stepLife(w, w.ext.life); }], ['plants', (w) => { if (w.ext?.plants) stepPlants(w, w.ext.plants); }],
];
export function stepParts(w: World, now: () => number, ms: Record<string, number>): void {
  for (const [k, f] of PARTS) { const t = now(); f(w); ms[k] = (ms[k] ?? 0) + now() - t; }
  w.tick++;
}

function diffuseHeat(w: World): void {
  const { w: W, h: H, temp, tempB, type } = w;
  if (w.ext?.env && w.ext.env.rules & EV.heat) { // v13
    spreadHeat(w, w.ext.env);
    diffuseWet(w, w.ext.fluid!);
    temp.set(tempB);
    return;
  }
  const amb = w.params.ambient;
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const i = row + x;
      if (type[i] === M.HEATER) {
        tempB[i] = 1;
        continue;
      }
      const t = temp[i];
      const l = x > 0 ? temp[i - 1] : t;
      const r = x < W - 1 ? temp[i + 1] : t;
      const u = y > 0 ? temp[i - W] : t;
      const d = y < H - 1 ? temp[i + W] : t;
      let nt = t + DIFFUSE * ((l + r + u + d) * 0.25 - t);
      nt += RELAX * (amb - nt);
      tempB[i] = nt < 0 ? 0 : nt > 1 ? 1 : nt;
    }
  }
  if (w.ext?.fluid) diffuseWet(w, w.ext.fluid); // v11
  w.temp.set(tempB);
}

function decayForces(w: World): void {
  const { fx, fy, n } = w;
  for (let i = 0; i < n; i++) {
    const a = fx[i];
    if (a !== 0) fx[i] = a > 0 ? a - 1 : a + 1;
    const b = fy[i];
    if (b !== 0) fy[i] = b > 0 ? b - 1 : b + 1;
  }
}

function updateCells(w: World): void {
  const W = w.w;
  const H = w.h;
  const type = w.type;
  const stamp = w.stamp;
  const mark = (w.tick + 1) >>> 0;
  const gy = w.params.gy;
  const forwardX = (w.tick & 1) === 0;
  // Process the gravity-facing side first so falling matter does not streak.
  const bottomUp = gy > 0 || (gy === 0 && (w.tick & 2) === 0);
  for (let yy = 0; yy < H; yy++) {
    const y = bottomUp ? H - 1 - yy : yy;
    for (let xx = 0; xx < W; xx++) {
      const x = forwardX ? xx : W - 1 - xx;
      const i = y * W + x;
      if (stamp[i] === mark) continue;
      const t = type[i];
      switch (t) {
        case M.FEED:
          if (w.ext && (holdLoose(w, i) || holdRoots(w, i))) break; // v11, v12
          moveLoose(w, x, y, i, mark);
          break;
        case M.CRYSTAL:
          updateCrystal(w, x, y, i, mark);
          break;
        case M.MESH:
          updateMesh(w, x, y, i, mark);
          break;
        case M.REPLICATOR:
          if (w.ext?.life && w.ext.life.rules & LV.breed) break; // v14: these live by their own genes
          updateReplicator(w, x, y, i, mark);
          break;
        default:
          break;
      }
    }
  }
}

export function moveCell(w: World, from: number, to: number, mark: number): void {
  w.type[to] = w.type[from];
  w.energy[to] = w.energy[from];
  w.gene[to] = w.gene[from];
  w.age[to] = w.age[from];
  w.type[from] = M.EMPTY;
  w.energy[from] = 0;
  w.gene[from] = 0;
  w.age[from] = 0;
  w.stamp[to] = mark;
  if (w.ext) { // v11, v12
    tradePlaces(w, from, to);
    carrySoil(w, from, to);
    const e = w.ext.env; // v13: snow changes places with what moves into it
    if (e && e.snow[to] !== 0) { const s = e.snow[from]; e.snow[from] = e.snow[to]; e.snow[to] = s; }
  }
}

function isEmptyAt(w: World, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < w.w && y < w.h && w.type[y * w.w + x] === M.EMPTY && !(w.ext?.fluid && iceBlocks(w, y * w.w + x));
}

/** Loose matter: forces override gravity; with neither, a slow random walk. Returns true if moved. */
function moveLoose(w: World, x: number, y: number, i: number, mark: number): boolean {
  let dx = w.fx[i];
  let dy = w.fy[i];
  dx = dx > 0 ? 1 : dx < 0 ? -1 : 0;
  dy = dy > 0 ? 1 : dy < 0 ? -1 : 0;
  if (dx === 0 && dy === 0) {
    dx = w.params.gx;
    dy = w.params.gy;
  }
  if (dx === 0 && dy === 0) {
    // Brownian motion
    if (!chance(w.rng, 16384)) return false;
    const d = nextInt(w.rng, 4) * 2;
    dx = DX8[d];
    dy = DY8[d];
    if (isEmptyAt(w, x + dx, y + dy)) {
      moveCell(w, i, (y + dy) * w.w + x + dx, mark);
      return true;
    }
    return false;
  }
  if (isEmptyAt(w, x + dx, y + dy)) {
    moveCell(w, i, (y + dy) * w.w + x + dx, mark);
    return true;
  }
  // Slide alternatives
  let ax1: number, ay1: number, ax2: number, ay2: number;
  if (dx === 0 || dy === 0) {
    // cardinal: try the two diagonals
    ax1 = dx === 0 ? -1 : dx;
    ay1 = dy === 0 ? -1 : dy;
    ax2 = dx === 0 ? 1 : dx;
    ay2 = dy === 0 ? 1 : dy;
  } else {
    ax1 = dx;
    ay1 = 0;
    ax2 = 0;
    ay2 = dy;
  }
  if (nextU32(w.rng) & 1) {
    const tx = ax1, ty = ay1;
    ax1 = ax2; ay1 = ay2; ax2 = tx; ay2 = ty;
  }
  if (isEmptyAt(w, x + ax1, y + ay1)) {
    moveCell(w, i, (y + ay1) * w.w + x + ax1, mark);
    return true;
  }
  if (isEmptyAt(w, x + ax2, y + ay2)) {
    moveCell(w, i, (y + ay2) * w.w + x + ax2, mark);
    return true;
  }
  return false;
}

function updateCrystal(w: World, x: number, y: number, i: number, mark: number): void {
  const temp = w.temp[i];
  if (temp > T.CRYSTAL_MELT) {
    w.type[i] = M.FEED;
    w.energy[i] = 0;
    w.stamp[i] = mark;
    return;
  }
  if (temp > T.CRYSTAL_GROW_MAX) return;
  // capture: growth probability rises as it gets colder
  const p = Math.floor((T.CRYSTAL_GROW_MAX - temp) * 40000);
  if (!chance(w.rng, p)) return;
  const lattice = LATTICES[w.gene[i] & 3];
  const d = lattice[nextInt(w.rng, lattice.length)];
  const nx = x + DX8[d];
  const ny = y + DY8[d];
  if (nx < 0 || ny < 0 || nx >= w.w || ny >= w.h) return;
  const j = ny * w.w + nx;
  if (w.type[j] === M.FEED) {
    w.type[j] = M.CRYSTAL;
    w.gene[j] = w.gene[i];
    w.energy[j] = 0;
    w.age[j] = 0;
    w.stamp[j] = mark;
  }
}

function updateMesh(w: World, x: number, y: number, i: number, mark: number): void {
  const W = w.w;
  if (w.temp[i] > T.MESH_BURN) {
    // burns to debris; blueprint survives so the structure can rebuild later
    w.type[i] = M.FEED;
    w.energy[i] = 0;
    w.stamp[i] = mark;
    return;
  }
  // bonds: count rigid neighbours (mesh or wall) in the 4-neighbourhood
  let bonds = 0;
  for (let d = 0; d < 8; d += 2) {
    const nx = x + DX8[d];
    const ny = y + DY8[d];
    if (nx < 0 || ny < 0 || nx >= W || ny >= w.h) continue;
    const t = w.type[ny * W + nx];
    if (t === M.MESH || t === M.WALL) bonds++;
  }
  if (bonds === 0) {
    // unbonded fragment behaves as loose matter and forgets its blueprint slot
    w.blue[i] = 0;
    moveLoose(w, x, y, i, mark);
    return;
  }
  // one random neighbour interaction per tick
  const d = nextInt(w.rng, 4) * 2;
  const nx = x + DX8[d];
  const ny = y + DY8[d];
  if (nx < 0 || ny < 0 || nx >= W || ny >= w.h) return;
  const j = ny * W + nx;
  const nt = w.type[j];
  if (nt === M.FEED && w.energy[i] < MESH_MAX_ENERGY) {
    // absorb feed as stored material
    w.type[j] = M.EMPTY;
    w.energy[i] = Math.min(255, w.energy[i] + MESH_ABSORB);
    w.stamp[j] = mark;
  } else if (nt === M.MESH) {
    // share stored material across the bond
    const total = w.energy[i] + w.energy[j];
    const a = total >> 1;
    w.energy[i] = a;
    w.energy[j] = total - a;
  } else if (
    nt === M.EMPTY &&
    w.blue[j] === M.MESH &&
    w.energy[i] >= MESH_REPAIR_COST &&
    w.temp[j] < T.MESH_REPAIR_MAX
  ) {
    // repair a missing blueprint cell
    w.type[j] = M.MESH;
    w.energy[i] -= MESH_REPAIR_COST;
    w.energy[j] = 0;
    w.gene[j] = 0;
    w.age[j] = 0;
    w.stamp[j] = mark;
  }
}

function updateReplicator(w: World, x: number, y: number, i: number, mark: number): void {
  const W = w.w;
  const g = w.gene[i];
  const age = w.age[i] + 1;
  w.age[i] = age > 65535 ? 65535 : age;
  if (w.temp[i] > replKillTemp(g) || age > replMaxAge(g)) {
    // death returns the cell's matter as feed
    w.type[i] = M.FEED;
    w.energy[i] = 0;
    w.gene[i] = 0;
    w.age[i] = 0;
    w.stamp[i] = mark;
    return;
  }
  // metabolism: gain energy every other tick; heat tolerance costs energy
  if ((age & 1) === 0) {
    const gain = 3 - geneTol(g);
    const e = w.energy[i] + gain;
    w.energy[i] = e > 255 ? 255 : e;
  }
  // replication into adjacent feed (matter is conserved)
  if (w.energy[i] >= replThreshold(g)) {
    const pref = geneDir(g);
    const start = chance(w.rng, 32768) ? pref : nextInt(w.rng, 8);
    for (let k = 0; k < 8; k++) {
      const d = (start + k) & 7;
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= w.h) continue;
      const j = ny * W + nx;
      if (w.type[j] !== M.FEED) continue;
      let child = g;
      if (w.params.mutation > 0 && nextInt(w.rng, 1000) < w.params.mutation) {
        child = g ^ (1 << nextInt(w.rng, 8));
      }
      const half = w.energy[i] >> 1;
      w.type[j] = M.REPLICATOR;
      w.gene[j] = child;
      w.energy[j] = half;
      w.age[j] = 0;
      w.energy[i] -= half;
      w.stamp[j] = mark;
      w.stamp[i] = mark;
      return;
    }
  }
  // pushed by forces like any matter
  if (w.fx[i] !== 0 || w.fy[i] !== 0) {
    moveLoose(w, x, y, i, mark);
    return;
  }
  // swim: biased random walk
  if (!chance(w.rng, 16384)) return;
  const d = chance(w.rng, 32768) ? geneDir(g) : nextInt(w.rng, 8);
  const nx = x + DX8[d];
  const ny = y + DY8[d];
  if (isEmptyAt(w, nx, ny)) moveCell(w, i, ny * W + nx, mark);
}
