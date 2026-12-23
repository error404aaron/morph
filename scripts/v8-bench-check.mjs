// Checks the in-app benchmark end to end on a short run (SwiftShader; the numbers are not device numbers):
// runs it, checks the results sheet, and checks the person's session (experiment, tick, hash, settings) comes back.
// Usage: node scripts/v7-bench-check.mjs <dist> [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2] ?? 'dist'); const PORT = Number(process.argv[3] || 4351);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${PORT}/`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
const results = [];
const check = (name, ok, info) => { results.push({ name, ok: !!ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, info ?? ''); };
// the person's session: a different experiment, paused, quality Auto, dynamics on
const before = await page.evaluate(() => { const m = window.__morph; m.loadExperiment('avalanche', 7); for (let i = 0; i < 120; i++) m.engine.tick(); m.playing = false; m.syncControls(); const d = m.debug(); return { exp: d.experiment, tick: d.tick, hash: d.hash, mode: m.quality.mode, dyn: d.render.dynamics, v7: d.render.v7 }; });
const text = await page.evaluate(() => window.__morph.runBenchmark({ settle: 3000, measure: 9000, scenes: ['healing-bridge', 'fire-lattice'] }));
const after = await page.evaluate(() => { const m = window.__morph; const d = m.debug(); return { exp: d.experiment, tick: d.tick, hash: d.hash, mode: m.quality.mode, dyn: d.render.dynamics, v7: d.render.v7, playing: m.playing }; });
check('benchmark returns v7 High, v8 High and v8 Auto per scene', /Healing Bridge/.test(text) && /Fire Lattice/.test(text) && /Average fps: v7 High [0-9.]+, v8 High [0-9.]+, v8 Auto [0-9.]+/.test(text) && /(Low|Medium|High|Ultra)( [0-9]+%)?\s*$/m.test(text), text);
// v8.2.1: during the effects benchmark, sample what the renderer really does each run (held switches, buffer size)
await page.evaluate(() => { const m = window.__morph, r = m.renderer; window.__probe = []; const iv = setInterval(() => { if (!m.bench) return; window.__probe.push({ ebr: r.off7.has('ebr'), shed: r.off7.has('shed8'), shed8: r.shed8, scale: m.quality.scale, mode: m.quality.mode, dbg: r.dbg8, buf: r.stats().buffer.join('x'), fx: r.fx8 }); }, 250); window.__probeStop = () => clearInterval(iv); });
const off7Before = await page.evaluate(() => [...window.__morph.renderer.off7].sort().join(','));
const text8 = await page.evaluate(() => window.__morph.runBenchmark({ settle: 2000, measure: 4000, scenes: ['healing-bridge'], effects: true }));
const probe = await page.evaluate(() => { window.__probeStop(); return window.__probe; });
const fxAfter = await page.evaluate(() => window.__morph.renderer.fx8);
const off7After = await page.evaluate(() => [...window.__morph.renderer.off7].sort().join(','));
const scaleAfter = await page.evaluate(() => window.__morph.quality.scale);
check('Benchmark v8 effects returns v7 High, v8 High, v7 Auto, v8 Auto and v8 flat plate per scene, each run twice, with CPU time and the Auto levels; effects restored', /v8 effects benchmark/.test(text8) && /uncounted warm-up/.test(text8) && /Healing Bridge\s+[0-9.]+±[0-9.]+ \([0-9]+, [0-9.]+\)/.test(text8) && /Average fps: v7 High [0-9.]+, v8 High [0-9.]+, v7 Auto [0-9.]+, v8 Auto [0-9.]+, v8 flat plate [0-9.]+/.test(text8) && /Auto settled at: Self-Healing Bridge v7 \S+.* \/ v8 \S+/.test(text8) && fxAfter === 1839, text8 + ' fx ' + fxAfter);
const bufs = [...new Set(probe.map((p) => p.buf))];
check('fixed High runs hold resolution drop and shedding off; Auto runs run as in normal use; the flat plate run is test-only', probe.length > 10 && probe.filter((p) => p.mode !== 'auto').every((p) => p.ebr && p.shed && !p.shed8) && probe.some((p) => p.mode === 'auto' && !p.ebr && !p.shed) && probe.some((p) => p.dbg === 2) && probe.filter((p) => p.mode === 'auto').every((p) => p.dbg === 0), JSON.stringify({ n: probe.length, bufs, modes: [...new Set(probe.map((p) => p.mode + ':' + p.ebr + ':' + p.dbg))] }));
check('held switches and resolution are restored afterwards', off7After === off7Before && scaleAfter === 1, JSON.stringify({ off7Before, off7After, scaleAfter }));
await page.evaluate(() => { const m = window.__morph, r = m.renderer; window.__probeP = []; window.__probeD = []; const iv = setInterval(() => { if (!m.bench) return; window.__probeP.push([...r.skip].sort().join('+')); window.__probeD.push(r.dbg8); if (/warm-up/.test(document.querySelector('#bench-msg')?.textContent || '')) window.__probeW = true; }, 200); window.__probePStop = () => clearInterval(iv); });
// v8.2.12 (cycle 12): Auto runs wait for a held level; each Auto pass reports when it settled, and a pass that settled
// before the cap measured with no Auto step
{
  const m = [...text8.matchAll(/(v7|v8) (\S+(?: \d+%)?), settled after ((?:[0-9.]+ s|not settled in 20 s)(?: \/ (?:[0-9.]+ s|not settled in 20 s))*) \(steps while measuring ([0-9+]+)\)/g)];
  const passes = m.flatMap((x) => { const t = x[3].split(' / '), n = x[4].split('+').map(Number); return t.map((ti, i) => ({ path: x[1], level: x[2], t: ti, steps: n[i] })); });
  check('Auto runs wait until Auto holds one level (3 s, at most 20 s) and report settle time; a settled pass has no step while measuring', m.length === 2 && passes.length === 4 && passes.every((q) => q.t.startsWith('not') || q.steps === 0), passes);
}
// v8.2.13 (cycle 13): Replicator Soup profile, five columns, mirrored repeats, session restored afterwards
{
  const before = await page.evaluate(() => ({ playing: window.__morph.playing, skip: [...window.__morph.renderer.skip].join(), exp: window.__morph.engine.experimentId ?? '' }));
  const textS = await page.evaluate(() => window.__morph.runBenchmark({ profile: true, soup: true, scenes: ['replicator-soup'], settle: 800, measure: 2500 }));
  const after = await page.evaluate(() => ({ playing: window.__morph.playing, skip: [...window.__morph.renderer.skip].join(), exp: window.__morph.engine.experimentId ?? '' }));
  const row = /Replicator Soup\s+([0-9.]+±[0-9.]+ \([0-9.]+\)\s*\|\s*){8}[0-9.]+±[0-9.]+ \([0-9.]+\)/.test(textS);
  check('Profile Replicator Soup runs full frame, no cache redraw, no sim and no cache, half res, no surface, flat living, no cell pattern, no membrane and flat plate, twice each, and restores the session', /Replicator Soup profile/.test(textS) && /full frame\s+\| no cache redraw\s+\| no sim, no cache\s+\| half res\s+\| no surface\s+\| flat living\s+\| no cell pattern\s+\| no membrane\s+\| flat plate/.test(textS) && row && /saves ms/.test(textS) && !/Crystal Garden|Self-Healing Bridge/.test(textS) && JSON.stringify(before) === JSON.stringify(after), { textS, before, after });
}
const textP = await page.evaluate(() => window.__morph.runBenchmark({ profile: true, settle: 1000, measure: 5000, scenes: ['healing-bridge'] }));
const seenSkips = await page.evaluate(() => { window.__probePStop(); return [...new Set(window.__probeP)]; });
const seenDbg = await page.evaluate(() => [...new Set(window.__probeD)]);
const sawWarm = await page.evaluate(() => !!window.__probeW);
const afterP = await page.evaluate(() => ({ off7: [...window.__morph.renderer.off7].sort().join(','), skip: [...window.__morph.renderer.skip].sort().join(','), scale: window.__morph.quality.scale, fx: window.__morph.renderer.fx8, mesh: window.__morph.renderer.forceDensity ?? 'fine', dbg: window.__morph.renderer.dbg8 }));
check('Profile v8 frame runs its columns (flat living, no cell pattern, flat plate, half res, no surface), twice each, prints ms saved, and restores the renderer', /frame profile/.test(textP) && /Healing Bridge\s+[0-9.]+±[0-9.]+ \([0-9.]+\)/.test(textP) && /saves ms\s+[0-9.]+ ms frame/.test(textP) && ['surface'].every((k) => seenSkips.includes(k)) && /flat living/.test(textP) && /half res/.test(textP) && seenDbg.join() === '0,1,4,2' && afterP.dbg === 0 && sawWarm && /uncounted warm-up/.test(textP) && afterP.off7 === off7Before && afterP.skip === '' && afterP.scale === 1 && afterP.fx === 1839 && afterP.mesh === 1, textP + ' ' + JSON.stringify({ seenSkips, seenDbg, sawWarm, afterP }));
check('results sheet is open with the same text', await page.evaluate(() => document.getElementById('bench-sheet').classList.contains('open') && document.getElementById('bench-out').textContent.length > 100));
check('session restored (experiment, tick, hash, paused, quality mode, dynamics, v7 path)', before.exp === after.exp && before.tick === after.tick && before.hash === after.hash && before.mode === after.mode && before.dyn === after.dyn && before.v7 === true && after.v7 === true && after.playing === false, JSON.stringify({ before, after }));
mkdirSync('artifacts/v8', { recursive: true });
await page.screenshot({ path: 'artifacts/v8/bench-sheet.png' });
// dynamics switch in the menu
await page.evaluate(() => window.__morph.closeSheets());
const sw = await page.evaluate(() => { const m = window.__morph; m.openSheet('menu-sheet'); const b = document.getElementById('dyn-view'); const a = b.getAttribute('aria-checked'); b.click(); const c = b.getAttribute('aria-checked'); const d1 = m.debug().render.dynamics; b.click(); return { a, c, d1, d2: m.debug().render.dynamics, pref: localStorage.getItem('morph.v7.dynamics') }; });
check('Matter dynamics switch turns dynamics off and on and remembers it', sw.a === 'true' && sw.c === 'false' && sw.d1 === false && sw.d2 === true && sw.pref === '1', JSON.stringify(sw));
check('no page errors', errors.length === 0, errors.join('; '));
writeFileSync('artifacts/v8/bench-check.json', JSON.stringify({ results, text, text8, errors }, null, 1));
await browser.close(); srv.close();
process.exit(results.every((r) => r.ok) ? 0 : 1);
