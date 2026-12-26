/**
 * Material system: one table per visual style. Shapes drive the reconstructed geometry (relief depth, how
 * strongly a material joins the surface, granular beads); the PBR values drive shading. Colour identities stay
 * close to v1 (brass feed, aqua crystal, violet mesh, lineage-coloured replicators, copper heater) so players
 * still recognise each material.
 */
import { M } from '../sim/materials';
import type { MaterialShape } from './adapter';

export type StyleId = 'metal' | 'organic' | 'nano' | 'materials';
export const STYLE_INDEX: Record<StyleId, number> = { metal: 0, organic: 1, nano: 2, materials: 3 };

export interface MaterialDef {
  shape: MaterialShape;
  albedo: [number, number, number];
  metal: number; // organic: unused
  rough: number;
  emit: number;
  emitColor: [number, number, number];
  special: number; // 1 facets, 2 lineage, 3 beads, 4 strut, 5 heater
  sss: number; // organic translucency strength
}

export interface StyleDef {
  id: StyleId;
  name: string;
  maxDepth: number;
  iso: [number, number, number, number]; // iso0, iso1, grainAmp, roundness
  plate: [number, number, number, number]; // grey, metal, rough, brightness
  light: { dir: [number, number, number]; color: [number, number, number] };
  exposure: number;
  bloom: number;
  /** v5: surface wave amplitude (cells per unit of wave state); 0 = no ripples. */
  wave?: number;
  /** v5: organic shell height in cells; 0 = no shell layer. */
  shell?: number;
  /** v6: physically dynamic matter (deformation, fracture, transport); 0 = off. */
  phys?: number;
  mats: MaterialDef[];
}

const none: MaterialDef = { shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0, 0, 0], metal: 0, rough: 1, emit: 0, emitColor: [0, 0, 0], special: 0, sss: 0 };
const def = (d: Partial<MaterialDef> & { shape: MaterialShape }): MaterialDef => ({ ...none, ...d });

function norm(v: [number, number, number]): [number, number, number] {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}

