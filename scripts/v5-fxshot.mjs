// Cut through the busiest region and capture the material-specific particles (SwiftShader).
// Usage: node scripts/v5-fxshot.mjs outPrefix exp1,exp2 [zoom] [quality]   env TICKS (600), AFTER (frames after the cut, 3)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const [prefix, exps = 'crystal-garden', zoom = '3', q = '2'] = process.argv.slice(2);
const TICKS = Number(process.env.TICKS || 600), AFTER = Number(process.env.AFTER || 3);
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 2, null, { timeout: 90000 });
for (const id of exps.split(',')) {
  const r = await page.evaluate(async ([id, n, q, z, after]) => {
    const raf = () => new Promise((r) => requestAnimationFrame(r));
    const a = window.__morph; a.switchRenderer('engine', false); a.setQuality(Number(q)); a.loadExperiment(id, 1); a.playing = false; a.syncControls();
    for (let i = 0; i < n; i++) a.engine.tick();
    const w = a.engine.world; const W = w.w, H = w.h, S = 25; let best = [64, 88], bv = -1;
    for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
      for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * W + x + i]; if (t > 1) v++; }
      if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
    const [fx, fy] = best;
    const v = a.renderer.view; const cam = v.camera; cam.reset(true); await raf();
    cam.zoomAt(z, fx, fy, true);
    const rc = v.rect; cam.pan((v.cssW / 2 - (rc.x + fx * rc.scale)) / rc.scale, (v.cssH * 0.45 - (rc.y + fy * rc.scale)) / rc.scale, true);
    for (let i = 0; i < 3; i++) await raf();
    for (let x = fx - 10; x <= fx + 10; x++) a.engine.queue({ k: 'brush', tool: 'cut', x: Math.round(x), y: Math.round(fy + (x - fx) * 0.4), r: 1, dx: 1, dy: 0 });
    for (let i = 0; i < after; i++) { a.engine.tick(); await raf(); }
    await raf();
    document.querySelector('#toast')?.classList.remove('show');
    return a.debug();
  }, [id, TICKS, q, Number(zoom), AFTER]);
  await page.screenshot({ path: `${prefix}-${id}-cut.png`, clip: { x: 0, y: 844 * 0.45 - 195, width: 390, height: 390 }, timeout: 180000 });
  console.log(id, 'tick', r.tick, 'hash', r.hash, 'shards', r.render.shards, 'sparks', r.render.sparks);
}
await browser.close(); server.stop();
