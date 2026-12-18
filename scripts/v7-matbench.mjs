// v7 per-material cost: the plate filled (central block, 3/4 of the grid) with one material, sim paused, fixed quality,
// GPU-synced pass times. SwiftShader (CPU-emulated GPU), DPR 3, 390x844. Not device numbers; relative only.
// Usage: node scripts/v7-matbench.mjs <dist> <label> [port] -> artifacts/v7/matbench-<label>.json ; env Q=2 OPT=<js>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const LABEL = process.argv[3]; const PORT = Number(process.argv[4] || 4331);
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
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
const frames = (n) => page.evaluate((n) => new Promise((res) => { const t = []; let last = 0; const f = (x) => { if (last) t.push(x - last); last = x; t.length < n ? requestAnimationFrame(f) : res(t.sort((a, b) => a - b)); }; requestAnimationFrame(f); }), n);
const Q = Number(process.env.Q ?? 2); const OPT = process.env.OPT || '';
const MATS = [[0, 'empty plate'], [1, 'wall (metal)'], [2, 'feed (granular)'], [3, 'crystal'], [4, 'mesh (nanotech)'], [5, 'replicator (organic)'], [6, 'heater']];
const out = { label: LABEL, quality: Q, note: 'Central block of one material, sim paused, GPU-synced pass times on SwiftShader. Relative only.', rows: [] };
for (const [mat, name] of MATS) {
  await page.evaluate(([mat, q, opt]) => {
    const m = window.__morph; m.loadExperiment('crystal-garden', 1); m.playing = false; m.syncControls();
    const w = m.engine.world; const W = w.w, H = w.h;
    for (let i = 0; i < w.n; i++) { w.type[i] = 0; w.temp[i] = w.params.ambient; w.energy[i] = 0; w.gene[i] = 0; }
    for (let y = Math.floor(H / 8); y < Math.floor(H * 7 / 8); y++) for (let x = Math.floor(W / 8); x < Math.floor(W * 7 / 8); x++) {
      const i = y * W + x; w.type[i] = mat; if (mat === 5) { w.gene[i] = (x * 7 + y * 13) & 255; w.energy[i] = 120; } if (mat === 6) w.temp[i] = 1; if (mat === 3) w.gene[i] = (x >> 3) & 3;
    }
    m.setQuality(q); const r = m.renderer; r.snap?.(); r.view.camera.reset(true);
    if (opt) new Function('r', 'm', opt)(r, m);
  }, [mat, Q, OPT]);
  await frames(4); const ms = await frames(7);
  await page.evaluate(() => { const r = window.__morph.renderer; r.profile = true; r.phases = {}; });
  await frames(8);
  const d = await page.evaluate(() => { const r = window.__morph.renderer; r.profile = false; const p = { ...r.phases }; for (const k in p) p[k] = Math.round(p[k] * 10) / 10; return { phases: p, stats: r.stats() }; });
  const row = { mat, name, medianMs: Math.round(ms[3]), phases: d.phases, instances: d.stats.instances, triangles: d.stats.triangles };
  out.rows.push(row); console.log(LABEL, name, row.medianMs, JSON.stringify(row.phases), 'inst', row.instances);
}
mkdirSync('artifacts/v7', { recursive: true });
writeFileSync(`artifacts/v7/matbench-${LABEL}.json`, JSON.stringify(out, null, 2));
await browser.close(); srv.close();
