// Draw-time per quality level on SwiftShader (software GPU; NOT a device measurement).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 30, null, { timeout: 60000 });
await page.evaluate(() => window.__morph.loadExperiment('healing-bridge', 1));
const out = {};
for (const r of (process.argv[2] || 'engine,living').split(',')) {
  await page.evaluate((x) => window.__morph.switchRenderer(x, false), r);
  for (const q of [0, 1, 2, 3]) {
    await page.evaluate((x) => window.__morph.setQuality(x), q);
    await page.waitForTimeout(2500);
    const ms = await page.evaluate(() => new Promise((res) => { const t = []; let last = 0; const f = (n) => { if (last) t.push(n - last); last = n; t.length < 8 ? requestAnimationFrame(f) : res(t); }; requestAnimationFrame(f); }));
    const d = await page.evaluate(() => window.__morph.debug());
    ms.sort((a, b) => a - b);
    out[`${r}-${q}`] = { buffer: d.render.buffer, medianFrameMs: Math.round(ms[4]), drawMs: Math.round(d.drawMs) };
  }
}
console.log(JSON.stringify(out));
await browser.close(); server.stop();
