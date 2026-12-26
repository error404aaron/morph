// v9 look prototypes: identical frozen frames per experiment, view and look (SwiftShader, relative only).
// Usage: node scripts/v9-shot.mjs <dist> <outdir> name=fx8:fx9:look[:sky],... ; env EXPS, Q, TICKS, VIEWS (default,zoom)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = resolve(process.argv[3]); // looks: name=fx[:s0/s1/s2/s3] (fx = v8 effect bits: 1 env, 2 tone, 4 bloom, 8 plate, 16 coat, 32 fire, 64 haze, 128 agx)
const S8 = [1, 1, 1, 0.7, 1, 1, 1, 1];
const LOOKS = process.argv[4].split(',').map((x) => { const [n, rest] = x.split('='); const [fx, fx9, look, sky, land, wx] = rest.split(':'); return { n, fx: Number(fx), fx9: Number(fx9 || 0), look: Number(look || 0), sky: sky !== undefined && sky !== '' ? Number(sky) : 1, land: Number(land || 0), wx: wx || '', s: S8 }; });
const VIEWS = (process.env.VIEWS || 'default,zoom').split(',');
const PORT = Number(process.env.PORT || 4391);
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
page.on('console', (m) => { if (m.type() === 'error' || /shader|compile/i.test(m.text())) console.log('console', m.text().slice(0, 2000)); });
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const frames = (n) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k < n ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); }), n);
const meta = { note: 'SwiftShader frozen frames. drawMs = CPU wall time of one draw incl. readback-free GPU sync via readFrame; relative only.', rows: [] };
const TICKS = Number(process.env.TICKS || 600);
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,fire-lattice,replicator-soup,avalanche,selection-pressure').split(',')) {
  await page.evaluate(([exp, q, T]) => {
    const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < T; i++) m.engine.tick();
    m.syncControls(); m.setQuality(q); const r = m.renderer; r.v7 = true; r.off7.add('ebr'); r.snap?.(); r.view.camera.reset(true);
  }, [exp, Number(process.env.Q || 2), TICKS]);
  await frames(30);
  for (const view of VIEWS) {
    if (process.env.PROBE) { await page.evaluate((view) => { const r = window.__morph.renderer; r.view.camera.reset(true); r.view.vista = view === 'vista' ? 1 : 0; }, view); await frames(4);
      console.log('probe', exp, view, JSON.stringify(await page.evaluate(() => { const v = window.__morph.renderer.view, I = v.inv, H = 1688; const el = (row) => { const ny = 1 - 2 * row / H; const u = (z) => { const X = I[0] * 0 + I[4] * ny + I[8] * z + I[12], Y = I[1] * 0 + I[5] * ny + I[9] * z + I[13], Z = I[2] * 0 + I[6] * ny + I[10] * z + I[14], W = I[3] * 0 + I[7] * ny + I[11] * z + I[15]; return [X / W, Y / W, Z / W]; }; const a = u(-1), b = u(1); const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d); return +(Math.asin(d[1] / L) * 180 / Math.PI).toFixed(2); }; return { r0: el(0), r100: el(100), r170: el(170), r250: el(250), r400: el(400) }; }))); }
  await page.evaluate((view) => { const r = window.__morph.renderer, c = r.view.camera; c.reset(true); r.view.vista = view === 'vista' ? 1 : 0; if (view === 'zoom') c.zoomAt(3, c.gw * 0.5, c.gh * 0.3, true); }, view);
  for (const { n: name, fx, fx9, look, sky, land, wx, s: st } of LOOKS) {
    const d = await page.evaluate(async ([fx, st, fx9, look, sky, land, wx, reps]) => {
      const m = window.__morph, r = m.renderer, w = m.engine.world, now = 1000;
      r.skip.add('particles');
      r.fx8 = fx; r.s8?.set(st); r.time = 0; r.fx9 = fx9; r.skyLook = look; r.s9[0] = sky; r.landscape = land; if (wx) { const [i, w] = wx.split('/').map(Number); r.s9[2] = i; r.s9[3] = w; }
      r.draw(w, now, 0); r.readFrame();
      const vsU = r.vs.update, phU = r.dyn6?.update;
      r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
      r.invalidate7?.(); r.draw(w, now, 0); r.readFrame();
      const ts = [];
      for (let k = 0; k < reps; k++) { const t0 = performance.now(); r.draw(w, now, 0); r.readFrame(); ts.push(performance.now() - t0); }
      const px = r.readFrame();
      r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.skip.delete('particles');
      ts.sort((a, b) => a - b);
      let bin = ''; for (let i = 0; i < px.length; i += 0x8000) bin += String.fromCharCode.apply(null, px.subarray(i, i + 0x8000));
      return { w: r.canvas.width, h: r.canvas.height, ms: ts[ts.length >> 1], b64: btoa(bin) };
    }, [fx, st, fx9, look, sky, land, wx, Number(process.env.REPS || 5)]);
    writeFileSync(join(OUT, `${exp}-${view}-${name}.rgba`), Buffer.from(d.b64, 'base64'));
    meta.rows.push({ exp, view, name, fx, fx9, look, sky, w: d.w, h: d.h, medianDrawMs: +d.ms.toFixed(1) });
    console.log(exp, view, name, d.w + 'x' + d.h, d.ms.toFixed(1), 'ms');
  }
  }
}
writeFileSync(join(OUT, 'shots.json'), JSON.stringify(meta, null, 2));
await browser.close(); srv.close();
