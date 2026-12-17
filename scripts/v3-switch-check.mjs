// Repro: switch renderers repeatedly and report what each switch produced.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const dir = resolve(process.argv[2] ?? 'dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4193, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, serviceWorkers: 'block' })).newPage();
const logs = [];
page.on('console', (m) => logs.push(m.type() + ': ' + m.text().slice(0, 300)));
await page.goto('http://127.0.0.1:4193/');
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5);
for (const r of ['classic', 'enhanced', 'living', 'enhanced', 'living', 'classic', 'living']) {
  const k = await page.evaluate(async (x) => { window.__morph.switchRenderer(x, false); await new Promise((r) => setTimeout(r, 300)); return window.__morph.renderer.kind + ' / ' + window.__morph.rendererNote; }, r);
  console.log(r, '->', k);
}
console.log(logs.filter((l) => !l.includes('Service Worker')).join('\n'));
await browser.close(); srv.close();
