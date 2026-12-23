// The v8 preview at /morph/v8/ next to everything already live, served as GitHub Pages would from a gh-pages tree that
// already holds it. One profile (normal Safari with /morph/ (v7 production), /morph/v7-ebr/, /morph/v7/ and /morph/v6/ already used).
// Usage: node scripts/v8-coexist.mjs <gh-pages-tree> [outDir=artifacts/v8]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const ghp = resolve(process.argv[2]);
const OUT = resolve(process.argv[3] ?? 'artifacts/v8');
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
// a phone that already uses /morph/ (v7.0.4-exp.2 production), /morph/v7-ebr/, /morph/v7/ and /morph/v6/
const OLD = ['/morph/', '/morph/v7-ebr/', '/morph/v7/', '/morph/v6/'];
for (const p of OLD) { await open(p); await page.reload(); await ready(); }
const before = await page.evaluate(() => caches.keys());
await check('before: four addresses installed', async () => { assert(['morph-main-', 'morph-v7ebr-', 'morph-v7-', 'morph-v6-'].every((p) => before.some((x) => x.startsWith(p))), before.join()); return before; });
await open('/morph/v8/'); await page.reload(); await ready();
await check('V1 /morph/v8/ opens v8.2.15-exp.1 under its own worker, v8 effects on', async () => { const i = await info(); const fx = await page.evaluate(() => window.__morph.renderer.fx8); assert(i.ctl === '/morph/v8/sw.js' && i.ver === 'v8.2.15-exp.1' && fx === 1839, JSON.stringify({ ...i, fx })); return { ...i, fx }; });
await check('V2 a separate cache family and registration; the other caches untouched', async () => {
  const k = await page.evaluate(() => caches.keys());
  const r = await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((x) => new URL(x.scope).pathname).sort());
  assert(before.every((x) => k.includes(x)) && k.some((x) => x.startsWith('morph-v8-')), k.join());
  assert([...OLD, '/morph/v8/'].every((p) => r.includes(p)), r.join());
  return { k, r };
});
for (const [p, ver, n] of [['/morph/', 'v7.0.4-exp.2', 'V3'], ['/morph/v7-ebr/', 'v7.0.4-exp.2', 'V4'], ['/morph/v7/', 'v7.0.0-rc.1', 'V5'], ['/morph/v6/', 'v6', 'V6']]) {
  await open(p);
  await check(`${n} ${p} still ${ver}, no v8 effects`, async () => { const i = await info(); const fx = await page.evaluate(() => window.__morph.renderer.fx8 ?? 0); assert(i.ctl === p + 'sw.js' && i.ver.startsWith(ver) && fx === 0, JSON.stringify({ ...i, fx })); return i; });
}
await ctx.setOffline(true);
for (const [p, n] of [['/morph/v8/', 'V7'], ['/morph/', 'V8'], ['/morph/v7-ebr/', 'V9'], ['/morph/v7/', 'V10'], ['/morph/v6/', 'V11']]) {
  await page.goto(O + p); await ready();
  await check(`${n} ${p} opens offline`, async () => { const i = await info(); assert(i.path === p, JSON.stringify(i)); return i; });
}
await ctx.setOffline(false);
await check('E16 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
writeFileSync(join(OUT, 'coexist-v8.json'), JSON.stringify(results, null, 1));
await browser.close(); srv.close();
process.exit(results.every((r) => r.pass) ? 0 : 1);
