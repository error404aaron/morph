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
// v7 (fine mode): resolution steps inside a level, and a guard for sustained load (thermal throttling)
export const SCALES = [1, 0.9, 0.8]; // render-resolution factors tried before giving up a level's detail
const SCALE_UP_AFTER = 4000;
const SUSTAINED_MS = 60000; // a level that held this long and then slows is treated as thermal, not a scene spike
const THERMAL_BLOCK_MS = 120000; // after a thermal drop, stay lower this long before trying to climb back
const FLAP_WINDOW_MS = 300000; // a level that fails twice within this window is not retried for the rest of it
// v8.2.11 (cycle 11, v8 effects on only): a resolution step inside a level now reallocates nothing (the renderer draws
// into part of the level's buffers), so it needs less settling and a shorter wait before the next step
const SETTLE8_MS = 150;
const SCALE_COOLDOWN8 = 1000;
// v8.2.11: a level's 100% step is skipped when it draws the same pixels as the level above at its lowest resolution
// (Medium at 1.6 = High at 80%), so that step only gave up detail and rebuilt the surface cache (EMU: same cost)
const SKIP_TOP8 = [false, true, false, false];
// v10.9: while v10 parts are on, two steps come before any resolution step: 1 gives up what is marched per pixel (reflections
// of matter, crystal refraction), 2 also the light in the air and the smoothing in motion. Halving the pixels saved the
// owner's phone far less than half the time (device, Dec 23), so work per pixel goes before the number of pixels.
export const SHED_STEPS = 2;

/**
 * v10.10 steady Auto (owner, Dec 26: "Auto switches constantly between quality. It can be jarring"). Auto changes one thing
 * only, the number of pixels, in small steps that the renderer glides between; every step keeps every material, light and
 * piece of scenery. It settles in the first seconds of a scene, then moves down only after a long clear miss and up at most
 * a few times, and never back to a step that failed in this scene. The aim is 60 (owner, Dec 26 21:08: "No, keep 60"); an even
 * 30 is there only as a choice in the menu, for every quality level.
 */
export const STEPS10 = [1, 0.9, 0.8, 0.7, 0.6, 0.5];
export type Pace10 = '60' | '30';
const START10 = 2; // a scene never seen before opens at 80%, so the first change is more often up than down
const SETTLING10_MS = 8000;
const CLIMB10_MS = 15000; // this long without a miss before one step up; doubled after every climb

