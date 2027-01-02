import { applyInput, type Input, type InputDraft } from './inputs';
import { step } from './step';
import { cloneWorld, copyInto, type World } from './world';
import { getExperiment } from './experiments';
import { hashWorld } from './hash';

/** Entries after which a long record takes a new start: about eight minutes of a finger that never lifts. */
export const LOG_HALF = 30_000;

/**
 * Recording simulation: owns the live world, a recording base snapshot and the
 * tick-stamped input log since that base, so the run can be replayed exactly.
 */
export class Engine {
  world: World;
  base: World;
  log: Input[] = [];
  experimentId: string;
  seed: number;
  private pending: Input[] = [];
  /** v15: a second start, taken when the record had grown long, and where the record stood then. */
  private mark: { world: World; at: number } | null = null;

  constructor(experimentId: string, seed: number) {
    this.experimentId = experimentId;
    this.seed = seed;
    this.world = getExperiment(experimentId).build(seed);
    this.base = cloneWorld(this.world);
  }

  static fromWorlds(experimentId: string, seed: number, current: World, base: World, log: Input[]): Engine {
    const e = Object.create(Engine.prototype) as Engine;
    e.experimentId = experimentId;
    e.seed = seed;
    e.world = current;
    e.base = base;
    e.log = log.slice();
    e.pending = [];
    e.mark = null;
    return e;
  }

  reset(experimentId = this.experimentId, seed = this.seed): void {
    this.experimentId = experimentId;
    this.seed = seed;
    this.world = getExperiment(experimentId).build(seed);
    this.base = cloneWorld(this.world);
    this.log = [];
    this.pending = [];
    this.mark = null;
  }

  /** Queue an input; it applies before the next tick (or immediately via flush). */
  queue(inp: InputDraft): void {
    this.pending.push({ ...inp, t: this.world.tick } as Input);
  }

  /** Apply queued inputs at the current tick (used while paused so edits show at once). */
  flush(): void {
    if (this.pending.length === 0) return;
    for (const p of this.pending) {
      p.t = this.world.tick;
      applyInput(this.world, p);
      this.log.push(p);
    }
    this.pending.length = 0;
    if (this.log.length - (this.mark?.at ?? 0) >= LOG_HALF) this.forget();
  }

  /**
   * v15: the record of a long session does not grow without end. Every so many entries the world of that moment is kept; when as many have
   * come after it, it becomes the start and what lay before is dropped. So the record holds between one and two halves, and always replays.
   */
  private forget(): void {
    if (this.mark) { this.base = this.mark.world; this.log = this.log.slice(this.mark.at); }
    this.mark = { world: cloneWorld(this.world), at: this.log.length };
  }

  tick(): void {
    this.flush();
    step(this.world);
  }

  hash(): string {
    return hashWorld(this.world);
  }

  /** Re-run base + log up to the current tick; returns the replayed world. */
  replay(untilTick = this.world.tick): World {
    return replayLog(this.base, this.log, untilTick);
  }
}

export function replayLog(base: World, log: Input[], untilTick: number): World {
  const w = cloneWorld(base);
  copyInto(w, base);
  let li = 0;
  while (li < log.length && log[li].t < w.tick) li++; // inputs before base are already baked in
  while (w.tick < untilTick) {
    while (li < log.length && log[li].t === w.tick) applyInput(w, log[li++]);
    step(w);
  }
  while (li < log.length && log[li].t === w.tick) applyInput(w, log[li++]);
  return w;
}
