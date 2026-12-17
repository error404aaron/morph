// The normal-Safari blank-page fix, checked in WebKit (WebKitGTK MiniBrowser over WebDriver) as GitHub Pages
// would serve it: the live gh-pages tree (v1 at /morph/, v2 preview at /morph/v2/) and a v5 build at /morph/v5/ (v3 and v4 previews as live).
// One browser profile plays the phone that already runs v1. Nothing in the gh-pages tree is changed.
// Requires Xvfb on DISPLAY and WebKitWebDriver on WD_PORT (default 4444), as e2e/webkit.mjs does.
// Usage: node scripts/v5-coexist-webkit.mjs <gh-pages-tree> <v5-dist> [outDir=artifacts/v5]
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v5 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v5');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
let online = true;
const srv = createServer((req, res) => {
  if (!online) return req.socket.destroy();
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
const O = 'http://localhost:4196';

const WD = `http://127.0.0.1:${process.env.WD_PORT ?? 4444}`;
async function wd(method, path, body) {
  const r = await fetch(WD + path, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (j.value && j.value.error) throw new Error(`${j.value.error}: ${j.value.message}`);
  return j.value;
}
const sess = await wd('POST', '/session', {
  capabilities: { alwaysMatch: { browserName: 'MiniBrowser', 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } },
});
const S = `/session/${sess.sessionId}`;
const js = (script, ...args) => wd('POST', `${S}/execute/sync`, { script, args });
const jsAsync = (script, ...args) => wd('POST', `${S}/execute/async`, { script, args });
const go = (url) => wd('POST', `${S}/url`, { url });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const assert = (c, m) => { if (!c) throw new Error(m); };
const which = () => js(`return { app: window.__morph ? (window.__morph.renderer && window.__morph.renderer.kind === 'engine' ? (window.__morph.debug().render.engine === 'v5' ? 'v5' : 'v4') : window.__morph.renderer && window.__morph.renderer.kind === 'living' ? 'v3' : (window.__morph.renderer && typeof window.__morph.renderer.kind === 'string') ? 'v2' : 'v1') : 'none',
  tick: window.__morph ? window.__morph.debug().tick : null, path: location.pathname, title: document.title, text: (document.body && document.body.innerText || '').slice(0, 80) }`);
async function ready(timeout = 30000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) {
    try { const w = await which(); if (w.app !== 'none' && w.tick > 3) return w; } catch {}
    await sleep(250);
  }
  return which();
}
const regs = () => jsAsync('const done = arguments[arguments.length - 1]; navigator.serviceWorker.getRegistrations().then((r) => done(r.map((x) => new URL(x.scope).pathname).sort()));');
async function shot(name) { writeFileSync(join(OUT, `${name}.png`), Buffer.from(await wd('GET', `${S}/screenshot`), 'base64')); }
const results = [];
const check = async (name, fn) => {
  try { const v = await fn(); results.push({ name, pass: true, v }); console.log('PASS', name, JSON.stringify(v)); }
  catch (e) { results.push({ name, pass: false, error: String(e.message ?? e) }); console.log('FAIL', name, e.message ?? e); }
};
await wd('POST', `${S}/window/rect`, { width: 390, height: 844 });

await check('W1 live v1 installs at /morph/ (a browser that already runs v1)', async () => {
  await go(O + '/morph/'); await ready();
  await jsAsync('const done = arguments[arguments.length - 1]; navigator.serviceWorker.ready.then(() => done(1));');
  await go(O + '/morph/'); const w = await ready();
  assert(w.app === 'v1', 'expected v1, got ' + JSON.stringify(w));
  return { ...w, registrations: await regs() };
});
await check('W1b control: /morph/v2/ in that browser shows the blank page (the defect, reproduced)', async () => {
  await go(O + '/morph/v2/'); await sleep(2500);
  const w = await which();
  assert(w.app === 'none', 'expected no app (blank page), got ' + JSON.stringify(w));
  await shot('coexist-webkit-v1-browser-v2-blank');
  return { ...w, registrations: await regs() };
});
await check('W2 /morph/v5/ in that browser starts v5 (previously a blank page)', async () => {
  const t0 = Date.now();
  await go(O + '/morph/v5/');
  const w = await ready(40000);
  assert(w.app === 'v5', 'expected v5, got ' + JSON.stringify(w));
  const r = await regs(); assert(r.includes('/morph/') && r.includes('/morph/v5/'), 'registrations ' + r);
  await shot('coexist-webkit-v1-browser-v5');
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('W3 a second visit to /morph/v5/ goes straight to v5', async () => {
  await go(O + '/morph/v5/'); const w = await ready();
  assert(w.app === 'v5', 'got ' + JSON.stringify(w));
  const bridge = await js("return [...document.scripts].some((s) => (s.getAttribute('src') || '').includes('index-nmjz8q50'))");
  assert(!bridge, 'bridge ran again'); return w;
});
await check('W4 /morph/ is still v1 in that browser', async () => {
  await go(O + '/morph/'); const w = await ready(); assert(w.app === 'v1', 'got ' + JSON.stringify(w)); return w;
});
await check('W4b the v3 preview at /morph/v3/ still starts v3 in that browser', async () => {
  await go(O + '/morph/v3/'); const w = await ready(40000); assert(w.app === 'v3', 'got ' + JSON.stringify(w)); return w;
});
await check('W4c the v4 preview at /morph/v4/ still starts v4 in that browser', async () => {
  await go(O + '/morph/v4/'); let w = await ready(40000);
  if (w.app !== 'v4') { await go(O + '/morph/v4/'); w = await ready(40000); }
  assert(w.app === 'v4', 'got ' + JSON.stringify(w)); return w;
});
await check('W5 both apps reopen with the server stopped', async () => {
  online = false;
  await go(O + '/morph/v5/'); const a = await ready();
  await go(O + '/morph/'); const c = await ready();
  online = true;
  assert(a.app === 'v5' && c.app === 'v1', JSON.stringify([a, c])); return { v5: a, v1: c };
});
await check('W6 caches stay separate (v1 cache kept, v5 under morph-v5-)', async () => {
  await go(O + '/morph/v5/'); await ready();
  const k = await jsAsync('const done = arguments[arguments.length - 1]; caches.keys().then(done);');
  assert(k.some((x) => x.startsWith('morph-v5-')) && k.some((x) => /^morph-[0-9a-f]{6,}$/.test(x)), 'caches ' + k);
  return k;
});

const pass = results.filter((r) => r.pass).length;
console.log(`webkit coexist: ${pass}/${results.length} passed`);
writeFileSync(join(OUT, 'coexist-webkit-v5.json'), JSON.stringify({ engine: `${sess.capabilities.browserName} ${sess.capabilities.browserVersion}`, results }, null, 2));
await wd('DELETE', S).catch(() => {});
srv.close();
process.exit(pass === results.length ? 0 : 1);
