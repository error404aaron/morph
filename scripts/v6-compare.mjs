// v5 vs v6 at the same experiment, seed and tick, each drawn by its own build at its default look.
// Usage: node scripts/v6-compare.mjs <dist> <label> [exps] [port]   env TICKS (600), Q (quality index, 2 = High)
// Writes artifacts/v6/compare/<label>-<exp>.png (full) and -close.png (converted to jpg for the record) (zoom 3 on the busiest region) + <label>.json.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const LABEL = process.argv[3];
const EXPS = (process.argv[4] || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',');
const PORT = Number(process.argv[5] || 4301), TICKS = Number(process.env.TICKS || 600), Q = Number(process.env.Q ?? 2);
const OUT = resolve('artifacts/v6/compare'); mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(DIR)) return res.writeHead(403).end();
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${PORT}/`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 2, null, { timeout: 90000 });
const rows = [];
for (const id of EXPS) {
  const st = await page.evaluate(async ([id, n, q]) => {
    const raf = () => new Promise((r) => requestAnimationFrame(r));
    const a = window.__morph; a.switchRenderer('engine', false); a.setQuality(q); a.loadExperiment(id, 1); a.playing = false; a.syncControls();
    a.renderer.view.camera.reset(true);
    for (let i = 0; i < n - 12; i++) a.engine.tick();
    for (let i = 0; i < 12; i++) { await raf(); a.engine.tick(); }
    for (let i = 0; i < 4; i++) await raf();
    document.querySelector('#toast')?.classList.remove('show');
    return a.debug();
  }, [id, TICKS, Q]);
  await page.screenshot({ path: join(OUT, `${LABEL}-${id}.png`), timeout: 240000 });
  await page.evaluate(async () => {
    const w = window.__morph.engine.world; const W = w.w, H = w.h, S = 25; let best = [64, 88], bv = -1;
    for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
      for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) if (w.type[(y + j) * W + x + i] > 1) v++;
      if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
    const v = window.__morph.renderer.view; const cam = v.camera; cam.zoomAt(3, best[0], best[1], true);
    const r = v.rect; cam.pan((v.cssW / 2 - (r.x + best[0] * r.scale)) / r.scale, (v.cssH * 0.45 - (r.y + best[1] * r.scale)) / r.scale, true);
    for (let i = 0; i < 4; i++) await new Promise((res) => requestAnimationFrame(res));
  });
  await page.screenshot({ path: join(OUT, `${LABEL}-${id}-close.png`), clip: { x: 0, y: 844 * 0.45 - 195, width: 390, height: 390 }, timeout: 240000 });
  rows.push({ id, tick: st.tick, hash: st.hash, render: st.render });
  console.log(LABEL, id, st.tick, st.hash, st.render.engine, st.render.style, st.render.quality, st.render.triangles);
}
writeFileSync(join(OUT, `${LABEL}.json`), JSON.stringify(rows, null, 2));
await browser.close(); srv.close();
