// Classify a "Benchmark v8 effects" text (pasted from the phone) by the owner's FPS classes and suggest the default
// per-scene configuration. Usage: node scripts/v8-bench-analyse.mjs <benchmark.txt>
// Classes (Aaron, Dec 20): 60 optimal (>=59.5), 55-59 acceptable, 45-54 optimisation required, 30-44 significant
// optimisation required, <30 unacceptable. Device figures are OWNER-DEVICE; frame intervals only (no GPU timers).
import { readFileSync } from 'node:fs';
const text = readFileSync(process.argv[2], 'utf8');
const cls = (f) => (f >= 59.5 ? 'optimal' : f >= 55 ? 'acceptable' : f >= 45 ? 'optimisation required' : f >= 30 ? 'significant optimisation' : 'unacceptable');
const rows = [];
for (const line of text.split('\n')) {
  const m = line.match(/^(.{19}) +([0-9.]+|n\/a) \( *([0-9.]+|n\/a)\) *\| *([0-9.]+|n\/a) \( *([0-9.]+|n\/a)\) *\| *([0-9.]+|n\/a) \( *([0-9.]+|n\/a)\) *\| *([0-9.]+|n\/a) \( *([0-9.]+|n\/a)\)/);
  if (!m) continue;
  const n = (s) => (s === 'n/a' ? NaN : Number(s));
  rows.push({ scene: m[1].trim(), v7: n(m[2]), v7p95: n(m[3]), all: n(m[4]), allp95: n(m[5]), noMat: n(m[6]), noMatP95: n(m[7]), noBounce: n(m[8]), noBounceP95: n(m[9]) });
}
if (!rows.length) { console.log('No benchmark rows found (expects the "Benchmark v8 effects" text).'); process.exit(1); }
for (const r of rows) {
  // a negative cost means the run without the effect was slower: that run did not measure the effect (run order,
  // heat, busy-frame resolution or frame-rate steps), so it is flagged instead of reported as a saving
  const cost = (a, b) => {
    if (!isFinite(a) || !isFinite(b)) return 'n/a';
    const ms = (1000 / a) - (1000 / b);
    return ms < -0.5 ? `inconsistent (run without it was ${(-ms).toFixed(1)} ms slower)` : `${ms.toFixed(2)} ms`;
  };
  let pick = 'all eight';
  if (r.all < 55) pick = r.noMat >= 55 && r.noMat >= r.noBounce ? 'without Material models' : r.noBounce >= 55 ? 'without Bounce light' : 'retest with both off; targeted work needed';
  console.log(`${r.scene}: v7 ${r.v7} (${cls(r.v7)}), v8 all ${r.all} (${cls(r.all)}), p95 ${r.allp95} ms vs v7 ${r.v7p95} ms; materials cost ${cost(r.all, r.noMat)}, bounce cost ${cost(r.all, r.noBounce)} per frame; suggested default: ${pick}`);
}
