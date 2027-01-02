// First tick at which an older scene, with v12's plant rules and no weather, parts from v12 under the same hand. node part.mjs <v13 bundle> <scene> <seed> <ticks>
import * as A from '/home/claude/rv/v12.mjs'; const B = await import(process.argv[2]);
const [id, sd, T] = process.argv.slice(3), seed = +sd, a = new A.Engine(id, seed), b = new B.Engine(id, seed); if (b.world.ext?.plants) b.world.ext.plants.rules &= 127;
const r = A.seedState(seed * 977 + id.length), n = (k) => A.nextInt(r, k); let over = 0;
for (let t = 0; t < +T; t++) {
  if (t < 2400 && n(20) === 0) { const x = n(128), y = n(176), q = n(4), k = n(10);
    const i = k < 2 ? { k: 'sow', kin: n(6), x, y } : k < 5 ? { k: 'pour', what: ['water', 'oil', 'ice', 'steam'][n(4)], x, y, r: q } : k < 9 ? { k: 'brush', tool: ['draw', 'erase', 'cut', 'heat', 'cool', 'push'][n(6)], mat: 1 + n(6), gene: 0, x, y, r: q, dx: n(3) - 1, dy: n(3) - 1 } : { k: 'param', key: n(2) ? 'gy' : 'gx', value: n(3) - 1 }; a.queue({ ...i }); b.queue({ ...i }); }
  a.tick(); b.tick();
  if (a.hash() !== b.hash()) { const c = []; for (let i = 0; i < a.world.n; i++) if (a.world.ext.fluid.liq[i] !== b.world.ext.fluid.liq[i]) c.push([i % 128, i / 128 | 0, a.world.ext.fluid.liq[i], b.world.ext.fluid.liq[i], a.world.type[i]]); console.log(process.argv[2].split('/').pop(), id, seed, 'parts from v12 at tick', t, 'cells of liquid that differ', c.length, JSON.stringify(c.slice(0, 4))); process.exit(); }
}
console.log(process.argv[2].split('/').pop(), id, seed, 'equal to v12 for', T, 'ticks');
