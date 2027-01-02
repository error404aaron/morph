// Which kinds live over a long run: node kinds <scene> <seed> <ticks> [every] [niche 0|1]. KINDS plants, SEEDS lying, and Shannon evenness.
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { PS, SPECIES } from '../src/sim/plants';
const [id, sd, n, ev = '5000', niche] = process.argv.slice(2);
const w = getExperiment(id).build(Number(sd)), p = w.ext!.plants!;
if (niche === '0') p.rules &= 127; else if (niche === '1') p.rules |= 128;
let ms = 0;
const out: string[] = [];
while (w.tick < Number(n)) {
  const t = performance.now(); step(w); ms += performance.now() - t;
  if (w.tick % Number(ev) === 0) {
    const a = SPECIES.map(() => 0), s = SPECIES.map(() => 0);
    for (let k = 0; k < p.st.length; k++) { if (p.st[k] === PS.GROWING) a[p.kin[k]]++; if (p.st[k] === PS.SEED) s[p.kin[k]]++; }
    const N = a.reduce((x, y) => x + y, 0), H = a.reduce((h, v) => (v ? h - (v / N) * Math.log(v / N) : h), 0);
    out.push(`${w.tick}: [${a}] seeds [${s}] kinds ${a.filter((v) => v).length} H ${H.toFixed(2)}`);
  }
}
console.log(`${id} seed ${sd} niche ${niche ?? 'as built'} ${(ms / w.tick).toFixed(2)} ms/tick\n  ${out.join('\n  ')}`);
