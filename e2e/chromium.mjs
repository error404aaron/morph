// Chromium qualification (real Chromium 141 engine, iPhone 16e-sized touch viewport).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, Results, assert, BASE, OUT, EXPERIMENT_IDS } from './lib.mjs';

// SLOW=3 stretches every fixed wait and limit, for a slow machine (a software-drawn v10 frame takes about a second)
const SLOW = Number(process.env.SLOW || 1);
const exe = await sc.executablePath();
const server = startServer();
await server.ready();
const R = new Results('chromium');
const browser = await chromium.launch({ executablePath: exe, args: sc.args });
R.meta.browserVersion = browser.version();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
page.setDefaultTimeout(30000 * SLOW);
{ const w = page.waitForTimeout.bind(page); page.waitForTimeout = (ms) => w(ms * SLOW); }
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('crash', () => { errors.push('renderer process crashed'); console.log('NOTE renderer process crashed'); });
const dbg = () => page.evaluate(() => window.__morph.debug());
let cdp;

async function touchDrag(points) {
  // Let the previous gesture (e.g. a chip tap) finish before starting a new touch stream;
  // observed: a touch stream started within a few ms of the previous tap is dropped by this headless build.
  // With slow software-GPU frames, also let two frames pass so the tap's gesture is fully done.
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.waitForTimeout(120);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: points[0][0], y: points[0][1] }] });
  for (const [x, y] of points.slice(1)) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
// Wait for the sim to pass a tick. Under SwiftShader (software GPU) frames can be slow on this
// shared machine; these checks are about correctness, so they wait for ticks rather than time.
const waitTick = (t, timeout = 20000) => page.waitForFunction((x) => window.__morph.debug().tick > x, t, { timeout });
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
    // correctness, not speed (speed is measured in the performance checks): wait for 20 ticks
    await waitTick(a.tick + 20).catch(() => {});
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
  await page.evaluate(() => { window.__ev = []; for (const t of ['pointerdown', 'pointerup', 'pointercancel']) document.addEventListener(t, (e) => window.__ev.push(t + ':' + e.pointerId + ':' + (e.target.tagName + '#' + e.target.id + '.' + e.target.className)), true); });
  await touchDrag(pts);
  await page.waitForTimeout(100);
  const d1 = await dbg();
  const ev = await page.evaluate(() => ({ scroll: [document.documentElement.scrollTop, document.body.scrollTop, document.getElementById('app').scrollTop], stack: document.elementsFromPoint(195, 453).map((q) => q.tagName + '#' + q.id).join(','),  ev: window.__ev.slice(0, 6), t: window.__morph.touches.size, lock: window.__morph.gestureLock, p: window.__morph.pointers.size }));
  assert(d1.counts.Wall > d0.counts.Wall + 60, `wall count ${d0.counts.Wall} -> ${d1.counts.Wall} ${JSON.stringify(ev)}`);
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
  await waitTick(10, 5000).catch(() => {});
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
  await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 * SLOW });
  const r = await page.evaluate(() => window.__morphLastReplay);
  assert(r.ok, `replay mismatch ${r.got} vs ${r.expected}`);
  return r;
});

await R.check('reopens offline from the service worker', async () => {
  const sw = await page.evaluate(async () => { await navigator.serviceWorker.ready; return !!navigator.serviceWorker.controller; });
  assert(sw, 'no controlling service worker');
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: 15000 * SLOW });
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
    out[id] = { fps: +fps.toFixed(1), frameP95ms: +d.frameP95.toFixed(1), ticksPerSec: +tps.toFixed(1), msPerTick: +msPerTick.toFixed(2), drawMs: +d.drawMs.toFixed(2), projected60HzFrameMs: +(msPerTick + d.drawMs).toFixed(2), quality: d.render.quality ?? null, buffer: d.render.buffer ?? null };
  }
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  R.meta[label] = out;
  return out;
}

// ---------------- v2 graphics checks ----------------
await R.check('v7: MORPH Engine (3D, WebGL 2, v7 path) is active by default with no errors', async () => {
  const d = await dbg();
  assert(d.render.renderer === 'engine' && d.render.engine === 'v7', 'renderer is ' + d.render.renderer + ' ' + d.render.engine);
  assert(d.render.triangles > 0 && d.render.draws > 0, 'no geometry drawn');
  assert(d.render.hdr === true, 'HDR path not active');
  const info = await page.evaluate(() => {
    const c = document.getElementById('world');
    const g = c.getContext('webgl2');
    return { webgl2: !!g, w: c.width, h: c.height };
  });
  assert(info.webgl2, 'no webgl2 context on the canvas');
  assert(errors.length === 0, 'errors: ' + errors.join('; '));
  return { render: d.render, canvas: info };
});

