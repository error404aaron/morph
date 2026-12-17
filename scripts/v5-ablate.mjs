// Feature ablation on SwiftShader (software GPU; NOT device). Median frame interval with parts of the frame switched off.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { writeFileSync } from 'node:fs';
import { startServer, BASE } from '../e2e/lib.mjs';
const OUTF = process.argv[2] || 'artifacts/v5/ablate.json';
const Q = Number(process.env.Q ?? 0);
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
await page.evaluate((q) => { const m = window.__morph; m.switchRenderer('engine', false); m.loadExperiment('crystal-garden', 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick(); m.renderer.snap(); m.syncControls(); m.setQuality(q); }, Q);
const frames = (n) => page.evaluate((n) => new Promise((res) => { const t = []; let last = 0; const f = (x) => { if (last) t.push(x - last); last = x; t.length < n ? requestAnimationFrame(f) : res(t.sort((a, b) => a - b)); }; requestAnimationFrame(f); }), n);
const orig = await page.evaluate(() => ({ ...window.__morph.renderer.level }));
const out = { quality: Q, note: 'SwiftShader, not device', variants: {} };
for (const [name, skip, patch] of [['full', [], {}], ['noSurface', ['surface'], {}], ['noBloom', ['bloom'], {}], ['noShadow', [], { shadowSteps: 0 }], ['density1', [], { density: 1 }], ['detail0', [], { detail: 0 }], ['full2', [], {}]]) {
  await page.evaluate(([o, p, s]) => { const r = window.__morph.renderer; Object.assign(r.level, o, p); r.skip = new Set(s); r.levelApplied = -1; }, [orig, patch, skip]);
  await frames(3);
  const ms = await frames(7);
  out.variants[name] = Math.round(ms[3]);
  console.log(name, out.variants[name]);
}
writeFileSync(OUTF, JSON.stringify(out, null, 2));
await browser.close(); server.stop();
