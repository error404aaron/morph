import { M, geneDir, geneTol, geneMeta } from '../../sim/materials';
import type { World } from '../../sim/world';
import { Viewport, type WorldRenderer } from '../types';
import type { QualityController } from '../quality';
import { Particles, P_STRIDE } from '../particles';
import { program, texture, target, freeTarget, type GL, type Program, type Target } from '../gl/util';
import { MatterTracker, bondMask, EV_BIRTH, EV_DEATH, EV_STRIDE, GHOST } from './tracker';
import {
  FULLSCREEN_VS,
  BACKGROUND_FS,
  BODY_VS,
  BODY_FS,
  PARTICLE_VS,
  PARTICLE_FS,
  TRAIL_FS,
  SOLID_FS,
  DOWN_FS,
  BLUR_FS,
  COMPOSITE_FS,
} from './shaders';

/** v3 quality ladder. Index-compatible with the shared QualityController (0 Low .. 3 Ultra). */
export interface LivingLevel {
  name: string;
  pixelRatio: number; // 0 = native
  bloomLevels: number;
  particles: number;
  detail: number;
  trails: boolean;
  distort: boolean;
  shadows: boolean;
}
export const V3_LEVELS: LivingLevel[] = [
  { name: 'Low', pixelRatio: 1, bloomLevels: 1, particles: 300, detail: 0, trails: false, distort: false, shadows: false },
  { name: 'Medium', pixelRatio: 1.5, bloomLevels: 2, particles: 900, detail: 0.6, trails: true, distort: false, shadows: true },
  { name: 'High', pixelRatio: 2, bloomLevels: 2, particles: 1800, detail: 1, trails: true, distort: true, shadows: true },
  { name: 'Ultra', pixelRatio: 0, bloomLevels: 2, particles: 2600, detail: 1, trails: true, distort: true, shadows: true },
];

const STRIDE = 20; // bytes per body instance
const MAX_PARTICLES = 3000;
const EVENT_BUDGET = 260; // events turned into particles per frame

const TINT: [number, number, number][] = [
  [0.35, 0.85, 1.0],
  [0.4, 1.0, 0.78],
  [0.72, 0.6, 1.0],
  [0.88, 0.95, 1.0],
];
function hsl(h: number, s: number, l: number): [number, number, number] {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}
function replRGB(g: number): [number, number, number] {
  const hue = [190, 140, 40, 0][geneTol(g)] + geneDir(g) * 6 - geneMeta(g) * 4;
  return hsl((hue + 360) % 360, 0.85, 0.55);
}
const OCC: number[] = [0, 255, 170, 235, 235, 210, 220, 0];

interface GLState {
  gl: GL;
  quad: WebGLVertexArrayObject;
  bodyVao: WebGLVertexArrayObject;
  bodyBuf: WebGLBuffer;
  partVao: WebGLVertexArrayObject;
  partBuf: WebGLBuffer;
  pBg: Program;
  pBody: Program;
  pPart: Program;
  pTrail: Program;
  pSolid: Program;
  pDown: Program;
  pBlur: Program;
  pComp: Program;
  field: WebGLTexture;
  black: WebGLTexture;
  scene: Target | null;
  b1: Target[];
  b2: Target[];
  trail: Target | null;
  glow: WebGLTexture;
}

/**
 * MORPH v3 renderer: "living matter".
 * CPU: matter tracker (identity, eased motion, growth, events) -> instance pack (one body per occupied
 * cell, with bonds) -> particle pool.
 * GPU: substrate pass -> instanced SDF bodies with derivative-normal lighting and light from last frame's
 * bloom -> additive particles -> energy-trail buffer -> selective bloom -> composite with heat distortion.
 * Reads the world only; the simulation never sees anything the renderer does.
 */
export class LivingRenderer implements WorldRenderer {
  readonly kind = 'living' as const;
  readonly canvas: HTMLCanvasElement;
  readonly view: Viewport;
  heatView = false;
  /** Context lost (the app decides how long to wait for a restore). */
  onLost: (() => void) | null = null;
  onRestored: (() => void) | null = null;
  lost = false;
  restores = 0;

