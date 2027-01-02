// The faults as a person would meet them, in the built app (Chromium, software drawing). node ui.mjs <dist> <out dir>
import { chromium } from '@playwright/test'; import sc from '@sparticuz/chromium'; import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs'; import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]), only = process.argv[4]; mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { const p = new URL(q.url, 'http://x').pathname; let f = join(DIR, decodeURIComponent(p.replace('/morph/v13/', ''))); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!p.startsWith('/morph/v13/') || !f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, 'localhost', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args }), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); page.setDefaultTimeout(60000); const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await page.goto(`http://localhost:${srv.address().port}/morph/v13/`); await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
const go = (id, n) => page.evaluate(([id, n]) => { const m = window.__morph; m.setQuality(0); if (id) m.loadExperiment(id, 1); m.playing = false; for (let i = 0; i < n; i++) m.engine.tick(); m.dirty = true; }, [id, n]);
const shot = async (n) => { await page.evaluate(() => { window.__morph.dirty = true; }); await page.waitForTimeout(1500); await page.screenshot({ path: join(OUT, n + '.png') }); };
const replay = async (n) => { await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); }); await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 150000 }); const r = await page.evaluate(() => window.__morphLastReplay); await page.screenshot({ path: join(OUT, n + '.png') }); return r; };
const part = async (v) => { await page.locator('#sky-btn').tap(); await page.waitForTimeout(500); const s = page.locator(`#sky-sheet [data-part="${v}"]`); await s.scrollIntoViewIfNeeded(); await s.tap(); await page.waitForTimeout(900); const on = await s.getAttribute('aria-checked'); return on; };
const close = () => page.evaluate(() => window.__morph.closeSheets());
if (!only || only === 'replay') {
  await go('snowfield', 150); console.log('Snowfield, nothing touched, Replay & verify:', JSON.stringify(await replay('snowfield-replay')));
  await go('hillside', 300); console.log('wind switch now', await part(1)); await page.screenshot({ path: join(OUT, 'parts.png') }); await close(); await go(null, 120);
  console.log('Hillside, Wind off, before any save:', JSON.stringify(await replay('hillside-before')));
  await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.dirty = true; await m.autosave(); }); await page.reload(); await page.waitForFunction(() => window.__morph?.engine?.experimentId === 'hillside'); await go(null, 60);
  console.log('Hillside, Wind off, app closed and opened again:', JSON.stringify(await replay('hillside-after')));
}
if (!only || only === 'look') {
  await go('snowfield', 700); await shot('snow-normal'); await page.evaluate(() => { window.__morph.renderer.heatView = true; }); await shot('snow-heatview'); await page.evaluate(() => { window.__morph.renderer.heatView = false; });
  await go('valley', 2600); await shot('valley-night'); await page.evaluate(() => { window.__morph.renderer.heatView = true; }); await shot('valley-night-heatview'); await page.evaluate(() => { window.__morph.renderer.heatView = false; });
  const w = await page.$$eval('#sky-sheet [data-part]', (a) => a.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })); console.log('switch sizes', JSON.stringify(w[0]));
  await page.locator('#sky-btn').tap(); await page.waitForTimeout(600); const box = await page.$$eval('#sky-sheet button', (a) => a.map((e) => { const r = e.getBoundingClientRect(); return [e.textContent || e.getAttribute('aria-label'), Math.round(r.width), Math.round(r.height)]; }).filter((v) => v[2] < 44 || v[1] < 44)); console.log('buttons under 44 px:', JSON.stringify(box));
  const sb = await page.locator('#sky-btn').boundingBox(); console.log('weather line', JSON.stringify(sb));
}
console.log('page errors', JSON.stringify(errs)); process.exit(0);
