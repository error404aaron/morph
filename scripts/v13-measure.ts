// The numbers behind P13.2 to P13.8. Argument: which one.
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { airWarmth, DAY, envWater, EV, FREE_WIND, seasonOf, setEnv, SNOW, YEAR } from '../src/sim/env';
import { waterTotal, nutrientTotal, NK, plantStats } from '../src/sim/plants';
import { DAMP_GROUND, FULL } from '../src/sim/fluid';
import type { World } from '../src/sim/world';
const [what, a1 = '1'] = process.argv.slice(2), seed = Number(a1);
const sandX = (w: World) => { let t = 0, n = 0; for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { t += i % w.w; n++; } return [t / n, n]; };
const go = (w: World, n: number, f?: () => void) => { const to = w.tick + n; while (w.tick < to) { step(w); f?.(); } };
const ex = (w: World) => (waterTotal(w) === w.ext!.fluid!.added ? 'exact' : 'WATER OFF') + ' ' + (nutrientTotal(w.ext!.plants!) === w.ext!.plants!.given ? 'exact' : 'NUTRIENTS OFF');
if (what === 'dune') for (const [name, wind, damp] of [['dry, wind 170', 170, 0], ['dry, wind -170', -170, 0], ['dry, no wind', 0, 0], ['damp, wind 170', 170, 1]] as const) {
  const w = getExperiment('dunes').build(seed), e = w.ext!.env!, f = w.ext!.fluid!;
  setEnv(w, e, 'wind', wind); setEnv(w, e, 'mode', 1);
  if (damp) for (let i = 0; i < w.n; i++) if (w.type[i] === M.FEED) { f.liq[i] = DAMP_GROUND; f.added += DAMP_GROUND; }
  const s = sandX(w); go(w, 6000); const t = sandX(w);
  console.log(name, 'moved', (t[0] - s[0]).toFixed(2), 'cells; grains', s[1], t[1], ex(w));
}
if (what === 'long') { // P13.3
  const w = getExperiment('valley').build(seed), e = w.ext!.env!;
  const days: number[] = []; let rain = 0, was = 0, max = 0;
  for (let t = 0; t < 100000; t++) {
    if (t % 5000 === 2500) setEnv(w, e, 'mode', 2 + ((t / 5000) & 1)); // storms
    if (t % 5000 === 2900) setEnv(w, e, 'mode', 0);
    step(w);
    if (e.n > was && e.mode === 0) rain++;
    was = e.n; max = Math.max(max, e.n);
    if (w.tick % DAY === 0) { days.push(rain); rain = 0; }
    if (w.tick % 20000 === 0) console.log(w.tick, ex(w), 'kinds', plantStats(w.ext!.plants!).kinds?.join?.(',') ?? '', 'sky', (e.sky / FULL).toFixed(1), 'hum', (e.hum / FULL).toFixed(1), 'snow', (envWater(e) / FULL).toFixed(1));
  }
  console.log('wet ticks by day', days.join(' '), 'dry days', days.filter((d) => d === 0).length, 'most drops', max);
}
if (what === 'rainy') { // a valley left alone for a year: days with rain
  const w = getExperiment('valley').build(seed), e = w.ext!.env!; const days: string[] = []; let rain = 0, snow = 0, was = 0;
  go(w, YEAR, () => { if (e.n > was) { if (e.dk[e.n - 1]) snow++; else rain++; } was = e.n; if (w.tick % DAY === 0) { days.push(`${rain}r${snow}s`); rain = snow = 0; } });
  console.log('seed', seed, days.join(' '), ex(w));
}
if (what === 'snow') {
  const w = getExperiment('longday').build(seed), e = w.ext!.env!; // P13.4
  setEnv(w, e, 'warm', -130); setEnv(w, e, 'mode', 3);
  const deep = () => { let c = 0, t = 0; for (let x = 1; x < 127; x++) { let s = 0; for (let y = 1; y < 175; y++) s += e.snow[y * w.w + x]; t += s / SNOW; if (s >= SNOW) c++; } return [c, (t / 126).toFixed(2)]; };
  go(w, DAY / 2); console.log('after half a day of snow: columns covered', deep(), 'air', airWarmth(e));
  setEnv(w, e, 'mode', 1);
  // ground under snow against ground swept bare, same night
  const b = getExperiment('longday').build(seed); void b;
  const bare = (w2: World, off: boolean) => { const q = w2.ext!.env!; go(w2, DAY / 2, () => { if (off) for (let i = 0; i < w2.n; i++) if (q.snow[i]) { w2.ext!.fluid!.added -= q.snow[i]; q.snow[i] = 0; } }); let t = 0, n = 0; for (let x = 4; x < 68; x++) { let y = 1; while (w2.type[y * w2.w + x] !== M.FEED) y++; t += w2.temp[(y + 1) * w2.w + x]; n++; } return ((t / n) * 1000 - 100) * 0.192; };
  const { cloneWorld } = await import('../src/sim/world');
  const c = cloneWorld(w);
  console.log('second cell down after the night, C: under snow', bare(w, false).toFixed(2), 'swept bare', bare(c, true).toFixed(2));
  setEnv(w, e, 'warm', -50);
  for (let k = 0; k < 4; k++) { go(w, DAY / 4); console.log('thaw', k + 1, 'quarters: air C', ((airWarmth(e) - 100) * 0.192).toFixed(1), 'covered', deep()); }
  console.log(ex(w));
}
if (what === 'deep') { // P13.5
  const w = getExperiment('longday').build(seed), e = w.ext!.env!; setEnv(w, e, 'mode', 1);
  go(w, DAY * 2);
  const at = [0, 2, 4, 8, 12, 20], lo = at.map(() => 9), hi = at.map(() => -9); let al = 9e9, ah = 0;
  go(w, DAY, () => { if (w.tick % 20) return; al = Math.min(al, airWarmth(e)); ah = Math.max(ah, airWarmth(e)); at.forEach((d, k) => { let t = 0, n = 0; for (let x = 4; x < 68; x++) { let y = 1; while (w.type[y * w.w + x] !== M.FEED) y++; t += w.temp[(y + d) * w.w + x]; n++; } t /= n; lo[k] = Math.min(lo[k], t); hi[k] = Math.max(hi[k], t); }); });
  console.log('daily swing C: air', ((ah - al) * 0.192).toFixed(2), at.map((d, k) => `${d} deep ${((hi[k] - lo[k]) * 192).toFixed(2)}`).join(', '));
}
if (what === 'year') { // P13.7 and P13.8
  const w = getExperiment('seasons').build(seed), e = w.ext!.env!, p = w.ext!.plants!;
  const kinds = () => { const s = new Set<number>(); for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM) s.add(p.fam ? (p as unknown as { kin: Int32Array }).kin?.[p.who[i]] ?? p.who[i] : 0); return s.size; };
  let out = '';
  go(w, YEAR * 2, () => { if (w.tick % DAY === 0) { let l = 0, sn = 0; for (let i = 0; i < p.n; i++) if (p.kind[i] === NK.STEM && p.leaf[i] > 0) l++; for (let i = 0; i < w.n; i++) if (e.snow[i] > 0) sn++; const s = plantStats(p); out += `day ${w.tick / DAY} ${['sp', 'su', 'au', 'wi'][seasonOf(e)]} ${((airWarmth(e) - 100) * 0.192).toFixed(0)}C leaves ${l} snow ${sn} ${JSON.stringify(s.kinds ?? s)}\n`; } });
  console.log(out, ex(w), kinds());
}
void FREE_WIND;
