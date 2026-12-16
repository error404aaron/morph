import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { Engine } from '../src/sim/engine';
import { decodeSave } from '../src/sim/serialize';
import { Camera, fitRect, pointToCell } from '../src/render/camera';
import { QualityController, AUTO_START } from '../src/render/quality';
import { Particles } from '../src/render/particles';

describe('v1 save compatibility', () => {
  const fx = JSON.parse(readFileSync(new URL('./fixtures-v1-saves.json', import.meta.url), 'utf8'));
  for (const f of fx.fixtures) {
    it(`loads the v1.0.0 save of ${f.id} and continues bit-exactly`, async () => {
      const s = await decodeSave(new Uint8Array(Buffer.from(f.b64, 'base64')));
      const e = Engine.fromWorlds(s.experimentId, s.seed, s.current, s.base, s.log);
      expect(e.hash()).toBe(f.hashAtSave);
      for (let t = 0; t < 600; t++) e.tick();
      expect(e.world.tick).toBe(f.tickAfter);
      expect(e.hash()).toBe(f.hashAfter600);
    });
  }
});

describe('camera', () => {
  const fit = fitRect(128, 176, 390, 844, 60, 200);
  it('zoom 1 view equals the v1 fitted rect', () => {
    const c = new Camera(128, 176);
    expect(c.view(fit)).toEqual(fit);
  });
  it('zoomAt keeps the anchor point under the same screen position', () => {
    const c = new Camera(128, 176);
    const before = c.view(fit);
    const gx = 40, gy = 70;
    const sx = before.x + gx * before.scale, sy = before.y + gy * before.scale;
    c.zoomAt(3, gx, gy, true);
    const v = c.view(fit);
    expect(v.x + gx * v.scale).toBeCloseTo(sx, 6);
    expect(v.y + gy * v.scale).toBeCloseTo(sy, 6);
    expect(pointToCell(v, 128, 176, sx, sy)).toEqual({ x: 40, y: 70 });
  });
  it('clamps zoom and keeps the grid covering the play area', () => {
    const c = new Camera(128, 176);
    c.zoomAt(100, 0, 0, true);
    expect(c.zoom).toBe(8);
    const v = c.view(fit);
    expect(v.x).toBeLessThanOrEqual(fit.x + 1e-9);
    expect(v.y).toBeLessThanOrEqual(fit.y + 1e-9);
    expect(v.x + v.w).toBeGreaterThanOrEqual(fit.x + fit.w - 1e-9);
    c.pan(-1e6, -1e6, true);
    const v2 = c.view(fit);
    expect(v2.x + v2.w).toBeGreaterThanOrEqual(fit.x + fit.w - 1e-9);
    c.reset();
    for (let i = 0; i < 200; i++) c.update(16.7);
    expect(c.zoom).toBe(1);
    expect(c.view(fit)).toEqual(fit);
  });
});

describe('adaptive quality', () => {
  it('steps down when frames miss 60 Hz and back up once stable, without oscillating', () => {
    const q = new QualityController();
    expect(q.level).toBe(AUTO_START);
    let now = 0;
    const run = (ms: number, frames: number) => {
      for (let i = 0; i < frames; i++) {
        now += ms;
        q.sample(ms, now);
      }
    };
    run(16.7, 300);
    expect(q.level).toBe(AUTO_START);
    run(33.3, 45); // about one evaluation window (1.5 s) of missed frames: one step down
    expect(q.level).toBe(AUTO_START - 1);
    run(16.7, 600); // ~10 s stable: upgrade is blocked for 30 s after a failure
    expect(q.level).toBe(AUTO_START - 1);
    run(16.7, 1500); // > 30 s later
    expect(q.level).toBe(AUTO_START);
    for (let k = 0; k < 20; k++) {
      run(16.7, 19);
      run(500, 1); // an isolated GC hitch (5% of frames) is not a reason to drop quality
    }
    expect(q.level).toBe(AUTO_START);
    run(150, 15); // sustained very slow frames are measured, not ignored: one step down within ~2 s
    expect(q.level).toBe(AUTO_START - 1);
    run(5000, 1); // a tab switch is ignored
    expect(q.level).toBe(AUTO_START - 1);
  });
  it('manual modes are fixed', () => {
    const q = new QualityController();
    q.setMode(3);
    for (let i = 0; i < 500; i++) q.sample(40, i * 40);
    expect(q.level).toBe(3);
  });
});

describe('particles', () => {
  it('respect the cap and expire', () => {
    const p = new Particles();
    p.cap = 50;
    p.burst(10, 10, 200, 5, 0.5, 1, 1, 1, 0.5);
    expect(p.count).toBe(50);
    p.update(0.6, 0, 1);
    expect(p.count).toBe(0);
  });
});
