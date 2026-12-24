// v8.2.15-rc.1: Touch test (EMU, on the cheap Classic renderer so the emulator draws fast enough to time a 70 ms wait). Quick taps and held touches give a full report; a held touch shows matter later than the
// dent (the 30 ms pinch wait since rc.2), a quick tap does not; Last touch test reads the saved run; the tool is restored.
// Usage: node scripts/v8-touch-check.mjs <dist> [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = Number(process.argv[3] || 4471);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, serviceWorkers: 'block' })).newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const res = []; const check = (name, ok, info) => { res.push({ name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(info).slice(0, 900)); };
await p.goto(`http://127.0.0.1:${PORT}/?renderer=classic`); await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 3, null, { timeout: 120000 });
const cdp = await p.context().newCDPSession(p);
const box = await p.locator('canvas').first().boundingBox();
const at = (k) => ({ x: Math.round(box.x + box.width * (0.3 + 0.04 * (k % 10))), y: Math.round(box.y + box.height * (0.45 + 0.02 * Math.floor(k / 10))) });
const touch = async (pt, holdMs) => {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pt.x, y: pt.y }] });
  await p.waitForTimeout(holdMs);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  // the emulator draws slowly: wait for this tap to be measured before the next (on a phone a second apart is plenty)
  await p.waitForFunction(() => !window.__morph.tt || !window.__morph.tt.cur, null, { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(120);
};
const runTest = async (holdMs) => {
  await p.evaluate(() => { document.querySelectorAll('.sheet.open').forEach((s) => s.classList.remove('open')); window.__morph.tool = 'push'; window.__morph.startTouchTest(); });
  for (let k = 0; k < 20; k++) await touch(at(k), holdMs);
  await p.waitForTimeout(400);
  return p.evaluate(() => ({ text: document.getElementById('bench-out').textContent, tool: window.__morph.tool, saved: JSON.parse(localStorage.getItem('morph.v8.touch') || 'null'), on: !!window.__morph.tt }));
};
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
await p.evaluate(() => { window.__morph.loadExperiment('avalanche', 1); window.__morph.setQuality(0); });
await p.waitForTimeout(1500);
const iv = await p.evaluate(async () => { const t = []; let l = 0; await new Promise((r) => { const f = (n) => { if (l) t.push(n - l); l = n; if (t.length < 20) requestAnimationFrame(f); else r(); }; requestAnimationFrame(f); }); return t.sort((a, b) => a - b)[10]; });
console.log('emulator frame interval median', iv, 'ms');
const held = await runTest(160);

check('T1 the touch test ends after 20 taps with both readings and per-tap times, and restores the tool', !held.on && /touch test/.test(held.text) && /First visual response .*p50 \d+ ms/.test(held.text) && /Matter appears .*p50 \d+ ms/.test(held.text) && (held.text.match(/\d+\/\d+/g) || []).length >= 20 && held.tool === 'push', { head: held.text.split('\n').slice(0, 5), tool: held.tool });
const dv = held.saved.mat.map((m, i) => m - held.saved.vis[i]);
check('T2 held touches (160 ms): matter appears at least 20 ms after the dent (the 30 ms pinch wait), never before it', held.saved.vis.length === 20 && med(dv) >= 20 && dv.every((d) => d >= 0), { vis: med(held.saved.vis), mat: med(held.saved.mat), gapMedian: med(dv) });
const quick = await runTest(20);
const dq = quick.saved.mat.map((m, i) => m - quick.saved.vis[i]);
// the emulator delivers synthetic touch events late (a 20 ms lift can arrive after the 70 ms wait), so only the ordering is checked
check('T3 quick taps (20 ms): matter follows the dent sooner than with held touches, never before it', quick.saved.vis.length === 20 && med(dq) < med(dv) && dq.every((d) => d >= 0), { vis: med(quick.saved.vis), mat: med(quick.saved.mat), gapMedian: med(dq), heldGapMedian: med(dv) });
await p.reload(); await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 3, null, { timeout: 120000 });
const last = await p.evaluate(() => window.__morph.showLastTouch());
check('T4 Last touch test shows the saved run after a reload', last.split('\n')[0] === quick.text.split('\n')[0] && /Matter appears/.test(last), { head: last.split('\n')[0] });
const keys = await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('morph.')).sort());
check('T5 at an address other than /morph/ the settings keep their names (morph.v8.*)', keys.includes('morph.v8.touch') && !keys.some((k) => k.startsWith('morph.main.')), keys);
// v8.2.15-rc.2: a pinch whose second finger lands within the 30 ms wait leaves no matter
const pinch = async (lagMs) => {
  await p.evaluate(() => { const a = window.__morph; a.loadExperiment('avalanche', 1); a.playing = false; a.syncControls(); a.renderer.view.camera.reset?.(); });
  await p.waitForTimeout(300);
  const l0 = await p.evaluate(() => window.__morph.engine.log.length + window.__morph.engine.pending.length);
  const c = at(4);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x - 30, y: c.y, id: 1 }] });
  if (lagMs) await p.waitForTimeout(lagMs);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x - 30, y: c.y, id: 1 }, { x: c.x + 30, y: c.y, id: 2 }] });
  for (let k = 1; k <= 6; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x - 30 - k * 8, y: c.y, id: 1 }, { x: c.x + 30 + k * 8, y: c.y, id: 2 }] }); await p.waitForTimeout(16); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await p.waitForTimeout(200);
  return (await p.evaluate(() => window.__morph.engine.log.length + window.__morph.engine.pending.length)) - l0;
};
const p0 = await pinch(0); const p10 = await pinch(10);
check('T7 a pinch with both fingers together, or the second 10 ms later, places no matter', p0 === 0 && p10 === 0, { together: p0, lag10: p10 });
check('T6 no page errors', errs.length === 0, errs);
writeFileSync('artifacts/v8/touch-check.json', JSON.stringify(res, null, 1));
console.log(`touch check: ${res.filter((x) => x.ok).length}/${res.length} passed`);
await b.close(); srv.close();
