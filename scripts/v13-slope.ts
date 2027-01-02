// How much of each slope of Watershed moves: node slope <seed> <ticks> [mode]. Grains above the old surface line of each half, and flow over the ground.
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { setEnv } from '../src/sim/env';
const [sd, n, mode = '0', off = '0'] = process.argv.slice(2);
const w = getExperiment('watershed').build(Number(sd)), e = w.ext!.env!, f = w.ext!.fluid!;
setEnv(w, e, 'mode', Number(mode));
if (off !== '0') setEnv(w, e, 'rule', -Number(off));
const W = w.w, was = w.type.slice();
const half = (l: boolean) => { let lost = 0; for (let y = 1; y < w.h - 1; y++) for (let x = l ? 12 : 64; x < (l ? 64 : 116); x++) { const i = y * W + x; if (was[i] === M.FEED && w.type[i] !== M.FEED) lost++; } return lost; };
let film = 0, most = 0, wet = 0;
while (w.tick < Number(n)) {
  step(w);
  if (w.tick % 20 === 0) for (let x = 66; x < 112; x++) { const i = e.top[x] * W + x; const o = i - W; if (w.type[i] === M.FEED) { if (f.liq[o] > 0) film++; most = Math.max(most, Math.abs(f.tr[o])); if (f.liq[i] > 262144 * 0.75) wet++; } }
  if (w.tick % (Number(n) / 4) === 0) console.log(w.tick, 'planted side lost', half(true), 'bare side lost', half(false), 'film', film, 'most flow', most, 'soaked', wet);
}
