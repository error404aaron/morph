// Quick look at a build: one screenshot per experiment after N ticks, plus renderer stats and console errors.
// Usage: node scripts/v3-look.mjs <dist> <outDir> [ticks=400] [query=]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? 'dist');
const out = resolve(process.argv[3] ?? 'artifacts/v3/look');
const TICKS = Number(process.argv[4] ?? 400);
const Q = process.argv[5] ?? '';
mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4199, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:4199/?${Q}`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 20000 });
const stats = {};
for (const id of ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure']) {
  const d = await page.evaluate(`(async () => { const a = window.__morph; a.loadExperiment(${JSON.stringify(id)}, 1); a.playing = false; a.syncControls();
    for (let i = 0; i < ${TICKS} - 30; i++) a.engine.tick();
    for (let i = 0; i < 30; i++) { await new Promise((r) => requestAnimationFrame(r)); a.engine.tick(); }
    for (let i = 0; i < 4; i++) await new Promise((r) => requestAnimationFrame(r));
    document.querySelector('#toast')?.classList.remove('show'); return a.debug(); })()`);
  stats[id] = d.render;
  await page.screenshot({ path: join(out, `${id}.png`) });
  // close-up: 4x camera zoom on the busiest window
  await page.evaluate(`(async () => { const a = window.__morph; const w = a.engine.world; const W = 128, H = 176, S = 24; let best = [64, 88], bv = -1;
    for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
      for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * W + x + i]; if (t > 1) v++; }
      if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
    const cam = a.renderer.view.camera; cam.zoomAt(4, best[0], best[1], true);
    for (let i = 0; i < 10; i++) { await new Promise((r) => requestAnimationFrame(r)); a.engine.tick(); }
    for (let i = 0; i < 3; i++) await new Promise((r) => requestAnimationFrame(r)); })()`);
  await page.screenshot({ path: join(out, `${id}-zoom.png`), clip: { x: 0, y: 120, width: 390, height: 520 } });
  await page.evaluate(() => window.__morph.renderer.view.camera.reset(true));
}
writeFileSync(join(out, 'stats.json'), JSON.stringify({ stats, errors }, null, 2));
console.log(JSON.stringify(stats['fire-lattice']), '\nerrors:', errors.slice(0, 10));
await browser.close();
srv.close();
