/**
 * Visual state adapter: the only part of the MORPH Engine that reads the simulation. It turns the authoritative
 * world into smoothly animated visual state (presence that grows and melts, remembered materials for fading
 * cells, a heat field and structural events) and packs it into two small textures. It never writes the world.
 */
import { M } from '../sim/materials';
import type { World } from '../sim/world';

export interface MaterialShape {
  depth: number; // relief height in cells
  cover: number; // 0..1 contribution to the surface field
  grain: number; // 0..1 granular bead strength
}

export const EV_FRAGMENT = 1;
export const EV_ASSEMBLE = 2;
export interface EventBuf {
  count: number;
  x: Int16Array;
  y: Int16Array;
  mat: Uint8Array;
  kind: Uint8Array;
}

const STRUCTURE = new Uint8Array(8);
STRUCTURE[M.MESH] = 1;
STRUCTURE[M.CRYSTAL] = 1;
STRUCTURE[M.REPLICATOR] = 1;
STRUCTURE[M.WALL] = 1;

export class VisualState {
  readonly n: number;
  readonly presence: Float32Array;
  readonly visMat: Uint8Array;
  readonly prevType: Uint8Array;
  /** RGBA8 per cell: R coverage, G depth-weighted coverage, B heat, A granular weight. Linear filtered + mipmapped. */
  readonly field: Uint8Array;
  /** RGBA8 per cell: R material, G energy, B gene, A temperature. Nearest filtered. */
  readonly attr: Uint8Array;
  /** RGBA8 per cell (v5): smooth class weights R organic (replicator), G crystal, B nanotech (mesh), A metal (wall, feed, heater). Linear + mipmapped. */
  readonly cls: Uint8Array;
  /**
   * v5 deformation state, two floats per cell: R surface wave displacement (cells, signed), G fusion/fracture flash
   * (0..1). A damped wave equation on the grid driven by structural events and touch: changes ripple through the
   * matter instead of popping. Visual only.
   */
  readonly dyn: Float32Array;
  private looks: Uint8Array | null = null;
  private wv: Float32Array;
  private waveAcc = 0;
  /** Wave strength (0 disables the ripple, e.g. for the v4 styles). */
  waveGain = 0;
  touch = { x: 0, y: 0, on: false };
  readonly events: EventBuf;
  lastTick = -1;
  frames = 0;
  maxDepth = 4;
  shapes: MaterialShape[] = [];

  constructor(readonly w: number, readonly h: number, readonly eventCap = 600) {
    this.n = w * h;
    this.presence = new Float32Array(this.n);
    this.visMat = new Uint8Array(this.n);
    this.prevType = new Uint8Array(this.n);
    this.field = new Uint8Array(this.n * 4);
    this.attr = new Uint8Array(this.n * 4);
    this.cls = new Uint8Array(this.n * 4);
    this.dyn = new Float32Array(this.n * 2);
    this.wv = new Float32Array(this.n);
    this.events = { count: 0, x: new Int16Array(eventCap), y: new Int16Array(eventCap), mat: new Uint8Array(eventCap), kind: new Uint8Array(eventCap) };
  }

