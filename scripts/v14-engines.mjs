// The same v14, weather and plant scenes run in Node (V8), Chromium and WebKit (JavaScriptCore): the state hashes must be equal, and each engine's
// ms per tick is printed. Usage: node scripts/v14-engines.mjs <dist> [ticks] ; WebKitWebDriver on WD_PORT (4444) with a display.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), N = Number(process.argv[3] ?? 600);
const code = (await build({ stdin: { contents: `
import { PLANT_SCENES } from "./src/sim/scenes12"; import { WEATHER_SCENES } from "./src/sim/scenes13"; import { LIFE_SCENES } from "./src/sim/scenes14"; import { step } from './src/sim/step'; import { hashWorld } from './src/sim/hash'; import { applyInput } from './src/sim/inputs';
globalThis.__run = (N) => { const out = {}; for (const ex of [...LIFE_SCENES, ...WEATHER_SCENES.slice(5), ...PLANT_SCENES.slice(4, 5)]) { const w = ex.build(1); let ms = 0;
  for (let t = 0; t < N; t++) { if (t % 60 === 59) applyInput(w, { k: 'env', t, key: ['mode', 'wind', 'warm', 'hour', 'season', 'rule'][(t / 60 | 0) % 6], value: [2, -200, -60, 2800, 3, -16][(t / 60 | 0) % 6] }); if (t === 100) applyInput(w, { k: 'rules', t, rules: [{ a: 2, b: 7, when: 0, odds: 1, to: 3, bto: 7 }, { a: 3, b: 0, when: 8, odds: 2, to: 4, bto: 2 }] }); if (t % 90 === 45) applyInput(w, { k: 'life', t, key: 'rule', value: [256, -2, 2, 8, 16, -1, 1][(t / 90 | 0) % 7] }); if (w.ext && t % 25 === 0) { const x = 10 + (t * 7) % 108, y = 20 + (t * 13) % 130; applyInput(w, { k: 'sow', t, kin: (t / 25) % 6, x, y: 40 }); if (t % 100 === 0) applyInput(w, { k: 'pour', t, what: ['water', 'oil', 'ice', 'steam'][(t / 25) % 4], x, y, r: 3 }); applyInput(w, { k: 'brush', t, tool: ['cut', 'heat', 'cool', 'push'][(t / 25) % 4], x: y, y: x, r: 4, dx: 1, dy: 0 }); }
    const a = performance.now(); step(w); if (t >= N / 2) ms += performance.now() - a; } out[ex.id] = [hashWorld(w), +(ms / (N - N / 2)).toFixed(2)]; } return out; };`, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, write: false, format: 'iife', target: 'es2020' })).outputFiles[0].text;
(0, eval)(code); const res = { node: globalThis.__run(N) };
const srv = createServer((q, s) => { s.writeHead(200, { 'content-type': 'text/html' }); s.end('<!doctype html><title>x</title>'); }); await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${srv.address().port}/`;
{ const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args }); const p = await b.newPage(); await p.goto(URL0); await p.addScriptTag({ content: code }); res.chromium = await p.evaluate((n) => window.__run(n), N); await b.close(); }
try {
  const wd = async (m, path, body) => { const r = await fetch(`http://127.0.0.1:${process.env.WD_PORT ?? 4444}${path}`, { method: m, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); const j = await r.json(); if (j.value?.error) throw new Error(j.value.message); return j.value; };
  const s = await wd('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'MiniBrowser', timeouts: { script: 400000 }, 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } });
  await wd('POST', `/session/${s.sessionId}/url`, { url: URL0 }); res.webkit = await wd('POST', `/session/${s.sessionId}/execute/sync`, { script: `${code}; return globalThis.__run(${N});`, args: [] }); await wd('DELETE', `/session/${s.sessionId}`);
} catch (e) { console.log('webkit:', e.message); }
let bad = 0; const es = Object.keys(res);
for (const id of Object.keys(res.node)) { const same = es.every((e) => res[e][id][0] === res.node[id][0]); if (!same) bad++; console.log(id.padEnd(20), same ? 'same' : 'DIFFERENT', es.map((e) => `${e} ${res[e][id][0]} ${res[e][id][1]} ms`).join(' | ')); }
console.log(es.length, 'engines,', bad, 'different'); process.exit(bad || es.length < 3 ? 1 : 0);
