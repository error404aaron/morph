// Touch response reading check (SwiftShader; checks the reading works, not device latency): drags a finger on the
// matter and reads the overlay's touch line and the raw samples. Usage: node scripts/v7q-touch.mjs <dist>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4386;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: 'block' })).newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine&debug`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5 && document.getElementById('dbg'), null, { timeout: 90000 });
const before = await page.evaluate(() => document.getElementById('dbg').textContent.match(/touch response[^\n·]*/)?.[0] ?? '');
await page.click('#dbg [data-a="min"]'); await page.waitForTimeout(300); // fold the overlay off the matter
const box = await page.locator('canvas').first().boundingBox();
const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
const hit = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return `${e?.tagName}#${e?.id}.${e?.className}`; }, [cx, cy]);
console.log('hit', hit, 'touchLat', await page.evaluate(() => Array.isArray(window.__morph.touchLat)), 'canvases', await page.locator('canvas').count());
await page.mouse.move(cx, cy); await page.mouse.down();
for (let i = 0; i < 40; i++) { await page.mouse.move(cx + Math.sin(i / 3) * 60, cy + Math.cos(i / 4) * 80); await page.waitForTimeout(50); }
await page.mouse.up(); await page.click('#dbg [data-a="min"]'); await page.waitForTimeout(2500);
const res = await page.evaluate(() => {
  const t = window.__morph.touchLat.slice();
  const line = (document.getElementById('dbg').textContent.match(/touch response \d+ inputs[^\n]*?at 100 ms or more/) ?? [''])[0];
  const iv = window.__morph.frameTimes.slice(-60).sort((a, b) => a - b);
  return { n: t.length, min: Math.min(...t), med: t.sort((a, b) => a - b)[Math.floor(t.length / 2)], line, frameP50: iv[Math.floor(iv.length / 2)] };
});
const ok = res.n > 0 && res.min > 0 && /touch response \d+ inputs/.test(res.line) && /drag a finger/.test(before) && errors.length === 0;
console.log(`${ok ? 'PASS' : 'FAIL'} touch reading: ${res.n} samples, min ${res.min.toFixed(1)} ms, median ${res.med.toFixed(1)} ms, emulator frame interval p50 (slow, so latency is many ms here) ${res.frameP50.toFixed(1)} ms · overlay before: "${before}" · after: "${res.line}" · errors ${errors.length}`);
mkdirSync('artifacts/v7-qual', { recursive: true });
writeFileSync('artifacts/v7-qual/touch.json', JSON.stringify({ note: 'SwiftShader, mouse drag; checks the reading, not device latency', ok, before, ...res, errors }, null, 1));
await browser.close(); srv.close();
