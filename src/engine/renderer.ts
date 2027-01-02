/**
 * MORPH Engine renderer. Implements the app's WorldRenderer contract, so it plugs into MORPH beside the older
 * renderers, and runs standalone in the engine lab.
 *
 * Frame: adapter (sim -> visual state) -> textures (field + mip pyramid, attributes, occupancy) -> HDR scene
 * (background, relief surface, instanced microstructures, shards, sparks) -> bloom -> ACES composite.
 * Without float render targets it draws straight to the canvas with in-shader tone mapping (no bloom).
 */
import { M } from '../sim/materials';
import type { World } from '../sim/world';
import type { WorldRenderer } from '../render/types';
import { QualityController } from '../render/quality';
import { program, startPrograms, type GL, type PendingPrograms, type Program } from '../render/gl/util';
import { Viewport3D } from './camera3d';
import { VisualState, EV_ASSEMBLE, EV_FRAGMENT } from './adapter';
import { STYLES, STYLE_INDEX, materialUniforms, type StyleId, type StyleDef } from './materials';
import { reliefGrid, microMeshes, orientOutward, CULLABLE, CULLABLE8, type MeshData } from './geometry';
import { Pool, PART_FLOATS } from './particles';
import { MatterDynamics } from './physics';
import { surfaceVS, surfaceFS } from './shaders/surface';
import { CACHE_VS, cacheFS } from './shaders/cache';
import { SHELL_VS, SHELL_FS } from './shaders/shell';
import { NANO_VS, NANO_FS, PART_VS, SPARK_FS, SHARD_FS, QUAD_VS, BG_VS, BG_FS, BRIGHT_FS, BLUR_FS, COMPOSITE_FS } from './shaders/passes';
import { ENV8_BAKE_FS, BOUNCE8_BAKE_FS, BOUNCE10_BAKE_FS, CELL8_BAKE_FS } from './shaders/common';
import { WEATHER9_VS, WEATHER9_FS } from './weather9';
import { VEG9_VS, VEG9_FS, VEG10_FS, VEG_SETS } from './veg9';
import { PICK_Z as PICK_Z9 } from './camera3d';
const FX9_WX = 32 | 64 | 128; // FX9.rain | FX9.snow | FX9.veg: parts drawn by their own programs, never compiled into the scene's
import { FX9, fx9Defines, skyUniforms, SKY_LOOKS, SKY9_BAKE_FS, TERRAIN9, terrain9BakeFS, LANDSCAPES } from './sky9';
import { ridgeProfile, RIDGE9_W } from './ridge9';
import { FX10_RAYS, FX10, FX10_POST, FX10_LIGHT, FX10_HIST, FX10_SHED, SHED10, fx10Defines, S10_DEF, shFromFaces } from './fx10';
import { light10FS } from './shaders/light10';
import { air10FS } from './shaders/air10';
import { WaterLayer } from './water11';
import { PlantLayer } from './plants12';
import { hourTint, WeatherLayer } from './weather13';
import { OpenSky } from './open14';
import { Storm } from './storm14';
import { LifeLayer } from './life14';
import { GpuCount } from '../app/memory';
import { StrikeLayer } from './strike14';
import { TONEMAP } from './shaders/common';

export interface EngineLevel {
  name: string;
  pixelRatio: number; // 0 = native
  density: number; // relief vertices per cell
  shadowSteps: number;
  bloom: boolean;
  detail: number;
  shards: number;
  sparks: number;
  /** v5 surface cache resolution, texels per cell (height, normal, shadow, AO computed once per texel). */
  cache: number;
}
export const ENGINE_LEVELS: EngineLevel[] = [
  { name: 'Low', pixelRatio: 1, density: 1, shadowSteps: 5, bloom: false, detail: 0, shards: 250, sparks: 300, cache: 2 },
  { name: 'Medium', pixelRatio: 1.6, density: 2, shadowSteps: 7, bloom: true, detail: 0.6, shards: 600, sparks: 700, cache: 3 },
  { name: 'High', pixelRatio: 2, density: 2, shadowSteps: 9, bloom: true, detail: 1, shards: 1000, sparks: 1200, cache: 4 },
  { name: 'Ultra', pixelRatio: 0, density: 3, shadowSteps: 11, bloom: true, detail: 1, shards: 1600, sparks: 2000, cache: 5 },
];

/** v10.10: the levels while v10 parts are on. Every level draws the same materials, light and scenery (detail 1, bloom, membrane);
 *  they differ in pixels, in how finely the surface is cached and in shadow steps, so no colour changes between them. */
export const LEVELS10: EngineLevel[] = [
  { name: 'Low', pixelRatio: 1.1, density: 1, shadowSteps: 6, bloom: true, detail: 1, shards: 500, sparks: 600, cache: 3 },
  { name: 'Medium', pixelRatio: 1.5, density: 1, shadowSteps: 7, bloom: true, detail: 1, shards: 700, sparks: 800, cache: 3 },
  { name: 'High', pixelRatio: 2, density: 2, shadowSteps: 9, bloom: true, detail: 1, shards: 1000, sparks: 1200, cache: 3 },
  { name: 'Ultra', pixelRatio: 0, density: 3, shadowSteps: 11, bloom: true, detail: 1, shards: 1600, sparks: 2000, cache: 5 },
];
/** v8 effects. Each is compiled in only while on, so with none on every shader is the v7 shader exactly. */
export const FX8 = { env: 1, tone: 2, bloom: 4, plate: 8, coat: 16, fire: 32, haze: 64, agx: 128, gem: 256, mat: 512, bounce: 1024 } as const;
export function fx8Defines(fx: number): string {
  if (!fx) return '';
  let d = '#define V8 1\n#define FX8_U 1\nuniform vec4 u_fx8;\nuniform vec4 u_fx8b;\nuniform int u_dbg8;\n';
  for (const [k, bit] of Object.entries(FX8)) if (fx & bit) d += `#define V8_${k.toUpperCase()} 1\n`;
  return d;
}

/** v8 studio: key softbox and rim strip bases (columns: centre, x, y) from the key light direction. */
function env8Basis(L: readonly number[]): { key: Float32Array; rim: Float32Array } {
  const nrm = (v: number[]) => { const l = Math.hypot(v[0], v[1], v[2]); return v.map((x) => x / l); };
  const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const basis = (c: number[]) => { const x = nrm(cross(c, [0, 0, 1])); return new Float32Array([...c, ...x, ...cross(x, c)]); };
  const kc = nrm([L[0], L[1], L[2] + 0.18]);
  return { key: basis(kc), rim: basis(nrm([-kc[0], -kc[1], 0.35])) };
}

const PAD = 8; // plate margin around the grid (cells)
/** v7 incremental surface cache: tile size in cells. Every cache input reaches at most 14 cells (soft-shadow march
 * <= 11.3 cells plus warp and filter footprints; AO mip 2.8 <= 12 cells), so a changed tile plus its 8 neighbours
 * covers every texel the change can affect. */
const TILE = 16;
/** B2a: share of cache tiles that must change in one frame before half of them are held to the next frame. */
const B2A_BUSY = 0.6;
const TOUCH_REACH = 36; // the touch dent's exp(-d^2 / 12.25) is exactly 0 in fp32 beyond ~35.5 cells
const KIND_OF: number[] = [-1, -1, 0, 1, 2, 3, 4]; // material -> microstructure kind (walls stay surface)

interface Tgt { fb: WebGLFramebuffer; tex: WebGLTexture; depth: WebGLRenderbuffer | null; w: number; h: number }
interface MeshGL { vao: WebGLVertexArrayObject; count: number; type: number }

function hash01(i: number): number {
  let x = (i * 2654435761) >>> 0;
  x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13;
  return (x >>> 8) / 16777216;
}

const TRIM_MS = 20_000;

