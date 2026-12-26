import { QualityController } from '../src/render/quality';
// MODEL: 60 Hz screen, frame costs from the owner's two readings (High about 34 ms, Low 80% under 16.7), old Auto; new costs = a third less
for (const [name, steady] of [['old', false], ['new', true]] as const) for (const noise of [0.05, 0.12]) {
  const q = new QualityController(); q.fine = true; q.v8 = true; q.v10 = !steady; q.steady = steady; q.setMode('auto', 0); q.newScene('a', 0);
  let t = 0, seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const at: number[] = []; let un = 0, n = 0; const lv: string[] = [];
  while (t < 600000) {
    const s = q.scale; let c = steady ? 4 + 19 * s * s : [7 + 7 * s * s, 10 + 13 * s * s, 12 + (22 - q.shed * 3) * s * s][q.level];
    c *= 1 + noise * (2 * rnd() - 1) + 0.08 * Math.sin(t / 9000);
    const dt = (1000 / 60) * Math.ceil(c / (1000 / 60)); t += dt; n++; if (dt > 20) un++;
    if (q.sample(dt, t)) { at.push(t); lv.push(`${(t / 1000).toFixed(0)}s:${q.level}/${Math.round(q.scale * 100)}`); }
  }
  console.log(name, 'noise', noise, 'changes first 15 s', at.filter((x) => x < 15000).length, 'after', at.filter((x) => x >= 15000).length, 'in 10 min; frames over 16.7 ms', (100 * un / n).toFixed(1) + '%', 'ends', q.level, q.scale, lv.slice(0, 14).join(' '));
}
