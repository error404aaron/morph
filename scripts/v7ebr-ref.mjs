// EBR research (SwiftShader, relative only): is EBR's image change the same as Auto's own resolution step?
// Three pages in lockstep from the same deterministic state: exact (EBR off, full resolution), EBR on at scale S, and
// Auto's step to S (smaller canvas, scaled up here with the same bilinear filter a browser uses). Also EBR at scale 1
// must be identical to exact. Usage: SC=0.8 node scripts/v7ebr-ref.mjs <dist> [frames]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const N = Number(process.argv[3] || 8); const PORT = 4383; const SC = Number(process.env.SC || 0.8);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const pages = [];
for (let k = 0; k < 4; k++) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
  pages.push(page);
}
// kind: 0 exact, 1 EBR at SC, 2 Auto step to SC, 3 EBR at scale 1
const setup = (page, scene, kind) => page.evaluate(async ({ scene, kind, SC }) => {
  const m = window.__morph, r = m.renderer;
  m.dbgIdle = true; await new Promise((res) => setTimeout(res, 300));
  m.quality.setMode(2, performance.now());
  m.loadExperiment(scene, 1); for (let i = 0; i < 300; i++) m.engine.tick();
  r.v7 = true; r.off7.clear(); r.skip.add('particles'); r.profile = false;
  if (kind === 0 || kind === 2) r.off7.add('ebr');
  r.ebrScale = kind === 3 ? 1 : SC;
  m.quality.fine = true; m.quality.scaleIdx = kind === 2 ? (SC === 0.8 ? 2 : 1) : 0;
  r.snap(); window.__t = 50000; r.time = 12.5;
}, { scene, kind, SC });
const step = (page) => page.evaluate(() => {
  const m = window.__morph, r = m.renderer;
  m.engine.tick(); window.__t += 1000 / 60;
  r.draw(m.engine.world, window.__t, 1000 / 60);
  const img = r.readFrame();
  let s = ''; for (let i = 0; i < img.length; i += 32768) s += String.fromCharCode.apply(null, img.subarray(i, i + 32768));
  return { w: r.canvas.width, h: r.canvas.height, ebr: r.why7.ebr, img: btoa(s) };
});
const up = (src, sw, sh, W, H) => {
  const out = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) {
    const fy = Math.min(Math.max((y + 0.5) * sh / H - 0.5, 0), sh - 1), y0 = Math.floor(fy), y1 = Math.min(y0 + 1, sh - 1), ty = fy - y0;
    for (let x = 0; x < W; x++) {
      const fx = Math.min(Math.max((x + 0.5) * sw / W - 0.5, 0), sw - 1), x0 = Math.floor(fx), x1 = Math.min(x0 + 1, sw - 1), tx = fx - x0;
      for (let c = 0; c < 4; c++) {
        const a = src[(y0 * sw + x0) * 4 + c] * (1 - tx) + src[(y0 * sw + x1) * 4 + c] * tx;
        const b = src[(y1 * sw + x0) * 4 + c] * (1 - tx) + src[(y1 * sw + x1) * 4 + c] * tx;
        out[(y * W + x) * 4 + c] = Math.round(a * (1 - ty) + b * ty);
      }
    }
  }
  return out;
};
const cmp = (A, B) => {
  let d = 0, d8 = 0, sum = 0;
  for (let i = 0; i < A.length; i++) { if ((i & 3) === 3) continue; const e = Math.abs(A[i] - B[i]); if (e) { d++; sum += e; if (e > 8) d8++; } }
  const ch = (A.length / 4) * 3;
  return { pctDiff: +(100 * d / ch).toFixed(2), pctOver8: +(100 * d8 / ch).toFixed(2), meanAbs: +(sum / ch).toFixed(2) };
};
const out = { note: `SwiftShader dpr 1, High, particles off, scale ${SC}; relative only`, scenes: [] };
for (const scene of ['crystal-garden', 'replicator-soup', 'selection-pressure', 'healing-bridge']) {
  for (let k = 0; k < 4; k++) await setup(pages[k], scene, k);
  const rows = [];
  for (let f = 0; f < N; f++) {
    const r = await Promise.all(pages.map(step));
    const I = r.map((x) => Buffer.from(x.img, 'base64'));
    if (f < 3) continue;
    const W = r[0].w, H = r[0].h;
    const autoUp = up(I[2], r[2].w, r[2].h, W, H);
    rows.push({ ebrOn: r[1].ebr, autoSize: `${r[2].w}x${r[2].h}`, ebrVsExact: cmp(I[1], I[0]), autoVsExact: cmp(autoUp, I[0]), ebrVsAuto: cmp(I[1], autoUp), scale1VsExact: cmp(I[3], I[0]) });
  }
  out.scenes.push({ scene, rows });
  const l = rows[rows.length - 1];
  console.log(`${scene.padEnd(19)} EBR ${l.ebrOn} auto ${l.autoSize} · EBR vs exact mean ${l.ebrVsExact.meanAbs} (>8: ${l.ebrVsExact.pctOver8}%) · Auto step vs exact mean ${l.autoVsExact.meanAbs} (>8: ${l.autoVsExact.pctOver8}%) · EBR vs Auto mean ${l.ebrVsAuto.meanAbs} · EBR at 1 vs exact ${l.scale1VsExact.pctDiff}%`);
}
mkdirSync('artifacts/v7-ebr', { recursive: true });
writeFileSync(`artifacts/v7-ebr/ref-${SC}.json`, JSON.stringify(out));
await browser.close(); srv.close();
