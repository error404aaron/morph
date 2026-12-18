// Frame cost per fixed quality level for one build, SwiftShader (software GPU; NOT device numbers).
// Usage: node scripts/v6-perf.mjs <dist> <label> [port]   -> artifacts/v6/perf-<label>.json
// Median rAF interval over 7 frames (after 3 warm-up) with the simulation paused at tick 300, quality fixed.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const LABEL = process.argv[3]; const PORT = Number(process.argv[4] || 4311);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${PORT}/`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
const frames = (n) => page.evaluate((n) => new Promise((res) => { const t = []; let last = 0; const f = (x) => { if (last) t.push(x - last); last = x; t.length < n ? requestAnimationFrame(f) : res(t.sort((a, b) => a - b)); }; requestAnimationFrame(f); }), n);
const out = { label: LABEL, note: 'Chromium + SwiftShader (CPU-emulated GPU), DPR 3, 390x844. Not device numbers.', rows: [] };
for (const exp of (process.env.EXPS || 'replicator-soup,selection-pressure,crystal-garden,fire-lattice,healing-bridge,avalanche').split(',')) {
  for (const q of (process.env.QS || '0,1,2').split(',').map(Number)) {
    const d = await page.evaluate(([exp, q]) => { const m = window.__morph; m.switchRenderer('engine', false); m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick(); m.syncControls(); m.setQuality(q); m.renderer.view.camera.reset(true); return m.debug().render; }, [exp, q]);
    await frames(3); const ms = await frames(7);
    const r = await page.evaluate(() => window.__morph.debug().render);
    out.rows.push({ exp, quality: r.quality, medianMs: Math.round(ms[3]), triangles: r.triangles, instances: r.instances });
    console.log(LABEL, exp, r.quality, Math.round(ms[3]), r.triangles);
  }
}
writeFileSync(`artifacts/v6/perf-${LABEL}.json`, JSON.stringify(out, null, 2));
await browser.close(); srv.close();
