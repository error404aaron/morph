import { describe, expect, it } from 'vitest';
import { buildRecipe, cellsOf, checkRecipe, closeLayers, emptyRecipe, LAYER, MAX_OPS, stamp, type Op, type Recipe } from '../src/sim/recipe';
import { EXPERIMENTS, getExperiment, setCustom, WET_SCENES } from '../src/sim/experiments';
import { LIFE_SCENES } from '../src/sim/scenes14';
import { PLANT_SCENES } from '../src/sim/scenes12';
import { WEATHER_SCENES } from '../src/sim/scenes13';
import { hashWorld } from '../src/sim/hash';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';
import { Engine } from '../src/sim/engine';
import { nextInt, seedState } from '../src/sim/rng';
import { nutrientTotal, waterTotal } from '../src/sim/plants';
import { boundTotal, webNutrients } from '../src/sim/life';
import { decodeSave, encodeSave, makeSave } from '../src/sim/serialize';
import type { World } from '../src/sim/world';

const start = (id: string, seed: number): World => getExperiment(id).build(seed);
const op = (s: Op['s'], w: Op['w'], xy: number[], r = 0, solid = true): Op => ({ s, w, r, solid, xy });
const exact = (w: World): void => { const e = w.ext; if (!e?.fluid) return; expect(waterTotal(w)).toBe(e.fluid.added); if (e.plants) expect(nutrientTotal(e.plants) + (e.life ? webNutrients(e.life) : 0)).toBe(e.plants.given); if (e.life) expect(boundTotal(e.life)).toBe(e.life.bound); };
const garden = (): Recipe => ({ ...emptyRecipe(7), name: 'Garden', layers: 15, ops: [op('box', { soil: 1 }, [2, 130, 125, 173]), op('oval', { e: 1 }, [70, 120, 110, 146]), op('box', { p: 'water' }, [74, 134, 106, 142]), op('path', { s: 3 }, [10, 128, 60, 128]), op('box', { m: M.WALL }, [20, 90, 44, 128], 1, false)], sky: { mode: 2, hour: 14, season: 1, wind: 60, warm: 0, rules: 255, bolts: 1 }, life: { rules: 255, custom: [] } });

describe('v15.5 scene editor', () => {
  it('shapes cover the cells they should, and never the walls of the box', () => {
    const w = buildRecipe(emptyRecipe(1), 1, start), n = (o: Op): number => cellsOf(w, o).length;
    expect(n(op('box', { m: 1 }, [10, 10, 19, 14]))).toBe(50); expect(n(op('box', { m: 1 }, [19, 14, 10, 10]))).toBe(50); expect(n(op('box', { m: 1 }, [10, 10, 19, 14], 0, false))).toBe(26);
    expect(n(op('path', { m: 1 }, [10, 10, 20, 10]))).toBe(11); const oval = n(op('oval', { m: 1 }, [20, 20, 60, 40])); expect(oval).toBeGreaterThan(600); expect(oval).toBeLessThan(700);
    for (const c of cellsOf(w, op('box', { m: 1 }, [-20, -20, 500, 500], 3))) { const x = c % w.w, y = (c / w.w) | 0; expect(x > 0 && y > 0 && x < w.w - 1 && y < w.h - 1).toBe(true); }
    stamp(w, op('box', { m: M.WALL }, [30, 30, 50, 50], 0, false)); expect(n(op('fill', { m: 1 }, [40, 40]))).toBe(19 * 19); expect(n(op('fill', { m: 1 }, [0, 0]))).toBe(0);
  });
  it('the same list and seed give the same world, which runs exactly and replays', () => {
    const r = garden(), a = buildRecipe(r, 7, start), b = buildRecipe(checkRecipe(JSON.parse(JSON.stringify(r)))!, 7, start); expect(hashWorld(a)).toBe(hashWorld(b)); exact(a);
    setCustom(r.name, (s) => buildRecipe(r, s, start)); const e = new Engine('custom', 7); for (let i = 0; i < 500; i++) e.tick(); expect(hashWorld(e.replay())).toBe(e.hash()); exact(e.world); expect(e.world.ext!.env!.hold).toBe(60);
  });
  it('any scene can be the start, and any strokes on it lose nothing', () => {
    const q = seedState(5), R = (n: number): number => nextInt(q, n);
    for (const s of [...EXPERIMENTS, ...WET_SCENES, ...PLANT_SCENES, ...WEATHER_SCENES, ...LIFE_SCENES]) {
      const whats: Op['w'][] = [{ m: 1 + R(6) }, { soil: 1 }, { p: (['water', 'oil', 'ice', 'steam', 'snow'] as const)[R(5)] }, { s: R(6) }, { e: 1 }, { e: 1 }, { m: M.WALL }];
      const r: Recipe = { ...emptyRecipe(3), base: s.id, layers: R(16), ops: whats.map((w) => op((['path', 'box', 'oval', 'fill'] as const)[R(4)], w, [R(140) - 5, R(190) - 5, R(140) - 5, R(190) - 5], R(4), R(2) === 1)) };
      const w = buildRecipe(r, 3, start); exact(w); for (let i = 0; i < 40; i++) step(w); exact(w);
    }
  }, 60000);
  it('layers bring what they stand on', () => { expect(closeLayers(LAYER.plants)).toBe(3); expect(closeLayers(0)).toBe(0); expect(closeLayers(LAYER.weather | LAYER.structure)).toBe(13); });
  it('a list that is not one is turned away', () => {
    const g = garden(), bad: unknown[] = [null, 5, {}, { ...g, v: 2 }, { ...g, seed: -1 }, { ...g, gx: 3 }, { ...g, ops: new Array(MAX_OPS + 1).fill(g.ops[0]) }, { ...g, ops: [{ ...g.ops[0], r: 99 }] }, { ...g, ops: [{ ...g.ops[0], xy: [1] }] }, { ...g, ops: [{ ...g.ops[0], xy: [1, NaN] }] }, { ...g, ops: [{ ...g.ops[0], w: { m: 9 } }] }, { ...g, ops: [{ ...g.ops[0], w: null }] }, { ...g, sky: { ...g.sky!, mode: 7 } }, { ...g, life: { rules: 1, custom: [{ a: 99 }] } }];
    for (const b of bad) expect(checkRecipe(b)).toBeNull(); expect(checkRecipe(g)).toEqual(g);
  });
  it('twenty strokes build quickly and keep small', async () => {
    const r = { ...garden(), ops: [...garden().ops, ...garden().ops, ...garden().ops, ...garden().ops] }; buildRecipe(r, 1, start); const t = performance.now(), w = buildRecipe(r, 1, start), ms = performance.now() - t; const b = await encodeSave({ ...makeSave('x', 'custom', 1, w, w, []), scene: r }); console.log('build', ms.toFixed(1), 'ms, recipe', JSON.stringify(r).length, 'bytes, as a save', b.length); expect(ms).toBeLessThan(400); expect(JSON.stringify(r).length).toBeLessThan(10240); expect(checkRecipe((await decodeSave(b)).scene)).toEqual(r);
  });
});
