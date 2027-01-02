// What becomes of each kind: sprouts, how long they live, how many set seed. node fate <scene> <seed> <ticks>
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { PS, SPECIES } from '../src/sim/plants';
const [id, sd, n] = process.argv.slice(2);
const w = getExperiment(id).build(Number(sd)), p = w.ext!.plants!;
const was = new Uint8Array(160), age = new Int32Array(160), kids = new Uint8Array(160), kin = new Uint8Array(160), many = new Uint16Array(160);
const S = SPECIES.map((s) => ({ name: s.name, seeds: 0, rot: 0, born: 0, young: 0, old: 0, ages: [] as number[], kids: 0, big: [] as number[] }));
while (w.tick < Number(n)) {
  step(w);
  if (w.tick % 4 !== 1) continue;
  for (let k = 0; k < 160; k++) {
    const st = p.st[k];
    if (st !== was[k] || (st === PS.SEED && p.wait[k] < 2 && was[k] === PS.SEED && age[k] > 5)) {
      if (was[k] === PS.NONE && st === PS.SEED) S[p.kin[k]].seeds++;
      if (was[k] === PS.SEED && st === PS.NONE) S[kin[k]].rot++;
      if (was[k] === PS.SEED && st === PS.GROWING) { S[p.kin[k]].born++; many[k] = 0; }
      if (was[k] === PS.GROWING && st !== PS.GROWING) { const s = S[kin[k]]; s.ages.push(age[k]); s.big.push(many[k]); if (age[k] < 300) s.young++; else s.old++; s.kids += kids[k]; if (st === PS.SEED) S[p.kin[k]].seeds++; }
      was[k] = st;
    }
    age[k] = p.old[k]; kids[k] = p.kids[k]; kin[k] = p.kin[k]; if (st === PS.GROWING) many[k] = Math.max(many[k], p.many[k]);
  }
}
const med = (a: number[]) => a.slice().sort((x, y) => x - y)[a.length >> 1] ?? 0;
for (const s of S) console.log(`${id} ${sd} ${s.name.padEnd(7)} seeds ${s.seeds} rotted ${s.rot} sprouted ${s.born} died before 300 steps ${s.young}, later ${s.old}; median age ${med(s.ages)}, nodes ${med(s.big)}, seeds a plant ${(s.kids / Math.max(1, s.ages.length)).toFixed(1)}`);
