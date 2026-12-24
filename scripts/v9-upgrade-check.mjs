// v9.2: a phone that used the 9.1 preview at /morph/v9/ picks up 9.2 at the same address: the worker replaces the old
// build, the 9.1 sky settings carry over and the terrain parts are added on. Usage: node scripts/v9-upgrade-check.mjs <dist-9.1> <dist-9.2>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIRS = [resolve(process.argv[2]), resolve(process.argv[3])];
// v9.3: OLD/NEW versions and the settings the old build saved (defaults: the 9.1 -> 9.2 case)
const OLD = process.env.OLD || 'v9.1.0-exp.1', NEW = process.env.NEW || 'v9.2.0-exp.1';
const SAVED = process.env.SAVED || JSON.stringify({ fx: 3, s: 0.8, look: 0 });
const OLDFX = Number(process.env.OLDFX || 3), NEWFX = Number(process.env.NEWFX || 27);
let cur = 0;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/v9/')) return res.writeHead(404).end();
  const D = DIRS[cur];
  let f = join(D, p.slice('/morph/v9/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(D) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4197, '127.0.0.1', r));
const O = 'http://127.0.0.1:4197/morph/v9/';
const results = [];
const check = (name, pass, v) => { results.push({ name, pass, v }); console.log(pass ? 'PASS' : 'FAIL', name, JSON.stringify(v)); };
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
const ready = () => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 10, null, { timeout: 120000 });
const state = () => page.evaluate(async () => { for (let i = 0; i < 50 && !(document.getElementById('about')?.textContent ?? '').startsWith('v'); i++) await new Promise((r) => setTimeout(r, 200)); const r = window.__morph.renderer; return { ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', fx9: r.fx9, sky: +r.s9[0].toFixed(2), ter: +r.s9[1].toFixed(2), look: r.skyLook, caches: (await caches.keys()).filter((k) => k.startsWith('morph-v9-')) }; });
await page.goto(O); await ready(); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {});
await page.evaluate((v) => localStorage.setItem('morph.v9p.v9.fx', v), SAVED);
await page.reload(); await ready();
const a = await state();
check(`U1 ${OLD} installed with its own settings (sky 80%, Clear afternoon)`, a.ver === OLD && a.fx9 === OLDFX && a.sky === 0.8 && a.look === 0, a);
cur = 1;
for (let k = 0; k < 6; k++) { await page.evaluate(async () => { const g = await navigator.serviceWorker.getRegistration(); await g?.update(); await new Promise((r) => setTimeout(r, 3000)); }); await page.reload(); await ready(); const s = await state(); if (s.ver === NEW) break; }
const b = await state();
check(`U2 the same address now runs ${NEW}; one morph-v9- cache left`, b.ver === NEW && b.caches.length === 1, b);
check('U3 the earlier sky settings carried over; terrain on at full strength; new parts at their defaults', b.fx9 === NEWFX && b.sky === 0.8 && b.look === 0 && b.ter === 1, b);
check('U4 no page errors', errors.length === 0, errors);
console.log(`upgrade check: ${results.filter((x) => x.pass).length}/${results.length} passed`);
await browser.close(); srv.close();
process.exit(results.every((x) => x.pass) ? 0 : 1);
