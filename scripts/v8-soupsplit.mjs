// v8 cycle 13: Replicator Soup frame split in emulation (relative only): one sim tick then a draw, with each part taken
// away in turn (cache redraw, half resolution, surface), plus the sim tick itself. Usage: node scripts/v8-soupsplit.mjs <dist> [out.json]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3]; const PORT = Number(process.env.PORT || 4468);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const out = {};
for (const exp of (process.env.EXPS || 'replicator-soup,selection-pressure,healing-bridge').split(',')) {
  out[exp] = await p.evaluate(([exp, N]) => {
    const m = window.__morph, r = m.renderer, q = m.quality;
    m.loadExperiment(exp, 1); for (let i = 0; i < 450; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = 1839; r.forceDensity = 1; r.off7.add('ebr'); r.off7.add('shed8');
    const w = m.engine.world; let now = 600000;
    const cfg = { full: {}, noCache: { skip: ['cache'] }, half: { scale: 0.5 }, noSurf: { skip: ['surface'] }, paused: { paused: true } };
    const t = {}, sim = [], tiles = {};
    const med = (x) => x.slice().sort((a, c) => a - c)[x.length >> 1];
    for (let k = 0; k < N; k++) for (const [name, c] of (k % 2 ? Object.entries(cfg).reverse() : Object.entries(cfg))) {
      for (const s of c.skip ?? []) r.skip.add(s); q.forceScale = c.scale;
      const ts = performance.now(); if (!c.paused) m.engine.tick(); const te = performance.now(); if (!c.paused) sim.push(te - ts);
      now += 16.7; const t0 = performance.now(); r.draw(w, now, 16.7); r.readFrame(); (t[name] ??= []).push(performance.now() - t0);
      (tiles[name] ??= []).push(r.why7.tiles);
      for (const s of c.skip ?? []) r.skip.delete(s); q.forceScale = undefined;
    }
    r.forceDensity = undefined; r.off7.delete('ebr'); r.off7.delete('shed8');
    const res = { simMs: +med(sim).toFixed(2), tiles: Object.fromEntries(Object.entries(tiles).map(([k, v]) => [k, med(v)])), ms: {} };
    for (const k in t) res.ms[k] = Math.round(med(t[k]));
    return res;
  }, [exp, Number(process.env.N || 5)]);
  console.log(exp, JSON.stringify(out[exp]));
}
if (OUT) writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader, ms per draw+readback after one sim tick (paused: no tick); relative only', out }, null, 1));
await b.close(); srv.close();