await R.check('v7: rendering never changes the simulation (real frames vs headless replay)', async () => {
  const out = {};
  for (const id of ['fire-lattice', 'replicator-soup']) {
    await page.evaluate((x) => { const a = window.__morph; a.loadExperiment(x, 1); a.speedIdx = 4; a.playing = true; }, id);
    await page.waitForTimeout(500);
    await waitTick(300, 30000).catch(() => {}); // real rAF frames: GL renderer draws every frame
    const r = await page.evaluate(() => {
      const a = window.__morph;
      a.playing = false;
      a.speedIdx = 2;
      a.engine.flush();
      const w = window.__morphReplayLog(a.engine.base, a.engine.log, a.engine.world.tick);
      return { tick: a.engine.world.tick, live: a.engine.hash(), replay: window.__morphHash(w) };
    });
    assert(r.tick > 100, 'too few ticks: ' + r.tick);
    assert(r.live === r.replay, `${id}: live ${r.live} != replay ${r.replay}`);
    out[id] = r;
  }
  await page.evaluate(() => { window.__morph.playing = true; window.__morph.syncControls(); });
  return out;
});

await R.check('v2: pinch zooms and pans without drawing; drawing maps correctly while zoomed', async () => {
  await page.evaluate(() => { const a = window.__morph; a.loadExperiment('avalanche', 1); a.playing = false; a.syncControls(); });
  await page.waitForTimeout(200);
  const d0 = await dbg();
  const cx = d0.rect.x + d0.rect.w / 2, cy = d0.rect.y + d0.rect.h / 2;
  await page.waitForTimeout(120);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 30, y: cy, id: 1 }, { x: cx + 30, y: cy, id: 2 }] });
  for (let k = 1; k <= 10; k++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 30 - k * 9, y: cy - k * 2, id: 1 }, { x: cx + 30 + k * 9, y: cy - k * 2, id: 2 }] });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(150);
  const d1 = await dbg();
  assert(d1.zoom > 2, 'pinch did not zoom: ' + d1.zoom);
  assert(d1.logLength === d0.logLength, 'pinch drew matter');
  assert(await page.locator('#zoom-reset').isVisible(), 'reset-zoom button not shown');
  // draw a wall at a chosen cell while zoomed
  await page.locator('[data-mat="1"]').tap();
  const target = { x: 66, y: 86 };
  const p = cellToCss(d1.rect, target.x, target.y);
  await touchDrag([p, [p[0] + 1, p[1]]]);
  await page.waitForTimeout(120);
  await page.evaluate(() => window.__morph.engine.flush());
  const t = await page.evaluate((c) => window.__morph.engine.world.type[c.y * 128 + c.x], target);
  assert(t === 1, `cell under the finger is ${t}, expected wall`);
  await page.screenshot({ path: `${OUT}chromium-v3-zoomed.png` });
  await page.locator('#zoom-reset').tap();
  // the reset is an eased camera move; on slow software-GPU frames it takes a few frames to land
  await page.waitForFunction((r0) => { const d = window.__morph.debug(); return Math.abs(d.zoom - 1) < 0.01 && Math.abs(d.rect.x - r0.x) < 0.5 && Math.abs(d.rect.scale - r0.scale) < 1e-6; }, d0.rect, { timeout: 15000 * SLOW }).catch(() => {});
  const d2 = await dbg();
  assert(Math.abs(d2.zoom - 1) < 0.01, 'zoom not reset: ' + d2.zoom);
  assert(Math.abs(d2.rect.x - d0.rect.x) < 0.5 && Math.abs(d2.rect.scale - d0.rect.scale) < 1e-6, 'view not restored');
  await page.evaluate(() => { window.__morph.playing = true; window.__morph.syncControls(); });
  return { zoom: d1.zoom, drawnCell: target };
});

