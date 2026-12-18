/**
 * v6 matter dynamics: physically motivated visual behaviour layered on the visual state. Like the adapter, it only
 * reads the simulation and never writes it, so the world (and every hash) is unchanged.
 *
 * Per cell it integrates a 2D elastic displacement field (mass-spring with neighbour coupling, per-material
 * stiffness and damping), drives it with structural events, touch pressure and drag, gravity sag of soft and
 * molten matter and thermal expansion, and derives a stress measure from the strain. Fracture runs as crack
 * walkers that cut a damage field along cleavage directions (60 degree planes in crystal, lattice axes in mesh)
 * and push the two sides apart; assembly heals damage with a visible seam. A smoothed energy field and a
 * thermal-front term make energy transport and heat propagation visible.
 *
 * Outputs, uploaded as textures:
 *  phys (u8 RGBA):    displacement x, y (128 + 98 * cells, range +-1.3), stress 0..1, damage 0..1
 *  flow (u8 RGBA):    energy 0..1, thermal front 0..1, heal 0..1, melt 0..1
 */
import { M } from '../sim/materials';
import type { World } from '../sim/world';
import { EV_ASSEMBLE, EV_FRAGMENT, type VisualState } from './adapter';

interface MatPhys {
  k: number; // restoring stiffness (1/s^2)
  c: number; // neighbour coupling (shear/bending), 1/s^2
  damp: number; // velocity kept per 60 Hz step
  sag: number; // gravity force (cells/s^2) at full presence
  burst: number; // fragment impulse (cells/s)
  pull: number; // assembly contraction impulse (cells/s)
  crack: number; // crack length in cells (0 = never cracks)
}

const NONE: MatPhys = { k: 0, c: 0, damp: 0.5, sag: 0, burst: 0, pull: 0, crack: 0 };
export const MAT_PHYS: MatPhys[] = [];
MAT_PHYS[M.EMPTY] = NONE;
MAT_PHYS[M.WALL] = { k: 900, c: 0, damp: 0.6, sag: 0, burst: 0, pull: 0, crack: 0 };
MAT_PHYS[M.HEATER] = { k: 900, c: 0, damp: 0.6, sag: 0, burst: 0, pull: 0, crack: 0 };
MAT_PHYS[M.FEED] = { k: 70, c: 50, damp: 0.86, sag: 2, burst: 10, pull: 4, crack: 0 };
MAT_PHYS[M.CRYSTAL] = { k: 420, c: 260, damp: 0.9, sag: 0, burst: 16, pull: 8, crack: 18 };
MAT_PHYS[M.MESH] = { k: 170, c: 190, damp: 0.93, sag: 1, burst: 12, pull: 10, crack: 7 };
MAT_PHYS[M.REPLICATOR] = { k: 42, c: 120, damp: 0.965, sag: 7, burst: 9, pull: 7, crack: 0 };

// flat per-material tables for the hot loops
const TK = new Float32Array(8), TC = new Float32Array(8), TD = new Float32Array(8), TSAG = new Float32Array(8), TST = new Float32Array(8);
for (let m = 0; m < 8; m++) {
  const mp = MAT_PHYS[m] ?? NONE;
  TK[m] = mp.k; TC[m] = mp.c; TD[m] = mp.damp; TSAG[m] = mp.sag;
  TST[m] = m === M.CRYSTAL ? 1.6 : m === M.MESH ? 1.2 : m === M.REPLICATOR ? 0.7 : 1;
}
/** Packed RGBA8 of a cell at rest: displacement 0 (128, 128), no stress, no damage (little-endian). */
const PACK_ZERO = 128 | (128 << 8);

const MAX_U = 1.3; // displacement clamp (cells)
const STEP = 1 / 60;
const WALKER_CAP = 160;
export const DEBRIS_CAP = 64;

interface Walker { x: number; y: number; dx: number; dy: number; mat: number; life: number; branch: number; grace: number }

