// Rehearses moving v6 to /morph/ before anything is published. A local server plays GitHub Pages and
// switches from the current gh-pages tree (v1 at /morph/) to the staged tree (v6 at /morph/) mid-run,
// exactly as a push would. Usage: node scripts/v6-promote.mjs <old-tree> <new-tree> [outDir=artifacts/v6/promote]
// A: a phone that already runs v1 (with a saved game) plus the v5 and v6 previews, in normal Safari.
// B: a fresh profile (Private tab, or a new phone) after the move.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const OLD = resolve(process.argv[2]);
const NEW = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v6/promote');
mkdirSync(OUT, { recursive: true });
let tree = OLD;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/')) return res.writeHead(404).end();
  let f = join(tree, p.slice('/morph/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(tree) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=600' });
  res.end(readFileSync(f));
});
const PORT = Number(process.env.PORT ?? 4197);
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const O = `http://127.0.0.1:${PORT}`;
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = (p) => p.evaluate(() => ({ app: window.__morph ? (window.__morph.renderer?.kind === 'engine' ? (window.__morph.debug().render?.engine === 'v6' ? 'v6' : 'v5') : window.__morph.renderer?.kind === 'living' ? 'v3' : typeof window.__morph.renderer?.kind === 'string' ? 'v2' : 'v1') : 'none', tick: window.__morph?.debug().tick, path: location.pathname }));
const ready = (p, t = 20000) => p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 20, null, { timeout: t });
const regs = (p) => p.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map((r) => new URL(r.scope).pathname + ' ' + new URL((r.active || r.waiting || r.installing).scriptURL).pathname).sort());
const cacheKeys = (p) => p.evaluate(() => caches.keys());
const dbg = (p) => p.evaluate(() => { const d = window.__morph.debug(); return { tick: d.tick, hash: d.hash }; });

const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const A = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const pa = await A.newPage();
let saved;
await check('P1 before: v1 at /morph/ is installed and has a saved game', async () => {
  await pa.goto(O + '/morph/'); await ready(pa);
  await pa.evaluate(() => navigator.serviceWorker.ready); await pa.reload(); await ready(pa);
  const w = await which(pa); assert(w.app === 'v1', 'expected v1, got ' + w.app);
  await pa.locator('#play-btn').tap(); await pa.waitForTimeout(150);
  saved = await dbg(pa);
  await pa.locator('#menu-btn').tap(); await pa.waitForTimeout(350);
  await pa.locator('#save-btn').tap();
  await pa.waitForFunction(() => document.querySelectorAll('#slots [data-slot^="slot-"]').length > 0);
  return { ...w, saved, registrations: await regs(pa) };
});
await check('P2 before: the same phone also runs the v5 and v6 previews', async () => {
  for (const v of ['v5', 'v6']) {
    await pa.goto(O + `/morph/${v}/`); await ready(pa, 40000);
    await pa.goto(O + `/morph/${v}/`); await ready(pa);
    const w = await which(pa); assert(w.app === v, `expected ${v}, got ${w.app}`);
  }
  return { registrations: await regs(pa), caches: await cacheKeys(pa) };
});

tree = NEW; // the push to gh-pages
console.log('--- tree switched to the staged v6 root ---');

