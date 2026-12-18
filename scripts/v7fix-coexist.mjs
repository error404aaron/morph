// The Fix A preview at /morph/v7-fix/ next to everything already live, served as GitHub Pages would from a gh-pages
// tree that already holds it. One profile (normal Safari with /morph/, /morph/v7/ and /morph/v7-debug/ already used).
// Usage: node scripts/v7fix-coexist.mjs <gh-pages-tree> [outDir=artifacts/v7-fix]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const ghp = resolve(process.argv[2]);
const OUT = resolve(process.argv[3] ?? 'artifacts/v7-fix');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/')) return res.writeHead(404).end();
  let f = join(ghp, p.slice('/morph/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(ghp) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4199, '127.0.0.1', r));
const O = 'http://127.0.0.1:4199';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const ready = (t = 120000) => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 10, null, { timeout: t });
// the About line (version) is filled when the menu syncs, a moment after the first frames
const info = async () => { await page.waitForFunction(() => (document.getElementById('about')?.textContent ?? '').startsWith('v'), null, { timeout: 15000 }).catch(() => {}); return page.evaluate(() => ({ path: location.pathname, engine: window.__morph.debug().render?.engine, overlay: !!document.getElementById('dbg'), ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', ctl: navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : null })) };
const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };
// a phone that already uses /morph/ (v6), /morph/v7/ and /morph/v7-debug/
await open('/morph/'); await page.reload(); await ready();
await open('/morph/v7/'); await page.reload(); await ready();
await open('/morph/v7-debug/'); await page.reload(); await ready();
const before = await page.evaluate(() => caches.keys());
await check('before: /morph/, /morph/v7/ and /morph/v7-debug/ installed', async () => { assert(['morph-main-', 'morph-v7-', 'morph-v7dbg-'].every((p) => before.some((x) => x.startsWith(p))), before.join()); return before; });
await open('/morph/v7-fix/'); await page.reload(); await ready();
await check('F1 /morph/v7-fix/ opens v7.0.1-rc.1 on the v7 engine, no overlay, under its own worker', async () => { const i = await info(); assert(!i.overlay && i.engine === 'v7' && i.ctl === '/morph/v7-fix/sw.js' && i.ver === 'v7.0.1-rc.1', JSON.stringify(i)); return i; });
await check('F2 four separate cache families and registrations; the other three caches untouched', async () => {
  const k = await page.evaluate(() => caches.keys());
  const r = await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((x) => new URL(x.scope).pathname).sort());
  assert(before.every((x) => k.includes(x)) && k.some((x) => x.startsWith('morph-v7fix-')), k.join());
  assert(['/morph/', '/morph/v7/', '/morph/v7-debug/', '/morph/v7-fix/'].every((p) => r.includes(p)), r.join());
  return { k, r };
});
await open('/morph/v7/');
await check('F3 /morph/v7/ still v7.0.0-rc.1', async () => { const i = await info(); assert(!i.overlay && i.engine === 'v7' && i.ctl === '/morph/v7/sw.js' && i.ver === 'v7.0.0-rc.1', JSON.stringify(i)); return i; });
await open('/morph/v7-debug/');
await check('F4 /morph/v7-debug/ still the debug build', async () => { const i = await info(); assert(i.overlay && i.ctl === '/morph/v7-debug/sw.js', JSON.stringify(i)); return i; });
await open('/morph/');
await check('F5 /morph/ still v6 production', async () => { const i = await info(); assert(!i.overlay && i.ctl === '/morph/sw.js' && !String(i.engine).startsWith('v7') && i.ver.startsWith('v6'), JSON.stringify(i)); return i; });
await ctx.setOffline(true);
for (const [p, n] of [['/morph/v7-fix/', 'F6'], ['/morph/v7/', 'F7'], ['/morph/v7-debug/', 'F8'], ['/morph/', 'F9']]) {
  await page.goto(O + p); await ready();
  await check(`${n} ${p} opens offline`, async () => { const i = await info(); assert(i.path === p, JSON.stringify(i)); return i; });
}
await ctx.setOffline(false);
await check('F10 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
writeFileSync(join(OUT, 'coexist-fix.json'), JSON.stringify(results, null, 1));
await browser.close(); srv.close();
process.exit(results.every((r) => r.pass) ? 0 : 1);
