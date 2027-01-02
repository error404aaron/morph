import * as S from '/home/claude/rv/v13.mjs';
const { EV, SKY, SNOW } = S.env, FULL = S.fluid.FULL, EMPTY = S.M.EMPTY;
const mk = (id, seed, ...set) => { const w = S.getExperiment(id).build(seed); for (const [key, value] of set) S.applyInput(w, { k: 'env', key, value, t: 0 }); return w; };
const run = (w, n) => { for (let i = 0; i < n; i++) S.step(w); };
const lying = (w) => w.ext.env.snow.reduce((t, v) => t + v, 0) / SNOW;
const want = new Set((process.argv[2] ?? 'snow,heat,season,flood').split(','));
if (want.has('snow')) {
  const a = mk('longday', 1, ['warm', -130], ['rule', -EV.snow], ['mode', SKY.SNOW]); run(a, 1500);
  console.log('Snow part OFF, Sky set to Snow, cold: cells of snow lying', lying(a).toFixed(1), 'flakes in the air', a.ext.env.n);
  const b = mk('longday', 1, ['warm', -130], ['rule', -EV.rain], ['mode', SKY.SNOW]); run(b, 1500);
  console.log('Rain part OFF, Snow part on, Sky set to Snow, cold: lying', lying(b).toFixed(1), 'flakes', b.ext.env.n);
  const c = mk('snowfield', 1, ['rule', -EV.snow]); const c0 = lying(c); run(c, 400); console.log('Snowfield, Snow OFF: lying', c0.toFixed(1), '->', lying(c).toFixed(1));
}
if (want.has('heat')) {
  // a hot brush on lying snow: how much does `dry` take, step by step
  let worst = 0, neg = 0, minHum = 1e18;
  for (let seed = 1; seed < 9; seed++) {
    const w = mk('snowfield', seed), e = w.ext.env; run(w, 40);
    for (let t = 0; t < 400; t++) {
      for (let x = 8; x < 128; x += 16) { let y = 1; while (w.type[y * 128 + x] === EMPTY && e.snow[y * 128 + x] === 0 && y < 174) y++; S.applyInput(w, { k: 'brush', tool: 'heat', x, y, r: 8, t: w.tick }); }
      S.step(w); minHum = Math.min(minHum, e.hum);
    }
    if (e.hum < 0) neg++;
  }
  console.log('hot brush on snow: lowest damp in the air', (minHum / FULL).toFixed(2), 'cells; runs ending below zero', neg);
  // arithmetic of the overflow
  for (const t of [0.75, 0.8, 0.85, 0.9, 0.95]) { const s = [1, 2, 4, 8, 15, 28, 50, 85, 140, 220, 330, 480, 680, 940, 1280, 1700, 2200, 2800, 3500, 4300, 5200][t * 20 | 0] * FULL; console.log(`surface at ${t}: lack ${s} >> 11 = ${s >> 11}`); }
}
if (want.has('season')) {
  const w = mk('seasons', 1, ['rule', -EV.heat], ['season', 3]); run(w, 400); console.log('Seasons on, Air temperature off, winter: world ambient', w.params.ambient.toFixed(3), 'season warmth used for dormancy', S.env.seasonWarmth(w.ext.env));
  const v = mk('seasons', 1, ['rule', -EV.heat], ['warm', 100]); run(v, 40); console.log('Air temperature off, Climate +19: ambient', v.params.ambient.toFixed(3));
}
if (want.has('flood')) {
  const w = mk('valley', 1, ['mode', SKY.RAIN]); let t0 = performance.now(), last = 0;
  for (const m of [2000, 8000, 16000, 24000]) { run(w, m - last); const p = w.ext.plants; let pond = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === EMPTY) pond += w.ext.fluid.liq[i]; console.log(`Valley, Rain left on, tick ${m}: added ${(w.ext.fluid.added / FULL).toFixed(0)} cells, open water ${(pond / FULL).toFixed(0)}, plants ${S.plants.plantStats(p).plants}, ${((performance.now() - t0) / (m - last)).toFixed(2)} ms/tick`); t0 = performance.now(); last = m; }
}