await R.check('v7: renderer and quality settings switch live; v3, v2 and Classic stay available', async () => {
  // independent of the previous check: make sure the sim is playing
  await page.evaluate(() => { window.__morph.playing = true; window.__morph.syncControls(); });
  const sizes = {};
  for (const q of [0, 1, 2, 3]) {
    // two frames, not a fixed time: a software-drawn frame can take longer than the wait
    await page.evaluate((x) => new Promise((ok) => { window.__morph.setQuality(x); requestAnimationFrame(() => requestAnimationFrame(ok)); }), q);
    sizes[q] = (await dbg()).render.buffer;
  }
  assert(sizes[0][0] < sizes[2][0] && sizes[2][0] <= sizes[3][0], 'quality levels did not change the buffer: ' + JSON.stringify(sizes));
  await page.evaluate(() => window.__morph.setQuality('auto'));
  await page.locator('#menu-btn').tap();
  await page.waitForTimeout(350);
  await page.locator('#rend [data-r="classic"]').tap();
  await page.waitForTimeout(300);
  const c = await dbg();
  assert(c.render.renderer === 'classic', 'did not switch to classic');
  const t0 = c.tick;
  await waitTick(t0 + 5, 5000).catch(() => {});
  assert((await dbg()).tick > t0, 'sim stalled after switch');
  await page.locator('#rend [data-r="enhanced"]').tap();
  await page.waitForTimeout(300);
  const g = await dbg();
  assert(g.render.renderer === 'gl', 'did not switch to the v2 renderer');
  await page.locator('#rend [data-r="living"]').tap();
  await page.waitForTimeout(300);
  const lv = await dbg();
  assert(lv.render.renderer === 'living', 'did not switch to the v3 renderer: ' + JSON.stringify(lv.render) + ' note: ' + (await page.textContent('#gfx-note')) + ' errors: ' + errors.join('; '));
  await page.locator('#rend [data-r="engine"]').tap();
  await page.waitForTimeout(400);
  const en = await dbg();
  assert(en.render.renderer === 'engine', 'did not switch back to the v7 engine: ' + JSON.stringify(en.render) + ' errors: ' + errors.join('; '));
  assert((await page.textContent('#gfx-note')).includes('MORPH Engine'), 'graphics note does not name the engine');
  await page.locator('#scrim').tap({ position: { x: 20, y: 20 } });
  await page.waitForTimeout(300);
  assert(errors.length === 0, 'errors: ' + errors.join('; '));
  return { buffers: sizes };
});

await R.check('v2: immersive view hides the controls and restores them', async () => {
  await page.evaluate(() => window.__morph.closeSheets()); // independent of the previous check's outcome
  await page.waitForTimeout(300);
  await page.locator('#immersive-btn').tap();
  await page.waitForFunction(() => getComputedStyle(document.getElementById('dock')).opacity === '0', null, { timeout: 15000 * SLOW }).catch(() => {});
  const dockOpacity = await page.$eval('#dock', (e) => getComputedStyle(e).opacity);
  assert(await page.evaluate(() => document.body.classList.contains('immersive')), 'immersive class not set');
  const d = await dbg();
  assert(dockOpacity === '0', 'dock still visible: opacity ' + dockOpacity);
  assert(d.rect.h > 800 || d.rect.w >= 389, 'grid did not grow: ' + JSON.stringify(d.rect));
  await page.screenshot({ path: `${OUT}chromium-v3-immersive.png` });
  await page.locator('#exit-immersive').tap();
  await page.waitForFunction(() => getComputedStyle(document.getElementById('dock')).opacity === '1', null, { timeout: 15000 * SLOW }).catch(() => {});
  assert((await page.$eval('#dock', (e) => getComputedStyle(e).opacity)) === '1', 'dock not restored');
  return { immersiveRect: d.rect };
});

for (const [kind, label, drawn] of [['engine', 'v7 Engine', 'triangles'], ['living', 'v3', 'bodies']]) {
await R.check(`${label}: a lost GPU context is restored in place and the simulation keeps running`, async () => {
  await page.evaluate((k) => { const a = window.__morph; a.setImmersive(false); a.closeSheets(); if (a.renderer.kind !== k) a.switchRenderer(k, false); a.playing = true; a.syncControls(); }, kind);
  await page.waitForTimeout(300);
  const before = await dbg();
  const r = await page.evaluate(async () => {
    const a = window.__morph; const ext = a.renderer.canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
    const R = a.renderer; ext.loseContext();
    await new Promise((x) => setTimeout(x, 300)); const lost = R.lost;
    ext.restoreContext();
    await new Promise((x) => setTimeout(x, 900));
    return { lost, same: a.renderer === R, restores: R.restores };
  });
  const after = await dbg();
  assert(r.lost && r.same && r.restores === 1, 'not restored in place: ' + JSON.stringify(r));
  assert(after.render.renderer === kind && !after.render.lost, 'renderer after restore: ' + JSON.stringify(after.render));
  assert(after.tick > before.tick, 'sim stopped');
  await page.screenshot({ path: `${OUT}chromium-${kind}-after-restore.png` });
  errors.length = 0;
  return { ...r, ticks: [before.tick, after.tick] };
});

await R.check(`${label}: a context that never comes back is replaced by a fresh renderer of the same kind`, async () => {
  const before = await dbg();
  const r = await page.evaluate(async () => {
    const a = window.__morph; const R = a.renderer;
    R.canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext();
    await new Promise((x) => setTimeout(x, 3500)); // restore window is 2.5 s
    return { replaced: a.renderer !== R, kind: a.renderer.kind };
  });
  await page.waitForTimeout(600);
  const after = await dbg();
  assert(r.replaced && r.kind === kind, 'not rebuilt: ' + JSON.stringify(r));
  assert(after.tick > before.tick && after.render[drawn] > 0, 'not drawing after rebuild: ' + JSON.stringify(after.render));
  errors.length = 0;
  return r;
});
}

