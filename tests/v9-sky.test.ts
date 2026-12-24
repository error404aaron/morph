import { describe, it, expect } from 'vitest';
import { nearestRank } from '../src/app/stats';
import { fx9Defines, FX9, SKY_LOOKS, SKY9_FN } from '../src/engine/sky9';
import { BG_FS, BG_VS } from '../src/engine/shaders/passes';
import { ENV8_BAKE_FS } from '../src/engine/shaders/common';

describe('v9.1 sky', () => {
  it('compiles no v9 code while every v9 effect is off', () => {
    expect(fx9Defines(0)).toBe('');
    expect(fx9Defines(FX9.sky)).toContain('#define V9_SKY 1');
    expect(fx9Defines(FX9.sky | FX9.skyEnv)).toContain('#define V9_SKYENV 1');
    expect(fx9Defines(FX9.sky | FX9.skyEnv)).not.toContain('V9_TERRAIN');
    expect(fx9Defines(FX9.sky | FX9.terrain | FX9.ground)).toContain('#define V9_GROUND 1');
  });
  it('keeps every v9 line of the shared shaders behind a V9 define', () => {
    // with every V9 conditional block removed (nested blocks included), no v9 token may remain
    const strip = (src: string) => {
      const out: string[] = [];
      let depth = 0;
      for (const line of src.split('\n')) {
        const t = line.trim();
        if (depth > 0) { if (/^#if/.test(t)) depth++; else if (/^#endif/.test(t)) depth--; continue; }
        if (/^#if(def)? .*V9_/.test(t) || /^#if defined\(V9_/.test(t)) { depth = 1; continue; }
        out.push(line);
      }
      return out.join('\n');
    };
    for (const src of [BG_FS, BG_VS, ENV8_BAKE_FS]) expect(strip(src)).not.toMatch(/u_(sky|sun|fx|amb|inv|eye|far|ter|ridge|ground)9|sky9|terrain9|v_far9/);
  });
  it('has looks with sane radiance', () => {
    for (const l of SKY_LOOKS) for (const c of [...l.zenith, ...l.horizon, ...l.ground]) expect(c).toBeGreaterThanOrEqual(0), expect(c).toBeLessThan(2);
    expect(SKY9_FN).toContain('vec3 sky9(vec3 d)');
  });
});

describe('touch test percentile (v8 finding 73)', () => {
  const taps = [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 99, 105];
  it('p95 of 20 taps is the 19th value, not the largest', () => {
    expect(nearestRank(taps, 0.95)).toBe(99);
    expect(nearestRank(taps, 1)).toBe(105);
    expect(nearestRank(taps, 0.5)).toBe(49);
    expect(nearestRank([], 0.5)).toBeNaN();
  });
});
