// What drawing the weather adds to a frame (SwiftShader, so only the ratio means anything): the same frozen frame drawn with and
// without each part of it, in turn, each ended by reading the picture back. Usage: node scripts/v13-draw-cost.mjs <dist> [scenes]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), S = (process.argv[3] ?? 'valley,snowfield,hillside').split(',');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine&quality=2`); await p.waitForFunction(() => !!window.__morph);
await p.evaluate(() => { const r = window.__morph.renderer; window.__draw = r.draw.bind(r); r.draw = () => {}; });
const PARTS = process.env.STORM ? ['storm14'] : ['life14'];
for (const [id, at] of S.map((x) => x.split(':'))) {
  const r = await p.evaluate(([id, at, PARTS, MODE, FL]) => { const m = window.__morph, r = m.renderer; m.loadExperiment(id, 1); m.playing = false; r.off7.add('ebr'); r.syncBuild = true; if (MODE) { m.engine.queue({ k: 'env', key: 'mode', value: MODE }); } for (let i = 0; i < at; i++) m.engine.tick(); if (PARTS[0] === 'storm14') { m.engine.queue({ k: 'env', key: 'mode', value: 2 }); for (let i = 0; i < 200; i++) m.engine.tick(); r.storm14 = 2; window.__draw(m.engine.world, 1, 16); const s = r.storm; do s.strike(0); while (!s.bolt); s.step = function () { this.flash = FL; }; } r.vs.lastTick = -1; for (let i = 0; i < 60; i++) r.vs.update(m.engine.world, 16);
    const w = m.engine.world, t = {}; const one = () => { const t = performance.now(); window.__draw(w, 1000, 0); r.readFrame(); return performance.now() - t; }; one(); one();
    for (let k = 0; k < 8; k++) for (const q of ['whole', ...PARTS]) { if (q !== 'whole') r.skip.add(q); (t[q] ??= []).push(one()); r.skip.delete(q); }
    return [Object.fromEntries(Object.entries(t).map(([k, x]) => [k, x.sort((p, q) => p - q)[x.length >> 1]])), r.weather13.drawn]; }, [id, Number(at ?? 1500), PARTS, Number(process.env.SKY ?? 0), Number(process.env.FLASH ?? 1)]);
  const a = r[0]; console.log(id.padEnd(10), `whole ${a.whole.toFixed(0)} ms, without it ${a[PARTS[0]].toFixed(0)}: +${((a.whole / a[PARTS[0]] - 1) * 100).toFixed(0)}%`, PARTS.slice(1).map((q) => `${q} ${(a.whole - a[q]).toFixed(0)} ms`).join(', '), JSON.stringify(r[1]));
}
process.exit(0);
