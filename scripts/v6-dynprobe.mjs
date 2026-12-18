import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve('/home/user/morph/dist');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer((req, res) => { let f = join(DIR, decodeURIComponent(new URL(req.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) return res.writeHead(404).end(); res.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f)); });
await new Promise((r) => srv.listen(4320, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' })).newPage();
await p.goto('http://127.0.0.1:4320/');
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 90000 });
for (const exp of ['fire-lattice', 'healing-bridge', 'replicator-soup', 'selection-pressure']) {
  const r = await p.evaluate((exp) => {
    const m = window.__morph; m.loadExperiment(exp, 1); m.playing = false;
    for (let i = 0; i < 300; i++) m.engine.tick();
    const R = m.renderer; const d = R.dyn6; const vs = R.vs; const w = m.engine.world;
    const keys = Object.keys(R).filter((k) => /dyn|vs|phys/i.test(k));
    if (!d) return { keys };
    let up = 0, upl = 0; const N = 60;
    for (let i = 0; i < N; i++) {
      if (i % 2 === 0) { m.engine.tick(); vs.update(w, 16); }
      const a = performance.now(); d.update(w, vs, 16, false, vs.touch); const b2 = performance.now();
      const gl = R.gl; gl.bindTexture(gl.TEXTURE_2D, R.texPhys); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, R.gw, R.gh, gl.RGBA, gl.UNSIGNED_BYTE, d.phys); gl.bindTexture(gl.TEXTURE_2D, R.texFlow); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, R.gw, R.gh, gl.RGBA, gl.UNSIGNED_BYTE, d.flow);
      const c = performance.now(); if (i >= 10) { up += b2 - a; upl += c - b2; }
    }
    return { exp, updateMs: +(up / (N - 10)).toFixed(2), uploadMs: +(upl / (N - 10)).toFixed(2) };
  }, exp);
  console.log(JSON.stringify(r));
}
await b.close(); srv.close();
