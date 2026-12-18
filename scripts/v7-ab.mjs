// v7 A/B: the v6 path and the v7 path of ONE build, interleaved on the same running scene (r.v7 toggled), so
// machine noise hits both alike. SwiftShader (CPU-emulated GPU in
// headless Chromium), iPhone 16e viewport 390x844 CSS px at DPR 3. NOT device numbers: use for relative comparisons only.
// Usage: node scripts/v7-ab.mjs <dist> <label> [port] -> artifacts/v7/ab-<label>.json   env: EXPS, QS (default 2), ROUNDS (default 3)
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
const out = { label: LABEL, note: 'Chromium + SwiftShader, DPR 3, 390x844, sim playing from tick 300. Per round: 2 warm-up frames then 4 profiled frames (GPU-synced phases) for each path, alternating. Medians over rounds. Not device numbers.', rows: [] };
const R = Number(process.env.ROUNDS || 3);
const med = (a) => { const b = [...a].sort((x, y) => x - y); return b[(b.length - 1) >> 1]; };
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  for (const q of (process.env.QS || '2').split(',').map(Number)) {
    await page.evaluate(([exp, q]) => {
      const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick();
      m.playing = true; m.syncControls(); m.setQuality(q); const r = m.renderer; r.snap?.(); r.view.camera.reset(true);
    }, [exp, q]);
    await frames(3);
    const acc = { v6: [], v7: [] }, ph = { v6: [], v7: [] };
    for (let k = 0; k < R; k++) for (const path of k % 2 ? ['v7', 'v6'] : ['v6', 'v7']) {
      await page.evaluate((on) => { window.__morph.renderer.v7 = on; }, path === 'v7');
      await frames(2);
      await page.evaluate(() => { const r = window.__morph.renderer; r.profile = true; r.phases = {}; });
      await frames(4);
      const p = await page.evaluate(() => { const r = window.__morph.renderer; r.profile = false; return { ...r.phases }; });
      let tot = 0; for (const x in p) tot += p[x];
      acc[path].push(tot); ph[path].push(p);
    }
    const sum = (path) => { const keys = new Set(ph[path].flatMap((o) => Object.keys(o))); const o = {}; for (const x of keys) o[x] = Math.round(med(ph[path].map((p) => p[x] || 0)) * 10) / 10; return o; };
    const row = { exp, q, v6: Math.round(med(acc.v6)), v7: Math.round(med(acc.v7)), change: Math.round((med(acc.v7) / med(acc.v6) - 1) * 1000) / 10, v6phases: sum('v6'), v7phases: sum('v7') };
    out.rows.push(row);
    console.log(JSON.stringify(row));
    await page.evaluate(() => { window.__morph.renderer.v7 = true; });
  }
}
mkdirSync('artifacts/v7', { recursive: true });
writeFileSync(`artifacts/v7/ab-${LABEL}.json`, JSON.stringify(out, null, 1));
await browser.close(); srv.close();
