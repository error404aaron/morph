// MORPH v7 debug build, emulation run (SwiftShader; relative numbers only, never device numbers).
// Checks the overlay and its switches, then runs the same cap test and isolate test the phone runs, and saves the
// EBR measurement (SwiftShader, relative only): two pages of the same build in lockstep, one with B2a switched off. Each frame: one sim tick, draw with split timing, and the presented images compared. Usage: node scripts/v7b2a-measure.mjs <dist-dbg> [frames]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const N = Number(process.argv[3] || 40); const PORT = 4382; const SC = Number(process.env.SC || 0.8); const DPR = Number(process.env.DPR || 1); const PROF = process.env.PROF !== '0';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const srv = createServer((req, res) => {
  let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f.startsWith(DIR) || !existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const pages = [];
for (let k = 0; k < 2; k++) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
  await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5 && window.__morphDbg, null, { timeout: 90000 });
  pages.push(page);
}
const setup = (page, scene, ebr) => page.evaluate(async ({ scene, ebr, SC, PROF }) => {
  const m = window.__morph, r = m.renderer;
  m.dbgIdle = true; await new Promise((res) => setTimeout(res, 300));
  m.quality.setMode(2, performance.now());
  m.loadExperiment(scene, 1); for (let i = 0; i < 300; i++) m.engine.tick();
  r.v7 = true; r.off7.clear(); if (!ebr) r.off7.add('ebr'); r.ebrScale = SC; r.skip.add('particles'); r.profile = PROF; r.snap();
  window.__t = 50000; r.time = 12.5;
}, { scene, ebr, SC, PROF });
const step = (page) => page.evaluate(() => {
  const m = window.__morph, r = m.renderer;
  m.engine.tick(); window.__t += 1000 / 60;
  const t0 = performance.now(); r.draw(m.engine.world, window.__t, 1000 / 60); const ms = performance.now() - t0;
  const img = r.readFrame();
  let s = ''; for (let i = 0; i < img.length; i += 32768) s += String.fromCharCode.apply(null, img.subarray(i, i + 32768));
  return { ms, surf: r.phases.surface ?? 0, post: r.phases.post ?? 0, ebr: r.why7.ebr, b2a: r.why7.b2a, img: btoa(s) };
});
const out = { note: 'SwiftShader dpr 1, fixed High, particles off, one tick per frame, split timing (relative only). Images: EBR on vs EBR off (B1 + B2a on in both), same build, same deterministic state.', scenes: [] };
for (const scene of ['crystal-garden', 'replicator-soup', 'selection-pressure', 'healing-bridge']) {
  await setup(pages[0], scene, true); await setup(pages[1], scene, false);
  const rows = [];
  for (let f = 0; f < N + 3; f++) {
    const a = await step(pages[0]), b = await step(pages[1]);
    if (f < 3) continue;
    const A = Buffer.from(a.img, 'base64'), B = Buffer.from(b.img, 'base64');
    let d = 0, d8 = 0, mx = 0, sum = 0;
    for (let i = 0; i < A.length; i++) { if ((i & 3) === 3) continue; const e = Math.abs(A[i] - B[i]); if (e) { d++; sum += e; if (e > 8) d8++; if (e > mx) mx = e; } }
    const ch = (A.length / 4) * 3;
    rows.push({ msOn: Math.round(a.ms), msOff: Math.round(b.ms), surfOn: Math.round(a.surf), surfOff: Math.round(b.surf), postOn: Math.round(a.post), postOff: Math.round(b.post), ebr: a.ebr, b2a: a.b2a, pctDiff: +(100 * d / ch).toFixed(2), pctOver8: +(100 * d8 / ch).toFixed(3), maxDiff: mx, meanAbs: +(sum / ch).toFixed(3) });
  }
  const med = (k) => { const v = rows.map((r) => r[k]).sort((x, y) => x - y); return v[Math.floor(v.length / 2)]; };
  const mx = (k) => Math.max(...rows.map((r) => r[k]));
  const s = { scene, scale: SC, dpr: DPR, frames: rows.length, ebrFrames: rows.filter((r) => r.ebr).length, msOnMedian: med('msOn'), msOffMedian: med('msOff'), surfOnMedian: med('surfOn'), surfOffMedian: med('surfOff'), postOnMedian: med('postOn'), postOffMedian: med('postOff'), pctDiffMedian: med('pctDiff'), pctOver8Max: mx('pctOver8'), maxDiff: mx('maxDiff'), meanAbsMedian: med('meanAbs'), rows };
  out.scenes.push(s);
  console.log(`${scene.padEnd(19)} EBR frames ${s.ebrFrames}/${s.frames} · frame ms on/off ${s.msOnMedian}/${s.msOffMedian} · surface ${s.surfOnMedian}/${s.surfOffMedian} · post ${s.postOnMedian}/${s.postOffMedian} · image vs exact: ${s.pctDiffMedian}% channels differ (median), >8/255 at most ${s.pctOver8Max}%, max ${s.maxDiff}/255, mean ${s.meanAbsMedian}`);
}
mkdirSync('artifacts/v7-ebr', { recursive: true });
writeFileSync(`artifacts/v7-ebr/measure-${SC}-dpr${DPR}${PROF ? '' : '-noprof'}.json`, JSON.stringify(out));
await browser.close(); srv.close();
