// v9.2 "Benchmark v9 environment" (EMU, short): five columns, mirrored repeats, header names the v9 parts, and the
// renderer's v9 setting is restored afterwards. Usage: node scripts/v9-bench-check.mjs <dist>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4402;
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
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const results = [];
const check = (name, pass, v) => { results.push({ name, pass, v }); console.log(pass ? 'PASS' : 'FAIL', name, JSON.stringify(v)); };
const before = await page.evaluate(() => window.__morph.renderer.fx9);
const text = await page.evaluate(() => window.__morph.runBenchmark({ env9: true, settle: 2000, measure: 8000, scenes: ['healing-bridge'] }));
const after = await page.evaluate(() => window.__morph.renderer.fx9);
const DEF = Number(process.env.FX9DEF || 27); // the build's default v9 parts (v9.4: 155 with vegetation)
check('B1 header names the v9 environment benchmark and the v9 parts', /v9 environment benchmark/.test(text) && new RegExp(`v9 environment ${DEF} \\(sky 100%, terrain 100%, Deep atmosphere`).test(text), text.split('\n').slice(0, 6));
check('B2 five columns measured for the scene', /v8 High .*v9 High .*v9 no terrain .*v8 Auto .*v9 Auto/.test(text) && /Self-Healing Bridge\s+\d/.test(text), text.split('\n').filter((l) => /Scene|Bridge|Average/.test(l)));
check('B3 the v9 setting is restored', before === DEF && after === DEF, { before, after });
check('B4 no page errors', errors.length === 0, errors);
console.log(`bench9 check: ${results.filter((x) => x.pass).length}/${results.length} passed`);
await browser.close(); srv.close();
process.exit(results.every((x) => x.pass) ? 0 : 1);
