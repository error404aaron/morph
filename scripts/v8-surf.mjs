// v8 cycle 9: surface pass cost (full minus surface taken away) on a frozen High frame, all eight on, Light default.
// EMU, relative only. Usage: node scripts/v8-surf.mjs <dist> [out.json] ; env EXPS, ROUNDS, PORT, MESH
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const OUT = process.argv[3];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(Number(process.env.PORT || 4462), '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
p.on('pageerror', (e) => console.log('pageerror', e.message));
await p.goto(`http://127.0.0.1:${process.env.PORT || 4462}/?renderer=engine`);
await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 5, null, { timeout: 120000 });
const rows = [];
for (const exp of (process.env.EXPS || 'healing-bridge,fire-lattice,crystal-garden,replicator-soup,avalanche,selection-pressure').split(',')) {
  const r = await p.evaluate(([exp, ROUNDS, MESH, TICKS]) => {
    const m = window.__morph, r = m.renderer;
    m.loadExperiment(exp, 1); for (let i = 0; i < TICKS; i++) m.engine.tick();
    m.playing = false; m.syncControls(); m.setQuality(2);
    r.v7 = true; r.fx8 = 1839; r.forceDensity = MESH === 'fine' ? undefined : 1;
    r.skip.add('particles'); r.off7.add('ebr'); r.off7.add('shed8'); r.snap(); r.view.camera.reset(true);
    const w = m.engine.world, now = 100000;
    const vsU = r.vs.update, phU = r.dyn6?.update;
    r.draw(w, now, 0);
    r.vs.update = () => false; if (r.dyn6) r.dyn6.update = () => {};
    const kinds = Array.from(r.kindCount); const cov = (() => { const W = m.engine.world; let c = 0; for (let i = 0; i < W.n; i++) if (W.type[i]) c++; return +(c / W.n).toFixed(3); })();
    const meshTris = r.micro.map((x) => x.count / 3);
    const lvlDetail = r.level?.detail ?? null;
    const org = r.organicRows ? r.organicRows() : null;
    const time = (skips) => { const o7 = skips.filter((x) => x.startsWith('o7:')).map((x) => x.slice(3)); skips = skips.filter((x) => !x.startsWith('o7:')); for (const x of o7) r.off7.add(x); for (const s of skips) r.skip.add(s); r.time = 12.5; r.cacheValid = false; const t0 = performance.now(); r.draw(w, now, 0); r.readFrame(); const t = performance.now() - t0; for (const s of skips) r.skip.delete(s); for (const x of o7) r.off7.delete(x); return t; };
    const cfg = { full: [], noSurf: ['surface'] };
    for (const k in cfg) time(cfg[k]);
    const t = { full: [], noSurf: [] };
    const keys = Object.keys(cfg);
    for (let k = 0; k < ROUNDS; k++) { const ord = k % 2 ? keys.slice().reverse() : keys; for (const c of ord) t[c].push(time(cfg[c])); }
    const med = (x) => x.slice().sort((p, q) => p - q)[x.length >> 1];
    r.draw(w, now, 0); const st = r.stats();
    r.forceDensity = undefined; r.skip.delete('particles'); r.off7.delete('ebr'); r.off7.delete('shed8');
    r.vs.update = vsU; if (r.dyn6) r.dyn6.update = phU;
    return { cov, kinds, meshTris, org, tris: st.triangles, draws: st.draws, inst: st.instances, ms: { full: Math.round(med(t.full)), noSurf: Math.round(med(t.noSurf)), surf: Math.round(med(t.full) - med(t.noSurf)) } };
  }, [exp, Number(process.env.ROUNDS || 5), process.env.MESH || 'light', Number(process.env.TICKS || 300)]);
  rows.push({ exp, ...r }); console.log(exp, JSON.stringify(r));
}
if (OUT) writeFileSync(OUT, JSON.stringify({ note: 'SwiftShader, frozen High frame, all eight on, adaptive off, cache rebuilt each draw', rows }, null, 1));
await b.close(); srv.close();
