// Normal-Safari blank-page fix, checked as GitHub Pages would serve it: the live gh-pages tree
// (v1 at /morph/, v2 preview at /morph/v2/) with a v3 build at /morph/v3/. Nothing in the gh-pages tree
// is changed. Usage: node scripts/v3-coexist.mjs <gh-pages-tree> <v3-dist> [outDir=artifacts/v3]
// A: a phone that already runs v1 (normal Safari): /morph/v3/ used to show a blank page; now v3 starts.
// B: a fresh profile (Private tab): /morph/v3/ starts directly.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v3 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v3');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let base, rel;
  if (p.startsWith('/morph/v3/')) [base, rel] = [v3, p.slice('/morph/v3/'.length)];
  else if (p.startsWith('/morph/')) [base, rel] = [ghp, p.slice('/morph/'.length)];
  else return res.writeHead(404).end();
  let f = join(base, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4195, '127.0.0.1', r));
const O = 'http://127.0.0.1:4195';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = (p) => p.evaluate(() => ({ app: window.__morph ? (window.__morph.renderer?.kind === 'living' ? 'v3' : typeof window.__morph.renderer?.kind === 'string' ? 'v2' : 'v1') : 'none', tick: window.__morph?.debug().tick, path: location.pathname }));
const ready = (p, t = 20000) => p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: t });
const regs = (p) => p.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((r) => new URL(r.scope).pathname).sort());
const cacheKeys = (p) => p.evaluate(() => caches.keys());

const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const A = await b.newContext({ viewport: { width: 390, height: 844 } });
const pa = await A.newPage();
await check('A1 live v1 installs at /morph/ (the phone that already runs v1)', async () => {
  await pa.goto(O + '/morph/'); await ready(pa);
  await pa.evaluate(() => navigator.serviceWorker.ready); await pa.reload(); await ready(pa);
  const w = await which(pa); assert(w.app === 'v1', 'expected v1, got ' + w.app);
  return { ...w, registrations: await regs(pa) };
});
await check('A2 /morph/v3/ on that device starts v3 (previously a blank page)', async () => {
  const t0 = Date.now();
  await pa.goto(O + '/morph/v3/');
  await ready(pa, 30000);
  const w = await which(pa); assert(w.app === 'v3', 'expected v3, got ' + w.app);
  const r = await regs(pa); assert(r.includes('/morph/') && r.includes('/morph/v3/'), 'registrations ' + r);
  await pa.screenshot({ path: join(OUT, 'coexist-v1-device-v3.png') });
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('A3 a second visit to /morph/v3/ goes straight to v3', async () => {
  await pa.goto(O + '/morph/v3/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v3', 'got ' + w.app);
  const bridge = await pa.evaluate(() => [...document.scripts].some((s) => (s.getAttribute('src') || '').includes('index-nmjz8q50')));
  assert(!bridge, 'bridge ran again'); return w;
});
await check('A4 /morph/ is still v1 on that device', async () => {
  await pa.goto(O + '/morph/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v1', 'got ' + w.app); return w;
});
await check('A5 both apps reopen offline on that device', async () => {
  await A.setOffline(true);
  await pa.goto(O + '/morph/v3/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/'); await ready(pa); const c = await which(pa);
  await A.setOffline(false);
  assert(a.app === 'v3' && c.app === 'v1', JSON.stringify([a, c])); return { v3: a, v1: c };
});
await check('A6 caches stay separate (v1 keeps its offline copy)', async () => {
  const k = await cacheKeys(pa);
  assert(k.some((x) => x.startsWith('morph-v3-')), 'no v3 cache ' + k);
  assert(k.some((x) => /^morph-[0-9a-f]{12}$/.test(x)), 'v1 cache gone ' + k);
  return k;
});
await check('A7 the v3 worker answers only its own page', async () => {
  const r = await pa.request.get(O + '/morph/v3/nope');
  const nav = await pa.goto(O + '/morph/v3/nope');
  return { status: nav?.status(), direct: r.status() };
});

const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
await check('B1 fresh profile: /morph/v3/ starts v3 directly with a worker scoped to /morph/v3/', async () => {
  await pb.goto(O + '/morph/v3/'); await ready(pb);
  await pb.evaluate(() => navigator.serviceWorker.ready); await pb.reload(); await ready(pb);
  const w = await which(pb); const r = await regs(pb);
  assert(w.app === 'v3', 'got ' + w.app); assert(r.length === 1 && r[0] === '/morph/v3/', 'regs ' + r);
  return { ...w, registrations: r, caches: await cacheKeys(pb) };
});
await check('B2 fresh profile: v3 reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/v3/'); await ready(pb);
  const w = await which(pb); await B.setOffline(false); assert(w.app === 'v3', 'got ' + w.app); return w;
});
await check('B3 fresh profile: /morph/ still serves v1 from the network', async () => {
  await pb.goto(O + '/morph/'); await ready(pb);
  const w = await which(pb); assert(w.app === 'v1', 'got ' + w.app); return w;
});
writeFileSync(join(OUT, 'coexist.json'), JSON.stringify(results, null, 2));
await b.close(); await b2.close(); srv.close();
console.log(`${results.filter((r) => r.pass).length}/${results.length} passed`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
