import { describe, it, expect } from 'vitest';
import { Engine, replayLog } from '../src/sim/engine';
import { makeSave, encodeSave, decodeSave, parseSave, snapshot, restore } from '../src/sim/serialize';
import { hashWorld } from '../src/sim/hash';
import { step } from '../src/sim/step';
import { M } from '../src/sim/materials';

function drive(e: Engine, ticks: number, salt = 0) {
  for (let t = 0; t < ticks; t++) {
    const k = e.world.tick + salt;
    if (k % 37 === 0) e.queue({ k: 'brush', tool: 'draw', mat: M.MESH, x: 20 + (k % 80), y: 60, r: 2 });
    if (k % 53 === 0) e.queue({ k: 'brush', tool: 'cut', x: 64, y: 148, r: 3 });
    if (k % 71 === 0) e.queue({ k: 'brush', tool: 'heat', x: 40, y: 140, r: 4 });
    if (k % 97 === 0) e.queue({ k: 'brush', tool: 'push', x: 64, y: 80, r: 5, dx: -1, dy: 0 });
    e.tick();
  }
}

describe('save / restore', () => {
  it('snapshot round-trips bit-exactly', () => {
    const e = new Engine('selection-pressure', 3);
    drive(e, 200);
    const w2 = restore(JSON.parse(JSON.stringify(snapshot(e.world))));
    expect(hashWorld(w2)).toBe(e.hash());
  });

  it('save -> gzip -> load -> continue equals an uninterrupted run', async () => {
    const live = new Engine('healing-bridge', 8);
    drive(live, 300);
    const bytes = await encodeSave(makeSave('slot', live.experimentId, live.seed, live.world, live.base, live.log));
    expect(bytes.byteLength).toBeLessThan(400_000);
    const loaded = await decodeSave(bytes);
    const resumed = Engine.fromWorlds(loaded.experimentId, loaded.seed, loaded.current, loaded.base, loaded.log);
    drive(live, 400, 5);
    drive(resumed, 400, 5);
    expect(resumed.hash()).toBe(live.hash());
    expect(resumed.world.tick).toBe(700);
  });

  it('replay of base + input log reproduces the live hash', () => {
    const e = new Engine('fire-lattice', 2);
    drive(e, 500);
    e.queue({ k: 'param', key: 'gy', value: -1 });
    drive(e, 100);
    const replayed = e.replay();
    expect(hashWorld(replayed)).toBe(e.hash());
  });

  it('replay also works from a restored save (base kept in the file)', async () => {
    const e = new Engine('replicator-soup', 6);
    drive(e, 250);
    const loaded = await decodeSave(await encodeSave(makeSave('s', e.experimentId, e.seed, e.world, e.base, e.log)));
    expect(hashWorld(replayLog(loaded.base, loaded.log, loaded.current.tick))).toBe(loaded.hash);
  });

  it('a different input log does not reproduce the hash', () => {
    const e = new Engine('avalanche', 2);
    drive(e, 200);
    e.queue({ k: 'brush', tool: 'draw', mat: M.WALL, x: 64, y: 30, r: 3 });
    drive(e, 5);
    const log = e.log.filter((i) => !(i.k === 'brush' && i.mat === M.WALL));
    expect(log.length).toBe(e.log.length - 1);
    expect(hashWorld(replayLog(e.base, log, e.world.tick))).not.toBe(e.hash());
  });

  it('rejects unknown versions, foreign files and corruption', async () => {
    const e = new Engine('avalanche', 1);
    drive(e, 10);
    const save = makeSave('s', e.experimentId, e.seed, e.world, e.base, e.log);
    expect(() => parseSave({ ...save, version: 2 })).toThrow(/Unsupported save version 2/);
    expect(() => parseSave({ hello: 1 })).toThrow(/Not a MORPH save/);
    expect(() => parseSave({ ...save, hash: 'deadbeef' })).toThrow(/hash mismatch/);
    expect(() => parseSave({ ...save, current: { ...save.current, type: 'AAAA' } })).toThrow(/wrong size/);
    await expect(decodeSave(new Uint8Array([1, 2, 3]))).rejects.toThrow(/corrupt/);
  });

  it('inputs flushed while paused are part of the replay', () => {
    const e = new Engine('crystal-garden', 4);
    drive(e, 20);
    e.queue({ k: 'brush', tool: 'draw', mat: M.CRYSTAL, gene: 2, x: 30, y: 30, r: 1 });
    e.flush(); // paused edit
    expect(hashWorld(e.replay())).toBe(e.hash());
    step(e.world);
  });
});
