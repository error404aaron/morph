// v8 cycle 7: relief mesh density at High, 2 (shipping) vs 1 vertex per cell: frozen-frame image difference and
// interleaved EMU cost. Relative only. Usage: node scripts/v8-density.mjs <dist> [out.json]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(4444 + 10, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto('http://127.0.0.1:4454/?renderer=engine');
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const rows = [];
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  const r = await p.evaluate(([exp, ROUNDS]) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = 1839; r.skip.add('particles'); r.off7.add('ebr'); r.off7.add('shed8'); r.snap(); r.view.camera.reset(true);
    const w = m.engine.world, now = 100000;
    const vsU = r.vs.update, phU = r.dyn6?.update;
    r.draw(w, now, 0);
    r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
    const shot = (d) => { r.forceDensity = d; r.time = 12.5; let img; for (let i = 0; i < 3; i++) { r.draw(w, now, 0); } img = r.readFrame(); return img; };
    const a = shot(undefined), b2 = shot(1), a2 = shot(undefined);
    let d = 0, over = 0, mx = 0, ctl = 0;
    for (let i = 0; i < a.length; i++) { const e = Math.abs(a[i] - b2[i]); if (e) { d++; if (e > 2) over++; if (e > mx) mx = e; } if (a[i] !== a2[i]) ctl++; }
    const time = (dd) => { r.forceDensity = dd; r.time = 12.5; const t0 = performance.now(); r.draw(w, now, 0); r.readFrame(); return performance.now() - t0; };
    time(undefined); time(1);
    const t2 = [], t1 = [];
    for (let k = 0; k < ROUNDS; k++) { if (k % 2) { t1.push(time(1)); t2.push(time(undefined)); } else { t2.push(time(undefined)); t1.push(time(1)); } }
    const med = (x) => x.slice().sort((p, q) => p - q)[x.length >> 1];
    const tris = (dd) => { r.forceDensity = dd; r.draw(w, now, 0); return r.stats().triangles; };
    const tr2 = tris(undefined), tr1 = tris(1);
    r.forceDensity = undefined; r.skip.delete('particles'); r.off7.delete('ebr'); r.off7.delete('shed8');
    r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU;
    return { channels: a.length, differ: d, over2: over, maxDiff: mx, control: ctl, msDensity2: Math.round(med(t2)), msDensity1: Math.round(med(t1)), tris2: tr2, tris1: tr1 };
  }, [exp, Number(process.env.ROUNDS || 5)]);
  rows.push({ exp, ...r }); console.log(exp, JSON.stringify(r));
}
if (OUT) { writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader, frozen High frame, all eight on, adaptive off; density 2 (shipping) vs 1; control = density 2 drawn twice', rows }, null, 1)); }
await b.close(); srv.close();
