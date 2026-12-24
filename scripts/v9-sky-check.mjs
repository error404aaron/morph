// v9.1 sky checks (EMU): P21a one sky bake at start and none per frame; P21c draw calls and triangles unchanged with the
// sky on; P21g two frames of a still scene identical with the sky on. Usage: node scripts/v9-sky-check.mjs <dist> [out.json]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4401;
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
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const results = [];
const check = (name, pass, v) => { results.push({ name, pass, v }); console.log(pass ? 'PASS' : 'FAIL', name, JSON.stringify(v)); };
const frames = (n) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k < n ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); }), n);
await frames(20);
const b0 = await page.evaluate(() => window.__morph.renderer.sky9Bakes);
await frames(60);
const b1 = await page.evaluate(() => window.__morph.renderer.sky9Bakes);
check('S1 (P21a) one sky bake at start, none over 60 running frames', b0 === 1 && b1 === 1, { atStart: b0, after60: b1 });
const counts = await page.evaluate(() => {
  const m = window.__morph, r = m.renderer, w = m.engine.world;
  m.playing = false; m.syncControls(); r.skip.add('particles');
  const one = (fx9) => { r.fx9 = fx9; r.time = 5; r.draw(w, 1000, 0); r.draw(w, 1000, 0); const s = r.stats(); return { draws: s.draws, tris: s.triangles }; };
  const off = one(0), on = one(3);
  const h = (a) => { let x = 2166136261 >>> 0; for (let i = 0; i < a.length; i++) x = Math.imul(x ^ a[i], 16777619) >>> 0; return x; };
  // still frames in a scene that v8 draws exactly the same twice (crystal garden and avalanche vary by a few values run
  // to run with all eight v8 effects on, v8 CYCLES), for the sky off (control) and on
  m.loadExperiment('healing-bridge', 1); for (let i = 0; i < 300; i++) m.engine.tick();
  const w2 = m.engine.world; r.snap(); r.view.camera.reset(true);
  const vsU = r.vs.update, phU = r.dyn6?.update;
  const twice = (fx9) => { r.fx9 = fx9; r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.time = 5; r.draw(w2, 1000, 0); r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {}; r.invalidate7?.(); r.draw(w2, 1000, 0); const a = h(r.readFrame()); r.draw(w2, 1000, 0); const b = h(r.readFrame()); return a === b; };
  const ctl = twice(0), sky = twice(3), ter = twice(27);
  r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.skip.delete('particles');
  return { off, on, same: sky, control: ctl, terrain: ter };
});
check('S2 (P21c) draw calls and triangles unchanged with the sky on', counts.off.draws === counts.on.draws && counts.off.tris === counts.on.tris, counts);
check('S3 (P21g, P22d) a still scene draws the same frame twice with the sky on and with the terrain on (control: off)', counts.same && counts.control && counts.terrain, { sky: counts.same, terrain: counts.terrain, control: counts.control });
const t9 = await page.evaluate(() => {
  const m = window.__morph, r = m.renderer, w = m.engine.world;
  r.fx9 = 27; r.draw(w, 1000, 0); r.draw(w, 1000, 0);
  const bakes = r.ter9Bakes, normal = r.ter9Detail;
  r.ebrOn = true; r.draw(w, 1000, 0); const shed = r.ter9Detail; r.ebrOn = false; r.draw(w, 1000, 0);
  return { bakes, normal, shed, after: r.ter9Detail };
});
check('S5 (P22a) terrain textures baked once; terrain detail shed while early busy resolution is engaged', t9.bakes === 1 && t9.normal && !t9.shed && t9.after, t9);
check('S4 no page errors', errors.length === 0, errors);
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(results, null, 1));
console.log(`sky check: ${results.filter((x) => x.pass).length}/${results.length} passed`);
await browser.close(); srv.close();
process.exit(results.every((x) => x.pass) ? 0 : 1);