let opens = 0;
await check('P3 after: opening /morph/ moves the phone to v6 (counting opens)', async () => {
  const seen = [];
  for (; opens < 4; ) {
    opens++;
    await pa.goto(O + '/morph/'); await ready(pa, 40000);
    const w = await which(pa); seen.push(w.app);
    if (w.app === 'v6') break;
    await pa.waitForTimeout(3000); // let the new worker install and take over, as a phone would between opens
  }
  assert(seen.at(-1) === 'v6', 'never reached v6: ' + seen);
  await pa.screenshot({ path: join(OUT, 'promote-device-after.png') });
  return { opens, seen, registrations: await regs(pa) };
});
await check('P4 after: the game saved in v1 loads in v6 at /morph/ with the identical state', async () => {
  await pa.locator('#play-btn').tap(); await pa.waitForTimeout(100);
  await pa.locator('#menu-btn').tap(); await pa.waitForTimeout(400);
  await pa.locator('#slots [data-slot^="slot-"] [data-act="load"]').first().tap();
  await pa.waitForTimeout(250);
  const loaded = await dbg(pa);
  assert(loaded.tick === saved.tick && loaded.hash === saved.hash, `loaded ${loaded.tick}/${loaded.hash} vs saved ${saved.tick}/${saved.hash}`);
  return { saved, loaded };
});
await check('P5 after: the v5 and v6 previews still open as themselves, and v2 and v3 open too', async () => {
  const out = {};
  for (const v of ['v5', 'v6', 'v3', 'v2']) {
    await pa.goto(O + `/morph/${v}/`); await ready(pa, 40000);
    if ((await which(pa)).app !== v) { await pa.goto(O + `/morph/${v}/`); await ready(pa, 40000); }
    out[v] = (await which(pa)).app;
  }
  assert(out.v5 === 'v5' && out.v6 === 'v6' && out.v3 === 'v3' && out.v2 === 'v2', JSON.stringify(out));
  return out;
});
await check('P6 after: /morph/, /morph/v5/ and /morph/v6/ reopen offline', async () => {
  await A.setOffline(true);
  const out = {};
  for (const [k, u] of [['root', '/morph/'], ['v5', '/morph/v5/'], ['v6', '/morph/v6/']]) {
    await pa.goto(O + u); await ready(pa); out[k] = (await which(pa)).app;
  }
  await A.setOffline(false);
  assert(out.root === 'v6' && out.v5 === 'v5' && out.v6 === 'v6', JSON.stringify(out));
  return out;
});
await check('P7 after: v1 offline copy replaced; preview copies kept', async () => {
  const k = await cacheKeys(pa);
  assert(k.some((x) => x.startsWith('morph-main-')), 'no main cache ' + k);
  assert(!k.some((x) => /^morph-[0-9a-f]{12}$/.test(x)), 'v1 cache still there ' + k);
  assert(k.some((x) => x.startsWith('morph-v5-')) && k.some((x) => x.startsWith('morph-v6-')), 'a preview cache is gone ' + k);
  const r = await regs(pa);
  return { caches: k, registrations: r };
});
await check('P8 after: the /morph/ worker answers only its own page', async () => {
  const nav = await pa.goto(O + '/morph/nope');
  assert(nav?.status() === 404, 'status ' + nav?.status());
  return { status: nav?.status() };
});

const b2 = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const B = await b2.newContext({ viewport: { width: 390, height: 844 } });
const pb = await B.newPage();
await check('B1 fresh profile: /morph/ starts v6 directly, worker scoped to /morph/', async () => {
  await pb.goto(O + '/morph/'); await ready(pb, 40000);
  await pb.evaluate(() => navigator.serviceWorker.ready); await pb.reload(); await ready(pb);
  const w = await which(pb); const r = await regs(pb);
  assert(w.app === 'v6', 'got ' + w.app); assert(r.length === 1 && r[0] === '/morph/ /morph/sw.js', 'regs ' + r);
  await pb.screenshot({ path: join(OUT, 'promote-fresh.png') });
  return { ...w, registrations: r, caches: await cacheKeys(pb) };
});
await check('B2 fresh profile: v6 at /morph/ reopens offline', async () => {
  await B.setOffline(true); await pb.goto(O + '/morph/'); await ready(pb, 40000);
  const w = await which(pb); await B.setOffline(false); assert(w.app === 'v6', 'got ' + w.app); return w;
});
await check('B3 fresh profile: /morph/v6/ and /morph/v5/ still open as themselves', async () => {
  await pb.goto(O + '/morph/v6/'); await ready(pb, 40000); const a = await which(pb);
  await pb.goto(O + '/morph/v5/'); await ready(pb, 40000); const c = await which(pb);
  assert(a.app === 'v6' && c.app === 'v5', JSON.stringify([a, c]));
  return { v6: a.app, v5: c.app, caches: await cacheKeys(pb) };
});
writeFileSync(join(OUT, 'promote-chromium.json'), JSON.stringify(results, null, 2));
await b.close(); await b2.close(); srv.close();
console.log(`${results.filter((r) => r.pass).length}/${results.length} passed`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
