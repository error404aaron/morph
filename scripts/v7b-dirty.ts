// Fix B research: how much of the surface cache must a frame recompute, by scene, under different change-tracking
// grains. Replicates the v7 change test (renderer diff7, materials style, dynamics on, no touch) on the real sim,
// adapter and dynamics, one tick per frame. Area is in cache cells over the padded grid; it is exact, not timing.
import { Engine } from '../src/sim/engine';
import { VisualState } from '../src/engine/adapter';
import { MatterDynamics } from '../src/engine/physics';
import { EXPERIMENTS } from '../src/sim/experiments';
import { STYLES } from '../src/engine/materials';
const PAD = 8, REACH = 14;
// half-float bits of a float32, by truncation and by round-to-nearest-even (a driver may use either)
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
function h16(v: number, round: boolean): number {
  f32[0] = v; const x = u32[0]; const sign = (x >>> 16) & 0x8000; let e = ((x >>> 23) & 0xff) - 127 + 15; let m = x & 0x7fffff;
  if (((x >>> 23) & 0xff) === 0xff) return sign | 0x7c00 | (m ? 0x200 : 0);
  if (e >= 0x1f) return sign | 0x7c00;
  if (e <= 0) { if (e < -10) return sign; m |= 0x800000; const sh = 14 - e; let h = m >>> sh; if (round) { const rem = m & ((1 << sh) - 1), half = 1 << (sh - 1); if (rem > half || (rem === half && (h & 1))) h++; } return sign | h; }
  let h = (e << 10) | (m >>> 13); if (round) { const rem = m & 0x1fff; if (rem > 0x1000 || (rem === 0x1000 && (h & 1))) h++; } return sign | h;
}
const DYN16 = process.env.DYN16 === '1';
const style = STYLES['materials'];
const shell = (style.shell ?? 0) > 0;
const N = Number(process.env.N || 600);
const rows: string[] = [];
for (const ex of EXPERIMENTS) {
  const e = new Engine(ex.id, 1);
  for (let i = 0; i < 300; i++) e.tick();
  const W = (e.world as unknown as { w?: number }).w ?? 128, H = (e.world as unknown as { h?: number }).h ?? 176;
  const vs = new VisualState(W, H);
  vs.shapes = style.mats.map((m) => (m ? m.shape : { depth: 0, cover: 0, grain: 0 }));
  vs.maxDepth = style.maxDepth; vs.waveGain = style.wave ?? 0;
  const dy = new MatterDynamics(W, H);
  const touch = { x: 0, y: 0, on: false };
  const n = W * H, PW = W + 2 * PAD, PH = H + 2 * PAD;
  const P = { field: new Uint8Array(n * 4), cls: new Uint8Array(n * 4), dyn: new Float32Array(n * 2), phys: new Uint8Array(n * 4), flow: new Uint8Array(n * 4) };
  const save = () => { P.field.set(vs.field); P.cls.set(vs.cls); P.dyn.set(vs.dyn); P.phys.set(dy.phys); P.flow.set(dy.flow); };
  for (let i = 0; i < 60; i++) { e.tick(); const j = vs.update(e.world, 1000 / 60); dy.update(e.world, vs, 1000 / 60, j, touch); }
  save();
  const mask = new Uint8Array(PW * PH);
  const grains = [[16, 1], [8, 2], [4, 4]] as const;
  const acc: Record<string, number[]> = { t16: [], t8: [], t4: [], exact: [] };
  const why = { field: 0, cls: 0, dyn: 0, phys: 0, shell: 0, any: 0 };
  for (let k = 0; k < N; k++) {
    e.tick(); const j = vs.update(e.world, 1000 / 60); dy.update(e.world, vs, 1000 / 60, j, touch);
    mask.fill(0);
    const f = vs.field, c = vs.cls, d = vs.dyn, ph = dy.phys, fl = dy.flow;
    let hits = 0;
    for (let i = 0; i < n; i++) {
      const i4 = i * 4; let hit = false;
      if (f[i4] !== P.field[i4] || f[i4 + 1] !== P.field[i4 + 1] || f[i4 + 3] !== P.field[i4 + 3]) { hit = true; why.field++; }
      if (c[i4] !== P.cls[i4] || c[i4 + 1] !== P.cls[i4 + 1] || c[i4 + 2] !== P.cls[i4 + 2] || c[i4 + 3] !== P.cls[i4 + 3]) { hit = true; why.cls++; }
      if (DYN16 ? (h16(d[i * 2], false) !== h16(P.dyn[i * 2], false) || h16(d[i * 2], true) !== h16(P.dyn[i * 2], true)) : d[i * 2] !== P.dyn[i * 2]) { hit = true; why.dyn++; }
      if (ph[i4] !== P.phys[i4] || ph[i4 + 1] !== P.phys[i4 + 1] || ph[i4 + 3] !== P.phys[i4 + 3] || fl[i4 + 3] !== P.flow[i4 + 3]) { hit = true; why.phys++; }
      if (shell && c[i4] > 0) { hit = true; why.shell++; }
      if (hit) { hits++; mask[(((i / W) | 0) + PAD) * PW + (i % W) + PAD] = 1; }
    }
    why.any += hits;
    save();
    for (const [T, D] of grains) {
      const tx = Math.ceil(PW / T), ty = Math.ceil(PH / T);
      const tc = new Uint8Array(tx * ty);
      for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (mask[y * PW + x]) tc[((y / T) | 0) * tx + ((x / T) | 0)] = 1;
      let cells = 0;
      for (let yy = 0; yy < ty; yy++) for (let xx = 0; xx < tx; xx++) {
        let v = 0;
        for (let a = -D; a <= D && !v; a++) for (let b = -D; b <= D; b++) { const y2 = yy + a, x2 = xx + b; if (y2 >= 0 && y2 < ty && x2 >= 0 && x2 < tx && tc[y2 * tx + x2]) { v = 1; break; } }
        if (v) cells += Math.min(T, PW - xx * T) * Math.min(T, PH - yy * T);
      }
      acc['t' + T].push(cells / (PW * PH));
    }
    // exact: every cache cell within REACH (square) of a changed cell
    const rowAny = new Uint8Array(PW * PH);
    for (let y = 0; y < PH; y++) { let last = -1e9; for (let x = 0; x < PW; x++) { if (mask[y * PW + x]) last = x; if (x - last <= REACH) rowAny[y * PW + x] = 1; } last = 1e9; for (let x = PW - 1; x >= 0; x--) { if (mask[y * PW + x]) last = x; if (last - x <= REACH) rowAny[y * PW + x] = 1; } }
    let cells = 0;
    for (let x = 0; x < PW; x++) { let last = -1e9; const col = new Uint8Array(PH); for (let y = 0; y < PH; y++) { if (rowAny[y * PW + x]) last = y; if (y - last <= REACH) col[y] = 1; } last = 1e9; for (let y = PH - 1; y >= 0; y--) { if (rowAny[y * PW + x]) last = y; if (last - y <= REACH) col[y] = 1; } for (let y = 0; y < PH; y++) cells += col[y]; }
    acc.exact.push(cells / (PW * PH));
  }
  const m = (a: number[]) => (a.reduce((s, v) => s + v, 0) / a.length * 100).toFixed(0);
  const p = (a: number[], q: number) => (a.slice().sort((x, y) => x - y)[Math.floor(a.length * q)] * 100).toFixed(0);
  const per = (v: number) => (v / N).toFixed(0);
  rows.push(`${ex.id.padEnd(19)} cache share avg/p95: tile16 ${m(acc.t16)}/${p(acc.t16, .95)}% · tile8 ${m(acc.t8)}/${p(acc.t8, .95)}% · tile4 ${m(acc.t4)}/${p(acc.t4, .95)}% · exact reach ${m(acc.exact)}/${p(acc.exact, .95)}% | changed cells/frame ${per(why.any)} (field ${per(why.field)}, cls ${per(why.cls)}, dyn ${per(why.dyn)}, phys ${per(why.phys)}, membrane ${per(why.shell)})`);
}
console.log(rows.join('\n'));
