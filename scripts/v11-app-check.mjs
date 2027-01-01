// v11 app check in Chromium (SwiftShader): water scenes in the picker, the water brush by touch, saves in v11's own list, resume,
// replay, copying older saves, Classic, offline, the water benchmark. Usage: node scripts/v11-app-check.mjs <dist> <out dir>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]); mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let p = new URL(q.url, 'http://x').pathname; if (!p.startsWith('/morph/v11/')) return s.writeHead(404).end(); let f = join(DIR, decodeURIComponent(p.slice(11))); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, 'localhost', r));
const URL0 = `http://localhost:${srv.address().port}/morph/v11/`;
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage(); page.setDefaultTimeout(60000);
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
let bad = 0;
const check = async (name, fn) => { const t = Date.now(); try { const d = await fn(); if (errors.length) throw new Error(errors.splice(0).join('; ')); console.log(`PASS ${name} (${((Date.now() - t) / 1000).toFixed(1)} s) ${d ? JSON.stringify(d) : ''}`); } catch (e) { bad++; console.log(`FAIL ${name}: ${String(e.message).slice(0, 500)}`); errors.length = 0; } };
const must = (c, m) => { if (!c) throw new Error(m); };
const dbg = () => page.evaluate(() => window.__morph.debug());
const ready = () => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
const low = () => page.evaluate(() => { window.__morph.setQuality(0); });
const settle = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
let cdp;
const drag = async (pts) => { await settle(); await page.waitForTimeout(150); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pts[0][0], y: pts[0][1] }] }); for (const [x, y] of pts.slice(1)) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); await page.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(); };
const css = (r, x, y) => [r.x + (x + 0.5) * r.scale, r.y + (y + 0.5) * r.scale];
const pick = async (id) => { await page.locator('#exp-btn').tap(); await page.waitForTimeout(350); await page.locator(`[data-exp="${id}"]`).scrollIntoViewIfNeeded(); await page.locator(`[data-exp="${id}"]`).tap(); await page.waitForTimeout(400); };

