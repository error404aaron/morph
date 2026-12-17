// Matched evidence for v4: the v1 look (Classic), v2 (WebGL 2), v3 (living matter) and v4 (MORPH Engine), all drawn by
// the v4 build (which keeps every earlier renderer selectable) at the same experiment, seed and tick.
// Usage: node scripts/compare4.mjs <v4-dist> [ticks=600] [outDir=artifacts/v4/compare]
// Both builds run the same deterministic simulation, so the script first checks that the two
// world hashes match: the pictures differ only in how the same state is drawn.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const DIR = resolve(process.argv[2] ?? 'dist');
const TICKS = Number(process.argv[3] ?? 600);
const OUTDIR = resolve(process.argv[4] ?? 'artifacts/v4/compare');
const ZOOM = 3;
const EXPS = ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure'];
mkdirSync(OUTDIR, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
function serve(dir, port) {
  const s = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = join(dir, p);
    if (!f.startsWith(dir)) return res.writeHead(403).end();
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(readFileSync(f));
  });
  return new Promise((r) => s.listen(port, '127.0.0.1', () => r(s)));
}
const srv = await serve(DIR, 4194);
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const errors = [];
// One page, reloaded per renderer: closing a context ends this single-process Chromium.
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page0 = await ctx.newPage();
let curQ = '';
page0.on('pageerror', (e) => errors.push(`${curQ}: ${e}`));
page0.on('console', (m) => { if (m.type() === 'error') errors.push(`${curQ}: ${m.text()}`); });
const mk = async (q) => {
  curQ = q;
  await page0.goto(`http://127.0.0.1:4194/?quality=2&renderer=${q}`);
  await page0.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 60000 });
  return page0;
};
const TAGS = [['v1', 'classic'], ['v2', 'enhanced'], ['v3', 'living'], ['v4', 'engine']];

const prep = (id, n) => `(async () => {
  const a = window.__morph; a.loadExperiment(${JSON.stringify(id)}, 1); a.playing = false; a.syncControls();
  for (let i = 0; i < ${n} - 12; i++) a.engine.tick();
  for (let i = 0; i < 12; i++) { await new Promise((r) => requestAnimationFrame(r)); a.engine.tick(); }
  for (let i = 0; i < 4; i++) await new Promise((r) => requestAnimationFrame(r));
  document.querySelector('#toast')?.classList.remove('show');
  return a.debug();
})()`;
const focal = `(() => { const w = window.__morph.engine.world; const W = 128, H = 176, S = 25; let best = [64, 88], bv = -1;
  for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
    for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * W + x + i]; if (t > 1) v++; }
    if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
  return best; })()`;

// One renderer at a time: four live GL pages on one software GPU starve each other.
// SHEET_ONLY=<log file>: recompose the sheet from screenshots already in OUTDIR, with tick/hash read from that run's log.
const state = {};
if (process.env.SHEET_ONLY) {
  for (const line of readFileSync(process.env.SHEET_ONLY, 'utf8').split('\n')) {
    const m = line.match(/^(v\d) (\S+) tick (\d+) hash (\w+)/);
    if (m) (state[m[2]] ??= []).push({ tag: m[1], tick: +m[3], hash: m[4], focal: null, render: null });
  }
}
for (const [tag, q] of process.env.SHEET_ONLY ? [] : TAGS) {
  const pg = await mk(q);
  for (const id of EXPS) {
    const st = await pg.evaluate(prep(id, TICKS));
    const [fx, fy] = await pg.evaluate(focal);
    await pg.screenshot({ path: `${OUTDIR}/${tag}-${id}.png` });
    await pg.evaluate(async ([x, y, z]) => {
      const v = window.__morph.renderer.view; const cam = v.camera;
      cam.zoomAt(z, x, y, true);
      const r = v.rect; const sx = r.x + x * r.scale, sy = r.y + y * r.scale;
      cam.pan((v.cssW / 2 - sx) / r.scale, (v.cssH * 0.45 - sy) / r.scale, true);
      for (let i = 0; i < 4; i++) await new Promise((res) => requestAnimationFrame(res));
    }, [fx, fy, ZOOM]);
    await pg.screenshot({ path: `${OUTDIR}/${tag}-${id}-close.png`, clip: { x: 0, y: 844 * 0.45 - 195, width: 390, height: 390 } });
    await pg.evaluate(() => window.__morph.renderer.view.camera.reset(true));
    (state[id] ??= []).push({ tag, tick: st.tick, hash: st.hash, focal: [fx, fy], render: st.render });
    console.log(tag, id, 'tick', st.tick, 'hash', st.hash);
  }
}
const rows = EXPS.map((id) => {
  const st = state[id];
  for (const s2 of st) if (s2.tick !== st[0].tick || s2.hash !== st[0].hash) throw new Error(`${id}: states differ ${JSON.stringify(st.map((x) => [x.tag, x.hash]))}`);
  return { id, tick: st[0].tick, hash: st[0].hash, focal: st[0].focal, render: st.map((s2) => s2.render) };
});

// Compose the sheet in the browser itself (no image libraries needed).
const img = (f) => 'data:image/png;base64,' + readFileSync(`${OUTDIR}/${f}`).toString('base64');
const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;background:#0b0d14;color:#cfd3e6;font:14px system-ui;padding:16px}
h1{font-size:18px;margin:0 0 4px} p{margin:0 0 12px;color:#8a90aa}
body{width:1880px}.row{display:grid;grid-template-columns:110px 150px 150px 150px 150px 270px 270px 270px 270px;gap:10px;align-items:start;margin-bottom:14px}
.row img{width:100%;display:block;border-radius:6px}
.close img{image-rendering:auto}.lab{font-size:12px;color:#8a90aa;margin-bottom:4px}</style>
<h1>MORPH: v1 look (Canvas 2D) vs v2 (WebGL 2) vs v3 (living matter) vs v4 (MORPH Engine, 3D metal): same experiment, seed 1, same tick, identical world hash</h1>
<p>Actual rendered frames, not mock-ups. All four drawn by the v4 build. Close-ups: ${ZOOM}× camera zoom on the busiest window, centre 390×390 of the screen. Headless Chromium on a software GPU (SwiftShader), High quality; not device frames.</p>
${rows.map((r) => `<div class=row><div><b>${r.id}</b><br><span class=lab>tick ${r.tick}<br>hash ${r.hash}</span></div>
${TAGS.map(([t]) => `<div><div class=lab>${t}</div><img src="${img(`${t}-${r.id}.png`)}"></div>`).join('')}
${TAGS.map(([t]) => `<div class=close><div class=lab>${t} close-up</div><img src="${img(`${t}-${r.id}-close.png`)}"></div>`).join('')}</div>`).join('')}`;
writeFileSync(`${OUTDIR}/compare.json`, JSON.stringify({ ticks: TICKS, zoom: ZOOM, rows, errors, sheetOnly: !!process.env.SHEET_ONLY }, null, 2));
await page0.goto('about:blank'); // stop the last renderer's frame loop before the big sheet screenshot
const sheet = await browser.newPage({ viewport: { width: 1912, height: 900 }, deviceScaleFactor: 1 });
await sheet.setContent(html);
await sheet.waitForTimeout(300);
await sheet.screenshot({ path: `${OUTDIR}/compare-sheet.png`, fullPage: true, timeout: 120000 });
await browser.close();
srv.close();
console.log('errors', errors.length);
