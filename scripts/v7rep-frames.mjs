// MORPH v7 debug build, emulation run (SwiftShader; relative numbers only, never device numbers).
// Checks the overlay and its switches, then runs the same cap test and isolate test the phone runs, and saves the
// Per-frame cost trace (SwiftShader, relative only): one sim tick per frame, fixed High, v6 path vs v7 path, same seed. Usage: node scripts/v7rep-frames.mjs <dist-dbg> [frames] [dpr]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2] ?? 'dist-dbg'); const N = Number(process.argv[3] || 120); const DPR = Number(process.argv[4] || 1); const PORT = 4362;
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
const out = { note: `SwiftShader; dpr ${DPR}; fixed High; one sim tick per frame; frame ms = split timing (CPU + waits for GPU after each phase), relative only`, runs: [] };
for (const scene of ['crystal-garden', 'fire-lattice', 'avalanche']) for (const v7 of [false, true]) {
  const rows = await page.evaluate(async ({ scene, v7, N }) => {
    const m = window.__morph, r = m.renderer;
    m.dbgIdle = true; // the app's own loop stops drawing; this script draws each frame
    await new Promise((res) => setTimeout(res, 300));
    m.quality.setMode(2, performance.now());
    m.loadExperiment(scene, 1);
    for (let i = 0; i < 300; i++) m.engine.tick();
    r.v7 = v7; r.off7.clear(); r.profile = true; r.snap();
    const rows = [];
    let now = performance.now();
    for (let f = 0; f < N + 3; f++) {
      m.engine.tick(); now += 1000 / 60;
      const t0 = performance.now();
      r.draw(m.engine.world, now, 1000 / 60);
      const ms = performance.now() - t0;
      const s = r.stats();
      if (f >= 3) rows.push({ ms: Math.round(ms), ph: Object.fromEntries(Object.entries(r.phases).map(([k, v]) => [k, Math.round(v)])), tiles: v7 ? (r.why7.full ? -1 : r.why7.tiles) : -1, kb: Math.round(r.dbgUpBytes / 1024), inst: s.instances, part: Number(s.shards) + Number(s.sparks), ev: r.vs.events.count });
    }
    r.profile = false;
    m.dbgIdle = false;
    return rows;
  }, { scene, v7, N });
  const ms = rows.map((x) => x.ms).sort((a, b) => a - b);
  const pc = (q) => ms[Math.min(ms.length - 1, Math.floor(ms.length * q))];
  const run = { scene, path: v7 ? 'v7' : 'v6', p50: pc(0.5), p90: pc(0.9), p99: pc(0.99), max: ms[ms.length - 1], rows };
  out.runs.push(run);
  console.log(`${scene.padEnd(15)} ${run.path} p50 ${run.p50} p90 ${run.p90} p99 ${run.p99} max ${run.max} ms`);
}
mkdirSync('artifacts/v7-debug', { recursive: true });
writeFileSync('artifacts/v7-debug/rep-frames.json', JSON.stringify(out));
await browser.close(); srv.close();
