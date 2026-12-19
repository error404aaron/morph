// EBR research probe (SwiftShader): how often each scene runs at the lower busy resolution over 90 frames at 60 Hz
// steps (one tick per frame, the app's own rate), with a finger drag in the middle of healing-bridge. Usage: node scripts/v7ebr-probe.mjs <dist>
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = 4384;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
const out = [];
for (const scene of ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure']) {
  const res = await page.evaluate(async (scene) => {
    const m = window.__morph, r = m.renderer;
    m.dbgIdle = true; await new Promise((res) => setTimeout(res, 300));
    m.quality.setMode(2, performance.now());
    m.loadExperiment(scene, 1);
    r.v7 = true; r.off7.clear(); r.skip.add('particles'); r.profile = false; r.snap();
    let t = 50000, on = 0, onAfterStart = 0, switches = 0, prev = 0, touchOn = 0;
    const seq = [];
    for (let f = 0; f < 90; f++) {
      if (scene === 'healing-bridge' && f === 40) r.setTouch(70, 95, true);
      if (scene === 'healing-bridge' && f === 70) r.setTouch(70, 95, false);
      m.engine.tick(); t += 1000 / 60;
      r.draw(m.engine.world, t, 1000 / 60);
      const e = r.why7.ebr; on += e; if (f >= 30) onAfterStart += e; if (e !== prev) switches++; prev = e;
      if (r.why7.touch && e) touchOn++;
      seq.push(e ? 'E' : '.');
    }
    return { scene, ebrFrames: on, ebrAfter30: onAfterStart, switches, touchFramesWithEbr: touchOn, seq: seq.join('') };
  }, scene);
  out.push(res);
  console.log(`${scene.padEnd(19)} lower-res frames ${res.ebrFrames}/90 · switches ${res.switches} · ${res.seq}`);
}
mkdirSync('artifacts/v7-ebr', { recursive: true });
writeFileSync('artifacts/v7-ebr/probe.json', JSON.stringify(out));
await browser.close(); srv.close();
