/**
 * Visual-only particle system (sparks, spores, embers, dust). Uses Math.random, never the simulation RNG,
 * so it cannot affect determinism. Positions are in grid units.
 */
export const P_STRIDE = 7; // x, y, r, g, b, life, size
const MAX = 1200;

export class Particles {
  readonly data = new Float32Array(MAX * P_STRIDE);
  private vx = new Float32Array(MAX);
  private vy = new Float32Array(MAX);
  private life = new Float32Array(MAX);
  private maxLife = new Float32Array(MAX);
  private drag = new Float32Array(MAX);
  private grav = new Float32Array(MAX);
  private col = new Float32Array(MAX * 3);
  private size = new Float32Array(MAX);
  private x = new Float32Array(MAX);
  private y = new Float32Array(MAX);
  count = 0;
  cap = 600;

  spawn(x: number, y: number, vx: number, vy: number, life: number, r: number, g: number, b: number, size: number, grav = 0, drag = 1.5): void {
    if (this.count >= this.cap) return;
    const i = this.count++;
    this.x[i] = x;
    this.y[i] = y;
    this.vx[i] = vx;
    this.vy[i] = vy;
    this.life[i] = this.maxLife[i] = life;
    this.col[i * 3] = r;
    this.col[i * 3 + 1] = g;
    this.col[i * 3 + 2] = b;
    this.size[i] = size;
    this.grav[i] = grav;
    this.drag[i] = drag;
  }

  burst(x: number, y: number, n: number, speed: number, life: number, r: number, g: number, b: number, size: number, grav = 0): void {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const s = speed * (0.4 + Math.random() * 0.6);
      this.spawn(x, y, Math.cos(a) * s, Math.sin(a) * s, life * (0.6 + Math.random() * 0.4), r, g, b, size, grav);
    }
  }

  /** Advance by dt seconds (gravity in cells/s^2 along gx, gy) and pack live particles into `data`. */
  update(dt: number, gx: number, gy: number): void {
    let j = 0;
    const d = this.data;
    for (let i = 0; i < this.count; i++) {
      const life = this.life[i] - dt;
      if (life <= 0) continue;
      const k = Math.exp(-this.drag[i] * dt);
      let vx = this.vx[i] * k + gx * this.grav[i] * dt;
      let vy = this.vy[i] * k + gy * this.grav[i] * dt;
      const x = this.x[i] + vx * dt;
      const y = this.y[i] + vy * dt;
      // compact in place
      this.x[j] = x;
      this.y[j] = y;
      this.vx[j] = vx;
      this.vy[j] = vy;
      this.life[j] = life;
      this.maxLife[j] = this.maxLife[i];
      this.drag[j] = this.drag[i];
      this.grav[j] = this.grav[i];
      this.size[j] = this.size[i];
      this.col[j * 3] = this.col[i * 3];
      this.col[j * 3 + 1] = this.col[i * 3 + 1];
      this.col[j * 3 + 2] = this.col[i * 3 + 2];
      const o = j * P_STRIDE;
      const t = life / this.maxLife[j];
      d[o] = x;
      d[o + 1] = y;
      d[o + 2] = this.col[j * 3];
      d[o + 3] = this.col[j * 3 + 1];
      d[o + 4] = this.col[j * 3 + 2];
      d[o + 5] = t * t * (3 - 2 * t);
      d[o + 6] = this.size[j];
      j++;
      vx = vy = 0;
    }
    this.count = j;
  }

  clear(): void {
    this.count = 0;
  }
}
