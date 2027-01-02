/**
 * v15 governor: looks at how a phone holds up over minutes and decides what gives way. Auto (render/quality.ts) already gives up picture when frames
 * come late. That does not help when it is the simulation that takes the time, and it cannot tell a phone that has grown warm from a busy scene.
 *
 * What it may change: how fast time runs (never what happens in it: the same ticks in the same order, only later) and how often a world that stands
 * still is drawn. Pure rules on measured times, so they can be tested with a made-up clock.
 */
export const PACES = [1, 0.75, 0.5] as const;
const WINDOW = 3000; // ms looked at before each decision
const LATE = 21; // ms between frames that is too long for 60, with room for a late one now and then
const GOOD = 17.6;
const UP_AFTER = 20_000;
const WARM = 1.35; // the same scene costs this much more than in its first minute
const REST_AFTER = 3000;
const REST_EVERY = 6;

export interface Beat { now: number; dt: number; simMs: number; ticks: number; drawMs: number; playing: boolean; busy: boolean; capped: boolean }
export class Governor {
  on = true;
  /** Index into PACES. */
  pace = 0;
  changes = 0;
  /** Cost of a tick now against the first minute of this scene, 1 when nothing has changed. */
  strain = 1;
  private t0 = 0; private n = 0; private sum = 0; private sim = 0; private ticks = 0; private work = 0;
  private good = 0; private wait = UP_AFTER; private first = 0; private firstAt = 0; private still = 0; private skip = 0;

  newScene(now: number): void { this.pace = 0; this.changes = 0; this.wait = UP_AFTER; this.good = 0; this.first = 0; this.firstAt = now; this.strain = 1; this.clear(now); }
  private clear(now: number): void { this.t0 = now; this.n = this.sum = this.sim = this.ticks = this.work = 0; }

  /** After each frame. True when the pace changed. */
  beat(b: Beat): boolean {
    if (!b.playing || !this.on) { this.clear(b.now); return false; }
    if (b.dt > 400) { this.clear(b.now); return false; } // the app was away
    this.n++; this.sum += b.dt; this.sim += b.simMs; this.ticks += b.ticks; this.work += b.simMs + b.drawMs;
    if (b.now - this.t0 < WINDOW || this.n < 20) return false;
    const dt = this.sum / this.n, share = this.work > 0 ? this.sim / this.work : 0, each = this.ticks > 0 ? this.sim / this.ticks : 0, sim = this.sim / this.n;
    if (this.first === 0 || b.now - this.firstAt < 60_000) this.first = this.first === 0 ? each : Math.min(this.first, each);
    this.strain = this.first > 0.02 ? each / this.first : 1;
    this.clear(b.now);
    // time gives way only where time is what it costs: late frames, and the simulation is the larger part of the work and a third of a frame
    const late = dt > (b.capped ? 36 : LATE) && share > 0.5 && sim > 5.5;
    if (late && this.pace < PACES.length - 1) { this.pace++; this.changes++; this.good = 0; this.wait = Math.min(this.wait * 2, 320_000); return true; }
    if (!late && dt < (b.capped ? 34.5 : GOOD) && this.pace > 0) { this.good += WINDOW; if (this.good >= this.wait && sim < 7) { this.pace--; this.changes++; this.good = 0; return true; } } else this.good = 0;
    return false;
  }
  get warm(): boolean { return this.strain > WARM; }
  get speed(): number { return this.on ? PACES[this.pace] : 1; }

  /** Before each frame: whether this one need not be drawn. A world that stands still, with no finger on it, is drawn one frame in six. */
  rests(b: { now: number; playing: boolean; busy: boolean }): boolean {
    if (!this.on || b.playing || b.busy) { this.still = b.now; this.skip = 0; return false; }
    if (b.now - this.still < REST_AFTER) return false;
    return ++this.skip % REST_EVERY !== 0;
  }
}
