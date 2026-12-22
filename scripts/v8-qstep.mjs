// v8 cycle 11: what one Auto quality step costs (EMU, relative only). For each scene, all eight on, Light mesh,
// fixed mode: time normal frames at High, then the frame right after each ladder step (High 90%, High 80%, Medium).
// Usage: node scripts/v8-qstep.mjs <dist> [out.json] ; env EXPS, PORT, FX (default 1839), N (frames per state)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3]; const PORT = Number(process.env.PORT || 4463);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const rows = [];
for (const exp of (process.env.EXPS || 'healing-bridge,fire-lattice,replicator-soup').split(',')) {
  const r = await p.evaluate(([exp, FX, N]) => {
    const m = window.__morph, r = m.renderer, q = m.quality;
    m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = FX; r.forceDensity = 1; r.off7.add('ebr'); r.off7.add('shed8');
    const w = m.engine.world; let now = 100000;
    const frame = () => { now += 16.7; m.engine.tick(); const t0 = performance.now(); r.draw(w, now, 16.7); r.readFrame(); return performance.now() - t0; };
    const med = (x) => x.slice().sort((a, b) => a - b)[x.length >> 1];
    const steps = [[2, 0], [2, 1], [2, 2], [1, 0], [1, 1], [1, 2], [0, 0]];
    const out = [];
    for (let i = 0; i < 4; i++) frame();
    for (const [lvl, si] of steps) {
      q.level = lvl; q.scaleIdx = si; q.fine = true;
      const first = frame();
      const rest = []; for (let i = 0; i < N; i++) rest.push(frame());
      out.push({ at: ['Low', 'Medium', 'High'][lvl] + ' ' + [100, 90, 80][si] + '%', first: Math.round(first), steady: Math.round(med(rest)) });
    }
    q.level = 2; q.scaleIdx = 0; r.forceDensity = undefined; r.off7.delete('ebr'); r.off7.delete('shed8');
    return out;
  }, [exp, Number(process.env.FX ?? 1839), Number(process.env.N || 6)]);
  rows.push({ exp, steps: r }); console.log(exp, r.map((x) => `${x.at}: step ${x.first} / steady ${x.steady}`).join(' | '));
}
if (OUT) writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader, sim running, ms per frame (draw+readback); first = frame right after the step', rows }, null, 1));
await b.close(); srv.close();
