import { M, LATTICES, DX8, DY8 } from '../../sim/materials';
import type { World } from '../../sim/world';

/**
 * MORPH v3 matter tracker. Pure, DOM-free and GL-free so it runs in unit tests.
 *
 * The simulation moves whole cells between grid slots. The tracker watches the grid between frames and
 * gives every occupied cell a visual "body" that keeps its identity when it moves: a matching departure
 * within a few cells hands over its seed, growth and visual offset, and the offset then eases back to zero.
 * That turns discrete ticks into continuous motion. Cells that appear from nothing grow in; cells that
 * vanish or transform are reported as events so the renderer can show assembly, damage and repair.
 *
 * Reads the world only. Never touches the simulation RNG (seeds come from a fixed integer hash).
 */

export const EV_BIRTH = 1; // a new body appeared (from = what was there before: EMPTY or the material it replaced)
export const EV_DEATH = 2; // a body vanished without a matching arrival
export const EV_STRIDE = 5; // kind, x, y, material, from/to
const EV_MAX = 6000;

/** Ghost body: an empty cell whose blueprint says mesh (the shape a damaged structure will repair into). */
export const GHOST = 7;

const MAX_OFFSET = 3; // cells; larger hand-overs snap
const EASE_RATE = 22; // 1/s exponential return of the visual offset
const GROW_RATE = 3.2; // 1/s growth of a newborn body

// Neighbour offsets within radius 3, nearest first (ties: orthogonal before diagonal, then fixed order).
const OFFS: [number, number][] = (() => {
  const o: [number, number, number][] = [];
  for (let dy = -3; dy <= 3; dy++)
    for (let dx = -3; dx <= 3; dx++) {
      if (dx === 0 && dy === 0) continue;
      const d = dx * dx + dy * dy;
      if (d <= 10) o.push([dx, dy, d]);
    }
  o.sort((a, b) => a[2] - b[2] || Math.abs(a[0] * a[1]) - Math.abs(b[0] * b[1]) || a[1] - b[1] || a[0] - b[0]);
  return o.map(([x, y]) => [x, y]);
})();

export function cellSeed(i: number): number {
  let h = (i + 0x9e3779b9) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) & 255;
}

export class MatterTracker {
  readonly ox: Float32Array;
  readonly oy: Float32Array;
  readonly grow: Float32Array;
  readonly seed: Uint8Array;
  readonly prevType: Uint8Array;
  readonly events = new Int32Array(EV_MAX * EV_STRIDE);
  eventCount = 0;
  moves = 0;
  births = 0;
  deaths = 0;
  private pOx: Float32Array;
  private pOy: Float32Array;
  private pGrow: Float32Array;
  private pSeed: Uint8Array;
  private dep: Int32Array;
  private frame = 0;
  private started = false;

  constructor(readonly w: number, readonly h: number) {
    const n = w * h;
    this.ox = new Float32Array(n);
    this.oy = new Float32Array(n);
    this.grow = new Float32Array(n);
    this.seed = new Uint8Array(n);
    this.prevType = new Uint8Array(n);
    this.pOx = new Float32Array(n);
    this.pOy = new Float32Array(n);
    this.pGrow = new Float32Array(n);
    this.pSeed = new Uint8Array(n);
    this.dep = new Int32Array(n);
  }

  /** Snap every body to its cell (after load, reset, replay jump or a renderer rebuild). */
  reset(world: World): void {
    const n = world.n;
    this.prevType.set(world.type);
    this.ox.fill(0);
    this.oy.fill(0);
    this.grow.fill(1);
    for (let i = 0; i < n; i++) this.seed[i] = cellSeed(i);
    this.dep.fill(0);
    this.eventCount = 0;
    this.started = true;
  }

  private emit(kind: number, i: number, mat: number, other: number): void {
    if (this.eventCount >= EV_MAX) return;
    const o = this.eventCount++ * EV_STRIDE;
    const e = this.events;
    e[o] = kind;
    e[o + 1] = i % this.w;
    e[o + 2] = (i / this.w) | 0;
    e[o + 3] = mat;
    e[o + 4] = other;
  }

