// Interleaved cost of v10 parts on a frozen High frame (SwiftShader: relative only, never a phone figure). The app's loop is
// stopped; every round draws each configuration twice and times the second draw, starting one further along each round.
// DSF=1 draws a quarter of the pixels, for more rounds on a noisy machine.
// Usage: node scripts/v10-cost.mjs <dist> <out.json> '{"v9":{"fx9":1947},"all":{"fx9":1947,"fx10":1}}' ; env EXPS, ROUNDS, VIEW, DIRTY=1 (whole surface cache redrawn each frame, as in a busy scene)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = process.argv[3], CFG = Object.entries(JSON.parse(process.argv[4])).map(([n, c]) => ({ n, ...c })), ROUNDS = Number(process.env.ROUNDS || 7);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
browser.on('disconnected', () => { console.log('browser gone'); process.exit(3); }); // the emulator's browser dies at start now and then: fail at once, so the caller can run it again
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DSF || 2), isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage(); page.on('pageerror', (e) => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`);
await page.waitForFunction(() => !!window.__morph, null, { timeout: 120000 });
await page.evaluate(() => { const r = window.__morph.renderer; window.__draw = r.draw.bind(r); r.draw = () => {}; });
const out = { note: 'EMU, SwiftShader, frozen High frame, interleaved; relative only', rounds: ROUNDS, view: process.env.VIEW || 'default', dirty: !!process.env.DIRTY, configs: CFG, rows: [] };
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,selection-pressure').split(',')) {
  const r = await page.evaluate(async ([exp, CFG, ROUNDS, view, DIRTY]) => {
    const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick(); m.setQuality(2);
    const r = m.renderer, w = m.engine.world; r.syncBuild = true; r.v7 = true; r.off7.add('ebr'); r.skip.add('particles'); r.snap(); const c = r.view.camera; c.reset(true); if (view === 'zoom') c.zoomAt(3, c.gw * 0.5, c.gh * 0.3, true);
    const U = r.vs.update, P = r.dyn6.update; for (let i = 0; i < 20; i++) { const j = r.vs.update(w, 16); if (r.physOn) r.dyn6.update(w, r.vs, 16, j, r.vs.touch); }
    r.vs.update = () => false; r.dyn6.update = () => {};
    const draw = (L) => {
      r.fx8 = L.fx8 ?? 1839; r.forceDensity = 1; r.fx9 = L.fx9 ?? 0; r.fx10 = L.fx10 ?? 0; r.skyLook = 1; r.s9.set([1, 1, L.wx ?? 0, 0.3, 1, 0.35]); r.landscape = L.land ?? 0; r.view.vista = L.vista ?? 0;
      for (const k of [...r.off7]) if (k !== 'ebr') r.off7.delete(k); for (const k of L.off ?? []) r.off7.add(k);
      { const Q = m.quality; if (L.step10 !== undefined) { Q.mode = 'auto'; Q.level = 2; Q.steady = true; Q.step10 = L.step10; r.scale10 = Q.scale; } else { Q.mode = L.q ?? 2; Q.level = L.q ?? 2; } }
      r.bake8Always = DIRTY; for (const k of ['surface', 'micro', 'shell', 'bloom', 'veg', 'cache']) if ((L.skip ?? []).includes(k)) r.skip.add(k); else r.skip.delete(k); if (r.s10) r.s10.set(L.s10 ?? [1, 1, 1, 1, 1, 1, 1, 1]);
      if (DIRTY && !(L.skip ?? []).includes('cache')) r.invalidate7(); r.time = 12.5; const t0 = performance.now(); window.__draw(w, 1000, 0); r.readFrame(); return performance.now() - t0; };
    for (const c of CFG) { draw(c); draw(c); }
    const t = CFG.map(() => []);
    for (let k = 0; k < ROUNDS; k++) for (let i = 0; i < CFG.length; i++) { const j = (i + k) % CFG.length; draw(CFG[j]); t[j].push(draw(CFG[j])); }
    r.vs.update = U; r.dyn6.update = P;
    const med = (a) => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
    return CFG.map((c, i) => ({ name: c.n, ms: +med(t[i]).toFixed(1), min: +Math.min(...t[i]).toFixed(1), max: +Math.max(...t[i]).toFixed(1), relMin: +(100 * (Math.min(...t[i]) / Math.min(...t[0]) - 1)).toFixed(1), rel: +(100 * (med(t[i].map((x, k) => x / t[0][k])) - 1)).toFixed(1) }));
  }, [exp, CFG, ROUNDS, process.env.VIEW || 'default', !!process.env.DIRTY]);
  for (const x of r) out.rows.push({ exp, ...x });
  console.log(exp, r.map((x) => `${x.name} ${x.ms} (${x.rel > 0 ? '+' : ''}${x.rel}%, min ${x.relMin}%)`).join(' | '));
}
const names = CFG.map((c) => c.n); console.log('mean', names.map((n) => { const a = out.rows.filter((x) => x.name === n).map((x) => x.rel); return `${n} ${(a.reduce((p, q) => p + q, 0) / a.length).toFixed(1)}%`; }).join(' | '));
writeFileSync(OUT, JSON.stringify(out, null, 1)); process.exit(0);
