// xoshiro128** — 32-bit integer only, bit-exact on every JS engine.
export function seedState(seed: number): Uint32Array {
  // splitmix32 to expand the seed into 4 words
  const s = new Uint32Array(4);
  let x = seed >>> 0;
  for (let i = 0; i < 4; i++) {
    x = (x + 0x9e3779b9) >>> 0;
    let z = x;
    z = Math.imul(z ^ (z >>> 16), 0x85ebca6b) >>> 0;
    z = Math.imul(z ^ (z >>> 13), 0xc2b2ae35) >>> 0;
    s[i] = (z ^ (z >>> 16)) >>> 0;
  }
  if ((s[0] | s[1] | s[2] | s[3]) === 0) s[0] = 1;
  return s;
}

export function nextU32(s: Uint32Array): number {
  const r = Math.imul(rotl(Math.imul(s[1], 5), 7), 9) >>> 0;
  const t = s[1] << 9;
  s[2] ^= s[0];
  s[3] ^= s[1];
  s[1] ^= s[2];
  s[0] ^= s[3];
  s[2] ^= t;
  s[3] = rotl(s[3], 11);
  return r;
}

function rotl(x: number, k: number): number {
  return ((x << k) | (x >>> (32 - k))) >>> 0;
}

/** Integer in [0, n). n must be <= 2^16 for unbiased-enough use. */
export function nextInt(s: Uint32Array, n: number): number {
  return ((nextU32(s) >>> 16) * n) >>> 16;
}

/** Chance in 1/65536 units: true with probability p/65536. */
export function chance(s: Uint32Array, p: number): boolean {
  return (nextU32(s) >>> 16) < p;
}
