// v12 step 0: pins what the seven water scenes do (hashes, a run with every tool, its replay, its version 2 save), before any plant code.
// The six older scenes keep the pins in tests/fixtures-v11-baseline.json. Bundled by scripts/v12-baseline.mjs; argument: a scene id.
import { createHash } from 'node:crypto';
import { getExperiment } from 'SIM/experiments';
import { Engine } from 'SIM/engine';
import { hashWorld } from 'SIM/hash';
import { makeSave } from 'SIM/serialize';
import { M } from 'SIM/materials';

const id = process.argv[2];
const a = new Engine(id, 1);
const plain: Record<string, string> = {};
for (const m of [0, 300, 1500, 6000]) { while (a.world.tick < m) a.tick(); plain[m] = hashWorld(a.world); }
const b = new Engine(id, 7);
const pours = ['water', 'ice', 'oil', 'steam'] as const;
while (b.world.tick < 900) {
  const k = b.world.tick;
  if (k % 31 === 0) b.queue({ k: 'pour', what: pours[(k / 31) % 4], x: 20 + (k % 80), y: 30 + (k % 97), r: 3 });
  if (k % 37 === 0) b.queue({ k: 'brush', tool: 'draw', mat: [M.FEED, M.MESH, M.CRYSTAL, M.REPLICATOR, M.WALL, M.HEATER][(k / 37) % 6], gene: k & 255, x: 20 + (k % 80), y: 30 + (k % 97), r: 2 });
  if (k % 53 === 0) b.queue({ k: 'brush', tool: 'cut', x: 64, y: 104, r: 3 });
  if (k % 71 === 0) b.queue({ k: 'brush', tool: 'heat', x: 40, y: 100, r: 4 });
  if (k % 83 === 0) b.queue({ k: 'brush', tool: 'cool', x: 80, y: 70, r: 4 });
  if (k % 97 === 0) b.queue({ k: 'brush', tool: 'push', x: 64, y: 80, r: 5, dx: -1, dy: 0 });
  if (k % 211 === 0) b.queue({ k: 'brush', tool: 'erase', x: 30, y: 60, r: 3 });
  if (k === 500) b.queue({ k: 'param', key: 'gy', value: -1 });
  b.tick();
}
const text = JSON.stringify({ ...makeSave('baseline', id, 7, b.world, b.base, b.log), createdAt: 'fixed' });
console.log(JSON.stringify({ [id]: { plain, driven: hashWorld(b.world), replay: hashWorld(b.replay()), saveVersion: JSON.parse(text).version, saveSha256: createHash('sha256').update(text).digest('hex') } }));
