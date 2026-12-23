// v8 production-root rehearsal (local only; never touches the live site). A local copy of the gh-pages tree goes
// T0 (/morph/ = v7.0.4-exp.2, /morph/v8/ = the candidate preview) -> T1 (candidate promoted to the root, cache family
// morph-main-) -> T2 (git revert of T1). One phone profile follows it, served exactly from the working tree at each step.
// Checks: T1 takes over /morph/ online and offline; production starts on v8's defaults whatever the preview's settings
// are (settings migration); a save made under v7 resumes in v8 and back; T2 brings v7 back online and offline; previews
// untouched. Usage: node scripts/v8-promote.mjs <rehearsal-repo> <T0> <T1> <T2> [outDir=artifacts/v8/promote]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const repo = resolve(process.argv[2]); const [T0, T1, T2] = process.argv.slice(3, 6);
const OUT = resolve(process.argv[6] ?? 'artifacts/v8/promote'); mkdirSync(OUT, { recursive: true });
const go = (c) => execFileSync('git', ['-C', repo, 'checkout', '-q', c]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/')) return res.writeHead(404).end();
  let f = join(repo, p.slice('/morph/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(repo) || f.includes('/.git') || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4199, '127.0.0.1', r));
const O = 'http://127.0.0.1:4199';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v).slice(0, 700)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
const ready = (t = 180000) => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 10, null, { timeout: t });
const info = async () => { await page.waitForFunction(() => (document.getElementById('about')?.textContent ?? '').startsWith('v'), null, { timeout: 15000 }).catch(() => {}); return page.evaluate(() => ({ path: location.pathname, ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', ctl: navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : null, tick: window.__morph.engine.world.tick, exp: window.__morph.engine.experimentId })); };
const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };
const until = async (p, pre) => { let i; for (let k = 0; k < 6; k++) { await open(p); i = await info(); if (i.ver.startsWith(pre)) return i; await page.waitForTimeout(1500); } return i; };
const keys = () => page.evaluate(() => caches.keys());
const render = () => page.evaluate(() => { const r = window.__morph.renderer; return { fx: r.fx8, light: r.forceDensity === 1, quality: window.__morph.quality.mode, store: Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('morph.')).sort().map((k) => [k, localStorage.getItem(k).slice(0, 80)])) }; });
const save = async () => { await page.waitForTimeout(3000); await page.evaluate(() => window.__morph.autosave?.()); await page.waitForTimeout(600); const s = await page.evaluate(() => ({ tick: window.__morph.engine.world.tick, exp: window.__morph.engine.experimentId })); await page.goto('about:blank'); return s; };
const PREV = [['/morph/v7/', 'v7.0.0-rc.1'], ['/morph/v7-ebr/', 'v7.0.4-exp.2'], ['/morph/v8/', 'v8.2.15-rc.1']];

go(T0);
for (const [p] of PREV) await open(p);
// the preview's own settings, as a phone used for testing would have them: Fine mesh and lowered effect strengths
await open('/morph/v8/');
const prevFx = await page.evaluate(() => { const j = JSON.parse(localStorage.getItem('morph.v8.fx') || 'null') ?? { fx: 1839, s: [1, 1, 1, 0.7, 1, 1, 1, 1] }; j.s = j.s.map((v) => v * 0.5); j.fx = 1839 & ~64; localStorage.setItem('morph.v8.fx', JSON.stringify(j)); localStorage.setItem('morph.v8.mesh', 'fine'); return j; });
await open('/morph/'); await page.waitForTimeout(1000);
const k0 = await keys();
await check('R0 T0: /morph/ is v7.0.4-exp.2 under its own worker; the preview has Fine mesh and lowered effects saved', async () => { const i = await info(); assert(i.ver.startsWith('v7.0.4-exp.2') && i.ctl === '/morph/sw.js', JSON.stringify(i)); return { i, caches: k0, prevFx }; });
const mainV7 = k0.find((k) => k.startsWith('morph-main-'));
await page.evaluate(() => window.__morph.loadExperiment('fire-lattice', 7));
const s7 = await save();

go(T1);
const i1 = await until('/morph/', 'v8.2.15-rc.1');
await check('R1 T1 (promoted): /morph/ updates to v8.2.15-rc.1, its new morph-main- cache replaces v7\'s, previews\' caches kept', async () => {
  const k = await keys(); assert(i1.ver.startsWith('v8.2.15-rc.1') && i1.ctl === '/morph/sw.js', JSON.stringify(i1));
  assert(!k.includes(mainV7) && k.some((x) => x.startsWith('morph-main-') && x !== mainV7), k.join());
  assert(k0.filter((x) => !x.startsWith('morph-main-')).every((x) => k.includes(x)), 'a preview cache was lost: ' + k.join());
  return { i1, caches: k };
});
await check('R2 settings migration: production runs v8\'s defaults (all eight effects, Light mesh) although the preview saved Fine and lowered effects; quality mode carried from v7', async () => {
  const r = await render(); assert(r.fx === 1839 && r.light && r.quality === 'auto', JSON.stringify(r));
  const s = await page.evaluate(() => window.__morph.renderer.fx8s ?? null); return { ...r, strengths: s };
});
await check('R3 the save written under v7 resumes in v8 (same scene, tick not behind)', async () => { assert(i1.exp === s7.exp && i1.tick >= s7.tick, JSON.stringify({ s7, now: i1 })); return { s7, resumedAt: i1.tick }; });
// change a production setting, then check the preview kept its own
await page.evaluate(() => { localStorage.setItem('morph.main.v8.mesh', 'fine'); });
await open('/morph/v8/');
await check('R4 the preview keeps its own settings (Fine, lowered effects) next to production', async () => { const r = await render(); assert(r.fx === (1839 & ~64) && !r.light, JSON.stringify(r)); return r; });
await open('/morph/'); await page.evaluate(() => { localStorage.removeItem('morph.main.v8.mesh'); });
await ctx.setOffline(true);
await page.goto(O + '/morph/'); await ready();
await check('R5 /morph/ (v8) opens offline and runs', async () => { const i = await info(); const t0 = i.tick; await page.evaluate(() => { window.__morph.playing = true; }); await page.waitForFunction((t) => window.__morph.engine.world.tick > t + 5, t0, { timeout: 60000 }).catch(() => {}); const t1 = await page.evaluate(() => window.__morph.engine.world.tick); assert(i.ver.startsWith('v8.2.15-rc.1') && t1 > t0, JSON.stringify({ i, t1 })); return { i, t1 }; });
await ctx.setOffline(false);
await page.evaluate(() => window.__morph.loadExperiment('avalanche', 3));
const s8 = await save();

go(T2);
const i2 = await until('/morph/', 'v7.0.4-exp.2');
await check('R6 T2 (reverted): /morph/ goes back to v7.0.4-exp.2, its original cache returns, the v8 root cache is removed', async () => {
  const k = await keys(); assert(i2.ver.startsWith('v7.0.4-exp.2') && i2.ctl === '/morph/sw.js', JSON.stringify(i2));
  assert(k.includes(mainV7) && k.filter((x) => x.startsWith('morph-main-')).length === 1, k.join());
  return { i2, caches: k };
});
await check('R7 the save written under v8 resumes in v7 (same scene, tick not behind)', async () => { assert(i2.exp === s8.exp && i2.tick >= s8.tick, JSON.stringify({ s8, now: i2 })); return { s8, resumedAt: i2.tick }; });
for (const [p, ver] of PREV) { await open(p); await check(`R8 ${p} untouched through promote and revert (${ver})`, async () => { const i = await info(); assert(i.ver.startsWith(ver) && i.ctl === p + 'sw.js', JSON.stringify(i)); return i; }); }
await ctx.setOffline(true);
await page.goto(O + '/morph/'); await ready();
await check('R9 /morph/ (v7) opens offline after the rollback', async () => { const i = await info(); assert(i.ver.startsWith('v7.0.4-exp.2'), JSON.stringify(i)); return i; });
await ctx.setOffline(false);
await check('R10 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
console.log(`promote rehearsal: ${results.filter((r) => r.pass).length}/${results.length} pass`);
writeFileSync(join(OUT, 'promote-rehearsal.json'), JSON.stringify({ note: 'Local rehearsal on a copy of the gh-pages tree; nothing pushed. T0/T1/T2 = preview staged / promoted / reverted.', T0, T1, T2, results }, null, 1));
await browser.close(); srv.close();