  /** Advance visual state toward the world. dt in ms. Returns true when presence was snapped (reset/jump). */
  update(world: World, dt: number): boolean {
    const n = this.n;
    let type = world.type;
    const melted = world.ext?.strikes?.glass;
    if (melted) { // v14: glass lies in the sand it was made from; strike14.ts draws it over the sand
      this.looks ??= new Uint8Array(n);
      type = this.looks;
      for (let i = 0; i < n; i++) type[i] = melted[i] ? M.FEED : world.type[i];
    }
    const pres = this.presence;
    const vis = this.visMat;
    const prev = this.prevType;
    const ev = this.events;
    ev.count = 0;
    const jump = this.lastTick < 0 || world.tick < this.lastTick || world.tick - this.lastTick > 48;
    const kUp = jump ? 1 : 1 - Math.exp(-dt / 65);
    const kDn = jump ? 1 : 1 - Math.exp(-dt / 50);
    const W = this.w;
    // structural events (only when ticks advanced, never on a reset)
    if (!jump && world.tick !== this.lastTick) {
      for (let i = 0; i < n; i++) {
        const a = prev[i], b = type[i];
        if (a === b) continue;
        if (ev.count >= this.eventCap) break;
        if (STRUCTURE[a] && a !== M.WALL) {
          const k = ev.count++;
          ev.x[k] = i % W; ev.y[k] = (i / W) | 0; ev.mat[k] = a; ev.kind[k] = EV_FRAGMENT;
        } else if (STRUCTURE[b] && b !== M.WALL) {
          const k = ev.count++;
          ev.x[k] = i % W; ev.y[k] = (i / W) | 0; ev.mat[k] = b; ev.kind[k] = EV_ASSEMBLE;
        }
      }
    }
    const shapes = this.shapes;
    const md = this.maxDepth;
    const f = this.field;
    const at = this.attr;
    const cl = this.cls;
    const temp = world.temp;
    const energy = world.energy;
    const gene = world.gene;
    const amb = world.params.ambient;
    for (let i = 0; i < n; i++) {
      const t = type[i];
      let p = pres[i];
      if (t !== 0) {
        if (vis[i] !== t) {
          // material changed in place: keep the surface, swap the material (a transformation, not a pop)
          if (vis[i] === 0) p = jump ? 1 : p;
          vis[i] = t;
        }
        p += (1 - p) * kUp;
      } else {
        p -= p * kDn;
        if (p < 0.004) { p = 0; vis[i] = 0; }
      }
      pres[i] = p;
      prev[i] = t;
      const m = vis[i];
      const sh = shapes[m];
      const o = i * 4;
      if (m === 0 || !sh) {
        f[o] = 0; f[o + 1] = 0; f[o + 3] = 0;
      } else {
        const c = p * sh.cover;
        f[o] = (c * 255 + 0.5) | 0;
        f[o + 1] = ((c * sh.depth) / md * 255 + 0.5) | 0;
        f[o + 3] = (p * sh.grain * 255 + 0.5) | 0;
      }
      let heat = (temp[i] - Math.max(amb, 0.3)) * 1.6;
      if (t === M.HEATER) heat = 1;
      f[o + 2] = heat <= 0 ? 0 : heat >= 1 ? 255 : (heat * 255) | 0;
      const pb = (p * 255 + 0.5) | 0;
      cl[o] = m === M.REPLICATOR ? pb : 0;
      cl[o + 1] = m === M.CRYSTAL ? pb : 0;
      cl[o + 2] = m === M.MESH ? pb : 0;
      cl[o + 3] = m === M.WALL || m === M.FEED || m === M.HEATER ? pb : 0;
      at[o] = m;
      at[o + 1] = energy[i];
      at[o + 2] = gene[i];
      at[o + 3] = Math.min(255, Math.max(0, temp[i] * 255)) | 0;
    }
    this.closeGaps();
    this.deform(jump ? 0 : dt);
    this.lastTick = world.tick;
    this.frames++;
    return jump;
  }