export class QualityController {
  /** v10.10: set each frame by the renderer while v10 parts are on. Off = the ladder of v7 to v10.9. */
  steady = false;
  pace: Pace10 = '60';
  /** benchmark columns that measure cost: never hold frames back */
  noCap = false;
  step10 = START10;
  /** rays the user switched on, given up for the rest of the scene before any resolution (set by the renderer) */
  rays10 = false;
  private scene10 = '';
  private sceneAt = 0;
  private bad10 = 0;
  private goodMs10 = 0;
  private climbAt10 = -1e9;
  private climbWait10 = CLIMB10_MS;
  private climbs10 = 0;
  private failed10 = new Set<number>();
  readonly mem10 = new Map<string, { step: number }>();
  /** Frames are held to an even 30 per second. */
  get capped(): boolean { return this.steady && !this.noCap && this.pace === '30'; }
  /** A scene was loaded (or the mode changed): settle again, starting where this scene settled last time. */
  newScene(id: string, now: number): void {
    if (id) this.scene10 = id;
    this.sceneAt = now; this.bad10 = 0; this.goodMs10 = 0; this.climbAt10 = -1e9; this.climbWait10 = CLIMB10_MS; this.climbs10 = 0;
    this.failed10.clear(); this.buf = []; this.bufMs = 0; this.held = 0;
    if (this.steady) this.shed = 0;
    this.settleUntil = now + 900;
    const m = this.mem10.get(this.memKey10());
    if (m) this.step10 = Math.min(STEPS10.length - 1, Math.max(0, m.step));
  }
  private memKey10(): string { return `${this.scene10}|${this.mode}|${this.pace}`; }
  setPace(p: Pace10, now: number): void { this.pace = p; this.newScene('', now); }
  private steadyStep(now: number): boolean {
    const n = this.buf.length;
    if (n < 45 && !(this.bufMs >= 1200 && n >= 8)) return false;
    const T = this.capped ? 100 / 3 : 50 / 3;
    let miss = 0, sum = 0;
    for (const v of this.buf) { if (v > T * 1.3) miss++; sum += v; }
    const mean = sum / n, ms = this.bufMs, auto = this.mode === 'auto';
    this.buf = []; this.bufMs = 0;
    const settling = now - this.sceneAt < SETTLING10_MS;
    if (miss / n <= 0.1) {
      this.bad10 = 0; this.goodMs10 += ms; this.held++;
      if (auto && this.step10 > 0 && this.goodMs10 >= this.climbWait10 && !this.failed10.has(this.step10 - 1)) {
        this.climbAt10 = now; this.climbWait10 *= 2; this.climbs10++; this.goodMs10 = 0;
        return this.move10(this.step10 - 1, now, mean);
      }
      this.mem10.set(this.memKey10(), { step: this.step10 });
      return false;
    }
    this.goodMs10 = 0; this.bad10++;
    const tried = now - this.climbAt10 < 6000; // a step up that did not hold is taken back at once, and not tried again
    if (this.bad10 < (settling || tried ? 1 : 4)) return false;
    this.bad10 = 0;
    if (auto && this.rays10 && this.shed === 0) { this.shed = 1; return this.move10(this.step10, now, mean); }
    const floor = STEPS10.length - 1;
    if (!auto || this.step10 >= floor) { this.held++; return false; } // nothing left to give: stay
    this.failed10.add(this.step10);
    let to = this.step10 + 1;
    if (settling && !tried) {
      // the size of the miss says how far: go there in one move instead of walking down in view
      // (a missed refresh shows as a whole extra one, so the frame itself took on average half a refresh less)
      const want = STEPS10[this.step10] * Math.sqrt(T / Math.max(T, mean - 25 / 3));
      while (to < floor && to < this.step10 + 3 && STEPS10[to] > want) to++;
    }
    return this.move10(to, now, mean);
  }
  private move10(to: number, now: number, mean: number): boolean {
    this.changes.push({ at: Math.round(now), from: this.level, to: this.level, p90: Math.round(mean * 10) / 10, scale: STEPS10[to], shed: this.shed });
    if (this.changes.length > 20) this.changes.shift();
    this.changeCount++; this.held = 0; this.step10 = to; this.settleUntil = now + 700;
    this.mem10.set(this.memKey10(), { step: to });
    return true;
  }
  level: number;
  mode: QualityMode = 'auto';
  changes: { at: number; from: number; to: number; p90: number; scale?: number; thermal?: boolean; shed?: number }[] = [];
  /** v7: resolution steps within a level and the sustained-load guard. Off = the v2-v6 behaviour. */
  fine = false;
  /** Index into SCALES (fine mode only; 0 otherwise). */
  scaleIdx = 0;
  /** True while a drop judged thermal is holding the level down. */
  thermal = false;
  private holdUntil = 0;
  private fails = new Map<number, number[]>();
  private buf: number[] = [];
  private lastChange = 0;
  private failedAt = new Map<number, number>();
  private bufMs = 0;
  private settleUntil = 0;
  /** v8.2.11: set each frame by the renderer while any v8 effect is on (cheaper resolution steps, Medium 100% skipped). */
  v8 = false;
  /** v8.2.11: changes made (any kind), for the benchmark's steps-while-measuring count. */
  changeCount = 0;
  /** v10.9: set each frame by the renderer while v10 parts that can be shed are on; shed = how many steps are given up. */
  v10 = false;
  shed = 0;
  /** v8.2.12: windows judged since the last change, after the step-down wait, that kept the level (0 after a change). */
  held = 0;

  constructor(start = AUTO_START) {
    this.level = start;
  }

  setMode(m: QualityMode, now = 0): void {
    this.mode = m;
    this.buf = [];
    this.bufMs = 0;
    this.lastChange = now;
    this.scaleIdx = 0;
    this.shed = 0;
    this.thermal = false;
    this.holdUntil = 0;
    this.held = 0;
    if (m !== 'auto') this.level = m;
    else this.level = Math.min(this.level, AUTO_START);
    this.newScene('', now);
  }

  /** Render-resolution factor for the current level (1 unless fine mode stepped it down). */
  get scale(): number {
    if (this.steady) return this.forceScale ?? (this.mode === 'auto' ? STEPS10[this.step10] : 1);
    return this.fine ? (this.forceScale ?? SCALES[this.scaleIdx]) : 1;
  }
  /** v8.2: benchmark-only render-resolution factor for one run (undefined in normal use). */
  forceScale: number | undefined = undefined;

  /** Feed one frame interval. Returns true when the level changed. */
  sample(dt: number, now: number): boolean {
    if (this.steady) {
      if (this.mode === 'auto') this.level = AUTO_START; // Auto draws High's picture at every step
      if (dt > 400) { this.buf = []; this.bufMs = 0; return false; }
      if (now < this.settleUntil) return false;
      this.buf.push(dt); this.bufMs += dt;
      return this.steadyStep(now);
    }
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
    const changed = this.decide(p90, now, since);
    // v8.2.12: a window judged after the step-down wait that changed nothing means the level held (benchmark settle)
    if (!changed && since > DOWN_COOLDOWN) this.held++;
    return changed;
  }

