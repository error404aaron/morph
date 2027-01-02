// v15 app check in Chromium: menu pages, scene editor, files, recovery. node scripts/v15-app-check.mjs <dist> <out dir> [menu|editor|files|recovery] [name part]
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { page, check, must, dbg, ready, low, settle, drag, css, pick, setPart, open, finish, OUT, URL0 } from './app-lib.mjs';
const tab = async (id) => { await page.locator('#menu-btn').tap(); await page.waitForTimeout(450); await page.locator(`#menu-tabs [data-page="${id}"]`).tap(); };
const shut = () => page.evaluate(() => window.__morph.closeSheets());
await open();
setPart('menu');
await check('the menu has five pages, each control on exactly one, and it opens where it was left', async () => {
  await tab('world'); const seen = {};
  for (const id of ['world', 'look', 'speed', 'files', 'checks']) { await page.locator(`#menu-tabs [data-page="${id}"]`).tap(); await page.waitForTimeout(100); seen[id] = await page.$$eval('#menu-sheet section button, #menu-sheet section input', (a) => a.filter((e) => e.offsetParent !== null).map((e) => e.id || e.dataset.q || e.dataset.r || e.dataset.g || e.textContent)); await page.screenshot({ path: join(OUT, `menu-${id}.png`) }); }
  const all = Object.values(seen).flat(), ids = all.filter((x) => /-|\d/.test(x)); must(new Set(ids).size === ids.length, 'twice'); must(all.length > 60, all.length);
  await shut(); await page.locator('#menu-btn').tap(); await page.waitForTimeout(400); must(await page.locator('#menu-tabs [data-page="checks"]').getAttribute('aria-selected') === 'true', 'forgot the page'); await shut();
  return Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, v.length]));
});
setPart('editor');
const spot = async (x, y) => css((await dbg()).rect, x, y);
await check('a scene is made by touch: shapes, soil, water, undo and redo, layers, name; it plays and replays', async () => {
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(400); await page.locator('#make-btn').scrollIntoViewIfNeeded(); await page.locator('#make-btn').tap(); await page.waitForTimeout(300); await low();
  must(await page.locator('#edit-bar').isVisible() && !(await page.locator('#play-btn').isVisible()), 'no edit bar');
  await page.locator('#ed-layers').tap(); await page.waitForTimeout(400); await page.screenshot({ path: join(OUT, 'editor-layers.png') }); for (const n of ['Plants', 'Weather', 'Structure']) await page.locator(`#layers-sheet [aria-label="${n}"]`).tap(); await shut(); await page.waitForTimeout(300);
  await page.locator('[data-extra="soil"]').tap(); await page.locator('[data-shape="box"]').tap(); await drag([await spot(4, 130), await spot(60, 150), await spot(124, 172)]); await page.waitForTimeout(250);
  await page.locator('[data-mat="4"]').tap().catch(() => 0); const wall = await page.evaluate(() => [...document.querySelectorAll('#mats [data-mat]')].map((b) => [b.dataset.mat, b.textContent])); await page.locator('#mats [data-mat]', { hasText: 'Wall' }).tap(); await page.locator('#ed-solid').tap(); await drag([await spot(20, 90), await spot(40, 110), await spot(50, 128)]); await page.waitForTimeout(250);
  await page.locator('[data-extra="erase"]').tap(); await page.locator('#ed-solid').tap(); await page.locator('[data-shape="oval"]').tap(); await drag([await spot(74, 124), await spot(90, 134), await spot(108, 144)]); await page.waitForTimeout(250);
  await page.locator('[data-pour="water"]').tap(); await page.locator('[data-shape="fill"]').tap(); await page.evaluate(() => { window.__morph.editor.shape = 'box'; }); await drag([await spot(80, 134), await spot(90, 138), await spot(102, 142)]); await page.waitForTimeout(250);
  await page.locator('[data-seed="3"]').tap(); await page.locator('[data-shape="line"]').tap(); await drag([await spot(56, 128), await spot(62, 128), await spot(70, 128)]); await page.waitForTimeout(250);
  const five = await page.evaluate(() => window.__morph.editor.recipe.ops.length); must(five === 5, `${five} strokes ${JSON.stringify(wall)}`);
  const h = (await dbg()).hash; await page.locator('#ed-undo').tap(); await page.waitForTimeout(150); const less = (await dbg()).hash; await page.locator('#ed-redo').tap(); await page.waitForTimeout(150); must((await dbg()).hash === h && less !== h, 'undo and redo');
  await page.screenshot({ path: join(OUT, 'editor.png') }); await page.locator('#ed-done').tap(); await page.waitForTimeout(400); await page.locator('#done-name').fill('Test garden'); await page.locator('#done-go').tap(); await page.waitForFunction(() => window.__morph.debug().experiment === 'custom' && window.__morph.debug().tick > 60);
  const d = await dbg(); must(d.water.exact && d.plants.exact && d.life.exact && (await page.locator('#exp-name').textContent()) === 'Test garden', JSON.stringify([d.water, d.plants]));
  await page.evaluate(() => { window.__morphLastReplay = null; window.__morph.startReplay(); }); await page.waitForFunction(() => window.__morphLastReplay); must((await page.evaluate(() => window.__morphLastReplay)).ok, 'replay'); await page.screenshot({ path: join(OUT, 'editor-plays.png') }); return { strokes: five, size: await page.evaluate(() => JSON.stringify(window.__morph.recipe).length) };
});
await check('it is in My scenes: played again it starts the same, edited it changes, start again brings it back, deleting asks', async () => {
  const first = async () => page.evaluate(() => { const m = window.__morph; m.playing = false; m.loadExperiment('custom', m.recipe.seed); return m.debug().hash; }); const a = await first();
  await pick('pond'); await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); const row = page.locator('#mine-list .slot', { hasText: 'Test garden' }); await row.scrollIntoViewIfNeeded(); await page.screenshot({ path: join(OUT, 'my-scenes.png') }); await row.locator('[data-act="open"]').tap(); await page.waitForFunction(() => window.__morph.debug().experiment === 'custom'); must(await first() === a, 'not the same start');
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); await row.scrollIntoViewIfNeeded(); await row.locator('[data-act="edit"]').tap(); await page.waitForTimeout(400); must(await page.locator('#edit-bar').isVisible(), 'not editing'); await page.locator('#ed-undo').tap(); await page.locator('#ed-cancel').tap(); await page.waitForTimeout(200); must(await first() === a && !(await page.locator('#edit-bar').isVisible()), 'cancel changed it');
  await page.locator('#exp-btn').tap(); await page.waitForTimeout(500); await row.scrollIntoViewIfNeeded(); await row.locator('[data-act="del"]').tap(); must(await row.count() === 1, 'gone at once'); await row.locator('[data-act="del"]').tap(); await page.waitForFunction(() => !document.querySelector('#mine-list .slot')); await shut();
});
setPart('files');
let bytes = null;
await check('a world goes out as a file and comes back the same', async () => {
  await pick('valley'); await low(); await page.waitForFunction(() => window.__morph.debug().tick > 40); await page.evaluate(() => { window.__morph.playing = false; }); await page.waitForTimeout(200); const h = (await dbg()).hash;
  await tab('files'); await page.waitForTimeout(200); await page.screenshot({ path: join(OUT, 'files.png') }); const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#export-btn').tap()]); const f = join(OUT, 'world.morph'); await dl.saveAs(f); bytes = readFileSync(f); must(/^MORPH-.*\.morph$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  await shut(); await pick('pond'); await tab('files'); await page.waitForTimeout(200); const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.locator('#import-btn').tap()]); await fc.setFiles(f); await page.waitForFunction(() => window.__morph.debug().experiment === 'valley'); must((await dbg()).hash === h, 'another world'); return { kb: Math.round(bytes.length / 1024), name: dl.suggestedFilename() };
});
await check('damaged and hostile files are refused and the running world is untouched', async () => {
  const good = JSON.parse(gunzipSync(bytes)), pack = (o) => gzipSync(Buffer.from(typeof o === 'string' ? o : JSON.stringify(o))), h = (await dbg()).hash;
  const list = { text: Buffer.from('hello'), cut: bytes.subarray(0, bytes.length >> 1), json: pack('{"format":'), other: pack({ format: 'x' }), hash: pack({ ...good, hash: '00000000' }), log: pack({ ...good, log: [{ k: 'brush', t: 0, tool: 'evil', x: 1, y: 1, r: 1 }] }), huge: pack({ ...good, log: [{ k: 'brush', t: 0, tool: 'draw', mat: 1, x: 1, y: 1, r: 1e9 }] }), future: pack({ ...good, version: 99 }), bomb: gzipSync(Buffer.alloc(120 << 20)) }, said = {};
  for (const [k, b] of Object.entries(list)) { said[k] = await page.evaluate(async (a) => { const m = window.__morph, ok = await m.importFile(new File([Uint8Array.from(atob(a), (c) => c.charCodeAt(0))], 'x.morph')); return [ok, document.querySelector('#toast').textContent]; }, b.toString('base64')); must(said[k][0] === false && said[k][1].length > 10, `${k} ${said[k]}`); }
  must((await dbg()).hash === h, 'world changed'); return said;
});
setPart('recovery');
await check('an autosave that is damaged is set aside and the one before it is opened', async () => {
  await pick('pond'); await page.waitForFunction(() => window.__morph.debug().tick > 30); await page.evaluate(async () => { const m = window.__morph; m.playing = false; m.dirty = true; await m.autosave(); const open = () => new Promise((ok) => { const r = indexedDB.open('morph-v15'); r.onsuccess = () => ok(r.result); }); const db = await open(), s = db.transaction('saves', 'readwrite').objectStore('saves'); s.get('autosave').onsuccess = (e) => { const r = e.target.result; s.put({ ...r, id: 'autosave-2' }); const b = r.bytes.slice(); b[200] ^= 255; s.put({ ...r, bytes: b }); }; await new Promise((ok) => setTimeout(ok, 300)); db.close(); window.__stay = m.engine.world.tick; m.dirty = false; });
  await page.reload(); await ready(); const d = await dbg(); must(d.experiment === 'pond', d.experiment); await low(); const ids = await page.evaluate(() => new Promise((ok) => { const r = indexedDB.open('morph-v15'); r.onsuccess = () => { r.result.transaction('saves').objectStore('saves').getAllKeys().onsuccess = (e) => ok(e.target.result); }; })); must(ids.some((i) => i.startsWith('aside-')), ids.join()); return { ids };
});
await check('two starts that did not come far open in safe mode, and the last world is one tap away', async () => {
  const key = await page.evaluate(() => Object.keys(localStorage).find((k) => k.endsWith('v15.boot'))); await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ fails: 2, at: Date.now(), v: document.querySelector('#about')?.textContent.match(/15[^ ]*/)?.[0] ?? '' })), key);
  await page.evaluate(() => { const m = window.__morph; m.playing = false; m.dirty = false; }); await page.reload(); await ready(); await page.waitForTimeout(300); await page.screenshot({ path: join(OUT, 'safe.png') }); must(await page.locator('#safe-sheet.open').count() === 1, `no safe mode, about ${await page.locator('#about').textContent()}`); must((await dbg()).render.kind !== 'engine', 'the full picture');
  await page.locator('#safe-go').tap(); await page.waitForFunction(() => window.__morph.debug().experiment === 'pond'); await page.reload(); await ready(); must(await page.locator('#safe-sheet.open').count() === 0, 'safe again');
});
finish();
