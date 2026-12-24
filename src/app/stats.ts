/**
 * v9.1: nearest-rank percentile (the smallest value with at least q of the samples at or below it). The v8 touch
 * test took index floor(q x n), which for 20 taps and q = 0.95 is the largest tap, so its printed "p95" was the max
 * (v8 finding 73). Report text only; no measurement changes.
 */
export function nearestRank(a: readonly number[], q: number): number {
  if (!a.length) return NaN;
  const s = [...a].sort((x, y) => x - y);
  const i = Math.min(s.length - 1, Math.max(0, Math.ceil(q * s.length) - 1));
  return s[i];
}
