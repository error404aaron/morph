import type { Engine } from '../src/sim/engine';
import { M } from '../src/sim/materials';
/** A run with every tool v12 had, by the clock, so two builds can be compared. */
export function drive13(b: Engine, ticks: number): void {
  const pours = ['water', 'ice', 'oil', 'steam'] as const;
  while (b.world.tick < ticks) {
    const k = b.world.tick;
    if (k % 31 === 0) b.queue({ k: 'pour', what: pours[(k / 31) % 4], x: 20 + (k % 80), y: 30 + (k % 97), r: 3 });
    if (k % 37 === 0) b.queue({ k: 'brush', tool: 'draw', mat: [M.FEED, M.MESH, M.CRYSTAL, M.REPLICATOR, M.WALL, M.HEATER][(k / 37) % 6], gene: k & 255, x: 20 + (k % 80), y: 30 + (k % 97), r: 2 });
    if (k % 43 === 0) b.queue({ k: 'sow', kin: (k / 43) % 6, x: 8 + ((k * 7) % 110), y: 90 });
    if (k % 53 === 0) b.queue({ k: 'brush', tool: 'cut', x: 64, y: 124, r: 3 });
    if (k % 71 === 0) b.queue({ k: 'brush', tool: 'heat', x: 40, y: 130, r: 4 });
    if (k % 83 === 0) b.queue({ k: 'brush', tool: 'cool', x: 80, y: 120, r: 4 });
    if (k % 97 === 0) b.queue({ k: 'brush', tool: 'push', x: 64, y: 130, r: 5, dx: -1, dy: 0 });
    if (k % 211 === 0) b.queue({ k: 'brush', tool: 'erase', x: 30, y: 128, r: 3 });
    if (k === 500) b.queue({ k: 'param', key: 'gy', value: -1 });
    if (k === 560) b.queue({ k: 'param', key: 'gy', value: 1 });
    b.tick();
  }
}
