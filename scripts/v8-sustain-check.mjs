// v8 cycle 14: Sustained run (short version in EMU): report format, progress saved each scene, interrupted run readable
// after a reload, Stop button, session restored. Usage: node scripts/v8-sustain-check.mjs <dist> [port]
import { chromium } from '@playwright/test';
import sc from '@sparticuz/chromium';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
const DIR = resolve(process.argv[2]); const PORT = Number(process.argv[3] || 4470);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = createServer((q, s) => { let f = join(DIR, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!f.startsWith(DIR) || !existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': T[extname(f)] ?? 'application/octet-stream' }); s.end(readFileSync(f)); });
await new Promise((r) => srv.listen(PORT, '127.0.0.1', r));
const b = await chromium.launch({ executablePath: await sc.executablePath(), args: sc.args });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' })).newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message));
const res = []; const check = (name, ok, info) => { res.push({ name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', name, JSON.stringify(info).slice(0, 1500)); };
const open = async () => { await p.goto(`http://127.0.0.1:${PORT}/?renderer=engine`); await p.waitForFunction(() => window.__morph && window.__morph.debug().tick > 3, null, { timeout: 120000 }); };
await open();
const sess = () => p.evaluate(() => ({ exp: window.__morph.engine.experimentId ?? window.__morph.debug().experiment, playing: window.__morph.playing, mode: window.__morph.quality.mode, bench: !!window.__morph.bench }));
const before = await sess();
const text = await p.evaluate(() => window.__morph.runSustained({ rounds: 2, perSceneMs: 3000 }));
const after = await sess();
const stored = await p.evaluate(() => JSON.parse(localStorage.getItem('morph.v8.sustain') || 'null'));
const rows = text.split('\n').filter((l) => /^(Crystal Garden|Self-Healing Bridge|Fire Lattice|Replicator Soup|Avalanche|Selection Pressure)\s/.test(l));
check('S1 a short sustained run completes and reports every scene for every round, with the level Auto held', /sustained run .*: completed/.test(text) && rows.length === 6 && rows.every((l) => (l.match(/\((\d+), ([0-9.]+|n\/a)\) (Low|Medium|High|Ultra)/g) ?? []).length === 2) && /Average fps by round: 1: [0-9.]+, 2: [0-9.]+/.test(text) && /Last round against the first: [+-][0-9.]+% fps/.test(text) && /Screen kept awake: (on|refused|not supported)/.test(text), { text });
check('S2 progress was saved for all 12 scene-minutes and marked done', !!stored && stored.done === true && stored.cells.length === 12, { n: stored?.cells.length, done: stored?.done });
check('S3 the session is restored afterwards (experiment, play state, quality mode)', before.exp === after.exp && before.playing === after.playing && before.mode === after.mode && !after.bench, { before, after });
// Stop button
const stopText = await p.evaluate(async () => { const pr = window.__morph.runSustained({ rounds: 2, perSceneMs: 3000 }); await new Promise((r) => setTimeout(r, 4500)); document.getElementById('bench-stop').click(); return pr; });
check('S4 Stop ends the run early and says so', /stopped early by the Stop button after \d+ scene-minutes/.test(stopText), { head: stopText.split('\n')[0] });
// interrupted by a reload (stand-in for Safari stopping the page)
await p.evaluate(() => { localStorage.removeItem('morph.v8.sustain'); void window.__morph.runSustained({ rounds: 2, perSceneMs: 3000 }); });
await p.waitForFunction(() => (JSON.parse(localStorage.getItem('morph.v8.sustain') || '{"cells":[]}').cells || []).length >= 2, null, { timeout: 60000 });
await open();
const last = await p.evaluate(() => window.__morph.showLastSustained());
check('S5 after a reload mid-run, Last sustained run shows the run as not finished, with the minutes it saved', /did not finish: the page stopped after \d+ of 12 scene-minutes/.test(last) && /round 1/.test(last), { head: last.split('\n')[0] });
check('S6 no page errors', errs.length === 0, errs);
writeFileSync('artifacts/v8/sustain-check.json', JSON.stringify(res, null, 1));
console.log(`sustain check: ${res.filter((x) => x.ok).length}/${res.length} passed`);
await b.close(); srv.close();
