// What drawing the plants adds to a frame (SwiftShader, so only the ratio means anything): the same frozen frame drawn with and
// without the plants, in turn (and once more repacked, with its shadow map redrawn, as happens every fourth tick), each ended by reading the picture back. Usage: node scripts/v12-cost.mjs <dist> [scenes]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), S = (process.argv[3] ?? 'meadow,pond,terrarium').split(',');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine&quality=2`); await p.waitForFunction(() => !!window.__morph);
await p.evaluate(() => { const r = window.__morph.renderer; window.__draw = r.draw.bind(r); r.draw = () => {}; });
for (const id of S) {
  const r = await p.evaluate((id) => { const m = window.__morph, r = m.renderer; m.loadExperiment(id, 1); m.playing = false; r.off7.add('ebr'); r.syncBuild = true; for (let i = 0; i < 3000; i++) m.engine.tick(); r.vs.lastTick = -1; for (let i = 0; i < 60; i++) r.vs.update(m.engine.world, 16);
    const w = m.engine.world, a = [], c = [], e = []; const one = () => { const t = performance.now(); window.__draw(w, 1000, 0); r.readFrame(); return performance.now() - t; }; one(); one();
    for (let k = 0; k < 8; k++) { r.skip.delete('plants'); a.push(one()); r.plants12.touch(); e.push(one()); r.skip.add('plants'); c.push(one()); } r.skip.delete('plants'); const md = (x) => x.sort((p, q) => p - q)[x.length >> 1]; return [md(a), md(c), md(e), r.plants12.packMs, r.plants12.drawn.tubes, r.plants12.drawn.leaves]; }, id);
  console.log(id.padEnd(8), `with plants ${r[0].toFixed(0)} ms, without ${r[1].toFixed(0)} ms: +${((r[0] / r[1] - 1) * 100).toFixed(0)}%; repacked ${r[2].toFixed(0)} ms (packing alone ${r[3].toFixed(2)} ms); ${r[4]} stems and roots, ${r[5]} leaves`);
}
process.exit(0);
