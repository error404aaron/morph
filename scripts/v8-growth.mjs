// v8 cycle 11: draw cost (EMU, relative) as a scene runs on from tick 300 to 1200, all eight on, fixed High, Light.
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve('/tmp/dist-c12'); const PORT = 4466;
const T = { '.html': 'text/html', '.js': 'text/javascript' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
for (const exp of ['replicator-soup', 'selection-pressure', 'healing-bridge']) {
  const r = await p.evaluate((exp) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = 1839; r.forceDensity = 1; r.off7.add('ebr'); r.off7.add('shed8');
    const w = m.engine.world; let now = 500000; const out = [];
    for (let t = 0; t <= 1200; t++) {
      m.engine.tick();
      if (t % 150 === 0 && t >= 300) {
        let c = 0; for (let i = 0; i < w.n; i++) if (w.type[i]) c++;
        const ms = []; for (let k = 0; k < 3; k++) { now += 16.7; const t0 = performance.now(); r.draw(w, now, 16.7); r.readFrame(); ms.push(performance.now() - t0); }
        const st = r.stats();
        out.push({ tick: t, cells: c, draw: Math.round(ms.sort((a, b) => a - b)[1]), inst: st.instances, tris: st.triangles });
      }
    }
    r.forceDensity = undefined; r.off7.delete('ebr'); r.off7.delete('shed8');
    return out;
  }, exp);
  console.log(exp, r.map((x) => `t${x.tick}: cells ${x.cells} draw ${x.draw} inst ${x.inst}`).join(' | '));
}
await b.close(); srv.close();
