// Preview safety check: v1 at /morph/ and a v2 preview at /morph/v2/ on one origin, as GitHub Pages
// would serve them. Usage: node scripts/coexist.mjs <v1-dist> <v2-dist>
// A: a device that already runs v1 (Aaron's phone): v1 keeps working online and offline, and
//    /morph/v2/ is answered by v1's service worker (v1 claims every page under /morph/).
// B: a fresh profile (Safari Private tab): /morph/v2/ runs v2, installs a worker scoped to
//    /morph/v2/ only, and reopens offline.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const v1 = resolve(process.argv[2]);
const v2 = resolve(process.argv[3]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let base, rel;
  if (p.startsWith('/morph/v2/')) [base, rel] = [v2, p.slice('/morph/v2/'.length)];
  else if (p.startsWith('/morph/')) [base, rel] = [v1, p.slice('/morph/'.length)];
  else return res.writeHead(404).end();
  let f = join(base, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4194, '127.0.0.1', r));
const O = 'http://127.0.0.1:4194';
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = (p) => p.evaluate(() => ({ v2: typeof window.__morph?.renderer?.kind === 'string', tick: window.__morph?.debug().tick, path: location.pathname }));
const ready = (p) => p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: 20000 });
const swReady = (p) => p.evaluate(async () => { const r = await navigator.serviceWorker.ready; return { scope: r.scope, controlled: !!navigator.serviceWorker.controller }; });

// A: the phone that already runs v1
const A = await b.newContext({ viewport: { width: 390, height: 844 } });
const pa = await A.newPage();
await check('A1 v1 installs at /morph/', async () => {
  await pa.goto(O + '/morph/'); await ready(pa);
  const sw = await swReady(pa); await pa.reload(); await ready(pa);
  return { ...(await which(pa)), sw };
});
await check('A2 /morph/v2/ on a v1 device gets v1\'s cached page (a blank page there; v1 itself is not disturbed)', async () => {
  await pa.goto(O + '/morph/v2/'); await pa.waitForTimeout(2500);
  // v1's worker returns v1's index; its relative script paths point under /morph/v2/, which v1 never cached.
  const w = await pa.evaluate(() => ({ running: !!window.__morph, v1script: [...document.scripts].map((s) => s.getAttribute('src')).join(' ') }));
  assert(!readFileSync(join(v2, "index.html"), "utf8").includes(w.v1script.split(" ")[0] ?? "@@"), "page is v2");
  assert(!w.running, 'an app ran at /morph/v2/');
  const regs = await pa.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((r) => r.scope));
  assert(regs.length === 1 && regs[0].endsWith('/morph/'), 'unexpected registrations ' + regs);
  return { ...w, registrations: regs };
});
await check('A3 v1 still reopens offline', async () => {
  await A.setOffline(true); await pa.goto(O + '/morph/'); await ready(pa);
  const w = await which(pa); await A.setOffline(false);
  assert(!w.v2, 'not v1'); return w;
});

// B: a fresh profile, as a Safari Private tab (its own browser: nothing shared with A)
const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
pb.on('crash', () => console.log('page crashed'));
pb.on('pageerror', (e) => console.log('pageerror', String(e)));
await check('B1 /morph/v2/ runs v2 in a fresh profile with a worker scoped to /morph/v2/', async () => {
  await pb.goto(O + '/morph/v2/'); await ready(pb);
  const sw = await swReady(pb); await pb.reload(); await ready(pb);
  const w = await which(pb);
  assert(w.v2, 'expected v2'); assert(sw.scope.endsWith('/morph/v2/'), 'scope ' + sw.scope);
  const caches = await pb.evaluate(() => caches.keys());
  assert(caches.every((k) => k.startsWith('morph-v2-')), 'caches ' + caches);
  return { ...w, sw, caches };
});
await check('B2 v2 preview reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/v2/'); await ready(pb);
  const w = await which(pb); await B.setOffline(false);
  assert(w.v2, 'not v2 offline'); return w;
});
await check('B3 the v2 worker does not answer /morph/ (v1 page is untouched in that profile)', async () => {
  const r = await pb.evaluate(async () => { const x = await fetch('/morph/sw.js', { cache: 'no-store' }); return { ok: x.ok, v2cache: (await x.text()).includes('morph-v2-') }; });
  assert(r.ok && !r.v2cache, 'v1 sw.js not served as v1'); return r;
});

mkdirSync('artifacts/v2', { recursive: true });
writeFileSync('artifacts/v2/coexist.json', JSON.stringify(results, null, 2));
await b.close();
await b2.close();
srv.close();
process.exit(results.every((r) => r.pass) ? 0 : 1);
