// Probe: when does B2a hold cache rows in the live parity check sequence (healing-bridge)? Usage: node scripts/v7b2a-probe.mjs <dist>
// injected), then on one frozen frame compares
//  1. the incrementally updated surface cache with a full recompute of the same inputs (must be bit-identical), and
//  2. the presented image of the v7 path with the v6 path on the same state (reports pixel differences).
// Usage: node scripts/v7-verify.mjs <dist> [port] -> artifacts/v7/verify.json
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = Number(process.argv[3] || 4331);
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
const frames = (n) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k < n ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); }), n);
await page.evaluate(() => {
  const m = window.__morph, r = m.renderer; window.__log = [];
  const d = r.draw.bind(r);
  r.draw = (w, now, dt) => { d(w, now, dt); const td = r.b2aCarry; let c = 0; for (const v of td) c += v; window.__log.push(`${r.why7.b2a ? 'B2A' : '-'} full${r.why7.full} tiles${r.why7.tiles} carry${c} touch${r.why7.touch}`); };
  m.loadExperiment('healing-bridge', 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick();
  m.playing = true; m.syncControls(); m.setQuality(2); r.v7 = true; r.snap?.(); r.view.camera.reset(true);
});
await frames(8); await page.evaluate(() => window.__log.push('--- touch on'));
await page.evaluate(() => window.__morph.renderer.setTouch(50, 80, true)); await frames(6);
await page.evaluate(() => window.__morph.renderer.setTouch(70, 95, true)); await frames(6);
await page.evaluate(() => { window.__morph.renderer.setTouch(70, 95, false); window.__log.push('--- touch off'); }); await frames(8);
console.log((await page.evaluate(() => window.__log)).join('\n'));
await browser.close(); srv.close();
