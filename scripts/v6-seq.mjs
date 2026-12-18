// v6 dynamics capture: scripted events on the lab build, frames rendered every tick around the event,
// screenshots at chosen moments, with matter dynamics on (default) or off (DYN=0) for an A/B pair.
// Usage: node scripts/v6-seq.mjs <dist-lab> <outDir> <scene> [port]
//   scenes: crack (crystal cut), cut (bridge cut + regrow), heat (fire lattice), press (finger drag on the bridge)
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const [dirA, outA, scene = 'crack', portA] = process.argv.slice(2);
const dir = resolve(dirA ?? 'dist-lab'), out = resolve(outA ?? 'artifacts/v6/seq');
const DYN = process.env.DYN !== '0';
const Q = Number(process.env.Q ?? 2);
mkdirSync(out, { recursive: true });
const PORT = Number(portA ?? 4330);
const srv = createServer((req, res) => { const f = join(dir, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (!existsSync(f) || statSync(f).isDirectory()) return res.writeHead(404).end(); res.writeHead(200, { 'content-type': extname(f) === '.js' ? 'text/javascript' : 'text/html' }); res.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: [...sc.args, '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: Number(process.env.DPR ?? 2), isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${PORT}/lab.html?clean&paused&manual&q=${Q}&style=materials`);
await page.waitForFunction(() => !!window.__lab);
await page.evaluate((d) => { window.__lab.renderer.dynamics = d; }, DYN);

// helpers run in the page
const ev = (src) => page.evaluate(src);
async function to(tick) { await ev(`(async () => { const L = window.__lab; while (L.engine.world.tick < ${tick} - 2) L.tickOnce(); while (L.engine.world.tick < ${tick}) await L.run(1, 1); })()`); }
async function frames(n) { await ev(`window.__lab.run(${n}, 0)`); }
const shots = {};
async function shot(name) { await page.screenshot({ timeout: 180000, path: join(out, `${scene}-${DYN ? 'dyn' : 'off'}-${name}.png`) }); shots[name] = await ev('JSON.stringify({ hash: window.__lab.hash(), stats: window.__lab.stats() })'); }

if (scene === 'crack') {
  await ev(`window.__lab.engine.reset('crystal-garden', 1)`);
  await to(520);
  const [cx, cy] = await ev(`(() => { const w = window.__lab.engine.world; let best = null, bv = -1;
    for (let y = 12; y < w.h - 12; y += 2) for (let x = 12; x < w.w - 12; x += 2) { let v = 0;
      for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (w.type[(y + j) * w.w + x + i] === 3) v++;
      if (v > bv) { bv = v; best = [x, y]; } } return best; })()`);
  await ev(`window.__lab.camera({ zoom: 4, gx: ${cx}, gy: ${cy} })`);
  await frames(4); await shot('t0');
  await ev(`window.__lab.engine.queue({ k: 'brush', tool: 'cut', x: ${cx}, y: ${cy}, r: 2 })`);
  const t = await ev('window.__lab.engine.world.tick');
  for (const d of [2, 4, 8, 16, 40, 120]) { await to(t + d); await shot(`t${d}`); }
} else if (scene === 'cut') {
  await ev(`window.__lab.demo('cut'); window.__lab.camera({ zoom: 3, gx: 62, gy: 103 })`);
  const t0 = await ev('window.__lab.engine.world.tick');
  for (const d of [58, 63, 66, 70, 90, 160, 300]) { await to(t0 + d); await shot(`t${d}`); }
} else if (scene === 'heat') {
  await ev(`window.__lab.demo('heat'); window.__lab.camera({ zoom: 3, gx: 64, gy: 92 })`);
  const t0 = await ev('window.__lab.engine.world.tick');
  for (const d of [28, 40, 60, 100, 180, 320]) { await to(t0 + d); await shot(`t${d}`); }
} else if (scene.startsWith('look-')) {
  // a scene playing at 1 tick per frame: overview, then a macro close-up of its busiest region
  const exp = scene.slice(5);
  await ev(`window.__lab.load('${exp}', 1, 600)`);
  await ev(`window.__lab.run(12, 1)`); await shot('overview');
  await ev(`window.__lab.camera('macro')`);
  await ev(`window.__lab.run(12, 1)`); await shot('macro');
} else if (scene === 'press') {
  await ev(`window.__lab.engine.reset('healing-bridge', 1)`);
  await to(400);
  await ev(`window.__lab.camera('macro')`);
  const c = await ev(`(() => { const r = window.__lab.renderer; return [r.view ? 0 : 0]; })()`);
  // finger lands on the bridge and drags sideways for 30 frames, then lifts
  const y = await ev(`(() => { const w = window.__lab.engine.world; for (let y = 60; y < w.h; y++) if (w.type[y * w.w + 64] === 4) return y + 1; return 105; })()`);
  await frames(3); await shot('t0');
  for (let f = 0; f < 30; f++) {
    await ev(`window.__lab.renderer.setTouch(${50 + f}, ${y}, true)`);
    await frames(1);
    if (f === 4 || f === 16 || f === 29) await shot(`drag${f}`);
  }
  await ev(`window.__lab.renderer.setTouch(0, 0, false)`);
  for (const f of [3, 10, 40]) { await frames(f === 3 ? 3 : f === 10 ? 7 : 30); await shot(`rel${f}`); }
  void c;
}
writeFileSync(join(out, `seq-${scene}-${DYN ? 'dyn' : 'off'}.json`), JSON.stringify({ shots, errors }, null, 1));
console.log(JSON.stringify({ scene, dyn: DYN, errors, n: Object.keys(shots).length }));
await browser.close(); srv.close();
