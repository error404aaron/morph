// v8 cycle 7: per-pass time split of live (busy) frames in emulation, via the renderer's profile mode (readPixels
// sync after each phase). Relative only (SwiftShader runs the GPU work on the CPU); never device numbers.
// Usage: node scripts/v8-phases.mjs <dist> [out.json]; env EXPS, FX (default 1839), FRAMES (default 24), SCALES (1,0.5)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3] ? resolve(process.argv[3]) : null;
const PORT = 4431, FX = Number(process.env.FX ?? 1839), FRAMES = Number(process.env.FRAMES || 24);
const SCALES = (process.env.SCALES || '1,0.5').split(',').map(Number);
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
for (const exp of (process.env.EXPS || 'healing-bridge,replicator-soup,selection-pressure,avalanche').split(',')) {
  for (const scale of SCALES) {
    const r = await page.evaluate(([exp, FX, FRAMES, scale]) => {
      const m = window.__morph, r = m.renderer;
      m.playing = false; m.syncControls();
      m.loadExperiment(exp, 1); for (let i = 0; i < 300; i++) m.engine.tick();
      m.setQuality(2); m.quality.forceScale = scale;
      r.v7 = true; r.fx8 = FX; r.skip.add('particles'); r.off7.add('ebr'); r.off7.add('shed8'); r.snap(); r.view.camera.reset(true);
      r.profile = true; r.phases = {};
      let now = 100000;
      const total = [];
      for (let i = 0; i < FRAMES; i++) {
        m.engine.tick();
        const t0 = performance.now(); r.draw(m.engine.world, (now += 16.7), 16.7); r.readFrame(); total.push(performance.now() - t0);
      }
      const ph = { ...r.phases };
      r.profile = false; m.quality.forceScale = undefined; r.skip.delete('particles'); r.off7.delete('ebr'); r.off7.delete('shed8');
      total.sort((a, b) => a - b);
      return { phases: Object.fromEntries(Object.entries(ph).map(([k, v]) => [k, Math.round(v)])), median: Math.round(total[total.length >> 1]), buffer: r.stats().buffer.join('x') };
    }, [exp, FX, FRAMES, scale]);
    rows.push({ exp, scale, fx: FX, ...r });
    console.log(exp, scale, JSON.stringify(r));
  }
}
if (OUT) writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader, live frames (engine ticks between draws), fixed High, EBR and shedding held off, profile sync per phase (EMA 0.8); relative only', rows }, null, 1));
await browser.close(); srv.close();
