import { QualityController } from '/home/claude/morph/src/render/quality';
let HEAT = false;
const L = [{ pr: 1, det: 0.85 }, { pr: 1.6, det: 0.95 }, { pr: 2, det: 1 }];
// device-like scenes: fixed ms + pixel ms at High; noise makes edge scenes flip
const scenes = [['Crystal', 9.5, 7.5], ['Bridge', 8, 6], ['Fire', 9, 6.5], ['Soup', 10, 6.5], ['Avalanche', 8, 5.5], ['Selection', 9, 7]] as const;
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
function run(fresh: boolean) {
  seed = 7;
  const q = new QualityController(2); q.fine = true; q.v8 = true; q.setMode('auto', 0);
  let t = 0, steps = 0; const ends: string[] = []; let atHigh = 0, holds = 0;
  for (let round = 0; round < 5; round++) for (const [name, fixed, pix] of scenes) {
    // scene load hitch
    t += 300; q.sample(300, t); if (fresh) (q as any).sceneChanged?.(t);
    const endT = t + 60000; const c0 = q.changeCount;
    while (t < endT) {
      const lv = L[q.level]; const pr = lv.pr * q.scale;
      const heat = HEAT ? 1 + Math.min(0.45, t / 1200000) : 1; const raw = (fixed + pix * (pr * pr) / 4 * lv.det) * heat + (rnd() - 0.5) * 3;
      const dt = Math.ceil(raw / 16.667) * 16.667; t += dt; q.sample(dt, t);
    }
    steps += q.changeCount - c0; if (q.level === 2) atHigh++; if (q.thermal) holds++;
    ends.push(`${name[0]}${['L', 'M', 'H'][q.level]}${Math.round(q.scale * 100)}${q.thermal ? '+' : ''}`);
  }
  console.log(fresh ? 'fresh' : 'old  ', `steps ${steps}, scene-minutes ending at High ${atHigh}/30, holds ${holds} |`, ends.join(' '));
}
HEAT = false; run(false); run(true); HEAT = true; console.log("with heat (costs +45% by minute 20):"); run(false); run(true);
