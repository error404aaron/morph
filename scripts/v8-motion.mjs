// v8 temporal stability (SwiftShader, relative only): a slow orbit over a zoomed view, frozen sim and time; counts
// pixels whose luminance jumps by more than POP/255 between consecutive frames ("pops": glints switching on or off).
// Usage: node scripts/v8-motion.mjs <dist> <outdir> name=fx[:s0/../s7],... ; env EXP (default crystal-garden), N (frames), ZOOM,
// FX/FY (zoom point as plate fractions), STATIC=1 (camera still, time runs), MASK=all (whole frame; default crystal colours).
// The mask is taken from the FIRST configuration listed and reused for the others: list the reference (v7) first.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = resolve(process.argv[3]);
const LOOKS = process.argv[4].split(',').map((x) => { const [n, rest] = x.split('='); const [fx, st] = rest.split(':'); return { n, fx: Number(fx), s: st ? st.split('/').map(Number) : null }; });
const SPIKE = Number(process.env.SPIKE || 24), PORT = Number(process.env.PORT || 4411), N = Number(process.env.N || 16), POP = Number(process.env.POP || 48), ZOOM = Number(process.env.ZOOM || 3);
mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const rows = [];
for (const { n, fx, s } of LOOKS) {
  const d = await page.evaluate(([exp, fx, s, N, POP, ZOOM, SPIKE, FX, FY, STATIC, MASKALL]) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    const w0 = m.engine.world;
    r.v7 = true; r.fx8 = fx; if (s) r.s8.set(s); r.skip.add('particles'); r.off7.add('ebr'); r.snap(); r.view.camera.reset(true);
    // zoom onto a point given as plate fractions (FX, FY), so the stones fill the view
    r.view.camera.zoomAt(ZOOM, w0.w * FX, w0.h * FY, true);
    const w = m.engine.world, now = 100000;
    const lum = (px) => { const L = new Float32Array(px.length / 4); for (let i = 0; i < L.length; i++) L[i] = 0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]; return L; };
    // crystal mask (crystal-garden): blue, teal, violet and white stones; the bronze grain and grey plate are excluded
    let mask = null;
    const mk = (px) => { const M = new Uint8Array(px.length / 4); for (let i = 0; i < M.length; i++) { const R = px[i * 4], G = px[i * 4 + 1], B = px[i * 4 + 2]; M[i] = MASKALL ? 1 : B - R > 12 || (Math.min(R, G, B) > 170 && B >= R - 6) ? 1 : 0; } return M; };
    let first = null, smap = null, prev = null, prevD = null, pops = 0, small = 0, total = 0, spikes = 0;
    const per = [];
    for (let k = 0; k < N; k++) {
      // STATIC=1: camera still, time runs at 60 fps (anything that blinks on its own shows up); else a slow orbit
      if (STATIC) { r.view.orbit.yaw = 0; for (let i = 0; i < 2; i++) { r.time = 12.5 + k / 60; r.draw(w, now, 0); } }
      else { r.view.orbit.yaw = -0.03 + k * 0.004; for (let i = 0; i < 2; i++) { r.time = 12.5; r.draw(w, now, 0); } }
      const px = r.readFrame();
      const L = lum(px);
      if (!mask) { mask = window.__v8mask ?? (window.__v8mask = mk(px)); first = px.slice(); smap = new Uint8Array(L.length); }
      if (prev) {
        const D = new Float32Array(L.length);
        let p = 0, n = 0;
        for (let i = 0; i < L.length; i++) {
          D[i] = L[i] - prev[i];
          if (!mask[i]) continue; n++;
          const e = Math.abs(D[i]); if (e > POP) p++; else if (e > 4) small++;
          // a spike: up then down (or down then up) by more than SPIKE in two consecutive steps; an edge sliding past
          // a pixel changes it once, a glint that blinks changes it and changes it back
          if (prevD && Math.abs(D[i]) > SPIKE && Math.abs(prevD[i]) > SPIKE && Math.sign(D[i]) !== Math.sign(prevD[i])) { spikes++; if (smap[i] < 255) smap[i]++; }
        }
        pops += p; per.push(p); total += n; prevD = D;
      }
      prev = L;
    }
    const b64 = (a) => { let bin = ''; for (let i = 0; i < a.length; i += 0x8000) bin += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(bin); };
    const img = b64(first), spk = b64(smap), W = r.canvas.width, H = r.canvas.height;
    r.skip.delete('particles'); r.view.orbit.yaw = 0; r.view.camera.reset(true);
    return { img, spk, W, H, spikes, spikesPerFrame: Math.round(spikes / (N - 2)), maskPx: mask.reduce((a, b) => a + b, 0), pops, popsPerFrame: Math.round(pops / (N - 1)), popShare: +(pops / total * 100).toFixed(4), per };
  }, [process.env.EXP || 'crystal-garden', fx, s, N, POP, ZOOM, SPIKE, Number(process.env.FX || 0.72), Number(process.env.FY || 0.37), process.env.STATIC === '1', process.env.MASK === 'all']);
  writeFileSync(join(OUT, `${n}-first.rgba`), Buffer.from(d.img, 'base64')); writeFileSync(join(OUT, `${n}-spikes.u8`), Buffer.from(d.spk, 'base64'));
  const { img, spk, ...rest } = d; rows.push({ name: n, fx, ...rest }); console.log(n, JSON.stringify(rest).slice(0, 200));
}
writeFileSync(join(OUT, 'motion.json'), JSON.stringify({ note: `orbit yaw step 0.004 rad, zoom ${ZOOM}, High, pop = luminance jump > ${POP}/255 between consecutive frames`, exp: process.env.EXP || 'crystal-garden', rows }, null, 1));
await browser.close(); srv.close();
