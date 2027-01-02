// Quick flat picture of a scene with plants or weather without the renderer, for tuning growth: node peek <scene> <out prefix> <tick> ...
import { writeFileSync } from 'node:fs';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { airWarmth, cloudOf, drynessOf, SEASONS, seasonOf, SNOW, sunOf } from '../src/sim/env';
import { nutrientTotal, plantStats, waterTotal, leafDir, COS, SIN } from '../src/sim/plants';
const [id, out, ...marks] = process.argv.slice(2);
const w = getExperiment(id).build(Number(process.env.SEED ?? 1));
const p = w.ext!.plants!, f = w.ext!.fluid!;
let ms = 0, ticks = 0, peak = 0;
for (const m of marks.map(Number)) {
  while (w.tick < m) { const t = performance.now(); step(w); ms += performance.now() - t; ticks++; peak = Math.max(peak, p.n); }
  const s = plantStats(p);
  const ok = waterTotal(w) === f.added && nutrientTotal(p) === p.given;
  const nodes = [];
  for (let i = 0; i < p.n; i++) nodes.push([p.x[i] / 64, p.y[i] / 64, p.par[i], p.kind[i], p.gir[i] / 64, p.leaf[i] / 16, leafDir(p, i), p.ill[i], p.kin[p.who[i]], p.len[i], p.form[i]]);
  const e = w.ext!.env; const seeds = []; for (let k = 0; k < p.st.length; k++) if (p.st[k] === 1) seeds.push([p.sx[k] / 64, p.sy[k] / 64, p.kin[k]]);
  writeFileSync(`${out}-${m}.json`, JSON.stringify({ w: w.w, h: w.h, type: [...w.type], liq: [...f.liq].map((v) => +(v / (1 << 20)).toFixed(2)), ice: [...f.ice].map((v) => +(v / (1 << 20)).toFixed(2)), nodes, seeds, snow: e ? [...e.snow].map((v) => +(v / SNOW).toFixed(2)) : null, drops: e ? Array.from({ length: e.n }, (_, k) => [e.dx[k] / 64, e.dy[k] / 64, e.dk[k]]) : [], sun: e ? sunOf(e) : 200 }));
  console.log(id, m, `plants ${s.plants} [${s.kinds}] seeds ${s.seeds} nodes ${s.nodes} leaf ${s.leaf.toFixed(0)} gen ${s.oldest} air ${(p.air / (1 << 20)).toFixed(1)} ${ok ? 'exact' : 'LOST ' + (waterTotal(w) - f.added) + ' ' + (nutrientTotal(p) - p.given)} ${(ms / ticks).toFixed(3)} ms/tick`);
  if (e) console.log(`   day ${(e.clock / 3600).toFixed(2)} ${SEASONS[seasonOf(e)]} air ${((airWarmth(e) - 100) * 0.192).toFixed(0)}C sun ${sunOf(e)} cloud ${cloudOf(e)} wind ${e.wind} damp ${(e.hum / (1 << 20)).toFixed(1)} dry ${drynessOf(e)} sky ${(e.sky / (1 << 20)).toFixed(1)} falling ${e.n} snow ${([...e.snow].reduce((a, b) => a + b, 0) / SNOW).toFixed(0)} cells`);
}
void COS; void SIN;
