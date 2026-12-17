import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { startServer, BASE } from '../e2e/lib.mjs';
const server = startServer(); await server.ready();
const browser = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await page.goto(BASE);
await page.waitForFunction(() => window.__morph && window.__morph.debug().tick > 2, null, { timeout: 90000 });
const r = await page.evaluate(async ([process_exp, TOUCH]) => {
  const a = window.__morph; a.switchRenderer('engine', false); a.setQuality(0); a.loadExperiment(process_exp, 1); if (TOUCH) a.renderer.setTouch(64, 100, true); a.playing = true; a.syncControls();
  const out = [];
  for (let k = 0; k < 12; k++) { await new Promise((r) => requestAnimationFrame(r));
    const d = a.renderer.vs.dyn; let mu = 0, mf = 0; for (let i = 0; i < d.length; i += 2) { mu = Math.max(mu, Math.abs(d[i])); mf = Math.max(mf, d[i + 1]); }
    out.push([a.debug().tick, mu.toFixed(3), mf.toFixed(2), a.renderer.vs.events.count, a.renderer.vs.waveGain]); }
  return out;
}, [process.env.EXP || 'crystal-garden', !!process.env.TOUCH]);
console.log(JSON.stringify(r)); await browser.close(); server.close?.(); process.exit(0);
