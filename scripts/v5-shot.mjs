// Render app frames for visual review (SwiftShader). Usage: node scripts/v5-shot.mjs outPrefix exp1,exp2 [zoom] [quality] [jsSetup]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const [prefix, exps = 'healing-bridge', zoom = '3', q = '2', setup = ''] = process.argv.slice(2);
const TICKS = Number(process.env.TICKS || 600);
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('console', m.text().slice(0, 400)); });
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 2, null, { timeout: 90000 });
const raf = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));
for (const id of exps.split(',')) {
  const st = await page.evaluate(async ([id, n, q, setup]) => {
    const a = window.__morph; a.switchRenderer('engine', false); a.setQuality(Number(q)); a.loadExperiment(id, 1); a.playing = false; a.syncControls();
    if (setup) (0, eval)(setup);
    for (let i = 0; i < n - 12; i++) a.engine.tick();
    for (let i = 0; i < 12; i++) { await new Promise((r) => requestAnimationFrame(r)); a.engine.tick(); }
    for (let i = 0; i < 4; i++) await new Promise((r) => requestAnimationFrame(r));
    document.querySelector('#toast')?.classList.remove('show');
    return a.debug();
  }, [id, TICKS, q, setup]);
  const focal = await page.evaluate(() => { const w = window.__morph.engine.world; const W = 128, H = 176, S = 25; let best = [64, 88], bv = -1;
    for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
      for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * W + x + i]; if (t > 1) v++; }
      if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
    return best; });
  await page.screenshot({ path: `${prefix}-${id}.png`, timeout: 180000 });
  if (Number(zoom) > 1) {
    await page.evaluate(async ([x, y, z]) => {
      const v = window.__morph.renderer.view; const cam = v.camera;
      cam.zoomAt(z, x, y, true);
      const r = v.rect; const sx = r.x + x * r.scale, sy = r.y + y * r.scale;
      cam.pan((v.cssW / 2 - sx) / r.scale, (v.cssH * 0.45 - sy) / r.scale, true);
      for (let i = 0; i < 4; i++) await new Promise((res) => requestAnimationFrame(res));
    }, [focal[0], focal[1], Number(zoom)]);
    await page.screenshot({ path: `${prefix}-${id}-close.png`, clip: { x: 0, y: 844 * 0.45 - 195, width: 390, height: 390 }, timeout: 180000 });
    await page.evaluate(() => window.__morph.renderer.view.camera.reset(true));
  }
  console.log(id, 'tick', st.tick, 'hash', st.hash, JSON.stringify(st.render));
}
await browser.close(); server.stop();
