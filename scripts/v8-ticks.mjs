// v8 cycle 11: does a frame's draw cost grow with the number of sim ticks since the last frame? (EMU, relative only)
// A slow frame makes the next one run more catch-up ticks; if that makes the draw dearer too, a slow state feeds itself.
// Usage: node scripts/v8-ticks.mjs <dist> [out.json] ; env EXPS, PORT, N
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3]; const PORT = Number(process.env.PORT || 4465);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const rows = [];
for (const exp of (process.env.EXPS || 'replicator-soup,healing-bridge').split(',')) {
  const r = await p.evaluate(([exp, N]) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = 1839; r.forceDensity = 1; r.off7.add('ebr'); r.off7.add('shed8');
    const w = m.engine.world; let now = 300000;
    const out = {};
    for (const ticks of [1, 2, 4, 1, 2, 4]) {
      const ms = [], sim = [], tiles = [];
      for (let i = 0; i < N; i++) {
        const ts = performance.now(); for (let k = 0; k < ticks; k++) m.engine.tick(); const te = performance.now();
        now += 16.7 * ticks; const t0 = performance.now(); r.draw(w, now, 16.7 * ticks); r.readFrame(); ms.push(performance.now() - t0); sim.push(te - ts); tiles.push(r.why7.tiles);
      }
      const med = (x) => x.slice().sort((a, b) => a - b)[x.length >> 1];
      (out[ticks] ??= []).push({ draw: Math.round(med(ms)), sim: +med(sim).toFixed(1), tiles: med(tiles) });
    }
    r.forceDensity = undefined; r.off7.delete('ebr'); r.off7.delete('shed8');
    return out;
  }, [exp, Number(process.env.N || 5)]);
  rows.push({ exp, r }); console.log(exp, JSON.stringify(r));
}
if (OUT) writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader; draw = draw+readback ms after that many sim ticks; sim = ms for those ticks; tiles = cache tiles redrawn', rows }, null, 1));
await b.close(); srv.close();
