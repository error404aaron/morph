/** MORPH Engine geometry: relief tessellation and procedural microstructure meshes (positions + normals). */

export interface MeshData {
  pos: Float32Array; // xyz
  nrm: Float32Array; // xyz
  idx: Uint16Array | Uint32Array;
}

/** Regular grid of vertices over [x0,x1]x[y0,y1] with `per` vertices per cell (2D grid coords). */
export function reliefGrid(x0: number, y0: number, x1: number, y1: number, per: number): { pos: Float32Array; idx: Uint32Array } {
  const nx = Math.round((x1 - x0) * per) + 1;
  const ny = Math.round((y1 - y0) * per) + 1;
  const pos = new Float32Array(nx * ny * 2);
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      const o = (j * nx + i) * 2;
      pos[o] = x0 + (i / (nx - 1)) * (x1 - x0);
      pos[o + 1] = y0 + (j / (ny - 1)) * (y1 - y0);
    }
  const idx = new Uint32Array((nx - 1) * (ny - 1) * 6);
  let k = 0;
  for (let j = 0; j < ny - 1; j++)
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      // alternate the diagonal to avoid a directional bias in the displaced surface
      if ((i + j) & 1) { idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
      else { idx[k++] = a; idx[k++] = c; idx[k++] = d; idx[k++] = a; idx[k++] = d; idx[k++] = b; }
    }
  return { pos, idx };
}

class Builder {
  p: number[] = [];
  n: number[] = [];
  i: number[] = [];
  tri(a: number[], b: number[], c: number[], smooth = false, center?: number[]) {
    const base = this.p.length / 3;
    let nx: number, ny: number, nz: number;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    nx = uy * vz - uz * vy; ny = uz * vx - ux * vz; nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (const v of [a, b, c]) {
      this.p.push(v[0], v[1], v[2]);
      if (smooth && center) {
        const dx = v[0] - center[0], dy = v[1] - center[1], dz = v[2] - center[2];
        const m = Math.hypot(dx, dy, dz) || 1;
        this.n.push(dx / m, dy / m, dz / m);
      } else this.n.push(nx, ny, nz);
    }
    this.i.push(base, base + 1, base + 2);
  }
  build(): MeshData {
    return { pos: new Float32Array(this.p), nrm: new Float32Array(this.n), idx: new Uint16Array(this.i) };
  }
}

