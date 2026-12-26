// v10 checks in the real app (EMU). Part "app": menu, saved settings, switching while running, lost context, benchmark.
// Part "site": /morph/v10/ beside production, v8 and v9, online and offline.
// Usage: node scripts/v10-check.mjs app <dist> | node scripts/v10-check.mjs site <gh-pages-tree with v10/> ; env VER, REL (default 9)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const PART = process.argv[2], DIR = resolve(process.argv[3]), VER = process.env.VER, BASE = PART === 'site' ? '/morph/' : '/morph/v10/';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (!p.startsWith(BASE)) return s.writeHead(404).end(); let f = join(DIR, p.slice(BASE.length)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const O = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const page = await ctx.newPage(); const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.setDefaultTimeout(120000);
const res = []; const check = (n, ok, v) => { res.push(!!ok); console.log(ok ? 'PASS' : 'FAIL', n, JSON.stringify(v)); };
const ready = () => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5);
const ver = async () => { await page.waitForFunction(() => (document.getElementById('about')?.textContent ?? '').startsWith('v'), null, { timeout: 20000 }).catch(() => {}); return page.evaluate(() => document.getElementById('about')?.textContent?.split(' ')[0]); };
const st = () => page.evaluate(() => { const r = window.__morph.renderer; return { fx10: r.fx10, on: r.fx10On, built: r.fx10Built, s: Array.from(r.s10, (x) => +x.toFixed(2)), fx9: r.fx9, fx8: r.fx8, err: r.gl.getError() }; });
const frames = (n) => page.evaluate((n) => new Promise((ok) => { let k = 0; const f = () => (++k > n ? ok(k) : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const ALL = 455, P3 = 256, LEAN = 512; // v10.10: the three ray parts (8, 16, 32) are off until chosen; 512 = drawn the cheaper way
if (PART === 'app') {
  await page.goto(O + BASE); await ready(); let s = await st();
  check('V1 fresh start: every part on, one set of shaders built', s.fx10 === ALL && s.on === (ALL & ~P3 | LEAN) && s.err === 0 && (await page.evaluate(() => window.__morph.renderer.progSets.size)) === 1, s);
  const h0 = await page.evaluate(() => { const m = window.__morph; const e = m.engine; const a = e.hash(); const b = e.replay(); return [a, b ? 1 : 0]; });
  await page.evaluate(() => window.__morph.syncMenu?.()); 
  const dis = await page.evaluate(() => ({ p3: document.getElementById('fx10-256').disabled, note: document.getElementById('fx10v-256').textContent }));
  check('V2 wide colour says that it needs a wide-colour screen', dis.p3 && /wide-colour screen/.test(dis.note), dis);
  await page.evaluate(() => document.getElementById('fx10-all').click()); await page.waitForFunction(() => window.__morph.renderer.fx10Built === 0); await frames(2); s = await st();
  check('V3 the master switch turns every part off', s.fx10 === 0 && s.on === 0 && s.err === 0, s);
  await page.reload(); await ready(); s = await st(); check('V4 all off is remembered', s.fx10 === 0, s);
  // on again while the simulation runs: the old picture keeps drawing until the new shaders are ready
  const sw = await page.evaluate(() => new Promise((ok) => { const r = window.__morph.renderer; document.getElementById('fx10-all').click(); let old = 0; const f = () => { if (r.fx10Built !== 0) return ok({ framesOnOldSet: old }); old++; requestAnimationFrame(f); }; requestAnimationFrame(f); }));
  await frames(3); s = await st(); check('V5 parts come on in the background, no GL error', s.on === (ALL & ~P3 | LEAN) && s.err === 0, { ...sw, ...s });
  await page.evaluate(() => { document.getElementById('fx10-4').click(); const e = document.getElementById('fx10s-2'); e.value = '40'; e.dispatchEvent(new Event('input')); });
  await page.waitForFunction(() => !(window.__morph.renderer.fx10Built & 4)); await page.reload(); await ready(); s = await st();
  check('V6 one part off and one strength are remembered', s.fx10 === (ALL & ~4) && s.s[0] === 0.4, s);
  const v8off = await page.evaluate(() => { const r = window.__morph.renderer; const k = r.fx8; r.fx8 = 0; const a = r.fx10On; r.fx8 = k; return a; }); check('V7 with v8 lighting off no v10 part runs', v8off === 0, v8off);
  const lost = await page.evaluate(() => new Promise((ok) => { const r = window.__morph.renderer, x = r.gl.getExtension('WEBGL_lose_context'); if (!x) return ok({ skipped: 1 }); x.loseContext(); setTimeout(() => { x.restoreContext(); setTimeout(() => ok({ lost: r.lost, built: r.fx10Built, err: r.gl.getError() }), 25000); }, 500); }));
  check('V8 a lost graphics context comes back with the same parts', lost.skipped || (!lost.lost && lost.built === ((ALL & ~4 & ~(128 | 256 | 64)) | LEAN) && lost.err === 0), lost);
  const h1 = await page.evaluate(() => { const m = window.__morph, e = m.engine; m.playing = false; const w = e.replay(); const a = e.hash(); const cur = e.world; e.world = w; const b = e.hash(); e.world = cur; m.playing = true; return { a, b }; });
  check('V9 drawing never touches the simulation: replay gives the live hash', h1.a === h1.b, h1);
  const shed = await page.evaluate(() => { const r = window.__morph.renderer; const q = r.quality; r.off7.add('lean10'); r.ebrOn = false; q.shed = 2; for (let i = 0; i < 6; i++) r.easeShed10(0.1); const a = Array.from(r.eff10); q.shed = 0; for (let i = 0; i < 6; i++) r.easeShed10(0.1); return { a, b: Array.from(r.eff10, (x) => +x.toFixed(2)) }; });
  check('V10 the shed list takes four strengths to 0 and back', [2, 3, 4, 5].every((i) => shed.a[i] === 0) && shed.b[2] > 0.99 && shed.a[1] === 1, shed);
  const settle = await page.evaluate(() => { const m = window.__morph, r = m.renderer, D = r.draw.bind(r); m.playing = false; r.draw = () => {}; r.syncBuild = true; r.fx10 = 511; r.skip.add('particles'); const w = m.engine.world, a = r.vs.update, b = r.dyn6.update; D(w, 1, 0); r.vs.update = () => false; r.dyn6.update = () => {}; r.ebrOn = false; r.invalidate7(); const t = r.time, d = []; let p = null; for (let i = 0; i < 9; i++) { r.time = t; D(w, 1, 0); const f = r.readFrame(); if (p) { let mx = 0, n = 0; for (let k = 0; k < f.length; k++) { const e = Math.abs(f[k] - p[k]); if (e > mx) mx = e; if (e > 2) n++; } d.push([mx, n]); } p = f.slice(); } r.vs.update = a; r.dyn6.update = b; r.draw = D; r.skip.delete('particles'); m.playing = true; return { perFrame: d, values: p.length }; });
  check('V12 a still view settles: after eight frames under 0.01% of the values still move by more than 2', settle.perFrame.at(-1)[1] < settle.values * 1e-4, settle);
  if (!process.env.NOBENCH) {
    const before = (await st()).fx10; const text = await page.evaluate(() => window.__morph.runBenchmark({ v10: true, settle: 1500, measure: 5000, scenes: ['healing-bridge'] }));
    check('V11 v10 benchmark: five columns, parts named, settings restored', /v10 rendering benchmark/.test(text) && /v9 High .*v10 High .*old v10 High .*old v10 Auto .*v10 Auto/.test(text) && /v10 parts \d+ \(Physical materials/.test(text) && (await st()).fx10 === before, text.split('\n').filter((l) => /v10 parts|Scene|Bridge/.test(l)));
  }
} else {
  const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };
  const vers = {}; for (const p of ['/morph/', '/morph/v9/']) { await open(p); vers[p] = await ver(); }
  const before = await page.evaluate(() => caches.keys());
  await open('/morph/v10/'); await page.reload(); await ready(); const v = await ver();
  const k = await page.evaluate(() => caches.keys()); const s = await st();
  check('S1 /morph/v10/ opens under its own worker with every part on', v === VER && s.fx10 === ALL, { v, fx10: s.fx10 });
  check('S2 one more cache family, the others untouched', before.every((x) => k.includes(x)) && k.filter((x) => x.startsWith('morph-v10-')).length === 1, k);
  await page.evaluate(() => { document.getElementById('fx10-1').click(); });
  const keys = await page.evaluate(() => Object.keys(localStorage).filter((x) => x.includes('v10'))); check('S3 v10 settings under morph.v10p. only', keys.length > 0 && keys.every((x) => x.startsWith('morph.v10p.')), keys);
  for (const p of ['/morph/', '/morph/v9/']) { await open(p); const n = await ver(); const has = await page.evaluate(() => 'fx10' in window.__morph.renderer); check(`S4 ${p} still its own build, no v10 code`, n === vers[p] && !has, n); }
  await ctx.setOffline(true); for (const p of ['/morph/v10/', '/morph/v9/', '/morph/']) { await page.goto(O + p); await ready(); check(`S5 ${p} opens offline`, true, await ver()); } await ctx.setOffline(false);
}
check('no page errors', errors.length === 0, errors.slice(0, 5));
console.log(`v10 check ${PART}: ${res.filter(Boolean).length}/${res.length} passed`); setTimeout(() => process.exit(res.every(Boolean) ? 0 : 1), 100);
