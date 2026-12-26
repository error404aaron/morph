// 10.7: how much light flickers while the view glides. The camera moves by the same small step each frame; the middle of each
// frame is matched to the one before it (whole-pixel shift), and what still differs is flicker. Also edge steps and glints.
// Usage: node scripts/v10-motion.mjs <dist> [scene] ; EMU
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]), EXP = process.argv[3] || 'crystal-garden';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage();
await page.goto(`http://127.0.0.1:${srv.address().port}/?renderer=engine`); await page.waitForFunction(() => !!window.__morph, null, { timeout: 120000 });
const out = await page.evaluate(async (EXP) => {
  const m = window.__morph, r = m.renderer, D = r.draw.bind(r); r.draw = () => {}; m.loadExperiment(EXP, 1); m.playing = false; for (let i = 0; i < 300; i++) m.engine.tick(); m.setQuality(2);
  const w = m.engine.world; r.syncBuild = true; r.off7.add('ebr'); r.skip.add('particles'); r.snap(); for (let i = 0; i < 30; i++) { const j = r.vs.update(w, 16); if (r.physOn) r.dyn6.update(w, r.vs, 16, j, r.vs.touch); }
  r.vs.update = () => false; r.dyn6.update = () => {}; r.fx9 = 1947;
  const c = r.view.camera, W = r.canvas.width, H = r.canvas.height, X = 120, Y = 300, S = 160;
  const lum = (p) => { const a = new Float32Array(W * H); for (let i = 0; i < W * H; i++) a[i] = 0.3 * p[i * 4] + 0.59 * p[i * 4 + 1] + 0.11 * p[i * 4 + 2]; return a; };
  const res = {};
  for (const [n, fx] of [['v9', 0], ['all but smoothing and edges', 255 & ~(32 | 128)], ['with steady reflections', 255 & ~128], ['with smooth edges', 255 & ~32], ['all', 255]]) {
    r.fx10 = fx; c.reset(true); c.zoomAt(2, c.gw * 0.7, c.gh * 0.4, true); r.invalidate7(); D(w, 1, 0); D(w, 1, 0); const x0 = c.cx; let prev = null, fl = 0, k = 0, still = null;
    { const a = lum(r.readFrame()); let steps = 0, gl = 0; for (let y = Y; y < Y + S; y++) for (let x = X; x < X + S; x++) { const i = y * W + x; if (Math.abs(a[i] - a[i + 1]) > 40) steps++; if (a[i] > 225 && a[i] >= a[i - 1] && a[i] >= a[i + 1] && a[i] >= a[i - W] && a[i] >= a[i + W]) gl++; } still = { steepSteps: steps, brightPeaks: gl }; }
    for (let f = 0; f < 6; f++) {
      c.cx = x0 + (f + 1) * 0.37; if ('tcx' in c) c.tcx = c.cx; D(w, 1, 0); const a = lum(r.readFrame());
      if (prev && f > 1) { let best = 1e9; for (let sx = -4; sx <= 4; sx++) { let s = 0; for (let y = Y; y < Y + S; y += 1) for (let x = X; x < X + S; x += 1) s += Math.abs(a[y * W + x] - prev[y * W + x + sx]); if (s < best) best = s; } fl += best / (S * S); k++; }
      prev = a;
    }
    res[n] = { flicker: +(fl / k).toFixed(2), ...still };
  }
  return res;
}, EXP);
console.log(EXP, JSON.stringify(out, null, 1)); process.exit(0);
