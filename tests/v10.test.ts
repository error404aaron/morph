import { describe, it, expect } from 'vitest';
import { QualityController, AUTO_START, SCALES, SHED_STEPS } from '../src/render/quality';
import { FX10, FX10_ALL, FX10_ROWS, FX10_POST, FX10_SHED, SHED10, REL10, S10_DEF, fx10Defines, shFromFaces } from '../src/engine/fx10';
import { COMPOSITE_FS } from '../src/engine/shaders/passes';

function run(q: QualityController, t: number, ms: number, frame: number): number {
  const end = t + ms;
  for (; t < end; t += frame) q.sample(frame, t);
  return t;
}
const v10q = () => { const q = new QualityController(); q.fine = true; q.v8 = true; q.v10 = true; return q; };

describe('v10 switches', () => {
  it('compiles in no v10 code when every part is off', () => { expect(fx10Defines(0)).toBe(''); });
  it('defines exactly the parts that are on', () => {
    const d = fx10Defines(FX10.pbr | FX10.ssr);
    expect(d).toContain('#define V10_PBR 1'); expect(d).toContain('#define V10_SSR 1'); expect(d).not.toContain('V10_AO'); expect(d).not.toContain('V10_P3');
  });
  it('every part has its own menu row and bit', () => {
    expect(new Set(FX10_ROWS.map((r) => r.bit)).size).toBe(FX10_ROWS.length);
    if (REL10 >= 8) expect(FX10_ALL).toBe(Object.values(FX10).reduce((a, b) => a | b, 0) & ~FX10.lean); // lean is how, not what: no menu row
  });
  it('parts in the composite are never in the scene set', () => { expect(FX10_POST & (FX10.pbr | FX10.micro | FX10.ao | FX10.ssr | FX10.refr | FX10.taa)).toBe(0); });
});

describe('v10 adaptive pipeline', () => {
  it('gives up v10 parts first, then resolution, then a level', () => {
    const q = v10q();
    const seen: string[] = [];
    let t = run(q, 0, 3000, 16.7);
    for (let i = 0; i < 40; i++) { t = run(q, t, 500, 30); const s = `${q.level}/${q.scale}/${q.shed}`; if (seen[seen.length - 1] !== s) seen.push(s); }
    expect(seen.slice(0, 5)).toEqual(['2/1/0', '2/1/1', '2/1/2', `2/${SCALES[1]}/2`, `2/${SCALES[2]}/2`]);
    expect(SHED10.length).toBe(SHED_STEPS);
  });
  it('takes them back last, one at a time', () => {
    const q = v10q();
    let t = run(q, 0, 9000, 30);
    expect(q.shed).toBe(2); expect(q.scale).toBeLessThan(1);
    t = run(q, t, 200000, 16.7);
    expect([q.level, q.scale, q.shed]).toEqual([AUTO_START, 1, 0]);
    const order = q.changes.slice(-4).map((c) => `${c.scale}/${c.shed}`);
    expect(order.at(-1)).toBe('1/0'); expect(order.at(-2)).toBe('1/1');
  });
  it('does not flap: a part that failed twice in five minutes stays off', () => {
    const q = v10q();
    let t = run(q, 0, 2500, 30); expect(q.shed).toBeGreaterThan(0);
    for (let i = 0; i < 2; i++) { t = run(q, t, 45000, 16.7); t = run(q, t, 2500, 30); }
    const n = q.changeCount; t = run(q, t, 60000, 16.7);
    expect(q.shed).toBeGreaterThan(0); expect(q.changeCount - n).toBeLessThanOrEqual(3);
  });
  it('with no v10 part on, the ladder is v8.2.11 step for step', () => {
    const a = v10q(), b = v10q(); a.v10 = false; b.v10 = false; b.shed = 0;
    let t = 0; for (const [ms, f] of [[3000, 16.7], [9000, 30], [40000, 16.7], [5000, 24]]) { run(a, t, ms, f); t = run(b, t, ms, f); }
    expect(a.changes).toEqual(b.changes); expect(a.shed).toBe(0); expect(a.changes.every((c) => c.shed === undefined)).toBe(true);
  });
  it('only parts with a strength can be shed', () => { expect(SHED10.flat().length).toBe([FX10.ssr, FX10.refr, FX10.taa, FX10.vol].filter((b) => FX10_SHED & b).length); expect(S10_DEF.length).toBe(8); });
});

