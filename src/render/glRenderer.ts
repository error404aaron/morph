import { M, geneDir, geneTol, geneMeta } from '../sim/materials';
import type { World } from '../sim/world';
import { Viewport, type WorldRenderer } from './types';
import { QualityController, LEVELS } from './quality';
import { Particles, P_STRIDE } from './particles';
import { program, texture, target, freeTarget, type GL, type Program, type Target } from './gl/util';
import { FULLSCREEN_VS, ANIM_FS, SCENE_FS, PARTICLE_VS, PARTICLE_FS, DOWN_FS, BLUR_FS, COMPOSITE_FS } from './gl/shaders';

const LATTICE_TINT: [number, number, number][] = [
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

/**
 * MORPH v2 renderer (WebGL 2): state upload -> per-cell animation pass -> 2.5D material pass (MRT colour + bright)
 * -> particles -> two-level bloom -> composite. Reads the world only.
 */
export class GLRenderer implements WorldRenderer {
  readonly kind = 'gl' as const;
  readonly canvas: HTMLCanvasElement;
  readonly view: Viewport;
  heatView = false;
  onLost: (() => void) | null = null;
  lost = false;

  private gl: GL;
  private quad: WebGLVertexArrayObject;
  private pAnim: Program;
  private pScene: Program;
  private pPart: Program;
  private pDown: Program;
  private pBlur: Program;
  private pComp: Program;
  private stateCur: WebGLTexture;
  private statePrev: WebGLTexture;
  private blueTex: WebGLTexture;
  private black: WebGLTexture;
  private anim: Target[];
  private animIdx = 0;
  private scene: Target | null = null;
  private b1: Target[] = [];
  private b2: Target[] = [];
  private glow: WebGLTexture;
  private partVao: WebGLVertexArrayObject;
  private partBuf: WebGLBuffer;
  private pack: Uint8Array;
  private lastType: Uint8Array;
  private lastWorld: World | null = null;
  private lastTick = -1;
  private needReset = true;
  private particles = new Particles();
  private touch = { x: 0, y: 0, s: 0, on: false };
  private time = 0;
  private gw: number;
  private gh: number;
  private fboScale = 1;
  private levelApplied = -1;
  packMs = 0;

  constructor(canvas: HTMLCanvasElement, gw: number, gh: number, readonly quality: QualityController) {
    this.canvas = canvas;
    this.gw = gw;
    this.gh = gh;
    this.view = new Viewport(gw, gh);
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) throw new Error('WebGL 2 unavailable');
    this.gl = gl;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.lost = true;
      this.onLost?.();
    });

    this.pAnim = program(gl, FULLSCREEN_VS, ANIM_FS, 'anim', ['aPos']);
    this.pScene = program(gl, FULLSCREEN_VS, SCENE_FS, 'scene', ['aPos']);
    this.pPart = program(gl, PARTICLE_VS, PARTICLE_FS, 'particles', ['aPos', 'aCol', 'aSize']);
    this.pDown = program(gl, FULLSCREEN_VS, DOWN_FS, 'down', ['aPos']);
    this.pBlur = program(gl, FULLSCREEN_VS, BLUR_FS, 'blur', ['aPos']);
    this.pComp = program(gl, FULLSCREEN_VS, COMPOSITE_FS, 'composite', ['aPos']);

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    if (!vao || !vbo) throw new Error('buffer alloc failed');
    this.quad = vao;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const pvao = gl.createVertexArray();
    const pbuf = gl.createBuffer();
    if (!pvao || !pbuf) throw new Error('buffer alloc failed');
    this.partVao = pvao;
    this.partBuf = pbuf;
    gl.bindVertexArray(pvao);
    gl.bindBuffer(gl.ARRAY_BUFFER, pbuf);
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
    this.pack = new Uint8Array(gw * gh * 4);
    this.lastType = new Uint8Array(gw * gh);
    this.stateCur = texture(gl, gw, gh, false, this.pack);
    this.statePrev = texture(gl, gw, gh, false, this.pack);
    this.blueTex = texture(gl, gw, gh, false, new Uint8Array(gw * gh), gl.R8, gl.RED);
    this.black = texture(gl, 1, 1, true, new Uint8Array([0, 0, 0, 255]));
    this.glow = this.black;
    this.anim = [target(gl, gw, gh, false, 2), target(gl, gw, gh, false, 2)];
  }

  resize(cssW: number, cssH: number, dpr: number, insetTop = 0, insetBottom = 0, insetRight = 0, insetLeft = 0): void {
    this.view.layout(cssW, cssH, dpr, insetTop, insetBottom, insetRight, insetLeft);
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.levelApplied = -1; // re-derive buffer sizes
  }

  private applyQuality(): void {
    const gl = this.gl;
    const lvl = this.quality.level;
    if (lvl === this.levelApplied) return;
    this.levelApplied = lvl;
    const q = LEVELS[lvl];
    const v = this.view;
    const dpr = v.dpr;
    const pr = q.pixelRatio === 0 ? dpr : Math.min(dpr, q.pixelRatio);
    // canvas holds the composite at (up to) the level's pixel ratio; scene renders at the same size
    const cw = Math.max(1, Math.round(v.cssW * pr));
    const ch = Math.max(1, Math.round(v.cssH * pr));
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw;
      this.canvas.height = ch;
    }
    this.fboScale = pr;
    freeTarget(gl, this.scene);
    this.b1.forEach((t) => freeTarget(gl, t));
    this.b2.forEach((t) => freeTarget(gl, t));
    this.scene = target(gl, cw, ch, true, 2);
    const w1 = Math.max(1, Math.round(cw / 4));
    const h1 = Math.max(1, Math.round(ch / 4));
    this.b1 = [target(gl, w1, h1, true), target(gl, w1, h1, true)];
    this.b2 = q.bloomLevels > 1 ? [target(gl, Math.max(1, w1 >> 1), Math.max(1, h1 >> 1), true), target(gl, Math.max(1, w1 >> 1), Math.max(1, h1 >> 1), true)] : [];
    this.glow = this.black;
    this.particles.cap = q.particles;
  }

  setTouch(gx: number, gy: number, on: boolean): void {
    this.touch.x = gx;
    this.touch.y = gy;
    this.touch.on = on;
  }

  /** Pack world state into the RGBA8 upload buffer and spawn visual particles for changes. */
  private upload(w: World, reset: boolean): void {
    const t0 = performance.now();
    const { type, energy, gene, temp, blue } = w;
    const pk = this.pack;
    const lt = this.lastType;
    const P = this.particles;
    const W = w.w;
    const spawnOk = !reset && P.count < P.cap;
    for (let i = 0; i < w.n; i++) {
      const t = type[i];
      const o = i << 2;
      pk[o] = t;
      pk[o + 1] = energy[i];
      pk[o + 2] = gene[i];
      const tc = temp[i];
      pk[o + 3] = tc <= 0 ? 0 : tc >= 1 ? 255 : (tc * 255) | 0;
      const l = lt[i];
      if (spawnOk && t !== l) this.events(i % W, (i / W) | 0, l, t, gene[i], tc, blue[i]);
      else if (spawnOk && t === M.HEATER && Math.random() < 0.004) {
        const x = i % W;
        const y = (i / W) | 0;
        P.spawn(x + Math.random(), y + Math.random(), (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, 0.9 + Math.random() * 0.6, 1.0, 0.45, 0.15, 0.55, -6, 0.8);
      }
      lt[i] = t;
    }
    const gl = this.gl;
    const tmp = this.statePrev;
    this.statePrev = this.stateCur;
    this.stateCur = tmp;
    gl.bindTexture(gl.TEXTURE_2D, this.stateCur);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, pk);
    if (reset) {
      gl.bindTexture(gl.TEXTURE_2D, this.statePrev);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RGBA, gl.UNSIGNED_BYTE, pk);
    }
    gl.bindTexture(gl.TEXTURE_2D, this.blueTex);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.gw, this.gh, gl.RED, gl.UNSIGNED_BYTE, blue);
    this.packMs = this.packMs * 0.9 + (performance.now() - t0) * 0.1;
  }

  private events(x: number, y: number, from: number, to: number, g: number, temp: number, blue: number): void {
    const P = this.particles;
    const cx = x + 0.5;
    const cy = y + 0.5;
    const r = Math.random();
    if (to === M.CRYSTAL && from === M.FEED) {
      if (r < 0.3) {
        const c = LATTICE_TINT[g & 3];
        P.burst(cx, cy, 1, 3, 0.7, c[0] * 1.2, c[1] * 1.2, c[2] * 1.2, 0.35);
      }
    } else if (to === M.MESH && blue === M.MESH && from !== M.MESH) {
      if (r < 0.6) P.burst(cx, cy, 2, 5, 0.6, 0.75, 0.6, 1.4, 0.4);
    } else if (to === M.REPLICATOR && from === M.FEED) {
      if (r < 0.35) {
        const c = replRGB(g);
        P.burst(cx, cy, 1, 2.5, 0.9, c[0] * 1.3, c[1] * 1.3, c[2] * 1.3, 0.45);
      }
    } else if (from === M.MESH && to === M.FEED && temp > 0.7) {
      if (r < 0.7) P.burst(cx, cy, 2, 7, 1.0, 1.2, 0.5, 0.12, 0.45, -5);
    } else if (from === M.CRYSTAL && to === M.FEED) {
      if (r < 0.3) P.burst(cx, cy, 1, 2, 0.8, 0.5, 0.75, 1.0, 0.4, -3);
    } else if (to === M.EMPTY && (from === M.MESH || from === M.CRYSTAL || from === M.WALL)) {
      if (r < 0.25) P.burst(cx, cy, 1, 6, 0.5, 0.6, 0.65, 0.9, 0.3, 4);
    }
  }

  private fullscreen(): void {
    const gl = this.gl;
    gl.bindVertexArray(this.quad);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  private bindTex(unit: number, tex: WebGLTexture, loc: WebGLUniformLocation | null | undefined): void {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (loc) gl.uniform1i(loc, unit);
  }

  draw(w: World, now: number, dt: number): void {
    const gl = this.gl;
    if (this.lost || gl.isContextLost()) return;
    this.applyQuality();
    const scene = this.scene!;
    const sec = Math.min(Math.max(dt, 0), 100) / 1000;
    this.time = (this.time + sec) % 3600;
    const reset = this.needReset || w !== this.lastWorld || w.tick < this.lastTick || w.tick - this.lastTick > 16;
    this.needReset = false;
    if (reset) this.particles.clear();
    this.lastWorld = w;
    this.lastTick = w.tick;
    this.upload(w, reset);

    // 1. animation pass (grid resolution, ping-pong MRT)
    const src = this.anim[this.animIdx];
    const dst = this.anim[this.animIdx ^ 1];
    this.animIdx ^= 1;
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fb);
    gl.viewport(0, 0, this.gw, this.gh);
    let p = this.pAnim;
    gl.useProgram(p.prog);
    this.bindTex(0, this.stateCur, p.u.uCur);
    this.bindTex(1, this.statePrev, p.u.uPrev);
    this.bindTex(2, this.blueTex, p.u.uBlue);
    this.bindTex(3, src.tex[0], p.u.uAnimA);
    this.bindTex(4, src.tex[1], p.u.uAnimB);
    gl.uniform1f(p.u.uDt, sec);
    gl.uniform1f(p.u.uReset, reset ? 1 : 0);
    gl.uniform2i(p.u.uGrid, this.gw, this.gh);
    this.fullscreen();

    // 2. material pass
    const k = this.fboScale;
    const r = this.view.rect;
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.fb);
    gl.viewport(0, 0, scene.w, scene.h);
    p = this.pScene;
    gl.useProgram(p.prog);
    this.bindTex(0, dst.tex[0], p.u.uAnimA);
    this.bindTex(1, dst.tex[1], p.u.uAnimB);
    this.bindTex(2, this.glow, p.u.uGlow);
    gl.uniform2i(p.u.uGrid, this.gw, this.gh);
    gl.uniform2f(p.u.uRes, scene.w, scene.h);
    gl.uniform3f(p.u.uView, r.x * k, r.y * k, r.scale * k);
    gl.uniform1f(p.u.uTime, this.time);
    const tt = this.touch;
    tt.s += ((tt.on ? 1 : 0) - tt.s) * (1 - Math.exp(-sec * (tt.on ? 14 : 4)));
    gl.uniform4f(p.u.uTouch, tt.x, tt.y, tt.s, 0);
    gl.uniform1f(p.u.uHeatView, this.heatView ? 1 : 0);
    gl.uniform1f(p.u.uDetail, LEVELS[this.quality.level].detail);
    this.fullscreen();

    // 3. particles (additive into colour + bright)
    const P = this.particles;
    P.update(sec, w.params.gx * 20, w.params.gy * 20);
    if (P.count > 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      p = this.pPart;
      gl.useProgram(p.prog);
      gl.uniform2f(p.u.uRes, scene.w, scene.h);
      gl.uniform3f(p.u.uView, r.x * k, r.y * k, r.scale * k);
      gl.bindVertexArray(this.partVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.partBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, P.data, 0, P.count * P_STRIDE);
      gl.drawArrays(gl.POINTS, 0, P.count);
      gl.disable(gl.BLEND);
    }

    // 4. bloom: bright -> 1/4 -> blur, -> 1/8 -> blur
    const down = (from: WebGLTexture, fw: number, fh: number, to: Target) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb);
      gl.viewport(0, 0, to.w, to.h);
      const q = this.pDown;
      gl.useProgram(q.prog);
      this.bindTex(0, from, q.u.uSrc);
      gl.uniform2f(q.u.uTexel, 1 / fw, 1 / fh);
      this.fullscreen();
    };
    const blur = (pair: Target[]) => {
      const q = this.pBlur;
      gl.useProgram(q.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[1].fb);
      gl.viewport(0, 0, pair[1].w, pair[1].h);
      this.bindTex(0, pair[0].tex[0], q.u.uSrc);
      gl.uniform2f(q.u.uDir, 1 / pair[0].w, 0);
      this.fullscreen();
      gl.bindFramebuffer(gl.FRAMEBUFFER, pair[0].fb);
      this.bindTex(0, pair[1].tex[0], q.u.uSrc);
      gl.uniform2f(q.u.uDir, 0, 1 / pair[0].h);
      this.fullscreen();
    };
    down(scene.tex[1], scene.w, scene.h, this.b1[0]);
    blur(this.b1);
    const two = this.b2.length === 2;
    if (two) {
      down(this.b1[0].tex[0], this.b1[0].w, this.b1[0].h, this.b2[0]);
      blur(this.b2);
    }

    // 5. composite to the canvas
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    p = this.pComp;
    gl.useProgram(p.prog);
    this.bindTex(0, scene.tex[0], p.u.uScene);
    this.bindTex(1, this.b1[0].tex[0], p.u.uBloom1);
    this.bindTex(2, two ? this.b2[0].tex[0] : this.black, p.u.uBloom2);
    gl.uniform1f(p.u.uBloom2On, two ? 1 : 0);
    gl.uniform1f(p.u.uBloomGain, 1.0);
    gl.uniform2f(p.u.uRes, this.canvas.width, this.canvas.height);
    this.fullscreen();
    this.glow = two ? this.b2[0].tex[0] : this.b1[0].tex[0];
    void now;
  }

  /** Force the next frame to snap animation state (after load/reset). */
  snap(): void {
    this.needReset = true;
  }

  stats(): Record<string, unknown> {
    return {
      renderer: 'gl',
      quality: LEVELS[this.quality.level].name,
      qualityMode: this.quality.mode,
      buffer: [this.canvas.width, this.canvas.height],
      particles: this.particles.count,
      packMs: Math.round(this.packMs * 1000) / 1000,
      qualityChanges: this.quality.changes.slice(-5),
    };
  }

  dispose(): void {
    // A deliberate dispose must not look like a lost context to the app.
    this.onLost = null;
    const ext = this.gl.getExtension('WEBGL_lose_context');
    ext?.loseContext();
  }
}
