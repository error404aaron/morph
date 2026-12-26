// v9 cost matrix (from v8-cost.mjs; configs name=fx8:fx9:look:land:vista[:off7 test flags joined by +]) (SwiftShader, relative only): frozen High frame per scene, every configuration compiled first, then
// rounds that cycle through all configurations (interleaved, so slow drift and other load hit them equally);
// median of the per-round draw+readback times. Usage: node scripts/v9-cost.mjs <dist> <out.json> name=fx8:fx9:look:land:vista,... ; env EXPS, ROUNDS
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = resolve(process.argv[3]);
const CFG = process.argv[4].split(',').map((x) => { const [n, rest] = x.split('='); const [fx, fx9, look, land, vista, off] = rest.split(':'); return { n, fx: Number(fx), fx9: Number(fx9 || 0), look: Number(look || 0), land: Number(land || 0), vista: Number(vista || 0), off: off ? off.split('+') : [], s: [1, 1, 1, 0.7, 1, 1, 1, 1] }; });
const ROUNDS = Number(process.env.ROUNDS || 7), PORT = 4431;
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
const out = { note: `SwiftShader, frozen High frame (seed 1, 300 ticks, paused), particles off, EBR off; ${ROUNDS} interleaved rounds; median draw+readback ms; relative only, never device numbers`, rows: [] };
for (const exp of (process.env.EXPS || 'crystal-garden,healing-bridge,selection-pressure').split(',')) {
  const r = await page.evaluate(async ([exp, cfg, ROUNDS, BAKE]) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.skip.add('particles'); r.off7.add('ebr'); r.bake8Always = BAKE; r.snap(); r.view.camera.reset(true);
    const w = m.engine.world, now = 100000;
    const vsU = r.vs.update, phU = r.dyn6?.update;
    r.draw(w, now, 0);
    r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
    const draw = (c) => { r.fx8 = c.fx; r.s8?.set(c.s); r.fx9 = c.fx9; r.skyLook = c.look; r.s9[2] = 0.8; r.s9[3] = 0.3; r.landscape = c.land || 0; r.view.vista = c.vista || 0; for (const f of ['veg9late', 'cov9']) r.off7.delete(f); for (const f of c.off || []) r.off7.add(f); r.time = 12.5; r.invalidate7?.(); const t0 = performance.now(); r.draw(w, now, 0); r.readFrame(); return performance.now() - t0; };
    for (const c of cfg) { draw(c); draw(c); } // compile and warm every configuration first
    const t = cfg.map(() => []);
    for (let k = 0; k < ROUNDS; k++) for (let i = 0; i < cfg.length; i++) { const j = (i + k) % cfg.length; draw(cfg[j]); t[j].push(draw(cfg[j])); }
    r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.skip.delete('particles');
    const med = (a) => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
    return cfg.map((c, i) => ({ name: c.n, fx: c.fx, fx9: c.fx9, look: c.look, ms: +med(t[i]).toFixed(1), min: +Math.min(...t[i]).toFixed(1), max: +Math.max(...t[i]).toFixed(1) }));
  }, [exp, CFG, ROUNDS, !!process.env.BAKE]);
  const base = r[0].ms;
  for (const x of r) { x.vsFirst = +((x.ms / base - 1) * 100).toFixed(1); out.rows.push({ exp, ...x }); }
  console.log(exp, r.map((x) => `${x.name} ${x.ms} (${((x.ms / base - 1) * 100).toFixed(0)}%)`).join(' | '));
}
writeFileSync(OUT, JSON.stringify(out, null, 1));
await browser.close(); srv.close();
