import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { Governor, PACES, type Beat } from '../src/app/governor';
import { MODULES } from '../src/app/modules';
import { GpuCount, worldBytes } from '../src/app/memory';
import { checkAnswers, costs } from '../src/app/diagnostics';
import answers from '../src/app/answers.json';
import { Engine, LOG_HALF } from '../src/sim/engine';
import { PARTS, step, stepParts } from '../src/sim/step';
import { getExperiment } from '../src/sim/experiments';
import { hashWorld } from '../src/sim/hash';
import { applyInput } from '../src/sim/inputs';
import { encodeSave, makeSave, decodeSave } from '../src/sim/serialize';

describe('v15.1 one engine', () => {
  it('every layer of a world, every part of a step and every drawing layer stands in the list, with a file that exists, a budget and a way to switch it off', () => {
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(MODULES.length);
    for (const m of MODULES) { expect(existsSync(`src/${m.file}`), m.file).toBe(true); expect(m.what.length).toBeGreaterThan(20); expect(m.off.length).toBeGreaterThan(3); if (m.kind !== 'app') expect(m.budget).toBeGreaterThan(0); }
    const layers = [...readFileSync('src/sim/world.ts', 'utf8').match(/interface WorldExt \{([^}]*)\}/)![1].matchAll(/^\s+(\w+)\?:/gm)].map((x) => x[1]); expect(layers.length).toBe(5); for (const l of layers) expect(MODULES.some((m) => m.kind === 'world' && m.layer === l), l).toBe(true);
    for (const [k] of PARTS) if (k !== 'heat') expect(MODULES.some((m) => m.step === k), k).toBe(true);
    for (const f of readdirSync('src/engine').filter((f) => /1[1-4]\.ts$/.test(f))) expect(MODULES.some((m) => m.file === `engine/${f}`), f).toBe(true);
  });
  it('the measured step is the step', () => { for (const id of ['crystal-garden', 'valley', 'city', 'pond']) { const a = getExperiment(id).build(1), b = getExperiment(id).build(1); if (id === 'valley') for (const w of [a, b]) applyInput(w, { k: 'env', t: 0, key: 'bolts', value: 2 }); const ms = {}; for (let i = 0; i < 200; i++) { step(a); stepParts(b, () => 0, ms); } expect(hashWorld(b)).toBe(hashWorld(a)); } });
});

describe('v15.3 memory', () => {
  it('a world with every layer stays under 12 MB, and each layer is counted', () => { const w = getExperiment('city').build(1); applyInput(w, { k: 'env', t: 0, key: 'bolts', value: 1 }); const b = worldBytes(w), sum = Object.values(b).reduce((x, y) => x + y, 0); console.log(Object.entries(b).map(([k, v]) => `${k} ${(v / 1024).toFixed(0)} KB`).join(', '), 'in all', (sum / 1048576).toFixed(2), 'MB'); expect(Object.keys(b).sort()).toEqual(['env', 'fluid', 'life', 'matter', 'plants', 'strikes']); for (const v of Object.values(b)) expect(v).toBeGreaterThan(1e4); expect(sum).toBeLessThan(12 << 20); });
  it('a long record takes a new start, stays short, and the run still replays and saves', async () => {
    const e = new Engine('crystal-garden', 1); let most = 0; for (let t = 0; t < 1300; t++) { for (let k = 0; k < 60; k++) e.queue({ k: 'brush', tool: k & 1 ? 'draw' : 'erase', mat: 1, x: 10 + ((t + k) % 100), y: 20 + (t % 130), r: 1 }); e.tick(); most = Math.max(most, e.log.length); }
    expect(most).toBeLessThanOrEqual(2 * LOG_HALF + 60); expect(e.base.tick).toBeGreaterThan(0); expect(hashWorld(e.replay())).toBe(e.hash()); const b = await encodeSave(makeSave('x', 'crystal-garden', 1, e.world, e.base, e.log)), s = await decodeSave(b); console.log('78,000 entries: kept', e.log.length, 'save', (b.length / 1024).toFixed(0), 'KB'); expect(hashWorld(Engine.fromWorlds('crystal-garden', 1, s.current, s.base, s.log).replay())).toBe(e.hash()); expect(b.length).toBeLessThan(2 << 20);
  }, 60000);
  it('what the chip is asked for is counted, and given back', () => {
    const at: Record<number, object | null> = {}, gl = { TEXTURE_2D: 1, TEXTURE_2D_ARRAY: 2, TEXTURE_CUBE_MAP: 3, TEXTURE_BINDING_2D: 11, TEXTURE_BINDING_2D_ARRAY: 12, TEXTURE_BINDING_CUBE_MAP: 13, RENDERBUFFER_BINDING: 14, getParameter: (k: number) => at[k], texStorage2D() {}, texImage2D() {}, renderbufferStorage() {}, renderbufferStorageMultisample() {}, deleteTexture() {}, deleteRenderbuffer() {} } as unknown as WebGL2RenderingContext;
    const c = new GpuCount(gl), a = {}, b = {}; at[11] = a; gl.texStorage2D(1, 1, 0x8058, 100, 100); expect(c.bytes).toBe(40000); gl.texStorage2D(1, 1, 0x8058, 10, 10); expect(c.bytes).toBe(400); at[14] = b; gl.renderbufferStorageMultisample(0, 4, 0x8058, 10, 10); expect(c.bytes).toBe(2000); gl.deleteTexture(a as WebGLTexture); gl.deleteRenderbuffer(b as WebGLRenderbuffer); expect(c.bytes).toBe(0);
  });
});

