/**
 * Particle engine (adapted from PULSAR LIVE's pattern): structure-of-arrays pools allocated once, swap-remove on
 * death, zero per-frame allocation. Two pools: lit shards (fragmentation debris, alpha) and glowing sparks
 * (assembly motes, embers; additive). Positions in grid units, z toward the viewer. Visual only: uses
 * Math.random, never the simulation RNG.
 */
export const PART_FLOATS = 8; // x, y, z, size, r, g, b, a

export class Pool {
  readonly x: Float32Array; readonly y: Float32Array; readonly z: Float32Array;
  readonly vx: Float32Array; readonly vy: Float32Array; readonly vz: Float32Array;
  readonly life: Float32Array; readonly max: Float32Array; readonly size: Float32Array;
  readonly r: Float32Array; readonly g: Float32Array; readonly b: Float32Array;
  readonly tx: Float32Array; readonly ty: Float32Array; // homing target (assembly), NaN = none
  /** v5: look of the particle (packed into alpha's integer part) and gravity scale (spores drift up). */
  readonly kind: Uint8Array; readonly gs: Float32Array;
  readonly out: Float32Array;
  count = 0;
  cap: number;

  constructor(readonly capacity: number) {
    const f = () => new Float32Array(capacity);
    this.x = f(); this.y = f(); this.z = f(); this.vx = f(); this.vy = f(); this.vz = f();
    this.life = f(); this.max = f(); this.size = f(); this.r = f(); this.g = f(); this.b = f();
    this.tx = f(); this.ty = f();
    this.kind = new Uint8Array(capacity); this.gs = f();
    this.out = new Float32Array(capacity * PART_FLOATS);
    this.cap = capacity;
  }

  spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, r: number, g: number, b: number, tx = NaN, ty = NaN, kind = 0, gs = 1): void {
    if (this.count >= this.cap) return;
    const i = this.count++;
    this.kind[i] = kind; this.gs[i] = gs;
    this.x[i] = x; this.y[i] = y; this.z[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz;
    this.life[i] = this.max[i] = life; this.size[i] = size; this.r[i] = r; this.g[i] = g; this.b[i] = b;
    this.tx[i] = tx; this.ty[i] = ty;
  }

  /** Integrate (dt seconds). gx, gy: gravity direction from the simulation params. Returns live count. */
  step(dt: number, gx: number, gy: number, grav: number, drag: number): number {
    let i = 0;
    const damp = Math.exp(-drag * dt);
    while (i < this.count) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.kill(i); continue; }
      if (this.tx[i] === this.tx[i]) {
        // homing toward an assembly site
        const k = 1 - Math.exp(-dt * 9);
        this.x[i] += (this.tx[i] - this.x[i]) * k;
        this.y[i] += (this.ty[i] - this.y[i]) * k;
        this.z[i] += (0.9 - this.z[i]) * k;
      } else {
        const gg = grav * this.gs[i];
        this.vx[i] = this.vx[i] * damp + gx * gg * dt;
        this.vy[i] = this.vy[i] * damp + gy * gg * dt;
        this.vz[i] = this.vz[i] * damp - gg * 0.6 * dt;
        this.x[i] += this.vx[i] * dt; this.y[i] += this.vy[i] * dt; this.z[i] += this.vz[i] * dt;
        if (this.z[i] < 0.15) { this.z[i] = 0.15; this.vz[i] = Math.abs(this.vz[i]) * 0.35; this.vx[i] *= 0.6; this.vy[i] *= 0.6; }
      }
      i++;
    }
    return this.count;
  }

  private kill(i: number): void {
    const j = --this.count;
    if (i === j) return;
    this.x[i] = this.x[j]; this.y[i] = this.y[j]; this.z[i] = this.z[j];
    this.vx[i] = this.vx[j]; this.vy[i] = this.vy[j]; this.vz[i] = this.vz[j];
    this.life[i] = this.life[j]; this.max[i] = this.max[j]; this.size[i] = this.size[j];
    this.r[i] = this.r[j]; this.g[i] = this.g[j]; this.b[i] = this.b[j];
    this.tx[i] = this.tx[j]; this.ty[i] = this.ty[j];
    this.kind[i] = this.kind[j]; this.gs[i] = this.gs[j];
  }

  /** Pack instance data; fade by remaining life. */
  pack(fadeSize: boolean): number {
    const o = this.out;
    for (let i = 0; i < this.count; i++) {
      const t = this.life[i] / this.max[i];
      const k = i * PART_FLOATS;
      o[k] = this.x[i]; o[k + 1] = this.y[i]; o[k + 2] = this.z[i];
      o[k + 3] = this.size[i] * (fadeSize ? 0.4 + 0.6 * t : 1);
      o[k + 4] = this.r[i]; o[k + 5] = this.g[i]; o[k + 6] = this.b[i];
      o[k + 7] = this.kind[i] + Math.min(0.999, t * 2.5);
    }
    return this.count;
  }

  clear(): void { this.count = 0; }
}
