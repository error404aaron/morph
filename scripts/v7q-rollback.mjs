// Rollback rehearsal (local only; never touches the live site): a local git copy of the gh-pages tree goes
// T0 (today: v6 at /morph/) -> T1 (a v7 candidate promoted to the root, cache family morph-main-) -> T2 (git revert of T1).
// One phone profile follows it, served exactly from the working tree at each step. Checks: T1 takes over /morph/,
// T2 brings v6 back online and offline, the save made under v7 resumes in v6, and the previews are untouched throughout.
// Usage: node scripts/v7q-rollback.mjs <rehearsal-repo> <T0> <T1> <T2> [outDir=artifacts/v7-qual]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const repo = resolve(process.argv[2]); const [T0, T1, T2] = process.argv.slice(3, 6);
const OUT = resolve(process.argv[6] ?? 'artifacts/v7-qual'); mkdirSync(OUT, { recursive: true });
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
await new Promise((r) => srv.listen(4198, '127.0.0.1', r));
const O = 'http://127.0.0.1:4198';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
const ready = (t = 300000) => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 10, null, { timeout: t });
const info = async () => { await page.waitForFunction(() => (document.getElementById('about')?.textContent ?? '').startsWith('v'), null, { timeout: 15000 }).catch(() => {}); return page.evaluate(() => ({ path: location.pathname, ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', ctl: navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : null, tick: window.__morph.engine.world.tick, exp: window.__morph.engine.experimentId })) };
const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };
// reload until the page reports the wanted version (a service worker update takes a reload or two)
const until = async (p, pre) => { let i = { ver: 'none' }; for (let k = 0; k < 6; k++) { try { await open(p); i = await info(); } catch (e) { console.log('retry', p, String(e.message ?? e).slice(0, 80)); continue; } if (i.ver.startsWith(pre)) return i; await page.waitForTimeout(1500); } return i; };
const keys = () => page.evaluate(() => caches.keys());
const PREV = [['/morph/v7/', 'v7.0.0-rc.1'], ['/morph/v7-b2a/', 'v7.0.3-exp.1'], ['/morph/v7-ebr/', 'v7.0.4-exp.1']];

go(T0);
for (const [p] of PREV) await open(p);
await open('/morph/'); await page.waitForTimeout(1000);
const k0 = await keys();
await check('R0 T0: /morph/ is v6 under its own worker', async () => { const i = await info(); assert(i.ver.startsWith('v6') && i.ctl === '/morph/sw.js', JSON.stringify(i)); return { i, caches: k0 }; });
const mainV6 = k0.find((k) => k.startsWith('morph-main-'));

go(T1);
const i1 = await until('/morph/', 'v7');
await check('R1 T1 (promoted): /morph/ updates to the v7 candidate, new morph-main- cache replaces the v6 one, previews\' caches kept', async () => {
  const k = await keys(); assert(i1.ver.startsWith('v7') && i1.ctl === '/morph/sw.js', JSON.stringify(i1));
  assert(!k.includes(mainV6) && k.some((x) => x.startsWith('morph-main-') && x !== mainV6), k.join());
  assert(k0.filter((x) => !x.startsWith('morph-main-')).every((x) => k.includes(x)), 'a preview cache was lost: ' + k.join());
  return { i1, caches: k };
});
// play a little under v7 so it writes a save, then leave the page (pagehide saves)
await page.waitForTimeout(4000); await page.evaluate(() => window.__morph.autosave?.()); await page.waitForTimeout(500);
const savedTick = await page.evaluate(() => window.__morph.engine.world.tick); const savedExp = await page.evaluate(() => window.__morph.engine.experimentId);
await page.goto('about:blank');

go(T2);
const i2 = await until('/morph/', 'v6');
await check('R2 T2 (reverted): /morph/ goes back to v6, its original cache family returns, the v7 root cache is removed', async () => {
  const k = await keys(); assert(i2.ver.startsWith('v6') && i2.ctl === '/morph/sw.js', JSON.stringify(i2));
  assert(k.includes(mainV6) && k.filter((x) => x.startsWith('morph-main-')).length === 1, k.join());
  return { i2, caches: k };
});
await check('R3 the save written under v7 resumes in v6 (same scene, tick not behind)', async () => { assert(i2.exp === savedExp && i2.tick >= savedTick, JSON.stringify({ savedExp, savedTick, now: i2 })); return { savedExp, savedTick, resumedAt: i2.tick }; });
for (const [p, ver] of PREV) { await open(p); await check(`R4 ${p} untouched through promote and revert (${ver})`, async () => { const i = await info(); assert(i.ver.startsWith(ver) && i.ctl === p + 'sw.js', JSON.stringify(i)); return i; }); }
await ctx.setOffline(true);
await page.goto(O + '/morph/'); await ready();
await check('R5 /morph/ (v6) opens offline after the rollback', async () => { const i = await info(); assert(i.ver.startsWith('v6'), JSON.stringify(i)); return i; });
await ctx.setOffline(false);
await check('R6 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
console.log(`${results.filter((r) => r.pass).length}/${results.length} pass`);
writeFileSync(join(OUT, 'rollback.json'), JSON.stringify({ note: 'Local rehearsal on a copy of the gh-pages tree; nothing pushed. T0/T1/T2 = today / promoted / reverted.', T0, T1, T2, results }, null, 1));
await browser.close(); srv.close();
