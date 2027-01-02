/** What the v13 review taught, for v14: a saved world is compared with the one that was never copied, and each scene replays from its first tick. */
import { describe, expect, it } from 'vitest';
import { Engine } from '../src/sim/engine';
import { getExperiment } from '../src/sim/experiments';
import { step } from '../src/sim/step';
import { applyInput, type Input } from '../src/sim/inputs';
import { hashWorld } from '../src/sim/hash';
import { makeSave, parseSave } from '../src/sim/serialize';
import { LIFE_SCENES } from '../src/sim/scenes14';
import { M } from '../src/sim/materials';
import { LV } from '../src/sim/life';
import { PR, PS } from '../src/sim/plants';
import { nutrientTotal, waterTotal } from '../src/sim/plants';
import type { World } from '../src/sim/world';

const run = (w: World, n: number): void => { for (let i = 0; i < n; i++) step(w); };
const reopened = (w: World, id: string): World => parseSave(JSON.parse(JSON.stringify(makeSave('x', id, 1, w, w, [])))).current;
const does = (w: World, i: object): void => applyInput(w, { t: 0, ...i } as Input);
const ids = LIFE_SCENES.map((s) => s.id);

describe('v14: the run itself, not a copy of it', () => {
  it.each(ids)('%s: untouched, the replay is the run from the very first tick', (id) => {
    const e = new Engine(id, 1); for (const t of [1, 2, 3, 4, 100]) { while (e.world.tick < t) e.tick(); expect(hashWorld(e.replay()), `tick ${t}`).toBe(e.hash()); }
  }, 60000);
  it.each(ids)('%s: with any one part off, and after the hand has been at it, a saved world goes on as the one that was not', (id) => {
    const a = getExperiment(id).build(1); run(a, 150);
    for (const [k, v] of Object.entries(LV)) {
      a.ext!.life!.rules &= ~v; does(a, { k: 'brush', tool: 'cut', x: 50, y: 120, r: 3 }); does(a, { k: 'brush', tool: 'draw', mat: M.WALL, x: 70, y: 90, r: 2 }); run(a, 7);
      const b = reopened(a, id); run(a, 20); run(b, 20); expect(hashWorld(b), `${k} off`).toBe(hashWorld(a)); a.ext!.life!.rules |= v; run(a, 10);
    }
    expect(waterTotal(a)).toBe(a.ext!.fluid!.added);
  }, 60000);
  it('strikes: saved at any tick of a storm, with and without plants', () => {
    for (const id of ['longday', 'dunes', 'valley']) { const a = getExperiment(id).build(2); run(a, 600); does(a, { k: 'env', key: 'bolts', value: 2 }); for (let q = 0; q < 12; q++) { if (q % 3 === 0) does(a, { k: 'env', key: 'bolts', value: 20 + q * 7 }); run(a, 11 + q); const b = reopened(a, id); run(a, 23); run(b, 23); expect(hashWorld(b), `${id} ${q}`).toBe(hashWorld(a)); } }
  }, 90000);
});

describe('v14: a rare kind of plant', () => {
  it('the last of its kind leaves a seed when it dies, out of what it held; with the rule off it is gone', () => {
    for (const on of [true, false]) {
      const w = getExperiment('longday').build(1), p = w.ext!.plants!; if (!on) p.rules &= ~PR.rare; run(w, 400); let k = -1; for (let i = 0; i < p.st.length && k < 0; i++) if (p.st[i] === PS.GROWING) k = i;
      const kin = p.kin[k]; for (let i = 0; i < p.n; i++) if (p.kin[p.who[i]] === kin) p.ill[i] = 255; for (let i = 0; i < p.st.length; i++) if (p.st[i] === PS.SEED && p.kin[i] === kin) { p.given -= p.sn[i]; w.ext!.fluid!.added -= p.sw[i]; p.sn[i] = p.sw[i] = 0; p.st[i] = PS.NONE; }
      run(w, 8); let seeds = 0, plants = 0; for (let i = 0; i < p.st.length; i++) if (p.kin[i] === kin) { if (p.st[i] === PS.SEED) seeds++; if (p.st[i] === PS.GROWING) plants++; }
      expect([seeds, plants]).toEqual([on ? 1 : 0, 0]); expect(waterTotal(w)).toBe(w.ext!.fluid!.added); expect(nutrientTotal(p)).toBe(p.given);
    }
  });
  it('the last seeds of a kind keep, others do not', () => {
    const w = getExperiment('meadow').build(1), p = w.ext!.plants!; run(w, 40); let n = 0; for (let i = 0; i < p.st.length; i++) { if (p.st[i] === PS.GROWING) continue; if (n < 12) { if (p.st[i] === PS.NONE) { p.st[i] = PS.SEED; p.sx[i] = 60 * 64; p.sy[i] = 30 * 64; p.sw[i] = p.sn[i] = p.ss[i] = 0; } p.kin[i] = n < 3 ? 4 : 5; p.wait[i] = 60000; n++; } }
    run(w, 8); const left = [4, 5].map((kin) => { let c = 0; for (let i = 0; i < p.st.length; i++) if (p.st[i] === PS.SEED && p.kin[i] === kin) c++; return c; }); expect(left[0]).toBe(3); expect(left[1]).toBeLessThanOrEqual(5);
  });
});