describe('v10 ambient light', () => {
  it('a sky of one colour gives that colour at every normal', () => {
    const n = 16, f = Array.from({ length: 6 }, () => { const a = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) a.set([255, 128, 64, 32], i * 4); return a; });
    const sh = shFromFaces(f, n), m = (32 / 255) * 8;
    for (const [x, y, z] of [[0, 0, 1], [1, 0, 0], [0.6, -0.64, 0.48]]) {
      const b = [1, y, z, x, x * y, y * z, 3 * z * z - 1, x * z, x * x - y * y];
      [1, 128 / 255, 64 / 255].forEach((c, ch) => { let s = 0; for (let k = 0; k < 9; k++) s += sh[k * 3 + ch] * b[k]; expect(s).toBeCloseTo(c * m, 2); });
    }
  });
});

describe('v10 wide colour', () => {
  it('keeps white white (each row of the sRGB to P3 matrix sums to 1)', () => {
    const rows = [...COMPOSITE_FS.matchAll(/dot\(lin, vec3\(([\d.]+), ([\d.]+), ([\d.]+)\)\)/g)].map((m) => +m[1] + +m[2] + +m[3]);
    expect(rows.length).toBeGreaterThanOrEqual(4); for (const r of rows) expect(r).toBeCloseTo(1, 5);
  });
});

describe('v10.10 steady Auto', () => {
  // a phone whose frame costs `ms(scale)` of GPU time, shown on a 60 Hz screen; returns every change with its time
  const run = async (ms: (s: number, t: number) => number, secs: number, opts: { pace?: '60' | '30'; id?: string; q?: import('../src/render/quality').QualityController } = {}) => {
    const { QualityController } = await import('../src/render/quality');
    const q = opts.q ?? new QualityController(); q.steady = true; if (opts.pace) q.pace = opts.pace;
    q.setMode('auto', 0); q.newScene(opts.id ?? 'a', 0);
    let t = 0, seed = 1; const at: number[] = [], dts: number[] = [];
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    while (t < secs * 1000) {
      const c = ms(q.scale, t) * (0.97 + 0.06 * rnd());
      const dt = (1000 / 60) * Math.max(q.capped ? 2 : 1, Math.ceil(c / (1000 / 60) - 1e-6));
      t += dt; dts.push(dt);
      if (q.sample(dt, t)) at.push(t);
    }
    return { q, at, dts };
  };
  // the owner's phone in Crystal Garden: about 34 ms at High before this cycle, a third less now, part of it independent of pixels
  const phone = (s: number) => 4 + 19 * s * s;
  it('settles within ten seconds and then stays', async () => {
    const { q, at, dts } = await run(phone, 300);
    expect(at.filter((x) => x < 10000).length).toBeLessThanOrEqual(4);
    expect(at.filter((x) => x >= 10000).length).toBeLessThanOrEqual(4);
    expect(at.filter((x) => x >= 120000).length).toBe(0);
    expect(phone(q.scale)).toBeLessThan(16.7);
    expect(dts.slice(-600).filter((d) => d > 20).length).toBe(0);
  });
  it('never tries again what failed in this scene', async () => {
    const { q, at } = await run((s) => (s > 0.75 ? 17.5 : 10), 600);
    expect(q.scale).toBe(0.7);
    expect(at.length).toBeLessThanOrEqual(4);
  });
  it('ignores a short spike, follows a lasting slowdown', async () => {
    const spike = await run((s, t) => (t > 60000 && t < 61500 ? 30 : 8 * s + 4), 120);
    expect(spike.at.filter((x) => x > 59000 && x < 70000).length).toBe(0);
    const hot = await run((s, t) => (t > 60000 ? 1.5 : 1) * phone(s), 240);
    const later = hot.at.filter((x) => x > 60000);
    expect(later.length).toBeGreaterThan(0); expect(later.length).toBeLessThanOrEqual(4);
  });
  it('starts a known scene where it settled', async () => {
    const a = await run(phone, 120, { id: 'x' });
    const s = a.q.scale; a.q.newScene('y', 0); a.q.newScene('x', 0);
    expect(a.q.scale).toBe(s);
  });
  it('holds an even 30 when asked', async () => {
    const { q, dts } = await run(phone, 60, { pace: '30' });
    expect(q.capped).toBe(true);
    expect(new Set(dts.map((d) => Math.round(d))).size).toBe(1);
    expect(q.scale).toBeGreaterThanOrEqual(0.9);
  });
  it('is off without v10 parts: the older ladder decides', async () => {
    const { QualityController } = await import('../src/render/quality');
    const q = new QualityController(); q.fine = true; q.v8 = true; q.setMode('auto', 0);
    let t = 0; for (let i = 0; i < 2000; i++) { t += 40; q.sample(40, t); }
    expect(q.level).toBe(0); expect(q.capped).toBe(false);
  });
});
