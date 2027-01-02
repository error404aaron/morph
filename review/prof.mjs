// Share of a tick spent in the weather code, from V8's own sampler. node --cpu-prof is read back here. prof.mjs <scene> <from> <ticks>
import * as S from '/home/claude/rv/v13.mjs'; import { Session } from 'node:inspector/promises';
const [id, a, n] = process.argv.slice(2), w = S.getExperiment(id).build(1); while (w.tick < +a) S.step(w);
const s = new Session(); s.connect(); await s.post('Profiler.enable'); await s.post('Profiler.setSamplingInterval', { interval: 200 }); await s.post('Profiler.start');
const t = performance.now(); for (let i = 0; i < +n; i++) S.step(w); const ms = (performance.now() - t) / +n; const { profile: p } = await s.post('Profiler.stop');
const by = new Map(p.nodes.map((x) => [x.id, x])), self = new Map(); const dt = p.timeDeltas; p.samples.forEach((q, i) => self.set(q, (self.get(q) ?? 0) + dt[i]));
const sum = (x) => (self.get(x.id) ?? 0) + (x.children ?? []).reduce((v, c) => v + sum(by.get(c)), 0), root = sum(p.nodes[0]); const of = (f) => { let v = 0; for (const x of p.nodes) if (x.callFrame.functionName === f) v += sum(x); return (v / root) * ms; };
console.log(`${id}@${a}: ${ms.toFixed(2)} ms a tick; stepEnv ${of('stepEnv').toFixed(3)}, spreadHeat ${of('spreadHeat').toFixed(3)}, together ${(of('stepEnv') + of('spreadHeat')).toFixed(3)}; parts: ${['surface','blow','dry','gather','moveDrops','settleSnow','shineOn','wash'].map((f) => f + ' ' + of(f).toFixed(3)).join(', ')}; stepFluid ${of('stepFluid').toFixed(2)}, stepPlants ${of('stepPlants').toFixed(2)}`);