/** A phone with a made-up clock: a tick costs `tick(t)` ms, drawing `draw(t)`; a frame is late when both together pass 16.7. */
const phone = (g: Governor, minutes: number, tick: (t: number) => number, draw: (t: number) => number): { at: number; pace: number }[] => {
  const log: { at: number; pace: number }[] = []; let t = 0, acc = 0; g.newScene(0);
  while (t < minutes * 60000) { let n = 0, dt = 16.67; for (let k = 0; k < 3; k++) { acc += dt * (k === 0 ? g.speed : 0); } while (acc >= 16.67 && n < 4) { acc -= 16.67; n++; } const work = n * tick(t) + draw(t); dt = Math.max(1, Math.ceil(work / 16.67)) * 16.67; acc += (dt - 16.67) * g.speed; t += dt; const b: Beat = { now: t, dt, simMs: n * tick(t), ticks: n, drawMs: draw(t), playing: true, busy: false, capped: false }; if (g.beat(b)) log.push({ at: t / 1000, pace: g.pace }); }
  return log;
};
describe('v15.4 governor', () => {
  it('a phone that keeps up is left alone', () => { const g = new Governor(); expect(phone(g, 10, () => 4, () => 6)).toEqual([]); expect(g.warm).toBe(false); });
  it('late frames that the picture causes are not its business', () => { const g = new Governor(); expect(phone(g, 5, () => 2, () => 25)).toEqual([]); });
  it('a world too heavy to step at full speed runs slower, in one or two changes, then quiet', () => { const g = new Governor(), log = phone(g, 20, () => 14, () => 5); expect(log.length).toBeGreaterThan(0); expect(log.length).toBeLessThanOrEqual(3); expect(g.speed).toBeLessThan(1); });
  it('a phone that slows by 40% over ten minutes: seen as warm, at most three changes', () => { const g = new Governor(), log = phone(g, 15, (t) => 9 * (1 + 0.4 * Math.min(1, t / 600000)), () => 5); expect(g.warm).toBe(true); expect(log.length).toBeLessThanOrEqual(3); });
  it('back to full speed once it is light again, not at once, and it does not swing', () => { const g = new Governor(), log = phone(g, 30, (t) => (t < 60000 || (t > 600000 && t < 660000) ? 15 : 3), () => 4); expect(log.at(-1)!.pace).toBe(0); expect(log.length).toBeLessThanOrEqual(8); const up = log.findIndex((x, i) => i > 0 && x.pace < log[i - 1].pace); expect(log[up].at).toBeGreaterThan(80); });
  it('switched off it does nothing; a new scene starts at full speed', () => { const g = new Governor(); g.on = false; expect(phone(g, 3, () => 15, () => 5)).toEqual([]); g.on = true; phone(g, 3, () => 15, () => 5); expect(g.pace).toBeGreaterThan(0); g.newScene(0); expect(g.speed).toBe(PACES[0]); });
  it('a still world rests after three seconds, and wakes at once', () => { const g = new Governor(); let drawn = 0; for (let t = 0; t < 10000; t += 16.67) if (!g.rests({ now: t, playing: false, busy: false })) drawn++; expect(drawn).toBeGreaterThan(200); expect(drawn).toBeLessThan(270); expect(g.rests({ now: 10001, playing: false, busy: true })).toBe(false); expect(g.rests({ now: 10002, playing: true, busy: false })).toBe(false); });
});

describe('v15.8 checks', () => {
  it('this machine gives the reference answers, and one that is planted wrong is found and named', async () => { const a = await checkAnswers(); expect(a.ok, a.text).toBe(true); const b = await checkAnswers({ pond: answers.hash.pond, valley: '00000000' }); expect(b.ok).toBe(false); expect(b.text).toMatch(/Living Valley/); }, 60000);
  it('costs are measured on a copy: the world is as it was', async () => { const w = getExperiment('city').build(1), h = hashWorld(w), c = await costs(w, 30); expect(hashWorld(w)).toBe(h); expect(c.total).toBeGreaterThan(0.05); expect(Object.keys(c.ms)).toEqual(PARTS.map((p) => p[0])); });
});
