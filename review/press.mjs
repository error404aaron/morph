// The same difference, looked for in plain use of older scenes: a player pours water in one place for a while. node press.mjs <i,of>
import * as A from '/home/claude/rv/v12.mjs'; import * as B from '/home/claude/rv/v13.mjs';
const [i0, of] = process.argv[2].split(',').map(Number), ids = B.WET_SCENES.concat(B.PLANT_SCENES).map((e) => e.id); let k = 0;
for (const id of ids) for (const y of [20, 90]) { if (k++ % of !== i0) continue;
  const a = new A.Engine(id, 1), b = new B.Engine(id, 1); if (b.world.ext.plants) b.world.ext.plants.rules &= 127; let at = -1;
  for (let t = 0; t < 1200 && at < 0; t++) { if (t % 3 === 0 && t < 700) for (const e of [a, b]) e.queue({ k: 'pour', what: 'water', x: 64, y, r: 6 }); a.tick(); b.tick(); if (t % 20 === 19 && a.hash() !== b.hash()) at = t; }
  console.log(id.padEnd(10), 'water poured at row', y, at < 0 ? 'equal' : `parts from v12 by tick ${at}`);
}