  /**
   * Wave and flash integration. Events inject impulses (assembly pushes the surface up, fragmentation pulls it
   * down), touch presses continuously; a fixed-step damped wave equation spreads them. Flash decays over ~0.3 s.
   */
  private deform(dt: number): void {
    const n = this.n, W = this.w, H = this.h, d = this.dyn, v = this.wv, ev = this.events, pres = this.presence;
    if (dt <= 0) { d.fill(0); v.fill(0); this.waveAcc = 0; return; }
    const fk = Math.exp(-dt / 280);
    for (let i = 0; i < n; i++) d[i * 2 + 1] *= fk;
    const g = this.waveGain;
    for (let k = 0; k < ev.count; k++) {
      const i = ev.y[k] * W + ev.x[k];
      const frag = ev.kind[k] === EV_FRAGMENT;
      d[i * 2 + 1] = Math.max(d[i * 2 + 1], frag ? 0.8 : 1);
      if (g > 0) v[i] += frag ? -40 : 30;
    }
    if (g <= 0) return;
    if (this.touch.on) {
      const tx = this.touch.x | 0, ty = this.touch.y | 0;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const x = tx + dx, y = ty + dy;
        if (x > 0 && y > 0 && x < W - 1 && y < H - 1) v[y * W + x] -= 3 * dt / 16.7;
      }
    }
    // fixed 60 Hz substeps, at most 4 per frame (c^2 dt^2 = 0.2: stable for the 5-point Laplacian)
    this.waveAcc = Math.min(this.waveAcc + dt, 67);
    while (this.waveAcc >= 16.7) {
      this.waveAcc -= 16.7;
      for (let y = 1; y < H - 1; y++) {
        let i = y * W + 1;
        for (let x = 1; x < W - 1; x++, i++) {
          const u = d[i * 2];
          const lap = d[(i - 1) * 2] + d[(i + 1) * 2] + d[(i - W) * 2] + d[(i + W) * 2] - 4 * u;
          // only matter carries the wave (empty cells damp it hard), so ripples stay inside bodies
          const damp = pres[i] > 0.3 ? 0.9 : 0.55;
          v[i] = (v[i] + lap * 0.2 * 60) * damp - u * 1.5;
        }
      }
      for (let i = 0; i < n; i++) { const u = d[i * 2] + v[i] / 60; d[i * 2] = u > 1.5 ? 1.5 : u < -1.5 ? -1.5 : u; }
    }
  }

  /**
   * Visual closing for lattice-forming solids (crystal, mesh): a gap cell surrounded by at least 5 of 8 neighbours
   * of one solid is filled in the field only, so checkerboard growth reads as one fused faceted body instead of
   * a grid of bumps. The world is untouched; attributes keep the gap's own material.
   */
  private closeGaps(): void {
    const W = this.w, H = this.h, f = this.field, vis = this.visMat, pres = this.presence;
    const md = this.maxDepth;
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        const own = vis[i];
        if (own === M.CRYSTAL || own === M.MESH || own === M.WALL) continue;
        // fillet: an inside corner (one horizontal and one vertical neighbour of the same solid) gets a partial fill,
        // so 1-cell diagonal ramps and lattice corners read as smooth machined shapes rather than stairs
        const l = vis[i - 1], r = vis[i + 1], u = vis[i - W], d = vis[i + W];
        const hz = l === M.WALL || l === M.MESH || l === M.CRYSTAL ? l : r === M.WALL || r === M.MESH || r === M.CRYSTAL ? r : 0;
        const vt = u === hz || d === hz ? hz : 0;
        if (hz && vt && own !== M.FEED) {
          const sh = this.shapes[hz];
          if (sh && sh.cover > 0) {
            const k = 0.42 * sh.cover;
            const o = i * 4;
            const cov = (k * 255 + 0.5) | 0;
            if (cov > f[o]) { f[o] = cov; f[o + 1] = Math.max(f[o + 1], ((k * sh.depth) / md * 255 + 0.5) | 0); }
          }
        }
        let c = 0, m = 0, p = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const j = i + dy * W + dx;
          const v = vis[j];
          if (v === M.CRYSTAL || v === M.MESH) { if (m === 0 || v === m) { m = v; c++; p += pres[j]; } }
        }
        if (c < 5) continue;
        const sh = this.shapes[m];
        if (!sh) continue;
        const k = (p / c) * 0.9 * sh.cover;
        const o = i * 4;
        const cov = (k * 255 + 0.5) | 0;
        if (cov > f[o]) {
          f[o] = cov;
          f[o + 1] = Math.max(f[o + 1], ((k * sh.depth) / md * 255 + 0.5) | 0);
          f[o + 3] = 0;
        }
      }
    }
  }
}
