// v14: each part against its prediction. node v14-measure <what> [seed]; what: arch, web, bank, dish, give, cost. EMU.
import { getExperiment, rect, world } from '../src/sim/experiments';
import { createFluid, DAMP_GROUND, FR_ALL, LIQUID, PORE } from '../src/sim/fluid';
import { boundTotal, createLife, LV, makeFrame, webNutrients } from '../src/sim/life';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { createPlants, feedSoil, G, nutrientTotal, PR_ALL, PS, sow, U } from '../src/sim/plants';
import { stepWeb } from '../src/sim/web';
import { cellStats, dnaOf, setDna, stepCells } from '../src/sim/cells';
import { chance, nextInt } from '../src/sim/rng';
import { green, KIND, soil } from '../src/sim/scenes12';
import { LIFE_SCENES } from '../src/sim/scenes14';
const [what, sd = '1'] = process.argv.slice(2), seed = +sd;

if (what === 'arch') for (const t of [1, 1.5, 2, 3]) for (const shape of ['beam', 'arch']) {
  let last = 0, cells = 0;
  for (let L = 20; L <= 104; L += 4) {
    const w = world(1, { gx: 0, gy: 1 }), l = createLife(w.n, 1, LV.stress), c = 64, R = L / 2;
    w.ext = { fluid: createFluid(w.n, w.h, 1, FR_ALL), life: l };
    const a = Math.floor(c - R), b = Math.ceil(c + R), put = (x: number, y: number) => { const i = y * 128 + x; if (w.type[i] === M.EMPTY) { w.type[i] = M.WALL; makeFrame(l, i); } };
    rect(w, 1, 130, a - 1, 174, M.WALL); rect(w, b + 1, 130, 126, 174, M.WALL);
    const T = Math.ceil(t);
    if (shape === 'beam') for (let x = a; x <= b; x++) for (let y = 130; y < 130 + T; y++) { if (t === 1.5 && y === 131 && x & 1) continue; put(x, y); }
    else for (let y = 130 - R - T - 1 | 0; y <= 130; y++) for (let x = a - T; x <= b + T; x++) { const d = Math.hypot(x - c, y - 130); if (d >= R && d < R + t) put(x, y); }
    const n0 = l.bound; let down = false;
    for (let k = 0; k < 2500 && !down; k++) { step(w); down = l.falling > 0 && k > 8; }
    if (down) break;
    last = L; cells = n0 / 256;
  }
  console.log(`${shape} ${t} thick: widest that stands ${last}${last >= 104 ? '+' : ''}, ${cells} cells`);
}

if (what === 'web') {
  const w = world(seed, { gx: 0, gy: 1 }), f = createFluid(w.n, w.h, seed, FR_ALL), p = createPlants(w.n, seed, PR_ALL), l = createLife(w.n, seed, LV.web);
  w.ext = { fluid: f, plants: p, life: l };
  rect(w, 1, 60, 126, 174, M.FEED);
  for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { f.liq[i] = DAMP_GROUND; f.kind[i] = LIQUID.WATER; f.added += DAMP_GROUND; }
  feedSoil(w, p, 1, 60, 126, 174, 300);
  for (const [x, y] of [[20, 140], [64, 90], [105, 150]]) feedSoil(w, p, x - 4, y - 4, x + 4, y + 4, 200000);
  const hungry = [[20, 80], [100, 80], [64, 160]];
  let eaten = 0, since = 0;
  const go = (n: number, seen?: Uint32Array) => { since = 0; for (let t = 0; t < n; t++) {
    for (const [x, y] of hungry) for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const i = (y + b) * 128 + x + a; p.roots[i] = 1; if (w.tick % 4 === 0) { const d = Math.min(p.soil[i], 3); p.soil[i] -= d; p.given -= d; eaten += d; since += d; } }
    stepWeb(w, l, p); w.tick++;
    if (seen) for (let c = 0; c < l.carriers; c++) if (l.cn[c] > 0) seen[(l.cy[c] >> 6) * 128 + (l.cx[c] >> 6)]++;
  } return since; };
  const first = new Uint32Array(w.n), late = new Uint32Array(w.n);
  go(400); let first0 = 0; for (let t = 0; t < 1; t++) { go(1000, first); first0 = first.reduce((t, v) => t + (v ? 1 : 0), 0); }
  go(3600); const before = go(1000, late);
  const s = [...late].sort((a, b) => b - a), all = s.reduce((a, b) => a + b, 0); let n = 0, q = 0; while (q < all * .8) q += s[n++];
  console.log(`seed ${seed}: first web ${first0} cells; after 6,000 ticks 80% of the loads go through ${n} cells = ${(100 * n / first0).toFixed(0)}%`);
  // cut: a trench across the busiest column between x 30 and 100
  let bx = 0, bv = -1; for (let x = 30; x < 95; x++) { let v = 0; for (let y = 60; y < 174; y++) v += late[y * 128 + x]; if (v > bv) { bv = v; bx = x; } }
  let y0 = 0, bw = -1; for (let y = 60; y < 150; y++) { let v = 0; for (let b = 0; b < 24; b++) v += late[(y + b) * 128 + bx]; if (v > bw) { bw = v; y0 = y; } }
  for (let y = y0; y < y0 + 24; y++) for (let x = bx - 1; x <= bx + 1; x++) { const i = y * 128 + x; w.type[i] = M.WALL; p.given -= p.soil[i]; p.soil[i] = 0; l.toRich[i] = l.toNeed[i] = 0; }
  const o: number[] = []; for (let k = 0; k < 4; k++) o.push(go(1000));
  console.log(`  cut at x ${bx}, rows ${y0} to ${y0 + 23} (${(100 * bw / bv).toFixed(0)}% of that column's loads): brought ${before} in 1,000 ticks before, then ${o.join(', ')}; counted ${nutrientTotal(p) + webNutrients(l) === p.given}`);
}

