// Which kinds of plant are gone for good (no plant, no seed) in a long run. tools/t scripts/v14-kinds.ts <scene> <ticks> <seeds, comma> [every] [rules off]
import { getExperiment } from '../src/sim/experiments'; import { step } from '../src/sim/step'; import { PS, nutrientTotal, waterTotal } from '../src/sim/plants';
const [id, n, seeds, every = '50000', off = '0'] = process.argv.slice(2), N = ['grass', 'fern', 'flower', 'tree', 'vine', 'lily'];
for (const s of seeds.split(',')) {
  const w = getExperiment(id).build(+s), p = w.ext!.plants!; p.rules &= ~+off; const first = new Set<number>(); for (let k = 0; k < p.st.length; k++) if (p.st[k]) first.add(p.kin[k]); const share = [0, 0, 0, 0, 0, 0, 0]; let m = 0;
  while (w.tick < +n) { step(w); if (w.tick % 500 === 0) { const a = new Set<number>(); for (let k = 0; k < p.st.length; k++) if (p.st[k] === PS.GROWING) a.add(p.kin[k]); share[a.size]++; m++; }
    if (w.tick % +every === 0) { const g = [0, 0, 0, 0, 0, 0], d = [0, 0, 0, 0, 0, 0]; for (let k = 0; k < p.st.length; k++) { if (p.st[k] === PS.GROWING) g[p.kin[k]]++; if (p.st[k] === PS.SEED) d[p.kin[k]]++; } console.log(`${id} seed ${s} at ${w.tick}: growing ${g.join()} seeds ${d.join()} | gone for good: ${[...first].filter((k) => g[k] + d[k] === 0).map((k) => N[k]).join(', ') || 'none'} | time with 0..6 kinds growing ${share.map((v) => Math.round((100 * v) / m)).join('/')}% | exact ${waterTotal(w) === w.ext!.fluid!.added} ${nutrientTotal(p) === p.given}`); } }
}
