// First-launch probe (isolated: nothing else running). A phone profile on today's site (T0: v6 at /morph/) opens
// /morph/ right after a promotion (T1) and the next open after it. Records, every 2 s for up to 120 s: the page's
// version, sim tick, controlling worker, worker states, failed requests and page errors.
// Usage: node scripts/v7q-firstlaunch.mjs <rehearsal-repo> <T0> <T1> [runs=3] [outDir=artifacts/v7-qual]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const repo = resolve(process.argv[2]); const [T0, T1] = process.argv.slice(3, 5); const RUNS = Number(process.argv[5] ?? 3);
const OUT = resolve(process.argv[6] ?? 'artifacts/v7-qual');
// variants: PREV=1 installs the previews first (as the rehearsal did), NOBLANK=1 reopens /morph/ straight from the
// running page, THROTTLE=n slows the CPU n times (stands in for a loaded machine), TAG names the output
const PREV = process.env.PREV === '1', NOBLANK = process.env.NOBLANK === '1', THROTTLE = Number(process.env.THROTTLE || 1), TAG = process.env.TAG || ''; mkdirSync(OUT, { recursive: true });
const go = (c) => execFileSync('git', ['-C', repo, 'checkout', '-q', c]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const served = [];
const srv = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = join(repo, p.slice('/morph/'.length));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  const ok = p.startsWith('/morph/') && f.startsWith(repo) && !f.includes('/.git') && existsSync(f);
  served.push({ t: Date.now(), p, status: ok ? 200 : 404 });
  if (!ok) return res.writeHead(404).end('not found');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
  res.end(readFileSync(f));
});
await new Promise((r) => srv.listen(4197, '127.0.0.1', r));
const O = 'http://127.0.0.1:4197';
const runs = [];
for (let run = 0; run < RUNS; run++) {
  go(T0);
  // a fresh browser per run (this headless build ends the browser when its last context closes)
  const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const log = [];
  page.on('pageerror', (e) => log.push({ t: Date.now(), kind: 'pageerror', v: String(e).slice(0, 200) }));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') log.push({ t: Date.now(), kind: 'console', v: m.text().slice(0, 200) }); });
  page.on('requestfailed', (r) => log.push({ t: Date.now(), kind: 'requestfailed', v: r.url() }));
  page.on('response', (r) => { if (r.status() >= 400) log.push({ t: Date.now(), kind: 'http' + r.status(), v: r.url() + (r.fromServiceWorker() ? ' (via worker)' : '') }); });
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) log.push({ t: Date.now(), kind: 'navigated', v: f.url() }); });
  const state = () => page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    const sw = (w) => (w ? new URL(w.scriptURL).pathname + ':' + w.state : null);
    return { ver: document.getElementById('about')?.textContent?.split(' ')[0] ?? '', tick: window.__morph?.engine?.world?.tick ?? null, ctl: navigator.serviceWorker.controller ? 'yes' : 'no', active: sw(reg?.active), waiting: sw(reg?.waiting), installing: sw(reg?.installing), caches: (await caches.keys()).filter((k) => k.startsWith('morph-main-')) };
  }).catch((e) => ({ err: String(e).slice(0, 100) }));
  if (THROTTLE > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE }); }
  if (PREV) for (const p of ['/morph/v7/', '/morph/v7-b2a/', '/morph/v7-ebr/']) { await page.goto(O + p); await page.waitForFunction(() => window.__morph && window.__morph.engine.world.tick > 10 && navigator.serviceWorker.controller, null, { timeout: 300000 }); }
  // T0: a phone that already uses /morph/ (v6), controlled and cached
  await page.goto(O + '/morph/'); await page.waitForFunction(() => window.__morph && window.__morph.engine.world.tick > 10 && navigator.serviceWorker.controller, null, { timeout: 120000 });
  const at0 = await state();
  if (!NOBLANK) await page.goto('about:blank');
  // T1: the promotion lands; the phone opens /morph/ again
  go(T1); served.length = 0;
  const t1 = Date.now(); log.push({ t: t1, kind: 'open', v: 'first open after promotion' });
  await page.goto(O + '/morph/').catch((e) => log.push({ t: Date.now(), kind: 'gotoError', v: String(e).slice(0, 100) }));
  const samples = []; let firstTick = null;
  for (let k = 0; k < 150; k++) {
    const s = await state(); samples.push({ s: ((Date.now() - t1) / 1000).toFixed(1), ...s });
    if (firstTick === null && s.tick > 10) firstTick = (Date.now() - t1) / 1000;
    if (firstTick !== null && k > 5) break;
    await page.waitForTimeout(2000);
  }
  // the next open
  const t2 = Date.now(); log.push({ t: t2, kind: 'open', v: 'second open' });
  await page.goto(O + '/morph/').catch(() => {});
  let second = null; for (let k = 0; k < 60; k++) { const s = await state(); if (s.tick > 10 && s.ver) { second = { s: (Date.now() - t2) / 1000, ...s }; break; } await page.waitForTimeout(2000); }
  const r = { run, at0, firstOpen: { runningAfterS: firstTick, samples: samples.slice(0, 8).concat(samples.length > 8 ? [samples[samples.length - 1]] : []) }, secondOpen: second, requests: served.slice(0, 40).map((x) => ({ s: ((x.t - t1) / 1000).toFixed(1), p: x.p, status: x.status })), events: log.map((x) => ({ s: ((x.t - t1) / 1000).toFixed(1), kind: x.kind, v: x.v })) };
  runs.push(r);
  console.log(`${TAG || 'clean'} run ${run}: first open running after ${firstTick ?? 'NOT within 120'} s, version ${samples[samples.length - 1].ver}, worker ${samples[samples.length - 1].active}, caches ${samples[samples.length - 1].caches}; second open ${second ? second.s.toFixed(1) + ' s ' + second.ver + ' caches ' + second.caches : 'NOT within 120 s'}; 404s ${served.filter((x) => x.status === 404).map((x) => x.p).join(',') || 'none'}; events ${r.events.filter((e) => e.kind !== 'open' && e.kind !== 'navigated').map((e) => e.kind + ' ' + e.v).join(' | ') || 'none'}`);
  await browser.close();
}
go(T0);
writeFileSync(join(OUT, `firstlaunch${TAG}.json`), JSON.stringify({ note: 'Isolated probe (nothing else running). T0 = today, T1 = v7 candidate promoted to root (local rehearsal copy only).', runs }, null, 1));
srv.close();
