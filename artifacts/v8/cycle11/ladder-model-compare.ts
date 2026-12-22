import { QualityController } from '/home/claude/morph/src/render/quality';
const levels = [{ pr: 1, det: 0.85 }, { pr: 1.6, det: 0.95 }, { pr: 2, det: 1 }];
function run(fixed: number, pixAtHigh: number, label: string, v8: boolean) {
  const q = new QualityController(2); q.fine = true; q.v8 = v8; q.setMode('auto', 0);
  let t = 0; const log: string[] = []; let changes9 = 0; let frames = 0, ms = 0;
  while (t < 120000) {
    const L = levels[q.level]; const pr = L.pr * q.scale; const pix = pixAtHigh * (pr * pr) / 4 * L.det;
    const dt = Math.ceil((fixed + pix) / 16.667) * 16.667; t += dt;
    if (t > 3000 && t < 9000) { frames++; ms += dt; }
    if (q.sample(dt, t)) { const c = q.changes[q.changes.length - 1]; log.push(`${(t / 1000).toFixed(1)}s ${['L','M','H'][q.level]}${Math.round(q.scale*100)}`); if (t > 3000 && t < 9000) changes9++; }
  }
  console.log((v8 ? 'v8 new ' : 'v7 old ') + label, `| fps in 3-9 s ${(frames * 1000 / ms).toFixed(1)} | steps in 3-9 s ${changes9} |`, log.join(', '));
}
for (const v8 of [false, true]) {
  run(14, 10, 'Bridge-like 24 ms', v8);
  run(12, 6, 'near edge 18 ms', v8);
  run(25, 8, 'Soup-like 33 ms', v8);
  run(8, 16, 'pixel-bound 24 ms', v8);
}
