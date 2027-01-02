// Every scene run from two seeds and fingerprinted: <out.json> [ticks] [part of parts] writes, or compares where the file is there. For changes that must alter nothing.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { EXPERIMENTS, WET_SCENES } from '../src/sim/experiments';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { LIFE_SCENES } from '../src/sim/scenes14';
import { applyInput } from '../src/sim/inputs';
import { step } from '../src/sim/step';
import { hashWorld } from '../src/sim/hash';
const [out, ticks = '900', part = '0', parts = '1'] = process.argv.slice(2), got: Record<string, string> = {};
let turn = 0;
const POURS = ['water', 'oil', 'ice', 'steam', 'spring', 'drain'] as const;
for (const e of [...EXPERIMENTS, ...WET_SCENES, ...PLANT_SCENES, ...WEATHER_SCENES, ...LIFE_SCENES]) for (const seed of [1, 5]) {
  if (turn++ % +parts !== +part) continue;
  const w = e.build(seed);
  for (let t = 0; t < +ticks; t++) {
    if (t % 45 === 20) { // hands on everything: each tool, every liquid, and gravity the other way, sideways and off
      const k = (t / 45) | 0, x = 20 + ((k * 37) % 90), y = 30 + ((k * 23) % 110);
      applyInput(w, { k: 'pour', t, what: POURS[k % 6], x, y, r: 5 });
      applyInput(w, { k: 'brush', t, tool: (['draw', 'push', 'heat', 'erase', 'cool'] as const)[k % 5], mat: 1 + (k % 7), x: 128 - x, y, r: 4, dx: 3, dy: -2 } as never);
      if (seed === 5) { const g = [[0, 1], [0, -1], [1, 0], [0, 0], [-1, 0]][k % 5]; applyInput(w, { k: 'param', t, key: 'gx', value: g[0] }); applyInput(w, { k: 'param', t, key: 'gy', value: g[1] }); }
    }
    step(w);
  }
  got[`${e.id}/${seed}`] = hashWorld(w);
}
if (!existsSync(out)) { writeFileSync(out, JSON.stringify(got)); console.log('written', Object.keys(got).length); }
else { const a = JSON.parse(readFileSync(out, 'utf8')), bad = Object.keys(got).filter((k) => a[k] !== got[k]); console.log(bad.length ? `DIFFERENT ${bad.join(' ')}` : `same: ${Object.keys(got).length} runs of ${ticks} ticks`); process.exit(bad.length ? 1 : 0); }
