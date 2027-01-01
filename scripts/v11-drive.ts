import type { Engine } from '../src/sim/engine';
import type { Pour } from '../src/sim/fluid';
import type { Tool } from '../src/sim/inputs';
/** The same tool strokes for every pinned water run: a pour and a stroke every 25 ticks. */
export function drive(e: Engine, t: number): void {
  if (t % 25 !== 0) return;
  const k = t / 25, x = 10 + ((t * 7) % 108), y = 20 + ((t * 13) % 130);
  e.queue({ k: 'pour', what: (['water', 'oil', 'ice', 'steam'] as Pour[])[k % 4], x, y, r: 4 });
  e.queue({ k: 'brush', tool: (['cut', 'heat', 'cool', 'push'] as Tool[])[k % 4], x: y % 128, y: x, r: 4, dx: 1, dy: 0 });
}
