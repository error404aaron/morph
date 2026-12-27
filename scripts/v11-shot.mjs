// Water scenes over time, as the engine draws them (SwiftShader). The app's loop is stopped, so frames are repeatable.
// Usage: node scripts/v11-shot.mjs <dist> <out dir> '<json>'
// json: [{ exp, at: [ticks], acts: [{ t, ...input }], q: 2, view: 'default'|'zoom', cx, cy, z, off: ['water'] , fx10 }]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]), spec = JSON.parse(process.argv[4]);
mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
let alive = Date.now(); setInterval(() => { if (Date.now() - alive > 90000) { console.log('stalled'); process.exit(3); } }, 1000);
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
let bad = 0;
page.on('pageerror', (e) => { bad++; console.log('pageerror', e.message); });
page.on('console', (m) => { if (m.type() === 'error' || /shader|compile|GL_INVALID/i.test(m.text())) { bad++; console.log('console', m.text().slice(0, 1500)); } });
await page.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`);
await page.waitForFunction(() => !!window.__morph, null, { timeout: 60000 });
await page.evaluate(() => { const r = window.__morph.renderer; window.__draw = r.draw.bind(r); r.draw = () => {}; });
for (const s of spec) {
  await page.evaluate((s) => { const m = window.__morph; m.loadExperiment(s.exp, 1); m.playing = false; m.syncControls(); m.setQuality(s.q ?? 2); const r = m.renderer; r.syncBuild = true; r.off7.add('ebr'); r.time = 3; r.fx10 = s.fx10 ?? 455; for (const k of [...r.skip]) r.skip.delete(k); r.skip.add('particles'); r.vs.lastTick = -1; for (let i = 0; i < 120; i++) { const j = r.vs.update(m.engine.world, 16); if (r.physOn) r.dyn6.update(m.engine.world, r.vs, 16, j, r.vs.touch); } for (const k of s.off ?? []) r.skip.add(k); }, s);
  for (const at of s.at) {
    const d = await page.evaluate(async ([s, at]) => {
      const m = window.__morph, r = m.renderer, e = m.engine;
      while (e.world.tick < at) { for (const a of s.acts ?? []) if (a.t === e.world.tick) e.queue(a); e.tick(); if (at - e.world.tick < 90) { r.water11?.prepare(e.world); r.vs.update(e.world, 16); if (r.physOn) r.dyn6.update(e.world, r.vs, 16, false, r.vs.touch); } }
      const c = r.view.camera; c.reset(true); if (s.z) c.zoomAt(s.z, c.gw * (s.cx ?? 0.5), c.gh * (s.cy ?? 0.5), true);
      r.time = 3 + at / 60; r.invalidate7(); window.__draw(e.world, 1000, 0);
      const px = r.readFrame(); let b = ''; for (let i = 0; i < px.length; i += 0x8000) b += String.fromCharCode.apply(null, px.subarray(i, i + 0x8000));
      return { w: r.canvas.width, h: r.canvas.height, b: btoa(b), err: r.gl.getError(), pack: r.water11?.packMs };
    }, [s, at]);
    writeFileSync(join(OUT, `${s.name ?? s.exp}-${at}.rgba`), Buffer.from(d.b, 'base64'));
    if (d.err) { bad++; console.log('GL error', d.err); }
    alive = Date.now();
    console.log(s.name ?? s.exp, at, `${d.w}x${d.h}`, 'pack ms', d.pack?.toFixed(2));
  }
}
process.exit(bad ? 1 : 0);
