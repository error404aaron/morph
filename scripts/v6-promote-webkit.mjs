// Rehearses moving v6 to /morph/ in WebKit (WebKitGTK MiniBrowser over WebDriver). A local server plays GitHub
// Pages and switches from the current gh-pages tree (v1 at /morph/) to the staged tree (v6 at /morph/) mid-run.
// One browser profile plays the phone that already runs v1 and the v5 and v6 previews.
// Requires Xvfb on DISPLAY and WebKitWebDriver on WD_PORT (default 4444), as e2e/webkit.mjs does.
// Usage: node scripts/v6-promote-webkit.mjs <old-tree> <new-tree> [outDir=artifacts/v6/promote]
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const OLD = resolve(process.argv[2]);
const NEW = resolve(process.argv[3]);
const OUT = resolve(process.argv[4] ?? 'artifacts/v6/promote');
let tree = OLD;
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
let online = true;
const srv = createServer((req, res) => {
  if (!online) return req.socket.destroy();
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith('/morph/')) return res.writeHead(404).end();
  const base = tree;
  let f = join(base, p.slice('/morph/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(base) || !existsSync(f)) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=600' });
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
const which = () => js(`return { app: window.__morph ? (window.__morph.renderer && window.__morph.renderer.kind === 'engine' ? (window.__morph.debug().render.engine === 'v6' ? 'v6' : 'v5') : window.__morph.renderer && window.__morph.renderer.kind === 'living' ? 'v3' : (window.__morph.renderer && typeof window.__morph.renderer.kind === 'string') ? 'v2' : 'v1') : 'none',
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
const keys = () => jsAsync('const done = arguments[arguments.length - 1]; caches.keys().then(done);');
await wd('POST', `${S}/window/rect`, { width: 390, height: 844 });

await check('W1 before: v1 at /morph/ is installed', async () => {
  await go(O + '/morph/'); await ready();
  await jsAsync('const done = arguments[arguments.length - 1]; navigator.serviceWorker.ready.then(() => done(1));');
  await go(O + '/morph/'); const w = await ready();
  assert(w.app === 'v1', 'expected v1, got ' + JSON.stringify(w));
  return { ...w, registrations: await regs() };
});
await check('W2 before: the same browser also runs the v5 and v6 previews', async () => {
  for (const v of ['v5', 'v6']) {
    await go(O + `/morph/${v}/`); let w = await ready(40000);
    if (w.app !== v) { await go(O + `/morph/${v}/`); w = await ready(40000); }
    assert(w.app === v, `expected ${v}, got ` + JSON.stringify(w));
  }
  return { registrations: await regs(), caches: await keys() };
});

tree = NEW; // the push to gh-pages
console.log('--- tree switched to the staged v6 root ---');

await check('W3 after: opening /morph/ moves the browser to v6 (counting opens)', async () => {
  const seen = [];
  let opens = 0;
  while (opens < 4) {
    opens++;
    await go(O + '/morph/'); const w = await ready(40000); seen.push(w.app);
    if (w.app === 'v6') break;
    await sleep(3000);
  }
  assert(seen.at(-1) === 'v6', 'never reached v6: ' + seen);
  await shot('promote-webkit-after');
  return { opens, seen, registrations: await regs() };
});
await check('W4 after: the v5 and v6 previews still open as themselves', async () => {
  const out = {};
  for (const v of ['v5', 'v6']) {
    await go(O + `/morph/${v}/`); let w = await ready(40000);
    if (w.app !== v) { await go(O + `/morph/${v}/`); w = await ready(40000); }
    out[v] = w.app;
  }
  assert(out.v5 === 'v5' && out.v6 === 'v6', JSON.stringify(out)); return out;
});
await check('W5 after: /morph/ and both previews reopen with the server stopped', async () => {
  online = false;
  const out = {};
  for (const [k, u] of [['root', '/morph/'], ['v5', '/morph/v5/'], ['v6', '/morph/v6/']]) { await go(O + u); out[k] = (await ready()).app; }
  online = true;
  assert(out.root === 'v6' && out.v5 === 'v5' && out.v6 === 'v6', JSON.stringify(out)); return out;
});
await check('W6 after: v1 offline copy replaced; preview copies kept', async () => {
  await go(O + '/morph/'); await ready();
  const k = await keys();
  assert(k.some((x) => x.startsWith('morph-main-')), 'no main cache ' + k);
  assert(!k.some((x) => /^morph-[0-9a-f]{12}$/.test(x)), 'v1 cache still there ' + k);
  assert(k.some((x) => x.startsWith('morph-v5-')) && k.some((x) => x.startsWith('morph-v6-')), 'a preview cache is gone ' + k);
  return k;
});

const pass = results.filter((r) => r.pass).length;
console.log(`webkit promote: ${pass}/${results.length} passed`);
writeFileSync(join(OUT, 'promote-webkit.json'), JSON.stringify({ engine: `${sess.capabilities.browserName} ${sess.capabilities.browserVersion}`, results }, null, 2));
await wd('DELETE', S).catch(() => {});
srv.close();
process.exit(pass === results.length ? 0 : 1);
