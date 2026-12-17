// Engine phase profile on SwiftShader (software GPU in headless Chromium; NOT a device measurement).
// iPhone 16e viewport (390x844 CSS px at DPR 3). For each scene, zoom and quality level: median rAF frame
// interval with profiling off, then per-phase times with gl.finish() between phases.
// Usage: node scripts/v5-profile.mjs [out.json] [renderer] ; env Q=0,1,2 SCENES=a,b ZOOMS=1,3
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { writeFileSync } from 'node:fs';
import { startServer, BASE } from '../e2e/lib.mjs';
const OUTF = process.argv[2] || 'artifacts/v5/profile.json';
const R = process.argv[3] || 'engine';
const QS = (process.env.Q || '0,1,2').split(',').map(Number);
const SCENES = (process.env.SCENES || 'healing-bridge,replicator-soup,crystal-garden').split(',');
const ZOOMS = (process.env.ZOOMS || '1,3').split(',').map(Number);
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
await page.evaluate((r) => window.__morph.switchRenderer(r, false), R);
const frames = (n) => page.evaluate((n) => new Promise((res) => { const t = []; let last = 0; const f = (x) => { if (last) t.push(x - last); last = x; t.length < n ? requestAnimationFrame(f) : res(t.sort((a, b) => a - b)); }; requestAnimationFrame(f); }), n);
const out = { renderer: R, note: 'SwiftShader software GPU, 4 CPU cores, headless Chromium. Not device performance.', runs: [] };
for (const id of SCENES) {
  await page.evaluate((id) => { window.__morph.loadExperiment(id, 1); }, id);
  // advance the scene so there is structure on screen
  await page.evaluate(async () => { const m = window.__morph; m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick(); m.renderer.snap?.(); m.playing = true; m.syncControls(); });
  for (const z of ZOOMS) {
    await page.evaluate(async (z) => {
      const v = window.__morph.renderer.view; v.camera.reset(true);
      if (z > 1) v.camera.zoomAt(z, v.gw / 2, v.gh * 0.55, true);
    }, z);
    for (const q of QS) {
      await page.evaluate((q) => window.__morph.setQuality(q), q);
      await frames(4);
      const ms = await frames(9);
      await page.evaluate(() => { const r = window.__morph.renderer; r.profile = true; r.phases = {}; });
      await frames(10);
      const d = await page.evaluate(() => { const r = window.__morph.renderer; r.profile = false; const p = { ...r.phases }; for (const k in p) p[k] = Math.round(p[k] * 10) / 10; return { phases: p, stats: r.stats(), step: window.__morph.stepMs }; });
      const row = { scene: id, zoom: z, quality: q, level: d.stats.quality, buffer: d.stats.buffer, medianFrameMs: Math.round(ms[4]), phasesMs: d.phases, cpuMs: d.stats.cpuMs, uploadMs: d.stats.uploadMs, draws: d.stats.draws, triangles: d.stats.triangles };
      out.runs.push(row);
      console.log(JSON.stringify(row));
    }
  }
}
writeFileSync(OUTF, JSON.stringify(out, null, 2));
await browser.close(); server.stop();
