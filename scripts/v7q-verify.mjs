// v7 final regression: the RC's exactness check (v7 path vs v6 path on one frozen frame, same page) run on the newest
// v7 build, with early busy resolution disarmed first. Based on scripts/v7-verify.mjs.
// v7 exactness check (SwiftShader). Per scene: runs the app with the v7 path for a while (sim playing, touches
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
const out = { note: 'SwiftShader. cache: incremental vs full recompute on a frozen frame (max abs difference over both targets). image: v7 path vs v6 path, 8-bit presented frame, particles off (they are random).', rows: [] };
const QS = (process.env.QS || '2').split(',').map(Number);
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  for (const q of QS) {
    await page.evaluate(([exp, q]) => {
      const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick();
      m.playing = true; m.syncControls(); m.setQuality(q); const r = m.renderer; r.v7 = true; r.snap?.(); r.view.camera.reset(true);
    }, [exp, q]);
    await frames(8);
    // a press and drag, so the touch dent and its ripples go through the incremental path
    await page.evaluate(() => { const r = window.__morph.renderer; r.setTouch(50, 80, true); });
    await frames(6);
    await page.evaluate(() => { const r = window.__morph.renderer; r.setTouch(70, 95, true); });
    await frames(6);
    await page.evaluate(() => { const r = window.__morph.renderer; r.setTouch(70, 95, false); });
    await frames(8);
    const d = await page.evaluate((off) => {
      const m = window.__morph, r = m.renderer, w = m.engine.world, now = performance.now();
      r.skip.add('particles');
      if ('ebrArmed' in r) { r.ebrArmed = false; r.ebrMisses.length = 0; r.ebrOn = false; } // the slow emulator arms EBR while playing
      for (const o of off) r.off7.add(o);
      const st0 = r.stats();
      r.draw(w, now, 0);
      // freeze the visual state and the matter physics, so every draw below sees identical inputs
      const vsU = r.vs.update, phU = r.dyn6?.update;
      r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
      const inc = r.readCache();
      r.invalidate7();
      r.draw(w, now, 0);
      const full = r.readCache();
      let cmax = 0, cdiff = 0;
      if (inc && full) for (let t = 0; t < 2; t++) for (let i = 0; i < inc[t].length; i++) { const e = Math.abs(inc[t][i] - full[t][i]); if (e > 0 || Number.isNaN(e)) { cdiff++; cmax = Math.max(cmax, e); } }
      if (off.includes('ctl')) { r.v7 = false; r.draw(w, now, 0); }
      r.draw(w, now, 0);
      const a7 = r.readFrame();
      r.v7 = false; r.draw(w, now, 0);
      const a6 = r.readFrame();
      r.v7 = true; r.draw(w, now, 0);
      r.skip.delete('particles');
      r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU;
      let imax = 0, idiff = 0, i3 = 0;
      for (let i = 0; i < a7.length; i++) { const e = Math.abs(a7[i] - a6[i]); if (e) { idiff++; imax = Math.max(imax, e); if (e > 2) i3++; } }
      return { cacheTexelsDiffer: cdiff, cacheMaxDiff: cmax, cacheShare: st0.cacheShare, imageChannelsDiffer: idiff, imageOver2: i3, imageMaxDiff: imax, channels: a7.length, quality: st0.quality };
    }, (process.env.OFF || '').split(',').filter(Boolean));
    const row = { exp, ...d };
    out.rows.push(row);
    console.log(JSON.stringify(row));
  }
}
mkdirSync('artifacts/v7-qual', { recursive: true });
writeFileSync(`artifacts/v7-qual/verify${process.env.TAG || ''}.json`, JSON.stringify(out, null, 2));
await browser.close(); srv.close();