await R.check('v2 renderer: losing the GPU context falls back to Classic and keeps running', async () => {
  await page.evaluate(() => { const a = window.__morph; a.setImmersive(false); if (a.renderer.kind !== 'gl') a.switchRenderer('enhanced', false); });
  await page.waitForTimeout(300);
  const before = await dbg();
  await page.evaluate(() => window.__morph.renderer.canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await page.waitForTimeout(600);
  const after = await dbg();
  assert(after.render.renderer === 'classic', 'no fallback: ' + after.render.renderer);
  assert(after.tick > before.tick, 'sim stopped');
  errors.length = 0; // the context-loss warning itself is expected
  await page.evaluate(() => window.__morph.switchRenderer('engine', false));
  await page.waitForTimeout(400);
  assert((await dbg()).render.renderer === 'engine', 'v7 engine did not come back');
  return { before: before.tick, after: after.tick };
});

await R.check('landscape 844x390: controls move to the side, grid stays clear of them', async () => {
  await page.setViewportSize({ width: 844, height: 390 });
  // layout is applied on the next frame; wait for it rather than a fixed time
  await page.waitForFunction(() => window.__morph.debug().rect.x > 0, null, { timeout: 15000 * SLOW }).catch(() => {});
  await page.waitForTimeout(200);
  const d = await dbg();
  const dock = await page.locator('#dock').boundingBox();
  assert(dock.x > 844 / 2 && dock.height > 300, 'dock not in a side column');
  assert(d.rect.x + d.rect.w <= dock.x + 1, 'grid overlaps the controls');
  assert(d.rect.y + d.rect.h <= 390 + 0.5 && d.rect.y >= 40, 'grid outside the play area');
  assert(d.rect.scale >= 1.5, 'grid too small: ' + d.rect.scale);
  await page.screenshot({ path: `${OUT}chromium-landscape.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => window.__morph.debug().rect.w >= 380, null, { timeout: 15000 * SLOW }).catch(() => {});
  await page.waitForTimeout(200);
  const p = await dbg();
  const pd = await page.locator('#dock').boundingBox();
  assert(p.rect.y + p.rect.h <= pd.y + 1 && p.rect.w >= 380, 'portrait layout not restored');
  return { landscape: { rect: d.rect, dock }, portraitRestored: p.rect };
});

await R.check('v7: heat view draws the thermal overlay without errors', async () => {
  const r = await page.evaluate(async () => {
    const a = window.__morph; a.loadExperiment('fire-lattice', 1); for (let i = 0; i < 200; i++) a.engine.tick();
    a.renderer.heatView = true;
    for (let i = 0; i < 4; i++) await new Promise((x) => requestAnimationFrame(x));
    return a.renderer.stats();
  });
  await page.screenshot({ path: `${OUT}chromium-v7-heat.png` });
  await page.evaluate(() => { window.__morph.renderer.heatView = false; });
  assert(errors.length === 0, 'errors: ' + errors.join('; '));
  return { draws: r.draws };
});
await R.check('performance, v7 Engine (WebGL 2 on SwiftShader), no throttle', () => measure('perfV7', 1));
await R.check('performance, v7 Engine (WebGL 2 on SwiftShader), 4x CPU throttle', () => measure('perfV74x', 4));
await page.evaluate(() => window.__morph.switchRenderer('living', false));
await R.check('performance, v3 Living (WebGL 2 on SwiftShader), no throttle', () => measure('perfV3', 1));
await R.check('performance, v3 Living (WebGL 2 on SwiftShader), 4x CPU throttle', () => measure('perfV34x', 4));
await page.evaluate(() => window.__morph.switchRenderer('enhanced', false));
await R.check('performance, v2 Enhanced (WebGL 2 on SwiftShader), no throttle', () => measure('perfGL', 1));
await R.check('performance, v2 Enhanced (WebGL 2 on SwiftShader), 4x CPU throttle', () => measure('perfGL4x', 4));
await page.evaluate(() => window.__morph.switchRenderer('classic', false));
await R.check('performance, Classic (v1 renderer), no throttle', () => measure('perfClassic', 1));
await R.check('performance, Classic (v1 renderer), 4x CPU throttle', () => measure('perfClassic4x', 4));

await browser.close();
server.stop();
const ok = R.write();
process.exit(ok ? 0 : 1);