export class EngineRenderer implements WorldRenderer {
  readonly kind = 'engine' as const;
  readonly view: Viewport3D;
  heatView = false;
  private fieldF: Float32Array;
  private fieldHalf = true;
  lost = false;
  onLost: (() => void) | null = null;
  onRestored: (() => void) | null = null;
  style: StyleDef;
  private gl!: GL;
  private hdr = false;
  private direct = false;
  private vs: VisualState;
  private occ: Uint8Array;
  private levelApplied = -1;
  /** v7.0.1: cache density (cells per texel side) the current surface cache was built for. */
  private cachePer = -1;
  /** B2a: cache tiles held back this frame, drawn next frame. */
  private b2aCarry!: Uint8Array;
  private b2aParity = 0;
  private time = 0;
  private touch = { x: 0, y: 0, s: 0, on: false };
  private shards: Pool;
  private sparks: Pool;
  private frameMs = 0;
  private uploadMs = 0;
  private drawCalls = 0;
  private tris = 0;
  private instCount = 0;
  private restores = 0;
  /** Profiling: when true, the frame is split with gl.finish() so each phase's CPU+GPU time is measured (slows the frame). */
  profile = false;
  phases: Record<string, number> = {};
  /** v8.2.2: when set, profile mode also sums each phase's ms here (frame profile on the device), with a frame count */
  phaseSum: Record<string, number> | null = null;
  phaseFrames = 0;
  private syncPx = new Uint8Array(4);
  /** Debug build: bytes sent to the GPU this frame (textures, instances), and GPU timer queries per phase. */
  dbgUpBytes = 0;
  dbgPhysUp = false;
  gpuT: GpuTimer | null = null;
  /** Ablation switches for profiling: 'surface', 'micro', 'particles', 'bloom'. */
  skip = new Set<string>();
  /** 1x1 RGBA8 target read back to wait for the GPU (the HDR targets are float, which an RGBA8 read cannot read). */
  private syncFb: WebGLFramebuffer | null = null;
  private mark(name: string, t: number): number {
    if (this.gpuT) this.gpuT.lap(name);
    if (!this.profile) return t;
    // readPixels blocks until the GPU has finished all queued work (gl.finish does not in Chromium). v7: read from a
    // dedicated RGBA8 target; reading RGBA8 from the float scene and cache targets was an error that did not wait, so
    // v5/v6 phase splits put almost all GPU time in the last phase.
    const gl = this.gl;
    if (!this.syncFb) {
      const t1 = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      this.syncFb = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.syncFb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t1, 0);
    }
    const prev = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.syncFb);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.syncPx);
    gl.bindFramebuffer(gl.FRAMEBUFFER, prev);
    const n = performance.now();
    this.phases[name] = (this.phases[name] ?? 0) * 0.8 + (n - t) * 0.2;
    if (this.phaseSum) { this.phaseSum[name] = (this.phaseSum[name] ?? 0) + (n - t); if (name === 'pre') this.phaseFrames++; }
    return n;
  }
  // GPU
  private P: Record<string, Program> = {};
  private built = false; // v10.9: false until the first set exists (made with the settings in force, not in the constructor)
  private texField!: WebGLTexture;
  private texAttr!: WebGLTexture;
  private texOcc!: WebGLTexture;
  private texCls!: WebGLTexture;
  private texDyn!: WebGLTexture;
  /** v6 matter dynamics (displacement, stress, damage) and transport (energy, thermal front, heal, melt). */
  private texPhys!: WebGLTexture;
  private texFlow!: WebGLTexture;
  readonly dyn6: MatterDynamics;
  /** v6 matter dynamics switch (off renders exactly the v5 materials pipeline; used for A/B benchmarks). */
  dynamics = true;
  private dynBuilt = false;
  private physZero = true;
  private physMs = 0;
  /** v5 surface cache: MRT (A height/normal/shadow, B AO/shell); null when float targets are unavailable. */
  private cache: { fb: WebGLFramebuffer; a: WebGLTexture; b: WebGLTexture; w: number; h: number } | null = null;
  private useCache = false;
  /** Switch the v5 surface cache off (for A/B profiling and comparison). */
  cacheEnabled = true;
  /**
   * v7 performance path: incremental surface cache (only tiles whose inputs changed are recomputed), skipped
   * uploads of unchanged textures, shader early-outs, occluders drawn before the relief, and the membrane pass
   * limited to the rows it can cover. Every one of these produces the same image as the v6 path; off renders the
   * v6 path exactly, for the in-app v6-vs-v7 benchmark.
   */
  v7 = true;
  private v7Built = false;
  private v7Shader = false;
  private progSets = new Map<string, typeof this.P>();
  private cacheValid = false;
  private texValid = false;
  private tilesX: number;
  private tilesY: number;
  private tileChg: Uint8Array;
  private tileDirty: Uint8Array;
  private prev7: { field: Uint8Array; attr: Uint8Array; cls: Uint8Array; dyn: Float32Array; phys: Uint8Array; flow: Uint8Array; occ: Uint8Array };
  private prevTouch = { x: 0, y: 0, s: 0 };
  /** Share of the surface cache recomputed per frame (1 = all, smoothed). */
  private cacheShare = 1;
  private uploadsSkipped = 0;
  /** Test hook: v7 sub-features to turn off ('cull', 'order', 'shellrows') when bisecting image differences. */
  readonly off7 = new Set<string>();
  /** v8 effects (bit mask of FX8). 0 = the v7 image exactly: no v8 code is compiled in. */
  fx8 = 0;
  private fx8Built = 0;
  /** v8 effect strengths: studio lighting, tone and colour, bloom, plate polish (u_fx8), then crystal flashes,
   *  crystal optics, material models, bounce light (u_fx8b). */
  readonly s8 = new Float32Array([1, 1, 1, 0.7, 1, 1, 1, 1]);
  private readonly s8shed = new Float32Array(4);
  /** v8 cycle 9 diagnostics (Profile v8 frame only): 1 living matter flat, 2 bare plate flat, 4 no cell pattern. */
  dbg8 = 0;
  private setFx8(u: Program['u']): void {
    this.gl.uniform4fv(u.u_fx8, this.s8.subarray(0, 4));
    if (u.u_dbg8) this.gl.uniform1i(u.u_dbg8, this.dbg8);
    if (this.shed8) {
      // armed shedding: on busy frames of a phone that has missed frames, Material models and Bounce light (the
      // costliest per-pixel v8 terms, each behind a uniform branch) are skipped before anything else
      this.s8shed.set(this.s8.subarray(4, 8));
      this.s8shed[2] = 0; this.s8shed[3] = 0;
      this.gl.uniform4fv(u.u_fx8b, this.s8shed);
    } else this.gl.uniform4fv(u.u_fx8b, this.s8.subarray(4, 8));
  }
  /** v8.1 armed shedding is active this frame: early busy resolution is on (armed by missed busy frames, v7.0.4). */
  get shed8(): boolean {
    return this.ebrOn && !this.off7.has('shed8') && (this.fx8 & (FX8.mat | FX8.bounce)) !== 0;
  }
  private env8Tex: WebGLTexture | null = null;
  private env8Fb: WebGLFramebuffer | null = null;
  private env8Prog: Program | null = null;
  /** v8.2 baked bounce light (grid resolution, see BOUNCE8_BAKE_FS); dirty when the field or class textures change */
  private bnc8Tex: WebGLTexture | null = null;
  /** v8 cycle 9: living-matter cell jitter table (CELL8_BAKE_FS), baked once per context */
  private cell8Tex: WebGLTexture | null = null;
  private bnc8Fb: WebGLFramebuffer | null = null;
  private bnc8Prog: Program | null = null;
  private bnc10Prog: Program | null = null;
  private bncLean = false;
  private bnc8Dirty = true;
  /** test hook: rebake every frame (cost measurements with a frozen frame, where nothing else would trigger it) */
  bake8Always = false;
  bnc8Bakes = 0;
  /** bake texels per grid cell along each axis */
  bnc8Res = 4;
  /** v8 Surface mesh: relief mesh vertices per cell while any v8 effect is on (undefined = the level's density, Fine) */
  forceDensity: number | undefined = undefined;
  /** relief mesh vertices per cell used by the last frame (checks read it) */
  meshPer8 = 0;
  private env8Key = '';
  private env8Progs = new Map<string, Program>();
  /** v10 parts (bit mask of FX10, see fx10.ts and docs/v10/ARCHITECTURE.md). 0 = the v9 image exactly. They build on v8's
   *  studio cube, so with v8's Studio lighting off they are off too (fx10On). */
  fx10 = 0;
  private fx10Built = 0;
  /** v10 strengths (S10 order) */
  readonly s10 = new Float32Array(S10_DEF);
  get fx10Can(): boolean { return (this.fx8 & FX8.env) !== 0 && this.hdr && this.v7 && this.style.id === 'materials'; }
  /** v10.10: steady Auto, levels that keep the look, and the cheaper ways of drawing the same picture. On with any v10 part, so
   *  "All v10 parts" off is v9 in everything, its Auto included. (off7 'lean10': v10.9's behaviour, for the benchmark) */
  get lean10(): boolean { return this.fx10 !== 0 && this.fx10Can && !this.off7.has('lean10'); }
  /** the share of the scene target drawn, gliding toward Auto's step so that no change of sharpness is seen as a jump */
  scale10 = 1;
  /** top of the tool bars in CSS pixels (0: none): scenery wholly behind them is drawn in its cheap form */
  dockTop = 0;
  /** their lower end (below it the land shows again, as far as the screen's safe area) */
  dockEnd = 0;
  get fx10On(): number { const f = this.fx10On0; return f && this.lean10 ? f | FX10.lean : f; }
  private get fx10On0(): number { return this.fx10Can ? this.fx10 & ~(this.quality.steady && this.quality.mode !== 'auto' && this.quality.level < 2 ? FX10_RAYS : 0) & ~(this.p3Can ? 0 : FX10.p3) & ~(this.useCache ? 0 : FX10.vol | FX10_LIGHT | FX10_HIST) : 0; }
  /** 10.8: the browser can present Display P3 from WebGL and the screen is wide enough to show it (forceP3: tests) */
  forceP3 = false;
  get p3Can(): boolean { return 'drawingBufferColorSpace' in this.gl && (this.forceP3 || (typeof matchMedia === 'function' && matchMedia('(color-gamut: p3)').matches)); }
  /** 10.7: 1 while the view moves, falling to 0 within a few frames of it stopping (a still view is never smoothed) */
  private move10 = 0;
  /** 10.5: quarter-size target for the light in the air, and the composites that read it */
  private airT: Tgt | null = null;
  private air10Prog: Program | null = null;
  private comp10 = new Map<string, Program>();
  /** The composite with the v10 parts that live in it; with none of them on, the scene set's own composite is used. */
  private compFor(on: number): Program {
    const m = on & FX10_POST;
    if (!m) return this.P.comp;
    const key = `${this.fx8Built}|${this.hdr}|${m}`;
    let p = this.comp10.get(key);
    if (!p) {
      const d = fx8Defines(this.fx8Built) + fx10Defines(m);
      p = program(this.gl, QUAD_VS, COMPOSITE_FS.replace('precision highp sampler2D;\n', 'precision highp sampler2D;\n' + d), 'composite10');
      this.comp10.set(key, p);
    }
    return p;
  }
  /** 10.5: march the thin air over the plate at a quarter of the scene's size. Reads the surface cache, writes airT. */
  private drawAir10(w: number, h: number): boolean {
    const gl = this.gl, c = this.cache;
    if (!c || this.eff10[5] <= 0) return false;
    const W = Math.max(1, Math.round(w / 4)), H = Math.max(1, Math.round(h / 4));
    if (!this.airT || this.airT.w !== W || this.airT.h !== H) { this.freeT(this.airT); this.airT = this.makeT(W, H, false); }
    if (!this.airT) return false;
    if (!this.air10Prog) this.air10Prog = program(gl, QUAD_VS, air10FS(), 'air10');
    const p = this.air10Prog, u = p.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.airT.fb);
    gl.viewport(0, 0, W, H);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_inv, false, this.view.inv);
    gl.uniform3fv(u.u_eye, this.view.eye);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, c.a); gl.uniform1i(u.u_cacheA, 5);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.texField); gl.uniform1i(u.u_field, 0);
    const hx = 0.5 / this.level.cache;
    gl.uniform4f(u.u_cacheRect, -PAD - hx, -PAD - hx, this.gw + PAD + hx, this.gh + PAD + hx);
    gl.uniform2f(u.u_grid, this.gw, this.gh);
    gl.uniform3fv(u.u_lightDir, this.style.light.dir);
    gl.uniform3fv(u.u_lightCol, this.style.light.color);
    const look = SKY_LOOKS[this.skyLook] ?? SKY_LOOKS[0], sky = (this.fx9 & FX9.sky) !== 0;
    if (sky) gl.uniform3f(u.u_skyAmb, look.horizon[0] * 0.5, look.horizon[1] * 0.5, look.horizon[2] * 0.5); else gl.uniform3f(u.u_skyAmb, 0.05, 0.055, 0.065);
    gl.uniform1f(u.u_time, this.time);
    gl.uniform1f(u.u_amt, this.eff10[5]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    return true;
  }
  /** 10.9: strengths as drawn: the chosen ones, eased to 0 over about a third of a second for the parts Auto has given up (and
   *  for all of them on a busy frame of a device that has missed frames), so nothing pops */
  readonly eff10 = new Float32Array(S10_DEF);
  private shedF10 = [1, 1];
  get shed10(): number { if (this.lean10) return this.quality.shed;
    return this.off7.has('shed10') ? 0 : this.ebrOn ? SHED10.length : this.quality.shed; }
  private easeShed10(sec: number): void {
    const n = this.shed10;
    for (let k = 0; k < SHED10.length; k++) {
      const to = k < n ? 0 : 1, d = sec * 3;
      this.shedF10[k] = to > this.shedF10[k] ? Math.min(to, this.shedF10[k] + d) : Math.max(to, this.shedF10[k] - d);
    }
    this.eff10.set(this.s10);
    for (let k = 0; k < SHED10.length; k++) for (const i of SHED10[k]) this.eff10[i] *= this.shedF10[k];
  }
  private setFx10(u: Program['u']): void {
    const gl = this.gl;
    if (u.u_fx10a) gl.uniform4fv(u.u_fx10a, this.eff10.subarray(0, 4));
    if (u.u_fx10b) gl.uniform4f(u.u_fx10b, this.eff10[4] * this.move10, this.eff10[5], this.eff10[6], this.eff10[7]);
    if (u.u_sh10) gl.uniform3fv(u.u_sh10, this.sh10);
  }
  /** 10.2, 10.4: the cache light target C (shadow, occlusion, open direction), same size as the surface cache; made when a
   *  part that needs it is on, and redrawn on the same tiles as the cache */
  private light10: { fb: WebGLFramebuffer; c: WebGLTexture; w: number; h: number; per: number } | null = null;
  private light10Valid = false;
  private p3Now = false;
  private light10Prog: Program | null = null;
  /** texels of C redrawn last frame, as a share of the whole (0 when nothing changed) */
  light10Share = 0;
  private ensureLight10(): void {
    const c = this.cache;
    if (!c) return;
    // v10.10: two texels per cell whatever the level (a quarter of High's): about forty reads a texel, on most of the board in a
    // busy frame, was a fixed cost that no lower resolution could win back
    const per = this.lean10 ? 2 : this.level.cache, W = (this.gw + PAD * 2) * per + 1, H = (this.gh + PAD * 2) * per + 1;
    if (this.light10 && this.light10.w === W && this.light10.h === H) return;
    this.freeLight10();
    const gl = this.gl, t = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const fb = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.light10 = { fb, c: t, w: W, h: H, per };
    this.light10Valid = false;
  }
  private freeLight10(): void {
    if (!this.light10) return;
    this.gl.deleteFramebuffer(this.light10.fb); this.gl.deleteTexture(this.light10.c);
    this.light10 = null; this.light10Valid = false;
  }
  /** Redraw C on the given rectangles (cache texels; null = all of it). */
  private drawLight10(rects: number[] | null): number {
    const gl = this.gl, L = this.light10!, c = this.cache!;
    if (!this.light10Prog) this.light10Prog = program(gl, CACHE_VS, light10FS(), 'light10');
    const p = this.light10Prog, u = p.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, L.fb);
    gl.viewport(0, 0, L.w, L.h);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, null); // C is the target now
    gl.useProgram(p.prog);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, c.a); gl.uniform1i(u.u_cacheA, 5);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.texOcc); gl.uniform1i(u.u_occ, 2);
    const hx = 0.5 / this.level.cache;
    gl.uniform4f(u.u_cacheRect, -PAD - hx, -PAD - hx, this.gw + PAD + hx, this.gh + PAD + hx);
    const hc = 0.5 / L.per;
    gl.uniform4f(u.u_rectC, -PAD - hc, -PAD - hc, this.gw + PAD + hc, this.gh + PAD + hc);
    gl.uniform2f(u.u_grid, this.gw, this.gh);
    gl.uniform3fv(u.u_lightDir, this.style.light.dir);
    gl.uniform1f(u.u_maxDepth, this.style.maxDepth);
    gl.bindVertexArray(this.quad);
    let n = 0;
    if (!rects || !this.light10Valid) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); n = 1; this.light10Share = 1;
    } else {
      let a = 0;
      const kx = (L.w - 1) / (c.w - 1), ky = (L.h - 1) / (c.h - 1); // whole tiles, so edges fall on whole texels here too
      if (L.per !== this.level.cache) for (let i = 0; i < rects.length; i += 4) {
        const x1 = rects[i] + rects[i + 2], y1 = rects[i + 1] + rects[i + 3], X = Math.round(rects[i] * kx), Y = Math.round(rects[i + 1] * ky);
        rects[i] = X; rects[i + 1] = Y; rects[i + 2] = (x1 >= c.w ? L.w : Math.round(x1 * kx)) - X; rects[i + 3] = (y1 >= c.h ? L.h : Math.round(y1 * ky)) - Y;
      }
      gl.enable(gl.SCISSOR_TEST);
      for (let i = 0; i < rects.length; i += 4) { gl.scissor(rects[i], rects[i + 1], rects[i + 2], rects[i + 3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); n++; a += rects[i + 2] * rects[i + 3]; }
      gl.disable(gl.SCISSOR_TEST);
      this.light10Share = a / (L.w * L.h);
    }
    this.light10Valid = true;
    return n;
  }
  /** 10.1 ambient light as spherical harmonics, found from the studio cube when it is baked */
  private sh10 = new Float32Array(27);
  private sh10Key = '';
  sh10Bakes = 0;
  /** v9 effects (bit mask of FX9). 0 = the v8 image exactly: no v9 code is compiled in. */
  fx9 = 0;
  private fx9Built = 0;
  /** v9 effect strengths: sky, terrain, (reserved) */
  readonly s9 = new Float32Array([1, 1, 0, 0, 1, 0.35]); // sky, terrain, weather intensity, wind, v9.4 vegetation density, v9.5 cloud cover
  /** v9.2 terrain textures (ridge profile 4096 x 2 (heights, slopes), ground 512 x 512 mipmapped), baked once per context */
  private ridge9Tex: WebGLTexture | null = null;
  private ground9Tex: WebGLTexture | null = null;
  private sky9Progs = new Map<string, Program>();
  /** v9.2: terrain detail drawn this frame (off on busy frames once early busy resolution is armed) */
  ter9Detail = true;
  ter9Bakes = 0;
  /** v9.3 weather program (compiled on first use) and the particle count drawn last frame */
  private wx9Prog: Program | null = null;
  wx9Count = 0;
  /** v11: the liquid layer's own sheet; made the first time a world has a layer, so other worlds never touch it */
  water11: WaterLayer | null = null;
  /** v12: the plants; made the first time a world has a plant layer */
  plants12: PlantLayer | null = null;
  /** v14: whether a world's weather goes on to the edges of the display, and what draws it. */
  open14 = true;
  openSky: OpenSky | null = null;
  /** v14 lightning, its own setting: 0 off, 1 now and then, 2 often. */
  storm14 = 0;
  /** The phone asks for less motion. */
  calm14 = false;
  storm: Storm | null = null;
  /** Whether it was drawn in the last frame. */
  openNow = false;
  /** v13 weather, made when a world with it is first drawn. */
  weather13: WeatherLayer | null = null;
  /** v14 structure and threads, made when a world with them is first drawn; and whether the load is shown in colour. */
  life14: LifeLayer | null = null;
  strike14: StrikeLayer | null = null;
  /** v15: textures and render buffers, counted as they are made. */
  gpu: GpuCount | null = null;
  private idle15: Record<string, number> = {};
  /** v15: what the scene on screen has had no use for during twenty seconds is given back. It is made again when a scene needs it. */
  private trim(w: World, now: number): void {
    const e = w.ext, drop = (k: string, used: boolean, gone: () => void): void => { if (used) { delete this.idle15[k]; return; } const t = (this.idle15[k] ??= now); if (now - t > TRIM_MS) { gone(); delete this.idle15[k]; } };
    if (this.water11) drop('water', !!e?.fluid, () => { this.water11!.dispose(); this.water11 = null; });
    if (this.plants12) drop('plants', !!e?.plants, () => { this.plants12!.dispose(); this.plants12 = null; });
    if (this.weather13) drop('weather', !!e?.env || !!e?.life, () => { this.weather13!.dispose(); this.weather13 = null; });
    if (this.openSky) drop('open', !!e?.env, () => { this.openSky!.dispose(); this.openSky = null; });
    if (this.storm) drop('storm', !!e?.env && this.storm14 > 0, () => { this.storm!.dispose(); this.storm = null; });
    if (this.life14) drop('life', !!e?.life, () => { this.life14!.dispose(); this.life14 = null; });
    if (this.strike14) drop('strike', !!e?.strikes, () => { this.strike14!.dispose(); this.strike14 = null; });
  }
  private lastBolt = 0;
  load14 = false;
  /** v13: whether a world with weather shows its sky on the plate. */
  sky13 = true;
  private sun13: [number, number, number] = [0, 0, 1];
  /** v12: grains are drawn as dark earth where plants grow; brass everywhere else, as ever */
  private soil12 = 0; // 1 dark earth, 2 (v13) pale sand where the ground holds next to nothing to feed on
  private earth12(on: number): void {
    if (on === this.soil12) return;
    this.soil12 = on;
    this.mats = materialUniforms(this.style, (this.fx10Built & FX10.pbr) !== 0);
    if (on) {
      this.mats.A.set(on === 2 ? [0.62, 0.43, 0.235, 0] : [0.155, 0.098, 0.058, 0], M.FEED * 4);
      this.mats.B.set([on === 2 ? 0.9 : 0.82], M.FEED * 4);
    }
    this.cacheValid = false;
    this.bnc8Dirty = true;
  }
  private veg9Prog: Program | null = null;
  private veg10Prog: Program | null = null;
  /** v9.4 vegetation objects drawn last frame (0 = off) */
  veg9Count = 0;
  /** v9.3 landscape (index into LANDSCAPES); 0 = 9.2's highlands */
  landscape = 0;
  private ter9Kind = -1;
  private readonly ter9u = new Float32Array(4);
  /** v9.1 sky look (index into SKY_LOOKS) */
  skyLook = 0;
  private sky9Tex: WebGLTexture | null = null;
  private sky9Fb: WebGLFramebuffer | null = null;
  private sky9Prog: Program | null = null;
  private sky9Key = '';
  sky9Bakes = 0;
  private readonly fx9u = new Float32Array(4);
  private readonly amb9 = new Float32Array(6);
  /** v9.5: how stormy the sky is (0 clear .. 1 heavy rain): from the weather and its intensity, only with the sky on */
  storm9(): number {
    if (!(this.fx9 & FX9.sky) || !(this.fx9 & (FX9.rain | FX9.snow)) || this.skip.has('weather')) return 0;
    return Math.min(1, this.s9[2]) * ((this.fx9 & FX9.snow) ? 0.7 : 1);
  }
  /** v9: set the sky uniforms on a program that declares them (no-ops where it does not). */
  private setSky9(u: Program['u']): void {
    const gl = this.gl, st = this.style, look = SKY_LOOKS[this.skyLook] ?? SKY_LOOKS[0];
    const storm = this.storm9();
    const L9 = LANDSCAPES[this.landscape] ?? LANDSCAPES[0];
    const k = skyUniforms(look, st.light.dir, st.light.color, storm, (this.fx9 & FX9.terrain) ? L9.vacuum ?? 0 : 0);
    gl.uniform3fv(u.u_sun9, k.sun); gl.uniform4fv(u.u_skyA9, k.A); gl.uniform4fv(u.u_skyB9, k.B);
    gl.uniform4fv(u.u_skyC9, k.C); gl.uniform4fv(u.u_sunA9, k.S);
    this.fx9u[0] = this.s9[0]; this.fx9u[1] = look.sun; this.fx9u[2] = this.ter9Detail ? 1 : 0; this.fx9u[3] = this.off7.has('cov9') ? 0 : 1; // (test switch: 9.9 sky skip)
    // v9.5 clouds: cover from the slider, more under weather; the clock drifts them
    gl.uniform4f(u.u_cl9, this.time, (this.fx9 & FX9.clouds) && !((this.fx9 & FX9.terrain) && L9.vacuum) ? Math.min(0.95, this.s9[5] + 0.55 * storm) : 0, storm, this.s9[3]);
    gl.uniform4fv(u.u_fx9, this.fx9u);
    if (u.u_ter9) {
      this.ter9u[0] = TERRAIN9.groundY; this.ter9u[1] = TERRAIN9.tile; this.ter9u[2] = TERRAIN9.haze; this.ter9u[3] = this.s9[1];
      gl.uniform4fv(u.u_ter9, this.ter9u);
      const L = LANDSCAPES[this.landscape] ?? LANDSCAPES[0];
      gl.uniform4f(u.u_terA9, L.low[0], L.low[1], L.low[2], L.slope);
      gl.uniform4f(u.u_terB9, L.mid[0], L.mid[1], L.mid[2], L.snowLine);
      gl.uniform4f(u.u_terC9, L.high[0], L.high[1], L.high[2], L.strata);
      // v9.3: today's view shows only about -0.4 to +2.9 degrees above the plate, so ridges are drawn at 48% height there
      // (summits and plateau tops with sky above them); the wider view shows up to about +5.9 degrees and full height
      gl.uniform4f(u.u_terD9, L.height * ((L.near ?? 0.48) + (1 - (L.near ?? 0.48)) * this.view.vista), L.snowCap, L.fracture, L.haze);
      gl.uniform4f(u.u_terE9, L.air[0], L.air[1], L.air[2], L.airAmt);
      gl.uniform4f(u.u_terF9, L.lava ?? 0, L.strataK ?? 0, L.erosion ?? 0, (this.fx9 & FX9.shadows) ? 1 : 0); // v9.8 shadows (compiled in only when on)
      if (this.ridge9Tex && this.ground9Tex) {
        gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D, this.ridge9Tex); gl.uniform1i(u.u_ridge9, 13);
        gl.activeTexture(gl.TEXTURE14); gl.bindTexture(gl.TEXTURE_2D, this.ground9Tex); gl.uniform1i(u.u_ground9, 14);
      }
    }
    if (u.u_amb9) {
      // hemisphere irradiance of the sky above and the ground below (rough averages of the analytic sky)
      const sy = Math.max(st.light.dir[1], 0);
      for (let i = 0; i < 3; i++) {
        this.amb9[i] = look.zenith[i] * 0.45 + look.horizon[i] * 0.55;
        this.amb9[3 + i] = look.ground[i] * (0.35 + 0.65 * sy) * 0.6 + look.horizon[i] * 0.85 * 0.4;
      }
      gl.uniform3fv(u.u_amb9, this.amb9);
    }
  }
  /** v7 diagnostics: cells whose cache inputs changed last frame, by cause, and whether the cache was redrawn whole. */
  readonly why7 = { field: 0, cls: 0, dyn: 0, phys: 0, occ: 0, shell: 0, touch: 0, full: 0, tiles: 0, b2a: 0, ebr: 0 };
  /** EBR: scene resolution used on busy frames, relative to the level's full resolution. */
  ebrScale = 0.8;
  /** EBR: frames in a row a scene must be busy before the drop, and calm before it lifts. */
  ebrIn = 2;
  ebrOut = 45;
  /** EBR is armed (allowed to engage) only after this session has missed frames in busy scenes: a device that keeps
   * up at full resolution never sees the softer image. Stays armed until the page reloads. */
  ebrArmed = false;
  /** Busy-frame counter and the busy frames that missed a 60 Hz deadline (the last three). */
  private ebrBusyN = 0;
  private ebrMisses: number[] = [];
  private ebrBusyRun = 0;
  private ebrCalmRun = 0;
  private ebrOn = false;
  /** Fraction of the scene target drawn this frame (1 = all of it). */
  sceneFrac = 1;
  /** v8.2.11: Auto's resolution steps use a sub-rect of the scene target (v8 effects on, Auto, no forced scale). */
  get sub8(): boolean {
    return this.v7 && this.fx8 !== 0 && !this.off7.has('sub8') && this.quality.mode === 'auto' && this.quality.forceScale === undefined;
  }
  private quad!: WebGLVertexArrayObject;
  private relief: Map<number, MeshGL> = new Map();
  private micro: { vao: WebGLVertexArrayObject; count: number }[] = [];
  private micro8: { vao: WebGLVertexArrayObject; count: number }[] = [];
  private instBuf!: WebGLBuffer;
  private instF32: Float32Array;
  private instU8: Uint8Array;
  private instAB: ArrayBuffer;
  private kindCount = new Int32Array(6);
  private kindOff = new Int32Array(6);
  private partVao!: WebGLVertexArrayObject;
  private partBuf!: WebGLBuffer;
  private scene: Tgt | null = null;
  /** v10 history: the second scene target (the two are drawn in turn while a part that reads the last frame is on), the last
   *  frame's view and the part of the target it covered */
  private sceneB: Tgt | null = null;
  private readonly histVP = new Float32Array(16);
  private readonly histSub = new Float32Array(4);
  private histOn = false;
  private bloomA: Tgt[] = [];
  private bloomB: Tgt[] = [];
  private mats: { A: Float32Array; B: Float32Array; E: Float32Array };

  constructor(readonly canvas: HTMLCanvasElement, readonly gw: number, readonly gh: number, readonly quality: QualityController, styleId: StyleId = 'materials') {
    this.view = new Viewport3D(gw, gh);
    this.style = STYLES[styleId];
    this.mats = materialUniforms(this.style);
    this.vs = new VisualState(gw, gh);
    this.dyn6 = new MatterDynamics(gw, gh);
    this.fieldF = new Float32Array(gw * gh * 4);
    this.applyStyleShapes();
    this.occ = new Uint8Array(gw * gh);
    this.tilesX = Math.ceil((gw + PAD * 2) / TILE);
    this.tilesY = Math.ceil((gh + PAD * 2) / TILE);
    this.tileChg = new Uint8Array(this.tilesX * this.tilesY);
    this.tileDirty = new Uint8Array(this.tilesX * this.tilesY);
    this.b2aCarry = new Uint8Array(this.tilesX * this.tilesY);
    this.prev7 = {
      field: new Uint8Array(gw * gh * 4), attr: new Uint8Array(gw * gh * 4), cls: new Uint8Array(gw * gh * 4),
      dyn: new Float32Array(gw * gh * 2), phys: new Uint8Array(gw * gh * 4), flow: new Uint8Array(gw * gh * 4), occ: new Uint8Array(gw * gh),
    };
    // instance layout: 16 bytes float (x, y, p, seed) + 4 bytes u8 (mat, energy, gene, temp); bonds add up to 2 per cell
    const maxInst = gw * gh * 3;
    this.instAB = new ArrayBuffer(maxInst * 20);
    this.instF32 = new Float32Array(this.instAB);
    this.instU8 = new Uint8Array(this.instAB);
    this.shards = new Pool(1600);
    this.sparks = new Pool(2000);
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: true, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL 2 unavailable');
    this.gpu = new GpuCount(gl);
    this.initGL(gl);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; this.onLost?.(); });
    canvas.addEventListener('webglcontextrestored', () => {
      try { this.initGL(gl); this.lost = false; this.restores++; this.levelApplied = -1; this.onRestored?.(); } catch (err) { console.warn('engine rebuild failed', err); }
    });
  }

  private applyStyleShapes(): void {
    this.vs.shapes = this.style.mats.map((m) => (m ? m.shape : { depth: 0, cover: 0, grain: 0 }));
    this.vs.maxDepth = this.style.maxDepth;
    this.vs.waveGain = this.style.wave ?? 0;
  }

  setStyle(id: StyleId): void {
    if (this.style.id === id) return;
    this.style = STYLES[id];
    this.mats = materialUniforms(this.style);
    this.applyStyleShapes();
    this.vs.lastTick = -1;
    this.buildPrograms();
  }

  private initGL(gl: GL): void {
    this.gl = gl;
    this.relief.clear();
    this.progSets.clear(); // programs of a lost context are gone
    this.water11 = null; // v11: likewise, made again when needed
    this.plants12 = null; // v12: likewise
    this.weather13 = null; // v13: likewise
    this.openSky = null;
    this.storm = null;
    this.life14 = null;
    this.strike14 = null;
    const fl = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    this.hdr = !!fl;
    this.direct = !this.hdr;
    // v10.9: no set is built here. v4 to v9 built one now (every effect off, no cache), then another with the chosen effects at
    // the first frame: the first was never drawn. The first frame, or prime(), builds the one that is needed.
    this.built = false; this.P = {}; this.pend = null;
    this.useCache = this.hdr && this.cacheEnabled;
    const mkTex = (w: number, h: number, internal: number, format: number, linear: boolean, mip: boolean, type: number = gl.UNSIGNED_BYTE) => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? (mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR) : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, null);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      return t;
    };
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    // half-float field: 8-bit textures are filtered with as few as 8 bits of weight precision on some GPUs,
    // which shows as contour terraces along bevels; RGBA16F is filterable in core WebGL 2
    // (mipmaps of a half-float texture need it to be renderable, i.e. one of the colour-buffer extensions;
    // without them the field stays 8-bit, as the direct-to-screen fallback already is)
    this.fieldHalf = this.hdr;
    this.texField = this.fieldHalf
      ? mkTex(this.gw, this.gh, gl.RGBA16F, gl.RGBA, true, true, gl.FLOAT)
      : mkTex(this.gw, this.gh, gl.RGBA8, gl.RGBA, true, true);
    this.texAttr = mkTex(this.gw, this.gh, gl.RGBA8, gl.RGBA, false, false);
    this.texOcc = mkTex(this.gw, this.gh, gl.R8, gl.RED, true, true);
    this.texCls = mkTex(this.gw, this.gh, gl.RGBA8, gl.RGBA, true, true);
    this.texDyn = mkTex(this.gw, this.gh, gl.RG16F, gl.RG, true, false, gl.FLOAT);
    this.texPhys = mkTex(this.gw, this.gh, gl.RGBA8, gl.RGBA, true, false);
    this.texFlow = mkTex(this.gw, this.gh, gl.RGBA8, gl.RGBA, true, false);
    this.physZero = false; // fresh textures hold undefined data until the first upload
    this.cache = null;
    this.texValid = false;
    this.cacheValid = false;
    // fullscreen quad
    this.quad = gl.createVertexArray()!;
    gl.bindVertexArray(this.quad);
    const qb = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, qb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    // microstructure meshes + one shared instance buffer
    this.instBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.instAB.byteLength, gl.DYNAMIC_DRAW);
    // v7: convex meshes rewound outward (same shading, see orientOutward) so back faces can be culled
    // v8 cycle 8: micro8 = the true hull meshes (drawn while a v8 effect is on); micro = the v7 meshes
    const upMicro = (m: MeshData) => {  // HULL8 meshes are already wound outward
      const vao = gl.createVertexArray()!;
      gl.bindVertexArray(vao);
      const pb = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.bufferData(gl.ARRAY_BUFFER, m.pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      const nb = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, nb);
      gl.bufferData(gl.ARRAY_BUFFER, m.nrm, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
      const ib = gl.createBuffer()!;
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.idx, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribDivisor(2, 1);
      gl.enableVertexAttribArray(3);
      gl.vertexAttribDivisor(3, 1);
      return { vao, count: m.idx.length };
    };
    this.micro = microMeshes().map((m, k) => (CULLABLE[k] ? orientOutward(m) : m)).map(upMicro);
    this.micro8 = microMeshes(true).map(upMicro);
    // particles: corner quad + instance buffer
    this.partVao = gl.createVertexArray()!;
    gl.bindVertexArray(this.partVao);
    const cb = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, cb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.partBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.partBuf);
    gl.bufferData(gl.ARRAY_BUFFER, 2000 * PART_FLOATS * 4, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, PART_FLOATS * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, PART_FLOATS * 4, 16);
    gl.vertexAttribDivisor(2, 1);
    gl.bindVertexArray(null);
    this.scene = null; this.sceneB = null; this.histSub[0] = 0;
    this.syncFb = null;
    this.env8Tex = null; this.env8Fb = null; this.env8Prog = null; this.env8Key = ''; this.sh10Key = ''; this.light10 = null; this.light10Valid = false; this.light10Prog = null; this.p3Now = false; this.airT = null; this.air10Prog = null; this.comp10.clear(); this.env8Progs.clear(); this.sky9Tex = null; this.sky9Fb = null; this.sky9Prog = null; this.sky9Key = ''; this.sky9Progs.clear(); this.ridge9Tex = null; this.ground9Tex = null; this.ter9Kind = -1; this.wx9Prog = null; this.veg9Prog = null;
    this.bnc8Tex = null; this.bnc8Fb = null; this.bnc8Prog = null; this.noise10Tex = null; this.grain10Tex = null; this.bnc10Prog = null; this.veg10Prog = null; this.bnc8Dirty = true;
    this.cell8Tex = null;
    this.bloomA = [];
    this.bloomB = [];
  }

  /** v6 dynamics are active: the switch is on and the style carries them (only the materials style does). */
  get physOn(): boolean {
    return this.dynamics && (this.style.phys ?? 0) > 0;
  }

  /** v10.9: a set being built in the background, and a switch for tests that must draw the new set on the very next frame */
  private pend: { key: string; p: PendingPrograms<string> } | null = null;
  syncBuild = false;
  /** v10.9: build the first set now, so that a compile error reaches the caller. Call after choosing the effects. */
  prime(): void { if (!this.built) this.buildPrograms(); }
  /** Build (or fetch) the set for the current switches. With `later`, returns false while the browser is still compiling it,
   *  and the old set stays in use, so switching a v10 part never freezes the picture. */
  private buildPrograms(later = false): boolean {
    const gl = this.gl;
    const st = STYLE_INDEX[this.style.id];
    const c = this.useCache;
    const dy = this.physOn;
    const f10 = this.fx10On, v7Shader = this.v7 && !this.off7.has('shader');
    // v6 dynamics compile in with one define, so with them off the shaders are the v5 shaders exactly; the v7
    // performance path is one more define, so with it off the shaders are the v6 shaders exactly
    const defs = (dy ? '#define DYN 1\n' : '') + (v7Shader ? '#define V7 1\n' : '') + fx8Defines(this.fx8) + (this.fx8 && this.hdr && !this.off7.has('cell8') ? '#define CELL8 1\n' : '');
    // v9: one more set of defines, so with every v9 effect off each shader is the v8 shader exactly
    const defs8 = defs;
    // weather compiles into its own program only, so switching it never recompiles the scene shaders
    // v10: one more set, so with every v10 part off each shader is the v9 shader exactly
    const defs9 = defs + fx9Defines(this.fx9 & ~FX9_WX) + fx10Defines(f10 & ~FX10_POST);
    const D8 = (src: string) => (defs8 ? src.replace('precision highp sampler2D;\n', 'precision highp sampler2D;\n' + defs8) : src);
    const D = (src: string) => (defs9 ? src.replace('precision highp sampler2D;\n', 'precision highp sampler2D;\n' + defs9) : src);
    // v7: compiled sets are kept (a few), so switching the v6/v7 path or dynamics back and forth does not recompile
    const key = `${st}|${c}|${this.direct}|${defs9}`;
    const have = this.progSets.get(key);
    if (this.pend && this.pend.key !== key) { this.pend.p.drop(); this.pend = null; } // switched again meanwhile
    if (!have && later && this.pend && !this.pend.p.ready()) return false;
    const src = have || this.pend ? null : {
      surface: [D(surfaceVS(st, c)), D(surfaceFS(st, this.direct, c)), 'surface'],
      cache: [CACHE_VS, D(cacheFS(st)), 'cache'],
      ...(c && st === 3 ? { shell: [D(SHELL_VS), D(SHELL_FS), 'shell'] } : {}),
      nano: [D(NANO_VS), D(NANO_FS), 'nano'],
      spark: [PART_VS, D(SPARK_FS), 'spark'],
      shard: [PART_VS, D(SHARD_FS), 'shard'],
      bg: [QUAD_VS, D8(BG_FS), 'bg'],
      bgFar: [D(BG_VS), D(BG_FS), 'bg-far'],
      bright: [QUAD_VS, D(BRIGHT_FS), 'bright'],
      blur: [QUAD_VS, D(BLUR_FS), 'blur'],
      comp: [QUAD_VS, D(COMPOSITE_FS), 'composite'],
    } as Record<string, [string, string, string]>;
    if (src) this.pend = { key, p: startPrograms(gl, src) };
    if (!have && later && !this.pend!.p.ready()) return false;
    this.built = true;
    this.dynBuilt = dy;
    this.v7Built = this.v7;
    this.v7Shader = v7Shader;
    this.fx8Built = this.fx8;
    this.fx9Built = this.fx9 & ~FX9_WX;
    this.fx10Built = f10 & ~FX10_POST;
    this.mats = materialUniforms(this.style, (f10 & FX10.pbr) !== 0);
    this.soil12 = 0;
    this.cacheValid = false;
    this.texValid = false;
    if (have) { this.P = have; return true; }
    if (this.progSets.size >= 4) {
      const [k0, old] = this.progSets.entries().next().value as [string, typeof this.P];
      this.progSets.delete(k0);
      if (old !== this.P) for (const p of Object.values(old)) gl.deleteProgram(p.prog);
    }
    const pd = this.pend!; this.pend = null;
    this.P = pd.p.finish();
    this.progSets.set(key, this.P);
    return true;
  }

  private reliefMesh(per: number): MeshGL {
    const have = this.relief.get(per);
    if (have) return have;
    const gl = this.gl;
    const g = reliefGrid(-PAD, -PAD, this.gw + PAD, this.gh + PAD, per);
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, g.pos, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const ib = gl.createBuffer()!;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, g.idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    const m = { vao, count: g.idx.length, type: gl.UNSIGNED_INT };
    this.relief.set(per, m);
    return m;
  }

  get level(): EngineLevel {
    return (this.lean10 ? LEVELS10 : ENGINE_LEVELS)[this.quality.level];
  }

  resize(cssW: number, cssH: number, dpr: number, insetTop = 0, insetBottom = 0, insetRight = 0, insetLeft = 0): void {
    this.view.layout(cssW, cssH, dpr, insetTop, insetBottom, insetRight, insetLeft);
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.levelApplied = -1;
  }

  private freeT(t: Tgt | null): void {
    if (!t) return;
    const gl = this.gl;
    gl.deleteFramebuffer(t.fb);
    gl.deleteTexture(t.tex);
    if (t.depth) gl.deleteRenderbuffer(t.depth);
  }

  private makeT(w: number, h: number, depth: boolean): Tgt | null {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fb = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    let rb: WebGLRenderbuffer | null = null;
    if (depth) {
      rb = gl.createRenderbuffer()!;
      gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
    }
    const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const t = { fb, tex, depth: rb, w, h };
    if (!ok) { this.freeT(t); return null; }
    return t;
  }

  private applyQuality(): void {
    const lvl = this.quality.level;
    // v8.2.11: with a v8 effect on, Auto's resolution steps draw into part of the level's buffers (as EBR does), so a
    // step inside a level reallocates nothing; a fixed scale (benchmark half-res run) still resizes them
    const sc = this.v7 && !this.sub8 ? this.quality.scale : 1;
    const key = lvl + sc * 16 + (this.sub8 ? 64 : 0) + (this.lean10 ? 128 : 0); // v7: a resolution step inside a level reallocates the buffers too
    if (key === this.levelApplied) return;
    this.levelApplied = key;
    const q = this.level;
    const v = this.view;
    const pr = (q.pixelRatio === 0 ? v.dpr : Math.min(v.dpr, q.pixelRatio)) * sc;
    const cw = Math.max(1, Math.round(v.cssW * pr));
    const ch = Math.max(1, Math.round(v.cssH * pr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) { this.canvas.width = cw; this.canvas.height = ch; }
    this.freeT(this.scene); this.freeT(this.sceneB); this.sceneB = null; this.histSub[0] = 0;
    this.bloomA.forEach((t) => this.freeT(t));
    this.bloomB.forEach((t) => this.freeT(t));
    this.scene = null; this.bloomA = []; this.bloomB = [];
    if (this.hdr) {
      this.scene = this.makeT(cw, ch, true);
      if (!this.scene) {
        // float targets advertised but not renderable: draw directly
        this.hdr = false;
        this.direct = true;
        this.buildPrograms();
      } else {
        for (const d of [2, 4, 8]) {
          const a = this.makeT(Math.max(1, Math.round(cw / d)), Math.max(1, Math.round(ch / d)), false);
          const b = this.makeT(Math.max(1, Math.round(cw / d)), Math.max(1, Math.round(ch / d)), false);
          if (a && b) { this.bloomA.push(a); this.bloomB.push(b); }
        }
      }
    }
    // v7.0.1: the surface cache lives in grid space (its size depends on the level's cache density, never on the
    // render resolution), so a resolution-only step inside a level keeps it and its tiles instead of rebuilding it and
    // redrawing every texel on the step frame. Any other change (level, context restore, cache on/off) rebuilds it.
    const keep = this.v7 && this.cache !== null && this.cachePer === q.cache && this.useCache === (this.hdr && this.cacheEnabled);
    if (!keep) this.buildCache(q.cache);
    this.cachePer = q.cache;
    this.shards.cap = Math.min(this.shards.capacity, q.shards);
    this.sparks.cap = Math.min(this.sparks.capacity, q.sparks);
  }

  private freeCache(): void {
    const c = this.cache;
    if (!c) return;
    const gl = this.gl;
    gl.deleteFramebuffer(c.fb); gl.deleteTexture(c.a); gl.deleteTexture(c.b);
    this.freeLight10();
    this.cache = null;
  }

  /** (Re)build the surface cache targets; falls back to per-pixel evaluation when they are not renderable. */
  private buildCache(per: number): void {
    const gl = this.gl;
    this.freeCache();
    let ok = this.hdr && this.cacheEnabled;
    if (ok) {
      const w = (this.gw + PAD * 2) * per + 1, h = (this.gh + PAD * 2) * per + 1;
      const mk = () => {
        const t = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        return t;
      };
      const a = mk(), b = mk();
      const fb = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, a, 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, b, 0);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
      ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (ok) this.cache = { fb, a, b, w, h };
      else { gl.deleteFramebuffer(fb); gl.deleteTexture(a); gl.deleteTexture(b); }
    }
    this.cacheValid = false;
    if (ok !== this.useCache) { this.useCache = ok; if (this.built) this.buildPrograms(); }
  }

  /**
   * v7: compare this frame's visual state with the last one drawn. Sets which textures need uploading and marks
   * the cache tiles whose inputs changed (dilated by one tile, see TILE). Returns false when nothing in the cache
   * can have changed.
   */
  private diff7(chg: { field: boolean; attr: boolean; cls: boolean; dyn: boolean; phys: boolean; occ: boolean }, nano: boolean): boolean {
    const vs = this.vs, P = this.prev7, W = this.gw, n = this.gw * this.gh;
    const f = vs.field, a = vs.attr, c = vs.cls, d = vs.dyn, ph = this.dyn6.phys, fl = this.dyn6.flow, oc = this.occ;
    const tx = this.tilesX, tc = this.tileChg;
    const dynOn = this.physOn, occIn = this.style.id === 'nano';
    const shell = this.style.id === 'materials' && (this.style.shell ?? 0) > 0;
    tc.fill(0);
    let any = false;
    const why = this.why7;
    why.field = why.cls = why.dyn = why.phys = why.occ = why.shell = why.touch = 0;
    for (let i = 0; i < n; i++) {
      const i4 = i * 4;
      let hit = false;
      if (f[i4] !== P.field[i4] || f[i4 + 1] !== P.field[i4 + 1] || f[i4 + 3] !== P.field[i4 + 3]) { hit = true; chg.field = true; why.field++; }
      else if (f[i4 + 2] !== P.field[i4 + 2]) chg.field = true; // heat: uploaded, but not a cache input
      if (c[i4] !== P.cls[i4] || c[i4 + 1] !== P.cls[i4 + 1] || c[i4 + 2] !== P.cls[i4 + 2] || c[i4 + 3] !== P.cls[i4 + 3]) { hit = true; chg.cls = true; why.cls++; }
      if (d[i * 2] !== P.dyn[i * 2]) { hit = true; chg.dyn = true; why.dyn++; }
      else if (d[i * 2 + 1] !== P.dyn[i * 2 + 1]) chg.dyn = true;
      if (!chg.attr && (a[i4] !== P.attr[i4] || a[i4 + 1] !== P.attr[i4 + 1] || a[i4 + 2] !== P.attr[i4 + 2] || a[i4 + 3] !== P.attr[i4 + 3])) chg.attr = true;
      if (dynOn) {
        if (ph[i4] !== P.phys[i4] || ph[i4 + 1] !== P.phys[i4 + 1] || ph[i4 + 3] !== P.phys[i4 + 3] || fl[i4 + 3] !== P.flow[i4 + 3]) { hit = true; chg.phys = true; why.phys++; }
        else if (ph[i4 + 2] !== P.phys[i4 + 2] || fl[i4] !== P.flow[i4] || fl[i4 + 1] !== P.flow[i4 + 1] || fl[i4 + 2] !== P.flow[i4 + 2]) chg.phys = true;
      }
      if (nano && oc[i] !== P.occ[i]) { chg.occ = true; if (occIn) { hit = true; why.occ++; } }
      // the membrane breathes with time wherever organic matter is near, so those tiles are recomputed every frame
      if (shell && c[i4] > 0) { hit = true; why.shell++; }
      if (hit) {
        any = true;
        const x = i % W, y = (i / W) | 0;
        tc[((y + PAD) >> 4) * tx + ((x + PAD) >> 4)] = 1;
      }
    }
    // touch dent: everything within its exact reach of the old and new touch points, while it is not exactly zero
    const t = this.touch, pt = this.prevTouch;
    if ((t.s > 0 || pt.s > 0) && (t.s !== pt.s || t.x !== pt.x || t.y !== pt.y)) {
      any = true;
      why.touch = 1;
      for (const q of [t, pt]) {
        const x0 = Math.max(0, Math.floor((q.x - TOUCH_REACH + PAD) / TILE)), x1 = Math.min(tx - 1, Math.floor((q.x + TOUCH_REACH + PAD) / TILE));
        const y0 = Math.max(0, Math.floor((q.y - TOUCH_REACH + PAD) / TILE)), y1 = Math.min(this.tilesY - 1, Math.floor((q.y + TOUCH_REACH + PAD) / TILE));
        for (let yy = y0; yy <= y1; yy++) for (let xx = x0; xx <= x1; xx++) tc[yy * tx + xx] = 1;
      }
    }
    if (!any) { this.tileDirty.fill(0); return false; }
    const ty = this.tilesY, td = this.tileDirty;
    for (let yy = 0; yy < ty; yy++)
      for (let xx = 0; xx < tx; xx++) {
        let v = 0;
        for (let dy = -1; dy <= 1 && !v; dy++) {
          const y2 = yy + dy;
          if (y2 < 0 || y2 >= ty) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const x2 = xx + dx;
            if (x2 >= 0 && x2 < tx && tc[y2 * tx + x2]) { v = 1; break; }
          }
        }
        td[yy * tx + xx] = v;
      }
    return true;
  }

  private keep7(nano: boolean): void {
    const vs = this.vs, P = this.prev7;
    P.field.set(vs.field); P.attr.set(vs.attr); P.cls.set(vs.cls); P.dyn.set(vs.dyn);
    if (this.physOn) { P.phys.set(this.dyn6.phys); P.flow.set(this.dyn6.flow); }
    if (nano) P.occ.set(this.occ);
    this.prevTouch.x = this.touch.x; this.prevTouch.y = this.touch.y; this.prevTouch.s = this.touch.s;
  }

  /** Snap visual state to the world (after loading a save or experiment). */
  snap(): void {
    this.vs.lastTick = -1;
  }

  setTouch(gx: number, gy: number, on: boolean): void {
    this.touch.on = on;
    if (on) { this.touch.x = gx; this.touch.y = gy; }
    // v5: a press also pushes into the surface wave field, so matter ripples away from the finger
    this.vs.touch.on = on;
    if (on) { this.vs.touch.x = gx; this.vs.touch.y = gy; }
  }

  private spawnEvents(w: World): void {
    const ev = this.vs.events;
    const st = this.style;
    const lvl = this.level;
    const budget = Math.min(ev.count, lvl.shards > 500 ? 140 : 60);
    for (let k = 0; k < budget; k++) {
      // spread the budget across the whole event list
      const e = ev.count <= budget ? k : Math.floor((k * ev.count) / budget);
      const x = ev.x[e] + 0.5, y = ev.y[e] + 0.5;
      const m = ev.mat[e];
      const a = st.mats[m]?.albedo ?? [1, 1, 1];
      const v5 = st.id === 'materials';
      if (ev.kind[e] === EV_FRAGMENT) {
        const hot = w.temp[ev.y[e] * w.w + ev.x[e]] > 0.6;
        if (v5 && m === M.CRYSTAL) {
          // crystal fractures into fast, flat, glinting slivers
          for (let i = 0; i < 3; i++) {
            const ang = Math.random() * Math.PI * 2, sp = 4 + Math.random() * 6;
            this.shards.spawn(x, y, 1.4, Math.cos(ang) * sp, Math.sin(ang) * sp - 2, 4 + Math.random() * 5, 0.7 + Math.random() * 0.7, 0.22 + Math.random() * 0.2, a[0] * 0.8 + 0.2, a[1] * 0.8 + 0.2, a[2] * 0.8 + 0.2, NaN, NaN, 1);
          }
          this.sparks.spawn(x, y, 1.8, 0, 0, 0, 0.45, 1.1, a[0], a[1], a[2], NaN, NaN, 3, 0);
        } else if (v5 && m === M.REPLICATOR) {
          // living matter bursts into jelly droplets and spores that drift up and away
          const ang = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 2.5;
          this.shards.spawn(x, y, 1.2, Math.cos(ang) * sp, Math.sin(ang) * sp, 2 + Math.random() * 2, 0.9 + Math.random() * 0.7, 0.26 + Math.random() * 0.18, a[0], a[1], a[2], NaN, NaN, 2, 0.6);
          if (Math.random() < 0.6) this.sparks.spawn(x, y, 1.6, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 1 + Math.random(), 1.4 + Math.random() * 1.2, 0.18, 0.5, 0.95, 0.75, NaN, NaN, 1, -0.15);
        } else if (v5 && m === M.MESH) {
          // nanotech disassembles into cube fragments and loose motes
          for (let i = 0; i < 2; i++) {
            const ang = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 4;
            this.shards.spawn(x, y, 1.0, Math.cos(ang) * sp, Math.sin(ang) * sp - 1, 2 + Math.random() * 3, 0.6 + Math.random() * 0.6, 0.2, 0.5, 0.52, 0.6, NaN, NaN, 3);
          }
          this.sparks.spawn(x, y, 1.3, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, 1.5, 0.6, 0.2, 0.55, 0.7, 1.0, NaN, NaN, 2, 0.1);
        } else {
          const n = m === M.REPLICATOR ? 1 : 2;
          for (let i = 0; i < n; i++) {
            const ang = Math.random() * Math.PI * 2;
            const sp = 2 + Math.random() * 5;
            this.shards.spawn(x, y, 1.2, Math.cos(ang) * sp, Math.sin(ang) * sp - 2, 3 + Math.random() * 5, 0.7 + Math.random() * 0.8, 0.16 + Math.random() * 0.18, a[0], a[1], a[2]);
          }
        }
        if (hot) this.sparks.spawn(x, y, 1.5, (Math.random() - 0.5) * 6, -3 - Math.random() * 4, 2 + Math.random() * 3, 0.5 + Math.random() * 0.5, 0.35, 1.0, 0.45, 0.12);
      } else if (ev.kind[e] === EV_ASSEMBLE) {
        const ang = Math.random() * Math.PI * 2;
        const r = 2 + Math.random() * 2.5;
        // v5: each material assembles from its own kind of matter (glints, spores, motes)
        const kind = !v5 ? 0 : m === M.CRYSTAL ? 3 : m === M.REPLICATOR ? 1 : m === M.MESH ? 2 : 0;
        const rr = kind === 2 ? r * 1.8 : r;
        this.sparks.spawn(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr, 2.5, 0, 0, 0, 0.32, kind === 2 ? 0.25 : 0.4, a[0] * 0.9 + 0.2, a[1] * 0.9 + 0.2, a[2] * 0.9 + 0.2, x, y, kind);
      }
    }
    // embers above hot matter
    const f = this.vs.field;
    for (let k = 0; k < 24; k++) {
      const i = (Math.random() * w.n) | 0;
      if (f[i * 4 + 2] > 170 && Math.random() < 0.5) {
        const gx = w.params.gx, gy = w.params.gy;
        this.sparks.spawn((i % w.w) + Math.random(), ((i / w.w) | 0) + Math.random(), 1 + Math.random() * 2, -gx * 3 + (Math.random() - 0.5) * 2, -gy * 3 - Math.random() * 3 - (gy === 0 ? 2 : 0), 1 + Math.random() * 2, 0.8 + Math.random() * 0.9, 0.22, 1.0, 0.42 + Math.random() * 0.2, 0.1);
      }
    }
  }

  /** v6: chips and slivers thrown off along running cracks. */
  private spawnDebris(): void {
    const db = this.dyn6.debris;
    const st = this.style;
    for (let k = 0; k < db.count; k++) {
      const m = db.mat[k];
      const a = st.mats[m]?.albedo ?? [1, 1, 1];
      const ang = Math.random() * Math.PI * 2, sp = 1.5 + Math.random() * 3;
      if (m === M.CRYSTAL) this.shards.spawn(db.x[k], db.y[k], 1.6, Math.cos(ang) * sp, Math.sin(ang) * sp, 3 + Math.random() * 4, 0.6 + Math.random() * 0.6, 0.18 + Math.random() * 0.14, a[0] * 0.8 + 0.2, a[1] * 0.8 + 0.2, a[2] * 0.8 + 0.2, NaN, NaN, 1);
      else this.shards.spawn(db.x[k], db.y[k], 1.4, Math.cos(ang) * sp, Math.sin(ang) * sp, 2 + Math.random() * 3, 0.5 + Math.random() * 0.5, 0.16, 0.5, 0.52, 0.6, NaN, NaN, 3);
    }
  }

  /** Build microstructure instances grouped by kind (nano style). */
  private packInstances(w: World): number {
    const vs = this.vs;
    const pres = vs.presence, vis = vs.visMat;
    const W = this.gw, n = w.n;
    const cnt = this.kindCount;
    const meshOnly = this.style.id === 'materials';
    cnt.fill(0);
    for (let i = 0; i < n; i++) {
      const m = vis[i];
      if (m === 0 || pres[i] < 0.02) continue;
      if (meshOnly && m !== M.MESH) continue;
      const k = KIND_OF[m];
      if (k < 0) continue;
      cnt[k]++;
      if (m === M.MESH) {
        const x = i % W;
        const e = x + 1 < W ? w.type[i + 1] : 0;
        const s = i + W < n ? w.type[i + W] : 0;
        if (e === M.MESH || e === M.WALL) cnt[5]++;
        if (s === M.MESH || s === M.WALL) cnt[5]++;
      }
    }
    let off = 0;
    for (let k = 0; k < 6; k++) { this.kindOff[k] = off; off += cnt[k]; }
    const cur = this.kindOff.slice();
    const F = this.instF32, U = this.instU8;
    const put = (k: number, x: number, y: number, p: number, seed: number, i: number, mat: number) => {
      const j = cur[k]++;
      F[j * 5] = x; F[j * 5 + 1] = y; F[j * 5 + 2] = p; F[j * 5 + 3] = seed;
      const b = j * 20 + 16;
      U[b] = mat; U[b + 1] = w.energy[i]; U[b + 2] = w.gene[i]; U[b + 3] = Math.min(255, w.temp[i] * 255) | 0;
    };
    for (let i = 0; i < n; i++) {
      const m = vis[i];
      if (m === 0 || pres[i] < 0.02) continue;
      if (meshOnly && m !== M.MESH) continue;
      const k = KIND_OF[m];
      if (k < 0) continue;
      const x = i % W, y = (i / W) | 0;
      put(k, x, y, pres[i], hash01(i), i, m);
      if (m === M.MESH) {
        const e = x + 1 < W ? w.type[i + 1] : 0;
        const s = i + W < n ? w.type[i + W] : 0;
        if (e === M.MESH || e === M.WALL) put(5, x, y, pres[i], 0, i, m);
        if (s === M.MESH || s === M.WALL) put(5, x, y, pres[i], -Math.PI / 2, i, m);
      }
    }
    return off;
  }

  /**
   * Organic matter present (some class weight above 40 of 255, as in v5/v6)? Returns the grid rows [y0, y1] holding
   * any organic weight at all (the membrane's reach is measured from these), or null when the membrane is not drawn.
   */
  private organicRows(): [number, number] | null {
    const c = this.vs.cls, W = this.gw;
    let strong = false, y0 = -1, y1 = -1;
    for (let i = 0; i < c.length; i += 4) {
      const v = c[i];
      if (v > 0) {
        const y = ((i >> 2) / W) | 0;
        if (y0 < 0) y0 = y;
        y1 = y;
        if (v > 40) strong = true;
      }
    }
    return strong ? [y0, y1] : null;
  }

  private bindCommon(p: Program): void {
    const gl = this.gl;
    const u = p.u;
    const st = this.style;
    const lvl = this.level;
    gl.useProgram(p.prog);
    gl.uniformMatrix4fv(u.u_viewProj, false, this.view.viewProj);
    gl.uniform2f(u.u_grid, this.gw, this.gh);
    gl.uniform1f(u.u_maxDepth, st.maxDepth);
    gl.uniform4fv(u.u_iso, st.iso);
    gl.uniform4f(u.u_touch, this.touch.x, this.touch.y, this.touch.s, 3.5);
    gl.uniform1f(u.u_time, this.time);
    gl.uniform3fv(u.u_eye, this.view.eye);
    gl.uniform3fv(u.u_lightDir, st.light.dir);
    gl.uniform3fv(u.u_lightCol, st.light.color);
    if (this.fx8) {
      this.setFx8(u);
      if (u.u_env8 && this.env8Tex) {
        const e = env8Basis(st.light.dir);
        gl.uniformMatrix3fv(u.u_key8, false, e.key);
        gl.uniformMatrix3fv(u.u_rim8, false, e.rim);
        gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_CUBE_MAP, this.env8Tex); gl.uniform1i(u.u_env8, 9);
      }
      if (this.fx9 & FX9.skyEnv) this.setSky9(u);
      if (u.u_bounce8 && this.bnc8Tex) { gl.activeTexture(gl.TEXTURE10); gl.bindTexture(gl.TEXTURE_2D, this.bnc8Tex); gl.uniform1i(u.u_bounce8, 10); }
      if (u.u_cell8) { if (!this.cell8Tex) this.bakeCell8(); gl.activeTexture(gl.TEXTURE11); gl.bindTexture(gl.TEXTURE_2D, this.cell8Tex); gl.uniform1i(u.u_cell8, 11); }
    }
    if (this.fx10Built) {
      this.setFx10(u);
      if (u.u_hist10) {
        gl.uniformMatrix4fv(u.u_prevVP10, false, this.histVP); gl.uniform4fv(u.u_histSub10, this.histSub);
        gl.activeTexture(gl.TEXTURE13); gl.bindTexture(gl.TEXTURE_2D, this.sceneB ? this.sceneB.tex : this.texField); gl.uniform1i(u.u_hist10, 13);
      }
      if (u.u_cacheC && this.light10) { gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_2D, this.light10.c); gl.uniform1i(u.u_cacheC, 12);
        const ha = 0.5 / lvl.cache, hb = 0.5 / this.light10.per, X = this.gw + PAD * 2, Y = this.gh + PAD * 2; // uv of A -> uv of C
        gl.uniform4f(u.u_uvC10, (X + 2 * ha) / (X + 2 * hb), (Y + 2 * ha) / (Y + 2 * hb), (hb - ha) / (X + 2 * hb), (hb - ha) / (Y + 2 * hb)); }
    }
    gl.uniform1f(u.u_detail, lvl.detail);
    gl.uniform1i(u.u_shadowSteps, lvl.shadowSteps);
    gl.uniform4fv(u.u_mA, this.mats.A);
    gl.uniform4fv(u.u_mB, this.mats.B);
    gl.uniform3fv(u.u_mE, this.mats.E);
    gl.uniform4fv(u.u_plate, st.plate);
    gl.uniform1i(u.u_direct, this.direct ? 1 : 0);
    gl.uniform1f(u.u_heatView, this.heatView ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.texField); gl.uniform1i(u.u_field, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.texAttr); gl.uniform1i(u.u_attr, 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.texOcc); gl.uniform1i(u.u_occ, 2);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.texCls); gl.uniform1i(u.u_cls, 3);
    gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, this.texDyn); gl.uniform1i(u.u_dyn, 4);
    if (u.u_phys) { gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, this.texPhys); gl.uniform1i(u.u_phys, 7); }
    if (u.u_flow) { gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D, this.texFlow); gl.uniform1i(u.u_flow, 8); }
    if (u.u_grain10) { if (!this.grain10Tex) this.makeGrain10(); gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, this.grain10Tex); gl.uniform1i(u.u_grain10, 15); }
    if (u.u_noise10) { if (!this.noise10Tex) this.makeNoise10(); gl.activeTexture(gl.TEXTURE14); gl.bindTexture(gl.TEXTURE_2D, this.noise10Tex); gl.uniform1i(u.u_noise10, 14); }
    gl.uniform1f(u.u_wave, st.wave ?? 0);
    gl.uniform1f(u.u_shell, st.shell ?? 0);
    // texel centres sit exactly on grid positions: texel i of the cache is at -PAD + i / per
    const hx = 0.5 / lvl.cache;
    gl.uniform4f(u.u_cacheRect, -PAD - hx, -PAD - hx, this.gw + PAD + hx, this.gh + PAD + hx);
    if (this.cache && u.u_cacheA) {
      gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.cache.a); gl.uniform1i(u.u_cacheA, 5);
      gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, this.cache.b); gl.uniform1i(u.u_cacheB, 6);
    }
  }

  draw(w: World, _now: number, dt: number): void {
    const gl = this.gl;
    if (this.lost || gl.isContextLost()) return;
    const t0 = performance.now();
    this.gpuT?.frameStart();
    this.dbgUpBytes = 0;
    this.dbgPhysUp = false;
    let tp = this.mark('pre', t0);
    this.applyQuality();
    const lvl = this.level;
    const sec = Math.min(Math.max(dt, 0), 100) / 1000;
    this.time = (this.time + sec) % 3600;
    // touch dent eases in and out
    this.touch.s += ((this.touch.on ? 1 : 0) - this.touch.s) * (1 - Math.exp(-sec * 14));

    // ---- adapter + uploads
    const jumped = this.vs.update(w, Math.min(dt, 100));
    if (jumped) { this.shards.clear(); this.sparks.clear(); } else this.spawnEvents(w);
    if (this.quality.fine !== this.v7) { this.quality.fine = this.v7; this.quality.scaleIdx = 0; }
    this.quality.v8 = this.v7 && this.fx8 !== 0 && !this.off7.has('ng8');
    if (this.quality.steady !== this.lean10) { this.quality.steady = this.lean10; this.quality.scaleIdx = 0; this.quality.shed = 0; this.quality.newScene('', performance.now()); this.scale10 = this.quality.scale; if (this.lean10) { this.ebrOn = false; } }
    this.quality.rays10 = (this.fx10On & FX10_RAYS) !== 0;
    {
      // half a second from one step to the next; at once for a new scene and for the benchmark's fixed scales
      const to = this.quality.scale, d = sec * 0.25;
      this.scale10 = jumped || this.quality.forceScale !== undefined || this.syncBuild ? to : this.scale10 < to ? Math.min(to, this.scale10 + d) : Math.max(to, this.scale10 - d);
    }
    this.quality.v10 = !this.lean10 && this.v7 && (this.fx10On & FX10_SHED) !== 0 && !this.off7.has('shed10');
    if (this.fx10On) this.easeShed10(sec);
    const only10 = this.built && !this.syncBuild; // a v10 part alone switched: build behind the running picture
    if (!this.built || this.physOn !== this.dynBuilt || this.v7 !== this.v7Built || (this.v7 && !this.off7.has('shader')) !== this.v7Shader || this.fx8 !== this.fx8Built || (this.fx9 & ~FX9_WX) !== this.fx9Built) this.buildPrograms();
    else if ((this.fx10On & ~FX10_POST) !== this.fx10Built) this.buildPrograms(only10);
    else if (this.pend) { this.pend.p.drop(); this.pend = null; } // switched back before it was ready
    this.earth12(!w.ext?.plants || this.style.id !== 'materials' ? 0 : w.ext.env && w.ext.plants.given < 20000 ? 2 : 1);
    if ((this.fx9 & (FX9.sky | FX9.terrain)) === (FX9.sky | FX9.terrain)) this.bakeTerrain9();
    if (this.fx8 & FX8.env) this.bakeEnv8();
    if (this.fx10On & FX10.pbr) this.bakeSh10();
    if (this.fx9 & FX9.sky) this.bakeSky9();
    if (this.physOn) {
      const tq = performance.now();
      this.dyn6.update(w, this.vs, Math.min(dt, 100), jumped, this.vs.touch);
      this.spawnDebris();
      // at rest the fields are all zero: skip the uploads (the textures already hold the rest state)
      if (!(this.dyn6.idle && this.physZero)) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.texPhys);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, this.dyn6.phys);
        gl.bindTexture(gl.TEXTURE_2D, this.texFlow);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, this.dyn6.flow);
        this.physZero = this.dyn6.idle;
        this.dbgPhysUp = true;
      }
      this.physMs = this.physMs * 0.9 + (performance.now() - tq) * 0.1;
    }
    const pres = this.vs.presence;
    const inst = this.style.id === 'nano' || this.style.id === 'materials';
    if (this.style.id === 'nano') for (let i = 0; i < this.occ.length; i++) this.occ[i] = (pres[i] * 255) | 0;
    else if (inst) {
      // v5 materials: only the nanotech mesh carries instanced microstructure
      const vis = this.vs.visMat;
      for (let i = 0; i < this.occ.length; i++) this.occ[i] = vis[i] === M.MESH ? (pres[i] * 255) | 0 : 0;
    }
    const nano = inst;
    // v7: upload only the textures whose contents changed, and recompute only the cache tiles they affect
    const chg = { field: true, attr: true, cls: true, dyn: true, phys: true, occ: true };
    let cacheAll = true, cacheSome = true;
    if (this.v7) {
      const valid = this.texValid && this.cacheValid && !jumped;
      if (valid) {
        chg.field = chg.attr = chg.cls = chg.dyn = chg.phys = chg.occ = false;
        cacheSome = this.diff7(chg, nano);
        cacheAll = false;
        this.ebrPlan(dt);
        cacheSome = this.b2aPlan(cacheSome) || cacheSome;
      }
      if (!this.cacheValid || jumped) { cacheAll = true; cacheSome = true; }
      if (jumped) { this.ebrOn = false; this.ebrBusyRun = 0; this.ebrCalmRun = 0; } // a new scene starts sharp
      if (!this.texValid || jumped) { chg.field = chg.attr = chg.cls = chg.dyn = chg.occ = true; }
      // debug switches: turn one v7 saving off (the diff still runs, so switching back is seamless)
      if (this.off7.has('tiles')) { cacheAll = true; cacheSome = true; }
      // v8.2.3 device profile: hold the surface cache as it is (no redraw) to measure what its redraw costs
      if (this.skip.has('cache') && this.cacheValid && !jumped) { cacheAll = false; cacheSome = false; }
      if (this.off7.has('uploads')) { chg.field = chg.attr = chg.cls = chg.dyn = chg.phys = chg.occ = true; }
    }
    gl.activeTexture(gl.TEXTURE0);
    let skipped = 0;
    if (chg.field) {
      gl.bindTexture(gl.TEXTURE_2D, this.texField);
      if (this.fieldHalf) {
        const src = this.vs.field, dst = this.fieldF;
        for (let i = 0; i < src.length; i++) dst[i] = src[i] * (1 / 255);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.FLOAT, this.fieldF);
      } else {
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, this.vs.field);
      }
      gl.generateMipmap(gl.TEXTURE_2D);
    } else skipped++;
    if (chg.attr) {
      gl.bindTexture(gl.TEXTURE_2D, this.texAttr);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, this.vs.attr);
    } else skipped++;
    if (chg.cls) {
      gl.bindTexture(gl.TEXTURE_2D, this.texCls);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, this.vs.cls);
      gl.generateMipmap(gl.TEXTURE_2D);
    } else skipped++;
    if (chg.dyn) {
      gl.bindTexture(gl.TEXTURE_2D, this.texDyn);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RG, gl.FLOAT, this.vs.dyn);
    } else skipped++;
    if (nano) {
      if (chg.occ) {
        gl.bindTexture(gl.TEXTURE_2D, this.texOcc);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RED, gl.UNSIGNED_BYTE, this.occ);
        gl.generateMipmap(gl.TEXTURE_2D);
      } else skipped++;
    }
    this.uploadsSkipped = skipped;
    if (chg.field || chg.cls) this.bnc8Dirty = true;
    {
      const n = this.gw * this.gh;
      let b = 0;
      if (chg.field) b += n * (this.fieldHalf ? 16 : 4);
      if (chg.attr) b += n * 4;
      if (chg.cls) b += n * 4;
      if (chg.dyn) b += n * 8;
      if (nano && chg.occ) b += n;
      if (this.dbgPhysUp) b += n * 8;
      this.dbgUpBytes = b;
    }
    if (this.v7) { this.keep7(nano); this.texValid = true; }
    let nInst = 0;
    if (nano) {
      nInst = this.packInstances(w);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.instU8, 0, nInst * 20);
      this.dbgUpBytes += nInst * 20;
    }
    this.instCount = nInst;
    this.shards.step(sec, w.params.gx, w.params.gy, 14, 1.2);
    this.sparks.step(sec, w.params.gx, w.params.gy, 2, 1.8);
    this.trim(w, _now);
    if (w.ext?.fluid && !this.water11) this.water11 = new WaterLayer(gl, this.gw, this.gh, TONEMAP);
    const wet = !!w.ext?.fluid && this.water11!.prepare(w);
    if (w.ext?.plants && !this.plants12) this.plants12 = new PlantLayer(gl, this.gw, this.gh, TONEMAP);
    const shade12 = !this.skip.has('plantshadow');
    // v13: the sun moves over the plants; matter keeps its studio light, whose shadows are cached
    const sky13 = w.ext?.env;
    const light12 = sky13 ? this.sunlight13(hourTint(sky13).slant) : this.style.light.dir;
    const grown = !!w.ext?.plants && !this.skip.has('plants') && this.plants12!.prepare(w, light12, { shadow: shade12 });
    if (sky13 && !this.weather13) this.weather13 = new WeatherLayer(gl, this.gw, this.gh, TONEMAP);
    if (w.ext?.life && !this.life14) this.life14 = new LifeLayer(gl, this.gw, this.gh, TONEMAP);
    const living14 = !!w.ext?.life && !this.heatView && !this.skip.has('life14') && this.life14!.prepare(w);
    const windy13 = !!sky13 && !this.heatView && !this.skip.has('weather13') && this.weather13!.prepare(w);
    const open14 = this.openNow = windy13 && this.sky13 && this.open14 && !this.skip.has('open14');
    const struck = w.ext?.strikes;
    if (struck) { this.strike14 ??= new StrikeLayer(gl, this.gw, this.gh, TONEMAP); this.strike14.prepare(w, struck, sec); }
    const stormy = windy13 && this.sky13 && !this.skip.has('storm14') && (this.storm14 > 0 || (this.storm !== null && this.storm.flash > 0));
    if (open14 || stormy) { this.openSky ??= new OpenSky(gl, this.gw, this.gh); this.openSky.stormy = stormy && this.storm14 > 0; this.openSky.still = this.calm14; this.openSky.share = this.ebrOn || lvl.detail === 0 ? 0.5 : 1; this.openSky.prepare(w, sky13!, sec); }
    if (windy13) { this.weather13!.pour = open14 ? this.openSky!.pour : stormy ? this.openSky!.brew : 0; this.weather13!.white = open14 ? this.openSky!.white : 0; }
    if (stormy) { this.storm ??= new Storm(gl, this.gw, this.gh); this.storm.often = this.storm14; this.storm.calm = this.calm14; this.storm.acts = (struck?.bolts ?? 0) > 0; if (struck && struck.seq > this.lastBolt) this.storm.land(this.openSky!.seconds, struck.x, struck.y); this.storm.step(this.openSky!.seconds); }
    this.lastBolt = struck?.seq ?? 0;
    const flash = stormy ? this.storm!.flash : 0;
    if (this.openSky) this.openSky.flash = flash;
    if (windy13) { const q = this.weather13!.bolt; q[0] = this.storm?.x ?? 0; q[1] = this.storm?.y ?? 0; q[2] = flash; }
    const nShard = this.shards.pack(false);
    const nSpark = this.sparks.pack(true);
    this.uploadMs = performance.now() - t0;
    tp = this.mark('upload', tp);

    let draws0 = 0;
    // ---- camera
    const v = this.view;
    v.update();
    const vm = v.viewM;
    const camR = [vm[0], vm[4], vm[8]];
    const camU = [vm[1], vm[5], vm[9]];

    // B1 (v7.0.2): render passes that rewrite their whole target start with a clear and drop depth they no longer
    // need, so a tile-based GPU (every iPhone) skips loading old contents and storing dead depth. Pixels are unchanged.
    const b1 = this.v7 && !this.off7.has('b1');
    // ---- surface cache (view independent)
    if (this.cache && this.useCache) {
      const c = this.cache;
      // v10: make the light target before the cache is bound for drawing (making it unbinds the framebuffer)
      const want10 = (this.fx10On & FX10_LIGHT) !== 0;
      if (want10) this.ensureLight10(); else this.light10Valid = false;
      gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb);
      gl.viewport(0, 0, c.w, c.h);
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      // the cache's own textures must not be bound for sampling while they are render targets
      gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, null);
      gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, null);
      const p = this.P.cache;
      this.why7.full = !this.v7 || cacheAll ? 1 : 0;
      this.why7.tiles = 0;
      const rects10: number[] = [];
      this.light10Share = 0;
      if (!this.v7 || cacheAll) {
        this.b2aCarry.fill(0); // a full pass refreshes every tile, including any held back by B2a
        this.why7.b2a = 0;
        // v7.0.2 (B1): the full pass rewrites every texel of both targets, so start it with a clear: a tile-based GPU
        // then skips loading the old contents from memory. Pixels are unchanged (the quad overwrites them all).
        if (b1) gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(p.prog);
        this.bindCommon(p);
        gl.bindVertexArray(this.quad);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        draws0++;
        this.cacheShare = this.cacheShare * 0.9 + 0.1;
      } else if (cacheSome) {
        // v7: recompute only the dirty tiles; merged into runs along each tile row, drawn with a scissor so the
        // full-target quad (and so every texel's interpolated position) is exactly the one a full pass uses
        gl.useProgram(p.prog);
        this.bindCommon(p);
        gl.bindVertexArray(this.quad);
        gl.enable(gl.SCISSOR_TEST);
        const per = lvl.cache, tx = this.tilesX, ty = this.tilesY, td = this.tileDirty;
        const px = (t: number, max: number, last: number) => (t >= last ? max : t * TILE * per);
        let n = 0;
        for (let yy = 0; yy < ty; yy++) {
          let xx = 0;
          while (xx < tx) {
            if (!td[yy * tx + xx]) { xx++; continue; }
            let x2 = xx;
            while (x2 + 1 < tx && td[yy * tx + x2 + 1]) x2++;
            // grow the run down rows that have exactly the same run, to save draw calls
            let y2 = yy;
            const same = (r: number) => {
              for (let k = xx; k <= x2; k++) if (!td[r * tx + k]) return false;
              return (xx === 0 || !td[r * tx + xx - 1]) && (x2 === tx - 1 || !td[r * tx + x2 + 1]);
            };
            while (y2 + 1 < ty && same(y2 + 1)) y2++;
            const X0 = px(xx, c.w, tx), X1 = px(x2 + 1, c.w, tx), Y0 = px(yy, c.h, ty), Y1 = px(y2 + 1, c.h, ty);
            gl.scissor(X0, Y0, X1 - X0, Y1 - Y0);
            if (want10) rects10.push(X0, Y0, X1 - X0, Y1 - Y0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            draws0++;
            for (let r = yy; r <= y2; r++) for (let k = xx; k <= x2; k++) { td[r * tx + k] = 0; n++; }
            xx = x2 + 1;
          }
        }
        gl.disable(gl.SCISSOR_TEST);
        this.cacheShare = this.cacheShare * 0.9 + (n / (tx * ty)) * 0.1;
        this.why7.tiles = n;
      } else this.cacheShare *= 0.9;
      // v10: light the tiles whose heights were just redrawn (all of them after a full pass, or when C is new)
      if (want10 && this.light10) { const full = !this.v7 || cacheAll; if (full || !this.light10Valid || rects10.length) draws0 += this.drawLight10(full ? null : rects10); }
      this.cacheValid = true;
      tp = this.mark('cache', tp);
    }

    // v8.2: bake bounce light after the uploads (it reads their mips); the scene pass sets its own state after this
    // (not while shedding: the plate skips bounce then; the bake stays dirty and runs once shedding ends)
    if ((this.fx8 & FX8.bounce) && !this.shed8 && (this.bnc8Dirty || this.bake8Always || !this.bnc8Tex || this.bncLean !== this.lean10)) { this.bakeBounce8(); draws0++; tp = this.mark('bake8', tp); }
    // ---- scene
    // v10: draw into the other target and keep the last one readable
    const wantH = (this.fx10On & FX10_HIST) !== 0 && this.scene !== null;
    if (wantH) {
      if (!this.sceneB) { this.sceneB = this.makeT(this.scene!.w, this.scene!.h, true); this.histSub[0] = 0; }
      if (this.sceneB) { const t = this.scene; this.scene = this.sceneB; this.sceneB = t; }
    } else if (this.sceneB) { this.freeT(this.sceneB); this.sceneB = null; this.histSub[0] = 0; }
    this.histOn = wantH && this.sceneB !== null;
    if (this.fx10On & FX10.taa) {
      let d = 0; const a = this.histVP, b = this.view.viewProj;
      for (let i = 0; i < 16; i++) d = Math.max(d, Math.abs(a[i] - b[i]));
      this.move10 = d > 1e-5 ? 1 : this.move10 > 0.1 ? this.move10 * 0.6 : 0;
    } else this.move10 = 0;
    if (jumped) this.histSub[0] = 0; // another scene: nothing to carry over
    const tgt = this.scene;
    gl.bindFramebuffer(gl.FRAMEBUFFER, tgt ? tgt.fb : null);
    // EBR (v7.0.4): on a busy frame draw the scene into the lower-left part of its target; the composite scales it up
    const auto = this.v7 ? this.quality.scale : 1;
    const fr = tgt && this.lean10 && this.sub8 ? this.scale10 : tgt && this.sub8 ? (this.ebrOn ? Math.min(auto, this.ebrScale) : auto) : tgt && this.ebrOn ? Math.min(1, this.ebrScale / auto) : 1;
    const sw = tgt ? Math.max(1, Math.round(tgt.w * fr)) : this.canvas.width, sh = tgt ? Math.max(1, Math.round(tgt.h * fr)) : this.canvas.height;
    this.sceneFrac = fr;
    this.why7.ebr = fr < 1 ? 1 : 0;
    gl.viewport(0, 0, sw, sh);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(true);
    // B1: every scene pixel is drawn each frame (the background covers whatever matter leaves), so clearing colour
    // too costs nothing and spares a tile-based GPU loading last frame's scene target
    gl.clear(b1 ? gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT : gl.DEPTH_BUFFER_BIT);
    let draws = draws0, tris = 0;
    const v7 = this.v7;
    // v8.2.5: Light (forceDensity 1) applies only while a v8 effect is on, so all eight off stays the v7 image exactly
    const per8 = this.forceDensity !== undefined && this.fx8 !== 0 ? this.forceDensity : lvl.density;
    this.meshPer8 = per8;
    const mesh = this.reliefMesh(per8);
    // rows of the picture (from below) that the tool bars hide, less a margin that keeps the seam behind the first bar
    const dockPx = this.lean10 && this.dockTop > 0 && !this.off7.has('dock10') ? Math.max(0, Math.floor(((v.cssH - this.dockTop - 14) / v.cssH) * sh)) : 0;
    const dockLo = dockPx > 0 ? Math.max(0, Math.ceil(((v.cssH - this.dockEnd + 8) / v.cssH) * sh)) : 0;
    const drawBg = (far: boolean) => {
      if (open14) { draws += this.openSky!.drawLand(sky13!, w, this.weather13!, { inv: v.inv, eye: v.eye, direct: this.direct, quad: this.quad }); return; }
      const bp = far ? this.P.bgFar : this.P.bg;
      gl.useProgram(bp.prog);
      gl.uniform1i(bp.u.u_style, STYLE_INDEX[this.style.id]);
      gl.uniform1i(bp.u.u_direct, this.direct ? 1 : 0);
      if (this.fx8) this.setFx8(bp.u);
      if (far && (this.fx9 & FX9.sky) && this.sky9Tex) {
        // v9.2: under load (early busy resolution engaged) the terrain detail is shed first; the sky cube keeps the land
        this.ter9Detail = !(this.ebrOn && !this.off7.has('shed9'));
        this.setSky9(bp.u);
        gl.uniformMatrix4fv(bp.u.u_inv9, false, v.inv);
        gl.uniform3fv(bp.u.u_eye9, v.eye);
        gl.activeTexture(gl.TEXTURE12); gl.bindTexture(gl.TEXTURE_CUBE_MAP, this.sky9Tex); gl.uniform1i(bp.u.u_sky9, 12);
      }
      gl.bindVertexArray(this.quad);
      if (far && dockPx > 0 && (this.fx9 & FX9.sky) && this.sky9Tex) {
        // v10.10: the land behind the tool bars comes from the sky cube (one read a pixel); the rest is drawn in full
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, dockPx, sw, sh - dockPx); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (dockLo > 0) { gl.scissor(0, 0, sw, dockLo); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); draws++; }
        this.ter9Detail = false; this.setSky9(bp.u);
        gl.scissor(0, dockLo, sw, Math.max(0, dockPx - dockLo)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.disable(gl.SCISSOR_TEST);
        this.ter9Detail = true; draws++;
      } else gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      draws++;
    };
    const drawMicro = () => {
      if (!(nano && nInst > 0) || this.skip.has('micro')) return;
      const p = this.P.nano;
      this.bindCommon(p);
      for (let k = 0; k < 6; k++) {
        const c = this.kindCount[k];
        if (!c) continue;
        const lo = this.style.id === 'materials' && (k === 2 || k === 5) && (lvl.detail < 1 || c > 2500);
        const mi = lo ? (k === 2 ? 6 : 7) : k;
        const h8 = this.fx8 !== 0 && !this.off7.has('hull8');
        const mm = (h8 ? this.micro8 : this.micro)[mi];
        // v7: back faces of these closed convex meshes are always hidden by their front faces
        if (v7 && (h8 ? CULLABLE8 : CULLABLE)[mi] && !this.off7.has('cull') && !this.off7.has('cull' + mi)) gl.enable(gl.CULL_FACE); else gl.disable(gl.CULL_FACE);
        gl.bindVertexArray(mm.vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
        const base = this.kindOff[k] * 20;
        gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 20, base);
        gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 20, base + 16);
        gl.uniform1i(p.u.u_kind, k);
        gl.uniform1f(p.u.u_zBase, this.style.id === 'materials' ? 0.55 : 0);
        gl.uniform1i(p.u.u_v5, this.style.id === 'materials' ? 1 : 0);
        gl.drawElementsInstanced(gl.TRIANGLES, mm.count, gl.UNSIGNED_SHORT, 0, c);
        draws++; tris += (mm.count / 3) * c;
      }
      gl.disable(gl.CULL_FACE);
    };
    const drawSurface = () => {
      this.bindCommon(this.P.surface);
      gl.bindVertexArray(mesh.vao);
      if (!this.skip.has('surface')) gl.drawElements(gl.TRIANGLES, mesh.count, mesh.type, 0);
      draws++; tris += mesh.count / 3;
    };
    // v9.4 vegetation: instanced plants and rocks on the valley floor (see veg9.ts), alpha-tested with depth writes.
    // v9.9: in the v7 order it draws before the backdrop, so the backdrop's (costly) terrain pixels under plants and rocks
    // fail the depth test before shading; the picture is the same (the cards are opaque and nearer than the backdrop)
    const drawVeg9 = () => {
      this.veg9Count = 0;
      if (open14) return;
      if ((this.fx9 & FX9.veg) && (this.fx9 & FX9.terrain) && (this.fx9 & FX9.sky) && this.ground9Tex && this.s9[4] > 0 && !this.skip.has('veg')) {
        const lean = this.lean10;
        if (lean ? !this.veg10Prog : !this.veg9Prog) { if (lean) this.veg10Prog = program(gl, VEG9_VS, VEG10_FS, 'veg10'); else this.veg9Prog = program(gl, VEG9_VS, VEG9_FS, 'veg9'); }
        const p = (lean ? this.veg10Prog : this.veg9Prog)!, u = p.u, VS9 = VEG_SETS[this.landscape] ?? VEG_SETS[0];
        // the floor the camera sees: corner and edge rays meet the ground plane (rays above the horizon stop at R)
        const R = 7000, gy = TERRAIN9.groundY, I = v.inv, e = v.eye;
        let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
        for (const [nx, ny] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) {
          const un = (z: number) => { const W = I[3] * nx + I[7] * ny + I[11] * z + I[15]; return [(I[0] * nx + I[4] * ny + I[8] * z + I[12]) / W, (I[1] * nx + I[5] * ny + I[9] * z + I[13]) / W, (I[2] * nx + I[6] * ny + I[10] * z + I[14]) / W]; };
          const a = un(-1), b = un(1), dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
          let k = dy < -1e-6 ? (gy - e[1]) / dy : Infinity;
          const hl = Math.hypot(dx, dz) || 1;
          if (!(k * hl < R)) k = R / hl;
          const px = e[0] + dx * k, pz = e[2] + dz * k;
          x0 = Math.min(x0, px); x1 = Math.max(x1, px); z0 = Math.min(z0, pz); z1 = Math.max(z1, pz);
        }
        // plants rooted just below the bottom edge still reach into the picture (9.9 exp.2)
        z1 += VS9.height * 2.5;
        const shed = this.ebrOn && !this.off7.has('shed9');
        const NMAX = shed ? 3000 : 6000;
        let cell = 22;
        const area = Math.max(1, (x1 - x0) * (z1 - z0));
        if (area / (cell * cell) > NMAX) cell = Math.sqrt(area / NMAX);
        // v10.10: whole steps only; a spacing that followed the view moved every plant on every frame of a pinch
        if (lean && cell > 22) cell = 22 * Math.pow(1.25, Math.ceil(Math.log(cell / 22) / Math.log(1.25)));
        const gx0 = Math.floor(x0 / cell) * cell, gz0 = Math.floor(z0 / cell) * cell;
        const nxC = Math.max(1, Math.ceil((x1 - gx0) / cell)), nzC = Math.max(1, Math.ceil((z1 - gz0) / cell));
        // whole rows only: cutting the count at NMAX dropped the nearest rows, which ended the grass on a line above the
        // bottom edge (9.9 exp.2); rounding up may draw a few per cent more than NMAX
        const n = nxC * nzC;
        this.veg9Count = n;
        gl.useProgram(p.prog);
        this.setSky9(u);
        gl.uniformMatrix4fv(u.u_viewProj, false, v.viewProj);
        gl.uniform3fv(u.u_eye, v.eye);
        gl.uniform3fv(u.u_camR, camR);
        gl.uniform4f(u.u_grid9, gx0, gz0, cell, nxC);
        gl.uniform4f(u.u_veg9, this.time, this.s9[3], Math.min(1, this.s9[4]), R);
        gl.uniform4f(u.u_vegA9, VS9.grass[0], VS9.grass[1], VS9.grass[2], VS9.rocks);
        gl.uniform4f(u.u_vegB9, VS9.tip[0], VS9.tip[1], VS9.tip[2], VS9.alt_);
        gl.uniform4f(u.u_vegC9, VS9.alt[0], VS9.alt[1], VS9.alt[2], VS9.height);
        gl.uniform4f(u.u_vegD9, VS9.rock[0], VS9.rock[1], VS9.rock[2], VS9.density);
        gl.uniform2f(u.u_vegE9, VS9.maxH, VS9.maxSlope);
        // v9.8: plants and rocks in the ground's sun shadow (not under load); fewer blades on far plants
        gl.uniform2f(u.u_vegF9, (this.fx9 & FX9.shadows) && !shed ? 1 : 0, (this.fx9 & FX9.detail) ? 1 : 0);
        // the plate's screen rectangle (its corners projected, shrunk 2% for the frame's bevel)
        { const M = v.viewProj; let ax = Infinity, ay = Infinity, bx = -Infinity, by = -Infinity;
          for (const [wx, wy] of [[0, 0], [this.gw, 0], [0, -this.gh], [this.gw, -this.gh]]) {
            const cw = M[3] * wx + M[7] * wy + M[11] * PICK_Z9 + M[15];
            const nx = (M[0] * wx + M[4] * wy + M[8] * PICK_Z9 + M[12]) / cw, ny = (M[1] * wx + M[5] * wy + M[9] * PICK_Z9 + M[13]) / cw;
            ax = Math.min(ax, nx); bx = Math.max(bx, nx); ay = Math.min(ay, ny); by = Math.max(by, ny);
          }
          const sx = (bx - ax) * 0.02, sy = (by - ay) * 0.02;
          gl.uniform4f(u.u_occ9, ax + sx, ay + sy, bx - sx, by - sy); }
        gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND);
        gl.bindVertexArray(this.quad);
        if (dockPx > 0) {
          gl.enable(gl.SCISSOR_TEST);
          if (dockLo > 0) { gl.scissor(0, 0, sw, dockLo); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); draws++; tris += n * 2; }
          gl.scissor(0, dockPx, sw, sh - dockPx);
        }
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
        if (dockPx > 0) gl.disable(gl.SCISSOR_TEST);
        draws++; tris += n * 2;
      }
    };
    if (!v7 || this.off7.has('order')) {
      // v6 order: background, relief, microstructures
      drawBg(false);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      drawSurface();
      tp = this.mark('surface', tp);
      drawMicro();
    } else {
      // v7 order: the microstructures first, so the relief's (much costlier) pixels under them fail the depth test
      // before shading; the relief uses LESS so ties still go to the microstructure, as they did when it drew last.
      // The background goes last at the far plane and shades only the pixels nothing else covered.
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      drawMicro();
      tp = this.mark('micro', tp);
      gl.depthFunc(gl.LESS);
      drawSurface();
      if (!this.off7.has('veg9late')) drawVeg9(); // (test switch: the 9.8 position, after the scene)
      gl.depthFunc(gl.LEQUAL);
      gl.depthMask(false);
      drawBg(true);
      gl.depthMask(true);
      tp = this.mark('surface', tp);
    }
    // v5 organic membrane over living colonies (translucent, after the opaque scene)
    const shellP = this.P.shell;
    const org = shellP && lvl.detail > 0 && (this.style.shell ?? 0) > 0 ? this.organicRows() : null;
    if (shellP && org && !this.skip.has('shell')) { // Low drops the membrane layer (a second mesh pass) to keep its frame budget
      this.bindCommon(shellP);
      gl.bindVertexArray(mesh.vao);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      if (!v7 || this.off7.has('shellrows')) gl.drawElements(gl.TRIANGLES, mesh.count, mesh.type, 0);
      else {
        // v7: only the mesh rows the membrane can reach. Elsewhere every vertex is tucked 0.35 under the body
        // (shell.ts), so those triangles lie wholly behind the relief and never produced a pixel.
        const per = per8, nx = (this.gw + PAD * 2) * per, ny = (this.gh + PAD * 2) * per;
        const j0 = Math.max(0, Math.floor((org[0] - 10 + PAD) * per));
        const j1 = Math.min(ny, Math.ceil((org[1] + 11 + PAD) * per));
        if (j1 > j0) gl.drawElements(gl.TRIANGLES, (j1 - j0) * nx * 6, mesh.type, j0 * nx * 6 * 4);
      }
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      draws++; tris += mesh.count / 3;
    }
    if (!v7) tp = this.mark('micro', tp);
    else tp = this.mark('shell', tp);
    if (windy13 && this.sky13 && !this.skip.has('air13')) { draws += this.weather13!.drawAir(sky13!, { viewProj: v.viewProj, direct: this.direct, quad: this.quad }); tp = this.mark('air', tp); }
    if (flash > 0) draws += this.storm!.drawBolt({ viewProj: v.viewProj, inv: v.inv, eye: v.eye, open: open14 });
    if (windy13 && !this.skip.has('rock13')) draws += this.weather13!.drawRock({ viewProj: v.viewProj, eye: v.eye, lightDir: light12, lightCol: this.style.light.color, direct: this.direct, quad: this.quad });
    if (living14) {
      this.weather13 ??= new WeatherLayer(gl, this.gw, this.gh, TONEMAP);
      if (!this.weather13.noise) this.weather13.makeNoise();
      draws += this.life14!.draw({ viewProj: v.viewProj, lightDir: light12, lightCol: this.style.light.color, direct: this.direct, quad: this.quad, noise: this.weather13!.noise!, load: this.load14 });
    }
    if (struck && !this.heatView) draws += this.strike14!.drawGlass({ viewProj: v.viewProj, eye: v.eye, lightDir: light12, lightCol: this.style.light.color, direct: this.direct, quad: this.quad });
    if (grown && shade12) draws += this.plants12!.drawGround({ viewProj: v.viewProj, lightDir: light12, quad: this.quad });
    // v11 water, ice and steam: one translucent sheet over the finished scene (see water11.ts)
    if (wet && !this.skip.has('water')) {
      draws += this.water11!.draw({ viewProj: v.viewProj, eye: v.eye, lightDir: this.style.light.dir, lightCol: this.style.light.color, time: this.time, direct: this.direct, env: this.fx8 & FX8.env ? this.env8Tex : null, quad: this.quad });
      tp = this.mark('water', tp);
    }
    // v12 plants: in front of the water, tinted by it where they stand in it (see plants12.ts)
    if (grown) {
      draws += this.plants12!.draw({ viewProj: v.viewProj, eye: v.eye, lightDir: light12, lightCol: this.style.light.color, time: this.time, height: sh, wind: sky13 && sky13.rules & 1 ? sky13.wind / 200 : this.fx9 & (FX9.rain | FX9.snow) ? this.s9[3] : 0, direct: this.direct, env: this.fx8 & FX8.env ? this.env8Tex : null, water: wet ? this.water11!.state : null, shadow: shade12, leaves: !this.skip.has('leaves') });
      tp = this.mark('plants', tp);
    }
    if (windy13) draws += this.weather13!.drawSnow({ viewProj: v.viewProj, eye: v.eye, lightDir: this.style.light.dir, lightCol: this.style.light.color, direct: this.direct, quad: this.quad });
    // particles
    if (nShard + nSpark > 0 && !this.skip.has('particles')) {
      gl.bindVertexArray(this.partVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.partBuf);
      const drawPool = (pool: Pool, n: number, prog: Program) => {
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, pool.out, 0, n * PART_FLOATS);
        gl.useProgram(prog.prog);
        gl.uniformMatrix4fv(prog.u.u_viewProj, false, v.viewProj);
        gl.uniform3fv(prog.u.u_camR, camR);
        gl.uniform3fv(prog.u.u_camU, camU);
        gl.uniform3fv(prog.u.u_eye, v.eye);
        gl.uniform3fv(prog.u.u_lightDir, this.style.light.dir);
        gl.uniform3fv(prog.u.u_lightCol, this.style.light.color);
        gl.uniform1i(prog.u.u_direct, this.direct ? 1 : 0);
        if (this.fx8) this.setFx8(prog.u);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
        draws++; tris += n * 2;
      };
      if (nShard) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        drawPool(this.shards, nShard, this.P.shard);
      }
      if (nSpark) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.depthMask(false);
        drawPool(this.sparks, nSpark, this.P.spark);
        gl.depthMask(true);
      }
      gl.disable(gl.BLEND);
    }
    if (!v7 || this.off7.has('order') || this.off7.has('veg9late')) drawVeg9(); // (v7 order: drawn before the backdrop, above)
    // v9.3 weather: instanced rain streaks or snow flakes, depth-tested against the scene, no depth writes
    if ((this.fx9 & (FX9.rain | FX9.snow)) && this.s9[2] > 0 && !this.skip.has('weather') && !open14) {
      if (!this.wx9Prog) this.wx9Prog = program(gl, WEATHER9_VS, WEATHER9_FS, 'weather9');
      const p = this.wx9Prog, u = p.u, snow = (this.fx9 & FX9.snow) !== 0;
      const shed = this.ebrOn && !this.off7.has('shed9');
      const n = Math.round((snow ? 900 : 1400) * Math.min(1, this.s9[2]) * (shed ? 0.5 : 1));
      this.wx9Count = n;
      if (n > 0) {
        gl.useProgram(p.prog);
        gl.uniformMatrix4fv(u.u_viewProj, false, v.viewProj);
        gl.uniform3fv(u.u_eye, v.eye);
        gl.uniform3fv(u.u_camR, camR);
        gl.uniform3fv(u.u_camU, camU);
        gl.uniform3f(u.u_camF, -vm[2], -vm[6], -vm[10]);
        const tanY = Math.tan(v.fovy / 2), D = Math.hypot(v.eye[0] - v.camera.cx, v.eye[1] + v.camera.cy, v.eye[2] - 1.2);
        gl.uniform4f(u.u_frus, tanY * (v.cssW / v.cssH), tanY, D * 0.15, D * 3);
        gl.uniform4f(u.u_wx9, this.time, snow ? 1 : 0, this.s9[3], (2 * tanY) / v.cssH);
        const look = SKY_LOOKS[this.skyLook] ?? SKY_LOOKS[0], lc = this.style.light.color;
        const k = snow ? [0.9, 0.2, 0.05] : [0.5, 0.06, 0];
        gl.uniform3f(u.u_wxCol9, look.horizon[0] * k[0] + lc[0] * k[1] + k[2], look.horizon[1] * k[0] + lc[1] * k[1] + k[2], look.horizon[2] * k[0] + lc[2] * k[1] + k[2]);
        gl.uniform1f(u.u_wxAmt9, Math.min(1, this.s9[2]));
        gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false);
        gl.enable(gl.BLEND);
        if (snow) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindVertexArray(this.quad);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
        gl.depthMask(true); gl.disable(gl.BLEND);
        draws++; tris += n * 2;
      }
    } else this.wx9Count = 0;
    if (windy13) {
      draws += this.weather13!.drawDrops({ viewProj: v.viewProj, eye: v.eye, lightCol: this.style.light.color, height: sh, direct: this.direct });
      if (flash > 0) { // where the light stands on the screen
        const m = v.viewProj, x = 1 + this.storm!.x * (this.gw - 2), y = -(1 + (1 - this.storm!.y) * (this.gh - 2)), z = 0.55, k = m[3] * x + m[7] * y + m[11] * z + m[15];
        draws += this.storm!.drawLit(sky13!, this.quad, [0.5 + (0.5 * (m[0] * x + m[4] * y + m[8] * z + m[12])) / k, 0.5 + (0.5 * (m[1] * x + m[5] * y + m[9] * z + m[13])) / k], v.cssW / v.cssH);
      } else if (!this.skip.has('hour')) draws += this.weather13!.drawTint(sky13!, this.quad);
      if (struck) draws += this.strike14!.drawFire({ viewProj: v.viewProj, time: this.time, wind: sky13!.wind / 256, hour: Math.min(1, hourTint(sky13!).low[1]), direct: this.direct });
      if (open14) draws += this.openSky!.drawFall(sky13!, { cssW: v.cssW, cssH: v.cssH, height: sh, quad: this.quad, direct: this.direct });
      tp = this.mark('weather', tp);
    }
    gl.disable(gl.DEPTH_TEST);
    tp = this.mark('particles', tp);

    // ---- post
    // B1: nothing reads the scene's depth after this point, so let a tile-based GPU drop it instead of storing it
    if (tgt && b1 && tgt.depth) gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.DEPTH_ATTACHMENT]);
    if (tgt) {
      const useBloom = lvl.bloom && this.bloomA.length === 3 && !this.skip.has('bloom');
      gl.bindVertexArray(this.quad);
      if (useBloom) {
        // bright pass to 1/2, then blur at 1/4 and 1/8
        const pass = (prog: Program, src: WebGLTexture, dst: Tgt, setup: (u: Program['u']) => void) => {
          gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
          gl.viewport(0, 0, dst.w, dst.h);
          if (b1) gl.clear(gl.COLOR_BUFFER_BIT); // B1: the quad rewrites every texel; skip the load
          gl.useProgram(prog.prog);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, src);
          gl.uniform1i(prog.u.u_src, 0);
          setup(prog.u);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          draws++;
        };
        const [h1, q1, e1] = this.bloomA;
        const [, q2, e2] = this.bloomB;
        pass(this.P.bright, tgt.tex, h1, (u) => { gl.uniform2f(u.u_texel, 0.5 / tgt.w, 0.5 / tgt.h); gl.uniform4f(u.u_sub, sw / tgt.w, sh / tgt.h, (sw - 0.5) / tgt.w, (sh - 0.5) / tgt.h); });
        pass(this.P.blur, h1.tex, q1, (u) => gl.uniform2f(u.u_dir, 1 / h1.w, 0));
        pass(this.P.blur, q1.tex, q2, (u) => gl.uniform2f(u.u_dir, 1 / q1.w, 0));
        pass(this.P.blur, q2.tex, q1, (u) => gl.uniform2f(u.u_dir, 0, 1 / q1.h));
        pass(this.P.blur, q1.tex, e1, (u) => gl.uniform2f(u.u_dir, 1 / q1.w, 0));
        pass(this.P.blur, e1.tex, e2, (u) => gl.uniform2f(u.u_dir, 0, 1 / e1.h));
        pass(this.P.blur, e2.tex, e1, (u) => gl.uniform2f(u.u_dir, 2 / e1.w, 0));
        pass(this.P.blur, e1.tex, e2, (u) => gl.uniform2f(u.u_dir, 0, 2 / e1.h));
      }
      const f10 = this.fx10On, air = (f10 & FX10.vol) !== 0 && this.drawAir10(tgt.w, tgt.h);
      if (air) draws++; else if (this.airT && !(f10 & FX10.vol)) { this.freeT(this.airT); this.airT = null; }
      const wide = (f10 & FX10.p3) !== 0;
      if (this.p3Now !== wide) { this.p3Now = wide; (gl as unknown as { drawingBufferColorSpace: string }).drawingBufferColorSpace = wide ? 'display-p3' : 'srgb'; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      // B1: the composite rewrites every pixel of the canvas; the canvas depth buffer is never used on this path
      if (b1) { gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
      const c = this.compFor(air ? f10 : f10 & ~FX10.vol);
      gl.useProgram(c.prog);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tgt.tex); gl.uniform1i(c.u.u_scene, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, useBloom ? this.bloomA[1].tex : tgt.tex); gl.uniform1i(c.u.u_bloom1, 1);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, useBloom ? this.bloomB[2].tex : tgt.tex); gl.uniform1i(c.u.u_bloom2, 2);
      gl.uniform1f(c.u.u_bloom, useBloom ? this.style.bloom : 0);
      gl.uniform1f(c.u.u_exposure, this.style.exposure);
      gl.uniform4f(c.u.u_sub, sw / tgt.w, sh / tgt.h, (sw - 0.5) / tgt.w, (sh - 0.5) / tgt.h);
      if (this.fx8) this.setFx8(c.u);
      if (c !== this.P.comp) {
        this.setFx10(c.u);
        if (c.u.u_texel10) gl.uniform2f(c.u.u_texel10, 1 / tgt.w, 1 / tgt.h);
        if (c.u.u_air10 && this.airT) { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.airT.tex); gl.uniform1i(c.u.u_air10, 3); if (c.u.u_airPx10) gl.uniform2f(c.u.u_airPx10, 1 / this.airT.w, 1 / this.airT.h); }
      }
      if (this.fx8 & FX8.haze) {
        // v8 B: where the key light sits on screen (projected far along its direction from the plate centre)
        const L = this.style.light.dir, K = 400, m = v.viewProj;
        const px = this.gw / 2 + L[0] * K, py = -this.gh / 2 + L[1] * K, pz = L[2] * K;
        const X = m[0] * px + m[4] * py + m[8] * pz + m[12], Y = m[1] * px + m[5] * py + m[9] * pz + m[13], W = m[3] * px + m[7] * py + m[11] * pz + m[15];
        if (W > 1e-3) gl.uniform3f(c.u.u_sun, (X / W) * 0.5 + 0.5, (Y / W) * 0.5 + 0.5, 1);
        else gl.uniform3f(c.u.u_sun, 0.5, 1.5, 0.5);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (b1) gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.DEPTH]);
      draws++;
    }
    if (this.histOn && tgt) { this.histVP.set(v.viewProj); this.histSub[0] = sw / tgt.w; this.histSub[1] = sh / tgt.h; this.histSub[2] = 1 / tgt.w; this.histSub[3] = 1 / tgt.h; }
    gl.bindVertexArray(null);
    tp = this.mark('post', tp);
    this.gpuT?.frameEnd();
    this.drawCalls = draws;
    this.tris = Math.round(tris);
    this.frameMs = performance.now() - t0;
  }

  /** Test hook: force the next frame to recompute the whole surface cache and re-upload every texture. */
  /**
   * B2a (v7.0.3, experimental): when most of the cache changes in one frame (a busy scene: drifting feed, ripples and
   * the membrane touch nearly every cell), recompute only every other tile row this frame and the rest next frame.
   * The cache work of a busy frame halves; a held-back row shows lighting one frame old (at most 33 ms). Calm frames
   * (under B2A_BUSY of the tiles) are untouched and stay exact. Rows held back are carried, so every change is drawn
   * within two frames and a still scene converges to the exact image. Returns true when carried rows need drawing.
   */
  /**
   * EBR (v7.0.4, experimental): the tile change map is known before any GPU work, so a busy frame (most tiles changed)
   * can draw its scene at a lower resolution in the same frame, instead of waiting for Auto to see 1.5 s of slow frames.
   * It is armed only after three busy frames within 120 busy frames have missed a 60 Hz deadline (interval of 25 ms
   * or more), so a device that keeps up stays at full resolution. Once armed it enters after ebrIn busy frames and
   * lifts after ebrOut calm ones, so the image does not pulse between sharp and soft. A finger on the matter never
   * starts it. Off7 'ebr' switches it off; off7 'ebrarm' skips the arming (tests only).
   */
  private ebrPlan(dt: number): void {
    const td = this.tileDirty, n = td.length;
    let dirty = 0;
    for (let i = 0; i < n; i++) dirty += td[i];
    const allowed = this.v7 && !this.off7.has('ebr') && !this.lean10; // v10.10: no part of the picture comes and goes with busy frames
    const busy = allowed && !this.why7.touch && dirty >= n * B2A_BUSY;
    if (busy) {
      this.ebrBusyN++;
      if (dt >= 25 && dt <= 250) {
        this.ebrMisses.push(this.ebrBusyN);
        if (this.ebrMisses.length > 3) this.ebrMisses.shift();
        if (this.ebrMisses.length === 3 && this.ebrBusyN - this.ebrMisses[0] < 120) this.ebrArmed = true;
      }
    }
    const armed = this.ebrArmed || this.off7.has('ebrarm');
    if (busy && armed) { this.ebrBusyRun++; this.ebrCalmRun = 0; } else if (!busy) { this.ebrCalmRun++; this.ebrBusyRun = 0; }
    if (!this.ebrOn && armed && this.ebrBusyRun >= this.ebrIn) this.ebrOn = true;
    else if (this.ebrOn && this.ebrCalmRun >= this.ebrOut) this.ebrOn = false;
    if (!allowed) this.ebrOn = false;
  }

  /** Misses counted toward arming EBR (debug overlay). */
  get ebrMissCount(): number {
    return this.ebrMisses.length;
  }

  private b2aPlan(some: boolean): boolean {
    const td = this.tileDirty, carry = this.b2aCarry, n = td.length;
    let carried = false;
    for (let i = 0; i < n; i++) if (carry[i]) { td[i] = 1; carried = true; }
    if (!some && !carried) return false;
    this.b2aParity ^= 1;
    let dirty = 0;
    for (let i = 0; i < n; i++) dirty += td[i];
    // a finger on the matter keeps the exact path: the touch dent alone can mark most tiles, and its response should not lag
    const on = this.v7 && !this.off7.has('b2a') && !this.why7.touch && dirty >= n * B2A_BUSY;
    this.why7.b2a = on ? 1 : 0;
    const tx = this.tilesX;
    for (let i = 0; i < n; i++) {
      const hold = on && td[i] === 1 && (((i / tx) | 0) & 1) === this.b2aParity;
      carry[i] = hold ? 1 : 0;
      if (hold) td[i] = 0;
    }
    return true;
  }

  invalidate7(): void {
    this.cacheValid = false;
    this.texValid = false;
  }

  /** Test hook: read back both surface cache targets (float RGBA), or null without a cache. */
  /** v8: bake the studio environment into a 128 px RGBM cube, one mip per roughness ((k/5)^2), when the light,
   *  its colour or the studio strength changed. A few hundred thousand texels in total: cheap, and only on change. */
  private bakeEnv8(): void {
    const gl = this.gl;
    const st = this.style;
    const env9 = (this.fx9 & FX9.skyEnv) !== 0;
    const ter9 = env9 && (this.fx9 & FX9.terrain) !== 0;
    const key = `${st.light.dir.join()}|${st.light.color.join()}|${this.s8[0]}` + (env9 ? `|sky${this.skyLook}|${this.s9[0]}|st${this.storm9().toFixed(2)}|cl${(this.fx9 & FX9.clouds) ? this.s9[5].toFixed(2) : 0}` : '') + (ter9 ? `|ter${this.s9[1]}|${this.fx9 & FX9.ground}|L${this.landscape}|V${this.view.vista}` : '');
    if (key === this.env8Key && this.env8Tex) return;
    // v9.1: a sky-lit variant of the bake program (the v8 program stays exactly as it was)
    const pd = env9 ? fx9Defines(FX9.sky | FX9.skyEnv | (ter9 ? FX9.terrain | (this.fx9 & FX9.ground) : 0)) : '';
    let ep = this.env8Progs.get(pd);
    if (!ep) { ep = program(gl, QUAD_VS, pd ? ENV8_BAKE_FS.replace('precision highp sampler2D;\n', 'precision highp sampler2D;\n' + pd) : ENV8_BAKE_FS, 'env8-bake'); this.env8Progs.set(pd, ep); }
    this.env8Prog = ep;
    if (!this.env8Tex) {
      this.env8Tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_CUBE_MAP, this.env8Tex);
      gl.texStorage2D(gl.TEXTURE_CUBE_MAP, 6, gl.RGBA8, 128, 128);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.env8Fb = gl.createFramebuffer()!;
    }
    this.env8Key = key;
    const p = this.env8Prog, u = p.u, e = env8Basis(st.light.dir);
    gl.useProgram(p.prog);
    gl.uniform3fv(u.u_lightCol, st.light.color);
    gl.uniformMatrix3fv(u.u_key8, false, e.key);
    gl.uniformMatrix3fv(u.u_rim8, false, e.rim);
    this.setFx8(u);
    if (env9) this.setSky9(u);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.env8Fb);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.bindVertexArray(this.quad);
    for (let lv = 0; lv < 6; lv++) {
      const size = 128 >> lv;
      gl.viewport(0, 0, size, size);
      gl.uniform1f(u.u_size, size);
      gl.uniform1f(u.u_rough, (lv / 5) * (lv / 5));
      for (let f = 0; f < 6; f++) {
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, this.env8Tex, lv);
        gl.uniform1i(u.u_face, f);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
    gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /** 10.1: ambient light. The studio cube's own bake shader is run once more at 16 px a side without the key light (that one
   *  is lit directly), read back and projected on spherical harmonics. Only when the cube itself changed. */
  private bakeSh10(): void {
    if (this.sh10Key === this.env8Key && this.sh10Key) return;
    this.sh10Key = this.env8Key;
    const gl = this.gl, N = 16, p = this.env8Prog!, u = p.u;
    const tex = gl.createTexture()!, fb = gl.createFramebuffer()!;
    gl.activeTexture(gl.TEXTURE15);
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, N, N);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.useProgram(p.prog); // the other uniforms still hold the values bakeEnv8 set
    gl.uniform3f(u.u_lightCol, 0, 0, 0);
    gl.viewport(0, 0, N, N); gl.uniform1f(u.u_size, N); gl.uniform1f(u.u_rough, 0.5);
    gl.bindVertexArray(this.quad);
    const faces: Uint8Array[] = [];
    for (let f = 0; f < 6; f++) {
      gl.uniform1i(u.u_face, f); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const px = new Uint8Array(N * N * 4); gl.readPixels(0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, px); faces.push(px);
    }
    gl.bindVertexArray(null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null); gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
    this.sh10.set(shFromFaces(faces, N));
    this.sh10Bakes++;
  }

  /** v9.1: bake the sky into a 128 px RGBM cube (backdrop only: one level, linear) when the look, the key light or
   *  its colour changed. About 100 k texels of a short shader: only on change. */
  private bakeSky9(): void {
    const gl = this.gl;
    const st = this.style;
    const ter9 = (this.fx9 & FX9.terrain) !== 0;
    const key = `${st.light.dir.join()}|${st.light.color.join()}|${this.skyLook}|st${this.storm9().toFixed(2)}|cl${(this.fx9 & FX9.clouds) ? this.s9[5].toFixed(2) : 0}` + (ter9 ? `|ter${this.s9[1]}|${this.fx9 & FX9.ground}|L${this.landscape}|V${this.view.vista}` : '');
    if (key === this.sky9Key && this.sky9Tex) return;
    // v9.2: a terrain variant of the bake program (the 9.1 program stays exactly as it was)
    const pd = ter9 ? '#define V9_TERRAIN 1\n' + (this.fx9 & FX9.ground ? '#define V9_GROUND 1\n' : '') : '';
    let sp = this.sky9Progs.get(pd);
    if (!sp) { sp = program(gl, QUAD_VS, pd ? SKY9_BAKE_FS.replace('precision highp float;\n', 'precision highp float;\n' + pd) : SKY9_BAKE_FS, 'sky9-bake'); this.sky9Progs.set(pd, sp); }
    this.sky9Prog = sp;
    if (!this.sky9Tex) {
      this.sky9Tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_CUBE_MAP, this.sky9Tex);
      gl.texStorage2D(gl.TEXTURE_CUBE_MAP, 1, gl.RGBA8, 128, 128);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.sky9Fb = gl.createFramebuffer()!;
    }
    this.sky9Key = key;
    const p = this.sky9Prog, u = p.u;
    gl.useProgram(p.prog);
    this.setSky9(u);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sky9Fb);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.bindVertexArray(this.quad);
    gl.viewport(0, 0, 128, 128);
    gl.uniform1f(u.u_size, 128);
    for (let f = 0; f < 6; f++) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + f, this.sky9Tex, 0);
      gl.uniform1i(u.u_face, f);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.sky9Bakes++;
  }

  /** v9.2: bake the terrain textures (ridge profile and ground) once per context; procedural, about 270 k texels. */
  private bakeTerrain9(): void {
    const kind = LANDSCAPES[this.landscape] ? this.landscape : 0;
    if (this.ridge9Tex && this.ground9Tex && this.ter9Kind === kind) return;
    const gl = this.gl;
    // v9.3: another landscape rebakes into the same textures (about 270 k texels, only on a change)
    if (this.ridge9Tex) gl.deleteTexture(this.ridge9Tex);
    if (this.ground9Tex) gl.deleteTexture(this.ground9Tex);
    this.ter9Kind = kind;
    const prog = program(gl, QUAD_VS, terrain9BakeFS(kind), 'terrain9-bake');
    const fb = gl.createFramebuffer()!;
    const make = (w: number, h: number, mips: number, wrapS: number, wrapT: number, fmt: number) => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, mips, fmt, w, h);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips > 1 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrapT);
      return t;
    };
    this.ridge9Tex = make(RIDGE9_W, 2, 1, gl.REPEAT, gl.CLAMP_TO_EDGE, gl.RGBA16F); // half float: filterable in core WebGL 2
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, RIDGE9_W, 2, gl.RGBA, gl.FLOAT, ridgeProfile(kind));
    this.ground9Tex = make(512, 512, 10, gl.REPEAT, gl.REPEAT, gl.RGBA8);
    gl.useProgram(prog.prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.bindVertexArray(this.quad);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.ground9Tex, 0);
    gl.viewport(0, 0, 512, 512);
    gl.uniform2f(prog.u.u_size, 512, 512);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, this.ground9Tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(fb);
    gl.deleteProgram(prog.prog);
    this.ter9Bakes++;
  }

  /** v8.2: bake the view-independent bounce term into a grid-resolution texture (half float where the context can
   *  render to float targets, else 8-bit; values are 0..1). One small pass, only when the field or classes changed. */
  private noise10Tex: WebGLTexture | null = null;
  private grain10Tex: WebGLTexture | null = null;
  /** v10.10: the packed pebbles of grainDetail as a repeating table (dome height, its slope, pebble radius), with smaller copies. */
  private makeGrain10(): void {
    const gl = this.gl, C = 64, R = 8, n = C * R, d = new Float32Array(n * n * 4), fr = (x: number) => x - Math.floor(x);
    const jx = new Float32Array(C * C), jy = new Float32Array(C * C);
    for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
      jx[y * C + x] = fr(Math.sin(x * 127.1 + y * 311.7) * 43758.5453); jy[y * C + x] = fr(Math.sin(x * 269.5 + y * 183.3) * 43758.5453);
    }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / R, py = (y + 0.5) / R, ix = Math.floor(px), iy = Math.floor(py), fx = px - ix, fy = py - iy;
      let best = 9, r2 = 1, bx = 0, by = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
        const k = ((iy + j + C) % C) * C + ((ix + i + C) % C), hx = jx[k], dx = i + hx * 0.72 + 0.14 - fx, dy = j + jy[k] * 0.72 + 0.14 - fy, rr = 0.42 + 0.16 * hx;
        const q = (dx * dx + dy * dy) / (rr * rr);
        if (q < best) { best = q; r2 = rr; bx = dx; by = dy; }
      }
      const dome = Math.sqrt(Math.max(0, 1 - best)), s = best < 1 ? 1.27 / (r2 * r2 * Math.max(dome, 0.18)) : 0, o = (y * n + x) * 4;
      d[o] = dome; d[o + 1] = bx * s; d[o + 2] = by * s; d[o + 3] = r2;
    }
    this.grain10Tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, this.grain10Tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, n, n, 0, gl.RGBA, gl.FLOAT, d);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  /** v10.10: the shaders' value-noise lattice (hash12 at whole numbers) as a table. */
  private makeNoise10(): void {
    const gl = this.gl, n = 256, d = new Uint8Array(n * n), fr = (x: number) => x - Math.floor(x);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let a = fr(x * 0.1031), b = fr(y * 0.1031), c = a;
      const k = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
      a += k; b += k; c += k;
      d[y * n + x] = Math.round(fr((a + b) * c) * 255);
    }
    this.noise10Tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE14); gl.bindTexture(gl.TEXTURE_2D, this.noise10Tex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, n, n);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, n, n, gl.RED, gl.UNSIGNED_BYTE, d);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  private bakeBounce8(): void {
    const gl = this.gl;
    const lean = this.lean10, res = lean ? 2 : this.bnc8Res;
    if (lean !== this.bncLean) { if (this.bnc8Tex) { gl.deleteTexture(this.bnc8Tex); gl.deleteFramebuffer(this.bnc8Fb); this.bnc8Tex = null; this.bnc8Fb = null; } this.bncLean = lean; }
    if (lean ? !this.bnc10Prog : !this.bnc8Prog) { if (lean) this.bnc10Prog = program(gl, QUAD_VS, BOUNCE10_BAKE_FS, 'bounce10-bake'); else this.bnc8Prog = program(gl, QUAD_VS, BOUNCE8_BAKE_FS, 'bounce8-bake'); }
    if (!this.bnc8Tex) {
      this.bnc8Tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, this.bnc8Tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, this.hdr ? gl.RGBA16F : gl.RGBA8, this.gw * res, this.gh * res);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.bnc8Fb = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.bnc8Fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.bnc8Tex, 0);
    }
    const p = (lean ? this.bnc10Prog : this.bnc8Prog)!, u = p.u;
    gl.useProgram(p.prog);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.bnc8Fb);
    gl.viewport(0, 0, this.gw * res, this.gh * res);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    gl.uniform2f(u.u_grid, this.gw * res, this.gh * res); // uv = fragment / (grid x res)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.texField); gl.uniform1i(u.u_field, 0);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, this.texCls); gl.uniform1i(u.u_cls, 3);
    if (lean) { gl.uniform2f(u.u_cells, this.gw, this.gh); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.texAttr); gl.uniform1i(u.u_attr, 1); }
    gl.bindVertexArray(this.quad);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.bnc8Dirty = false;
    this.bnc8Bakes++;
  }

  /** v8 cycle 9: bake the living-matter cell jitter (two hashes per cell) into a small float table, once per context.
   *  Cells span the plate (grid + margin) at 0.62 cells per grid cell, plus 16 on every side for the clamp. */
  private bakeCell8(): void {
    const gl = this.gl;
    const w = Math.ceil((this.gw + PAD * 2) * 0.62) + 34, h = Math.ceil((this.gh + PAD * 2) * 0.62) + 34;
    const prog = program(gl, QUAD_VS, CELL8_BAKE_FS, 'cell8-bake');
    const f32 = !!gl.getExtension('EXT_color_buffer_float');
    this.cell8Tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE11); // its own unit, so no texture bound for the frame is disturbed
    gl.bindTexture(gl.TEXTURE_2D, this.cell8Tex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, f32 ? gl.RG32F : gl.RG16F, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const fb = gl.createFramebuffer()!;
    const prevFb = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null;
    const vp = gl.getParameter(gl.VIEWPORT) as Int32Array;
    const prevProg = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram | null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.cell8Tex, 0);
    gl.useProgram(prog.prog);
    gl.viewport(0, 0, w, h);
    const blend = gl.isEnabled(gl.BLEND), depth = gl.isEnabled(gl.DEPTH_TEST), sc = gl.isEnabled(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST);
    const vao = gl.getParameter(gl.VERTEX_ARRAY_BINDING) as WebGLVertexArrayObject | null;
    gl.bindVertexArray(this.quad);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(vao);
    if (blend) gl.enable(gl.BLEND); if (depth) gl.enable(gl.DEPTH_TEST); if (sc) gl.enable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, prevFb);
    gl.viewport(vp[0], vp[1], vp[2], vp[3]);
    gl.useProgram(prevProg);
    gl.deleteFramebuffer(fb);
    gl.deleteProgram(prog.prog);
    this.cell8Bakes++;
  }
  cell8Bakes = 0;

  readCache(): Float32Array[] | null {
    const c = this.cache;
    if (!c || !this.useCache) return null;
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, c.fb);
    const out: Float32Array[] = [];
    for (const att of [gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]) {
      gl.readBuffer(att);
      const px = new Float32Array(c.w * c.h * 4);
      gl.readPixels(0, 0, c.w, c.h, gl.RGBA, gl.FLOAT, px);
      out.push(px);
    }
    gl.readBuffer(gl.COLOR_ATTACHMENT0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return out;
  }

  /** Test hook: read back the presented frame (call right after draw, in the same task). */
  readFrame(): Uint8Array {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const px = new Uint8Array(this.canvas.width * this.canvas.height * 4);
    gl.readPixels(0, 0, this.canvas.width, this.canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return px;
  }

  stats(): Record<string, unknown> {
    return {
      renderer: 'engine',
      engine: this.v7 ? 'v7' : 'v6',
      fx8: this.fx8,
      shed8: this.shed8,
      v7: this.v7,
      cacheShare: +this.cacheShare.toFixed(3),
      uploadsSkipped: this.uploadsSkipped,
      dynamics: this.physOn,
      physMs: +this.physMs.toFixed(2),
      style: this.style.id,
      quality: this.level.name,
      qualityMode: this.quality.mode,
      qualityScale: this.v7 ? this.quality.scale : 1,
      thermalHold: this.quality.thermal,
      buffer: [this.canvas.width, this.canvas.height],
      hdr: this.hdr,
      draws: this.drawCalls,
      triangles: this.tris,
      instances: this.instCount,
      shards: this.shards.count,
      sparks: this.sparks.count,
      cpuMs: Math.round(this.frameMs * 100) / 100,
      uploadMs: Math.round(this.uploadMs * 100) / 100,
      restores: this.restores,
      lost: this.lost,
      qualityChanges: this.quality.changes.slice(-5),
    };
  }

  /** Direction to the sun for the plants: the studio light, leaned over to the side the sun stands on. */
  private sunlight13(slant: number): [number, number, number] {
    const L = this.style.light.dir, k = Math.round(slant * 32) / 32, x = -k * 0.72 + L[0] * (1 - Math.abs(k)), y = L[1] * (1 - 0.3 * Math.abs(k)), z = L[2];
    const n = 1 / Math.hypot(x, y, z), s = this.sun13;
    if (Math.abs(s[0] - x * n) > 1e-4 || Math.abs(s[1] - y * n) > 1e-4) { this.sun13 = [x * n, y * n, z * n]; this.plants12?.touch(); }
    return this.sun13;
  }

  dispose(): void {
    this.onLost = null;
    this.onRestored = null;
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

/**
 * Debug build: GPU time per render phase with EXT_disjoint_timer_query_webgl2 (one TIME_ELAPSED query per phase,
 * read back a few frames later). Returns null where the extension is missing (iOS Safari does not expose it).
 */
export class GpuTimer {
  private ext: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number };
  private open: { name: string; q: WebGLQuery } | null = null;
  private frame: { name: string; q: WebGLQuery }[] = [];
  private pending: { name: string; q: WebGLQuery }[][] = [];
  private free: WebGLQuery[] = [];
  /** Smoothed GPU ms per phase, and per frame. */
  ms: Record<string, number> = {};
  total = 0;
  frames = 0;
  disjoint = 0;
  /** Plain sum and count of whole-frame GPU times since the last window reset (for a measured window). */
  winSum = 0;
  winN = 0;
  resetWindow(): void { this.winSum = 0; this.winN = 0; }
  static create(gl: WebGL2RenderingContext): GpuTimer | null {
    const ext = gl.getExtension('EXT_disjoint_timer_query_webgl2') as { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null;
    return ext ? new GpuTimer(gl, ext) : null;
  }
  private constructor(private gl: WebGL2RenderingContext, ext: { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number }) {
    this.ext = ext;
  }
  private q(): WebGLQuery { return this.free.pop() ?? this.gl.createQuery()!; }
  frameStart(): void {
    this.poll();
    this.frame = [];
    this.begin('pre');
  }
  private begin(name: string): void {
    if (this.pending.length > 6) { this.open = null; return; } // results lagging: skip this frame
    const q = this.q();
    this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT, q);
    this.open = { name, q };
  }
  /** Ends the running phase (named by the mark that closes it) and starts the next one. */
  lap(name: string): void {
    if (!this.open) return;
    this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
    this.frame.push({ name, q: this.open.q });
    this.begin('next');
  }
  frameEnd(): void {
    if (this.open) {
      this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
      this.frame.push({ name: 'tail', q: this.open.q });
      this.open = null;
    }
    if (this.frame.length) this.pending.push(this.frame);
    this.frame = [];
  }
  private poll(): void {
    const gl = this.gl;
    while (this.pending.length) {
      const f = this.pending[0];
      if (!gl.getQueryParameter(f[f.length - 1].q, gl.QUERY_RESULT_AVAILABLE)) break;
      this.pending.shift();
      const dis = gl.getParameter(this.ext.GPU_DISJOINT_EXT) as boolean;
      if (dis) this.disjoint++;
      const sums: Record<string, number> = {};
      let tot = 0;
      for (const { name, q } of f) {
        const ns = gl.getQueryParameter(q, gl.QUERY_RESULT) as number;
        this.free.push(q);
        if (dis) continue;
        sums[name] = (sums[name] ?? 0) + ns / 1e6;
        tot += ns / 1e6;
      }
      if (dis) continue;
      for (const k of Object.keys(sums)) this.ms[k] = (this.ms[k] ?? sums[k]) * 0.9 + sums[k] * 0.1;
      this.total = this.frames ? this.total * 0.9 + tot * 0.1 : tot;
      this.frames++;
      this.winSum += tot;
      this.winN++;
    }
  }
}
