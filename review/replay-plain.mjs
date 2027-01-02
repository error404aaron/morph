// Opens each weather scene as the app does (Engine), touches nothing, and asks for the app's own replay check.
import * as S from '/home/claude/rv/v13.mjs';
for (const { id } of S.WEATHER_SCENES) for (const seed of [1, 2]) {
  const e = new S.Engine(id, seed); const out = [];
  for (const m of [2, 60, 600]) { while (e.world.tick < m) e.tick(); out.push(`${m}: ${S.hashWorld(e.replay()) === e.hash() ? 'same' : 'DIFFERENT'}`); }
  console.log(id.padEnd(10), seed, out.join('  '));
}
// how far apart the two runs get
const e = new S.Engine('snowfield', 1); while (e.world.tick < 6000) e.tick(); const r = e.replay(), a = e.world; let t = 0, c = 0;
for (let i = 0; i < a.n; i++) { t = Math.max(t, Math.abs(a.temp[i] - r.temp[i])); if (a.ext.env.snow[i] !== r.ext.env.snow[i] || a.type[i] !== r.type[i] || a.ext.fluid.liq[i] !== r.ext.fluid.liq[i]) c++; }
console.log(`snowfield after 6,000 ticks, live against its replay: ${c} cells hold something else, greatest gap in warmth ${(t * 192).toFixed(1)} C, plants ${S.plants.plantStats(a.ext.plants).plants} and ${S.plants.plantStats(r.ext.plants).plants}`);
