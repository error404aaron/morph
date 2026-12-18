// Replay model: does Auto quality turn short GPU-load bursts into extra frame drops, and is v7's finer ladder worse?
// The real QualityController drives a synthetic 60 Hz frame model; nothing here is a device measurement.
// Model: work = cpu + gpu(level, scale) * load(t) + noise; interval = work rounded up to whole 16.67 ms refreshes.
// load(t): steady 1.0 with a burst every ~30 s (to `burst` for 1.5 s), tuned so High 100% shows 55-60 with dips near 49.
// A quality change costs `pen` ms on the next frame (canvas resize, render targets and surface cache rebuilt).
import { QualityController } from '../src/render/quality';
const P = 1000 / 60;
const GPU_LVL = [0.22, 0.6, 1, 1.25]; // relative GPU cost per level (pixels x detail), High = 1
function rng(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
function run(fine: boolean | 'fixed', pen: number, burst: number, seed: number, mins = 10) {
  const q = new QualityController(2); q.fine = fine === true; if (fine === 'fixed') q.setMode(2, 0);
  let nChanges = 0;
  const r = rng(seed);
  const cpu = 5.5, gpu = 9.5;
  let now = 0, missed = 0, frames = 0, pending = 0, nextBurst = 20000 + r() * 20000, burstEnd = -1;
  const iv: number[] = []; const secFps: number[] = []; let sec = 0, secN = 0;
  while (now < mins * 60000) {
    if (now >= nextBurst) { burstEnd = now + 1500; nextBurst = now + 25000 + r() * 10000; }
    const load = now < burstEnd ? burst : 1;
    const sc = q.scale;
    const g = gpu * GPU_LVL[q.level] * (fine ? sc * sc : 1) * load;
    const noise = (r() + r() + r() - 1.5) * 1.2;
    const w = cpu + g + noise + pending;
    pending = 0;
    const dt = Math.max(1, Math.ceil((w - 0.3) / P)) * P;
    now += dt; frames++; if (dt > P * 1.5) missed++;
    iv.push(dt); sec += dt; secN++;
    if (sec >= 1000) { secFps.push((secN * 1000) / sec); sec = 0; secN = 0; }
    if (q.sample(dt, now)) { pending = pen; nChanges++; }
  }
  iv.sort((a, b) => a - b);
  const pc = (x: number) => iv[Math.floor(iv.length * x)].toFixed(1);
  const lowSecs = secFps.filter((f) => f < 54).length;
  const levels = q.changes.map((c) => `${'LMHU'[c.to]}${c.scale !== undefined && c.scale < 1 ? Math.round(c.scale * 100) : ''}`);
  return { mode: fine === 'fixed' ? 'fixed High' : fine ? 'v7 Auto ladder' : 'v6 Auto ladder', pen, burst, fps: ((frames * 1000) / now).toFixed(1), missed: `${missed}/${frames}`, p95: pc(0.95), p99: pc(0.99), lowest: Math.min(...secFps).toFixed(1), secsUnder54: lowSecs, changes: nChanges, path: levels.slice(0, 12).join(' ') + (levels.length > 12 ? ' …' : '') };
}
const out: string[] = [];
for (const burst of [1.1, 1.14, 1.25]) for (const pen of [0, 25]) for (const fine of ['fixed', false, true] as const) {
  if (fine === 'fixed' && pen) continue;
  const rs = [1, 2, 3].map((s) => run(fine, pen, burst, s));
  const a = rs[0];
  out.push(`burst x${burst} pen ${String(pen).padStart(2)} ms ${a.mode.padEnd(16)} fps ${rs.map((x) => x.fps).join('/')} · lowest 1 s ${rs.map((x) => x.lowest).join('/')} · s<54 ${rs.map((x) => x.secsUnder54).join('/')} · p99 ${rs.map((x) => x.p99).join('/')} · Auto changes ${rs.map((x) => x.changes).join('/')} · seed1 path ${a.path || '(none)'}`);
}
console.log(out.join('\n'));
