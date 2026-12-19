import { describe, it, expect } from 'vitest';
import { FX8, fx8Defines } from '../src/engine/renderer';

describe('v8 effects defines', () => {
  it('compiles in no v8 code when every effect is off (all off = the v7 shaders exactly)', () => {
    expect(fx8Defines(0)).toBe('');
  });
  it('defines one switch per effect that is on, plus the shared strength uniform', () => {
    const d = fx8Defines(FX8.env | FX8.plate);
    expect(d).toContain('#define V8 1');
    expect(d).toContain('uniform vec4 u_fx8;');
    expect(d).toContain('#define V8_ENV 1');
    expect(d).toContain('#define V8_PLATE 1');
    expect(d).not.toContain('V8_TONE');
    expect(d).not.toContain('V8_BLOOM');
  });
});
