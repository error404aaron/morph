// Reload robustness probe (Chromium, SwiftShader): load, reload N times, report time to app ready and crashes.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const ev = [];
page.on('crash', () => ev.push('crash'));
page.on('pageerror', (e) => ev.push('pageerror ' + e));
page.on('console', (m) => (m.type() === 'error' || m.type() === 'warning') && ev.push(m.type() + ' ' + m.text()));
await page.goto(BASE);
const out = [];
for (let i = 0; i < 5; i++) {
  const t0 = Date.now();
  try { await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0, null, { timeout: 60000 }); out.push({ i, readyMs: Date.now() - t0 }); }
  catch (e) { out.push({ i, fail: String(e).slice(0, 120) }); await page.screenshot({ path: `/tmp/reload-${i}.png` }); }
  await page.waitForTimeout(1500);
  await page.reload();
}
console.log(JSON.stringify({ out, ev: ev.slice(0, 20) }, null, 1));
await browser.close(); server.stop();
