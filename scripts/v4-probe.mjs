// Probe: ticks/s after loading an experiment, zoom-reset settle time, landscape rect (engine renderer).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
const dbg = () => page.evaluate(() => window.__morph.debug());
await page.goto(BASE + (process.argv[2] || ''));
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 30, null, { timeout: 60000 });
const out = {};
for (const id of ['crystal-garden', 'replicator-soup']) {
  await page.evaluate((x) => window.__morph.loadExperiment(x, 1), id);
  const samples = [];
  for (let k = 0; k < 6; k++) { const a = await dbg(); await page.waitForTimeout(500); const b = await dbg(); samples.push({ ticks: b.tick - a.tick, fps: Math.round(b.fps), q: b.quality ?? b.render.level }); }
  out[id] = samples;
}
const d = await dbg();
out.render = d.render; out.drawMs = d.drawMs; out.stepMs = d.stepMs;
// zoom then reset: how long to settle?
await page.evaluate(() => { const v = window.__morph.renderer.view; v.camera.zoomAt ? v.camera.zoomAt(195, 400, 3) : null; });
await page.waitForTimeout(800);
out.zoomed = (await dbg()).zoom;
await page.evaluate(() => document.querySelector('#zoom-reset').click());
const t0 = Date.now(); let z;
for (;;) { z = (await dbg()).zoom; if (Math.abs(z - 1) < 0.01 || Date.now() - t0 > 10000) break; await page.waitForTimeout(100); }
out.resetMs = Date.now() - t0; out.resetZoom = z;
await page.setViewportSize({ width: 844, height: 390 });
for (const w of [400, 1500, 4000]) { await page.waitForTimeout(w); const r = (await dbg()).rect; out['landscape' + w] = r; }
out.errors = errs;
console.log(JSON.stringify(out, null, 1));
await browser.close(); server.stop();
