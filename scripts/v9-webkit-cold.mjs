// Cold first load in WebKitGTK (software renderer): fresh profile and shader cache, time until the app ticks, then until
// it has drawn N frames. Usage: DISPLAY=:99 node scripts/v9-webkit-cold.mjs <dist> [runs]; EMU only, never a phone figure.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, existsSync, statSync, rmSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { tmpdir } from 'node:os';
const DIR = resolve(process.argv[2]), RUNS = Number(process.argv[3] || 1), PORT = Number(process.env.PORT || 4471), WP = PORT + 1;
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let k = 0; k < RUNS; k++) {
  const home = mkdtempSync(join(tmpdir(), 'wkcold-'));
  const env = { ...process.env, HOME: home, XDG_CACHE_HOME: home + '/c', XDG_DATA_HOME: home + '/d', XDG_CONFIG_HOME: home + '/f' };
  const d = spawn('WebKitWebDriver', ['--port=' + WP], { env, stdio: 'ignore', detached: true });
  await sleep(700);
  const wd = async (m, p, b) => { const r = await fetch(`http://127.0.0.1:${WP}${p}`, { method: m, headers: { 'content-type': 'application/json' }, body: b ? JSON.stringify(b) : undefined }); const j = await r.json(); if (j.value?.error) throw new Error(j.value.error + ' ' + j.value.message); return j.value; };
  const s = await wd('POST', '/session', { capabilities: { alwaysMatch: { browserName: 'MiniBrowser', timeouts: { script: 400000, pageLoad: 400000 }, 'webkitgtk:browserOptions': { binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args: ['--automation'] } } } });
  const S = '/session/' + s.sessionId;
  await wd('POST', S + '/window/rect', { width: 390, height: 844 });
  const t0 = Date.now();
  await wd('POST', S + '/url', { url: `http://127.0.0.1:${PORT}/` });
  let a = 0, b = 0, info = null;
  while (Date.now() - t0 < 300000) {
    let v = null; try { v = await wd('POST', S + '/execute/sync', { script: 'return window.__morph ? { t: window.__morph.debug().tick, r: window.__morph.renderer.kind, fx9: window.__morph.renderer.fx9 } : null', args: [] }); } catch {}
    if (v && v.t > 0 && !a) a = Date.now() - t0;
    if (v && v.t > 30) { b = Date.now() - t0; info = v; break; }
    await sleep(100);
  }
  console.log(JSON.stringify({ dist: DIR, run: k + 1, firstTickMs: a, tick30Ms: b, info }));
  await wd('DELETE', S).catch(() => {});
  try { process.kill(-d.pid); } catch {}
  await sleep(300); rmSync(home, { recursive: true, force: true });
}
srv.close(); process.exit(0);
