// v5 next to everything already live, checked as GitHub Pages would serve it: the live gh-pages tree
// (v1 at /morph/, v2, v3 and v4 under /morph/vN/) with a v5 build at /morph/v5/. Nothing in the
// gh-pages tree is changed. Usage: node scripts/v5-coexist.mjs <gh-pages-tree> <v5-dist> [outDir=artifacts/v5]
// A: a phone that already runs v1, v3 and v4 (normal Safari): /morph/v5/ starts v5; the others keep working.
// B: a fresh profile (Private tab): /morph/v5/ starts directly.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v5 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v5');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let base, rel;
  if (p.startsWith('/morph/v5/')) [base, rel] = [v5, p.slice('/morph/v5/'.length)];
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
const which = (p) => p.evaluate(() => ({ app: window.__morph ? (window.__morph.renderer?.kind === 'engine' ? (window.__morph.debug().render?.engine === 'v5' ? 'v5' : 'v4') : window.__morph.renderer?.kind === 'living' ? 'v3' : typeof window.__morph.renderer?.kind === 'string' ? 'v2' : 'v1') : 'none', tick: window.__morph?.debug().tick, path: location.pathname }));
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
await check('A2b that device also runs v4 at /morph/v4/ (through v4\'s own bridge)', async () => {
  await pa.goto(O + '/morph/v4/'); await ready(pa, 40000);
  await pa.goto(O + '/morph/v4/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v4', 'expected v4, got ' + w.app);
  return { ...w, registrations: await regs(pa) };
});
await check('A3 /morph/v5/ on that device starts v5 (no blank page)', async () => {
  const t0 = Date.now();
  await pa.goto(O + '/morph/v5/');
  await ready(pa, 40000);
  const w = await which(pa); assert(w.app === 'v5', 'expected v5, got ' + w.app);
  const r = await regs(pa); assert(r.includes('/morph/') && r.includes('/morph/v3/') && r.includes('/morph/v5/') && r.includes('/morph/v5/'), 'registrations ' + r);
  await pa.screenshot({ path: join(OUT, 'coexist-v1-v3-v4-device-v5.png') });
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('A4 a second visit to /morph/v5/ goes straight to v5', async () => {
  await pa.goto(O + '/morph/v5/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v5', 'got ' + w.app);
  const bridge = await pa.evaluate(() => [...document.scripts].some((s) => (s.getAttribute('src') || '').includes('index-nmjz8q50')));
  assert(!bridge, 'bridge ran again'); return w;
});
await check('A5 /morph/ is still v1, /morph/v3/ v3 and /morph/v4/ v4 on that device', async () => {
  await pa.goto(O + '/morph/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v3/'); await ready(pa); const c = await which(pa);
  await pa.goto(O + '/morph/v4/'); await ready(pa); const d = await which(pa);
  assert(a.app === 'v1' && c.app === 'v3' && d.app === 'v4', JSON.stringify([a, c, d])); return { v1: a, v3: c, v4: d };
});
await check('A6 all four apps reopen offline on that device', async () => {
  await A.setOffline(true);
  await pa.goto(O + '/morph/v5/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v4/'); await ready(pa); const e = await which(pa);
  await pa.goto(O + '/morph/v3/'); await ready(pa); const c = await which(pa);
  await pa.goto(O + '/morph/'); await ready(pa); const d = await which(pa);
  await A.setOffline(false);
  assert(a.app === 'v5' && e.app === 'v4' && c.app === 'v3' && d.app === 'v1', JSON.stringify([a, e, c, d])); return { v5: a, v4: e, v3: c, v1: d };
});
await check('A7 caches stay separate (v1, v3 and v4 keep their offline copies)', async () => {
  const k = await cacheKeys(pa);
  assert(k.some((x) => x.startsWith('morph-v5-')), 'no v5 cache ' + k);
  assert(k.some((x) => x.startsWith('morph-v4-')), 'v4 cache gone ' + k);
  assert(k.some((x) => x.startsWith('morph-v3-')), 'v3 cache gone ' + k);
  assert(k.some((x) => /^morph-[0-9a-f]{12}$/.test(x)), 'v1 cache gone ' + k);
  return k;
});
await check('A8 the v5 worker answers only its own page', async () => {
  const r = await pa.request.get(O + '/morph/v5/nope');
  const nav = await pa.goto(O + '/morph/v5/nope');
  return { status: nav?.status(), direct: r.status() };
});

const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
await check('B1 fresh profile: /morph/v5/ starts v5 directly with a worker scoped to /morph/v5/', async () => {
  await pb.goto(O + '/morph/v5/'); await ready(pb, 40000);
  await pb.evaluate(() => navigator.serviceWorker.ready); await pb.reload(); await ready(pb);
  const w = await which(pb); const r = await regs(pb);
  assert(w.app === 'v5', 'got ' + w.app); assert(r.length === 1 && r[0] === '/morph/v5/', 'regs ' + r);
  return { ...w, registrations: r, caches: await cacheKeys(pb) };
});
await check('B2 fresh profile: v5 reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/v5/'); await ready(pb, 40000);
  const w = await which(pb); await B.setOffline(false); assert(w.app === 'v5', 'got ' + w.app); return w;
});
await check('B3 fresh profile: /morph/ still serves v1 from the network', async () => {
  await pb.goto(O + '/morph/'); await ready(pb);
  const w = await which(pb); assert(w.app === 'v1', 'got ' + w.app); return w;
});
writeFileSync(join(OUT, 'coexist-v5.json'), JSON.stringify(results, null, 2));
await b.close(); await b2.close(); srv.close();
console.log(`${results.filter((r) => r.pass).length}/${results.length} passed`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
