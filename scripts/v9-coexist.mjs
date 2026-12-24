// The v9 preview at /morph/v9/ next to everything already live, served as GitHub Pages would from a gh-pages tree that
// already holds it. One profile with /morph/ (v8 production), /morph/v8/ and /morph/v7/ already used.
// Usage: node scripts/v9-coexist.mjs <gh-pages-tree> [outDir=artifacts/v9]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const ghp = resolve(process.argv[2]);
const OUT = resolve(process.argv[3] ?? 'artifacts/v9');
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
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
const ready = (t = 120000) => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 10, null, { timeout: t });
// the About line (version) is filled when the menu syncs, a moment after the first frames
const info = async () => { await page.waitForFunction(() => (document.getElementById('about')?.textContent ?? '').startsWith('v'), null, { timeout: 15000 }).catch(() => {}); return page.evaluate(() => ({ path: location.pathname, engine: window.__morph.debug().render?.engine, overlay: !!document.getElementById('dbg'), ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', ctl: navigator.serviceWorker.controller ? new URL(navigator.serviceWorker.controller.scriptURL).pathname : null })) };
const open = async (p) => { await page.goto(O + p); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {}); };

const OLD = ['/morph/', '/morph/v8/', '/morph/v7/'];
const VER = process.env.VER || 'v9.2.0-exp.1', FX9V = Number(process.env.FX9V || 27);
for (const p of OLD) { await open(p); await page.reload(); await ready(); }
// a strength set on the v8 preview must not reach the v9 preview (v8 finding 66: one settings name space per address)
await open('/morph/v8/');
await page.evaluate(() => localStorage.setItem('morph.v8.fx', JSON.stringify({ fx: 1, s: [0.3, 1, 1, 0.7, 1, 1, 1, 1] })));
const before = await page.evaluate(() => caches.keys());
await check('before: three addresses installed', async () => { assert(['morph-main-', 'morph-v8-', 'morph-v7-'].every((p) => before.some((x) => x.startsWith(p))), before.join()); return before; });
await open('/morph/v9/'); await page.reload(); await ready();
await check(`W1 /morph/v9/ opens ${VER} under its own worker; v8 effects at defaults, v9 parts on`, async () => { const i = await info(); const st = await page.evaluate(() => ({ fx: window.__morph.renderer.fx8, fx9: window.__morph.renderer.fx9, look: window.__morph.renderer.skyLook })); assert(i.ctl === '/morph/v9/sw.js' && i.ver === VER && st.fx === 1839 && st.fx9 === FX9V && st.look === 1, JSON.stringify({ ...i, ...st })); return { ...i, ...st }; });
await check('W2 a separate cache family and registration; the other caches untouched', async () => {
  const k = await page.evaluate(() => caches.keys());
  const r = await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((x) => new URL(x.scope).pathname).sort());
  assert(before.every((x) => k.includes(x)) && k.some((x) => x.startsWith('morph-v9-')), k.join());
  assert([...OLD, '/morph/v9/'].every((p) => r.includes(p)), r.join());
  return { k, r };
});
await check('W3 v9 settings saved under morph.v9p.* only', async () => {
  await page.evaluate(() => { const r = window.__morph.renderer; r.s9[0] = 0.5; });
  await page.evaluate(() => document.getElementById('fx9s-sky').dispatchEvent(new Event('input')));
  const keys = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('v9')));
  assert(keys.length && keys.every((k) => k.startsWith('morph.v9p.')), keys.join());
  return keys;
});
for (const [p, ver, n] of [['/morph/', 'v8.2.15-rc.2', 'W4'], ['/morph/v8/', 'v8.2.15-rc.2', 'W5'], ['/morph/v7/', 'v7.0.0-rc.1', 'W6']]) {
  await open(p);
  await check(`${n} ${p} still ${ver}, no v9 code`, async () => { const i = await info(); const fx9 = await page.evaluate(() => window.__morph.renderer.fx9); assert(i.ctl === p + 'sw.js' && i.ver.startsWith(ver) && fx9 === undefined, JSON.stringify({ ...i, fx9 })); return i; });
}
await check('W7 /morph/v8/ kept its own strength (0.3)', async () => { await open('/morph/v8/'); const s0 = await page.evaluate(() => window.__morph.renderer.s8[0]); assert(Math.abs(s0 - 0.3) < 1e-6, String(s0)); return s0; });
await ctx.setOffline(true);
for (const [p, n] of [['/morph/v9/', 'W8'], ['/morph/', 'W9'], ['/morph/v8/', 'W10'], ['/morph/v7/', 'W11']]) {
  await page.goto(O + p); await ready();
  await check(`${n} ${p} opens offline`, async () => { const i = await info(); assert(i.path === p, JSON.stringify(i)); return i; });
}
await check('W12 /morph/v9/ offline still draws the sky', async () => { await page.goto(O + '/morph/v9/'); await ready(); const fx9 = await page.evaluate(() => window.__morph.renderer.fx9); assert(fx9 === FX9V, String(fx9)); return fx9; });
await ctx.setOffline(false);
await check('W13 no page errors', async () => { assert(errors.length === 0, errors.join('; ')); return 0; });
writeFileSync(join(OUT, 'coexist-v9.json'), JSON.stringify(results, null, 1));
await browser.close(); srv.close();
process.exit(results.every((r) => r.pass) ? 0 : 1);
