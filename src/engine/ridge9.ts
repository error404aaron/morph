/**
 * v9.9 ridge profile, worked out in JavaScript once per landscape and uploaded (it was a fragment shader until 9.9 exp.1:
 * each texel ran the whole profile sixty times, all inlined, which took a software-rendered WebKit most of a minute to
 * build on a cold first load). Same shapes, same integer (PCG) hash, so a landscape is identical on every device.
 *
 * Texture: 4096 x 2, half float. Row 0: four layers far to near, heights as a share of the landscape's maximum. Row 1:
 * each layer's slope (rise in layer heights per repeat, / 64 around 0.5). The profile repeats RIDGE9_REPEAT times round
 * the horizon, and every layer has whole-number feature counts per repeat, so it tiles.
 */
export const RIDGE9_W = 4096;

const pcg = (v: number): number => {
  const t = (Math.imul(v, 747796405) + 2891336453) >>> 0;
  const w = Math.imul((t >>> ((t >>> 28) + 4)) ^ t, 277803737) >>> 0;
  return ((w >>> 22) ^ w) >>> 0;
};
const h1 = (x: number): number => (pcg((Math.trunc(x) + 65536) >>> 0) >>> 8) / 16777216;
const mod = (a: number, b: number): number => a - b * Math.floor(a / b);
const fract = (x: number): number => x - Math.floor(x);
const clamp = (x: number, a: number, b: number): number => (x < a ? a : x > b ? b : x);
const ss = (a: number, b: number, x: number): number => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** periodic value noise (lattice wraps at p) */
const n1 = (x: number, p: number): number => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = h1(mod(i, p)); return a + (h1(mod(i + 1, p)) - a) * u; };

// phase of each layer per landscape, chosen so the fixed view (about 0.18 of a repeat either side of straight ahead)
// frames a full feature on the near layer with a dip that shows the layers behind (scored offline, see the cycle notes)
const OFF = [
  0.52, 0.16, 0.22, 0.8, 0.01, 0.29, 0.66, 0.64, 0.73, 0.58, 0.24, 0.69, 0.74, 0.12, 0.14, 0.44,
  0.16, 0.62, 0.76, 0.62, 0.79, 0.93, 0.98, 0.94, 0.76, 0.96, 0.01, 0.24, 0.83, 0.24, 0.96, 0.08, 0.62, 0.18, 0.0, 0.23,
];

function fbm(x: number, f0: number, seed: number, oct: number, a: number, g: number): number {
  let s = 0, f = 1;
  for (let i = 0; i < oct; i++) { s += a * n1(x * f * f0 + seed, f0 * f); a *= g; f *= 2; }
  return s;
}

