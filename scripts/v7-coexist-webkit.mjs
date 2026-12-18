// v7 next to the live site, checked in WebKit (WebKitGTK MiniBrowser over WebDriver) as GitHub Pages would serve it:
// the live gh-pages tree (v6 at /morph/, previews under /morph/vN/) and a v7 build at /morph/v7/.
// One browser profile plays the phone that already runs /morph/ and the v6 preview. Nothing in the gh-pages tree is changed.
// Requires Xvfb on DISPLAY and WebKitWebDriver on WD_PORT (default 4444), as e2e/webkit.mjs does.
// Usage: node scripts/v7-coexist-webkit.mjs <gh-pages-tree> <v7-dist> [outDir=artifacts/v7]
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ghp = resolve(process.argv[2]);
const v7 = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v7');
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
let online = true;
const srv = createServer((req, res) => {
  if (!online) return req.socket.destroy();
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
await new Promise((r) => srv.listen(4198, '127.0.0.1', r));
const O = 'http://localhost:4198';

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
const which = () => js(`return { app: window.__morph ? (window.__morph.renderer && window.__morph.renderer.kind === 'engine' ? (window.__morph.debug().render.engine || 'v5') : 'older') : 'none',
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

await check('W1 live /morph/ (v6) installs (a browser that already runs MORPH)', async () => {
  await go(O + '/morph/'); await ready(40000);
  await jsAsync('const done = arguments[arguments.length - 1]; navigator.serviceWorker.ready.then(() => done(1));');
  await go(O + '/morph/'); const w = await ready();
  assert(w.app === 'v6', 'expected v6, got ' + JSON.stringify(w));
  return { ...w, registrations: await regs() };
});
await check('W1b that browser also runs the v6 preview at /morph/v6/', async () => {
  await go(O + '/morph/v6/'); let w = await ready(40000);
  if (w.app !== 'v6') { await go(O + '/morph/v6/'); w = await ready(40000); }
  assert(w.app === 'v6', 'got ' + JSON.stringify(w)); return { ...w, registrations: await regs() };
});
await check('W2 /morph/v7/ in that browser starts v7 (no blank page)', async () => {
  const t0 = Date.now();
  await go(O + '/morph/v7/');
  const w = await ready(40000);
  assert(w.app === 'v7', 'expected v7, got ' + JSON.stringify(w));
  const r = await regs(); assert(r.includes('/morph/') && r.includes('/morph/v7/'), 'registrations ' + r);
  await shot('coexist-webkit-v6-browser-v7');
  return { ...w, registrations: r, ms: Date.now() - t0 };
});
await check('W3 a second visit to /morph/v7/ goes straight to v7', async () => {
  await go(O + '/morph/v7/'); const w = await ready();
  assert(w.app === 'v7', 'got ' + JSON.stringify(w)); return w;
});
await check('W4 /morph/ and /morph/v6/ are still v6 in that browser', async () => {
  await go(O + '/morph/'); const a = await ready(); await go(O + '/morph/v6/'); const c = await ready();
  assert(a.app === 'v6' && c.app === 'v6', JSON.stringify([a, c])); return { root: a, v6: c };
});
await check('W5 all three reopen with the server stopped', async () => {
  online = false;
  await go(O + '/morph/v7/'); const a = await ready();
  await go(O + '/morph/v6/'); const c = await ready();
  await go(O + '/morph/'); const d = await ready();
  online = true;
  assert(a.app === 'v7' && c.app === 'v6' && d.app === 'v6', JSON.stringify([a, c, d])); return { v7: a, v6: c, root: d };
});
await check('W6 caches stay separate (morph-main-, morph-v6-, morph-v7-)', async () => {
  await go(O + '/morph/v7/'); await ready();
  const k = await jsAsync('const done = arguments[arguments.length - 1]; caches.keys().then(done);');
  assert(k.some((x) => x.startsWith('morph-v7-')) && k.some((x) => x.startsWith('morph-v6-')) && k.some((x) => x.startsWith('morph-main-')), 'caches ' + k);
  return k;
});

const pass = results.filter((r) => r.pass).length;
console.log(`webkit coexist: ${pass}/${results.length} passed`);
writeFileSync(join(OUT, 'coexist-webkit-v7.json'), JSON.stringify({ engine: `${sess.capabilities.browserName} ${sess.capabilities.browserVersion}`, results }, null, 2));
await wd('DELETE', S).catch(() => {});
srv.close();
process.exit(pass === results.length ? 0 : 1);
