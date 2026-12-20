// v8 menu check (Chromium/SwiftShader): the four v8 effect switches and sliders drive the renderer, persist across
// a reload, all off gives fx8 = 0 (the v7 shaders), and a context loss with effects on restores the studio cube.
// Usage: node scripts/v8-menu-check.mjs <dist> -> artifacts/v8/menu-check.json + menu screenshot
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4401;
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
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
const results = [];
const check = (name, ok, info) => { results.push({ name, ok: !!ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, ok ? '' : JSON.stringify(info)); };
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const st = () => page.evaluate(() => { const r = window.__morph.renderer; return { fx: r.fx8, s: Array.from(r.s8).map((v) => +v.toFixed(2)), env: !!r.env8Tex }; });
let s = await st();
check('fresh start: all eight v8 effects on at default strengths', s.fx === 1839 && s.s.join() === '1,1,1,0.7,1,1,1,1' && s.env, s);
await page.click('#menu-btn');
await page.waitForTimeout(600);
mkdirSync('artifacts/v8', { recursive: true });
await page.evaluate(() => document.querySelector('#fx8-1')?.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(300);
await page.screenshot({ path: 'artifacts/v8/menu.png' });
for (const bit of [1, 2, 4, 8, 32, 256, 512, 1024]) await page.click(`#fx8-${bit}`);
await page.waitForTimeout(400);
s = await st();
check('switching all eight off gives fx8 = 0 (v7 shaders)', s.fx === 0, s);
const dis = await page.evaluate(() => [1, 2, 4, 8, 32, 256, 512, 1024].every((b) => document.querySelector(`#fx8s-${b}`).disabled));
check('sliders are disabled while their effect is off', dis);
await page.click('#fx8-1'); await page.click('#fx8-8');
await page.evaluate(() => { const el = document.querySelector('#fx8s-8'); el.value = '40'; el.dispatchEvent(new Event('input', { bubbles: true })); const e2 = document.querySelector('#fx8s-1'); e2.value = '130'; e2.dispatchEvent(new Event('input', { bubbles: true })); });
await page.waitForTimeout(400);
s = await st();
check('studio + plate on with sliders 130% and 40%', s.fx === 9 && s.s[0] === 1.3 && s.s[3] === 0.4, s);
const lbl = await page.evaluate(() => [document.querySelector('#fx8v-1').textContent, document.querySelector('#fx8v-2').textContent, document.querySelector('#fx8v-8').textContent]);
check('labels show strength or off', lbl[0] === '130%' && lbl[1] === 'off' && lbl[2] === '40%', lbl);
await page.reload();
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
s = await st();
check('settings persist across a reload', s.fx === 9 && s.s[0] === 1.3 && s.s[3] === 0.4, s);
// context loss with effects on: the cube is rebuilt on restore and frames keep coming
const lost = await page.evaluate(async () => {
  const r = window.__morph.renderer; const ext = r.gl.getExtension('WEBGL_lose_context');
  if (!ext) return { skipped: true };
  ext.loseContext(); await new Promise((res) => setTimeout(res, 400)); ext.restoreContext();
  await new Promise((res) => setTimeout(res, 2500));
  const m = window.__morph; return { lost: m.renderer.gl.isContextLost(), env: !!m.renderer.env8Tex, fx: m.renderer.fx8, kind: m.renderer.kind };
});
check('context loss and restore with v8 effects on: engine back, studio cube rebuilt', lost.skipped || (!lost.lost && lost.env && lost.fx === 9 && lost.kind === 'engine'), lost);
check('no page errors', errors.length === 0, errors.slice(0, 5));
writeFileSync('artifacts/v8/menu-check.json', JSON.stringify({ results, errors }, null, 1));
console.log(`menu check: ${results.filter((r) => r.ok).length}/${results.length} passed`);
await browser.close(); srv.close();
