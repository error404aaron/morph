// Renders each experiment after N ticks in Chromium and writes screenshots (visual evidence).
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, OUT, EXPERIMENT_IDS } from '../e2e/lib.mjs';
const TICKS = Number(process.argv[2] ?? 1800);
const server = startServer();
await server.ready();
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
await p.goto('http://localhost:4173/');
await p.waitForFunction(() => window.__morph);
for (const id of EXPERIMENT_IDS) {
  await p.evaluate(([x, n]) => {
    const m = window.__morph;
    m.loadExperiment(x, 1);
    m.playing = false;
    for (let i = 0; i < n; i++) m.engine.tick();
    m.syncControls();
    document.querySelector('#toast').classList.remove('show');
  }, [id, TICKS]);
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}gallery-${id}.png` });
}
await b.close();
server.stop();
