// v14 app check (v13's, and matter that carries load, webs, genomes and own rules) in Chromium (SwiftShader): water scenes in the picker, the water brush by touch, saves in v11's own list, resume,
// replay, copying older saves, Classic, offline, the water benchmark. Usage: node scripts/v14-app-check.mjs <dist> <out dir>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]); mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let p = new URL(q.url, 'http://x').pathname; if (!p.startsWith('/morph/v14/')) return s.writeHead(404).end(); let f = join(DIR, decodeURIComponent(p.slice(11))); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, 'localhost', r));
const URL0 = `http://localhost:${srv.address().port}/morph/v14/`;
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DSF ?? 1), isMobile: true, hasTouch: true });
const page = await ctx.newPage(); page.setDefaultTimeout(60000);
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
let bad = 0, part = 'water';
const only = process.argv[4], named = process.argv[5]; // 'water', 'plants', 'weather' or 'matter': the parts can run side by side
const check = async (name, fn) => { if ((only && part !== only) || (named && !name.includes(named))) return; const t = Date.now(); try { const d = await fn(); if (errors.length) throw new Error(errors.splice(0).join('; ')); console.log(`PASS ${name} (${((Date.now() - t) / 1000).toFixed(1)} s) ${d ? JSON.stringify(d) : ''}`); } catch (e) { bad++; console.log(`FAIL ${name}: ${String(e.message).slice(0, 500)}`); errors.length = 0; } };
const must = (c, m) => { if (!c) throw new Error(m); };
const dbg = () => page.evaluate(() => window.__morph.debug());
const ready = () => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
// drawing in software is the slow part: one frame in eight is drawn, which changes nothing the checks look at
const low = () => page.evaluate(() => { const m = window.__morph, r = m.renderer; m.setQuality(0); if (r.thin || r.kind !== 'engine') return; r.thin = true; const d = r.draw.bind(r); let k = 0; r.draw = (...a) => { if (k++ % 8 === 0) d(...a); }; });
const settle = () => page.evaluate(() => new Promise((ok) => { let n = 9; const f = () => (n-- ? requestAnimationFrame(f) : ok()); f(); }));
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
  must(!s.dbs.includes('morph') && !s.dbs.includes('morph-v11'), s.dbs.join()); await page.reload(); await ready(); await low();
  const r = await page.evaluate(async () => { const m = window.__morph; m.playing = false; const resumed = m.engine.experimentId; await m.refreshSlots(); const id = document.querySelector('#slots [data-slot^="slot-"]').dataset.slot; await m.loadSlot(id); return { resumed, h: m.engine.hash(), t: m.engine.world.tick }; });
  must(r.h === s.h && r.t === s.t, `${r.h} ${s.h}`); return { ...r, dbs: s.dbs };
});
await check('older saves are copied over on request, and the older list is left as it was', async () => {
  const n0 = await page.evaluate(async () => { const mk = (name, recs) => new Promise((ok) => { const q = indexedDB.open(name, 1); q.onupgradeneeded = () => q.result.createObjectStore('saves', { keyPath: 'id' }); q.onsuccess = () => { const t = q.result.transaction('saves', 'readwrite'); for (const r of recs) t.objectStore('saves').put(r); t.oncomplete = () => { q.result.close(); ok(); }; }; }); const m = window.__morph; const rec = await new Promise((ok) => { const q = indexedDB.open('morph-v14'); q.onsuccess = () => { const g = q.result.transaction('saves').objectStore('saves').getAll(); g.onsuccess = () => { ok(g.result[0]); q.result.close(); }; }; });
    await new Promise((ok) => { const q = indexedDB.open('morph', 1); q.onupgradeneeded = () => q.result.createObjectStore('saves', { keyPath: 'id' }); q.onsuccess = () => { const t = q.result.transaction('saves', 'readwrite'); t.objectStore('saves').put({ ...rec, id: 'slot-1', name: 'Old one' }); t.objectStore('saves').put({ ...rec, id: 'autosave', name: 'Autosave' }); t.oncomplete = () => { q.result.close(); ok(); }; }; }); await mk('morph-v11', [{ ...rec, id: 'slot-v11', name: 'From v11' }, { ...rec, id: 'autosave', name: 'Autosave' }]); return m.engine.world.tick; });
  await page.locator('#menu-btn').tap(); await page.waitForTimeout(500); await page.locator('#older-btn').tap(); await page.waitForFunction(() => document.querySelectorAll('#slots [data-slot]').length >= 6); await page.screenshot({ path: join(OUT, 'app-menu.png') });
  const names = await page.$$eval('#slots .n', (a) => a.map((e) => e.textContent)); await page.locator('#older-btn').tap(); await page.waitForTimeout(500);
  must(names.includes('From v11') && names.includes('Old one'), names.join()); must(await page.locator('#slots [data-slot]').count() === names.length, 'copied twice'); await page.evaluate(() => window.__morph.closeSheets()); return { names, n0 };
});
await check('Classic draws the water too', async () => {
  const d = await page.evaluate(async () => { const m = window.__morph; m.loadExperiment(document.querySelector('#wet-cards .card').dataset.exp, 1); m.switchRenderer('classic', false); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const c = m.renderer.off.getContext('2d').getImageData(0, 0, 128, 176).data; const f = m.engine.world.ext.fluid; let wet = 0, blue = 0; for (let i = 0; i < f.liq.length; i++) if (f.liq[i] > (1 << 19)) { wet++; if (c[i * 4 + 2] > c[i * 4] + 60) blue++; } return { wet, blue }; });
  await page.screenshot({ path: join(OUT, 'app-classic.png') }); must(d.wet > 0 && d.blue === d.wet, JSON.stringify(d)); await page.evaluate(() => window.__morph.switchRenderer('engine', false)); return d;
});
part = 'plants';
await check('the picker lists the plant scenes; each runs and keeps its water and nutrients exact', async () => {
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); await page.locator('#green-cards').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-picker-plants.png') });
  const ids = await page.$$eval('#green-cards .card', (a) => a.map((e) => e.dataset.exp)); await page.locator('#scrim').tap({ position: { x: 200, y: 30 } }); await page.waitForTimeout(300);
  for (const id of ids) { await pick(id); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 25); const d = await dbg(); must(d.experiment === id && d.water?.exact && d.plants?.exact && d.plants.plants + d.plants.seeds > 0, `${id} ${JSON.stringify([d.water, d.plants])}`); }
  must(await page.locator('.chip[data-seed]:visible').count() === 6, 'six seeds'); return { ids };
});
await check('seeds are sown by touch, a stroke leaves gaps, they sprout, and Cut and Erase take plants away', async () => {
  await pick('bed'); await low(); await page.locator('#play-btn').tap(); await settle();
  must(await page.locator('.chip[data-seed="2"]').getAttribute('aria-pressed') === 'true', 'flower not chosen');
  await page.locator('.chip[data-seed="0"]').tap(); const a = await dbg(); await drag([css(a.rect, 20, 120), css(a.rect, 35, 120), css(a.rect, 50, 120), css(a.rect, 64, 120)]);
  const b = await dbg(), n = b.plants.seeds - a.plants.seeds; must(n >= 4 && n <= 8 && b.water.exact && b.plants.exact && b.logLength > a.logLength, `${n} sown`); await page.screenshot({ path: join(OUT, 'app-sow.png') });
  await page.evaluate(() => { const m = window.__morph; for (let i = 0; i < 1500; i++) m.engine.tick(); m.dirty = true; }); await settle(); await page.waitForTimeout(600); const c = await dbg(); must(c.plants.plants >= 6 && c.plants.exact && c.water.exact, JSON.stringify(c.plants)); await page.screenshot({ path: join(OUT, 'app-grown.png') });
  await page.locator('[data-tool="cut"]').tap(); await drag([css(a.rect, 6, 128), css(a.rect, 40, 128), css(a.rect, 70, 128)]); const d = await dbg(); must(d.plants.nodes < c.plants.nodes && d.plants.exact && d.water.exact, 'not cut');
  await page.locator('[data-tool="erase"]').tap(); await drag([css(a.rect, 6, 138), css(a.rect, 40, 138), css(a.rect, 70, 138)]); const e = await dbg(); must(e.plants.nodes < d.plants.nodes && e.plants.exact && e.water.exact, 'not erased');
  await page.locator('#play-btn').tap(); return { sown: n, grown: c.plants.plants, nodes: [c.plants.nodes, d.plants.nodes, e.plants.nodes] };
});
await check('a plant scene replays to the same state and comes back from its save', async () => {
  // started again, so the run to repeat is short enough for a slow test machine
  await page.evaluate(() => { const m = window.__morph; m.loadExperiment('bed', 1); m.playing = false; for (let x = 10; x < 70; x += 12) m.engine.queue({ k: 'sow', kin: (x / 12) | 0, x, y: 110 }); for (let i = 0; i < 240; i++) { if (i === 150) m.engine.queue({ k: 'brush', tool: 'cut', x: 34, y: 134, r: 2 }); m.engine.tick(); } });
  await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); }); await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 }); const r = await page.evaluate(() => window.__morphLastReplay); must(r.ok, `${r.got} ${r.expected}`);
  const s = await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.engine.flush(); m.dirty = true; await m.autosave(); return { h: m.engine.hash(), t: m.engine.world.tick }; });
  await page.reload(); await page.waitForFunction(() => window.__morph?.engine?.experimentId === 'bed'); await page.evaluate(() => { window.__morph.playing = false; }); await low();
  const b = await page.evaluate(async () => { const m = window.__morph; await m.loadSlot('autosave'); m.playing = false; return { h: m.engine.hash(), t: m.engine.world.tick }; }); must(b.t === s.t && b.h === s.h, JSON.stringify([s, b])); return b;
});
await check('Classic draws the plants', async () => {
  const d = await page.evaluate(async () => { const m = window.__morph; m.loadExperiment('pond', 1); for (let i = 0; i < 2000; i++) m.engine.tick(); m.playing = false; m.switchRenderer('classic', false); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const c = m.renderer.off.getContext('2d').getImageData(0, 0, 128, 176).data; let green = 0; for (let i = 0; i < 128 * 176; i++) if (c[i * 4 + 1] > c[i * 4] + 25 && c[i * 4 + 1] > c[i * 4 + 2] + 40) green++; return { green }; });
  await page.screenshot({ path: join(OUT, 'app-classic-plants.png') }); must(d.green > 100, JSON.stringify(d)); await page.evaluate(() => { window.__morph.switchRenderer('engine', false); window.__morph.playing = true; }); return d;
});
await check('the plant benchmark runs on grown plants and restores the session', async () => {
  await low(); const t = await page.evaluate(() => { const m = window.__morph; const a = m.engine; return m.runBenchmark({ profile: true, green12: true, settle: 200, measure: 700, scenes: ['pond'] }).then((x) => ({ x, same: m.engine === a })); });
  must(t.same && /plant benchmark/.test(t.x), t.x); console.log(t.x);
});
part = 'weather';
await check('the picker lists the weather scenes; each runs, shows its weather and keeps every count exact', async () => {
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); await page.locator('#sky-cards').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-picker-weather.png') });
  const ids = await page.$$eval('#sky-cards .card', (a) => a.map((e) => e.dataset.exp)); await page.locator('#scrim').tap({ position: { x: 200, y: 30 } }); await page.waitForTimeout(300); const lines = [];
  for (const id of ids) { await pick(id); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 25); const d = await dbg(); must(d.experiment === id && d.water?.exact && d.plants?.exact, `${id} ${JSON.stringify([d.water, d.plants])}`); must(await page.locator('#sky-btn').isVisible(), 'no weather button'); lines.push(await page.locator('#sky-line').textContent()); }
  must(ids.length === 7, ids.join()); await pick('pond'); must(!(await page.locator('#sky-btn').isVisible()), 'weather button in a scene without weather'); must(await page.locator('.chip[data-pour="snow"]:visible').count() === 0, 'snow brush without weather'); return { ids, lines };
});
await check('the weather sheet: storm, rain, hour, climate and parts take hold and go in the log', async () => {
  await pick('valley'); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 5); await page.screenshot({ path: join(OUT, 'app-valley.png') });
  const a = await dbg(); await page.locator('#sky-btn').tap(); await page.waitForTimeout(450); await page.screenshot({ path: join(OUT, 'app-weather.png') });
  await page.locator('#sky-mode [data-v="2"]').tap(); await page.locator('#sky-wind [data-v="220"]').tap(); await page.locator('#sky-season [data-v="2"]').tap();
  await page.locator('#sky-hour').evaluate((e) => { e.value = '21'; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); });
  const sw = page.locator('#sky-sheet [data-part="16"]'); await sw.scrollIntoViewIfNeeded(); await page.waitForTimeout(400); await page.screenshot({ path: join(OUT, 'app-weather-parts.png') }); await sw.tap(); await page.waitForFunction(() => document.querySelector('#sky-sheet [data-part="16"]').getAttribute('aria-checked') === 'false' || window.__morph.engine.log.length > 4, null, { timeout: 20000 });
  await page.waitForFunction((t) => window.__morph.debug().tick > t + 30, a.tick);
  const e = await page.evaluate(() => { const e = window.__morph.engine.world.ext.env; return { mode: e.mode, hold: e.hold, hour: Math.floor((e.clock % 3600) / 150), season: Math.floor((e.clock % 28800) / 7200), rules: e.rules, drops: e.n, log: window.__morph.debug().logLength, air: window.__morph.renderer.sky13 }; });
  must(e.mode === 2 && e.hold === 220 && e.hour >= 21 && e.season === 2 && !(e.rules & 16) && e.drops > 0 && e.log >= a.logLength + 5, JSON.stringify(e));
  await page.locator('#sky-air').tap(); must(await page.evaluate(() => !window.__morph.renderer.sky13), 'sky stays'); await page.locator('#sky-air').tap(); await page.evaluate(() => window.__morph.closeSheets()); await page.waitForTimeout(400);
  const d = await dbg(); must(d.water.exact && d.plants.exact, 'lost'); return e;
});
await check('snow is laid by touch and rubbed out', async () => {
  await pick('snowfield'); await low(); await page.locator('#play-btn').tap(); await settle(); must(await page.locator('.chip[data-pour="snow"]').getAttribute('aria-pressed') === 'true', 'snow not chosen');
  const sum = () => page.evaluate(() => window.__morph.engine.world.ext.env.snow.reduce((t, v) => t + v, 0)); const a = await dbg(), s0 = await sum(); await drag([css(a.rect, 30, 50), css(a.rect, 60, 52), css(a.rect, 90, 50)]); const s1 = await sum();
  await page.locator('[data-tool="erase"]').tap(); await drag([css(a.rect, 30, 50), css(a.rect, 60, 52), css(a.rect, 90, 50)]); const s2 = await sum(), d = await dbg(); await page.locator('#play-btn').tap();
  must(s1 > s0 && s2 < s1 && d.water.exact, `${s0} ${s1} ${s2}`); return { laid: s1 - s0, left: s2 - s0 };
});
await check('a weather run replays to the same state and comes back from its save', async () => {
  await page.evaluate(() => { const m = window.__morph; m.loadExperiment('valley', 1); m.playing = false; m.engine.queue({ k: 'env', key: 'mode', value: 2 }); for (let i = 0; i < 240; i++) { if (i === 90) m.engine.queue({ k: 'env', key: 'wind', value: -200 }); m.engine.tick(); } });
  await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); }); await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 }); const r = await page.evaluate(() => window.__morphLastReplay); must(r.ok, `${r.got} ${r.expected}`);
  const s = await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.engine.flush(); m.dirty = true; await m.autosave(); return { h: m.engine.hash(), t: m.engine.world.tick }; });
  await page.reload(); await page.waitForFunction(() => window.__morph?.engine?.experimentId === 'valley'); await page.evaluate(() => { window.__morph.playing = false; }); await low();
  const b = await page.evaluate(async () => { const m = window.__morph; await m.loadSlot('autosave'); m.playing = false; return { h: m.engine.hash(), t: m.engine.world.tick }; }); must(b.t === s.t && b.h === s.h, JSON.stringify([s, b])); return b;
});
await check('open sky: it fills the display, meets the controls, tints them, stops with the world, and its switch takes it all away', async () => {
  await pick('valley'); await low(); const a = await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.engine.queue({ k: 'env', key: 'mode', value: 2 }); for (let i = 0; i < 400; i++) m.engine.tick(); m.playing = true; return m.engine.hash(); });
  await page.waitForFunction(() => document.body.classList.contains('open-sky') && window.__morph.renderer.openSky?.drawn.bursts > 20, null, { timeout: 60000 });
  const o = await page.evaluate(() => { const r = window.__morph.renderer, L = [...r.openSky.led], b = document.querySelector('#exp-btn').getBoundingClientRect(); return { drawn: r.openSky.drawn, first: L.slice(0, 4), pill: [b.left, b.right, b.top, b.bottom], glass: document.body.style.getPropertyValue('--glass'), theme: document.querySelector('meta[name="theme-color"]').content }; });
  must(o.drawn.rain > 50 && o.first.every((v, i) => Math.abs(v - o.pill[i]) < 1) && /^\d+, \d+, \d+$/.test(o.glass) && /^rgb/.test(o.theme), JSON.stringify(o));
  const lum = await page.evaluate(() => { const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, L = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); const g = document.body.style.getPropertyValue('--glass').split(',').map(Number), sky = document.querySelector('meta[name="theme-color"]').content.match(/\d+/g).map(Number), mix = g.map((v, i) => v * 0.68 + sky[i] * 0.32); return 1.05 / (L(mix) + 0.05); }); must(lum > 4.5, `contrast ${lum}`);
  const still = await page.evaluate(async () => { const m = window.__morph, s = m.renderer.openSky; m.playing = false; await new Promise((q) => setTimeout(q, 2500)); const c = s.clock; await new Promise((q) => setTimeout(q, 900)); return s.clock === c; }); must(still, 'goes on while paused'); await page.evaluate(() => { window.__morph.playing = true; });
  await page.locator('#sky-btn').tap(); await page.waitForTimeout(450); const sw = page.locator('#sky-open'); await sw.scrollIntoViewIfNeeded(); await sw.tap(); await page.waitForFunction(() => !document.body.classList.contains('open-sky') && !document.body.style.getPropertyValue('--glass') && document.querySelector('meta[name="theme-color"]').content === '#05070d'); must(await page.evaluate(() => !window.__morph.renderer.openNow), 'still drawn'); await sw.tap(); await page.waitForFunction(() => document.body.classList.contains('open-sky')); await page.evaluate(() => window.__morph.closeSheets()); await page.waitForTimeout(300);
  await pick('pond'); await page.waitForFunction(() => !document.body.classList.contains('open-sky'), null, { timeout: 20000 }); return { ...o.drawn, contrast: +lum.toFixed(1), a };
});
await check('lightning: off at first, its own setting, strikes with the rain off, lights the controls, and is in no save or replay', async () => {
  await pick('valley'); await low(); await page.locator('#sky-btn').tap(); await page.waitForTimeout(450); const seg = page.locator('#sky-storm'); await seg.scrollIntoViewIfNeeded(); await page.screenshot({ path: join(OUT, 'app-lightning.png') });
  const a = await page.evaluate(() => ({ on: window.__morph.renderer.storm14, log: window.__morph.debug().logLength })); must(a.on === 0, 'on at first');
  await page.locator('#sky-mode [data-v="1"]').tap(); await seg.locator('[data-v="2"]').tap(); must(await seg.locator('[data-v="2"]').getAttribute('aria-pressed') === 'true', 'not pressed'); await page.evaluate(() => window.__morph.closeSheets());
  const seen = await page.evaluate(() => new Promise((ok) => { let most = 0, css = 0; const t = performance.now(); const f = () => { const r = window.__morph.renderer; if (r.openSky) r.openSky.clock += 0.012; /* the test machine draws one frame in eight, slowly */ most = Math.max(most, r.storm?.flash ?? 0); css = Math.max(css, Number(document.body.style.getPropertyValue('--flash')) || 0); if (most > 0.2 && css > 0.1 || performance.now() - t > 60000) ok({ most, css, strikes: r.storm?.strikes, rain: r.openSky?.rain }); else requestAnimationFrame(f); }; f(); }));
  must(seen.most > 0.2 && seen.css > 0.1 && seen.rain < 0.3, JSON.stringify(seen)); const d = await page.evaluate(() => window.__morph.debug().logLength); must(d <= a.log + 1, `in the log: ${d}`); // the one entry is Dry
  await page.evaluate(() => { window.__morph.renderer.storm14 = 0; }); await page.waitForFunction(() => !window.__morph.renderer.storm.flash && !document.body.style.getPropertyValue('--flash')); return seen;
});
await check('strikes: off at first, switched on they come down where the bolt ends, are in the replay, and can be switched off', async () => {
  await pick('dunes'); await low(); await page.evaluate(() => { const r = window.__morph.renderer; r.storm14 = 0; }); await page.locator('#sky-btn').tap(); await page.waitForTimeout(450); const sw = page.locator('#sky-bolts'); await sw.scrollIntoViewIfNeeded();
  must(await sw.getAttribute('aria-checked') === 'false' && (await dbg()).strikes === null, 'on at first'); await sw.tap(); await page.waitForFunction(() => document.querySelector('#sky-bolts').getAttribute('aria-checked') === 'true'); await page.screenshot({ path: join(OUT, 'app-strikes.png') });
  must(await page.locator('#sky-storm [data-v="1"]').getAttribute('aria-pressed') === 'true', 'nothing to see them by'); await page.evaluate(() => window.__morph.closeSheets());
  const d = await page.evaluate(() => new Promise((ok) => { const m = window.__morph, t = performance.now(), n0 = m.renderer.storm?.strikes ?? 0; const f = () => { for (let i = 0; i < 6; i++) m.engine.tick(); if (m.renderer.openSky) m.renderer.openSky.clock += 0.1; const s = m.debug().strikes, at = m.renderer.storm?.x; if (s.seq > 0 && m.renderer.storm?.strikes > n0 || performance.now() - t > 50000) ok({ ...s, at: Math.round(0.5 + at * 126), log: m.debug().logLength }); else requestAnimationFrame(f); }; f(); }));
  must(d.seq > 0 && d.at === d.x && d.log >= 1, JSON.stringify(d)); await page.locator('#sky-btn').tap(); await page.waitForTimeout(450); await sw.scrollIntoViewIfNeeded(); await sw.tap(); await page.waitForFunction(() => window.__morph.debug().strikes.bolts === 0); await page.evaluate(() => window.__morph.closeSheets()); return d;
});
await check('Classic draws the weather', async () => {
  const d = await page.evaluate(async () => { const m = window.__morph; m.loadExperiment('snowfield', 1); for (let i = 0; i < 400; i++) m.engine.tick(); m.playing = false; m.switchRenderer('classic', false); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const c = m.renderer.off.getContext('2d').getImageData(0, 0, 128, 176).data; let white = 0, snow = 0; const e = m.engine.world.ext.env; for (let i = 0; i < 128 * 176; i++) { if (e.snow[i] > 40000) snow++; if (c[i * 4] > 130 && c[i * 4 + 2] > 140) white++; } return { white, snow }; });
  await page.screenshot({ path: join(OUT, 'app-classic-weather.png') }); must(d.white > d.snow * 0.5 && d.snow > 50, JSON.stringify(d)); await page.evaluate(() => { window.__morph.switchRenderer('engine', false); window.__morph.playing = true; }); return d;
});
part = 'matter';
await check('the picker lists the emergence scenes; each runs, tells what it does and keeps every count exact', async () => {
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); await page.locator('#life-cards').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-picker-matter.png') });
  const ids = await page.$$eval('#life-cards .card', (a) => a.map((e) => e.dataset.exp)); await page.locator('#scrim').tap({ position: { x: 200, y: 30 } }); await page.waitForTimeout(300); const lines = [];
  for (const id of ids) { await pick(id); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 40); const d = await dbg(); must(d.experiment === id && d.water?.exact && d.life?.exact && (!d.plants || d.plants.exact), `${id} ${JSON.stringify([d.water, d.plants, d.life])}`); must(await page.locator('#life-btn').isVisible(), 'no button'); lines.push(await page.locator('#life-line').textContent()); }
  must(ids.length === 8 && lines.every((l) => l.length > 3), lines.join('|')); await pick('pond'); must(!(await page.locator('#life-btn').isVisible()), 'button in a scene without the layer'); return { lines };
});
await check('a wall drawn by touch is structure, a cut stays cut, and the load shows when asked for', async () => {
  await pick('span'); await low(); await page.locator('#play-btn').tap(); await settle(); const a = await dbg();
  await page.locator('.chip[data-mat="1"]').scrollIntoViewIfNeeded(); await page.locator('.chip[data-mat="1"]').tap(); await drag([css(a.rect, 40, 88), css(a.rect, 60, 88), css(a.rect, 80, 88)]);
  const b = await dbg(); must(b.life.built > a.life.built + 20 && b.life.exact, `${a.life.built} ${b.life.built}`);
  await page.locator('[data-tool="cut"]').tap(); await drag([css(a.rect, 56, 88), css(a.rect, 60, 90)]); const c = await dbg(); must(c.life.built < b.life.built && c.life.exact, 'not cut');
  await page.locator('#life-btn').tap(); await page.waitForTimeout(450); await page.locator('#life-load').tap(); must(await page.evaluate(() => window.__morph.renderer.load14), 'load not shown'); await page.screenshot({ path: join(OUT, 'app-matter.png') });
  await page.evaluate(() => window.__morph.closeSheets()); await page.locator('#play-btn').tap(); await page.waitForFunction((t) => window.__morph.debug().tick > t + 60, a.tick); await page.screenshot({ path: join(OUT, 'app-load.png') });
  await page.locator('#life-btn').tap(); await page.waitForTimeout(450); await page.locator('#life-load').tap(); await page.evaluate(() => window.__morph.closeSheets()); await page.waitForTimeout(300); return { built: [a.life.built, b.life.built, c.life.built] };
});
await check('own rules: example, edit, add, remove, and a part switched off all go in the log', async () => {
  await pick('bench'); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 20); const a = await dbg();
  const rules = () => page.evaluate(() => window.__morph.engine.world.ext.life.custom.map((r) => ({ ...r })));
  await page.locator('#life-btn').tap(); await page.waitForTimeout(450); await page.screenshot({ path: join(OUT, 'app-rules.png') });
  await page.locator('#rule-clear').tap(); await page.waitForFunction(() => window.__morph.engine.world.ext.life.custom.length === 0); await page.locator('#rule-add').tap(); await page.waitForFunction(() => document.querySelectorAll('#rule-list .rule').length === 1);
  await page.locator('#rule-list select[name="to"]').selectOption('1'); await page.waitForFunction(() => window.__morph.engine.world.ext.life.custom[0].to === 1);
  await page.locator('[data-preset="1"]').tap(); await page.waitForFunction(() => document.querySelectorAll('#rule-list .rule').length === window.__morph.engine.world.ext.life.custom.length && window.__morph.engine.world.ext.life.custom[0].to !== 1);
  const n = (await rules()).length; await page.locator('#rule-list [data-del="0"]').tap(); await page.waitForFunction((n) => document.querySelectorAll('#rule-list .rule').length === n - 1, n);
  const sw = page.locator('#life-sheet [data-part="256"]'); await sw.scrollIntoViewIfNeeded(); await sw.tap(); await page.waitForFunction(() => !(window.__morph.engine.world.ext.life.rules & 256)); await page.waitForFunction(() => document.querySelector('#life-sheet [data-part="256"]').getAttribute('aria-checked') === 'false'); await page.screenshot({ path: join(OUT, 'app-matter-parts.png') });
  await page.evaluate(() => window.__morph.closeSheets()); const d = await dbg(); must(d.logLength >= a.logLength + 6 && d.life.exact && d.water.exact, JSON.stringify([a.logLength, d.logLength])); return { rules: n, log: d.logLength - a.logLength };
});
await check('a run with built walls and own rules replays to the same state and comes back from its save', async () => {
  await page.evaluate(() => { const m = window.__morph; m.loadExperiment('city', 1); m.playing = false; m.engine.queue({ k: 'rules', rules: [{ a: 2, b: 7, when: 0, odds: 1, to: 3, bto: 7 }] }); m.engine.queue({ k: 'life', key: 'rule', value: 256 }); for (let i = 0; i < 240; i++) { if (i === 90) m.engine.queue({ k: 'brush', tool: 'cut', x: 48, y: 128, r: 5 }); if (i === 120) m.engine.queue({ k: 'brush', tool: 'draw', mat: 1, x: 30, y: 100, r: 3 }); m.engine.tick(); } });
  await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); }); await page.waitForFunction(() => window.__morphLastReplay, null, { timeout: 120000 }); const r = await page.evaluate(() => window.__morphLastReplay); must(r.ok, `${r.got} ${r.expected}`);
  const s = await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.engine.flush(); m.dirty = true; await m.autosave(); return { h: m.engine.hash(), t: m.engine.world.tick }; });
  await page.reload(); await page.waitForFunction(() => window.__morph?.engine?.experimentId === 'city'); await page.evaluate(() => { window.__morph.playing = false; }); await low();
  const b = await page.evaluate(async () => { const m = window.__morph; await m.loadSlot('autosave'); m.playing = false; return { h: m.engine.hash(), t: m.engine.world.tick }; }); must(b.t === s.t && b.h === s.h, JSON.stringify([s, b])); return b;
});
await check('Classic draws cracks and threads', async () => {
  const d = await page.evaluate(async () => { const m = window.__morph; const grab = async () => { m.playing = false; m.switchRenderer('classic', false); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return m.renderer.off.getContext('2d').getImageData(0, 0, 128, 176).data; }; m.loadExperiment('threads', 1); for (let i = 0; i < 900; i++) m.engine.tick(); const l = m.engine.world.ext.life; const c = await grab(); let t = 0, pale = 0; for (let i = 0; i < 128 * 176; i++) if (Math.max(l.toRich[i], l.toNeed[i]) > 2600 && m.engine.world.type[i] === 2) { t++; if (c[i * 4] > 150 && c[i * 4 + 2] > 100) pale++; } return { t, pale }; });
  await page.screenshot({ path: join(OUT, 'app-classic-matter.png') }); must(d.t > 100 && d.pale > d.t * 0.8, JSON.stringify(d)); await page.evaluate(() => { window.__morph.switchRenderer('engine', false); window.__morph.playing = true; }); return d;
});
part = 'water';
await check('works offline from its own cache', async () => {
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForFunction(() => !!navigator.serviceWorker.controller); const keys = await page.evaluate(() => caches.keys()); must(keys.every((k) => k.startsWith('morph-v14-')), keys.join());
  await ctx.setOffline(true); await page.reload(); await ready(); await ctx.setOffline(false); return { keys };
});
await check('in Classic every benchmark button is off and the menu says why; Engine brings them back', async () => {
  const see = (r) => page.evaluate(async (r) => { const m = window.__morph; m.switchRenderer(r, false); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); m.syncMenu(); return { off: ['bench', 'bench8', 'bench9', 'bench10', 'bench11', 'bench12', 'prof8', 'soup8', 'sus8'].filter((b) => document.querySelector(`#${b}-btn`).disabled), dim: Number(getComputedStyle(document.querySelector('#bench11-btn')).opacity), note: document.querySelector('#bench-note').hidden ? '' : document.querySelector('#bench-note').textContent }; }, r);
  await page.locator('#menu-btn').tap(); await page.waitForTimeout(400);
  const c = await see('classic'); await page.locator('#bench-note').scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'app-classic-menu.png') });
  const e = await see('engine'); await page.evaluate(() => window.__morph.closeSheets());
  must(c.off.length === 9 && c.dim < 0.5 && e.dim === 1 && /Engine/.test(c.note) && !e.off.includes('bench11') && e.note === '', JSON.stringify({ c, e })); return { classic: c.off.length, engine: e.off };
});
await check('the water benchmark runs and restores the session', async () => {
  await low(); const t = await page.evaluate(() => { const m = window.__morph; const a = m.engine; return m.runBenchmark({ profile: true, wet11: true, settle: 200, measure: 900, scenes: [document.querySelector('#wet-cards .card').dataset.exp] }).then((x) => ({ x, same: m.engine === a })); });
  must(t.same && /water benchmark/.test(t.x), t.x); console.log(t.x); await page.screenshot({ path: join(OUT, 'app-bench.png') });
});
console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0);
