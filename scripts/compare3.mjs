// Matched evidence: v1.0.0 (Canvas 2D) vs v2 (WebGL 2) vs v3 (living matter) at the same experiment, seed and tick.
// Usage: node scripts/compare3.mjs <v1-dist> <v2-dist> <v3-dist> [ticks=600] [outDir=artifacts/v3]
// Both builds run the same deterministic simulation, so the script first checks that the two
// world hashes match: the pictures differ only in how the same state is drawn.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const [v1Dir, v2Dir, v3Dir] = [process.argv[2], process.argv[3], process.argv[4]].map((d) => resolve(d));
const TICKS = Number(process.argv[5] ?? 600);
const OUTDIR = resolve(process.argv[6] ?? 'artifacts/v3');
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
const s1 = await serve(v1Dir, 4191);
const s2 = await serve(v2Dir, 4192);
const s3 = await serve(v3Dir, 4193);
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const mk = async (url) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  await p.goto(url);
  await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5);
  return p;
};
const v1 = await mk('http://127.0.0.1:4191/');
const v2 = await mk('http://127.0.0.1:4192/?quality=2'); // High: the iPhone's starting level
const v3 = await mk('http://127.0.0.1:4193/?quality=2&renderer=living');

// Advance headless to TICKS-20, then 20 single ticks on real frames so v2 shows live growth/particles.
const prep = (id, n) => `(async () => {
  const a = window.__morph; a.loadExperiment(${JSON.stringify(id)}, 1); a.playing = false; a.syncControls();
  for (let i = 0; i < ${n} - 20; i++) a.engine.tick();
  for (let i = 0; i < 20; i++) { await new Promise((r) => requestAnimationFrame(r)); a.engine.tick(); }
  document.querySelector('#toast')?.classList.remove('show');
  return a.debug();
})()`;
// The busiest 25x25-cell window (non-empty, non-wall cells), for the close-up.
const focal = `(() => { const w = window.__morph.engine.world; const W = 128, H = 176, S = 25; let best = [64, 88], bv = -1;
  for (let y = 0; y + S <= H; y += 4) for (let x = 0; x + S <= W; x += 4) { let v = 0;
    for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * W + x + i]; if (t > 1) v++; }
    if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; } }
  return best; })()`;
const clipFor = (rect, fx, fy, half) => ({ x: rect.x + (fx - half) * rect.scale, y: rect.y + (fy - half) * rect.scale, width: 2 * half * rect.scale, height: 2 * half * rect.scale });

const rows = [];
for (const id of EXPS) {
  const [a, b, c] = await Promise.all([v1.evaluate(prep(id, TICKS)), v2.evaluate(prep(id, TICKS)), v3.evaluate(prep(id, TICKS))]);
  if (a.tick !== b.tick || a.hash !== b.hash) throw new Error(`${id}: states differ v1 ${a.tick}/${a.hash} v2 ${b.tick}/${b.hash}`);
  if (a.tick !== c.tick || a.hash !== c.hash) throw new Error(`${id}: states differ v1 ${a.tick}/${a.hash} v3 ${c.tick}/${c.hash}`);
  await v2.waitForTimeout(700); // growth animation settles
  await v1.screenshot({ path: `${OUTDIR}/v1-${id}.png` });
  await v2.screenshot({ path: `${OUTDIR}/v2-${id}.png` });
  await v3.screenshot({ path: `${OUTDIR}/v3-${id}.png` });
  const [fx, fy] = await v2.evaluate(focal);
  const half = 12; // a 24x24-cell window: fits the zoomed screen width (128 / 3 = 42 cells)
  await v1.screenshot({ path: `${OUTDIR}/v1-${id}-close.png`, clip: clipFor(a.rect, fx, fy, half) });
  for (const [pg, tag] of [[v2, 'v2'], [v3, 'v3']]) {
  await pg.evaluate(([x, y, z]) => {
    // zoom in on the focal cell, then pan it to the middle of the screen so the close-up is fully on screen
    const v = window.__morph.renderer.view; const cam = v.camera;
    cam.zoomAt(z, x, y, true);
    const r = v.rect; const sx = r.x + x * r.scale, sy = r.y + y * r.scale;
    cam.pan((v.cssW / 2 - sx) / r.scale, (v.cssH * 0.45 - sy) / r.scale, true);
  }, [fx, fy, ZOOM]);
  await pg.waitForTimeout(500);
  const bz = await pg.evaluate(() => window.__morph.debug());
  await pg.screenshot({ path: `${OUTDIR}/${tag}-${id}-close.png`, clip: clipFor(bz.rect, fx, fy, half) });
  await pg.evaluate(() => window.__morph.renderer.view.camera.reset(true));
  }
  rows.push({ id, tick: a.tick, hash: a.hash, focal: [fx, fy], cells: half * 2, v2render: b.render, v3render: c.render });
  console.log(id, 'tick', a.tick, 'hash', a.hash, 'focal', fx, fy);
}

// Compose the sheet in the browser itself (no image libraries needed).
const img = (f) => 'data:image/png;base64,' + readFileSync(`${OUTDIR}/${f}`).toString('base64');
const html = `<!doctype html><meta charset=utf-8><style>
body{margin:0;background:#0b0d14;color:#cfd3e6;font:14px system-ui;padding:16px}
h1{font-size:18px;margin:0 0 4px} p{margin:0 0 12px;color:#8a90aa}
.row{display:grid;grid-template-columns:120px 170px 170px 170px 220px 220px 220px;gap:10px;align-items:start;margin-bottom:14px}
.row img{width:100%;display:block;border-radius:6px}
.close img{image-rendering:auto}.lab{font-size:12px;color:#8a90aa;margin-bottom:4px}</style>
<h1>MORPH v1.0.0 (Canvas 2D) vs v2 (WebGL 2) vs v3 (living matter engine): same experiment, seed 1, same tick, identical world hash</h1>
<p>Actual rendered frames, not mock-ups. Close-ups: the same ${rows[0].cells}×${rows[0].cells}-cell window. v1 is its 390×844 screen enlarged; v2 and v3 are drawn at ${ZOOM}× camera zoom. Headless Chromium on a software GPU (SwiftShader), High quality.</p>
${rows.map((r) => `<div class=row><div><b>${r.id}</b><br><span class=lab>tick ${r.tick}<br>hash ${r.hash}</span></div>
<div><div class=lab>v1</div><img src="${img(`v1-${r.id}.png`)}"></div><div><div class=lab>v2</div><img src="${img(`v2-${r.id}.png`)}"></div><div><div class=lab>v3</div><img src="${img(`v3-${r.id}.png`)}"></div>
<div class=close><div class=lab>v1 close-up</div><img src="${img(`v1-${r.id}-close.png`)}"></div><div class=close><div class=lab>v2 close-up</div><img src="${img(`v2-${r.id}-close.png`)}"></div><div class=close><div class=lab>v3 close-up</div><img src="${img(`v3-${r.id}-close.png`)}"></div></div>`).join('')}`;
const sheet = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
await sheet.setContent(html);
await sheet.waitForTimeout(300);
await sheet.screenshot({ path: `${OUTDIR}/compare-sheet.png`, fullPage: true });
writeFileSync(`${OUTDIR}/compare.json`, JSON.stringify({ ticks: TICKS, zoom: ZOOM, rows }, null, 2));
await browser.close();
s1.close();
s2.close();
s3.close();