await page.goto(URL0); await ready(); cdp = await ctx.newCDPSession(page); await low();
await check('starts on the first original scene, with no water brushes', async () => {
  const d = await dbg(); must(d.experiment === 'crystal-garden' && d.water === null, d.experiment);
  must(await page.locator('.chip[data-pour]:visible').count() === 0, 'water brushes shown'); return { v: await page.evaluate(() => document.querySelector('#about')?.textContent) };
});
await check('the picker lists the six and the water scenes; each water scene runs and loses nothing', async () => {
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500);
  await page.locator('#wet-cards').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-picker.png') });
  const six = await page.locator('#exp-cards .card').count(), ids = await page.$$eval('#wet-cards .card', (a) => a.map((e) => e.dataset.exp)); must(six === 6, `${six} originals`);
  await page.locator('#scrim').tap({ position: { x: 200, y: 30 } }); await page.waitForTimeout(300);
  for (const id of ids) { await pick(id); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 25); const d = await dbg(); must(d.experiment === id && d.water?.exact, `${id} ${JSON.stringify(d.water)}`); }
  return { ids };
});
await check('water is poured by touch and lands in the replay log; matter still draws', async () => {
  const last = await page.$$eval('#wet-cards .card', (a) => a.at(-1).dataset.exp);
  await pick(last); await low(); await page.locator('#play-btn').tap(); await settle();
  must(await page.locator('.chip[data-pour="water"]').getAttribute('aria-pressed') === 'true', 'water not chosen');
  const a = await dbg(); await drag([css(a.rect, 40, 60), css(a.rect, 60, 62), css(a.rect, 80, 60)]);
  const b = await dbg(); must(b.water.total > a.water.total + 50 && b.water.exact, `${a.water.total} -> ${b.water.total}`); must(b.logLength > a.logLength, 'not logged');
  await page.screenshot({ path: join(OUT, 'app-pour.png') });
  await page.locator('.chip[data-mat="1"]').scrollIntoViewIfNeeded(); await page.locator('.chip[data-mat="1"]').tap(); await drag([css(b.rect, 40, 90), css(b.rect, 80, 90)]);
  const c = await dbg(); must(c.counts.Wall > b.counts.Wall && c.water.total === b.water.total, 'wall not drawn');
  await page.locator('[data-tool="erase"]').tap(); await drag([css(b.rect, 40, 60), css(b.rect, 60, 62), css(b.rect, 80, 60)]);
  const d = await dbg(); must(d.water.total < b.water.total - 50 && d.water.exact, 'not erased'); await page.locator('#play-btn').tap();
  return { poured: b.water.total - a.water.total, erased: c.water.total - d.water.total };
});
await check('replay matches the live run', async () => {
  await page.waitForFunction(() => window.__morph.debug().tick > 60); await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); });
  await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 }); const r = await page.evaluate(() => window.__morphLastReplay); must(r.ok, `${r.got} ${r.expected}`); return r;
});
await check('a save goes to v11\'s own list, survives a reload and restores the exact state; the shared older list is not made', async () => {
  const s = await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.engine.flush(); await m.saveSlot(); m.dirty = true; await m.autosave(); return { h: m.engine.hash(), t: m.engine.world.tick, dbs: (await indexedDB.databases()).map((d) => d.name) }; });
  must(!s.dbs.includes('morph'), s.dbs.join()); await page.reload(); await ready(); await low();
  const r = await page.evaluate(async () => { const m = window.__morph; m.playing = false; const resumed = m.engine.experimentId; await m.refreshSlots(); const id = document.querySelector('#slots [data-slot^="slot-"]').dataset.slot; await m.loadSlot(id); return { resumed, h: m.engine.hash(), t: m.engine.world.tick }; });
  must(r.h === s.h && r.t === s.t, `${r.h} ${s.h}`); return { ...r, dbs: s.dbs };
});
await check('older saves are copied over on request, and the older list is left as it was', async () => {
  const n0 = await page.evaluate(async () => { const m = window.__morph; const rec = await new Promise((ok) => { const q = indexedDB.open('morph-v11'); q.onsuccess = () => { const g = q.result.transaction('saves').objectStore('saves').getAll(); g.onsuccess = () => { ok(g.result[0]); q.result.close(); }; }; });
    await new Promise((ok) => { const q = indexedDB.open('morph', 1); q.onupgradeneeded = () => q.result.createObjectStore('saves', { keyPath: 'id' }); q.onsuccess = () => { const t = q.result.transaction('saves', 'readwrite'); t.objectStore('saves').put({ ...rec, id: 'slot-1', name: 'Old one' }); t.objectStore('saves').put({ ...rec, id: 'autosave', name: 'Autosave' }); t.oncomplete = () => { q.result.close(); ok(); }; }; }); return m.engine.world.tick; });
  await page.locator('#menu-btn').tap(); await page.waitForTimeout(500); await page.locator('#older-btn').tap(); await page.waitForFunction(() => document.querySelectorAll('#slots [data-slot]').length >= 4); await page.screenshot({ path: join(OUT, 'app-menu.png') });
  const names = await page.$$eval('#slots .n', (a) => a.map((e) => e.textContent)); await page.locator('#older-btn').tap(); await page.waitForTimeout(500);
  must(await page.locator('#slots [data-slot]').count() === names.length, 'copied twice'); await page.evaluate(() => window.__morph.closeSheets()); return { names, n0 };
});
await check('Classic draws the water too', async () => {
  const d = await page.evaluate(async () => { const m = window.__morph; m.loadExperiment(document.querySelector('#wet-cards .card').dataset.exp, 1); m.switchRenderer('classic', false); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const c = m.renderer.off.getContext('2d').getImageData(0, 0, 128, 176).data; const f = m.engine.world.ext.fluid; let wet = 0, blue = 0; for (let i = 0; i < f.liq.length; i++) if (f.liq[i] > (1 << 19)) { wet++; if (c[i * 4 + 2] > c[i * 4] + 60) blue++; } return { wet, blue }; });
  await page.screenshot({ path: join(OUT, 'app-classic.png') }); must(d.wet > 0 && d.blue === d.wet, JSON.stringify(d)); await page.evaluate(() => window.__morph.switchRenderer('engine', false)); return d;
});
await check('works offline from its own cache', async () => {
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForFunction(() => !!navigator.serviceWorker.controller); const keys = await page.evaluate(() => caches.keys()); must(keys.every((k) => k.startsWith('morph-v11-')), keys.join());
  await ctx.setOffline(true); await page.reload(); await ready(); await ctx.setOffline(false); return { keys };
});
await check('in Classic every benchmark button is off and the menu says why; Engine brings them back', async () => {
  const see = (r) => page.evaluate(async (r) => { const m = window.__morph; m.switchRenderer(r, false); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); m.syncMenu(); return { off: ['bench', 'bench8', 'bench9', 'bench10', 'bench11', 'prof8', 'soup8', 'sus8'].filter((b) => document.querySelector(`#${b}-btn`).disabled), dim: Number(getComputedStyle(document.querySelector('#bench11-btn')).opacity), note: document.querySelector('#bench-note').hidden ? '' : document.querySelector('#bench-note').textContent }; }, r);
  await page.locator('#menu-btn').tap(); await page.waitForTimeout(400);
  const c = await see('classic'); await page.locator('#bench-note').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-classic-menu.png') });
  const e = await see('engine'); await page.evaluate(() => window.__morph.closeSheets());
  must(c.off.length === 8 && c.dim < 0.5 && e.dim === 1 && /Engine/.test(c.note) && !e.off.includes('bench11') && e.note === '', JSON.stringify({ c, e })); return { classic: c.off.length, engine: e.off };
});
await check('the water benchmark runs and restores the session', async () => {
  await low(); const t = await page.evaluate(() => { const m = window.__morph; const a = m.engine; return m.runBenchmark({ profile: true, wet11: true, settle: 200, measure: 900, scenes: [document.querySelector('#wet-cards .card').dataset.exp] }).then((x) => ({ x, same: m.engine === a })); });
  must(t.same && /water benchmark/.test(t.x), t.x); console.log(t.x); await page.screenshot({ path: join(OUT, 'app-bench.png') });
});
console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