export class MatterDynamics {
  readonly n: number;
  readonly phys: Uint8Array;
  private phys32: Uint32Array;
  readonly flow: Uint8Array;
  private ux: Float32Array;
  private uy: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private dmg: Float32Array;
  private energy: Float32Array;
  private tFast: Float32Array;
  private tSlow: Float32Array;
  private front: Float32Array;
  private heal: Float32Array;
  private melt: Float32Array;
  private scratch: Float32Array;
  private walkers: Walker[] = [];
  private acc = 0;
  private lastTouch = { x: 0, y: 0, on: false };
  private settled = false;
  private parity = 0;
  /** Debris spawned this frame by cracks (x, y, material); the renderer turns them into particles. */
  readonly debris = { count: 0, x: new Float32Array(DEBRIS_CAP), y: new Float32Array(DEBRIS_CAP), mat: new Uint8Array(DEBRIS_CAP) };
  /** Strength multipliers (1 = default). */
  gain = 1;
  /** True when the last update left displacement, damage and transient fields all at rest (uploads can be skipped). */
  idle = false;
  private rnd = 0x9e3779b9;

  constructor(readonly w: number, readonly h: number) {
    const n = (this.n = w * h);
    this.phys = new Uint8Array(n * 4);
    this.phys32 = new Uint32Array(this.phys.buffer);
    for (let i = 0; i < n; i++) this.phys32[i] = PACK_ZERO;
    this.flow = new Uint8Array(n * 4);
    this.ux = new Float32Array(n);
    this.uy = new Float32Array(n);
    this.vx = new Float32Array(n);
    this.vy = new Float32Array(n);
    this.dmg = new Float32Array(n);
    this.energy = new Float32Array(n);
    this.tFast = new Float32Array(n);
    this.tSlow = new Float32Array(n);
    this.front = new Float32Array(n);
    this.heal = new Float32Array(n);
    this.melt = new Float32Array(n);
    this.scratch = new Float32Array(n);
  }

  /** Visual randomness (not the simulation's RNG; never affects the world). */
  private rand(): number {
    let x = this.rnd;
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    this.rnd = x >>> 0;
    return this.rnd / 4294967296;
  }

  reset(world: World): void {
    this.ux.fill(0); this.uy.fill(0); this.vx.fill(0); this.vy.fill(0);
    this.dmg.fill(0); this.front.fill(0); this.heal.fill(0); this.melt.fill(0);
    this.walkers.length = 0;
    this.acc = 0;
    const t = world.temp, e = world.energy, ty = world.type;
    for (let i = 0; i < this.n; i++) {
      this.tFast[i] = this.tSlow[i] = t[i];
      this.energy[i] = ty[i] === M.MESH || ty[i] === M.REPLICATOR ? e[i] / 255 : 0;
    }
    this.settled = false;
  }

  /** Advance by dt ms. `jump` = visual state was snapped (reset, load). */
  update(world: World, vs: VisualState, dt: number, jump: boolean, touch: { x: number; y: number; on: boolean }): void {
    if (jump) this.reset(world);
    const n = this.n, W = this.w, H = this.h;
    const pres = vs.presence, vis = vs.visMat;
    const ux = this.ux, uy = this.uy, vx = this.vx, vy = this.vy;
    const sec = Math.min(Math.max(dt, 0), 100) / 1000;
    const g = this.gain;
    this.debris.count = 0;

    // ---- events: bursts, contraction, cracks, healing
    const ev = vs.events;
    if (!jump) {
      const budget = Math.min(ev.count, 220);
      for (let k = 0; k < budget; k++) {
        const e = ev.count <= budget ? k : Math.floor((k * ev.count) / budget);
        const x = ev.x[e], y = ev.y[e], m = ev.mat[e];
        const mp = MAT_PHYS[m] ?? NONE;
        const frag = ev.kind[e] === EV_FRAGMENT;
        const imp = (frag ? mp.burst : -mp.pull) * g;
        if (imp !== 0) {
          for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
            if (!dx && !dy) continue;
            const xx = x + dx, yy = y + dy;
            if (xx < 1 || yy < 1 || xx >= W - 1 || yy >= H - 1) continue;
            const d = Math.hypot(dx, dy);
            if (d > 2.3) continue;
            const j = yy * W + xx;
            const f = (imp / d) * (1 - d / 3);
            vx[j] += (dx / d) * f;
            vy[j] += (dy / d) * f;
          }
        }
        const i = y * W + x;
        if (frag) {
          if (mp.crack > 0 && this.walkers.length < WALKER_CAP && this.rand() < (m === M.CRYSTAL ? 0.35 : 0.2)) this.startCrack(x, y, m);
          this.dmg[i] = Math.max(this.dmg[i], 0.8);
        } else if (ev.kind[e] === EV_ASSEMBLE) {
          this.heal[i] = 1;
        }
      }
    }