  private s!: GLState;
  private gw: number;
  private gh: number;
  private tracker: MatterTracker;
  private inst: ArrayBuffer;
  private f32: Float32Array;
  private u8: Uint8Array;
  private i8: Int8Array;
  private fieldData: Uint8Array;
  private count = 0;
  private particles = new Particles(MAX_PARTICLES);
  private touch = { x: 0, y: 0, s: 0, on: false };
  private time = 0;
  private lastWorld: World | null = null;
  private lastTick = -1;
  private needReset = true;
  private levelApplied = -1;
  private fboScale = 1;
  private trailClear = true;
  private ticksPerFrame = 1;
  /** Running totals since start, for evidence (moves tracked, births, deaths, particles spawned). */
  totals = { moves: 0, births: 0, deaths: 0, resets: 0, frames: 0 };
  packMs = 0;
  /** Diagnostics only (profiling): bit 1 bodies, 2 particles, 4 trails, 8 substrate. */
  skip = 0;
  trackMs = 0;

  constructor(canvas: HTMLCanvasElement, gw: number, gh: number, readonly quality: QualityController) {
    this.canvas = canvas;
    this.gw = gw;
    this.gh = gh;
    this.view = new Viewport(gw, gh);
    const n = gw * gh;
    this.tracker = new MatterTracker(gw, gh);
    this.inst = new ArrayBuffer(n * STRIDE);
    this.f32 = new Float32Array(this.inst);
    this.u8 = new Uint8Array(this.inst);
    this.i8 = new Int8Array(this.inst);
    this.fieldData = new Uint8Array(n * 2);
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance',
    });
    if (!gl) throw new Error('WebGL 2 unavailable');
    this.initGL(gl);
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault(); // ask the browser to restore the context
      this.lost = true;
      this.onLost?.();
    });
    canvas.addEventListener('webglcontextrestored', () => {
      try {
        this.initGL(gl);
        this.lost = false;
        this.restores++;
        this.levelApplied = -1;
        this.needReset = true;
        this.onRestored?.();
      } catch (err) {
        console.warn('v3 renderer could not rebuild after context restore', err);
      }
    });
  }

  /** Create every GPU resource. Called at start and again after a context restore (all old handles are void). */
  private initGL(gl: GL): void {
    const mk = <T>(v: T | null, what: string): T => {
      if (!v) throw new Error(what + ' alloc failed');
      return v;
    };
    const quad = mk(gl.createVertexArray(), 'vao');
    gl.bindVertexArray(quad);
    const qb = mk(gl.createBuffer(), 'buffer');
    gl.bindBuffer(gl.ARRAY_BUFFER, qb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const bodyVao = mk(gl.createVertexArray(), 'vao');
    gl.bindVertexArray(bodyVao);
    const cb = mk(gl.createBuffer(), 'buffer');
    gl.bindBuffer(gl.ARRAY_BUFFER, cb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const bodyBuf = mk(gl.createBuffer(), 'buffer');
    gl.bindBuffer(gl.ARRAY_BUFFER, bodyBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.inst.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, STRIDE, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, false, STRIDE, 8);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, false, STRIDE, 12);
    gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 2, gl.BYTE, true, STRIDE, 16);
    gl.vertexAttribDivisor(4, 1);

    const partVao = mk(gl.createVertexArray(), 'vao');
    gl.bindVertexArray(partVao);
    const partBuf = mk(gl.createBuffer(), 'buffer');
    gl.bindBuffer(gl.ARRAY_BUFFER, partBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.particles.data.byteLength, gl.DYNAMIC_DRAW);
    const st = P_STRIDE * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, st, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, st, 8);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, st, 24);
    gl.bindVertexArray(null);

    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    const black = texture(gl, 1, 1, true, new Uint8Array([0, 0, 0, 255]));
    this.s = {
      gl,
      quad,
      bodyVao,
      bodyBuf,
      partVao,
      partBuf,
      pBg: program(gl, FULLSCREEN_VS, BACKGROUND_FS, 'v3.background'),
      pBody: program(gl, BODY_VS, BODY_FS, 'v3.body'),
      pPart: program(gl, PARTICLE_VS, PARTICLE_FS, 'v3.particles'),
      pTrail: program(gl, PARTICLE_VS, TRAIL_FS, 'v3.trail'),
      pSolid: program(gl, FULLSCREEN_VS, SOLID_FS, 'v3.solid'),
      pDown: program(gl, FULLSCREEN_VS, DOWN_FS, 'v3.down'),
      pBlur: program(gl, FULLSCREEN_VS, BLUR_FS, 'v3.blur'),
      pComp: program(gl, FULLSCREEN_VS, COMPOSITE_FS, 'v3.composite'),
      field: texture(gl, this.gw, this.gh, true, this.fieldData, gl.RG8, gl.RG),
      black,
      scene: null,
      b1: [],
      b2: [],
      trail: null,
      glow: black,
    };
  }

  get level() {
    return V3_LEVELS[this.quality.level];
  }

  resize(cssW: number, cssH: number, dpr: number, insetTop = 0, insetBottom = 0, insetRight = 0, insetLeft = 0): void {
    this.view.layout(cssW, cssH, dpr, insetTop, insetBottom, insetRight, insetLeft);
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.levelApplied = -1;
  }

  /** (Re)allocate size-dependent targets only when the level or the layout changed. */
  private applyQuality(): void {
    const lvl = this.quality.level;
    if (lvl === this.levelApplied) return;
    this.levelApplied = lvl;
    const s = this.s;
    const gl = s.gl;
    const q = V3_LEVELS[lvl];
    const v = this.view;
    const pr = q.pixelRatio === 0 ? v.dpr : Math.min(v.dpr, q.pixelRatio);
    const cw = Math.max(1, Math.round(v.cssW * pr));
    const ch = Math.max(1, Math.round(v.cssH * pr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw;
      this.canvas.height = ch;
    }
    this.fboScale = pr;
    freeTarget(gl, s.scene);
    s.b1.forEach((t) => freeTarget(gl, t));
    s.b2.forEach((t) => freeTarget(gl, t));
    freeTarget(gl, s.trail);
    s.scene = target(gl, cw, ch, true, 2);
    const w1 = Math.max(1, Math.round(cw / 4));
    const h1 = Math.max(1, Math.round(ch / 4));
    s.b1 = [target(gl, w1, h1, true), target(gl, w1, h1, true)];
    s.b2 = q.bloomLevels > 1 ? [target(gl, Math.max(1, w1 >> 1), Math.max(1, h1 >> 1), true), target(gl, Math.max(1, w1 >> 1), Math.max(1, h1 >> 1), true)] : [];
    s.trail = q.trails ? target(gl, Math.max(1, cw >> 1), Math.max(1, ch >> 1), true) : null;
    this.trailClear = true;
    s.glow = s.black;
    this.particles.cap = q.particles;
  }

  setTouch(gx: number, gy: number, on: boolean): void {
    this.touch.x = gx;
    this.touch.y = gy;
    this.touch.on = on;
  }

  /** Pack bodies (one instance per occupied cell or mesh ghost) and the occupancy/heat field. */
  private pack(w: World): void {
    const t0 = performance.now();
    const { type, energy, gene, temp, blue } = w;
    const W = w.w;
    const tr = this.tracker;
    const f32 = this.f32;
    const u8 = this.u8;
    const i8 = this.i8;
    const fd = this.fieldData;
    const P = this.particles;
    const embers = P.count < P.cap;
    let c = 0;
    for (let i = 0; i < w.n; i++) {
      const t = type[i];
      const tc = temp[i];
      const t255 = tc <= 0 ? 0 : tc >= 1 ? 255 : (tc * 255) | 0;
      fd[i * 2 + 1] = t255;
      const ghost = t === M.EMPTY && blue[i] === M.MESH;
      if (t === M.EMPTY && !ghost) {
        fd[i * 2] = 0;
        continue;
      }
      const m = ghost ? GHOST : t;
      fd[i * 2] = OCC[m];
      const x = i % W;
      const y = (i / W) | 0;
      const ox = tr.ox[i];
      const oy = tr.oy[i];
      const f = c * 5;
      f32[f] = x + 0.5 + ox;
      f32[f + 1] = y + 0.5 + oy;
      const b = c * STRIDE;
      u8[b + 8] = m;
      u8[b + 9] = energy[i];
      u8[b + 10] = gene[i];
      u8[b + 11] = t255;
      u8[b + 12] = bondMask(w, x, y);
      u8[b + 13] = tr.seed[i];
      u8[b + 14] = ghost ? 255 : (tr.grow[i] * 255) | 0;
      u8[b + 15] = 0;
      const vx = ox * 42;
      const vy = oy * 42;
      i8[b + 16] = vx > 127 ? 127 : vx < -127 ? -127 : vx | 0;
      i8[b + 17] = vy > 127 ? 127 : vy < -127 ? -127 : vy | 0;
      c++;
      if (embers && t === M.HEATER && Math.random() < 0.006) {
        P.spawn(x + Math.random(), y + Math.random(), (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, 0.9 + Math.random() * 0.7, 1.3, 0.5, 0.15, 0.5, -6, 0.8);
      }
    }
    this.count = c;
    this.packMs = this.packMs * 0.9 + (performance.now() - t0) * 0.1;
  }

  /** Turn tracker events into assembly, damage and repair visuals. */
  private events(w: World): void {
    const tr = this.tracker;
    const P = this.particles;
    const n = tr.eventCount;
    if (n === 0 || P.count >= P.cap) return;
    const keep = n > EVENT_BUDGET ? EVENT_BUDGET / n : 1;
    const ev = tr.events;
    const W = w.w;
    for (let e = 0; e < n; e++) {
      if (keep < 1 && Math.random() > keep) continue;
      const o = e * EV_STRIDE;
      const kind = ev[o];
      const x = ev[o + 1];
      const y = ev[o + 2];
      const mat = ev[o + 3];
      const other = ev[o + 4];
      const cx = x + 0.5;
      const cy = y + 0.5;
      const i = y * W + x;
      if (kind === EV_BIRTH) {
        if (mat === M.CRYSTAL && other === M.FEED) {
          const tc = TINT[w.gene[i] & 3];
          P.burst(cx, cy, 2, 2.6, 0.55, tc[0] * 1.5, tc[1] * 1.5, tc[2] * 1.5, 0.32);
        } else if (mat === M.MESH && w.blue[i] === M.MESH && other === M.EMPTY) {
          // regeneration: sparks converge on the rebuilt node
          for (let k = 0; k < 4; k++) {
            const a = Math.random() * Math.PI * 2;
            const r = 1.3 + Math.random() * 0.6;
            P.spawn(cx + Math.cos(a) * r, cy + Math.sin(a) * r, -Math.cos(a) * r * 3.2, -Math.sin(a) * r * 3.2, 0.32, 0.9, 0.75, 1.7, 0.36, 0, 0.6);
          }
        } else if (mat === M.REPLICATOR && other === M.FEED) {
          const c = replRGB(w.gene[i]);
          P.burst(cx, cy, 2, 2.2, 0.8, c[0] * 1.4, c[1] * 1.4, c[2] * 1.4, 0.38);
        } else if (mat === M.FEED && other === M.MESH) {
          P.burst(cx, cy, 3, 6, 1.0, 1.4, 0.55, 0.14, 0.42, -5); // embers rise
          P.burst(cx, cy, 1, 4, 0.7, 0.6, 0.45, 1.0, 0.3, 6); // a metal fragment falls
        } else if (mat === M.FEED && other === M.CRYSTAL) {
          P.burst(cx, cy, 2, 2.5, 0.8, 0.55, 0.85, 1.2, 0.3, 4); // melting shards
        } else if (other === M.EMPTY && this.ticksPerFrame <= 2 && Math.random() < 0.35) {
          P.burst(cx, cy, 1, 1.2, 0.35, 0.7, 0.75, 0.95, 0.3);
        }
      } else if (kind === EV_DEATH) {
        if (mat === M.FEED) {
          // absorbed by a neighbouring structure: one mote flows into it
          for (let d = 0; d < 8; d += 2) {
            const nx = x + (d === 0 ? 1 : d === 4 ? -1 : 0);
            const ny = y + (d === 2 ? 1 : d === 6 ? -1 : 0);
            if (nx < 0 || ny < 0 || nx >= W || ny >= w.h) continue;
            const t = w.type[ny * W + nx];
            if (t === M.MESH) {
              P.spawn(cx, cy, (nx - x) * 5, (ny - y) * 5, 0.28, 0.95, 0.75, 1.3, 0.32, 0, 0.5);
              break;
            }
          }
        } else if (mat === M.MESH || mat === M.CRYSTAL || mat === M.WALL) {
          const c = mat === M.MESH ? [0.6, 0.48, 1.1] : mat === M.CRYSTAL ? [0.5, 0.9, 1.2] : [0.45, 0.5, 0.62];
          P.burst(cx, cy, 3, 5, 0.9, c[0], c[1], c[2], 0.34, 7); // fragmentation
        } else if (mat === M.REPLICATOR) {
          const c = replRGB(w.gene[i]);
          P.burst(cx, cy, 1, 1.5, 1.1, c[0] * 0.6, c[1] * 0.6, c[2] * 0.6, 0.4, -1);
        } else if (mat === M.HEATER) {
          P.burst(cx, cy, 3, 4, 0.8, 1.4, 0.5, 0.15, 0.4, -4);
        }
      }
      if (P.count >= P.cap) break;
    }
  }

  private fullscreen(): void {
    const gl = this.s.gl;
    gl.bindVertexArray(this.s.quad);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private bindTex(unit: number, tex: WebGLTexture, loc: WebGLUniformLocation | null | undefined): void {
    const gl = this.s.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (loc) gl.uniform1i(loc, unit);
  }

  draw(w: World, now: number, dt: number): void {
    const s = this.s;
    const gl = s.gl;
    if (this.lost || gl.isContextLost()) return;
    this.applyQuality();
    const scene = s.scene!;
    const q = this.level;
    const sec = Math.min(Math.max(dt, 0), 100) / 1000;
    this.time = (this.time + sec) % 3600;
    const jump = w.tick - this.lastTick;
    // Big jumps are loads, seeks or a resumed tab: snap. Several ticks per frame (fast speeds, slow devices)
    // still track; the matcher reaches 3 cells and larger hand-overs snap per body.
    const reset = this.needReset || w !== this.lastWorld || jump < 0 || jump > 48;
    this.ticksPerFrame = jump > 0 && !reset ? jump : this.ticksPerFrame;
    this.needReset = false;
    if (reset) {
      this.particles.clear();
      this.trailClear = true;
    }
    this.lastWorld = w;
    this.lastTick = w.tick;

    const t0 = performance.now();
    this.tracker.update(w, sec, reset);
    const T = this.totals;
    T.frames++;
    if (reset) T.resets++;
    else {
      T.moves += this.tracker.moves;
      T.births += this.tracker.births;
      T.deaths += this.tracker.deaths;
    }
    if (!reset) this.events(w);
    this.trackMs = this.trackMs * 0.9 + (performance.now() - t0) * 0.1;
    this.pack(w);
    this.particles.update(sec, w.params.gx * 20, w.params.gy * 20);

    // uploads: field (RG8, grid), instances, particles
    gl.bindTexture(gl.TEXTURE_2D, s.field);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RG, gl.UNSIGNED_BYTE, this.fieldData);
    gl.bindBuffer(gl.ARRAY_BUFFER, s.bodyBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.u8, 0, this.count * STRIDE);
    const P = this.particles;
    if (P.count > 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, s.partBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, P.data, 0, P.count * P_STRIDE);
    }

    const k = this.fboScale;
    const r = this.view.rect;
    const vx = r.x * k;
    const vy = r.y * k;
    const vs = r.scale * k;
    const tt = this.touch;
    tt.s += ((tt.on ? 1 : 0) - tt.s) * (1 - Math.exp(-sec * (tt.on ? 14 : 4)));

    // 1. substrate
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb);
    gl.viewport(0, 0, scene.w, scene.h);
    let p = s.pBg;
    gl.useProgram(p.prog);
    gl.uniform2f(p.u.uRes, scene.w, scene.h);
    gl.uniform3f(p.u.uView, vx, vy, vs);
    gl.uniform2f(p.u.uGrid, this.gw, this.gh);
    this.bindTex(0, s.field, p.u.uField);
    this.bindTex(1, s.glow, p.u.uGlow);
    gl.uniform1f(p.u.uTime, this.time);
    gl.uniform4f(p.u.uTouch, tt.x, tt.y, tt.s, 0);
    gl.uniform1f(p.u.uShadows, q.shadows ? 1 : 0);
    gl.uniform1f(p.u.uDetail, q.detail);
    this.fullscreen();

    // 2. bodies (premultiplied alpha into colour + bright)
    if (this.count > 0 && !(this.skip & 1)) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      p = s.pBody;
      gl.useProgram(p.prog);
      gl.uniform2f(p.u.uRes, scene.w, scene.h);
      gl.uniform3f(p.u.uView, vx, vy, vs);
      gl.uniform1f(p.u.uScale, vs);
      gl.uniform1f(p.u.uTime, this.time);
      this.bindTex(0, s.glow, p.u.uGlow);
      gl.uniform4f(p.u.uTouch, tt.x, tt.y, tt.s, 0);
      gl.uniform1f(p.u.uDetail, q.detail);
      gl.uniform1f(p.u.uHeatView, this.heatView ? 1 : 0);
      gl.bindVertexArray(s.bodyVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.count);
    }

    // 3. particles (additive)
    if (P.count > 0 && !(this.skip & 2)) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      p = s.pPart;
      gl.useProgram(p.prog);
      gl.uniform2f(p.u.uRes, scene.w, scene.h);
      gl.uniform3f(p.u.uView, vx, vy, vs);
      gl.uniform1f(p.u.uSizeK, 2.4);
      gl.bindVertexArray(s.partVao);
      gl.drawArrays(gl.POINTS, 0, P.count);
    }

    // 4. energy trails: frame-rate independent fade (PULSAR LIVE), residue removal, then particles
    const trail = s.trail;
    if (trail) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, trail.fb);
      gl.viewport(0, 0, trail.w, trail.h);
      if (this.trailClear) {
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        this.trailClear = false;
      }
      gl.enable(gl.BLEND);
      p = s.pSolid;
      gl.useProgram(p.prog);
      const a60 = 0.16;
      const a = 1 - Math.pow(1 - a60, sec * 60);
      gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform4f(p.u.uColor, 0, 0, 0, Math.min(1, Math.max(0.02, a)));
      this.fullscreen();
      gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.uniform4f(p.u.uColor, 1.5 / 255, 1.5 / 255, 1.5 / 255, 0);
      this.fullscreen();
      gl.blendEquation(gl.FUNC_ADD);
      if (P.count > 0) {
        p = s.pTrail;
        gl.useProgram(p.prog);
        gl.uniform2f(p.u.uRes, trail.w, trail.h);
        const tk = trail.w / scene.w;
        gl.uniform3f(p.u.uView, vx * tk, vy * tk, vs * tk);
        gl.uniform1f(p.u.uSizeK, 2.0);
        gl.bindVertexArray(s.partVao);
        gl.drawArrays(gl.POINTS, 0, P.count);
      }
    }
    gl.disable(gl.BLEND);

    // 5. selective bloom from the bright target
    const down = (from: WebGLTexture, fw: number, fh: number, to: Target) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb);
      gl.viewport(0, 0, to.w, to.h);
      const d = s.pDown;
      gl.useProgram(d.prog);
      this.bindTex(0, from, d.u.uSrc);
      gl.uniform2f(d.u.uTexel, 1 / fw, 1 / fh);
      this.fullscreen();
    };
    const blur = (pair: Target[]) => {
      const b = s.pBlur;
      gl.useProgram(b.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[1].fb);
      gl.viewport(0, 0, pair[1].w, pair[1].h);
      this.bindTex(0, pair[0].tex[0], b.u.uSrc);
      gl.uniform2f(b.u.uDir, 1 / pair[0].w, 0);
      this.fullscreen();
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[0].fb);
      this.bindTex(0, pair[1].tex[0], b.u.uSrc);
      gl.uniform2f(b.u.uDir, 0, 1 / pair[0].h);
      this.fullscreen();
    };
    down(scene.tex[1], scene.w, scene.h, s.b1[0]);
    blur(s.b1);
    const two = s.b2.length === 2;
    if (two) {
      down(s.b1[0].tex[0], s.b1[0].w, s.b1[0].h, s.b2[0]);
      blur(s.b2);
    }

    // 6. composite
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    p = s.pComp;
    gl.useProgram(p.prog);
    this.bindTex(0, scene.tex[0], p.u.uScene);
    this.bindTex(1, s.b1[0].tex[0], p.u.uBloom1);
    this.bindTex(2, two ? s.b2[0].tex[0] : s.black, p.u.uBloom2);
    this.bindTex(3, trail ? trail.tex[0] : s.black, p.u.uTrail);
    this.bindTex(4, s.field, p.u.uField);
    gl.uniform1f(p.u.uBloom2On, two ? 1 : 0);
    gl.uniform1f(p.u.uTrailOn, trail ? 1 : 0);
    gl.uniform1f(p.u.uDistort, q.distort ? 1 : 0);
    gl.uniform2f(p.u.uRes, this.canvas.width, this.canvas.height);
    const ck = this.canvas.width / scene.w;
    gl.uniform3f(p.u.uView, vx * ck, vy * ck, vs * ck);
    gl.uniform2f(p.u.uGrid, this.gw, this.gh);
    gl.uniform1f(p.u.uTime, this.time);
    this.fullscreen();
    s.glow = two ? s.b2[0].tex[0] : s.b1[0].tex[0];
    void now;
  }

  /** Snap bodies to their cells on the next frame (after load, reset or replay seek). */
  snap(): void {
    this.needReset = true;
  }

  stats(): Record<string, unknown> {
    const q = this.level;
    return {
      renderer: 'living',
      engine: 'v3',
      quality: q.name,
      qualityMode: this.quality.mode,
      buffer: [this.canvas.width, this.canvas.height],
      bodies: this.count,
      particles: this.particles.count,
      moves: this.tracker.moves,
      births: this.tracker.births,
      deaths: this.tracker.deaths,
      ticksPerFrame: this.ticksPerFrame,
      totals: { ...this.totals },
      packMs: Math.round(this.packMs * 1000) / 1000,
      trackMs: Math.round(this.trackMs * 1000) / 1000,
      trails: q.trails,
      distort: q.distort,
      restores: this.restores,
      lost: this.lost,
      qualityChanges: this.quality.changes.slice(-5),
    };
  }

  dispose(): void {
    // A deliberate dispose must not look like a lost context to the app.
    this.onLost = null;
    this.onRestored = null;
    const ext = this.s.gl.getExtension('WEBGL_lose_context');
    ext?.loseContext();
  }
}
