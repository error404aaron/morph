import { describe, it, expect } from 'vitest';
import { flashAt, LEAST_GAP, Storm, STORMS } from '../src/engine/storm14';

/** Flashes as the guideline counts them: a rise and the fall after it, each of a tenth or more of full brightness. Times of their rises. */
const flashes = (light: number[], dt: number): number[] => { const at: number[] = []; let low = light[0], high = light[0], up = false; for (let i = 1; i < light.length; i++) { const v = light[i]; if (!up) { low = Math.min(low, v); if (v - low >= 0.1) { up = true; high = v; at.push(i * dt); } } else { high = Math.max(high, v); if (high - v >= 0.1) { up = false; low = v; } } } return at; };
const run = (often: number, calm: boolean, fps: number, seconds: number): { at: number[]; strikes: number; light: number[] } => { const s = new Storm(null as never, 128, 176); s.often = often; s.calm = calm; const light: number[] = []; for (let i = 0; i < seconds * fps; i++) { s.step(i / fps); light.push(s.flash); } return { at: flashes(light, 1 / fps), strikes: s.strikes, light }; };

describe('v14 lightning keeps to the limit for flashing light', () => {
  it.each([[1, 60], [2, 60], [2, 30], [2, 17]])('setting %i at %i frames a second: never more than two flashes in any second, over ten minutes', (often, fps) => {
    const { at, strikes } = run(often, false, fps, 600);
    expect(strikes).toBeGreaterThan(often === 2 ? 60 : 20);
    for (let i = 2; i < at.length; i++) expect(at[i] - at[i - 2]).toBeGreaterThan(1);
  });
  it('strikes are at least four seconds apart', () => {
    const s = new Storm(null as never, 128, 176); s.often = 2; let n = 0, last = -99;
    for (let t = 0; t < 600; t += 1 / 60) { s.step(t); if (s.strikes !== n) { n = s.strikes; expect(t - last).toBeGreaterThanOrEqual(LEAST_GAP - 1e-6); last = t; } }
  });
  it('with less motion asked for it is one slow, dim glow: no step of a tenth within a quarter second', () => {
    const { light, strikes } = run(2, true, 60, 300);
    expect(strikes).toBeGreaterThan(20); expect(Math.max(...light)).toBeLessThan(0.35);
    for (let i = 15; i < light.length; i++) expect(Math.abs(light[i] - light[i - 15])).toBeLessThan(0.1);
  });
  it('off is off, and a strike ends by itself', () => {
    expect(STORMS[0]).toBe('Off'); expect(run(0, false, 60, 60).strikes).toBe(0);
    expect(flashAt(-1, true, false)).toBe(0); expect(flashAt(2, true, false)).toBe(0); expect(flashAt(5, true, true)).toBe(0);
  });
  it('a world that is loaded again, or a clock that wraps, does not bring two strikes together', () => {
    const s = new Storm(null as never, 128, 176); s.often = 2; let real = 0, n = 0, last = -99;
    for (let i = 0; i < 60 * 1900; i++) { real = i / 60; s.step(real % 900); if (s.strikes !== n) { n = s.strikes; expect(real - last).toBeGreaterThan(1); last = real; } }
  });
});
