// v7 profile: engine cost per scene, quality level and render pass, for one build. SwiftShader (CPU-emulated GPU in
// headless Chromium), iPhone 16e viewport 390x844 CSS px at DPR 3. NOT device numbers: use for relative comparisons only.
// Usage: node scripts/v7-profile.mjs <dist> <label> [port]  -> artifacts/v7/profile-<label>.json
// env: EXPS=a,b  QS=0,1,2  OPT=<js expr run on the renderer before measuring, e.g. "r.v7=false">
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const LABEL = process.argv[3]; const PORT = Number(process.argv[4] || 4321);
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
const OPT = process.env.OPT || '';
const out = { label: LABEL, note: 'Chromium + SwiftShader (CPU-emulated GPU), DPR 3, 390x844, sim playing at 1x from tick 300. Phases are CPU+GPU time with a GPU sync between passes. Not device numbers.', rows: [] };
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  for (const q of (process.env.QS || '0,1,2').split(',').map(Number)) {
    await page.evaluate(([exp, q, opt]) => {
      const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick();
      m.playing = true; m.syncControls(); m.setQuality(q); const r = m.renderer; r.snap?.(); r.view.camera.reset(true);
      if (opt) new Function('r', 'm', opt)(r, m);
    }, [exp, q, OPT]);
    await frames(4); const ms = await frames(9);
    await page.evaluate(() => { const r = window.__morph.renderer; r.profile = true; r.phases = {}; });
    await frames(10);
    const d = await page.evaluate(() => { const m = window.__morph; const r = m.renderer; r.profile = false; const p = { ...r.phases }; let tot = 0; for (const k in p) { p[k] = Math.round(p[k] * 10) / 10; tot += p[k]; } return { phases: p, total: Math.round(tot * 10) / 10, stats: r.stats(), counts: m.debug().counts, step: m.stepMs }; });
    const row = { exp, quality: d.stats.quality, buffer: d.stats.buffer, medianMs: Math.round(ms[4]), syncedMs: d.total, phases: d.phases, cpuMs: d.stats.cpuMs, uploadMs: d.stats.uploadMs, physMs: d.stats.physMs, draws: d.stats.draws, triangles: d.stats.triangles, instances: d.stats.instances, counts: d.counts };
    out.rows.push(row);
    console.log(LABEL, exp, row.quality, 'median', row.medianMs, 'synced', row.syncedMs, JSON.stringify(row.phases));
  }
}
mkdirSync('artifacts/v7', { recursive: true });
writeFileSync(`artifacts/v7/profile-${LABEL}.json`, JSON.stringify(out, null, 2));
await browser.close(); srv.close();