function icoVerts(sub: number): { v: number[][]; f: number[][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  let v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map((p) => {
    const l = Math.hypot(p[0], p[1], p[2]);
    return [p[0] / l, p[1] / l, p[2] / l];
  });
  let f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let s = 0; s < sub; s++) {
    const cache = new Map<string, number>();
    const mid = (a: number, b: number) => {
      const k = a < b ? `${a}_${b}` : `${b}_${a}`;
      const c = cache.get(k);
      if (c !== undefined) return c;
      const p = [(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2];
      const l = Math.hypot(p[0], p[1], p[2]);
      v.push([p[0] / l, p[1] / l, p[2] / l]);
      cache.set(k, v.length - 1);
      return v.length - 1;
    };
    const nf: number[][] = [];
    for (const [a, b, c] of f) {
      const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    f = nf;
    v = v.slice();
  }
  return { v, f };
}

/** Ellipsoid (smooth normals) centred at c with radii r. */
function ellipsoid(B: Builder, c: number[], r: number[], sub: number) {
  const { v, f } = icoVerts(sub);
  for (const [a, b, d] of f) {
    const P = [a, b, d].map((k) => [c[0] + v[k][0] * r[0], c[1] + v[k][1] * r[1], c[2] + v[k][2] * r[2]]);
    const base = B.p.length / 3;
    for (let q = 0; q < 3; q++) {
      const k = [a, b, d][q];
      B.p.push(P[q][0], P[q][1], P[q][2]);
      const nx = v[k][0] / r[0], ny = v[k][1] / r[1], nz = v[k][2] / r[2];
      const l = Math.hypot(nx, ny, nz);
      B.n.push(nx / l, ny / l, nz / l);
    }
    B.i.push(base, base + 1, base + 2);
  }
}

/** Box with chamfered edges (flat shaded). */
function chamferBox(B: Builder, cx: number, cy: number, z0: number, sx: number, sy: number, sz: number, ch: number) {
  // build as a convex hull of 24 points: the box corners pulled in along each axis
  const hx = sx / 2, hy = sy / 2;
  const pts: number[][] = [];
  for (const X of [-1, 1]) for (const Y of [-1, 1]) for (const Z of [0, 1]) {
    const x = cx + X * hx, y = cy + Y * hy, z = z0 + Z * sz;
    pts.push([x - X * ch, y, z], [x, y - Y * ch, z], [x, y, z - (Z ? 1 : -1) * ch]);
  }
  hull(B, pts);
}

function boxPts(cx: number, cy: number, z0: number, sx: number, sy: number, sz: number): number[][] {
  const pts: number[][] = [];
  for (const X of [-1, 1]) for (const Y of [-1, 1]) for (const Z of [0, 1]) pts.push([cx + X * sx / 2, cy + Y * sy / 2, z0 + Z * sz]);
  return pts;
}

/** v8 cycle 8: while true, hull() builds each face once, wound outward (microMeshes(true) sets it). */
let HULL8 = false;
export function setHull8(on: boolean) { HULL8 = on; }

/** Tiny brute-force convex hull (fine for < 40 points, run once at start-up). */
function hull(B: Builder, pts: number[][]) {
  const n = pts.length;
  const c = [0, 0, 0];
  for (const p of pts) { c[0] += p[0] / n; c[1] += p[1] / n; c[2] += p[2] / n; }
  const faces: number[][] = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let d = b + 1; d < n; d++) {
    const A = pts[a], Bp = pts[b], C = pts[d];
    const ux = Bp[0] - A[0], uy = Bp[1] - A[1], uz = Bp[2] - A[2];
    const vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-9) continue;
    nx /= l; ny /= l; nz /= l;
    let pos = 0, neg = 0;
    for (let k = 0; k < n; k++) {
      const s = (pts[k][0] - A[0]) * nx + (pts[k][1] - A[1]) * ny + (pts[k][2] - A[2]) * nz;
      if (s > 1e-6) pos++; else if (s < -1e-6) neg++;
      if (pos && neg) break;
    }
    if (pos && neg) continue;
    // orient outward
    const sc = (c[0] - A[0]) * nx + (c[1] - A[1]) * ny + (c[2] - A[2]) * nz;
    // v8 cycle 8 (HULL8): key the plane by its outward normal. Keyed by the raw cross product, one face plane landed in
    // two groups (n and -n) and was built twice, half of it wound inward, so the mesh could not be back-face culled.
    const o = HULL8 && sc > 0 ? -1 : 1;
    const key = `${Math.round(nx * o * 1e4)},${Math.round(ny * o * 1e4)},${Math.round(nz * o * 1e4)}`;
    faces.push([a, b, d, HULL8 ? 0 : sc > 0 ? 1 : 0, ...[0]]);
    (faces[faces.length - 1] as unknown as { key: string }).key = key;
  }
  // triangulate each plane as a fan around its centroid in angular order
  const groups = new Map<string, Set<number>>();
  const flip = new Map<string, number>();
  for (const f of faces) {
    const key = (f as unknown as { key: string }).key;
    const s = groups.get(key) ?? new Set<number>();
    s.add(f[0]); s.add(f[1]); s.add(f[2]);
    groups.set(key, s);
    flip.set(key, f[3]);
  }
  for (const [key, set] of groups) {
    const [nx, ny, nz] = key.split(',').map((x) => Number(x) / 1e4);
    let N = [nx, ny, nz];
    if (flip.get(key)) N = [-nx, -ny, -nz];
    const ids = [...set];
    const m = [0, 0, 0];
    for (const i of ids) { m[0] += pts[i][0] / ids.length; m[1] += pts[i][1] / ids.length; m[2] += pts[i][2] / ids.length; }
    // tangent frame
    const t = Math.abs(N[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    let ux = N[1] * t[2] - N[2] * t[1], uy = N[2] * t[0] - N[0] * t[2], uz = N[0] * t[1] - N[1] * t[0];
    const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul;
    const vx = N[1] * uz - N[2] * uy, vy = N[2] * ux - N[0] * uz, vz = N[0] * uy - N[1] * ux;
    ids.sort((a, b) => {
      const pa = pts[a], pb = pts[b];
      const aa = Math.atan2((pa[0] - m[0]) * vx + (pa[1] - m[1]) * vy + (pa[2] - m[2]) * vz, (pa[0] - m[0]) * ux + (pa[1] - m[1]) * uy + (pa[2] - m[2]) * uz);
      const ab = Math.atan2((pb[0] - m[0]) * vx + (pb[1] - m[1]) * vy + (pb[2] - m[2]) * vz, (pb[0] - m[0]) * ux + (pb[1] - m[1]) * uy + (pb[2] - m[2]) * uz);
      return aa - ab;
    });
    for (let k = 1; k + 1 < ids.length; k++) {
      const A = pts[ids[0]], Bq = pts[ids[k]], C = pts[ids[k + 1]];
      const base = B.p.length / 3;
      B.p.push(...A, ...Bq, ...C);
      B.n.push(...N, ...N, ...N);
      // winding: counter-clockwise seen from outside
      const cx = (Bq[1] - A[1]) * (C[2] - A[2]) - (Bq[2] - A[2]) * (C[1] - A[1]);
      const cy = (Bq[2] - A[2]) * (C[0] - A[0]) - (Bq[0] - A[0]) * (C[2] - A[2]);
      const cz = (Bq[0] - A[0]) * (C[1] - A[1]) - (Bq[1] - A[1]) * (C[0] - A[0]);
      if (cx * N[0] + cy * N[1] + cz * N[2] >= 0) B.i.push(base, base + 1, base + 2);
      else B.i.push(base, base + 2, base + 1);
    }
  }
}

/** Microstructure meshes for prototype C, indexed by kind (0 bead, 1 crystal, 2 node, 3 bot, 4 heater, 5 bond). */
/**
 * v7: wind every triangle of a convex closed mesh counter-clockwise seen from outside, with its normals pointing
 * out. The hull builder emits planes in either winding (the shaders flipped back-facing normals), which made back-face
 * culling impossible. Flipped triangles swap two vertices and negate their normals, so every pixel shades the same.
 */
export function orientOutward(m: MeshData): MeshData {
  // Vertices are shared between triangles, so an inward triangle gets its own three vertex copies (order b<->c,
  // normals negated) rather than editing shared vertices in place. The fragment shader flips a back face's normal,
  // so a reversed triangle with negated normals shades exactly as the original did seen from behind.
  const pos = Array.from(m.pos), nrm = Array.from(m.nrm);
  const idx = Array.from(m.idx);
  const n0 = m.pos.length / 3;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < n0; i++) { cx += m.pos[i * 3] / n0; cy += m.pos[i * 3 + 1] / n0; cz += m.pos[i * 3 + 2] / n0; }
  for (let t = 0; t < idx.length; t += 3) {
    const ia = idx[t], ib = idx[t + 1], ic = idx[t + 2];
    const a = ia * 3, b = ib * 3, c = ic * 3;
    const P = m.pos;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const ox = (P[a] + P[b] + P[c]) / 3 - cx, oy = (P[a + 1] + P[b + 1] + P[c + 1]) / 3 - cy, oz = (P[a + 2] + P[b + 2] + P[c + 2]) / 3 - cz;
    if (nx * ox + ny * oy + nz * oz >= 0) continue;
    const order = [ia, ic, ib];
    for (let k = 0; k < 3; k++) {
      const v = order[k] * 3;
      idx[t + k] = pos.length / 3;
      pos.push(m.pos[v], m.pos[v + 1], m.pos[v + 2]);
      nrm.push(-m.nrm[v], -m.nrm[v + 1], -m.nrm[v + 2]);
    }
  }
  if (pos.length / 3 > 65535) throw new Error('orientOutward: too many vertices');
  return { pos: new Float32Array(pos), nrm: new Float32Array(nrm), idx: new Uint16Array(idx) } as MeshData;
}
/** Micro meshes measured to draw identically with back faces culled (bead, crystal). The chamfered and hull boxes
 * (node, heater, bond and their low-detail forms) are not watertight as built, so they keep both faces. */
export const CULLABLE = [true, true, false, false, false, false, false, false];
/** v8 cycle 8: with each hull face built once and wound outward (HULL8), the chamfered and plain boxes are closed
 * convex meshes too; only the bot (two overlapping ellipsoids) keeps both faces. */
export const CULLABLE8 = [true, true, true, false, true, true, true, true];

export function microMeshes(hull8 = false): MeshData[] {
  // v8 cycle 8: the v7 hull keyed face planes by the raw cross product, so opposite faces shared groups and each
  // chamfered node, heater and strut was built from 100 triangles, 94 of them across its inside (6.8x its surface).
  // hull8 builds the true convex hulls (44 triangles, closed, wound outward). v7 keeps its own meshes so that all v8
  // effects off stays the v7 image exactly.
  const prev = HULL8; HULL8 = hull8;
  try { return microMeshes0(); } finally { HULL8 = prev; }
}
function microMeshes0(): MeshData[] {
  const out: MeshData[] = [];
  // 0 bead: a slightly squashed nanoparticle
  { const B = new Builder(); ellipsoid(B, [0, 0, 0.4], [0.42, 0.42, 0.36], 1); out.push(B.build()); }
  // 1 crystal: hexagonal bipyramid standing out of the plate
  {
    const B = new Builder();
    const ring: number[][] = [];
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; ring.push([Math.cos(a) * 0.48, Math.sin(a) * 0.48, 0.62]); }
    hull(B, [...ring, [0, 0, 1.55], [0, 0, 0.05]]);
    out.push(B.build());
  }
  // 2 node: chamfered cube
  { const B = new Builder(); chamferBox(B, 0, 0, 0.35, 0.5, 0.5, 0.5, 0.1); out.push(B.build()); }
  // 3 bot: body ellipsoid + sensor dome on +x
  { const B = new Builder(); ellipsoid(B, [0, 0, 0.42], [0.46, 0.34, 0.32], 1); ellipsoid(B, [0.22, 0, 0.62], [0.15, 0.15, 0.12], 1); out.push(B.build()); }
  // 4 heater: chamfered tile
  { const B = new Builder(); chamferBox(B, 0, 0, 0.0, 0.94, 0.94, 0.9, 0.16); out.push(B.build()); }
  // 5 bond: thin strut along +x from the cell centre to the next one
  { const B = new Builder(); chamferBox(B, 0.5, 0, 0.5, 1.0, 0.16, 0.16, 0.04); out.push(B.build()); }
  // 6, 7 (v5): plain-box node and bond for the lower quality levels, where a lattice can hold thousands
  { const B = new Builder(); hull(B, boxPts(0, 0, 0.35, 0.5, 0.5, 0.5)); out.push(B.build()); }
  { const B = new Builder(); hull(B, boxPts(0.5, 0, 0.5, 1.0, 0.16, 0.16)); out.push(B.build()); }
  return out;
}
