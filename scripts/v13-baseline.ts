// v13 step 0: pins what the seven plant scenes do (hashes, a run with every tool, its replay, its save), before any v13 code.
// The 13 older scenes keep the pins in tests/fixtures-v11-baseline.json and fixtures-v12-wet.json. Argument: a scene id.
import { createHash } from 'node:crypto';
import { getExperiment } from '../src/sim/experiments';
import { Engine } from '../src/sim/engine';
import { hashWorld } from '../src/sim/hash';
import { makeSave } from '../src/sim/serialize';
import { drive13 } from './v13-drive';

const id = process.argv[2];
void getExperiment;
const a = new Engine(id, 1);
const old = (e: Engine) => { const p = e.world.ext?.plants; if (p) { p.rules &= 127; e.base.ext!.plants!.rules &= 127; } }; // the rules v12 knew
old(a);
const plain: Record<string, string> = {};
for (const m of [0, 300, 1500, 4000]) { while (a.world.tick < m) a.tick(); plain[m] = hashWorld(a.world); }
const b = new Engine(id, 7);
old(b);
drive13(b, 900);
const text = JSON.stringify({ ...makeSave('baseline', id, 7, b.world, b.base, b.log), createdAt: 'fixed' });
console.log(JSON.stringify({ [id]: { plain, driven: hashWorld(b.world), replay: hashWorld(b.replay()), saveVersion: JSON.parse(text).version, saveSha256: createHash('sha256').update(text).digest('hex') } }));
