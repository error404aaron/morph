// The water step on the graphics chip against the processor, in a browser: every scene with water, as built, and with gravity turned. <out dir>
import { build } from 'esbuild';
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { readFileSync } from 'node:fs';
const out = process.argv[2];
await build({ stdin: { contents: `
import { race } from './src/app/gpuwater'; import { step } from './src/sim/step'; import { getExperiment, WET_SCENES } from './src/sim/experiments'; import { PLANT_SCENES } from './src/sim/scenes12'; import { WEATHER_SCENES } from './src/sim/scenes13'; import { LIFE_SCENES } from './src/sim/scenes14';
window.ids = [...WET_SCENES, ...PLANT_SCENES, ...WEATHER_SCENES, ...LIFE_SCENES].map((e) => e.id);
window.race = (id, gx, gy) => { const w = getExperiment(id).build(3); if (!w.ext?.fluid) return null; for (let i = 0; i < 120; i++) step(w); w.params.gx = gx; w.params.gy = gy; return race(w, 24); };`, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, outfile: `${out}/race.js`, format: 'iife', target: 'es2022' });
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args }), page = await browser.newPage();
page.on('pageerror', (e) => console.log('ERR', e.message)); await page.addScriptTag({ content: readFileSync(`${out}/race.js`, 'utf8') });
let wrong = 0, cells = 0; const chip = [], cpu = [], ids = await page.evaluate(() => window.ids);
for (const [k, id] of ids.entries()) for (const [gx, gy] of [[0, 1], [[0, -1], [1, 0], [-1, 0], [1, 1]][k % 4]]) { const r = await page.evaluate(([i, x, y]) => window.race(i, x, y), [id, gx, gy]); if (!r) continue; wrong += r.wrong; cells += r.cells; chip.push(r.chip); cpu.push(r.processor); if (r.wrong) console.log('WRONG', id, gx, gy, r.wrong, 'of', r.cells); }
const mid = (a) => a.sort((x, y) => x - y)[a.length >> 1].toFixed(2);
console.log(`${chip.length} worlds, ${cells} cells, ${wrong} wrong. A step: chip ${mid(chip)} ms, processor ${mid(cpu)} ms`); await browser.close(); process.exit(wrong ? 1 : 0);
