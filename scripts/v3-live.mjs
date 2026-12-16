// Play an experiment live for a few seconds and capture frames + renderer stats (motion, events, particles).
// Usage: node scripts/v3-live.mjs <dist> <outDir> <experiment> [seconds=4] [query=quality=2]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const [dir, out, exp] = [resolve(process.argv[2]), resolve(process.argv[3]), process.argv[4]];
const SECS = Number(process.argv[5] ?? 4);
const Q = process.argv[6] ?? 'quality=2';
mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4198, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:4198/?${Q}`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 20000 });
await page.evaluate((id) => { const a = window.__morph; a.loadExperiment(id, 1); for (let i = 0; i < 300; i++) a.engine.tick(); a.playing = true; a.syncControls(); }, exp);
const samples = [];
for (let s = 0; s < SECS * 4; s++) {
  await page.waitForTimeout(250);
  const d = await page.evaluate(() => { const r = window.__morph.debug().render; return { tick: window.__morph.debug().tick, ...r }; });
  samples.push(d);
  if (s % 4 === 3) await page.screenshot({ path: join(out, `${exp}-${(s + 1) / 4}s.png`) });
}
writeFileSync(join(out, `${exp}-live.json`), JSON.stringify({ samples, errors }, null, 2));
const sum = (k) => samples.reduce((a, b) => a + (b[k] ?? 0), 0);
console.log(exp, 'ticks', samples[0].tick, '->', samples.at(-1).tick, 'totals', JSON.stringify(samples.at(-1).totals), 'tpf', samples.at(-1).ticksPerFrame, 'maxParticles', Math.max(...samples.map((s) => s.particles ?? 0)), 'errors', errors.length);
await browser.close();
srv.close();
