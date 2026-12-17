// MORPH v4 prototype harness: identical scenes and cameras for each engine style, screenshots + stats + perf.
// Usage: node scripts/v4-proto.mjs <dist-lab> <outDir> [styles=metal,organic,nano] [exps=all] [perfMs=0] [ticks=600]
// Software GPU (SwiftShader) FPS from this harness is not a device measurement.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const dir = resolve(process.argv[2] ?? 'dist-lab');
const out = resolve(process.argv[3] ?? 'artifacts/v4/proto');
const STYLES = (process.argv[4] ?? 'metal,organic,nano').split(',');
const ALL = ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure'];
const EXPS = !process.argv[5] || process.argv[5] === 'all' ? ALL : process.argv[5] === 'none' ? [] : process.argv[5].split(',');
const PERF = Number(process.argv[6] ?? 0);
const PORT = Number(process.env.PORT ?? 4198);
const TICKS = Number(process.argv[7] ?? 600);
mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'lab.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: [...sc.args, '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DPR ?? 3), isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
const result = { stats: {}, perf: {}, hashes: {}, errors };
for (const style of STYLES) {
  await page.goto(`http://127.0.0.1:${PORT}/lab.html?clean&paused&manual&q=${process.env.Q ?? 2}&style=${style}`);
  await page.waitForFunction(() => !!window.__lab, null, { timeout: 20000 });
  for (const id of EXPS) {
    const h = await page.evaluate(`window.__lab.camera('overview'), window.__lab.load(${JSON.stringify(id)}, 1, ${TICKS})`);
    result.hashes[`${style}/${id}`] = h; console.error(style, id, new Date().toISOString().slice(11,19));
    await page.screenshot({ timeout: 120000, path: join(out, `${style}-${id}.png`) });
    result.stats[`${style}/${id}`] = await page.evaluate(() => window.__lab.stats());
    await page.evaluate(`(async () => { window.__lab.camera('macro'); await window.__lab.run(3, 1); })()`);
    await page.screenshot({ timeout: 120000, path: join(out, `${style}-${id}-macro.png`) });
    await page.evaluate(`(async () => { window.__lab.camera('orbit'); await window.__lab.run(3, 1); })()`);
    await page.screenshot({ timeout: 120000, path: join(out, `${style}-${id}-orbit.png`) });
  }
  if (PERF > 0) {
    for (const id of ['fire-lattice', 'replicator-soup']) {
      await page.evaluate(`window.__lab.camera('overview'), window.__lab.load(${JSON.stringify(id)}, 1, ${TICKS})`);
      result.perf[`${style}/${id}`] = await page.evaluate(`window.__lab.perf(${PERF})`);
    }
  }
}
writeFileSync(join(out, `result-${STYLES.join('+')}.json`), JSON.stringify(result, null, 2));
console.log(JSON.stringify({ perf: result.perf, errors: errors.slice(0, 12) }, null, 1));
await browser.close();
srv.close();
