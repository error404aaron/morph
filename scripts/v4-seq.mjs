// Animation sequence capture: runs a scripted lab demo and screenshots frames at chosen ticks.
// Usage: node scripts/v4-seq.mjs <dist-lab> <outDir> <style> <demo> <camJSON> <tick,tick,...> [tpf=1]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const [dirA, outA, style = 'metal', demo = 'cut', camJ = '"overview"', ticksA = '50,62,64,68,80,120,300'] = process.argv.slice(2);
const dir = resolve(dirA ?? 'dist-lab'), out = resolve(outA ?? 'artifacts/v4/seq');
mkdirSync(out, { recursive: true });
const PORT = Number(process.env.PORT ?? 4320);
const srv = createServer((req, res) => { let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!existsSync(f) || statSync(f).isDirectory()) return res.writeHead(404).end(); res.writeHead(200, { 'content-type': extname(f) === '.js' ? 'text/javascript' : 'text/html' }); res.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: [...sc.args, '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DPR ?? 2), isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${PORT}/lab.html?clean&paused&manual&q=2&style=${style}`);
await page.waitForFunction(() => !!window.__lab);
await page.evaluate(`window.__lab.demo(${JSON.stringify(demo)}); window.__lab.camera(${camJ});`);
const t0 = await page.evaluate(() => window.__lab.engine.world.tick);
const marks = ticksA.split(',').map(Number);
const hashes = {};
for (const m of marks) {
  // fast-forward to 3 ticks before the mark without rendering, then render the last 3 ticks (animation easing)
  await page.evaluate(`(async () => { const L = window.__lab; const target = ${t0 + m};
    while (L.engine.world.tick < target - 3) { L.tickOnce(); }
    while (L.engine.world.tick < target) await L.run(1, 1); })()`);
  await page.screenshot({ path: join(out, `${style}-${demo}-t${String(m).padStart(4, '0')}.png`) });
  hashes[m] = await page.evaluate(() => window.__lab.hash());
}
writeFileSync(join(out, `seq-${style}-${demo}.json`), JSON.stringify({ hashes, errors }, null, 1));
console.log(JSON.stringify({ hashes, errors }));
await browser.close(); srv.close();
