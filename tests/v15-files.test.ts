import { describe, expect, it } from 'vitest';
import { checkInput, checkLog, checkWorld } from '../src/sim/check';
import { AUTOS, bootStart, FAILS, rotate, STEP_MS, sumOf, whole } from '../src/app/recovery';
import { fileName, readWorldFile, unpack } from '../src/app/files';
import { encodeSave, makeSave } from '../src/sim/serialize';
import { Engine } from '../src/sim/engine';
import { hashWorld } from '../src/sim/hash';
import v1 from './fixtures-v1-saves.json';

const played = (): Engine => { const e = new Engine('valley', 4); for (let t = 0; t < 120; t++) { if (t % 20 === 0) { e.queue({ k: 'brush', tool: 'draw', mat: 1, x: 40, y: 60, r: 2 }); e.queue({ k: 'pour', what: 'snow', x: 50, y: 60, r: 2 }); e.queue({ k: 'env', key: 'wind', value: 90 }); e.queue({ k: 'sow', kin: 2, x: 60, y: 80 }); e.queue({ k: 'param', key: 'gx', value: 0 }); } e.tick(); } return e; };
const gz = async (o: unknown): Promise<Uint8Array> => new Uint8Array(await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());

describe('v15.6 files', () => {
  it('a played world goes out and comes back whole, and replays', async () => { const e = played(), s = await readWorldFile(await encodeSave(makeSave('V', 'valley', 4, e.world, e.base, e.log))); expect(hashWorld(s.current)).toBe(e.hash()); const b = Engine.fromWorlds('valley', 4, s.current, s.base, s.log); expect(hashWorld(b.replay())).toBe(e.hash()); });
  it('every entry the app writes passes, and is the same entry', () => { const log = played().log; expect(checkLog(JSON.parse(JSON.stringify(log)))).toEqual(JSON.parse(JSON.stringify(log))); });
  it('entries the app could not have written are turned away', () => {
    for (const b of [null, 3, {}, { k: 'brush', t: -1 }, { k: 'brush', t: 1, tool: 'draw', x: NaN, y: 1, r: 1 }, { k: 'brush', t: 1, tool: '__proto__', x: 1, y: 1, r: 1 }, { k: 'brush', t: 1, tool: 'draw', mat: 77, x: 1, y: 1, r: 1 }, { k: 'pour', t: 1, what: 'lava', x: 1, y: 1, r: 1 }, { k: 'sow', t: 1, kin: 9, x: 1, y: 1 }, { k: 'param', t: 1, key: 'constructor', value: 1 }, { k: 'env', t: 1, key: 'rule', value: '1' }, { k: 'rules', t: 1, rules: [{}] }, { k: 'x', t: 1 }]) expect(checkInput(b)).toBeNull();
    expect(() => checkLog([{ k: 'param', t: 9, key: 'gx', value: 1 }, { k: 'param', t: 3, key: 'gx', value: 1 }])).toThrow(/damaged/); expect(() => checkLog('x')).toThrow(/damaged/);
  });
  it('a world with a value no rule can meet is turned away', () => { const w = played().world; checkWorld(w); w.temp[9] = NaN; expect(() => checkWorld(w)).toThrow(/warmth/); w.temp[9] = 0.1; w.type[9] = 99; expect(() => checkWorld(w)).toThrow(/matter/); w.type[9] = 0; w.ext!.fluid!.liq[500] = -5; expect(() => checkWorld(w)).toThrow(/water/); w.ext!.fluid!.liq[500] = 0; w.ext!.plants!.kin[0] = 99; expect(() => checkWorld(w)).toThrow(/plants/); });
  it('saves of v1 open as files', async () => { const list = Object.values(v1 as Record<string, unknown>).filter((x) => x && typeof x === 'object' && (x as { format?: string }).format); for (const s of list) expect((await readWorldFile(await gz(s))).current.tick).toBeGreaterThanOrEqual(0); });
  it('a small file that unpacks without end is stopped', async () => { const b = await gz('0'.repeat(3 << 20)); await expect(unpack(b, 1 << 20)).rejects.toThrow(/too large/); await expect(unpack(new Uint8Array([1, 2, 3]))).rejects.toThrow(/not a MORPH/); });
  it('names are plain', () => { expect(fileName('Crème & Co/..\\x', 12)).toBe('MORPH-Creme-Cox-12.morph'); expect(fileName('***', 1)).toBe('MORPH-World-1.morph'); });
});

describe('v15.7 recovery', () => {
  it('safe mode after two failed starts in a row, not before, not after an update, an hour or a good start', () => {
    let raw: string | null = null, t = 1e6; const go = (v = '1'): boolean => { const b = bootStart(raw, (t += 1000), v); raw = JSON.stringify(b.note); return b.safe; };
    for (let i = 0; i < FAILS; i++) expect(go()).toBe(false); expect(go()).toBe(true); expect(go('2')).toBe(false); raw = ''; expect(go()).toBe(false); go(); expect(go()).toBe(true); t += 4e6; expect(go()).toBe(false); raw = '{{'; expect(go()).toBe(false);
  });
  it('three autosaves lie minutes apart, whatever happens the newest is there, and none is older than it says', () => {
    const at = new Map<string, { id: string; createdAt: string; bytes: Uint8Array }>();
    for (let s = 0; s < 3600; s += 15) { for (const r of rotate({ id: AUTOS[0], createdAt: new Date(1e12 + s * 1000).toISOString(), bytes: new Uint8Array([s & 255]) }, AUTOS.map((i) => at.get(i)))) at.set(r.id, r);
      const age = AUTOS.map((i) => (at.get(i) ? (1e12 + s * 1000 - Date.parse(at.get(i)!.createdAt)) / 1000 : -1)); expect(age[0]).toBe(0); if (s > 1200) { expect(age[1]).toBeGreaterThan(0); expect(age[1]).toBeLessThanOrEqual(STEP_MS[0] / 1000 + 30); expect(age[2]).toBeGreaterThan(age[1]); expect(age[2]).toBeLessThan(900); } }
  });
  it('one changed byte is seen', () => { const b = new Uint8Array(5000).map((_, i) => i * 7); const r = { id: 'a', createdAt: '', bytes: b, sum: sumOf(b) }; expect(whole(r)).toBe(true); b[4000] ^= 1; expect(whole(r)).toBe(false); expect(whole({ ...r, sum: undefined })).toBe(true); });
});
