// The debug build at /morph/v7-debug/ next to everything already live, served as GitHub Pages would from a gh-pages
// tree that already holds it. One profile (normal Safari with /morph/ and /morph/v7/ already used), with service workers.
// Usage: node scripts/v7dbg-coexist.mjs <gh-pages-tree> [outDir=artifacts/v7-debug]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const ghp = resolve(process.argv[2]);
const OUT = resolve(process.argv[3] ?? 'artifacts/v7-debug');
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
const info = () => page.evaluate(() => ({ path: location.pathname, engine: window.__morph.debug().render?.engine, overlay: !!document.getElementById('dbg'), ctl: navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : null }));
const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };
// a phone that already uses /morph/ (v6) and /morph/v7/
await open('/morph/'); await page.reload(); await ready();
await open('/morph/v7/'); await page.reload(); await ready();
await check('before: /morph/ and /morph/v7/ installed', async () => { const k = await page.evaluate(() => caches.keys()); assert(k.some((x) => x.startsWith('morph-main-')) && k.some((x) => x.startsWith('morph-v7-')), k.join()); return k; });
await open('/morph/v7-debug/'); await page.reload(); await ready();
await check('D1 /morph/v7-debug/ opens the debug build with the overlay, under its own worker', async () => { const i = await info(); assert(i.overlay && i.engine === 'v7' && i.ctl === '/morph/v7-debug/sw.js', JSON.stringify(i)); return i; });
await check('D2 three separate cache families and registrations', async () => {
  const k = await page.evaluate(() => caches.keys());
  const r = await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((x) => new URL(x.scope).pathname).sort());
  assert(k.some((x) => x.startsWith('morph-main-')) && k.some((x) => x.startsWith('morph-v7-')) && k.some((x) => x.startsWith('morph-v7dbg-')), k.join());
  assert(r.includes('/morph/') && r.includes('/morph/v7/') && r.includes('/morph/v7-debug/'), r.join());
  return { k, r };
});
await open('/morph/v7/');
await check('D3 /morph/v7/ still the v7 preview, no overlay', async () => { const i = await info(); assert(!i.overlay && i.engine === 'v7' && i.ctl === '/morph/v7/sw.js', JSON.stringify(i)); return i; });
await open('/morph/');
await check('D4 /morph/ still v6 production, no overlay', async () => { const i = await info(); assert(!i.overlay && i.ctl === '/morph/sw.js' && (i.engine === undefined || i.engine === 'v6' || !String(i.engine).startsWith('v7')), JSON.stringify(i)); return i; });
await ctx.setOffline(true);
await page.goto(O + '/morph/v7-debug/'); await ready();
await check('D5 debug build opens offline', async () => { const i = await info(); assert(i.overlay, JSON.stringify(i)); return i; });
await page.goto(O + '/morph/v7/'); await ready();
await check('D6 v7 preview still opens offline', async () => { const i = await info(); assert(!i.overlay && i.engine === 'v7', JSON.stringify(i)); return i; });
await page.goto(O + '/morph/'); await ready();
await check('D7 /morph/ still opens offline', async () => { const i = await info(); assert(!i.overlay, JSON.stringify(i)); return i; });
await ctx.setOffline(false);
await check('D8 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
writeFileSync(join(OUT, 'coexist-debug.json'), JSON.stringify(results, null, 1));
await browser.close(); srv.close();
process.exit(results.every((r) => r.pass) ? 0 : 1);
