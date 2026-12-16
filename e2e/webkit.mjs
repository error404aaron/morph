// WebKit qualification via WebKitGTK MiniBrowser + WebKitWebDriver (W3C WebDriver).
// Requires: Xvfb on DISPLAY (default :99) and WebKitWebDriver listening on WD_PORT (default 4444).
import { startServer, Results, assert, BASE, OUT, EXPERIMENT_IDS } from './lib.mjs';
import { writeFileSync } from 'node:fs';

const WD = `http://127.0.0.1:${process.env.WD_PORT ?? 4444}`;
async function wd(method, path, body) {
  const r = await fetch(WD + path, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (j.value && j.value.error) throw new Error(`${j.value.error}: ${j.value.message}`);
  return j.value;
}
let server = startServer();
await server.ready();
const R = new Results('webkit');
const sess = await wd('POST', '/session', {
  capabilities: { alwaysMatch: { browserName: 'MiniBrowser', 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } },
});
const S = `/session/${sess.sessionId}`;
R.meta.browserVersion = `${sess.capabilities.browserName} ${sess.capabilities.browserVersion}`;
const js = (script, ...args) => wd('POST', `${S}/execute/sync`, { script, args });
const jsAsync = (script, ...args) => wd('POST', `${S}/execute/async`, { script, args });
const dbg = () => js('return window.__morph.debug()');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitFor(script, timeout = 15000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    try { if (await js(script)) return; } catch {}
    await sleep(150);
  }
  throw new Error('timeout waiting for: ' + script);
}
async function shot(name) {
  const b64 = await wd('GET', `${S}/screenshot`);
  writeFileSync(`${OUT}webkit-${name}.png`, Buffer.from(b64, 'base64'));
}
let pointerType = 'touch';
async function gesture(points) {
  const actions = [{ type: 'pointerMove', duration: 0, x: Math.round(points[0][0]), y: Math.round(points[0][1]), origin: 'viewport' }, { type: 'pointerDown', button: 0 }];
  for (const [x, y] of points.slice(1)) actions.push({ type: 'pointerMove', duration: 16, x: Math.round(x), y: Math.round(y), origin: 'viewport' });
  actions.push({ type: 'pointerUp', button: 0 });
  try {
    await wd('POST', `${S}/actions`, { actions: [{ type: 'pointer', id: 'p1', parameters: { pointerType }, actions }] });
  } catch (e) {
    if (pointerType === 'touch') {
      pointerType = 'mouse';
      R.meta.touchFallback = String(e.message);
      return gesture(points);
    }
    throw e;
  }
  await wd('DELETE', `${S}/actions`).catch(() => {});
}
async function tap(sel) {
  const r = await js(`const el = document.querySelector(arguments[0]); el.scrollIntoView({ block: 'nearest', inline: 'center' }); const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`, sel);
  await gesture([r]);
  await sleep(60);
}
const cellToCss = (rect, cx, cy) => [rect.x + (cx + 0.5) * rect.scale, rect.y + (cy + 0.5) * rect.scale];

await wd('POST', `${S}/window/rect`, { width: 390, height: 844 });

await R.check('app loads without errors', async () => {
  await js('window.__errs = []; return 1');
  await wd('POST', `${S}/url`, { url: BASE });
  await waitFor('return !!(window.__morph && window.__morph.debug().tick > 30)');
  const vp = await js('return [innerWidth, innerHeight, devicePixelRatio, navigator.userAgent]');
  R.meta.viewport = vp;
  assert((await wd('GET', `${S}/title`)) === 'MORPH', 'title');
  return { viewport: vp, debug: await dbg() };
});

await R.check('layout fits the viewport with grid clear of the dock', async () => {
  const d = await dbg();
  const [vw, vh] = R.meta.viewport;
  const dock = await js(`const r = document.querySelector('#dock').getBoundingClientRect(); return {y: r.y, h: r.height}`);
  assert(dock.y + dock.h <= vh + 0.5, 'dock overflows');
  assert(d.rect.y + d.rect.h <= dock.y + 1, 'grid under dock');
  assert(d.rect.w <= vw + 0.5, 'grid wider than viewport');
  await shot('layout');
  return { rect: d.rect, dock, viewport: [vw, vh] };
});

await R.check('every experiment loads from the picker and evolves', async () => {
  const out = {};
  for (const id of EXPERIMENT_IDS) {
    await tap('#exp-btn');
    await sleep(400);
    await tap(`[data-exp="${id}"]`);
    await sleep(150);
    const a = await dbg();
    assert(a.experiment === id, `picker did not load ${id} (got ${a.experiment})`);
    await sleep(1500);
    const b = await dbg();
    assert(b.tick > a.tick + 20 && b.hash !== a.hash, `${id} did not evolve`);
    out[id] = { tick: b.tick, counts: b.counts };
    await shot(id);
  }
  return out;
});

