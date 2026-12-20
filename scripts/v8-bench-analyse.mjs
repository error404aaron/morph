// Classify a "Benchmark v8 effects" text (pasted from the phone) by the owner's FPS classes, estimate what Material
// models and Bounce light cost, and say what limits each scene. Usage: node scripts/v8-bench-analyse.mjs <benchmark.txt>
// Classes (Aaron, Dec 20): 60 optimal (>=59.5), 55-59 acceptable, 45-54 optimisation required, 30-44 significant
// optimisation required, <30 unacceptable. Device figures are OWNER-DEVICE; frame intervals and CPU time only (no GPU
// timers). Reads both formats: v8.2.0-exp.1 (one run per cell: "fps (p95)") and v8.2.1 (two runs per cell:
// "fps±spread (p95, CPU ms)", plus a 50% resolution column).
import { readFileSync } from 'node:fs';
const text = readFileSync(process.argv[2], 'utf8');
const cls = (f) => (f >= 59.5 ? 'optimal' : f >= 55 ? 'acceptable' : f >= 45 ? 'optimisation required' : f >= 30 ? 'significant optimisation' : 'unacceptable');
const lines = text.split('\n');
const head = lines.find((l) => /^Scene\s/.test(l));
if (!head) { console.log('No benchmark table found (expects the "Benchmark v8 effects" text).'); process.exit(1); }
const labels = head.slice(20).split('|').map((x) => x.trim());
const col = (name) => labels.indexOf(name);
const cell = /^\s*([0-9.]+|n\/a)(?:±([0-9.]+))?\s*\(\s*([0-9.]+|n\/a)(?:,\s*([0-9.]+|n\/a))?\)/;
const num = (s) => (s === undefined || s === 'n/a' ? NaN : Number(s));
const rows = [];
for (const line of lines.slice(lines.indexOf(head) + 1)) {
  if (/^Average/.test(line) || line.length < 21) continue;
  const cells = line.slice(20).split('|').map((c) => c.match(cell));
  if (cells.length !== labels.length || cells.some((c) => !c)) continue;
  rows.push({ scene: line.slice(0, 19).trim(), c: cells.map((m) => ({ fps: num(m[1]), sd: num(m[2]), p95: num(m[3]), cpu: num(m[4]) })) });
}
if (!rows.length) { console.log('No benchmark rows found.'); process.exit(1); }
const ms = (f) => 1000 / f;
for (const r of rows) {
  const g = (name) => r.c[col(name)] ?? { fps: NaN, sd: NaN, p95: NaN, cpu: NaN };
  const v7 = g('v7'), all = g('v8 all'), nm = g('no materials'), nb = g('no bounce'), half = g('v8 all 50% res');
  // a cost counts only when it exceeds the runs' own spread (both runs of both cells), else it is "within spread"
  const cost = (a, b) => {
    if (!isFinite(a.fps) || !isFinite(b.fps)) return 'n/a';
    const d = ms(a.fps) - ms(b.fps);
    const noise = isFinite(a.sd) && isFinite(b.sd) ? ms(a.fps - a.sd) - ms(a.fps) + ms(b.fps - b.sd) - ms(b.fps) : 0;
    if (d < -0.5 && -d > noise) return `inconsistent (run without it was ${(-d).toFixed(1)} ms slower)`;
    if (Math.abs(d) <= noise) return `within spread (${d.toFixed(1)} ms, spread ${noise.toFixed(1)} ms)`;
    return `${d.toFixed(1)} ms per frame`;
  };
  const vs7 = (a, b) => {
    if (!isFinite(a.fps) || !isFinite(b.fps)) return 'n/a';
    const d = ms(a.fps) - ms(b.fps);
    return d <= 0 ? `${(-d).toFixed(1)} ms faster` : `${d.toFixed(1)} ms slower`;
  };
  let limit = 'n/a';
  if (isFinite(half.fps) && isFinite(all.fps)) {
    const gain = half.fps / all.fps;
    const cpuShare = isFinite(all.cpu) ? all.cpu / ms(all.fps) : NaN;
    if (all.fps >= 59.5) limit = 'none (holds 60)';
    else if (gain >= 1.3) limit = `pixel work or memory traffic (x${gain.toFixed(2)} at 50% resolution)`;
    else if (cpuShare >= 0.7) limit = `CPU (${all.cpu.toFixed(1)} of ${ms(all.fps).toFixed(1)} ms per frame; x${gain.toFixed(2)} at 50% resolution)`;
    else limit = `not resolution and not CPU time alone (x${gain.toFixed(2)} at 50% resolution, CPU ${isFinite(cpuShare) ? Math.round(cpuShare * 100) + '%' : 'n/a'} of the frame): scheduling or GPU work that resolution does not scale`;
  }
  const pick = all.fps >= 55 ? 'all eight' : 'all eight (v8 not the limit) unless a cost above exceeds its spread';
  console.log(`${r.scene}: v7 ${v7.fps} (${cls(v7.fps)}), v8 all ${all.fps} (${cls(all.fps)}); v8 vs v7 ${vs7(all, v7)}; materials ${cost(all, nm)}; bounce ${cost(all, nb)}; limit: ${limit}; default: ${pick}`);
}
