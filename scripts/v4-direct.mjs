// Fallback check: a WebGL 2 device without float colour buffers (no EXT_color_buffer_float/half_float).
// The engine must draw straight to the screen (no HDR, no bloom) with an 8-bit field, without GL errors.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await ctx.addInitScript(() => {
  const orig = WebGL2RenderingContext.prototype.getExtension;
  WebGL2RenderingContext.prototype.getExtension = function (n) { return /color_buffer_(half_)?float/i.test(n) ? null : orig.call(this, n); };
  const draw = WebGL2RenderingContext.prototype.drawElements;
  window.__glErr = 0;
  WebGL2RenderingContext.prototype.drawElements = function (...a) { draw.apply(this, a); const e = this.getError(); if (e) window.__glErr = e; };
});
const page = await ctx.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await page.goto(BASE + '?quality=1');
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 60, null, { timeout: 120000 });
await page.evaluate(() => { const a = window.__morph; a.loadExperiment('healing-bridge', 1); for (let i = 0; i < 300; i++) a.engine.tick(); });
await page.waitForTimeout(4000);
const d = await page.evaluate(() => ({ render: window.__morph.debug().render, glErr: window.__glErr, tick: window.__morph.debug().tick }));
await page.screenshot({ path: 'artifacts/v4/direct-fallback.png' });
console.log(JSON.stringify({ hdr: d.render.hdr, renderer: d.render.renderer, glErr: d.glErr, tick: d.tick, errors: errs }));
await browser.close(); server.stop();
