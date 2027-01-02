// The whole app, controls and all, over a world with weather: node scripts/v14-open-shot.mjs <dist> <out dir> '[{"name","exp","ticks","env":{key:value},"open":true,"size":[w,h],"sheet":"#sky-btn"}]'
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]); mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname.replace(/^\/morph\/v14\//, '/'))); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, 'localhost', r));
for (const j of JSON.parse(process.argv[4])) {
  const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
  const [width, height] = j.size ?? [390, 844], ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: j.dpr ?? 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); p.setDefaultTimeout(150000);
  p.on('pageerror', (e) => console.log('ERR', String(e))); p.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text()));
  await p.goto(`http://localhost:${srv.address().port}/morph/v14/`); await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
  const info = await p.evaluate(async (j) => {
    const m = window.__morph, r = m.renderer; m.loadExperiment(j.exp, 1); m.playing = false; if ('open14' in r) r.open14 = j.open !== false; if (j.quality !== undefined) m.setQuality(j.quality);
    for (const [key, value] of Object.entries(j.env ?? {})) m.engine.queue({ k: 'env', key, value });
    for (let i = 0; i < j.ticks; i++) m.engine.tick();
    for (const [key, value] of Object.entries(j.then ?? {})) m.engine.queue({ k: 'env', key, value }); m.engine.tick();
    const s = document.querySelector('.stats'); if (s) s.style.visibility = 'hidden';
    const o = r.openSky; for (let i = 0; i < (j.frames ?? 4); i++) { m.engine.tick(); await new Promise((q) => requestAnimationFrame(q)); if (r.openSky && j.settle) r.openSky.settled.fill(j.settle); } void o;
    if (r.openSky && j.settle) r.openSky.settled.fill(j.settle);
    return { drawn: r.openSky?.drawn, rain: r.openSky?.rain, snow: r.openSky?.snow, body: document.body.className, glass: document.body.style.getPropertyValue('--glass') };
  }, j);
  for (let i = 0; i < (j.film ?? 0); i++) { await p.evaluate(async () => { const m = window.__morph; m.engine.tick(); m.engine.tick(); m.engine.tick(); if (m.renderer.openSky) m.renderer.openSky.clock += 0.0; await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); }); await p.screenshot({ path: join(OUT, `${j.name}-${String(i).padStart(2, '0')}.png`), scale: 'css' }); }
  // one strike, moment by moment: "flash": [seconds after it began]
  for (const [i, t] of (j.flash ?? []).entries()) { await p.evaluate(async ([t, i, j]) => { const m = window.__morph, r = m.renderer; if (i === 0) { r.storm14 = 2; for (let k = 0; k < 3; k++) { m.engine.tick(); await new Promise((q) => requestAnimationFrame(q)); } const s = r.storm; r.openSky.brew = 0.62; s.seed = j.seed ?? 5; do s.strike(0); while (!s.bolt); if (j.x) { s.x = j.x; s.n = 0; s.grow(); } s.step = function () { const one = (s) => (s < 0 ? 0 : s < 0.05 ? s / 0.05 : Math.exp(-(s - 0.05) / 0.13)); this.flash = this.t < 0 ? 0 : Math.max(one(this.t), 0.55 * one(this.t - 0.42)); }; } r.storm.t = t; for (let k = 0; k < 2; k++) { m.engine.tick(); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q))); } }, [t, i, j]); await p.waitForTimeout(60); await p.screenshot({ path: join(OUT, `${j.name}-${i}.png`) }); }
  // a strike of the world: "strike": { x (or -1 for the tallest plant), at: [ticks after it] }
  for (const [i, t] of (j.strike?.at ?? []).entries()) { const q = await p.evaluate(async ([t, i, j]) => { const m = window.__morph, r = m.renderer, w = m.engine.world, f = (n) => (async () => { for (let k = 0; k < n; k++) { m.engine.tick(); await new Promise((q) => requestAnimationFrame(q)); } })(); if (i === 0) { r.storm14 = 2; await f(3); if (r.openSky) r.openSky.brew = 0.62; let x = j.strike.x; if (x < 0) { const p = w.ext.plants; let y = 1e9; for (let k = 0; k < p.n; k++) if (p.kind[k] !== 2 && p.y[k] < y) { y = p.y[k]; x = p.x[k] >> 6; } } m.engine.queue({ k: 'env', key: 'bolts', value: x + 3 }); m.engine.tick(); await f(1); window.__t0 = m.engine.world.tick; const s = r.storm; if (t === 0 && s) { s.step = function () { this.flash = 0.95; }; await f(2); } } if (t > 0) { if (r.storm) r.storm.step = function () { this.flash = 0; }; while (m.engine.world.tick - window.__t0 < t - 8) m.engine.tick(); await f(8); } return m.debug().strikes; }, [t, i, j]); await p.waitForTimeout(80); await p.screenshot({ path: join(OUT, `${j.name}-${i}.png`) }); console.log(j.name, t, JSON.stringify(q)); }
  if (j.sheet) { await p.locator(j.sheet).tap(); await p.waitForTimeout(700); await p.evaluate(async () => { for (let i = 0; i < 3; i++) { window.__morph.engine.tick(); await new Promise((q) => requestAnimationFrame(q)); } }); }
  await p.waitForTimeout(500); await p.screenshot({ path: join(OUT, j.name + '.png') }); console.log(j.name, JSON.stringify(info)); await b.close().catch(() => 0);
} process.exit(0);