await R.check('pointer drawing places matter, erase removes it', async () => {
  await tap('#exp-btn'); await sleep(400);
  await tap('[data-exp="avalanche"]');
  await sleep(400);
  await tap('#play-btn');
  await tap('[data-mat="1"]');
  const d0 = await dbg();
  assert(!d0.playing && d0.mat === 1 && d0.tool === 'draw', 'wall draw not selected');
  const pts = [];
  for (let x = 30; x <= 100; x += 3) pts.push(cellToCss(d0.rect, x, 120));
  await gesture(pts);
  await sleep(150);
  const d1 = await dbg();
  assert(d1.counts.Wall > d0.counts.Wall + 60, `wall ${d0.counts.Wall} -> ${d1.counts.Wall}`);
  await tap('[data-tool="erase"]');
  await gesture(pts);
  await sleep(150);
  const d2 = await dbg();
  assert(d2.counts.Wall < d1.counts.Wall - 60, 'erase failed');
  return { pointerType, before: d0.counts.Wall, drawn: d1.counts.Wall, erased: d2.counts.Wall };
});

await R.check('pause, single step, speed and reset controls', async () => {
  const a = await dbg();
  await sleep(300);
  assert((await dbg()).tick === a.tick, 'ticked while paused');
  await tap('#step-btn');
  assert((await dbg()).tick === a.tick + 1, 'step');
  await tap('#reset-btn');
  const r = await dbg();
  assert(r.tick === 0 && r.logLength === 0, 'reset');
  await tap('#play-btn');
  await sleep(500);
  assert((await dbg()).tick > 10, 'resume');
  return true;
});

await R.check('save to slot, reload, load slot restores exact state', async () => {
  await tap('[data-tool="draw"]');
  await tap('[data-mat="4"]');
  const d = await dbg();
  await gesture([cellToCss(d.rect, 20, 60), cellToCss(d.rect, 60, 62), cellToCss(d.rect, 100, 60)]);
  await sleep(400);
  await tap('#play-btn');
  await sleep(100);
  const saved = await dbg();
  await tap('#menu-btn'); await sleep(400);
  await tap('#save-btn');
  await waitFor(`return document.querySelectorAll('#slots [data-slot^="slot-"]').length > 0`);
  await wd('POST', `${S}/refresh`, {});
  await waitFor('return !!(window.__morph && window.__morph.debug().tick > 0)');
  await tap('#play-btn');
  await tap('#menu-btn'); await sleep(500);
  await waitFor(`return document.querySelectorAll('#slots [data-slot^="slot-"]').length > 0`);
  await tap('#slots [data-slot^="slot-"] [data-act="load"]');
  await sleep(300);
  const loaded = await dbg();
  assert(loaded.tick === saved.tick && loaded.hash === saved.hash, `restored ${loaded.tick}/${loaded.hash} vs ${saved.tick}/${saved.hash}`);
  await tap('#play-btn');
  return { tick: saved.tick, hash: saved.hash };
});

await R.check('replay & verify reproduces the live hash', async () => {
  await sleep(500);
  await tap('#menu-btn'); await sleep(400);
  await tap('#replay-btn');
  await waitFor('return !!window.__morphLastReplay', 120000);
  const r = await js('return window.__morphLastReplay');
  assert(r.ok, `replay mismatch ${r.got} vs ${r.expected}`);
  return r;
});

await R.check('reopens offline from the service worker (server stopped)', async () => {
  const ctl = await jsAsync('const done = arguments[arguments.length - 1]; navigator.serviceWorker.ready.then(() => done(!!navigator.serviceWorker.controller)).catch((e) => done(String(e)));');
  assert(ctl === true, 'no controlling service worker: ' + ctl);
  server.stop();
  await sleep(800);
  let reachable = true;
  try { await fetch(BASE); } catch { reachable = false; }
  assert(!reachable, 'server still reachable');
  await wd('POST', `${S}/refresh`, {});
  await waitFor('return !!(window.__morph && window.__morph.debug().tick > 20)', 20000);
  const d = await dbg();
  await shot('offline');
  server = startServer();
  await server.ready();
  return { tick: d.tick, experiment: d.experiment };
});

await R.check('performance at 1x speed', async () => {
  const out = {};
  for (const id of EXPERIMENT_IDS) {
    await js('window.__morph.loadExperiment(arguments[0], 1); window.__morph.playing = true; return 1', id);
    await sleep(1500);
    await js('window.__morph.frameTimes = []; return 1');
    const t0 = (await dbg()).tick;
    await sleep(4000);
    const d = await dbg();
    const fps = 1000 / d.frameP50;
    const tps = (d.tick - t0) / 4;
    const msPerTick = d.stepMs / Math.max(1, tps / fps);
    out[id] = { fps: +fps.toFixed(1), frameP95ms: +d.frameP95.toFixed(1), ticksPerSec: +tps.toFixed(1), msPerTick: +msPerTick.toFixed(2), drawMs: +d.drawMs.toFixed(2), projected60HzFrameMs: +(msPerTick + d.drawMs).toFixed(2) };
  }
  R.meta.perf = out;
  return out;
});

await wd('DELETE', S).catch(() => {});
server.stop();
const ok = R.write();
process.exit(ok ? 0 : 1);
