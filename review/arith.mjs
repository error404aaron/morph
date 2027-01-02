// The whole-number shift in `dry` on a hot surface, and what "off" leaves running.
import * as S from '/home/claude/rv/v13.mjs'; const { EV, SKY, SNOW } = S.env, FULL = S.fluid.FULL;
const set = (w, key, value) => S.applyInput(w, { k: 'env', key, value, t: w.tick });
{ // a hot spot on lying snow in dry air: the air should only gain
  let worst = 0, n = 0; for (let seed = 1; seed < 7; seed++) { const w = S.getExperiment('snowfield').build(seed), e = w.ext.env; set(w, 'mode', SKY.DRY); while (w.tick < 40) S.step(w);
    while (w.tick % 4) S.step(w); const c = S.cloneWorld(w); for (let x = 2; x < 126; x++) { let y = 1; while (e.snow[y * 128 + x] === 0) y++; w.temp[y * 128 + x] = 0.95; } const a = e.hum; S.step(w); S.step(c); const d = (e.hum - a) / FULL, r = (c.ext.env.hum - a) / FULL; worst = Math.min(worst, d); n++; if (seed === 1) console.log(`hot snow surface: damp in the air changes by ${d.toFixed(3)} cells in one step; the same surface left cold: ${r.toFixed(3)}`); } }
{ // wind switched off after a storm: how much faster ponds and plants dry than in a calm
  const run = (off) => { const w = S.getExperiment('valley').build(1); set(w, 'wind', 220); set(w, 'mode', SKY.DRY); while (w.tick < 900) S.step(w); if (off) set(w, 'rule', -EV.wind); else set(w, 'wind', 0); while (w.tick < 1100) S.step(w); const e = w.ext.env, h = e.hum + e.sky; let u = 0, a = w.ext.fluid.liq.reduce((t, v) => t + v, 0); while (w.tick < 2000) S.step(w); return [e.wind, ((e.hum + e.sky - h) / FULL).toFixed(1)]; };
  console.log('after a storm: Wind part off -> wind value and water dried into the air over 900 ticks', run(true), '; Wind set to Calm ->', run(false)); }
