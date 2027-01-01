// Random tools over a long run: node long <scene> <seed> <ticks>. Water and nutrients must stay exact the whole way.
import { getExperiment } from '../src/sim/experiments';
import { applyInput } from '../src/sim/inputs';
import { hashWorld } from '../src/sim/hash';
import { nutrientTotal, plantStats, waterTotal } from '../src/sim/plants';
import { nextInt, seedState } from '../src/sim/rng';
import { step } from '../src/sim/step';
const [id, sd, n, mode = 'tools'] = process.argv.slice(2);
const w = getExperiment(id).build(Number(sd)), r = seedState(Number(sd) * 977 + 5), N = Number(n);
let bad = 0;
for (let t = 0; t < N; t++) {
  if (mode === 'tools' && nextInt(r, 40) === 0) {
    const x = nextInt(r, 128), y = nextInt(r, 176), q = nextInt(r, 4), k = nextInt(r, 11);
    if (k < 4) applyInput(w, { k: 'sow', kin: nextInt(r, 6), x, y, t: 0 });
    else if (k < 6) applyInput(w, { k: 'pour', what: (['water', 'oil', 'ice', 'steam'] as const)[nextInt(r, 4)], x, y, r: q, t: 0 });
    else applyInput(w, { k: 'brush', tool: (['draw', 'erase', 'cut', 'heat', 'cool', 'push'] as const)[nextInt(r, 6)], mat: 1 + nextInt(r, 6), gene: 0, x, y, r: q, dx: nextInt(r, 3) - 1, dy: nextInt(r, 3) - 1, t: 0 });
    if (nextInt(r, 200) === 0) { applyInput(w, { k: 'param', key: 'gy', value: nextInt(r, 3) - 1, t: 0 } as never); applyInput(w, { k: 'param', key: 'gx', value: 0, t: 0 } as never); }
  }
  step(w);
  if (t % 100 === 0 && (waterTotal(w) !== w.ext!.fluid!.added || nutrientTotal(w.ext!.plants!) !== w.ext!.plants!.given)) { bad++; console.log('LOST at', t, waterTotal(w) - w.ext!.fluid!.added, nutrientTotal(w.ext!.plants!) - w.ext!.plants!.given); break; }
}
const s = plantStats(w.ext!.plants!);
console.log(`${id} seed ${sd} ${mode} ${w.tick} ticks: ${bad ? 'LOST' : 'exact'}, hash ${hashWorld(w)}, plants ${s.plants} [${s.kinds}], generation ${s.oldest}, leaf ${s.leaf.toFixed(0)}`);
