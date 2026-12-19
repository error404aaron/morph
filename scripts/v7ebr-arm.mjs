// EBR arming check (SwiftShader): frame intervals are passed in, as the app's own loop passes them.
// A1 a busy scene at steady 60 Hz (16.7 ms) never arms; A2 three missed busy frames (33 ms) arm it and it engages;
// A3 a calm scene with missed frames never engages; A4 a touch never starts it; A5 switched off it never engages.
// Usage: node scripts/v7ebr-arm.mjs <dist>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4385;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage();
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
// each dt pattern is passed as source text and rebuilt in the page
const go = async (o) => page.evaluate(async ({ o, src }) => {
  const dt = eval(src);
  const m = window.__morph, r = m.renderer;
  m.dbgIdle = true; await new Promise((res) => setTimeout(res, 300));
  m.quality.setMode(2, performance.now());
  m.loadExperiment(o.scene, 1); for (let i = 0; i < o.pre; i++) m.engine.tick();
  r.v7 = true; r.off7.clear(); for (const k of o.off ?? []) r.off7.add(k); r.skip.add('particles'); r.profile = false; r.snap();
  r.ebrArmed = false; r.ebrMisses.length = 0;
  let t = 50000; const seq = [];
  for (let f = 0; f < o.frames; f++) {
    const d = dt(f);
    if (o.touch && f === o.touch[0]) r.setTouch(70, 95, true);
    m.engine.tick(); t += d;
    r.draw(m.engine.world, t, d);
    seq.push(r.why7.ebr ? 'E' : r.ebrArmed ? 'a' : '.');
  }
  if (o.touch) r.setTouch(70, 95, false);
  return { armed: r.ebrArmed, on: seq.filter((c) => c === 'E').length, seq: seq.join('') };
}, { o: { ...o, dt: undefined }, src: o.dt.toString() });
const rows = []; let pass = 0;
const check = async (name, o, ok) => { const r = await go(o); const good = ok(r); if (good) pass++; rows.push({ name, ...r, pass: good }); console.log(`${good ? 'PASS' : 'FAIL'} ${name} · ${r.seq}`); };
await check('A1 busy scene at steady 60 Hz never arms', { scene: 'crystal-garden', pre: 300, frames: 60, dt: () => 1000 / 60 }, (r) => !r.armed && r.on === 0);
await check('A2 three missed busy frames arm it and it engages', { scene: 'crystal-garden', pre: 300, frames: 30, dt: (f) => (f === 5 || f === 9 || f === 12 ? 33.4 : 1000 / 60) }, (r) => r.armed && r.on > 0 && r.seq.indexOf('E') > 12);
await check('A3 calm scene with missed frames never engages', { scene: 'avalanche', pre: 0, frames: 30, dt: () => 33.4 }, (r) => r.on === 0);
await check('A4 a finger on the matter never starts it', { scene: 'crystal-garden', pre: 300, frames: 20, touch: [0], dt: () => 33.4 }, (r) => r.on === 0);
await check('A5 switched off it never engages', { scene: 'crystal-garden', pre: 300, frames: 20, off: ['ebr'], dt: () => 33.4 }, (r) => r.on === 0 && !r.armed);
console.log(`${pass}/${rows.length} pass`);
mkdirSync('artifacts/v7-ebr', { recursive: true });
writeFileSync('artifacts/v7-ebr/arm.json', JSON.stringify({ note: 'SwiftShader; frame intervals passed in; seq: E = lower resolution this frame, a = armed but full resolution, . = not armed', rows }, null, 1));
await browser.close(); srv.close();
