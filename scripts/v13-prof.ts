// Where a tick goes, by sampling: node prof <scene> <ticks grown> <ticks measured>. Its own figure for the weather: everything in env.ts, less what v1's spread of heat would cost.
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { Session } from 'node:inspector/promises';
const [id, at, n] = process.argv.slice(2); const w = getExperiment(id).build(1); while (w.tick < +at) step(w);
const s = new Session(); s.connect(); await s.post('Profiler.enable'); await s.post('Profiler.setSamplingInterval', { interval: 200 }); await s.post('Profiler.start');
const t = performance.now(); for (let i = 0; i < +n; i++) step(w); const ms = (performance.now() - t) / +n;
const { profile } = await s.post('Profiler.stop'); const c: Record<string, number> = {}; let tot = 0;
const by = new Map(profile.nodes.map((q) => [q.id, q])); for (const q of profile.samples!) { const f = by.get(q)!.callFrame; const k = f.functionName + ' ' + f.url.split('/').pop()!.replace('.ts', ''); c[k] = (c[k] ?? 0) + 1; tot++; }
console.log(id, at, ms.toFixed(3), 'ms:', Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 22).map(([k, v]) => `${k} ${(v / tot * ms).toFixed(3)}`).join(', '));
const env = Object.entries(c).filter(([k]) => k.endsWith(' env')).reduce((t, [, v]) => t + v, 0) / tot * ms;
console.log('  all of env.ts', env.toFixed(3), 'of', ms.toFixed(3));
