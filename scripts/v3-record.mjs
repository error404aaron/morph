// Real-render recordings of the v3 engine. The page's requestAnimationFrame is driven by this script with
// exact 1/60 s timestamps, so every captured frame is a true 1/60 s step of both the simulation and the
// renderer's animation, even though the software GPU here takes far longer than that to draw it. Frames are assembled into MP4 with ffmpeg.
// Usage: node scripts/v3-record.mjs <dist> [outDir=artifacts/v3/recordings] [seconds=4]
// Optional env: R=living|enhanced|classic (default living), EXPS=comma list, FPS=30 (capture rate).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync, rmSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const dir = resolve(process.argv[2] ?? 'dist');
const OUT = resolve(process.argv[3] ?? 'artifacts/v3/recordings');
const SECONDS = Number(process.argv[4] ?? 4);
const R = process.env.R ?? 'living';
const FPS = Number(process.env.FPS ?? 30);
const STEP = 1000 / 60;
const PER = Math.round(60 / FPS); // 60 Hz frames per captured frame
const TAG = { living: 'v3', enhanced: 'v2', classic: 'v1-classic' }[R] ?? R;
mkdirSync(OUT, { recursive: true });

// Scenes: experiment, warm-up ticks, and an optional scripted action (damage, mutation, heat) at a given second.
const SCENES = {
  'crystal-garden': { warm: 240 },
  'healing-bridge': { warm: 200, act: { at: 0.6, inputs: [{ k: 'brush', tool: 'cut', x: 64, y: 104, r: 6 }] } },
  'fire-lattice': { warm: 300 },
  'replicator-soup': { warm: 360 },
  avalanche: { warm: 120 },
  'selection-pressure': { warm: 400, act: { at: 1.0, inputs: [{ k: 'brush', tool: 'heat', x: 64, y: 100, r: 6 }] } },
};
const EXPS = process.env.EXPS ? process.env.EXPS.split(',') : Object.keys(SCENES);

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const srv = createServer((req, res) => {
  let f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!f.startsWith(dir)) return res.writeHead(403).end();
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4195, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const page = await ctx.newPage();
// Main-world rAF is replaced by a queue that __step() drains with synthetic 60 Hz timestamps.
// (Playwright's screenshot runs in its own isolated world, whose native rAF is untouched.)
await page.addInitScript(() => {
  let q = [];
  let t = 1000;
  window.requestAnimationFrame = (cb) => { q.push(cb); return q.length; };
  window.__step = (n) => { for (let i = 0; i < n; i++) { t += 1000 / 60; const run = q; q = []; for (const cb of run) cb(t); } return t; };
});
const step = (n) => page.evaluate((n) => window.__step(n), n);
const grab = (path) => page.screenshot({ path });
await page.goto(`http://127.0.0.1:4195/?renderer=${R}&quality=2`);
await page.waitForFunction(() => !!window.__morph);
await step(30);

const summary = [];
for (const id of EXPS) {
  const sc0 = SCENES[id];
  const frames = join('/tmp', `rec-${TAG}-${id}`);
  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames, { recursive: true });
  await page.evaluate(([id, warm]) => {
    const a = window.__morph; a.loadExperiment(id, 1); a.speedIdx = 2; a.playing = false;
    for (let i = 0; i < warm; i++) a.engine.tick();
    a.playing = true; a.syncControls();
    document.querySelector('#toast')?.classList.remove('show');
  }, [id, sc0.warm]);
  await step(20); // let the renderer settle on the warmed-up state
  const n = Math.round(SECONDS * FPS);
  const t0 = await page.evaluate(() => window.__morph.debug().tick);
  const slow = [];
  for (let f = 0; f < n; f++) {
    if (sc0.act && f === Math.round(sc0.act.at * FPS)) {
      await page.evaluate((inputs) => { for (const i of inputs) window.__morph.engine.queue(i); }, sc0.act.inputs);
    }
    await step(PER);
    const w0 = Date.now();
    await grab(join(frames, `f${String(f).padStart(4, '0')}.png`));
    slow.push(Date.now() - w0);
  }
  const d = await page.evaluate(() => window.__morph.debug());
  const mp4 = join(OUT, `${TAG}-${id}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(frames, 'f%04d.png'), '-vf', 'scale=390:-2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-movflags', '+faststart', mp4]);
  // also keep a contact strip of 6 frames as a still
  const row = { id, renderer: d.render?.renderer ?? "classic (v1 build)", quality: d.render?.quality ?? null, ticks: [t0, d.tick], frames: n, hash: d.hash, mp4: `${TAG}-${id}.mp4`, totals: d.render?.totals ?? null, captureMsMean: Math.round(slow.reduce((a, b) => a + b, 0) / n) };
  summary.push(row);
  console.log(JSON.stringify(row));
  rmSync(frames, { recursive: true, force: true });
}
writeFileSync(join(OUT, `${TAG}-recordings.json`), JSON.stringify({ note: 'Frame-stepped capture: each video frame is exactly 1/' + FPS + ' s of simulation and animation at 60 ticks/s. Rendered by headless Chromium on a software GPU; playback speed is real time, frame cost is not.', seconds: SECONDS, fps: FPS, rows: summary }, null, 2));
await browser.close();
srv.close();
