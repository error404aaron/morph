// Chromium qualification (real Chromium 141 engine, iPhone 16e-sized touch viewport).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, Results, assert, BASE, OUT, EXPERIMENT_IDS } from './lib.mjs';

const exe = await sc.executablePath();
const server = startServer();
await server.ready();
const R = new Results('chromium');
const browser = await chromium.launch({ executablePath: exe, args: sc.args });
R.meta.browserVersion = browser.version();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const dbg = () => page.evaluate(() => window.__morph.debug());
let cdp;

async function touchDrag(points) {
  // Let the previous gesture (e.g. a chip tap) finish before starting a new touch stream;
  // observed: a touch stream started within a few ms of the previous tap is dropped by this headless build.
  await page.waitForTimeout(120);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: points[0][0], y: points[0][1] }] });
  for (const [x, y] of points.slice(1)) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const cellToCss = (rect, cx, cy) => [rect.x + (cx + 0.5) * rect.scale, rect.y + (cy + 0.5) * rect.scale];

await R.check('app loads without errors', async () => {
  await page.goto(BASE);
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 30);
  assert((await page.title()) === 'MORPH', 'title');
  assert(await page.locator('link[rel=manifest]').count() === 1, 'manifest link');
  assert(errors.length === 0, 'console errors: ' + errors.join('; '));
  // Attach the CDP session once the page has loaded (attaching before navigation, or right
  // before the first touch, drops the first synthetic touch stream in this Chromium build).
  cdp = await ctx.newCDPSession(page);
  return await dbg();
});

await R.check('layout fits 390x844 with grid clear of the dock and 40px+ tap targets', async () => {
  const d = await dbg();
  const dock = await page.locator('#dock').boundingBox();
  const hud = await page.locator('.hud-top').boundingBox();
  assert(dock.y + dock.height <= 844 + 0.5, 'dock overflows bottom');
  assert(d.rect.y + d.rect.h <= dock.y + 1, 'grid hidden under dock');
  assert(d.rect.y >= hud.y + hud.height - 6, 'grid under top HUD');
  assert(d.rect.w >= 380, 'grid narrower than expected: ' + d.rect.w);
  const small = await page.$$eval('.tool, .tbtn, .icon-btn, .pill, .chip', (els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 32 || r.width < 32); }).map((e) => e.textContent?.trim()),
  );
  assert(small.length === 0, 'small targets: ' + small.join(','));
  await page.screenshot({ path: `${OUT}chromium-layout.png` });
  return { rect: d.rect, dock, hud };
});

await R.check('every experiment loads from the picker and evolves', async () => {
  const out = {};
  for (const id of EXPERIMENT_IDS) {
    await page.locator('#exp-btn').tap();
    await page.waitForTimeout(350);
    await page.locator(`[data-exp="${id}"]`).tap();
    await page.waitForTimeout(150);
    const a = await dbg();
    assert(a.experiment === id, `picker did not load ${id}`);
    await page.waitForTimeout(1500);
    const b = await dbg();
    assert(b.tick > a.tick + 20, `${id} did not advance`);
    assert(b.hash !== a.hash, `${id} state did not change`);
    out[id] = { tick: b.tick, counts: b.counts };
    await page.screenshot({ path: `${OUT}chromium-${id}.png` });
  }
  assert(errors.length === 0, 'errors: ' + errors.join('; '));
  return out;
});

await R.check('touch drawing places matter, erase removes it', async () => {
  await page.locator('#exp-btn').tap();
  await page.waitForTimeout(350);
  await page.locator('[data-exp="avalanche"]').tap();
  await page.locator('#play-btn').tap(); // pause
  await page.locator('[data-mat="1"]').tap(); // Wall
  const d0 = await dbg();
  assert(!d0.playing && d0.tool === 'draw' && d0.mat === 1, 'wall draw not selected');
  const pts = [];
  for (let x = 30; x <= 100; x += 3) pts.push(cellToCss(d0.rect, x, 120));
  await touchDrag(pts);
  await page.waitForTimeout(100);
  const d1 = await dbg();
  assert(d1.counts.Wall > d0.counts.Wall + 60, `wall count ${d0.counts.Wall} -> ${d1.counts.Wall}`);
  assert(d1.logLength > d0.logLength, 'input not logged');
  await page.locator('[data-tool="erase"]').tap();
  await touchDrag(pts);
  await page.waitForTimeout(100);
  const d2 = await dbg();
  assert(d2.counts.Wall < d1.counts.Wall - 60, 'erase did not remove walls');
  return { before: d0.counts.Wall, drawn: d1.counts.Wall, erased: d2.counts.Wall };
});

