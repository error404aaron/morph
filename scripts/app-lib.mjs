// What the v15 app checks share: a small server, a phone-sized Chromium, touch. argv: <dist> <out dir> [part] [name part]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), OUT = resolve(process.argv[3]); mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((q, s) => { let p = new URL(q.url, 'http://x').pathname; if (!p.startsWith('/morph/v15/')) return s.writeHead(404).end(); let f = join(DIR, decodeURIComponent(p.slice(11))); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, 'localhost', r));
const URL0 = `http://localhost:${srv.address().port}/morph/v15/`;
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DSF ?? 1), isMobile: true, hasTouch: true });
const page = await ctx.newPage(); page.setDefaultTimeout(60000);
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
let bad = 0, part = '';
const only = process.argv[4], named = process.argv[5]; // 'water', 'plants', 'weather' or 'matter': the parts can run side by side
const check = async (name, fn) => { if ((only && part !== only) || (named && !name.includes(named))) return; const t = Date.now(); try { const d = await fn(); if (errors.length) throw new Error(errors.splice(0).join('; ')); console.log(`PASS ${name} (${((Date.now() - t) / 1000).toFixed(1)} s) ${d ? JSON.stringify(d) : ''}`); } catch (e) { bad++; console.log(`FAIL ${name}: ${String(e.message).slice(0, 500)}`); errors.length = 0; } };
const must = (c, m) => { if (!c) throw new Error(m); };
const dbg = () => page.evaluate(() => window.__morph.debug());
const ready = () => page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 0);
// drawing in software is the slow part: one frame in eight is drawn, which changes nothing the checks look at
const low = () => page.evaluate(() => { const m = window.__morph, r = m.renderer; m.setQuality(0); if (r.thin || r.kind !== 'engine') return; r.thin = true; const d = r.draw.bind(r); let k = 0; r.draw = (...a) => { if (k++ % 8 === 0) d(...a); }; });
const settle = () => page.evaluate(() => new Promise((ok) => { let n = 9; const f = () => (n-- ? requestAnimationFrame(f) : ok()); f(); }));
let cdp;
const drag = async (pts) => { await settle(); await page.waitForTimeout(150); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pts[0][0], y: pts[0][1] }] }); for (const [x, y] of pts.slice(1)) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); await page.waitForTimeout(16); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(); };
const css = (r, x, y) => [r.x + (x + 0.5) * r.scale, r.y + (y + 0.5) * r.scale];
const pick = async (id) => { await page.locator('#exp-btn').tap(); await page.waitForTimeout(350); await page.locator(`[data-exp="${id}"]`).scrollIntoViewIfNeeded(); await page.locator(`[data-exp="${id}"]`).tap(); await page.waitForTimeout(400); };


const setPart = (p) => { part = p; };
const open = async () => { await page.goto(URL0); await ready(); cdp = await ctx.newCDPSession(page); await low(); };
const finish = () => { console.log(bad ? `${bad} FAILED` : 'all passed'); process.exit(bad ? 1 : 0); };
export { page, ctx, browser, check, must, dbg, ready, low, settle, drag, css, pick, setPart, open, finish, OUT, URL0, errors };
