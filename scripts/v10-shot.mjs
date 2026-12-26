// Frozen frames for looks and exactness (SwiftShader). The app's own loop is stopped and the visual state is settled with a
// fixed clock and no drawing, so frames are repeatable between runs and builds, and a frame costs one or two draws.
// Usage: node scripts/v10-shot.mjs <dist> <out> <spec.json | inline json>
// spec: { exps: [..], qs: [0..3], views: ['default'|'vista'|'zoom'|'zoom2'], q: 2, ticks: 600, looks: { name: { fx8, fx9, fx10, land, sky, wx: [amount, wind], off: [..], t: seconds, set: {field: value} } } }
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]);
const spec = JSON.parse(process.argv[4].trim().startsWith('{') ? process.argv[4] : readFileSync(process.argv[4], 'utf8'));
mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
// the emulator's browser sometimes dies or hangs: stop when nothing has happened for a while, so the caller can run it again
let alive = Date.now(); setInterval(() => { if (Date.now() - alive > 100000) { console.log("stalled"); process.exit(3); } }, 1000);
process.on('uncaughtException', (e) => { console.log('stopped', String(e.message).split('\n')[0]); process.exit(3); });
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
browser.on('disconnected', () => { console.log('browser gone'); process.exit(3); }); // the emulator's browser dies at start now and then: fail at once, so the caller can run it again
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const QS = spec.qs ?? [spec.q ?? 2];
let bad = 0;
let ready = false;
page.on('pageerror', (e) => { bad++; console.log('pageerror', e.message); if (!ready) process.exit(1); });
page.on('console', (m) => { if (m.type() === 'error' || /shader|compile|GL_INVALID/i.test(m.text())) { bad++; console.log('console', m.text().slice(0, 1500)); } });
await page.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`);
await page.waitForFunction(() => !!window.__morph, null, { timeout: 120000 }); ready = true;
await page.evaluate(() => { const r = window.__morph.renderer; window.__draw = r.draw.bind(r); r.draw = () => {}; });
for (const exp of spec.exps) {
  await page.evaluate(([exp, q, n]) => {
    const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < n; i++) m.engine.tick();
    m.syncControls(); m.setQuality(q); const r = m.renderer; r.syncBuild = true; r.v7 = true; r.off7.add('ebr'); r.snap?.();
    const w = m.engine.world; r.vs.lastTick = -1; r.time = 0; r.dyn6.rnd = 0x9e3779b9; r.dyn6.parity = 0; if (r.vs.parity !== undefined) r.vs.parity = 0;
    for (let i = 0; i < 40; i++) { const j = r.vs.update(w, 16); if (r.physOn) r.dyn6.update(w, r.vs, 16, j, r.vs.touch); }
    window.__upd = [r.vs.update, r.dyn6.update];
  }, [exp, QS[0], spec.ticks ?? 600]);
  for (const q of QS) for (const view of spec.views) {
    if (QS.length > 1) await page.evaluate((q) => window.__morph.setQuality(q), q);
    await page.evaluate((view) => { const r = window.__morph.renderer, c = r.view.camera; c.reset(true); r.view.vista = view === 'vista' ? 1 : 0; if (view === 'zoom') c.zoomAt(3, c.gw * 0.5, c.gh * 0.3, true); if (view === 'crystal') c.zoomAt(4, c.gw * 0.74, c.gh * 0.36, true); if (view === 'zoom2') c.zoomAt(4, c.gw * 0.5, c.gh * 0.7, true); }, view);
    for (const [name, L] of Object.entries(spec.looks)) {
      const t0 = Date.now();
      const d = await page.evaluate(([L]) => {
        const r = window.__morph.renderer, w = window.__morph.engine.world;
        r.skip.add('particles');
        r.fx8 = L.fx8 ?? 1839; r.s8.set([1, 1, 1, 0.7, 1, 1, 1, 1]); r.forceDensity = 1; r.fx9 = L.fx9 ?? 0; r.skyLook = L.sky ?? 1; r.s9?.set([1, 1, L.wx?.[0] ?? 0, L.wx?.[1] ?? 0, 1, 0.35]);
        if ('fx10' in r) { r.fx10 = L.fx10 ?? 0; r.s10.fill(1); r.move10 = 0; }
        r.landscape = L.land ?? 0;
        for (const k of [...r.off7]) if (k !== 'ebr') r.off7.delete(k);
        for (const k of L.off ?? []) r.off7.add(k);
        for (const [k, v] of Object.entries(L.set ?? {})) { if (Array.isArray(v) && r[k]?.set) r[k].set(v); else r[k] = v; }
        // L.auto = [level, scale index, shed steps, busy-frame drop on]: a step of Auto's ladder as the phone draws it
        const Q = window.__morph.quality, keep = [Q.mode, Q.level, Q.scaleIdx, Q.shed];
        // L.step10 = n: step n of v10.10's steady Auto (v10-shot sets syncBuild, so the scale is taken at once)
        const keep10 = [Q.mode, Q.level, Q.step10]; if (L.step10 !== undefined) { Q.mode = 'auto'; Q.level = 2; }
        if (L.auto) { Q.mode = 'auto'; Q.fine = true; Q.v8 = true; Q.v10 = true; Q.level = L.auto[0]; Q.scaleIdx = L.auto[1]; Q.shed = L.auto[2]; r.ebrOn = !!L.auto[3]; if (L.auto[3]) r.off7.delete('ebr'); r.shedF10 = (r.shed10Now ? r.shed10Now() : [0, 1].map((k) => (k < (L.auto[3] ? 2 : L.auto[2]) ? 0 : 1))); }
        if (L.step10 !== undefined) { Q.steady = r.lean10; Q.step10 = L.step10; r.scale10 = Q.scale; }
        r.time = L.t ?? 0; r.vs.update = () => false; r.dyn6.update = () => {};
        const n = L.frames ?? 1;
        r.invalidate7(); for (let i = 0; i < n; i++) window.__draw(w, 1000, 0);
        const px = r.readFrame();
        if (L.step10 !== undefined) [Q.mode, Q.level, Q.step10] = keep10;
        if (L.auto) { r.ebrOn = false; r.off7.add('ebr'); r.shedF10 = [1, 1]; [Q.mode, Q.level, Q.scaleIdx, Q.shed] = keep; }
        r.vs.update = window.__upd[0]; r.dyn6.update = window.__upd[1];
        let b = ''; for (let i = 0; i < px.length; i += 0x8000) b += String.fromCharCode.apply(null, px.subarray(i, i + 0x8000));
        return { w: r.canvas.width, h: r.canvas.height, b: btoa(b), err: r.gl.getError() };
      }, [L]);
      writeFileSync(join(OUT, `${exp}-${view}-${name}${QS.length > 1 ? `-q${q}` : ''}.rgba`), Buffer.from(d.b, 'base64'));
      if (d.err) { bad++; console.log('GL error', d.err); }
      alive = Date.now();
      console.log(exp, view, name, 'q' + q, `${d.w}x${d.h}`, Date.now() - t0, 'ms');
    }
  }
}
process.exit(bad ? 1 : 0);
