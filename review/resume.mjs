// For each weather scene and each switch setting: run to T, save, load, and go on beside the run that was never saved. Any difference is a resume fault.
import * as S from '/home/claude/rv/v13.mjs';
const EV = S.env.EV, bits = Object.entries(EV);
const cfgs = [['all on', []], ...bits.map(([k, b]) => [k + ' off', [['rule', -b]]]), ...bits.map(([k, b]) => ['only ' + k, [['rule', -(255 & ~b)]]]), ['wind off, rain forced', [['rule', -1], ['mode', 2]]], ['snow off, snow forced, cold', [['rule', -4], ['mode', 3], ['warm', -130]]]];
const scenes = (process.argv[2] ?? S.WEATHER_SCENES.map((s) => s.id).join()).split(',');
let bad = 0;
for (const id of scenes) for (const [name, set] of cfgs) for (const at of [0, 600]) {
  const a = S.getExperiment(id).build(3);
  for (let i = 0; i < at; i++) S.step(a);
  for (const [key, value] of set) S.applyInput(a, { k: 'env', key, value, t: a.tick });
  for (let i = 0; i < 1000; i++) S.step(a);
  const out = [];
  for (let p = 0; p < 4; p++) {
    const b = S.parseSave(JSON.parse(JSON.stringify(S.makeSave('x', id, 3, a, a, [])))).current, c = S.cloneWorld(a);
    const live = a; // the run itself goes on below; compare the loaded copy with it step by step
    let first = -1; const keep = [];
    // step a real continuation of the live world: done on `a` itself for the last phase only
    if (p === 3) { for (let i = 0; i < 400; i++) { S.step(live); S.step(b); S.step(c); if (first < 0 && S.hashWorld(live) !== S.hashWorld(b)) first = i + 1; } out.push(first, S.hashWorld(c) === S.hashWorld(b) ? 'clone=load' : 'clone!=load'); }
    else S.step(a);
  }
  if (out[0] >= 0) { bad++; console.log(`${id} | ${name} | switched at ${at}: loaded run differs from the live one after ${out[0]} ticks (${out[1]})`); }
}
console.log('done, faults:', bad);
