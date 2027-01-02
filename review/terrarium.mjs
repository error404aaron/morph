// terrarium seed 11, the same hand as old.mjs: is the save fault v12's own? Compares a live run with its loaded save inside each version.
import * as A from '/home/claude/rv/v12.mjs'; import * as B from '/home/claude/rv/v13.mjs';
for (const [name, L] of [['v12', A], ['v13', B]]) {
  const id = 'terrarium', seed = 11, e = new L.Engine(id, seed); for (const w of [e.world, e.base]) w.ext.plants.rules &= 127;
  const r = L.seedState(seed * 977 + id.length), n = (k) => L.nextInt(r, k);
  for (let t = 0; t < 2400; t++) {
    if (n(20) === 0) { const x = n(128), y = n(176), q = n(4), k = n(10);
      e.queue(k < 2 ? { k: 'sow', kin: n(6), x, y } : k < 5 ? { k: 'pour', what: ['water', 'oil', 'ice', 'steam'][n(4)], x, y, r: q } : k < 9 ? { k: 'brush', tool: ['draw', 'erase', 'cut', 'heat', 'cool', 'push'][n(6)], mat: 1 + n(6), gene: 0, x, y, r: q, dx: n(3) - 1, dy: n(3) - 1 } : { k: 'param', key: n(2) ? 'gy' : 'gx', value: n(3) - 1 }); }
    e.tick();
  }
  const w = e.world, b = L.parseSave(JSON.parse(JSON.stringify(L.makeSave('x', id, seed, w, e.base, e.log)))).current;
  const show = (when) => { for (const k of ['fluid', 'plants']) for (const f of Object.keys(w.ext[k])) { const p = w.ext[k][f], q = b.ext[k][f]; if (ArrayBuffer.isView(p)) { let c = 0, at = -1; for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) { c++; if (at < 0) at = i; } if (c && when) console.log('  ', when, k, f, c, 'first', at); } else if (typeof p !== 'object' && p !== q && when) console.log('  ', when, k, f, p, q); } };
  show('at the save');
  let first = -1; for (let i = 0; i < 300 && first < 0; i++) { L.step(w); L.step(b); if (L.hashWorld(w) !== L.hashWorld(b)) { first = i + 1; show('at the split'); } }
  console.log(name, 'gravity', w.params.gx, w.params.gy, 'loaded run parts from the live one after', first, 'ticks');
}
