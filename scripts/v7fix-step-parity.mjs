// Fix A check (SwiftShader): after Auto resolution steps that keep the surface cache, the kept cache must equal a full recompute, at 90% and back at 100%. Usage: node scripts/v7fix-step-parity.mjs <dist> [port]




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
const out = { note: 'SwiftShader. cache: incremental vs full recompute on a frozen frame (max abs difference over both targets). image: v7 path vs v6 path, 8-bit presented frame, particles off (they are random).', rows: [] };
out.note = 'SwiftShader. Fix A: cache kept across resolution-only Auto steps vs full recompute on a frozen frame (max abs difference over both cache targets), after a step to 90% and after the step back to 100%.';
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  await page.evaluate((exp) => {
    const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = true; m.syncControls(); const r = m.renderer; r.v7 = true; r.snap?.(); r.view.camera.reset(true);
    const q = m.quality; q.setMode('auto', performance.now()); q.level = 2; q.fine = true; q.scaleIdx = 0; q.sample = () => false;
  }, exp);
  await frames(8);
  const row = { exp };
  for (const [label, si] of [['step to 90%', 1], ['step back to 100%', 0]]) {
    const before = await page.evaluate(() => window.__morph.renderer.stats().buffer.join('x'));
    await page.evaluate((si) => { window.__morph.quality.scaleIdx = si; }, si);
    await frames(1);
    const stepFull = await page.evaluate(() => !!window.__morph.renderer.why7.full);
    await frames(8);
    const d = await page.evaluate(() => {
      const m = window.__morph, r = m.renderer, w = m.engine.world, now = performance.now();
      r.skip.add('particles');
      const vsU = r.vs.update, phU = r.dyn6?.update;
      r.draw(w, now, 0);
      r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
      const inc = r.readCache();
      r.invalidate7(); r.draw(w, now, 0);
      const full = r.readCache();
      let cmax = 0, cdiff = 0;
      if (inc && full) for (let t = 0; t < 2; t++) for (let i = 0; i < inc[t].length; i++) { const e = Math.abs(inc[t][i] - full[t][i]); if (e > 0 || Number.isNaN(e)) { cdiff++; cmax = Math.max(cmax, e); } }
      r.skip.delete('particles'); r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU;
      return { cacheTexelsDiffer: cdiff, cacheMaxDiff: cmax, haveCache: !!inc, buffer: r.stats().buffer.join('x') };
    });
    row[label] = { ...d, bufferBefore: before, stepFrameFullRedraw: stepFull };
  }
  out.rows.push(row);
  console.log(JSON.stringify(row));
}
mkdirSync(process.env.OUTDIR || 'artifacts/v7-fix', { recursive: true });
writeFileSync((process.env.OUTDIR || 'artifacts/v7-fix') + '/step-parity.json', JSON.stringify(out, null, 2));
await browser.close(); srv.close();