if (what === 'bank') for (const select of [LV.select, 0]) {
  const w = world(seed, { gx: 0, gy: 1, ambient: 0.2, mutation: 250 }), f = createFluid(w.n, w.h, seed, FR_ALL); w.ext = { fluid: f };
  const p = green(w, seed), l = createLife(w.n, seed, LV.vary | select); w.ext.life = l;
  soil(w, f, p, (x) => 96 + 34 * Math.max(0, Math.min(1, (x - 40) / 48)), 174, 138, 1500);
  for (let x = 6; x < 124; x += 5) sow(w, p, process.argv[4] === 'grass' ? KIND.GRASS : KIND.FLOWER, x, 90 + 34 * Math.max(0, Math.min(1, (x - 40) / 48)) | 0);
  const tell = () => { const s = [0, 0], c = [0, 0], d = [0, 0]; let g = 0; for (let k = 0; k < p.st.length; k++) if (p.st[k] === PS.GROWING) { const x = (p.x[p.col[k]] / U) | 0, q = x < 48 ? 0 : x > 80 ? 1 : -1; g = Math.max(g, p.gen[k]); if (q >= 0) { s[q] += p.gene[k * 16 + G.THIRST]; c[q]++; let v = 0; const at = ((p.y[p.col[k]] / U) | 0) * 128 + x; for (let b = 2; b < 10; b += 2) v += Math.min(256, f.liq[at + b * 128] * 256 / PORE) / 4; d[q] += v; } } return `dry ${(s[0] / c[0]).toFixed(0)} (${c[0]}) wet ${(s[1] / c[1]).toFixed(0)} (${c[1]}), damp at the roots ${(d[0] / c[0]).toFixed(0)} and ${(d[1] / c[1]).toFixed(0)}, generation ${g}`; };
  for (let t = 0; t <= 30000; t++) { if (t % 10000 === 0) console.log(`seed ${seed} selection ${select ? 'on ' : 'off'} ${t}: likes damp, ${tell()}`); step(w); }
}

// plants again, warm on one side and cool on the other, for as long as it takes: node v14-measure warm <seed> <kind> <ticks> <0|1 selection>
if (what === 'warm') {
  const select = process.argv[6] === '0' ? 0 : LV.select, w = world(seed, { gx: 0, gy: 1, ambient: 0.2, mutation: 250 }), f = createFluid(w.n, w.h, seed, FR_ALL); w.ext = { fluid: f };
  const p = green(w, seed), l = createLife(w.n, seed, LV.vary | select); w.ext.life = l; l.tilt = 200;
  for (let i = 0; i < w.n; i++) w.temp[i] = 0.2 + 0.2 * ((i % 128) / 127 - 0.5);
  soil(w, f, p, () => 110, 174, 138, 1500);
  for (let x = 6; x < 124; x += 5) sow(w, p, +process.argv[4], x, 104);
  const end = +process.argv[5];
  for (let t = 0; t <= end; t++) { step(w); if (t % (end / 5) === 0 && t) { const s = [0, 0], c = [0, 0], h = [0, 0]; let g = 0; for (let k = 0; k < p.st.length; k++) if (p.st[k] === PS.GROWING) { const x = (p.x[p.col[k]] / U) | 0, q = x < 64 ? 0 : 1; g = Math.max(g, p.gen[k]); s[q] += p.gene[k * 16 + G.WARM]; c[q]++; h[q] += w.temp[108 * 128 + x]; }
    console.log(`seed ${seed} kind ${process.argv[4]} selection ${select ? 'on' : 'off'} ${t}: likes warmth, cool side ${(s[0] / c[0]).toFixed(0)} (${c[0]}) warm side ${(s[1] / c[1]).toFixed(0)} (${c[1]}), air ${(h[0] / c[0]).toFixed(3)} and ${(h[1] / c[1]).toFixed(3)}, generation ${g}`); } }
}

