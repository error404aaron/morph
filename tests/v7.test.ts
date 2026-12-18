import { describe, it, expect } from 'vitest';
import { QualityController, AUTO_START, SCALES } from '../src/render/quality';
import { microMeshes, orientOutward, CULLABLE } from '../src/engine/geometry';

/** Feed `ms` of frames at a fixed interval; returns the time reached. */
function run(q: QualityController, t: number, ms: number, frame: number): number {
  const end = t + ms;
  for (; t < end; t += frame) q.sample(frame, t);
  return t;
}

describe('v7 adaptive quality (fine mode)', () => {
  it('steps resolution down before giving up a level, then a level', () => {
    const q = new QualityController();
    q.fine = true;
    let t = run(q, 0, 3000, 16.7);
    expect([q.level, q.scale]).toEqual([AUTO_START, 1]);
    t = run(q, t, 3000, 30);
    expect(q.level).toBe(AUTO_START);
    expect(q.scale).toBe(SCALES[1]);
    t = run(q, t, 3000, 30);
    expect(q.scale).toBe(SCALES[2]);
    t = run(q, t, 3000, 30);
    expect([q.level, q.scale]).toEqual([AUTO_START - 1, 1]);
  });

  it('climbs back through the resolution steps when frames are fast', () => {
    const q = new QualityController();
    q.fine = true;
    let t = run(q, 0, 12000, 30); // High 1 -> 0.9 -> 0.8 -> Medium
    expect(q.level).toBe(AUTO_START - 1);
    t = run(q, t, 60000, 16.7); // fast for a minute (past the 30 s retry block)
    expect([q.level, q.scale]).toEqual([AUTO_START, 1]);
  });

  it('holds a thermal drop and does not flap', () => {
    const q = new QualityController();
    q.fine = true;
    let t = run(q, 0, 70000, 16.7); // steady at High for over a minute
    t = run(q, t, 2000, 30); // then slows: judged sustained (thermal)
    expect(q.thermal).toBe(true);
    expect(q.scale).toBe(SCALES[1]);
    const at = t;
    t = run(q, t, 60000, 16.7); // fast again, but the hold keeps the lower step
    expect(q.scale).toBe(SCALES[1]);
    t = run(q, t, 90000, 16.7);
    expect(t - at).toBeGreaterThan(120000);
    expect(q.scale).toBe(1);
    expect(q.changes.some((c) => c.thermal)).toBe(true);
  });

  it('is off by default: the v2-v6 ladder is unchanged', () => {
    const q = new QualityController();
    run(q, 0, 3000, 30);
    expect([q.level, q.scale]).toEqual([AUTO_START - 1, 1]);
  });
});

describe('v7 micro meshes', () => {
  it('reorients only by adding vertex copies: every triangle of a cullable mesh faces outward', () => {
    microMeshes().forEach((m0, k) => {
      if (!CULLABLE[k]) return;
      const m = orientOutward(m0);
      const n0 = m0.pos.length / 3;
      for (let i = 0; i < m0.pos.length; i++) expect(m.pos[i]).toBe(m0.pos[i]);
      let cx = 0, cy = 0, cz = 0;
      for (let i = 0; i < n0; i++) { cx += m0.pos[i * 3] / n0; cy += m0.pos[i * 3 + 1] / n0; cz += m0.pos[i * 3 + 2] / n0; }
      for (let t = 0; t < m.idx.length; t += 3) {
        const [a, b, c] = [0, 1, 2].map((j) => m.idx[t + j] * 3);
        const u = [m.pos[b] - m.pos[a], m.pos[b + 1] - m.pos[a + 1], m.pos[b + 2] - m.pos[a + 2]];
        const v = [m.pos[c] - m.pos[a], m.pos[c + 1] - m.pos[a + 1], m.pos[c + 2] - m.pos[a + 2]];
        const nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const o = [(m.pos[a] + m.pos[b] + m.pos[c]) / 3 - cx, (m.pos[a + 1] + m.pos[b + 1] + m.pos[c + 1]) / 3 - cy, (m.pos[a + 2] + m.pos[b + 2] + m.pos[c + 2]) / 3 - cz];
        expect(nn[0] * o[0] + nn[1] * o[1] + nn[2] * o[2]).toBeGreaterThanOrEqual(0);
      }
    });
  });
});
