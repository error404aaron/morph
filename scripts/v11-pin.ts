// Records what v11.9's rules give, before any later change: hashes of the seven water scenes under tool input and two whole
// saves with their logs. tests/fixtures-v11.9.json is made by the v11.9 code and never again.
// Usage: esbuild --bundle --platform=node, then node v11-pin.mjs <out.json>
import { writeFileSync } from 'node:fs';
import { WET_SCENES } from '../src/sim/experiments';
import { Engine } from '../src/sim/engine';
import { makeSave, encodeSave } from '../src/sim/serialize';
import { drive } from './v11-drive';
const out: Record<string, unknown> = { made: 'v11.9.0-exp.1 (be3eb6f), rules 127', scenes: {}, saves: {} };
for (const ex of WET_SCENES) {
  const e = new Engine(ex.id, 1), h: string[] = [];
  for (let t = 0; t < 600; t++) { drive(e, t); e.tick(); if (t % 200 === 199) h.push(e.hash()); }
  (out.scenes as Record<string, string[]>)[ex.id] = h;
  if (ex.id === 'thaw' || ex.id === 'basin') (out.saves as Record<string, string>)[ex.id] = Buffer.from(await encodeSave(makeSave(ex.name, ex.id, 1, e.world, e.base, e.log))).toString('base64');
}
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.scenes));