const dish = (rules: number, left: number, right: number, mut: number, give = false) => {
  const w = world(seed, { gx: 0, gy: 0, mutation: mut }), l = createLife(w.n, seed, rules); w.ext = { fluid: createFluid(w.n, w.h, seed, FR_ALL), life: l };
  for (let y = 1; y < 175; y++) for (let x = 1; x < 127; x++) { const i = y * 128 + x; w.temp[i] = left + ((right - left) * x) / 127; if (chance(w.rng, 42000)) w.type[i] = M.FEED; }
  for (let k = 0; k < 60; k++) { const i = (4 + nextInt(w.rng, 168)) * 128 + 4 + nextInt(w.rng, 120); w.type[i] = M.REPLICATOR; w.energy[i] = 60; setDna(w, l, i, dnaOf(give ? 124 : 90 + nextInt(w.rng, 80), 110 + nextInt(w.rng, 30), give ? (k & 1 ? 200 : 4) : 40, 120)); }
  return { w, l };
};
if (what === 'dish') for (const [name, rules, a, b, mut] of [['cool and warm', LV.breed | LV.select, .2, .45, 200], ['same warmth', LV.breed | LV.select, .32, .32, 200], ['no copying errors', LV.breed | LV.select, .2, .45, 0], ['one founder, no errors', LV.breed | LV.select, .2, .45, -1], ['no selection', LV.breed, .2, .45, 200]] as const) {
  const { w, l } = dish(rules, a, b, Math.max(0, mut)); if (mut < 0) for (let i = 0; i < w.n; i++) if (w.type[i] === M.REPLICATOR) setDna(w, l, i, dnaOf(128, 124, 40, 120));
  for (let t = 0; t < 20000; t++) { stepCells(w, l); w.tick++; }
  const u = cellStats(w, l, 1, 63), v = cellStats(w, l, 64, 127), all = cellStats(w, l);
  console.log(`seed ${seed} ${name}: halves like ${u.mean[0].toFixed(0)} and ${v.mean[0].toFixed(0)}, ${(Math.abs(u.mean[0] - v.mean[0]) / 2.55).toFixed(0)}% of the range; ${all.n} living, families ${all.kinds.toFixed(1)}`);
}
if (what === 'give') for (const stir of [0, 1]) {
  const { w, l } = dish(LV.breed | LV.select | LV.share, .3, .3, 0, true); let s = '';
  for (let t = 0; t <= 8000; t++) { if (t % 2000 === 0) s += ' ' + cellStats(w, l).mean[2].toFixed(0); stepCells(w, l); w.tick++;
    if (stir) for (let q = 0; q < 400; q++) { const a = (1 + nextInt(w.rng, 174)) * 128 + 1 + nextInt(w.rng, 126), b = (1 + nextInt(w.rng, 174)) * 128 + 1 + nextInt(w.rng, 126); for (const arr of [w.type, w.energy, w.gene, w.age, l.dna] as Uint8Array[]) { const v = arr[a]; arr[a] = arr[b]; arr[b] = v; } } }
  console.log(`seed ${seed} ${stir ? 'stirred' : 'at rest'}: mean giving of 255, every 2,000 ticks${s}`);
}
// by sampling: switching a part off changes what the world does next, so a difference would blame the part for that
if (what === 'cost') {
  const { Session } = await import('node:inspector/promises');
  const s = new Session(); s.connect(); await s.post('Profiler.enable'); await s.post('Profiler.setSamplingInterval', { interval: 150 });
  for (const e of LIFE_SCENES) {
    const w = getExperiment(e.id).build(1); while (w.tick < 1500) step(w);
    await s.post('Profiler.start'); const t = performance.now(); for (let i = 0; i < 900; i++) step(w); const ms = (performance.now() - t) / 900; const { profile } = await s.post('Profiler.stop');
    const by = new Map(profile.nodes.map((q) => [q.id, q])), c: Record<string, number> = {}; for (const q of profile.samples!) { const k = by.get(q)!.callFrame.url.split('/').pop()!.replace('.ts', ''); c[k] = (c[k] ?? 0) + 1; }
    const at = (k: string) => ((c[k] ?? 0) / profile.samples!.length) * ms, parts = ['life', 'frame', 'web', 'cells', 'custom'];
    console.log(`${e.id}: ${ms.toFixed(2)} ms a tick, v14's parts ${parts.reduce((t, k) => t + at(k), 0).toFixed(3)} (${parts.filter((k) => at(k) > 0.002).map((k) => `${k} ${at(k).toFixed(3)}`).join(', ')}); counted ${boundTotal(w.ext!.life!) === w.ext!.life!.bound}`);
  }
}