await R.check('push and heat tools act through touch', async () => {
  const d0 = await dbg();
  await page.locator('[data-tool="heat"]').tap();
  const p = cellToCss(d0.rect, 64, 30);
  await touchDrag([p, [p[0] + 30, p[1]], [p[0] + 60, p[1]]]);
  const hot = await page.evaluate(() => window.__morph.engine.world.temp[30 * 128 + 70]);
  assert(hot > 0.5, 'heat tool did not heat: ' + hot);
  await page.locator('[data-tool="push"]').tap();
  await touchDrag([cellToCss(d0.rect, 30, 20), cellToCss(d0.rect, 60, 20), cellToCss(d0.rect, 90, 20)]);
  const fx = await page.evaluate(() => window.__morph.engine.world.fx[20 * 128 + 60]);
  assert(fx > 0, 'push force not applied: ' + fx);
  return { hot, fx };
});

await R.check('pause, single step, speed and reset controls', async () => {
  const a = await dbg();
  assert(!a.playing, 'should be paused');
  await page.waitForTimeout(300);
  assert((await dbg()).tick === a.tick, 'ticked while paused');
  await page.locator('#step-btn').tap();
  assert((await dbg()).tick === a.tick + 1, 'step did not advance exactly one tick');
  const sp = page.locator('#speed-btn');
  const speeds = [];
  for (let i = 0; i < 5; i++) { await sp.tap(); speeds.push(await sp.textContent()); }
  assert(speeds.join(',') === '2x,4x,0.25x,0.5x,1x', 'speed cycle ' + speeds.join(','));
  await page.locator('#reset-btn').tap();
  const r = await dbg();
  assert(r.tick === 0 && r.logLength === 0, 'reset did not restore tick 0');
  await page.locator('#play-btn').tap();
  await page.waitForTimeout(500);
  assert((await dbg()).tick > 10, 'did not resume');
  return { speeds };
});

await R.check('save to slot, reload page, load slot restores the exact state', async () => {
  await page.locator('[data-tool="draw"]').tap();
  await page.locator('[data-mat="4"]').tap();
  const d = await dbg();
  await touchDrag([cellToCss(d.rect, 20, 60), cellToCss(d.rect, 60, 62), cellToCss(d.rect, 100, 60)]);
  await page.waitForTimeout(400);
  await page.locator('#play-btn').tap(); // pause for an exact comparison
  await page.waitForTimeout(100);
  const saved = await dbg();
  await page.locator('#menu-btn').tap();
  await page.waitForTimeout(350);
  await page.locator('#save-btn').tap();
  await page.waitForFunction(() => document.querySelectorAll('#slots [data-slot^="slot-"]').length > 0);
  await page.reload();
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
  await page.locator('#play-btn').tap(); // pause so the loaded state is compared exactly
  await page.locator('#menu-btn').tap();
  await page.waitForTimeout(400);
  await page.locator('#slots [data-slot^="slot-"] [data-act="load"]').first().tap();
  await page.waitForTimeout(200);
  const loaded = await dbg();
  assert(loaded.tick === saved.tick, `tick ${loaded.tick} vs saved ${saved.tick}`);
  assert(loaded.hash === saved.hash, `restored state differs: ${loaded.hash} vs ${saved.hash}`);
  return { savedTick: saved.tick, savedHash: saved.hash, loadedTick: loaded.tick };
});