/** Height (0..1) of layer k (0 far .. 3 near) at x (0..1 along one repeat). */
export function ridgeK(kind: number, x: number, k: number): number {
  const seed = k * 23 + 3;
  x = fract(x + OFF[kind * 4 + k]);
  switch (kind) {
    case 0: { // highlands: rounded, uneven hills, broad valleys between them
      const hill = ss(0.18, 0.9, fbm(x, 10 - k - (k > 1 ? 1 : 0), seed, 5, 0.56, 0.42));
      return 0.12 + 0.88 * hill * hill * (3 - 2 * hill) * 0.9 + 0.1 * hill;
    }
    case 1: { // alpine: big peaks from two ridged octaves (sharp crests, deep notches), jagged detail that grows with height
      const f0 = k < 3 ? 7 - k : 4;
      let s = 0, a = 0.62, f = 1;
      for (let i = 0; i < 2; i++) { s += a * (1 - Math.abs(n1(x * f * f0 + seed, f0 * f) * 2 - 1)); a *= 0.45; f *= 2; }
      let dt = 0; a = 0.5; f = 4;
      for (let i = 0; i < 4; i++) { dt += a * (1 - Math.abs(n1(x * f * f0 + seed + 7, f0 * f) * 2 - 1)); a *= 0.5; f *= 2; }
      const pk = clamp(s / 0.9, 0, 1);
      // v9.9 exp.2: scaled so the highest summit stays under 1 (it was cut flat there); the landscape's height makes up for it
      return Math.max(0, 0.05 + Math.pow(pk, 1.8) * 1.0 + (dt - 0.45) * 0.26 * (0.35 + pk)) * 0.82;
    }
    case 2: { // dunes: a long windward rise and a short slip face, each crest its own height
      const f0 = 10 - k - (k > 1 ? 1 : 0);
      const w = x * f0 + (n1(x * 3 + seed, 3) - 0.5) * 0.8, c = fract(w);
      const crest = Math.pow(ss(0, 0.8, c), 1.4) * (1 - ss(0.8, 1, c));
      return 0.08 + (0.4 + 0.6 * h1(mod(Math.floor(w), f0) + seed)) * crest * 0.85;
    }
    case 3: { // mesas: flat plateaus, abrupt faces, a scree slope at their feet, some buttes a tier higher
      const s = fbm(x, 6 - (k > 0 ? 1 : 0) - (k > 1 ? 1 : 0), seed, 4, 0.6, 0.45);
      const top = 0.62 + 0.3 * ss(0.66, 0.68, s);
      return 0.05 + ss(0.42, 0.52, s) * 0.18 + ss(0.52, 0.535, s) * (top - 0.18);
    }
    case 4: { // volcanic: stratovolcano cones with concave flanks and a crater notch, over a low lava plain
      const f0 = k < 2 ? 5 : k === 2 ? 4 : 3;
      let h = 0.04 + 0.08 * n1(x * 8 + seed, 8);
      const cx = x * f0, ci = Math.floor(cx);
      for (let j = -1; j <= 1; j++) {
        const c = ci + j, cm = mod(c, f0);
        const pos = c + 0.3 + 0.4 * h1(cm + seed), ht = 0.45 + 0.55 * h1(cm + seed + 11), w = 0.35 + 0.3 * h1(cm + seed + 5);
        const dd = Math.abs(cx - pos) / w;
        h = Math.max(h, ht * Math.pow(Math.max(1 - Math.max(dd, 0.11), 0), 1.7) - ht * 0.16 * (1 - ss(0.02, 0.11, dd)));
      }
      return h;
    }
    case 5: // tundra: low rolling ground
      return 0.1 + 0.6 * ss(0.18, 0.88, fbm(x, 6 - (k > 1 ? 1 : 0), seed, 4, 0.62, 0.42));
    case 6: // grasslands: broader, gentler swells
      return 0.1 + 0.6 * ss(0.18, 0.88, fbm(x, 4 - (k > 2 ? 1 : 0), seed, 4, 0.62, 0.32));
    case 7: { // canyons: a high, nearly level rim cut by deep gorges, a bench stepping down before each
      const s = fbm(x, 5 - (k > 1 ? 1 : 0), seed, 4, 0.6, 0.45), rim = 0.74 + 0.05 * n1(x * 40 + seed, 40);
      return clamp(rim - (1 - ss(0.41, 0.43, s)) * 0.18 - (1 - ss(0.33, 0.37, s)) * 0.5, 0.05, 1);
    }
    default: { // lunar: old rounded hills worn smooth, crater rims standing on the skyline
      const f0 = 5 - (k > 1 ? 1 : 0);
      let h = 0.1 + 0.45 * ss(0.2, 0.85, fbm(x, f0, seed, 3, 0.6, 0.4));
      const cx = x * f0 * 2, ci = Math.floor(cx), cm = mod(ci, f0 * 2);
      if (h1(cm + seed + 3) > 0.45) {
        const dd = Math.abs(cx - ci - 0.5) / (0.3 + 0.15 * h1(cm + seed));
        h += 0.14 * (1 - ss(0.75, 1, dd)) * ss(0.35, 0.7, dd) - 0.08 * (1 - ss(0.2, 0.7, dd));
      }
      return clamp(h, 0.02, 1);
    }
  }
}

/** The whole profile, RGBA float, RIDGE9_W x 2. */
export function ridgeProfile(kind: number): Float32Array {
  const W = RIDGE9_W, out = new Float32Array(W * 2 * 4), sc = [0.42, 0.6, 0.8, 1];
  const raw = new Float64Array(W), h = new Float64Array(W);
  // v9.7 foothills and talus aprons: the profile never falls below 90% of its own local average, so slopes spread at
  // their feet like weathered ground (not for dunes and mesas, whose feet are already shaped)
  const apron = kind !== 2 && kind !== 3;
  const at = (x: number): number => { const p = mod(x * W - 0.5, W), i = Math.floor(p), f = p - i; return raw[i % W] * (1 - f) + raw[(i + 1) % W] * f; };
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < W; i++) raw[i] = ridgeK(kind, (i + 0.5) / W, k);
    if (apron) for (let i = 0; i < W; i++) { const x = (i + 0.5) / W; h[i] = Math.max(raw[i], (at(x + 0.012) + at(x - 0.012) + at(x + 0.03) + at(x - 0.03)) * 0.225); }
    else h.set(raw);
    for (let i = 0; i < W; i++) {
      out[i * 4 + k] = clamp(h[i] * sc[k], 0, 1);
      out[(W + i) * 4 + k] = clamp(0.5 + ((h[(i + 48) % W] - h[(i - 48 + W) % W]) * sc[k]) / (96 / W) / 64, 0, 1);
    }
  }
  return out;
}
