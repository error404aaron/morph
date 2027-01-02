// Flat picture of a v14 scene without the renderer: node v14-peek <scene> <out prefix> <tick> ... ; then scripts/v14-peek.py
import { writeFileSync } from 'node:fs';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { boundTotal, webNutrients } from '../src/sim/life';
import { cellStats } from '../src/sim/cells';
import { nutrientTotal, plantStats, waterTotal } from '../src/sim/plants';
const [id, out, ...marks] = process.argv.slice(2);
const w = getExperiment(id).build(Number(process.env.SEED ?? 1)), l = w.ext!.life!, f = w.ext!.fluid!, p = w.ext!.plants;
const first = l.frame.reduce((t, v) => t + v, 0);
let ms = 0, ticks = 0;
for (const m of marks.map(Number)) {
  while (w.tick < m) { const t = performance.now(); step(w); ms += performance.now() - t; ticks++; }
  const nodes: number[][] = [];
  if (p) for (let i = 0; i < p.n; i++) if (p.par[i] >= 0) { const q = p.par[i]; nodes.push([p.x[q] / 64, p.y[q] / 64, p.x[i] / 64, p.y[i] / 64, p.kind[i], p.leaf[i] / 16]); }
  let n = 0, broken = 0, hot = 0;
  for (let i = 0; i < w.n; i++) if (l.frame[i]) { n++; if (l.brk[i]) broken++; hot = Math.max(hot, l.pot[i]); }
  writeFileSync(`${out}-${m}.json`, JSON.stringify({ w: w.w, h: w.h, type: [...w.type], gene: [...w.gene], liq: [...f.liq].map((v) => +(v / (1 << 20)).toFixed(2)), frame: [...l.frame], str: [...l.str], brk: [...l.brk], pot: [...l.pot].map((v) => +v.toFixed(1)), web: [...l.toRich].map((v, i) => Math.max(v, l.toNeed[i])), nodes }));
  const ok = waterTotal(w) === f.added && (!p || nutrientTotal(p) + webNutrients(l) === p.given) && boundTotal(l) === l.bound;
  const c = cellStats(w, l);
  console.log(id, m, ok ? 'exact' : 'LOST', `structure ${n}/${first} broken ${broken} load ${hot.toFixed(0)} falling ${l.falling}`, c.n ? `cells ${c.n} [${c.mean.map((v) => v.toFixed(0))}] families ${c.kinds.toFixed(1)}` : '', p ? `plants ${plantStats(p).plants} [${plantStats(p).kinds}]` : '', `${(ms / Math.max(1, ticks)).toFixed(2)} ms`);
}