    // ---- cracks: walkers advance along cleavage directions, cutting damage and separating the sides
    this.stepCracks(vs);

    // ---- thermal + energy + melt fields: slow fields, so each frame updates every other row (interleaved, 2x dt)
    const temp = world.temp, en = world.energy, type = world.type;
    const sec2 = sec * 2;
    const kF = 1 - Math.exp(-sec2 / 0.12), kS = 1 - Math.exp(-sec2 / 0.9);
    const kE = 1 - Math.exp(-sec2 / 0.25);
    const kM = 1 - Math.exp(-sec2 / 0.35);
    const dDecayC = Math.exp(-sec2 / 2.4), dDecayM = Math.exp(-sec2 / 1.6), dDecayO = Math.exp(-sec2 / 0.8);
    const hDecay = Math.exp(-sec2 / 0.7), healRate = sec2 * 1.6;
    const E = this.energy, S = this.scratch;
    const TF = this.tFast, TS = this.tSlow, FR = this.front, ML = this.melt, DM = this.dmg, HL = this.heal;
    let active = 0;
    this.parity ^= 1;
    for (let y = this.parity; y < H; y += 2) {
      const end = (y + 1) * W;
      for (let i = y * W; i < end; i++) {
        const t = temp[i];
        const tf = (TF[i] += (t - TF[i]) * kF);
        const ts = (TS[i] += (t - TS[i]) * kS);
        const fr = (tf - ts) * 6;
        FR[i] = fr > 0 ? (fr > 1 ? 1 : fr) : 0;
        const ty = type[i];
        const src = ty === M.MESH || ty === M.REPLICATOR ? en[i] * (1 / 255) : 0;
        E[i] += (src - E[i]) * kE;
        const m = vis[i];
        let mt = 0;
        if (t > 0.5 && (m === M.CRYSTAL || m === M.MESH || m === M.REPLICATOR || m === M.FEED)) {
          const q = t >= 0.8 ? 1 : (t - 0.5) * (1 / 0.3);
          mt = q * q * (3 - 2 * q) * pres[i];
        }
        const ml = ML[i];
        if (mt !== 0 || ml !== 0) { const v = ml + (mt - ml) * kM; ML[i] = v < 0.004 ? 0 : v; }
        let d = DM[i];
        if (d > 0) {
          d *= m === M.CRYSTAL ? dDecayC : m === M.MESH ? dDecayM : dDecayO;
          d -= HL[i] * healRate; // assembly zips cracks closed
          DM[i] = d < 0.01 ? 0 : d;
          active++;
        }
        const h = HL[i];
        if (h !== 0) HL[i] = h < 0.01 ? 0 : h * hDecay;
      }
    }
    // energy spreads a little through connected matter (transport fronts read as continuous flow)
    for (let y = 1; y < H - 1; y++) {
      let i = y * W + 1;
      for (let x = 1; x < W - 1; x++, i++) {
        if (pres[i] < 0.3) { S[i] = E[i] * 0.9; continue; }
        const lap = E[i - 1] + E[i + 1] + E[i - W] + E[i + W] - 4 * E[i];
        S[i] = E[i] + lap * 0.12;
      }
    }
    for (let y = 1; y < H - 1; y++) for (let x = 1, i = y * W + 1; x < W - 1; x++, i++) E[i] = S[i];