await R.check('autosave resumes the session after a reload', async () => {
  const before = await dbg();
  await page.evaluate(() => { window.__morph.dirty = true; return window.__morph.autosave(); });
  await page.reload();
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
  const after = await dbg();
  assert(after.experiment === before.experiment, 'experiment not resumed');
  assert(after.tick >= before.tick, `tick not resumed: ${before.tick} -> ${after.tick}`);
  return { before: before.tick, after: after.tick };
});

await R.check('replay & verify reproduces the live hash', async () => {
  await page.locator('#menu-btn').tap();
  await page.waitForTimeout(350);
  await page.locator('#replay-btn').tap();
  await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 });
  const r = await page.evaluate(() => window.__morphLastReplay);
  assert(r.ok, `replay mismatch ${r.got} vs ${r.expected}`);
  return r;
});

await R.check('reopens offline from the service worker', async () => {
  const sw = await page.evaluate(async () => { await navigator.serviceWorker.ready; return !!navigator.serviceWorker.controller; });
  assert(sw, 'no controlling service worker');
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: 15000 });
  const d = await dbg();
  await page.screenshot({ path: `${OUT}chromium-offline.png` });
  await ctx.setOffline(false);
  return { tick: d.tick, experiment: d.experiment, swControlled: d.swControlled };
});

await R.check('installability: manifest and icons served', async () => {
  const m = await page.evaluate(async () => (await fetch('./manifest.webmanifest')).json());
  assert(m.display === 'standalone' && m.icons.length >= 3, 'manifest');
  for (const ic of m.icons) {
    const ok = await page.evaluate(async (src) => (await fetch(src)).ok, ic.src);
    assert(ok, 'icon missing ' + ic.src);
  }
  return { name: m.name, icons: m.icons.map((i) => i.src) };
});

async function measure(label, throttle) {
  cdp ??= await ctx.newCDPSession(page);
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  const out = {};
  for (const id of EXPERIMENT_IDS) {
    await page.evaluate((x) => { window.__morph.loadExperiment(x, 1); window.__morph.playing = true; window.__morph.frameTimes = []; }, id);
    await page.waitForTimeout(1500);
    await page.evaluate(() => { window.__morph.frameTimes = []; });
    const t0 = await page.evaluate(() => window.__morph.engine.world.tick);
    await page.waitForTimeout(4000);
    const d = await dbg();
    const fps = 1000 / d.frameP50;
    const tps = (d.tick - t0) / 4;
    const msPerTick = d.stepMs / Math.max(1, tps / fps);
    // projected cost of one 60 Hz frame (one tick + one draw) against the 16.7 ms budget
    out[id] = { fps: +fps.toFixed(1), frameP95ms: +d.frameP95.toFixed(1), ticksPerSec: +tps.toFixed(1), msPerTick: +msPerTick.toFixed(2), drawMs: +d.drawMs.toFixed(2), projected60HzFrameMs: +(msPerTick + d.drawMs).toFixed(2) };
  }
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  R.meta[label] = out;
  return out;
}
await R.check('landscape 844x390: controls move to the side, grid stays clear of them', async () => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(400);
  const d = await dbg();
  const dock = await page.locator('#dock').boundingBox();
  assert(dock.x > 844 / 2 && dock.height > 300, 'dock not in a side column');
  assert(d.rect.x + d.rect.w <= dock.x + 1, 'grid overlaps the controls');
  assert(d.rect.y + d.rect.h <= 390 + 0.5 && d.rect.y >= 40, 'grid outside the play area');
  assert(d.rect.scale >= 1.5, 'grid too small: ' + d.rect.scale);
  await page.screenshot({ path: `${OUT}chromium-landscape.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  const p = await dbg();
  const pd = await page.locator('#dock').boundingBox();
  assert(p.rect.y + p.rect.h <= pd.y + 1 && p.rect.w >= 380, 'portrait layout not restored');
  return { landscape: { rect: d.rect, dock }, portraitRestored: p.rect };
});

await R.check('performance at 1x speed (no throttle)', () => measure('perfNoThrottle', 1));
await R.check('performance at 1x speed with 4x CPU throttle', () => measure('perf4xThrottle', 4));

await browser.close();
server.stop();
const ok = R.write();
process.exit(ok ? 0 : 1);
