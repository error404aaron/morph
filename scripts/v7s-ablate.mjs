// MORPH v7 debug build, emulation run (SwiftShader; relative numbers only, never device numbers).
// Checks the overlay and its switches, then runs the same cap test and isolate test the phone runs, and saves the
// Research: what each part of the surface shader costs (SwiftShader, relative only). Compiles parts out (ABL_*) one at a time and times the surface phase with split timing. Usage: node scripts/v7s-ablate.mjs <dist-dbg> [frames]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const N = Number(process.argv[3] || 15); const PORT = 4391;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5 && window.__morphDbg, null, { timeout: 90000 });
const CONFIGS = process.env.CFG ? JSON.parse(process.env.CFG) : [[], ['FACET'], ['PLATE'], ['METAL'], ['CRYS'], ['BIO'], ['NANO'], ['HEAT'], ['DYN6'], ['GRAIN'], ['FACET', 'PLATE', 'METAL', 'CRYS', 'BIO', 'NANO', 'HEAT', 'DYN6', 'GRAIN'], []];
const out = { note: 'SwiftShader dpr 1, fixed High, v7 path, particles off, one tick per frame, split timing; surface = the relief pass (ms, relative only). Same scene restarted for every config; last config repeats the baseline.', rows: [] };
for (const scene of ['crystal-garden', 'replicator-soup', 'selection-pressure']) {
  for (const cfg of CONFIGS) {
    const r = await page.evaluate(async ({ scene, cfg, N }) => {
      const m = window.__morph, r = m.renderer;
      m.dbgIdle = true; await new Promise((res) => setTimeout(res, 200));
      m.quality.setMode(2, performance.now());
      r.abl.clear(); cfg.forEach((a) => r.abl.add(a)); r.rebuild();
      m.loadExperiment(scene, 1); for (let i = 0; i < 300; i++) m.engine.tick();
      r.v7 = true; r.off7.clear(); r.skip.add('particles'); r.profile = true; r.snap();
      let now = 50000; const s = [], c = [], tot = [];
      for (let f = 0; f < N + 2; f++) {
        m.engine.tick(); now += 1000 / 60;
        const t0 = performance.now(); r.draw(m.engine.world, now, 1000 / 60); const ms = performance.now() - t0;
        if (f >= 2) { s.push(r.phases.surface ?? 0); c.push(r.phases.cache ?? 0); tot.push(ms); }
      }
      r.abl.clear(); r.rebuild(); r.profile = false;
      const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
      return { surface: med(s), cache: med(c), frame: med(tot) };
    }, { scene, cfg, N });
    const row = { scene, off: cfg.length > 1 ? 'ALL' : cfg[0] ?? 'none', ...Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v)])) };
    out.rows.push(row); console.log(JSON.stringify(row));
  }
}
mkdirSync('artifacts/v7-shading', { recursive: true });
writeFileSync(process.env.OUT || 'artifacts/v7-shading/ablate.json', JSON.stringify(out, null, 1));
await browser.close(); srv.close();
