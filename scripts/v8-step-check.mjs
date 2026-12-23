// v8 cycle 11: Auto resolution steps with v8 effects on draw into part of the level's buffers (no reallocation); all
// off (v7) still resizes. Also: the v8 ladder skips Medium 100%. EMU. Usage: node scripts/v8-step-check.mjs <dist> [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = Number(process.argv[3] || 4464);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const res = []; const check = (name, ok, info) => { res.push({ name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(info)); };
const probe = (fx, mode) => p.evaluate(([fx, mode]) => {
  const m = window.__morph, r = m.renderer, q = m.quality;
  m.loadExperiment('healing-bridge', 1); for (let i = 0; i < 200; i++) m.engine.tick();
  m.playing = false; m.syncControls(); r.fx8 = fx; r.v7 = true; m.setQuality(mode); r.off7.add('ebr');
  const w = m.engine.world; let now = 200000;
  const shot = () => { now += 16.7; r.draw(w, now, 16.7); const gl = r.gl; const px = new Uint8Array(4 * 64); gl.readPixels(Math.floor(r.canvas.width / 2) - 32, Math.floor(r.canvas.height / 2), 64, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); let s = 0; for (let i = 0; i < px.length; i += 4) s += px[i] + px[i + 1] + px[i + 2]; return s; };
  q.level = 2; q.scaleIdx = 0; shot(); shot();
  const a = { w: r.canvas.width, h: r.canvas.height, frac: r.sceneFrac, sub8: r.sub8, lum: shot() };
  q.scaleIdx = 2; shot();
  const c = { w: r.canvas.width, h: r.canvas.height, frac: r.sceneFrac, lum: shot() };
  q.scaleIdx = 0; shot(); r.off7.delete('ebr'); m.setQuality('auto');
  return { a, c, v8: q.v8 };
}, [fx, mode]);
const v8a = await probe(1839, 'auto');
check('S1 v8 Auto: High 80% keeps the canvas and draws into 80% of the scene target', v8a.a.sub8 && v8a.c.w === v8a.a.w && v8a.c.h === v8a.a.h && Math.abs(v8a.c.frac - 0.8) < 1e-6 && v8a.a.frac === 1, v8a);
check('S2 v8 Auto: the 80% frame still draws the scene (not black)', v8a.c.lum > 0.5 * v8a.a.lum && v8a.c.lum > 1000, { lum100: v8a.a.lum, lum80: v8a.c.lum });
const v7a = await probe(0, 'auto');
check('S3 all off (v7) Auto: High 80% resizes the canvas as before', !v7a.a.sub8 && v7a.c.w === Math.round(v7a.a.w * 0.8) && v7a.c.frac === 1 && v7a.v8 === false, v7a);
const v8f = await p.evaluate(() => { const m = window.__morph, r = m.renderer, q = m.quality; m.setQuality(2); q.forceScale = 0.5; r.fx8 = 1839; r.draw(m.engine.world, 300000, 16.7); const o = { w: r.canvas.width, sub8: r.sub8, frac: r.sceneFrac }; q.forceScale = undefined; m.setQuality('auto'); return o; });
check('S4 v8 fixed with a forced scale (benchmark half res) still resizes', !v8f.sub8 && v8f.w === 390 && v8f.frac === 1, v8f);
const lad = await p.evaluate(() => {
  const m = window.__morph, q = m.quality, r = m.renderer; r.fx8 = 1839; r.draw(m.engine.world, 400000, 16.7);
  const QC = q.constructor; const run = (v8) => { const c = new QC(2); c.fine = true; c.v8 = v8; c.setMode('auto', 0); let t = 0; const seen = []; while (t < 60000) { t += 50; if (c.sample(50, t)) seen.push(`${c.level}:${c.scaleIdx}`); } return seen.slice(0, 6); };
  return { v8: run(true), v7: run(false), live: q.v8 };
});
check('S5 v8 ladder skips Medium 100% (High 80% -> Medium 90%); v7 ladder unchanged; renderer sets v8 flag', lad.v8.slice(0, 5).join() === '2:1,2:2,1:1,1:2,0:0' && lad.v7.slice(0, 4).join() === '2:1,2:2,1:0,1:1' && lad.live === true, lad);
const fr = await p.evaluate(() => {
  const m = window.__morph, r = m.renderer, q = m.quality; m.setQuality('auto');
  const go = (fx) => { r.fx8 = fx; r.draw(m.engine.world, 500000, 16.7); const n0 = q.scenes8; q.thermal = true; m.loadExperiment('fire-lattice', 1); r.draw(m.engine.world, 500020, 16.7); r.draw(m.engine.world, 500040, 16.7); return { fired: q.scenes8 - n0, thermal: q.thermal }; };
  const v8 = go(1839); const v7 = go(0); r.fx8 = 1839; q.thermal = false; return { v8, v7 };
});
check('S7 v8 Auto restarts its heat rule on a scene change (hold lifted); all off (v7) keeps the old behaviour', fr.v8.fired === 1 && fr.v8.thermal === false && fr.v7.fired === 0 && fr.v7.thermal === true, fr);
check('S6 no page errors', errs.length === 0, errs);
writeFileSync('artifacts/v8/step-check.json', JSON.stringify(res, null, 1));
console.log(`step check: ${res.filter((x) => x.ok).length}/${res.length} passed`);
await b.close(); srv.close();
