// Extended workload: a renderer (R=engine for v4, R=living for v3 by default, R=enhanced for v2) on real frames for a long run, cycling experiments with drawing,
// at 4x speed. Checks: no page errors, renderer stays WebGL 2, JS heap does not grow without bound,
// particle count respects its cap, and every segment's live hash matches a headless replay.
// Usage: [R=engine|living|enhanced] node scripts/soak.mjs [minutes=10] [dist=dist] [outDir=artifacts/v3]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const MIN = Number(process.argv[2] ?? 10);
const DIST = resolve(process.argv[3] ?? 'dist');
const R = process.env.R ?? 'living';
const OUTDIR = process.argv[4] ?? (R === 'engine' ? 'artifacts/v4' : R === 'living' ? 'artifacts/v3' : 'artifacts/v2');
const KIND = R === 'engine' ? 'engine' : R === 'living' ? 'living' : 'gl';
const PCAP = R === 'engine' ? 4000 : R === 'living' ? 3000 : 900;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIST) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4193, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: [...sc.args, '--enable-precise-memory-info', '--js-flags=--expose-gc'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(String(e)));
p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.goto(`http://127.0.0.1:4193/?renderer=${R}`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5);
const EXPS = ['crystal-garden', 'healing-bridge', 'fire-lattice', 'replicator-soup', 'avalanche', 'selection-pressure'];
const samples = [];
const segments = [];
const t0 = Date.now();
let i = 0;
while (Date.now() - t0 < MIN * 60000) {
  const id = EXPS[i % EXPS.length];
  await p.evaluate(([x, seed]) => { const a = window.__morph; a.loadExperiment(x, seed); a.speedIdx = 4; a.playing = true; a.syncControls(); }, [id, 1 + i]);
  // scripted drawing through the app's own brush path (logged inputs, like a finger would)
  for (let k = 0; k < 6; k++) {
    await p.waitForTimeout(2500);
    await p.evaluate((k) => { const a = window.__morph; a.tool = ['draw', 'heat', 'draw', 'erase', 'push', 'cool'][k]; a.mat = [3, 4, 5, 6][k % 4];
      for (let x = 20; x < 100; x += 2) a.brushAt(x, 40 + k * 18, 1, 0); }, k);
  }
  await p.waitForTimeout(2000);
  const r = await p.evaluate(() => {
    const a = window.__morph; a.playing = false; a.engine.flush();
    const w = window.__morphReplayLog(a.engine.base, a.engine.log, a.engine.world.tick);
    window.gc?.(); window.gc?.(); // measure live memory, not garbage awaiting collection
    const d = a.debug();
    const res = { tick: d.tick, live: a.engine.hash(), replay: window.__morphHash(w), renderer: d.render.renderer, engine: d.render.engine, quality: d.render.quality, mode: d.render.mode ?? d.render.qualityMode, scale: d.render.qualityScale, hold: d.render.thermalHold, particles: d.render.particles ?? ((d.render.shards ?? 0) + (d.render.sparks ?? 0)),
      heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(1) : null };
    a.playing = true; a.speedIdx = 2;
    return res;
  });
  segments.push({ id, seed: 1 + i, ...r, ok: r.live === r.replay });
  samples.push({ tMin: +((Date.now() - t0) / 60000).toFixed(2), heapMB: r.heapMB });
  console.log(`seg ${i} ${id} tick ${r.tick} ${r.live === r.replay ? 'hash ok' : 'HASH MISMATCH'} heap ${r.heapMB} MB ${r.renderer}/${r.engine ?? ''}/${r.quality}${r.scale ? ' x' + r.scale : ''}${r.hold ? ' hold' : ''} particles ${r.particles}`);
  i++;
}
const heaps = samples.map((s) => s.heapMB).filter((x) => x != null);
const firstHalf = heaps.slice(0, Math.ceil(heaps.length / 2));
const secondHalf = heaps.slice(Math.ceil(heaps.length / 2));
const avg = (a) => a.reduce((s, x) => s + x, 0) / Math.max(1, a.length);
const result = {
  minutes: MIN, segments: segments.length, ticksTotal: segments.reduce((s, x) => s + x.tick, 0),
  allHashesMatch: segments.every((s) => s.ok), rendererAlwaysGL: segments.every((s) => s.renderer === KIND), renderer: KIND,
  maxParticles: Math.max(...segments.map((s) => s.particles ?? 0)),
  heapMB: { min: Math.min(...heaps), max: Math.max(...heaps), firstHalfAvg: +avg(firstHalf).toFixed(1), secondHalfAvg: +avg(secondHalf).toFixed(1) },
  errors, segmentsDetail: segments, samples,
};
if (process.env.ENGINE) result.enginePathAlways = segments.every((s) => s.engine === process.env.ENGINE);
result.qualitySeen = [...new Set(segments.map((s) => `${s.quality}${s.scale ? ' x' + s.scale : ''}${s.hold ? ' hold' : ''}`))];
result.pass = (result.enginePathAlways ?? true) && result.allHashesMatch && result.rendererAlwaysGL && errors.length === 0 && result.maxParticles <= PCAP && result.heapMB.secondHalfAvg < result.heapMB.firstHalfAvg * 1.5 + 5;
mkdirSync(OUTDIR, { recursive: true });
writeFileSync(`${OUTDIR}/soak.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ ...result, segmentsDetail: undefined, samples: undefined }, null, 1));
await b.close();
srv.close();
process.exit(result.pass ? 0 : 1);
