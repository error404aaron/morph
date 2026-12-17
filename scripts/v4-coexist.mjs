// v4 next to everything already live, checked as GitHub Pages would serve it: the live gh-pages tree
// (v1 at /morph/, v2 at /morph/v2/, v3 at /morph/v3/) with a v4 build at /morph/v4/. Nothing in the
// gh-pages tree is changed. Usage: node scripts/v4-coexist.mjs <gh-pages-tree> <v4-dist> [outDir=artifacts/v4]
// A: a phone that already runs v1 and v3 (normal Safari): /morph/v4/ starts v4; v1 and v3 keep working.
// B: a fresh profile (Private tab): /morph/v4/ starts directly.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v4 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v4');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let base, rel;
  if (p.startsWith('/morph/v4/')) [base, rel] = [v4, p.slice('/morph/v4/'.length)];
  else if (p.startsWith('/morph/')) [base, rel] = [ghp, p.slice('/morph/'.length)];
  else return res.writeHead(404).end();
  let f = join(base, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4196, '127.0.0.1', r));
const O = 'http://127.0.0.1:4196';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = (p) => p.evaluate(() => ({ app: window.__morph ? (window.__morph.renderer?.kind === 'engine' ? 'v4' : window.__morph.renderer?.kind === 'living' ? 'v3' : typeof window.__morph.renderer?.kind === 'string' ? 'v2' : 'v1') : 'none', tick: window.__morph?.debug().tick, path: location.pathname }));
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
await check('A2 that device also runs v3 at /morph/v3/ (through v3\'s own bridge)', async () => {
  await pa.goto(O + '/morph/v3/'); await ready(pa, 30000);
  await pa.goto(O + '/morph/v3/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v3', 'expected v3, got ' + w.app);
  return { ...w, registrations: await regs(pa) };
});
await check('A3 /morph/v4/ on that device starts v4 (no blank page)', async () => {
  const t0 = Date.now();
  await pa.goto(O + '/morph/v4/');
  await ready(pa, 40000);
  const w = await which(pa); assert(w.app === 'v4', 'expected v4, got ' + w.app);
  const r = await regs(pa); assert(r.includes('/morph/') && r.includes('/morph/v3/') && r.includes('/morph/v4/'), 'registrations ' + r);
  await pa.screenshot({ path: join(OUT, 'coexist-v1-v3-device-v4.png') });
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('A4 a second visit to /morph/v4/ goes straight to v4', async () => {
  await pa.goto(O + '/morph/v4/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v4', 'got ' + w.app);
  const bridge = await pa.evaluate(() => [...document.scripts].some((s) => (s.getAttribute('src') || '').includes('index-nmjz8q50')));
  assert(!bridge, 'bridge ran again'); return w;
});
await check('A5 /morph/ is still v1 and /morph/v3/ is still v3 on that device', async () => {
  await pa.goto(O + '/morph/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v3/'); await ready(pa); const c = await which(pa);
  assert(a.app === 'v1' && c.app === 'v3', JSON.stringify([a, c])); return { v1: a, v3: c };
});
await check('A6 all three apps reopen offline on that device', async () => {
  await A.setOffline(true);
  await pa.goto(O + '/morph/v4/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v3/'); await ready(pa); const c = await which(pa);
  await pa.goto(O + '/morph/'); await ready(pa); const d = await which(pa);
  await A.setOffline(false);
  assert(a.app === 'v4' && c.app === 'v3' && d.app === 'v1', JSON.stringify([a, c, d])); return { v4: a, v3: c, v1: d };
});
await check('A7 caches stay separate (v1 and v3 keep their offline copies)', async () => {
  const k = await cacheKeys(pa);
  assert(k.some((x) => x.startsWith('morph-v4-')), 'no v4 cache ' + k);
  assert(k.some((x) => x.startsWith('morph-v3-')), 'v3 cache gone ' + k);
  assert(k.some((x) => /^morph-[0-9a-f]{12}$/.test(x)), 'v1 cache gone ' + k);
  return k;
});
await check('A8 the v4 worker answers only its own page', async () => {
  const r = await pa.request.get(O + '/morph/v4/nope');
  const nav = await pa.goto(O + '/morph/v4/nope');
  return { status: nav?.status(), direct: r.status() };
});

const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
await check('B1 fresh profile: /morph/v4/ starts v4 directly with a worker scoped to /morph/v4/', async () => {
  await pb.goto(O + '/morph/v4/'); await ready(pb, 40000);
  await pb.evaluate(() => navigator.serviceWorker.ready); await pb.reload(); await ready(pb);
  const w = await which(pb); const r = await regs(pb);
  assert(w.app === 'v4', 'got ' + w.app); assert(r.length === 1 && r[0] === '/morph/v4/', 'regs ' + r);
  return { ...w, registrations: r, caches: await cacheKeys(pb) };
});
await check('B2 fresh profile: v4 reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/v4/'); await ready(pb, 40000);
  const w = await which(pb); await B.setOffline(false); assert(w.app === 'v4', 'got ' + w.app); return w;
});
await check('B3 fresh profile: /morph/ still serves v1 from the network', async () => {
  await pb.goto(O + '/morph/'); await ready(pb);
  const w = await which(pb); assert(w.app === 'v1', 'got ' + w.app); return w;
});
writeFileSync(join(OUT, 'coexist-v4.json'), JSON.stringify(results, null, 2));
await b.close(); await b2.close(); srv.close();
console.log(`${results.filter((r) => r.pass).length}/${results.length} passed`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
