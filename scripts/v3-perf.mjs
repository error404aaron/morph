// Relative GPU+CPU frame cost in headless Chromium (SwiftShader, a software GPU: absolute numbers say
// nothing about an iPhone, only how renderers and quality levels compare on the same machine).
// Usage: node scripts/v3-perf.mjs <dist> [outFile=artifacts/v3/perf.json]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve, dirname } from 'node:path';
const dir = resolve(process.argv[2] ?? 'dist');
const outFile = resolve(process.argv[3] ?? 'artifacts/v3/perf.json');
mkdirSync(dirname(outFile), { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4197, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: [...sc.args, '--enable-precise-memory-info'] });
const rows = [];
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
for (const renderer of (process.env.R ?? 'enhanced,living').split(',')) {
  for (const q of (process.env.Q ?? '0,1,2,3').split(',').map(Number)) {
    await page.goto(`http://127.0.0.1:4197/?renderer=${renderer}&quality=${q}`);
    await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 20000 });
    const r = await page.evaluate(async () => {
      const a = window.__morph; a.loadExperiment('selection-pressure', 1); for (let i = 0; i < 600; i++) a.engine.tick();
      a.playing = true; a.syncControls();
      const frames = [];
      let last = performance.now();
      for (let i = 0; i < 90; i++) { await new Promise((r) => requestAnimationFrame(r)); const n = performance.now(); frames.push(n - last); last = n; }
      frames.sort((x, y) => x - y);
      const d = a.debug();
      return { mean: frames.reduce((s, x) => s + x, 0) / frames.length, p90: frames[Math.floor(frames.length * 0.9)], heapMB: performance.memory ? performance.memory.usedJSHeapSize / 1048576 : null, render: d.render };
    });
    rows.push({ renderer, quality: q, meanMs: +r.mean.toFixed(1), p90Ms: +r.p90.toFixed(1), heapMB: r.heapMB && +r.heapMB.toFixed(1), buffer: r.render.buffer, bodies: r.render.bodies, particles: r.render.particles });
    console.log(JSON.stringify(rows.at(-1)));
  }
}
writeFileSync(outFile, JSON.stringify({ note: 'headless Chromium, SwiftShader software GPU, Selection Pressure after 600 ticks, playing at 1x, 390x844 @3x', rows }, null, 2));
await browser.close();
srv.close();