  /** Compare the world with the last frame; dt in seconds drives easing. */
  update(world: World, dt: number, reset = false): void {
    if (reset || !this.started) {
      this.reset(world);
      return;
    }
    const W = this.w;
    const H = this.h;
    const n = world.n;
    const type = world.type;
    const prev = this.prevType;
    const dep = this.dep;
    const f = ++this.frame;
    this.eventCount = 0;
    this.moves = this.births = this.deaths = 0;
    this.pOx.set(this.ox);
    this.pOy.set(this.oy);
    this.pGrow.set(this.grow);
    this.pSeed.set(this.seed);

    // A: departures (a body that was here is no longer here as the same material)
    for (let i = 0; i < n; i++) {
      const p = prev[i];
      if (p !== M.EMPTY && type[i] !== p) dep[i] = f;
    }
    // B: arrivals take over the nearest matching departure
    for (let i = 0; i < n; i++) {
      const t = type[i];
      const p = prev[i];
      if (t === p || t === M.EMPTY) continue;
      const x = i % W;
      const y = (i / W) | 0;
      let found = -1;
      for (let k = 0; k < OFFS.length; k++) {
        const nx = x + OFFS[k][0];
        const ny = y + OFFS[k][1];
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = ny * W + nx;
        if (dep[j] === f && prev[j] === t) {
          found = j;
          break;
        }
      }
      if (found >= 0) {
        dep[found] = -f; // claimed
        let ax = this.pOx[found] + ((found % W) - x);
        let ay = this.pOy[found] + (((found / W) | 0) - y);
        const m = Math.hypot(ax, ay);
        if (m > MAX_OFFSET) {
          ax = ay = 0;
        }
        this.ox[i] = ax;
        this.oy[i] = ay;
        this.grow[i] = this.pGrow[found];
        this.seed[i] = this.pSeed[found];
        this.moves++;
      } else {
        this.ox[i] = 0;
        this.oy[i] = 0;
        this.grow[i] = 0;
        this.seed[i] = cellSeed(i + world.tick * 7919);
        this.births++;
        this.emit(EV_BIRTH, i, t, p);
      }
    }
    // C: unclaimed departures that left the cell empty vanished
    for (let i = 0; i < n; i++) {
      if (dep[i] !== f) continue;
      if (type[i] === M.EMPTY) {
        this.deaths++;
        this.emit(EV_DEATH, i, prev[i], M.EMPTY);
        this.ox[i] = this.oy[i] = 0;
      }
    }
    // D: ease offsets back to the cell, grow newborn bodies
    const k = Math.exp(-EASE_RATE * Math.max(0, Math.min(dt, 0.1)));
    const g = GROW_RATE * Math.max(0, Math.min(dt, 0.1));
    const ox = this.ox;
    const oy = this.oy;
    const gr = this.grow;
    for (let i = 0; i < n; i++) {
      if (type[i] === M.EMPTY) {
        if (ox[i] !== 0 || oy[i] !== 0) ox[i] = oy[i] = 0;
        continue;
      }
      let a = ox[i];
      let b = oy[i];
      if (a !== 0 || b !== 0) {
        a *= k;
        b *= k;
        if (a * a + b * b < 1e-5) a = b = 0;
        ox[i] = a;
        oy[i] = b;
      }
      if (gr[i] < 1) gr[i] = Math.min(1, gr[i] + g);
    }
    prev.set(type);
  }
}

/**
 * Visual bond mask (bit d = direction d of DX8/DY8). Bonds mirror the simulation's own rules where it has
 * them (mesh bonds to orthogonal mesh or wall; crystal captures along its lattice directions), so what the
 * eye sees as a bond is what holds the structure together.
 */
export function bondMask(world: World, x: number, y: number): number {
  const W = world.w;
  const H = world.h;
  const i = y * W + x;
  const t = world.type[i];
  let m = 0;
  if (t === M.WALL) {
    for (let d = 0; d < 8; d++) {
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx >= 0 && ny >= 0 && nx < W && ny < H && world.type[ny * W + nx] === M.WALL) m |= 1 << d;
    }
  } else if (t === M.MESH) {
    for (let d = 0; d < 8; d += 2) {
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const u = world.type[ny * W + nx];
      if (u === M.MESH || u === M.WALL) m |= 1 << d;
    }
  } else if (t === M.CRYSTAL) {
    const g = world.gene[i] & 3;
    const lat = LATTICES[g];
    for (let k = 0; k < lat.length; k++) {
      const d = lat[k];
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (world.type[j] === M.CRYSTAL && (world.gene[j] & 3) === g) m |= 1 << d;
    }
  } else if (t === M.REPLICATOR || t === M.HEATER) {
    const g = world.gene[i];
    for (let d = 0; d < 8; d++) {
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (world.type[j] === t && (t === M.HEATER || world.gene[j] === g)) m |= 1 << d;
    }
  } else if (t === M.EMPTY && world.blue[i] === M.MESH) {
    for (let d = 0; d < 8; d += 2) {
      const nx = x + DX8[d];
      const ny = y + DY8[d];
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (world.blue[j] === M.MESH || world.type[j] === M.MESH) m |= 1 << d;
    }
  }
  return m;
}