export const STYLES: Record<StyleId, StyleDef> = {
  metal: {
    id: 'metal',
    name: 'A · Programmable metal',
    maxDepth: 4,
    iso: [0.16, 0.6, 0.4, 0.35],
    plate: [0.085, 0.35, 0.48, 1.0],
    light: { dir: norm([-0.55, 0.62, 0.62]), color: [1.0, 0.94, 0.86] },
    exposure: 1.05,
    bloom: 0.55,
    mats: (() => {
      const m: MaterialDef[] = [];
      m[M.EMPTY] = none;
      m[M.WALL] = def({ shape: { depth: 3.4, cover: 1, grain: 0 }, albedo: [0.36, 0.38, 0.42], metal: 1, rough: 0.34 });
      m[M.FEED] = def({ shape: { depth: 1.6, cover: 0.92, grain: 0.85 }, albedo: [0.86, 0.66, 0.38], metal: 1, rough: 0.46, special: 3 });
      m[M.CRYSTAL] = def({ shape: { depth: 2.9, cover: 1, grain: 0 }, albedo: [0.14, 0.62, 0.58], metal: 0.15, rough: 0.05, special: 1, emit: 0.1, emitColor: [0.3, 1.0, 0.85] });
      m[M.MESH] = def({ shape: { depth: 2.3, cover: 1, grain: 0 }, albedo: [0.56, 0.46, 1.0], metal: 1, rough: 0.2, special: 4 });
      m[M.REPLICATOR] = def({ shape: { depth: 2.1, cover: 1, grain: 0.15 }, albedo: [0.92, 0.94, 0.97], metal: 1, rough: 0.16, special: 2 });
      m[M.HEATER] = def({ shape: { depth: 2.6, cover: 1, grain: 0 }, albedo: [0.97, 0.58, 0.38], metal: 1, rough: 0.38, special: 5, emit: 0.55, emitColor: [1.0, 0.42, 0.12] });
      return m;
    })(),
  },
  organic: {
    id: 'organic',
    name: 'B · Artificial biology',
    maxDepth: 4,
    iso: [0.08, 0.66, 0.5, 1.0],
    plate: [0.02, 0, 0.6, 1.0],
    light: { dir: norm([-0.45, 0.7, 0.6]), color: [1.0, 0.95, 0.9] },
    exposure: 1.15,
    bloom: 0.7,
    mats: (() => {
      const m: MaterialDef[] = [];
      m[M.EMPTY] = none;
      m[M.WALL] = def({ shape: { depth: 3.2, cover: 1, grain: 0 }, albedo: [0.62, 0.52, 0.42], rough: 0.5, sss: 0.9 });
      m[M.FEED] = def({ shape: { depth: 1.9, cover: 0.95, grain: 0.85 }, albedo: [0.92, 0.85, 0.42], rough: 0.3, special: 3, sss: 0.6 });
      m[M.CRYSTAL] = def({ shape: { depth: 2.8, cover: 1, grain: 0 }, albedo: [0.5, 0.95, 0.95], rough: 0.15, special: 1, sss: 0.75, emit: 0.2, emitColor: [0.3, 1.0, 0.9] });
      m[M.MESH] = def({ shape: { depth: 2.4, cover: 1, grain: 0 }, albedo: [0.85, 0.38, 0.82], rough: 0.35, special: 4, sss: 0.55 });
      m[M.REPLICATOR] = def({ shape: { depth: 2.5, cover: 1, grain: 0.1 }, albedo: [0.5, 0.9, 1.0], rough: 0.25, special: 2, sss: 0.5 });
      m[M.HEATER] = def({ shape: { depth: 2.6, cover: 1, grain: 0 }, albedo: [1.0, 0.32, 0.22], rough: 0.4, special: 5, emit: 1.4, emitColor: [1.0, 0.3, 0.12], sss: 0.8 });
      return m;
    })(),
  },
  nano: {
    id: 'nano',
    name: 'C · Nanostructures',
    maxDepth: 4,
    iso: [0.16, 0.6, 0, 0.35],
    plate: [0.085, 0.35, 0.48, 1.0],
    light: { dir: norm([-0.55, 0.62, 0.62]), color: [1.0, 0.94, 0.86] },
    exposure: 1.05,
    bloom: 0.55,
    mats: (() => {
      const m: MaterialDef[] = [];
      m[M.EMPTY] = none;
      // only walls form the substrate surface; everything else is instanced
      m[M.WALL] = def({ shape: { depth: 2.4, cover: 1, grain: 0 }, albedo: [0.36, 0.38, 0.42], metal: 1, rough: 0.34 });
      m[M.FEED] = def({ shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0.95, 0.72, 0.38], metal: 1, rough: 0.28, special: 3 });
      m[M.CRYSTAL] = def({ shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0.3, 0.95, 0.82], metal: 0.2, rough: 0.06, special: 1 });
      m[M.MESH] = def({ shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0.56, 0.46, 1.0], metal: 1, rough: 0.2, special: 4 });
      m[M.REPLICATOR] = def({ shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0.92, 0.94, 0.97], metal: 1, rough: 0.12, special: 2 });
      m[M.HEATER] = def({ shape: { depth: 0, cover: 0, grain: 0 }, albedo: [0.97, 0.58, 0.38], metal: 1, rough: 0.38, special: 5, emit: 1.6, emitColor: [1.0, 0.42, 0.12] });
      return m;
    })(),
  },
  // v5: each material class gets its own rendering system instead of one shared metal look.
  // Walls, feed and heaters are metals (panelled steel, brass beads, copper); crystal is a refracting
  // dielectric; replicators are living membrane (prototype B); mesh is a nanotech substrate carrying
  // instanced nodes and bonds (prototype C).
  materials: {
    id: 'materials',
    name: 'v5 · Advanced materials',
    maxDepth: 4,
    iso: [0.16, 0.6, 0.4, 0.35],
    plate: [0.085, 0.35, 0.48, 1.0],
    light: { dir: norm([-0.55, 0.62, 0.62]), color: [1.0, 0.94, 0.86] },
    exposure: 1.05,
    bloom: 0.6,
    wave: 0.45,
    shell: 3.3,
    phys: 1,
    mats: (() => {
      const m: MaterialDef[] = [];
      m[M.EMPTY] = none;
      m[M.WALL] = def({ shape: { depth: 3.4, cover: 1, grain: 0 }, albedo: [0.46, 0.48, 0.52], metal: 1, rough: 0.3 });
      m[M.FEED] = def({ shape: { depth: 1.6, cover: 0.92, grain: 0.85 }, albedo: [0.86, 0.66, 0.38], metal: 1, rough: 0.42, special: 3 });
      m[M.CRYSTAL] = def({ shape: { depth: 3.2, cover: 1, grain: 0 }, albedo: [0.14, 0.62, 0.58], metal: 0, rough: 0.03, special: 1, emit: 0.12, emitColor: [0.3, 1.0, 0.85] });
      m[M.MESH] = def({ shape: { depth: 0.9, cover: 1, grain: 0 }, albedo: [0.56, 0.46, 1.0], metal: 0.7, rough: 0.32, special: 4 });
      m[M.REPLICATOR] = def({ shape: { depth: 2.6, cover: 1, grain: 0.1 }, albedo: [0.5, 0.9, 1.0], rough: 0.25, special: 2, sss: 0.55 });
      m[M.HEATER] = def({ shape: { depth: 2.6, cover: 1, grain: 0 }, albedo: [0.97, 0.56, 0.36], metal: 1, rough: 0.36, special: 5, emit: 0.6, emitColor: [1.0, 0.42, 0.12] });
      return m;
    })(),
  },
};

/** Flatten a style's material table into uniform arrays (8 slots). */
import { METALS10 } from './fx10';
export function materialUniforms(s: StyleDef, pbr10 = false): { A: Float32Array; B: Float32Array; E: Float32Array } {
  const A = new Float32Array(32), B = new Float32Array(32), E = new Float32Array(24);
  s.mats.forEach((m, i) => {
    if (!m) return;
    A.set([...(pbr10 && s.id === 'materials' && METALS10[i] ? METALS10[i] : m.albedo), m.metal], i * 4);
    B.set([m.rough, m.emit, m.special, m.sss], i * 4);
    E.set(m.emitColor, i * 3);
  });
  return { A, B, E };
}
