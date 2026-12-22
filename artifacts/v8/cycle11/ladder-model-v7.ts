import { QualityController } from '/home/claude/morph/src/render/quality';
// device-like model: frame ms = fixed + pix * pixelShare; quantised to 60 Hz vsync steps
const levels = [{ pr: 1 }, { pr: 1.6 }, { pr: 2 }];
function run(fixed: number, pixAtHigh: number, label: string) {
  const q = new QualityController(2); q.fine = true; q.setMode('auto', 0);
  let t = 0; const log: string[] = []; let changes9 = 0;
  while (t < 60000) {
    const pr = levels[q.level].pr * q.scale; const pix = pixAtHigh * (pr * pr) / 4;
    const raw = fixed + pix; const dt = Math.ceil(raw / 16.667) * 16.667;
    t += dt;
    if (q.sample(dt, t)) { log.push(`${(t / 1000).toFixed(1)}s L${q.level} x${q.scale}`); if (t < 9000) changes9++; }
  }
  console.log(label, 'changes in first 9 s:', changes9, '|', log.join(', '));
}
run(14, 10, 'Bridge-like (24 ms at High, 10 ms of it pixels)');
run(12, 6, 'near edge (18 ms at High)');
run(25, 8, 'Soup-like (33 ms at High)');
