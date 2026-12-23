// v8 cycle 12: "Update to latest build" on the v8 preview, served as GitHub Pages would next to /morph/ (v7) and the
// other previews. EMU (Chromium). Usage: node scripts/v8-update-check.mjs <gh-pages-tree> <v8-build-A> <v8-build-B> [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const [ghp, A, B] = process.argv.slice(2, 5).map((x) => resolve(x)); const PORT = Number(process.argv[5] || 4467);
let v8dir = A; let down = false;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  if (down) return res.destroy();
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/')) return res.writeHead(404).end();
  const rel = p.slice('/morph/'.length); const base = rel.startsWith('v8/') || rel === 'v8' ? v8dir : ghp; const r2 = base === v8dir ? rel.replace(/^v8\/?/, '') : rel;
  let f = join(base, r2); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=600' }); // Pages-like 10 min HTTP cache
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
const res = []; const check = (name, ok, info) => { res.push({ name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(info)); };
const U = (p) => `http://127.0.0.1:${PORT}/morph/${p}`;
const info = () => page.evaluate(async () => ({ ver: document.getElementById('about')?.textContent?.split(' · ')[0], ctl: navigator.serviceWorker.controller?.scriptURL.replace(location.origin, ''), keys: (await caches.keys()).sort(), exp: window.__morph?.engine?.experimentId ?? window.__morph?.debug?.().experiment }));
const ready = async () => { await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 3 && navigator.serviceWorker.controller, null, { timeout: 120000 }); await page.evaluate(() => window.__morph.syncMenu()); };
// production root first, as on the owner's phone
await page.goto(U('')); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 120000 }).catch(() => {});
const root0 = await page.evaluate(async () => ({ ctl: navigator.serviceWorker.controller?.scriptURL.replace(location.origin, ''), keys: (await caches.keys()).sort() }));
await page.goto(U('v8/')); await page.waitForFunction(() => window.__morph, null, { timeout: 120000 });
await page.reload(); await ready();
await page.evaluate(() => { window.__morph.loadExperiment('fire-lattice', 1); });
const a0 = await info();
check('U1 /morph/v8/ runs build A under its own worker', a0.ver === 'v8.2.12-exp.1' && a0.ctl === '/morph/v8/sw.js', a0);
const clickUpd = () => page.evaluate(() => { document.getElementById('upd-btn').click(); });
await clickUpd();
const toast1 = await page.waitForFunction(() => /latest build|Couldn't check/.test(document.body.innerText) && document.body.innerText.match(/(Already on the latest build[^\n]*|Couldn't check[^\n]*)/)?.[0], null, { timeout: 60000 }).then((h) => h.jsonValue()).catch(() => null);
check('U2 with nothing newer, the button says so and does not reload', /^Already on the latest build \(v8\.2\.12-exp\.1\)/.test(toast1 ?? ''), { toast1 });
v8dir = B; // a newer build is published (HTTP caches still hold the old files for 10 minutes)
const nav = page.waitForNavigation({ timeout: 90000 }).then(() => true).catch(() => false);
await clickUpd();
const reloaded = await nav; await ready().catch(() => {});
const b1 = await info();
check('U3 after a newer build is published, one tap reloads into it (no close and reopen)', reloaded && b1.ver === 'v8.2.12-exp.1-t2' && b1.ctl === '/morph/v8/sw.js', { reloaded, ...b1 });
check('U4 the session resumes after the update reload (same experiment)', /fire/i.test(String(b1.exp)), { exp: b1.exp });
check('U5 only morph-v8- caches changed; production and other caches kept', b1.keys.filter((k) => !k.startsWith('morph-v8-')).join() === a0.keys.filter((k) => !k.startsWith('morph-v8-')).join() && b1.keys.filter((k) => k.startsWith('morph-v8-')).length === 1, { before: a0.keys, after: b1.keys });
down = true;
await clickUpd();
const toast3 = await page.waitForFunction(() => document.body.innerText.match(/(Already on the latest build[^\n]*|Couldn't check[^\n]*)/)?.[0], null, { timeout: 60000 }).then((h) => h.jsonValue()).catch(() => null);
const still = await info();
check('U6 offline, the button keeps the page running and says it could not check', /^Couldn't check/.test(toast3 ?? '') && still.ver === 'v8.2.12-exp.1-t2', { toast3, ver: still.ver });
down = false;
await page.goto(U('')); await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 60000 }).catch(() => {});
const root1 = await page.evaluate(async () => ({ ctl: navigator.serviceWorker.controller?.scriptURL.replace(location.origin, ''), ver: document.body.innerText.match(/v7\.[0-9.]+-?\S*/)?.[0] }));
check('U7 /morph/ still opens production v7 under its own worker', root1.ctl === '/morph/sw.js' && root0.ctl === '/morph/sw.js', { root0, root1 });
check('U8 no page errors', errs.length === 0, errs);
writeFileSync('artifacts/v8/update-check.json', JSON.stringify(res, null, 1));
console.log(`update check: ${res.filter((x) => x.ok).length}/${res.length} passed`);
await b.close(); srv.close();
