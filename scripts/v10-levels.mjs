// v10.10: buffer size, level data and Auto in the running app (EMU). Usage: node scripts/v10-levels.mjs <dist>
import { chromium } from '@playwright/test'; import sc from '@sparticuz/chromium'; import { createServer } from 'node:http'; import { readFileSync, existsSync, statSync } from 'node:fs'; import { join, extname } from 'node:path';
const DIR = process.argv[2], T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, new URL(q.url, 'http://x').pathname); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream' }); s.end(readFileSync(f)); }); await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args }), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`); await p.waitForFunction(() => window.__morph?.debug().tick > 5, null, { timeout: 120000 });
const two = (f, x) => p.evaluate(([f, x]) => new Promise((ok) => { const m = window.__morph; if (f === 'q') m.setQuality(x); requestAnimationFrame(() => requestAnimationFrame(() => ok({ buf: m.debug().render.buffer, lvl: m.renderer.level.name, err: m.renderer.gl.getError() }))); }), [f, x]);
let bad = 0; const sz = {}; for (const q of [0, 1, 2, 3]) { const r = await two('q', q); sz[q] = r.buf[0]; if (r.err) bad++; console.log(q, JSON.stringify(r)); }
if (!(sz[0] < sz[1] && sz[1] < sz[2] && sz[2] < sz[3])) bad++;
await two('q', 'auto'); const c0 = await p.evaluate(() => window.__morph.quality.changeCount); await p.waitForTimeout(60000);
const a = await p.evaluate(() => { const q = window.__morph.quality, r = window.__morph.renderer; return { n: q.changeCount, scale: q.scale, drawn: +r.sceneFrac.toFixed(2), saver: r.ebrOn, ch: q.changes, saved: localStorage.getItem(Object.keys(localStorage).find((k) => k.endsWith('v10.auto')) ?? '') }; });
console.log('Auto for a minute on this slow machine: changes', a.n - c0, JSON.stringify(a)); if (a.n - c0 > 4 || a.saver || Math.abs(a.scale - a.drawn) > 0.02) bad++;
console.log(bad ? 'FAIL' : 'PASS'); process.exit(bad);