  private decide(p90: number, now: number, since: number): boolean {
    if (this.fine) return this.fineStep(p90, now, since);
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

  /**
   * v7 ladder: High, High at 90% and 80% resolution, Medium, ... Resolution goes first because it keeps every shading
   * feature; a level's detail goes only when its lowest resolution still misses. A slowdown after a long steady run is
   * treated as sustained (thermal) load and holds the lower step for longer; a level that fails twice in five minutes
   * is not retried within that window, so the quality does not flap.
   */
  private fineStep(p90: number, now: number, since: number): boolean {
    if (!this.v10) this.shed = 0;
    if (this.v10 && this.shed < SHED_STEPS && p90 > SLOW_MS && since > SCALE_COOLDOWN8) {
      if (since > SUSTAINED_MS) { this.thermal = true; this.holdUntil = now + THERMAL_BLOCK_MS; }
      this.failedAt.set(1000 + this.shed, now);
      const f = (this.fails.get(1000 + this.shed) ?? []).filter((t) => now - t < FLAP_WINDOW_MS); f.push(now); this.fails.set(1000 + this.shed, f);
      this.shed++;
      return this.change(this.level, now, p90, this.scaleIdx);
    }
    const cool = this.v8 && this.scaleIdx < SCALES.length - 1 ? SCALE_COOLDOWN8 : DOWN_COOLDOWN;
    if (p90 > SLOW_MS && since > cool && (this.level > 0 || this.scaleIdx < SCALES.length - 1)) {
      const sustained = since > SUSTAINED_MS;
      const key = this.level * 10 + this.scaleIdx;
      const f = (this.fails.get(key) ?? []).filter((t) => now - t < FLAP_WINDOW_MS);
      f.push(now);
      this.fails.set(key, f);
      this.failedAt.set(key, now);
      if (sustained) { this.thermal = true; this.holdUntil = now + THERMAL_BLOCK_MS; }
      if (this.scaleIdx < SCALES.length - 1) return this.change(this.level, now, p90, this.scaleIdx + 1);
      return this.change(this.level - 1, now, p90, this.v8 && SKIP_TOP8[this.level - 1] ? 1 : 0);
    }
    if (p90 < FAST_MS && since > SCALE_UP_AFTER && now >= this.holdUntil) {
      this.thermal = false;
      let to = this.level, si = this.scaleIdx - 1;
      if (this.v8 && si === 0 && SKIP_TOP8[to]) si = -1; // Medium 90% climbs straight to High 80% (same pixels as Medium 100%)
      if (si < 0) {
        if (this.level >= AUTO_START && this.shed > 0 && since > UP_AFTER) {
          // full resolution holds: take a shed step back, unless it failed lately
          const k = 1000 + this.shed - 1, last = this.failedAt.get(k), f = (this.fails.get(k) ?? []).filter((t) => now - t < FLAP_WINDOW_MS);
          if (f.length >= 2 || (last !== undefined && now - last < BLOCK_UP_MS)) return false;
          this.shed--;
          return this.change(this.level, now, p90, 0);
        }
        if (this.level >= AUTO_START || since <= UP_AFTER) return false;
        to = this.level + 1; si = SCALES.length - 1;
      }
      const key = to * 10 + si;
      const f = (this.fails.get(key) ?? []).filter((t) => now - t < FLAP_WINDOW_MS);
      const last = this.failedAt.get(key);
      if (f.length >= 2 || (last !== undefined && now - last < BLOCK_UP_MS)) return false;
      return this.change(to, now, p90, si);
    }
    return false;
  }

  private change(to: number, now: number, p90: number, scaleIdx = 0): boolean {
    const e: { at: number; from: number; to: number; p90: number; scale?: number; thermal?: boolean; shed?: number } = { at: Math.round(now), from: this.level, to, p90: Math.round(p90 * 10) / 10 };
    if (this.fine) { e.scale = SCALES[scaleIdx]; if (this.thermal) e.thermal = true; if (this.v10) e.shed = this.shed; }
    this.changeCount++;
    this.held = 0;
    this.changes.push(e);
    this.scaleIdx = this.fine ? scaleIdx : 0;
    if (this.changes.length > 20) this.changes.shift();
    this.level = to;
    this.lastChange = now;
    this.settleUntil = now + (this.v8 && to === e.from ? SETTLE8_MS : SETTLE_MS);
    return true;
  }

  get current(): QualityLevel {
    return LEVELS[this.level];
  }
}
