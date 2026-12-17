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
const WINDOW_MS = 1500; // or this much measured time, whichever comes first
const SETTLE_MS = 500; // ignore frames this long after a change (buffer reallocation, shader warm-up)
const SLOW_MS = 20; // p90 above this = missing vsync too often
const FAST_MS = 17.6; // p90 below this = holding 60 Hz
const DOWN_COOLDOWN = 2000;
const CRAWL_MS = 100;
const UP_AFTER = 8000;
const BLOCK_UP_MS = 30000; // don't retry a level that failed this recently

export class QualityController {
  level: number;
  mode: QualityMode = 'auto';
  changes: { at: number; from: number; to: number; p90: number }[] = [];
  private buf: number[] = [];
  private lastChange = 0;
  private failedAt = new Map<number, number>();
  private bufMs = 0;
  private settleUntil = 0;

  constructor(start = AUTO_START) {
    this.level = start;
  }

  setMode(m: QualityMode, now = 0): void {
    this.mode = m;
    this.buf = [];
    this.bufMs = 0;
    this.lastChange = now;
    if (m !== 'auto') this.level = m;
    else this.level = Math.min(this.level, AUTO_START);
  }

  /** Feed one frame interval. Returns true when the level changed. */
  sample(dt: number, now: number): boolean {
    if (this.mode !== 'auto') return false;
    if (dt > 1000) {
      // tab switch or the first frame after a pause: not representative
      this.buf = [];
      this.bufMs = 0;
      return false;
    }
    if (now < this.settleUntil) return false;
    // A slow device must still be measured: clamp long frames rather than drop them. An isolated
    // GC hitch stays under the 90th percentile; sustained slow frames do not.
    const v = Math.min(dt, 250);
    this.buf.push(v);
    this.bufMs += v;
    // Evaluate every WINDOW frames, or every WINDOW_MS on a device too slow to reach WINDOW quickly.
    // Three frames in a row at 100 ms or more (under 10 FPS) are not a hitch: decide at once, so a very slow
    // GPU reaches a level it can draw in seconds rather than after 10 frames per step.
    const crawling = this.buf.length >= 3 && Math.min(...this.buf.slice(-3)) >= CRAWL_MS;
    if (this.buf.length < WINDOW && !(this.bufMs >= WINDOW_MS && this.buf.length >= 10) && !crawling) return false;
    const s = this.buf.slice().sort((a, b) => a - b);
    this.buf = [];
    this.bufMs = 0;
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
    this.settleUntil = now + SETTLE_MS;
    return true;
  }

  get current(): QualityLevel {
    return LEVELS[this.level];
  }
}
