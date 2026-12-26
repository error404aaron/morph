// v9.3 weather checks (EMU): counts by kind and intensity, halved while early busy resolution is engaged, none when off;
// a frozen frame repeats exactly; the clock moves the particles. Usage: node scripts/v9-weather-check.mjs <dist> [out.json]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4403;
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
const r1 = await page.evaluate(() => {
  const m = window.__morph, r = m.renderer;
  m.loadExperiment('healing-bridge', 1); for (let i = 0; i < 300; i++) m.engine.tick();
  m.playing = false; m.syncControls(); r.skip.add('particles');
  const w = m.engine.world; r.snap(); r.view.camera.reset(true);
  // v10: parts that read the last frame settle over a few frames by design (v10-check V12), so weather's own repeat is tested without them
  if ('fx10' in r) { r.syncBuild = true; r.fx10 = 0; }
  const vsU = r.vs.update, phU = r.dyn6?.update;
  const h = (a) => { let x = 2166136261 >>> 0; for (let i = 0; i < a.length; i++) x = Math.imul(x ^ a[i], 16777619) >>> 0; return x; };
  // same method as the sky check's still-frame test: one live frame, then freeze the inputs, redraw the cache, and
  // compare two frames drawn back to back (t = the weather clock)
  const twice = (fx9, t, amt = 1) => {
    r.fx9 = fx9; r.s9[2] = amt; r.s9[3] = 0.3; r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.time = t; r.draw(w, 1000, 0);
    r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {}; r.invalidate7?.();
    r.time = t; r.draw(w, 1000, 0); const a = h(r.readFrame()); r.time = t; r.draw(w, 1000, 0); const b = h(r.readFrame());
    return { n: r.wx9Count, a, b };
  };
  const off = twice(27, 5), rain = twice(59, 5), snow = twice(91, 5), half = twice(59, 5, 0.5);
  r.ebrOn = true; r.fx9 = 59; r.s9[2] = 1; r.draw(w, 1000, 0); const shed = r.wx9Count; r.ebrOn = false;
  r.time = 5.5; r.draw(w, 1000, 0); const later = h(r.readFrame());
  r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU; r.skip.delete('particles');
  return { off: off.n, rain: rain.n, snow: snow.n, half: half.n, shed, controlRepeats: off.a === off.b, repeat: rain.a === rain.b && snow.a === snow.b, moves: later !== rain.b, differsFromOff: rain.b !== off.b };
});
check('W1 counts: off 0, rain 1400, snow 900 at full intensity; 700 at half intensity', r1.off === 0 && r1.rain === 1400 && r1.snow === 900 && r1.half === 700, r1);
check('W2 weather halves while early busy resolution is engaged (shed first)', r1.shed === 700, r1);
check('W3 a frozen frame with rain or snow repeats exactly (control without weather too); the clock moves the drops; rain changes the frame', r1.controlRepeats && r1.repeat && r1.moves && r1.differsFromOff, r1);
check('W4 no page errors', errors.length === 0, errors);
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(results, null, 1));
console.log(`weather check: ${results.filter((x) => x.pass).length}/${results.length} passed`);
await browser.close(); srv.close();
process.exit(results.every((x) => x.pass) ? 0 : 1);
