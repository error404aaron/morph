export const M = {
  EMPTY: 0,
  WALL: 1,
  FEED: 2,
  CRYSTAL: 3,
  MESH: 4,
  REPLICATOR: 5,
  HEATER: 6,
} as const;
export type Material = (typeof M)[keyof typeof M];
export const MATERIAL_COUNT = 7;

export const MATERIAL_NAMES: Record<number, string> = {
  0: 'Empty',
  1: 'Wall',
  2: 'Feed',
  3: 'Crystal',
  4: 'Mesh',
  5: 'Replicator',
  6: 'Heater',
};

// Thermal thresholds (temperature is 0..1)
export const T = {
  CRYSTAL_MELT: 0.72,
  CRYSTAL_GROW_MAX: 0.55,
  MESH_BURN: 0.8,
  MESH_REPAIR_MAX: 0.6,
  REPL_KILL_BASE: 0.45,
  REPL_KILL_STEP: 0.12,
} as const;

// Genome helpers (replicator)
export const geneDir = (g: number) => g & 7;
export const geneTol = (g: number) => (g >> 3) & 3;
export const geneMeta = (g: number) => (g >> 5) & 7;
export const replThreshold = (g: number) => 50 + geneMeta(g) * 25;
export const replMaxAge = (g: number) => 500 + geneMeta(g) * 60;
export const replKillTemp = (g: number) => T.REPL_KILL_BASE + geneTol(g) * T.REPL_KILL_STEP;

// 8-neighbourhood directions, index 0..7 clockwise from east
export const DX8 = [1, 1, 0, -1, -1, -1, 0, 1];
export const DY8 = [0, 1, 1, 1, 0, -1, -1, -1];

// Crystal lattice genes: which of the 8 directions a crystal may capture into
export const LATTICES: readonly number[][] = [
  [0, 2, 4, 6], // square
  [1, 3, 5, 7], // diagonal
  [0, 1, 3, 4, 5, 7], // hex-like
  [0, 1, 2, 3, 4, 5, 6, 7], // dense
];
