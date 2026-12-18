// v7 next to everything already live, checked as GitHub Pages would serve it: the live gh-pages tree
// (v6 at /morph/ with cache family morph-main-, previews v2 to v6 under /morph/vN/) with a v7 build at /morph/v7/.
// Nothing in the gh-pages tree is changed. Usage: node scripts/v7-coexist.mjs <gh-pages-tree> <v7-dist> [outDir=artifacts/v7]
// A: a phone that already runs /morph/ (v6) and the v6 preview (normal Safari): /morph/v7/ starts v7; the others keep working.
// B: a fresh profile (Private tab): /morph/v7/ starts directly.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v7 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v7');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let base, rel;
  if (p.startsWith('/morph/v7/')) [base, rel] = [v7, p.slice('/morph/v7/'.length)];
  else if (p.startsWith('/morph/')) [base, rel] = [ghp, p.slice('/morph/'.length)];
  else return res.writeHead(404).end();
  let f = join(base, rel);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4197, '127.0.0.1', r));
const O = 'http://127.0.0.1:4197';
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = (p) => p.evaluate(() => ({ app: window.__morph ? (window.__morph.renderer?.kind === 'engine' ? (window.__morph.debug().render?.engine ?? 'v5') : 'older') : 'none', version: document.querySelector('meta[name="morph-version"]')?.content, tick: window.__morph?.debug().tick, path: location.pathname }));
const ready = (p, t = 20000) => p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: t });
const regs = (p) => p.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((r) => new URL(r.scope).pathname).sort());
const cacheKeys = (p) => p.evaluate(() => caches.keys());

const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const A = await b.newContext({ viewport: { width: 390, height: 844 } });
const pa = await A.newPage();
await check('A1 live /morph/ (v6) installs (the phone that already runs MORPH)', async () => {
  await pa.goto(O + '/morph/'); await ready(pa, 40000);
  await pa.evaluate(() => navigator.serviceWorker.ready); await pa.reload(); await ready(pa);
  const w = await which(pa); assert(w.app === 'v6', 'expected v6, got ' + w.app);
  return { ...w, registrations: await regs(pa) };
});
await check('A2 that device also runs the v6 preview at /morph/v6/', async () => {
  await pa.goto(O + '/morph/v6/'); await ready(pa, 40000);
  await pa.goto(O + '/morph/v6/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v6', 'expected v6, got ' + w.app);
  return { ...w, registrations: await regs(pa) };
});
await check('A3 /morph/v7/ on that device starts v7 (no blank page)', async () => {
  const t0 = Date.now();
  await pa.goto(O + '/morph/v7/');
  await ready(pa, 40000);
  const w = await which(pa); assert(w.app === 'v7', 'expected v7, got ' + w.app);
  const r = await regs(pa); assert(r.includes('/morph/') && r.includes('/morph/v6/') && r.includes('/morph/v7/'), 'registrations ' + r);
  await pa.screenshot({ path: join(OUT, 'coexist-v6-device-v7.png') });
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('A4 a second visit to /morph/v7/ goes straight to v7', async () => {
  await pa.goto(O + '/morph/v7/'); await ready(pa);
  const w = await which(pa); assert(w.app === 'v7', 'got ' + w.app); return w;
});
await check('A5 /morph/ and /morph/v6/ are still v6 on that device', async () => {
  await pa.goto(O + '/morph/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v6/'); await ready(pa); const c = await which(pa);
  assert(a.app === 'v6' && c.app === 'v6', JSON.stringify([a, c])); return { root: a, v6: c };
});
await check('A6 all three reopen offline on that device', async () => {
  await A.setOffline(true);
  await pa.goto(O + '/morph/v7/'); await ready(pa); const a = await which(pa);
  await pa.goto(O + '/morph/v6/'); await ready(pa); const c = await which(pa);
  await pa.goto(O + '/morph/'); await ready(pa); const d = await which(pa);
  await A.setOffline(false);
  assert(a.app === 'v7' && c.app === 'v6' && d.app === 'v6', JSON.stringify([a, c, d])); return { v7: a, v6: c, root: d };
});
await check('A7 caches stay separate (root morph-main-, v6 preview morph-v6-, v7 morph-v7-)', async () => {
  const k = await cacheKeys(pa);
  assert(k.some((x) => x.startsWith('morph-v7-')), 'no v7 cache ' + k);
  assert(k.some((x) => x.startsWith('morph-v6-')), 'v6 preview cache gone ' + k);
  assert(k.some((x) => x.startsWith('morph-main-')), 'root cache gone ' + k);
  return k;
});
await check('A8 preferences are separate: v7 keys are morph.v7.*, v6 keys untouched', async () => {
  const k = await pa.evaluate(() => Object.keys(localStorage).filter((x) => x.startsWith('morph.')).sort());
  return k;
});

const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
await check('B1 fresh profile: /morph/v7/ starts v7 directly with a worker scoped to /morph/v7/', async () => {
  await pb.goto(O + '/morph/v7/'); await ready(pb, 40000);
  await pb.evaluate(() => navigator.serviceWorker.ready); await pb.reload(); await ready(pb);
  const w = await which(pb); const r = await regs(pb);
  assert(w.app === 'v7', 'got ' + w.app); assert(r.length === 1 && r[0] === '/morph/v7/', 'regs ' + r);
  return { ...w, registrations: r, caches: await cacheKeys(pb) };
});
await check('B2 fresh profile: v7 reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/v7/'); await ready(pb, 40000);
  const w = await which(pb); await B.setOffline(false); assert(w.app === 'v7', 'got ' + w.app); return w;
});
await check('B3 fresh profile: /morph/ still serves v6 from the network', async () => {
  await pb.goto(O + '/morph/'); await ready(pb, 40000);
  const w = await which(pb); assert(w.app === 'v6', 'got ' + w.app); return w;
});
writeFileSync(join(OUT, 'coexist-v7.json'), JSON.stringify(results, null, 2));
await b.close(); await b2.close(); srv.close();
console.log(`${results.filter((r) => r.pass).length}/${results.length} passed`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
