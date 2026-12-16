// Where does a v3 frame go? Times draw() with and without gl.finish(), and each pass alone.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const dir = resolve(process.argv[2] ?? 'dist');
const Q = process.argv[3] ?? '0';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4196, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, serviceWorkers: 'block' })).newPage();
await page.goto(`http://127.0.0.1:4196/?renderer=${process.env.R ?? 'living'}&quality=${Q}`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5);
const r = await page.evaluate(async () => {
  const a = window.__morph; a.loadExperiment('selection-pressure', 1); for (let i = 0; i < 600; i++) a.engine.tick();
  a.playing = false; a.syncControls();
  const R = a.renderer; const gl = R.canvas.getContext('webgl2');
  const w = a.engine.world;
  for (let i = 0; i < 5; i++) await new Promise((r) => requestAnimationFrame(r));
  const px = new Uint8Array(4); const sync = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
  const time = (fn, n = 10) => { sync(); const t0 = performance.now(); for (let i = 0; i < n; i++) { fn(); sync(); } return (performance.now() - t0) / n; };
  const out = {};
  out.drawJsOnly = (() => { let s = 0; for (let i = 0; i < 20; i++) { const t0 = performance.now(); R.draw(w, 0, 16); s += performance.now() - t0; gl.finish(); } return s / 20; })();
  out.drawFinished = time(() => R.draw(w, 0, 16));
  out.clearOnly = time(() => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clear(gl.COLOR_BUFFER_BIT); });
  out.pack = R.pack ? time(() => R.pack(w)) : null;
  // empty world: background + post only
  const E = JSON.parse(JSON.stringify({})); const blank = { ...w, type: new Uint8Array(w.n), blue: new Uint8Array(w.n) };
  out.drawEmptyWorld = time(() => R.draw(blank, 0, 16));
  if ('skip' in R) { for (const k of [1, 2, 3]) { R.skip = k; out['skip' + k] = time(() => R.draw(w, 0, 16)); } R.skip = 0; }
  const raf = async (n) => { const f = []; let l = performance.now(); for (let i = 0; i < n; i++) { await new Promise((r) => requestAnimationFrame(r)); const t = performance.now(); f.push(t - l); l = t; } f.sort((x, y) => x - y); return f[f.length >> 1]; };
  out.rafPaused = await raf(40);
  a.playing = true; a.syncControls();
  out.rafPlaying = await raf(40);
  const tick0 = performance.now(); for (let i = 0; i < 20; i++) a.engine.tick(); out.tickMs = (performance.now() - tick0) / 20;
  return out;
});
console.log(Q, JSON.stringify(r));
await browser.close(); srv.close();
