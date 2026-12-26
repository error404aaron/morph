// v10.10 page layout at iPhone 16e size (EMU): in Safari and installed, with safe areas, with the page 47 px short as iOS reports it
// when installed (owner's screenshots, Dec 26). Usage: node scripts/v10-layout.mjs <dist> <out dir>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
const DIR = process.argv[2], OUT = process.argv[3]; mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, new URL(q.url, 'http://x').pathname); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) return s.writeHead(404).end(); let b = readFileSync(f); if (f.endsWith('.css')) b = Buffer.concat([b, Buffer.from(':root{--sat:var(--t-sat,0px)!important;--sab:var(--t-sab,0px)!important}')]); s.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream' }); s.end(b); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
let bad = 0; const check = (n, ok, v) => { if (!ok) bad++; console.log(ok ? 'PASS' : 'FAIL', n, JSON.stringify(v)); };
for (const c of [{ n: 'safari', h: 664, sat: 0, sab: 0 }, { n: 'installed-short', h: 797, sat: 47, sab: 34, app: 1 }, { n: 'installed-full', h: 844, sat: 47, sab: 34, app: 1 }]) {
  const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args }); // (the emulator's browser does not survive a closed context)
  const ctx = await b.newContext({ viewport: { width: 390, height: c.h }, screen: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  await ctx.addInitScript((c) => { if (c.app) Object.defineProperty(navigator, 'standalone', { value: true }); const f = () => { document.documentElement?.style.setProperty('--t-sat', c.sat + 'px'); document.documentElement?.style.setProperty('--t-sab', c.sab + 'px'); }; f(); document.addEventListener('DOMContentLoaded', f); }, c);
  const p = await ctx.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`); await p.waitForFunction(() => window.__morph?.debug().tick > 20, null, { timeout: 120000 });
  for (const [id, q] of [['healing-bridge', 'Low 80%'], ['selection-pressure', 'High 100%']]) {
    const r = await p.evaluate(([id, q]) => { const m = window.__morph; m.playing = false; m.loadExperiment(id, 1); m.engine.tick(); m.onResize(); document.getElementById('st-a').textContent = q; document.getElementById('st-b').textContent = '60 fps';
      const B = (s) => { const x = document.querySelector(s).getBoundingClientRect(); return { l: x.left, t: x.top, r: x.right, b: x.bottom, w: x.width, h: x.height }; };
      const nm = document.getElementById('exp-name'); return { pill: B('.pill'), stats: B('.stats'), menu: B('#menu-btn'), last: B('.transport'), canvas: B('#world'), nameH: nm.getBoundingClientRect().height, cut: nm.scrollWidth > nm.clientWidth + 1, st: document.getElementById('st-b').scrollWidth <= document.getElementById('st-b').clientWidth + 1, plateTop: m.renderer.view.rect?.y }; }, [id, q]);
    const page = c.app ? 844 : c.h;
    check(`${c.n} ${id}: one-line name, not cut`, r.nameH < 24 && !r.cut, { h: r.nameH, cut: r.cut });
    check(`${c.n} ${id}: status box fixed, inside, one line each`, r.stats.w === 80 && r.st && Math.abs(r.stats.h - 38.6) < 1.5 && r.menu.r <= 390, { w: r.stats.w, h: r.stats.h, menuRight: r.menu.r });
    check(`${c.n} ${id}: page reaches the bottom, bars above the safe area`, Math.abs(r.canvas.b - page) <= 1 && Math.abs(r.last.b - (page - c.sab - 8)) <= 2, { canvas: r.canvas.b, bars: r.last.b });
  }
  await p.screenshot({ path: join(OUT, c.n + '.png'), timeout: 120000 }); await b.close().catch(() => {});
}
process.exit(bad ? 1 : 0);
