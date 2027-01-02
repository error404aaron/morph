// v12 and v13 side by side, each built from its own source: older scenes with v12's plant rules, random tools, saves both ways, replay.
import * as A from '/home/claude/rv/v12.mjs';
import * as B from '/home/claude/rv/v13.mjs';
const old = [...B.EXPERIMENTS, ...B.WET_SCENES, ...B.PLANT_SCENES].map((e) => e.id), pick = process.argv[2].split(',').map(Number);
for (const id of old.filter((_, i) => i % pick[1] === pick[0])) for (const seed of [1, 11]) {
  const a = new A.Engine(id, seed), b = new B.Engine(id, seed);
  for (const w of [b.world, b.base]) if (w.ext?.plants) w.ext.plants.rules &= 127;
  const r = B.seedState(seed * 977 + id.length), n = (k) => B.nextInt(r, k); let first = -1;
  const T = 2400;
  for (let t = 0; t < T; t++) {
    if (seed !== 1 && n(20) === 0) {
      const x = n(128), y = n(176), q = n(4), k = n(10);
      const inp = k < 2 ? { k: 'sow', kin: n(6), x, y } : k < 5 ? { k: 'pour', what: ['water', 'oil', 'ice', 'steam'][n(4)], x, y, r: q } : k < 9 ? { k: 'brush', tool: ['draw', 'erase', 'cut', 'heat', 'cool', 'push'][n(6)], mat: 1 + n(6), gene: 0, x, y, r: q, dx: n(3) - 1, dy: n(3) - 1 } : { k: 'param', key: n(2) ? 'gy' : 'gx', value: n(3) - 1 };
      a.queue({ ...inp }); b.queue({ ...inp });
    }
    a.tick(); b.tick();
    if (t % 100 === 99 && first < 0 && a.hash() !== b.hash()) first = t;
  }
  const sa = A.makeSave('x', id, seed, a.world, a.base, a.log), sb = B.makeSave('x', id, seed, b.world, b.base, b.log);
  const eq = JSON.stringify({ ...sa, createdAt: 0 }) === JSON.stringify({ ...sb, createdAt: 0 });
  const l = B.parseSave(JSON.parse(JSON.stringify(sa))), e = B.Engine.fromWorlds(id, seed, l.current, l.base, l.log), rep = B.hashWorld(e.replay()) === l.hash;
  for (let i = 0; i < 300; i++) { a.tick(); e.tick(); }
  console.log(id.padEnd(16), seed, first < 0 ? 'equal' : 'DIFFERS at ' + first, eq ? 'save bytes equal' : 'SAVE DIFFERS', rep ? 'v12 save replays' : 'V12 REPLAY MISMATCH', a.hash() === e.hash() ? 'goes on equal' : 'GOES ON DIFFERENTLY');
}
