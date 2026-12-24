// v9 exactness: every v9 effect off must give the v8 image (reference build = v8.2.15-rc.2). FX = v8 effects (both builds), FX9 = v9 effects (candidate only, default 0).
// Usage: node scripts/v7b1-xbuild.mjs <dist-reference> <dist-candidate> -> artifacts/v8/xbuild.json
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIRS = [resolve(process.argv[2]), resolve(process.argv[3])];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const servers = await Promise.all(DIRS.map((DIR, k) => new Promise((ok) => {
  const srv = createServer((req, res) => {
    let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
  });
  srv.listen(4371 + k, '127.0.0.1', () => ok(srv));
})));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const pages = [];
for (let k = 0; k < 2; k++) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${4371 + k}/?renderer=engine`);
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
  pages.push(page);
}
const FX = Number(process.env.FX || 0); const FX9 = Number(process.env.FX9 || 0); const S6 = process.env.S6 !== undefined ? Number(process.env.S6) : null; // v8.2: FX=1839 compares two v8 builds with all eight effects on
const render = (page, exp, q, full) => page.evaluate(({ exp, q, full, FX, S6, FX9 }) => {
  const m = window.__morph, r = m.renderer;
  m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
  m.playing = false; m.syncControls(); m.setQuality(q);
  r.v7 = true; r.fx8 = FX; if ('fx9' in r) r.fx9 = FX9; if (S6 !== null) r.s8[6] = S6; r.skip.add('particles'); r.snap(); r.view.camera.reset(true);
  const w = m.engine.world, now = 100000;
  for (let i = 0; i < 4; i++) { r.time = 12.5; r.draw(w, now, 0); }
  const img = r.readFrame(), cache = r.readCache();
  r.skip.delete('particles');
  const h = (a) => { let x = 2166136261 >>> 0; const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < b.length; i++) x = Math.imul(x ^ b[i], 16777619) >>> 0; return x.toString(16); };
  return { img: full ? Array.from(img) : h(img), cache: cache ? cache.map(h).join(',') : 'none', n: img.length, quality: r.stats().quality, buffer: r.stats().buffer.join('x') };
}, { exp, q, full, FX, S6, FX9 });
const rows = [];
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  for (const q of (process.env.QS || '0,1,2,3').split(',').map(Number)) {
    const [a, b] = [await render(pages[0], exp, q, false), await render(pages[1], exp, q, false)];
    const row = { exp, quality: a.quality, buffer: a.buffer, imageSame: a.img === b.img, cacheSame: a.cache === b.cache, channels: a.n };
    if (!row.imageSame) {
      const [A, B] = [await render(pages[0], exp, q, true), await render(pages[1], exp, q, true)];
      let d = 0, mx = 0, over = 0; const THR = Number(process.env.THR || 255); for (let i = 0; i < A.img.length; i++) { const e = Math.abs(A.img[i] - B.img[i]); if (e) { d++; mx = Math.max(mx, e); if (e > THR) over++; } }
      Object.assign(row, { channelsDiffer: d, maxDiff: mx }); if (process.env.THR) row.over = over;
      if (process.env.POS) { const W = Number(a.buffer.split('x')[0]); const pos = []; for (let i = 0; i < A.img.length && pos.length < 12; i += 4) if (A.img[i] !== B.img[i] || A.img[i + 1] !== B.img[i + 1] || A.img[i + 2] !== B.img[i + 2]) pos.push([(i / 4) % W, Math.floor(i / 4 / W), A.img.slice(i, i + 3).join('/'), B.img.slice(i, i + 3).join('/')]); row.pos = pos; }
    }
    rows.push(row); console.log(JSON.stringify(row));
  }
}
mkdirSync(process.env.OUTDIR || 'artifacts/v8', { recursive: true });
writeFileSync((process.env.OUTDIR || 'artifacts/v8') + '/' + (process.env.OUTNAME || 'xbuild.json'), JSON.stringify({ fx8: FX, note: 'SwiftShader. Same frozen frame (seed 1, 300 ticks, paused, time fixed, particles off, v7 path) rendered by the reference and candidate builds; FNV-1a hashes of the 8-bit presented frame and of both surface-cache targets.', reference: DIRS[0], candidate: DIRS[1], rows }, null, 1));
await browser.close(); servers.forEach((s) => s.close());
