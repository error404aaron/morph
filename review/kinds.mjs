// Which kinds live, over a long run. node kinds.mjs <scene> <seed> <ticks> <every> [rules mask off]
import * as S from '/home/claude/rv/v13.mjs';
const [id, sd, n, ev, off = '0'] = process.argv.slice(2), w = S.getExperiment(id).build(+sd), p = w.ext.plants; p.rules &= ~+off;
const { PS } = S.plants; const share = [0, 0, 0, 0, 0, 0, 0]; let samples = 0; const born = [0, 0, 0, 0, 0, 0], was = new Uint8Array(160);
const t0 = performance.now();
while (w.tick < +n) {
  S.step(w);
  if (w.tick % 4 === 1) for (let k = 0; k < 160; k++) { if (p.st[k] === PS.GROWING && was[k] === PS.SEED) born[p.kin[k]]++; was[k] = p.st[k]; }
  if (w.tick % 500 === 0) { const a = new Set(); for (let k = 0; k < 160; k++) if (p.st[k] === PS.GROWING) a.add(p.kin[k]); share[a.size]++; samples++; }
  if (w.tick % +ev === 0) {
    const a = [0, 0, 0, 0, 0, 0], s = [0, 0, 0, 0, 0, 0]; for (let k = 0; k < 160; k++) { if (p.st[k] === PS.GROWING) a[p.kin[k]]++; if (p.st[k] === PS.SEED) s[p.kin[k]]++; }
    console.log(`${id} ${sd} ${w.tick}: growing [${a}] seeds [${s}] sprouted so far [${born}] kinds ${a.filter((v) => v).length}`);
  }
}
console.log(`${id} ${sd} END time with 0..6 kinds growing: ${share.map((v) => Math.round((v * 100) / samples) + '%').join(' ')} | ${((performance.now() - t0) / w.tick).toFixed(2)} ms a tick`);
