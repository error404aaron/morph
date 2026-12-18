// MORPH v7 debug build, emulation run (SwiftShader; relative numbers only, never device numbers).
// Checks the overlay and its switches, then runs the same cap test and isolate test the phone runs, and saves the
// copied readings. Usage: node scripts/v7dbg-emu.mjs <dist-dbg> [scene] [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2] ?? 'dist-dbg'); const SCENE = process.argv[3] || 'fire-lattice'; const PORT = Number(process.argv[4] || 4361);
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
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5 && window.__morphDbg, null, { timeout: 90000 });
const results = [];
const check = (name, ok, info) => { results.push({ name, ok: !!ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, info ?? ''); };
const frames = (n) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k < n ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); }), n);
await page.evaluate((s) => { const m = window.__morph; m.loadExperiment(s, 1); for (let i = 0; i < 300; i++) m.engine.tick(); m.playing = true; m.syncControls(); }, SCENE);
await frames(6);
check('overlay is shown with live readings', await page.evaluate(() => { const t = document.getElementById('dbg-live')?.textContent ?? ''; return /fps/.test(t) && /path v7/.test(t) && /cache /.test(t) && /upload /.test(t) && /draws /.test(t); }), await page.evaluate(() => document.getElementById('dbg-live')?.textContent));
// switches: tiled cache off forces a full cache redraw every frame; upload skipping off sends every texture
await page.evaluate(() => { const b = document.querySelector('#dbg [data-p="tiles"]'); b.click(); document.querySelector('#dbg [data-p="uploads"]').click(); });
await frames(4);
const offR = await page.evaluate(() => { const r = window.__morph.renderer; return { full: r.why7.full, skipped: r.stats().uploadsSkipped, kb: r.dbgUpBytes / 1024, off: [...r.off7] }; });
check('switching off tiled cache and upload skipping takes effect', offR.full === 1 && offR.skipped === 0 && offR.off.includes('tiles') && offR.off.includes('uploads'), JSON.stringify(offR));
await page.evaluate(() => { document.querySelector('#dbg [data-p="tiles"]').click(); document.querySelector('#dbg [data-p="uploads"]').click(); });
await frames(4);
check('switching them back on restores v7', await page.evaluate(() => window.__morph.renderer.off7.size === 0));
await page.evaluate(() => document.querySelector('#dbg [data-e="v6"]').click());
await frames(2);
check('engine switch to v6 path', await page.evaluate(() => window.__morph.renderer.v7 === false && /path v6/.test(document.getElementById('dbg-live').textContent)));
await page.evaluate(() => document.querySelector('#dbg [data-e="v7"]').click());
// timings: GPU queries where available, split otherwise
const tq = await page.evaluate(() => !!window.__morph.renderer.gl.getExtension('EXT_disjoint_timer_query_webgl2'));
await page.evaluate((tq) => window.__morphDbg.setTiming(tq ? 'gpu' : 'split'), tq);
await frames(6);

const gpuSeen = await page.evaluate((tq) => new Promise((res) => { if (!tq) return res('n/a'); let k = 0; const f = () => { const t = document.getElementById('dbg-live').textContent; if (/GPU ms\/frame/.test(t) || ++k > 40) res(t.split('\n').filter((l) => /GPU/.test(l)).join(' | ')); else requestAnimationFrame(f); }; requestAnimationFrame(f); }), tq);
console.log('gpu timer readout:', gpuSeen);
const ph = await page.evaluate(() => document.getElementById('dbg-live').textContent);
check(`per-phase timings shown (${tq ? 'GPU timer queries' : 'split, no timer queries here'})`, tq ? /GPU ms\/frame/.test(ph) : /split ms\/frame .*\n\s+upload [0-9.]+/.test(ph), ph.split('\n').slice(-3).join(' | '));
const splitLine = ph;
if (!tq) await page.evaluate(() => window.__morphDbg.setTiming('off'));
// the same tests the phone runs (longer windows: SwiftShader draws a frame in about 2 s)
await page.evaluate(() => window.__morphDbg.capTest({ ms: 10000 }));
await page.evaluate(() => window.__morphDbg.isoTest({ settle: 4000, ms: 12000 }));
const dump = await page.evaluate(() => window.__morphDbg.dump());
check('readings include cap test with frames, lowest second, dip log and isolate test (9 runs)', /Cap test[^\n]*: [1-9][0-9.]* frames\/s/.test(dump) && /lowest 1 s:/.test(dump) && (dump.match(/^(v6 path|v7 )/gm) || []).length === 9, '');
// copy button puts the same text in the box (clipboard may be refused headless; the box is the fallback)
await page.evaluate(() => document.querySelector('#dbg [data-a="copy"]').click());
await frames(2);
check('pacing readings: p50/p95/p99, missed deadlines, headroom, dip episodes, per-minute trend, isolate p95/p99', /frame interval p50 [0-9.]+ · p95 [0-9.]+ · p99 [0-9.]+/.test(dump) && /missed deadlines \d+\/\d+/.test(dump) && /headroom at p95: CPU/.test(dump) && /dips \(episodes/.test(dump) && /sim ticks per frame/.test(dump) && /(dip episodes \(last 15\)|no dip episodes)/.test(dump) && /per minute \(sustained load\)/.test(dump) && /v7 full .* p95 .* p99 .* missed \d+\/\d+/.test(dump), dump.split('\n').filter((l) => /pacing|p95|missed|headroom|dips|ticks per|per minute/.test(l)).slice(0, 12).join(' | '));
check('Copy readings fills the box', await page.evaluate(() => { const o = document.getElementById('dbg-out'); return !o.hidden && /debug readings/.test(o.value) && /Isolate test/.test(o.value); }));
check('session state back to v7, no switches left off', await page.evaluate(() => window.__morph.renderer.v7 === true && window.__morph.renderer.off7.size === 0 && window.__morph.quality.mode === 'auto'));
check('no page errors', errors.length === 0, errors.join('; '));
mkdirSync('artifacts/v7-debug', { recursive: true });
await page.screenshot({ path: `artifacts/v7-debug/emu-overlay-${SCENE}.png` });
writeFileSync(`artifacts/v7-debug/emu-dump-${SCENE}.txt`, dump + '\n\n' + 'split timings sample:\n' + splitLine + '\n');
writeFileSync(`artifacts/v7-debug/emu-check-${SCENE}.json`, JSON.stringify({ results, errors }, null, 1));
console.log(dump);
await browser.close(); srv.close();
process.exit(results.every((r) => r.ok) ? 0 : 1);
