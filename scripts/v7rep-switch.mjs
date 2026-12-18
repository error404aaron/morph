// MORPH v7 debug build, emulation run (SwiftShader; relative numbers only, never device numbers).
// Checks the overlay and its switches, then runs the same cap test and isolate test the phone runs, and saves the
// Cost of one Auto resolution step in the v7 path (SwiftShader, relative only): frames before, the step frame and after. Usage: node scripts/v7rep-switch.mjs <dist-dbg>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2] ?? 'dist-dbg'); const N = 0; const DPR = Number(process.argv[4] || 1); const PORT = 4363;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5 && window.__morphDbg, null, { timeout: 90000 });
const res = [];
for (const scene of ['fire-lattice', 'avalanche']) {
  const rows = await page.evaluate(async ({ scene }) => {
    const m = window.__morph, r = m.renderer, q = m.quality;
    m.dbgIdle = true;
    await new Promise((res) => setTimeout(res, 300));
    m.loadExperiment(scene, 1);
    for (let i = 0; i < 300; i++) m.engine.tick();
    r.v7 = true; r.off7.clear(); r.profile = true; r.snap();
    q.setMode('auto', performance.now()); q.level = 2; q.fine = true; q.scaleIdx = 0;
    q.sample = () => false; // hold the controller; this script makes the step
    let now = performance.now();
    const rows = [];
    const one = (label) => {
      m.engine.tick(); now += 1000 / 60;
      const t0 = performance.now(); r.draw(m.engine.world, now, 1000 / 60); const ms = performance.now() - t0;
      rows.push({ label, ms: Math.round(ms), cache: Math.round(r.phases.cache ?? 0), full: !!r.why7.full, tiles: r.why7.tiles, buf: `${r.canvas.width}x${r.canvas.height}` });
    };
    for (let i = 0; i < 6; i++) one(i < 2 ? 'warm' : 'steady 100%');
    q.scaleIdx = 1; one('STEP to 90%'); for (let i = 0; i < 3; i++) one('after 90%');
    q.scaleIdx = 0; one('STEP back to 100%'); for (let i = 0; i < 3; i++) one('after 100%');
    r.profile = false; m.dbgIdle = false;
    return rows.filter((x) => x.label !== 'warm');
  }, { scene });
  res.push({ scene, rows });
  console.log(scene); for (const x of rows) console.log(`  ${x.label.padEnd(18)} ${String(x.ms).padStart(5)} ms · cache ${x.cache} ms · ${x.full ? 'FULL cache redraw' : `${x.tiles} tiles`} · buffer ${x.buf}`);
}
writeFileSync(process.env.OUT || 'artifacts/v7-debug/rep-switch.json', JSON.stringify(res));
await browser.close(); srv.close();
