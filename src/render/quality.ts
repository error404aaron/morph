/** Adaptive rendering quality. Pure logic, driven by measured frame intervals (ms). */
export interface QualityLevel {
  name: string;
  /** Target device-pixel ratio for the scene buffer (capped by the real DPR). 0 = native. */
  pixelRatio: number;
  bloomLevels: number;
  particles: number; // max live particles
  detail: number; // 0..1 shader detail (micro-noise, facets, sparkle)
}

export const LEVELS: QualityLevel[] = [
  { name: 'Low', pixelRatio: 1, bloomLevels: 1, particles: 150, detail: 0 },
  { name: 'Medium', pixelRatio: 1.5, bloomLevels: 2, particles: 350, detail: 0.6 },
  { name: 'High', pixelRatio: 2, bloomLevels: 2, particles: 600, detail: 1 },
  { name: 'Ultra', pixelRatio: 0, bloomLevels: 2, particles: 900, detail: 1 },
];
export const AUTO_START = 2; // High
export type QualityMode = 'auto' | 0 | 1 | 2 | 3;

const WINDOW = 90; // frames per evaluation
const SLOW_MS = 20; // p90 above this = missing vsync too often
const FAST_MS = 17.6; // p90 below this = holding 60 Hz
const DOWN_COOLDOWN = 2000;
const UP_AFTER = 8000;
const BLOCK_UP_MS = 30000; // don't retry a level that failed this recently

export class QualityController {
  level: number;
  mode: QualityMode = 'auto';
  changes: { at: number; from: number; to: number; p90: number }[] = [];
  private buf: number[] = [];
  private lastChange = 0;
  private failedAt = new Map<number, number>();
  private settle = 0; // frames to ignore after a change (buffer reallocation, shader warm-up)

  constructor(start = AUTO_START) {
    this.level = start;
  }

  setMode(m: QualityMode, now = 0): void {
    this.mode = m;
    this.buf = [];
    this.lastChange = now;
    if (m !== 'auto') this.level = m;
    else this.level = Math.min(this.level, AUTO_START);
  }

  /** Feed one frame interval. Returns true when the level changed. */
  sample(dt: number, now: number): boolean {
    if (this.mode !== 'auto') return false;
    if (dt > 100) {
      // tab switch, GC pause or the first frame: not representative
      this.buf = [];
      return false;
    }
    if (this.settle > 0) {
      this.settle--;
      return false;
    }
    this.buf.push(dt);
    if (this.buf.length < WINDOW) return false;
    const s = this.buf.slice().sort((a, b) => a - b);
    this.buf = [];
    const p90 = s[Math.floor(s.length * 0.9)];
    const since = now - this.lastChange;
    if (p90 > SLOW_MS && this.level > 0 && since > DOWN_COOLDOWN) {
      this.failedAt.set(this.level, now);
      return this.change(this.level - 1, now, p90);
    }
    if (p90 < FAST_MS && this.level < AUTO_START && since > UP_AFTER) {
      const f = this.failedAt.get(this.level + 1);
      if (f === undefined || now - f > BLOCK_UP_MS) return this.change(this.level + 1, now, p90);
    }
    return false;
  }

  private change(to: number, now: number, p90: number): boolean {
    this.changes.push({ at: Math.round(now), from: this.level, to, p90: Math.round(p90 * 10) / 10 });
    if (this.changes.length > 20) this.changes.shift();
    this.level = to;
    this.lastChange = now;
    this.settle = 30;
    return true;
  }

  get current(): QualityLevel {
    return LEVELS[this.level];
  }
}
