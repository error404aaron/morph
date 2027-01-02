// Random tools, weather and switches on a live run; beside it a copy taken through a save file at random moments gets the same inputs. Reports the first
// difference, any lost water or nutrient, any negative store. Usage: node fuzz.mjs <bundle> <from seed> <to seed> [ticks]
const [lib, s0, s1, T = '1600'] = process.argv.slice(2);
const S = await import(lib), { env, plants, fluid } = S;
const ids = S.WEATHER_SCENES.map((s) => s.id); let bad = 0, runs = 0;
for (let seed = +s0; seed < +s1; seed++) {
  const id = ids[seed % ids.length], w = S.getExperiment(id).build(seed), r = S.seedState(seed * 7919 + 5), n = (k) => S.nextInt(r, k);
  let copy = null, note = '', since = 0; const log = [];
  const act = (inp) => { const i = { ...inp, t: w.tick }; log.push(i); S.applyInput(w, i); if (copy) S.applyInput(copy, i); };
  const base = S.cloneWorld(w);
  for (let t = 0; t < +T && !note; t++) {
    if (n(14) === 0) {
      const x = n(128), y = n(176), q = n(6), k = n(14);
      if (k < 2) act({ k: 'sow', kin: n(7), x, y });
      else if (k < 5) act({ k: 'pour', what: ['water', 'oil', 'ice', 'steam', 'snow'][n(5)], x, y, r: q });
      else if (k < 9) act({ k: 'brush', tool: ['draw', 'erase', 'cut', 'heat', 'cool', 'push'][n(6)], mat: 1 + n(6), gene: 0, x, y, r: q, dx: n(3) - 1, dy: n(3) - 1 });
      else if (k < 13) { const key = ['rule', 'rule', 'mode', 'wind', 'warm', 'hour', 'season'][n(7)]; act({ k: 'env', key, value: { rule: (n(2) ? -1 : 1) * (1 << n(8)), mode: n(4), wind: n(4) === 0 ? 999 : n(600) - 300, warm: n(400) - 200, hour: n(3600), season: n(4) }[key] }); }
      else if (n(4) === 0) act({ k: 'param', key: n(2) ? 'gy' : 'gx', value: n(3) - 1 });
    }
    if (!copy || n(300) === 0) { if (t > 20) { copy = S.parseSave(JSON.parse(JSON.stringify(S.makeSave('x', id, seed, w, w, [])))).current; since = t; } }
    S.step(w); if (copy) S.step(copy);
    const e = w.ext.env, f = w.ext.fluid, p = w.ext.plants;
    if (copy && S.hashWorld(copy) !== S.hashWorld(w)) note = `loaded copy differs at ${t}, ${t - since} ticks after the save; switches ${e.rules}, wind ${e.wind}`;
    if (t % 50 === 49 && !note) {
      if (plants.waterTotal(w) !== f.added) note = `water ${plants.waterTotal(w) - f.added} at ${t}`;
      else if (plants.nutrientTotal(p) !== p.given) note = `nutrients ${plants.nutrientTotal(p) - p.given} at ${t}`;
      else if (e.hum < 0 || e.sky < 0 || e.snow.some((v) => v < 0) || f.liq.some((v) => v < 0) || e.dm.subarray(0, e.n).some((v) => v < 0)) note = `negative store at ${t}: hum ${e.hum} sky ${e.sky}`;
    }
  }
  if (!note && S.hashWorld(S.replayLog(base, log, w.tick)) !== S.hashWorld(w)) note = 'replay differs';
  runs++; if (note) { bad++; console.log(`seed ${seed} ${id}: ${note}`); }
}
console.log(`${lib.split('/').pop()}: ${runs} runs, ${bad} with a fault`);