    // ---- elastic displacement: fixed 60 Hz substeps (at most 2 per frame; longer frames are slowed, not skipped)
    const gx = world.params.gx, gy = world.params.gy;
    this.acc = Math.min(this.acc + sec, STEP * 2);
    let touchDX = 0, touchDY = 0;
    if (touch.on && this.lastTouch.on) { touchDX = touch.x - this.lastTouch.x; touchDY = touch.y - this.lastTouch.y; }
    this.lastTouch.on = touch.on; this.lastTouch.x = touch.x; this.lastTouch.y = touch.y;
    let moving = 0;
    while (this.acc >= STEP) {
      this.acc -= STEP;
      // touch: pressure pushes matter away from the finger; dragging smears it along the stroke
      if (touch.on) {
        const tx = touch.x, ty = touch.y, R = 4.5;
        const x0 = Math.max(1, Math.floor(tx - R)), x1 = Math.min(W - 2, Math.ceil(tx + R));
        const y0 = Math.max(1, Math.floor(ty - R)), y1 = Math.min(H - 2, Math.ceil(ty + R));
        for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) {
          const dx = xx + 0.5 - tx, dy = yy + 0.5 - ty;
          const d = Math.hypot(dx, dy);
          if (d > R) continue;
          const j = yy * W + xx;
          if (pres[j] < 0.1) continue;
          const fall = 1 - d / R;
          const push = 150 * fall * g * STEP;
          if (d > 0.3) { vx[j] += (dx / d) * push; vy[j] += (dy / d) * push; }
          vx[j] += touchDX * 7 * fall * g; vy[j] += touchDY * 7 * fall * g;
        }
        touchDX = touchDY = 0; // the stroke is applied once per frame
      }
      const g30 = 30 * g, MLT = this.melt, DMG = this.dmg;
      const off = gy * W + gx;
      for (let y = 1; y < H - 1; y++) {
        let i = y * W + 1;
        for (let x = 1; x < W - 1; x++, i++) {
          const p = pres[i];
          const m = vis[i];
          if (p < 0.05 || m === 0) {
            // empty space carries nothing: displacement relaxes quickly so new matter appears at rest
            if (ux[i] !== 0 || uy[i] !== 0) {
              const a = ux[i] * 0.7, b = uy[i] * 0.7;
              ux[i] = a < 0.002 && a > -0.002 ? 0 : a; uy[i] = b < 0.002 && b > -0.002 ? 0 : b; vx[i] = 0; vy[i] = 0;
            }
            continue;
          }
          const mlt = MLT[i];
          const k = TK[m] * (1 - 0.8 * mlt);
          const u0 = ux[i], v0 = uy[i];
          // coupling only to neighbours that are matter (a free surface does not pull)
          let cx = 0, cy = 0, cn = 0;
          if (pres[i - 1] > 0.05) { cx += ux[i - 1]; cy += uy[i - 1]; cn++; }
          if (pres[i + 1] > 0.05) { cx += ux[i + 1]; cy += uy[i + 1]; cn++; }
          if (pres[i - W] > 0.05) { cx += ux[i - W]; cy += uy[i - W]; cn++; }
          if (pres[i + W] > 0.05) { cx += ux[i + W]; cy += uy[i + W]; cn++; }
          const c = TC[m] * (1 - 0.5 * mlt) * (1 - 0.7 * DMG[i]); // a cracked cell no longer transmits shear
          // thermal expansion: matter is pushed away from hotter neighbours
          let ax = -k * u0 + c * (cx - cn * u0) - (temp[i + 1] - temp[i - 1]) * g30;
          let ay = -k * v0 + c * (cy - cn * v0) - (temp[i + W] - temp[i - W]) * g30;
          // gravity sag: soft and molten matter droops; supported matter (a neighbour below) sags less
          const sag = (TSAG[m] + 40 * mlt) * p * g;
          if (sag > 0) {
            const s = pres[i + off] > 0.3 ? sag * 0.35 : sag;
            ax += gx * s; ay += gy * s;
          }
          const damp = TD[m];
          const nvx = (vx[i] + ax * STEP) * damp, nvy = (vy[i] + ay * STEP) * damp;
          vx[i] = nvx; vy[i] = nvy;
        }
      }
      for (let i = 0; i < n; i++) {
        const sx = vx[i], sy = vy[i];
        if (sx === 0 && sy === 0) { if (ux[i] !== 0 || uy[i] !== 0) moving++; continue; }
        let a = ux[i] + sx * STEP, b = uy[i] + sy * STEP;
        a = a > MAX_U ? MAX_U : a < -MAX_U ? -MAX_U : a;
        b = b > MAX_U ? MAX_U : b < -MAX_U ? -MAX_U : b;
        if (a < 0.002 && a > -0.002 && sx < 0.05 && sx > -0.05) { a = 0; vx[i] = 0; }
        if (b < 0.002 && b > -0.002 && sy < 0.05 && sy > -0.05) { b = 0; vy[i] = 0; }
        ux[i] = a; uy[i] = b;
        if (a !== 0 || b !== 0) moving++;
      }
    }

    // ---- stress from strain (|grad u|) and nearby damage; pack outputs
    const P32 = this.phys32, F = this.flow, DM2 = this.dmg, FR2 = this.front, HL2 = this.heal, ML2 = this.melt;
    const anyDmg = active > 0 || this.walkers.length > 0;
    let fieldActive = active + this.walkers.length + moving;
    for (let y = 0; y < H; y++) {
      const edgeY = y === 0 || y === H - 1;
      for (let x = 0, i = y * W; x < W; x++, i++) {
        const a = ux[i], b = uy[i];
        let st = 0;
        if (!edgeY && x > 0 && x < W - 1 && pres[i] > 0.05) {
          const exx = (ux[i + 1] - ux[i - 1]) * 0.5, eyy = (uy[i + W] - uy[i - W]) * 0.5;
          const exy = (ux[i + W] - ux[i - W] + uy[i + 1] - uy[i - 1]) * 0.25;
          const e2 = exx * exx + eyy * eyy + 2 * exy * exy;
          if (e2 > 1e-6) st = Math.sqrt(e2) * 4 * TST[vis[i]];
          if (anyDmg) {
            let dn = DM2[i - 1];
            const d2 = DM2[i + 1], d3 = DM2[i - W], d4 = DM2[i + W];
            if (d2 > dn) dn = d2; if (d3 > dn) dn = d3; if (d4 > dn) dn = d4;
            st += dn * 0.45;
          }
          if (st > 1) st = 1;
        }
        const d = DM2[i];
        if (a === 0 && b === 0 && st === 0 && d === 0) P32[i] = PACK_ZERO;
        else P32[i] = ((128.5 + a * 98) & 255) | (((128.5 + b * 98) & 255) << 8) | (((st * 255 + 0.5) & 255) << 16) | (((d * 255 + 0.5) & 255) << 24);
        const o = i * 4;
        const e = E[i];
        F[o] = e <= 0 ? 0 : e >= 1 ? 255 : (e * 255) | 0;
        const fr = FR2[i], hl = HL2[i], ml = ML2[i];
        F[o + 1] = (fr * 255) | 0;
        F[o + 2] = (hl * 255) | 0;
        F[o + 3] = (ml * 255) | 0;
        if (fr > 0.02 || hl > 0 || ml > 0.02) fieldActive++;
      }
    }
    this.idle = this.settled && fieldActive === 0;
    this.settled = fieldActive === 0;
  }

  private startCrack(x: number, y: number, m: number): void {
    const mp = MAT_PHYS[m];
    let a: number;
    if (m === M.CRYSTAL) a = Math.floor(this.rand() * 6) * (Math.PI / 3) + (this.rand() - 0.5) * 0.25; // cleavage planes
    else a = Math.floor(this.rand() * 4) * (Math.PI / 2); // lattice axes
    const life = mp.crack * (0.5 + this.rand());
    // a crack runs both ways from the break
    this.walkers.push({ x: x + 0.5, y: y + 0.5, dx: Math.cos(a), dy: Math.sin(a), mat: m, life, branch: m === M.CRYSTAL ? 2 : 0, grace: 4 });
    if (this.walkers.length < WALKER_CAP) this.walkers.push({ x: x + 0.5, y: y + 0.5, dx: -Math.cos(a), dy: -Math.sin(a), mat: m, life: life * 0.7, branch: 0, grace: 4 });
  }

  private stepCracks(vs: VisualState): void {
    const W = this.w, H = this.h, pres = vs.presence, vis = vs.visMat;
    const ws = this.walkers;
    const speed = 2; // cells per frame: fractures run fast
    for (let k = ws.length - 1; k >= 0; k--) {
      const c = ws[k];
      let alive = true;
      for (let s = 0; s < speed && alive; s++) {
        c.x += c.dx; c.y += c.dy;
        // small wander keeps the line from looking ruled
        const wob = (this.rand() - 0.5) * (c.mat === M.CRYSTAL ? 0.12 : 0.05);
        const ndx = c.dx - c.dy * wob, ndy = c.dy + c.dx * wob;
        const l = Math.hypot(ndx, ndy); c.dx = ndx / l; c.dy = ndy / l;
        const xi = c.x | 0, yi = c.y | 0;
        if (xi < 1 || yi < 1 || xi >= W - 1 || yi >= H - 1) { alive = false; break; }
        const i = yi * W + xi;
        if (vis[i] !== c.mat || pres[i] < 0.3) {
          // a crack starts at the edge of the break: it crosses the hole it came from, then must stay in its material
          // sparse lattices (dendritic crystal, open mesh) read as one body, so a crack jumps gaps of up to two cells
          if (c.grace > 0) { c.grace--; this.dmg[i] = Math.max(this.dmg[i], 0.9); continue; }
          alive = false; break;
        }
        c.grace = 2;
        this.dmg[i] = 1;
        // separation: the two sides are pushed apart along the crack normal
        const nx = -c.dy, ny = c.dx;
        const imp = (c.mat === M.CRYSTAL ? 14 : 9) * this.gain;
        for (let side = -1; side <= 1; side += 2) for (let r = 1; r <= 2; r++) {
          const xx = Math.round(c.x + nx * side * r - 0.5), yy = Math.round(c.y + ny * side * r - 0.5);
          if (xx < 1 || yy < 1 || xx >= W - 1 || yy >= H - 1) continue;
          const j = yy * W + xx;
          this.vx[j] += nx * side * imp / r; this.vy[j] += ny * side * imp / r;
        }
        const db = this.debris;
        if (db.count < DEBRIS_CAP && this.rand() < 0.22) { const d = db.count++; db.x[d] = c.x; db.y[d] = c.y; db.mat[d] = c.mat; }
        if (--c.life <= 0) { alive = false; break; }
        if (c.branch > 0 && this.rand() < 0.12 && ws.length < WALKER_CAP) {
          c.branch--;
          const turn = (this.rand() < 0.5 ? 1 : -1) * (Math.PI / 3);
          const ca = Math.cos(turn), sa = Math.sin(turn);
          ws.push({ x: c.x, y: c.y, dx: c.dx * ca - c.dy * sa, dy: c.dx * sa + c.dy * ca, mat: c.mat, life: c.life * 0.6, branch: 0, grace: 0 });
        }
      }
      if (!alive) { ws[k] = ws[ws.length - 1]; ws.pop(); }
    }
  }
}
