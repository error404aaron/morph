// What holds the lying seeds of each kind back, sampled every 200 ticks. node why.mjs <scene> <seed> <ticks>
import * as S from '/home/claude/rv/v13.mjs';
const [id, sd, n] = process.argv.slice(2), w = S.getExperiment(id).build(+sd), p = w.ext.plants, f = w.ext.fluid, { PS, GENES, G } = S.plants, U = 64, W = w.w;
const names = S.plants.SPECIES.map((s) => s.name), C = names.map(() => ({ seeds: 0, air: 0, dry: 0, light: 0, buried: 0, level: [], kin: 0, close: 0, free: 0, made: 0, died: 0, old: [] })); const was = new Uint8Array(160), age = new Int32Array(160), kin = new Uint8Array(160);
while (w.tick < +n) {
  S.step(w);
  if (w.tick % 4 === 1) for (let k = 0; k < 160; k++) { if (p.st[k] === PS.SEED && was[k] !== PS.SEED) C[p.kin[k]].made++; if (was[k] === PS.GROWING && p.st[k] !== PS.GROWING) { C[kin[k]].died++; C[kin[k]].old.push(age[k]); } was[k] = p.st[k]; age[k] = p.old[k]; kin[k] = p.kin[k]; }
  if (w.tick % 200 !== 1) continue;
  for (let k = 0; k < 160; k++) if (p.st[k] === PS.SEED) {
    const c = C[p.kin[k]], x = p.sx[k], y = p.sy[k], j = (y >> 6) * W + (x >> 6), b = j + W; c.seeds++;
    if (w.type[b] !== 1 && w.type[b] !== S.M.FEED && w.type[j] !== S.M.FEED) { c.air++; continue; }
    let damp = false; for (let d = 0, q = b; d < 7 && w.type[q] === S.M.FEED; d++, q += W) if (f.liq[q] > S.fluid.PORE >> 3) { damp = true; break; }
    if (!damp) { c.dry++; continue; }
    let close = 0, same = 0; for (let m = 0; m < p.n; m++) if (p.par[m] < 0) { const dx = Math.abs(p.x[m] - x); if (dx < 2 * U && Math.abs(p.y[m] - y) < 3 * U) close++; if (p.kin[p.who[m]] === p.kin[k] && dx < 9 * U) same++; }
    const a = w.type[j] === 0 ? j : j - W, need = 50 + ((p.gene[k * GENES + G.PALE] * 3) >> 2);
    c.level.push(p.light[a] >> 8); if (w.type[a] !== 0 && p.light[a] >> 8 < need) c.buried++; else if (p.light[a] >> 8 < need) c.light++; else if (same > 2) c.kin++; else if (close) c.close++; else c.free++;
  }
}
C.forEach((c, i) => { if (!c.seeds) return; const q = (v) => Math.round((100 * v) / c.seeds) + '%', o = c.old.sort((a, b) => a - b); console.log(`${id} ${sd} ${names[i].padEnd(6)} seeds made ${c.made}, plants died ${c.died} (median age ${o[o.length >> 1]} steps) | lying seeds held back by: shade ${q(c.light)} (median light ${c.level.sort((a, b) => a - b)[c.level.length >> 1]} of 255), under a grain ${q(c.buried)}, own kind near ${q(c.kin)}, a plant on the spot ${q(c.close)}, dry ${q(c.dry)}, not lying ${q(c.air)}, nothing ${q(c.free)}`); });
