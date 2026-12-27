// v11 step 0: pins what the six scenes do today (hashes and version 1 saves), before any liquid code exists.
// Usage: bundled by scripts/v11-baseline.mjs with SIM pointing at the source tree to measure.
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { EXPERIMENTS } from 'SIM/experiments';
import { Engine } from 'SIM/engine';
import { hashWorld } from 'SIM/hash';
import { makeSave } from 'SIM/serialize';
import { M } from 'SIM/materials';

const MARKS = [0, 300, 3000, 20000];
const sha = (s: string) => createHash('sha256').update(s).digest('hex');
const out: Record<string, unknown> = {};
const six = ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure'];
for (const id of six) {
  if (!EXPERIMENTS.some((e) => e.id === id)) throw new Error('missing scene ' + id);
  // plain run
  const a = new Engine(id, 1);
  const plain: Record<string, string> = {};
  for (const m of MARKS) { while (a.world.tick < m) a.tick(); plain[m] = hashWorld(a.world); }
  // run with every tool in use
  const b = new Engine(id, 7);
  while (b.world.tick < 1500) {
    const k = b.world.tick;
    if (k % 37 === 0) b.queue({ k: 'brush', tool: 'draw', mat: [M.FEED, M.MESH, M.CRYSTAL, M.REPLICATOR, M.WALL, M.HEATER][(k / 37) % 6], gene: k & 255, x: 20 + (k % 80), y: 30 + (k % 97), r: 2 });
    if (k % 53 === 0) b.queue({ k: 'brush', tool: 'cut', x: 64, y: 104, r: 3 });
    if (k % 71 === 0) b.queue({ k: 'brush', tool: 'heat', x: 40, y: 100, r: 4 });
    if (k % 83 === 0) b.queue({ k: 'brush', tool: 'cool', x: 80, y: 70, r: 4 });
    if (k % 97 === 0) b.queue({ k: 'brush', tool: 'push', x: 64, y: 80, r: 5, dx: -1, dy: 0 });
    if (k % 211 === 0) b.queue({ k: 'brush', tool: 'erase', x: 30, y: 60, r: 3 });
    if (k === 700) b.queue({ k: 'param', key: 'gy', value: -1 });
    b.tick();
  }
  const save = { ...makeSave('baseline', id, 7, b.world, b.base, b.log), createdAt: 'fixed' };
  out[id] = { plain, driven: hashWorld(b.world), replay: hashWorld(b.replay()), saveVersion: save.version, saveSha256: sha(JSON.stringify(save)), saveBytes: JSON.stringify(save).length };
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out));
