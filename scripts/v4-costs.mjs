// Which engine feature costs what on SwiftShader (software GPU; NOT a device measurement). Low level, healing-bridge.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 30, null, { timeout: 60000 });
await page.evaluate(() => { window.__morph.loadExperiment('healing-bridge', 1); window.__morph.setQuality(0); });
const frame = () => page.evaluate(() => new Promise((res) => { const t = []; let last = 0; const f = (n) => { if (last) t.push(n - last); last = n; t.length < 7 ? requestAnimationFrame(f) : res(t.sort((a, b) => a - b)[3]); }; requestAnimationFrame(f); }));
const out = {};
const variants = [
  ['base', {}], ['noShadow', { shadowSteps: 0 }], ['density1', { density: 1 }], ['ratio0.5', { pixelRatio: 0.5 }], ['base2', {}],
];
const orig = await page.evaluate(() => ({ ...window.__morph.renderer.level }));
for (const [name, patch] of variants) {
  await page.evaluate(([o, p]) => { const r = window.__morph.renderer; Object.assign(r.level, o, p); r.levelApplied = -1; }, [orig, patch]);
  await page.waitForTimeout(1500);
  out[name] = Math.round(await frame());
}
console.log(JSON.stringify(out));
await browser.close(); server.stop();
