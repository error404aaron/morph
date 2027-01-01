// Opens every release build in turn: which plant scenes it offers, and that each runs with its water and nutrients exact.
// Usage: node scripts/v12-releases.mjs <folder with one folder per build>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
let bad = 0;
for (const v of readdirSync(DIR).filter((d) => existsSync(join(DIR, d, 'index.html'))).sort()) {
  const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(`http://127.0.0.1:${srv.address().port}/${v}/?renderer=engine&quality=0`); await p.waitForFunction(() => !!window.__morph);
  const r = await p.evaluate(async () => { const m = window.__morph, out = []; m.playing = false; const ids = [...document.querySelectorAll('#green-cards .card')].map((e) => e.dataset.exp);
    for (const id of ids) { m.loadExperiment(id, 1); for (let i = 0; i < 400; i++) m.engine.tick(); await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))); const d = m.debug(); out.push(`${id}${d.water.exact && d.plants.exact ? ` (${d.plants.plants} growing)` : " LOST"}`); }
    return { out, seeds: [...document.querySelectorAll('.chip[data-seed]:not([hidden])')].map((e) => e.textContent), v: (m.syncMenu(), document.querySelector('#about').textContent.split(' ')[0]) }; });
  if (errs.length || r.v !== `v${v}` || r.out.some((x) => /LOST/.test(x))) bad++;
  console.log(r.v, '| scenes', r.out.join(', '), '| seeds', r.seeds.join(', '), errs.length ? `| ERRORS ${errs.join('; ').slice(0, 300)}` : '| ok'); await b.close();
}
process.exit(bad ? 1 : 0);
