import { M, geneDir, geneMeta, geneTol } from '../sim/materials';
import type { World } from '../sim/world';
import { FULL, LIQUID } from '../sim/fluid';
import { SNOW, type Env } from '../sim/env';
import type { Life } from '../sim/life';
import { threadAt } from '../sim/web';
import { hourTint } from '../engine/weather13';
import { COS, G, GENES, leafDir, NF, NK, PS, SIN, type Plants } from '../sim/plants';
import { Viewport, type WorldRenderer } from '../render/types';
import type { DrawRect } from '../render/camera';

const rgba = (r: number, g: number, b: number) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);

function hsl(h: number, s: number, l: number): [number, number, number] {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

export const BG: [number, number, number] = [6, 8, 15];

/** Replicator colour: heat tolerance drives hue family so selection is visible. */
export function replicatorRGB(g: number): [number, number, number] {
  const tol = geneTol(g);
  const hue = [190, 140, 40, 0][tol] + geneDir(g) * 6 - geneMeta(g) * 4;
  return hsl((hue + 360) % 360, 0.85, 0.52 + geneMeta(g) * 0.02);
}

export type { DrawRect };

/** The accepted v1 Canvas 2D renderer, kept as the fallback and the visual baseline ("Classic"). */
export class ClassicRenderer implements WorldRenderer {
  readonly kind = 'classic' as const;
  readonly canvas: HTMLCanvasElement;
  readonly view: Viewport;
  private ctx: CanvasRenderingContext2D;
  private off: HTMLCanvasElement;
  private offCtx: CanvasRenderingContext2D;
  private img: ImageData;
  private px: Uint32Array;
  private replPal = new Uint32Array(256);
  private crystalPal: Uint32Array;
  private thermal = new Uint32Array(256);
  heatView = false;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement, gw: number, gh: number) {
    this.canvas = canvas;
    this.view = new Viewport(gw, gh);
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas 2D unavailable');
    this.ctx = ctx;
    this.off = document.createElement('canvas');
    this.off.width = gw;
    this.off.height = gh;
    const offCtx = this.off.getContext('2d');
    if (!offCtx) throw new Error('Canvas 2D unavailable');
    this.offCtx = offCtx;
    this.img = offCtx.createImageData(gw, gh);
    this.px = new Uint32Array(this.img.data.buffer);
    for (let g = 0; g < 256; g++) {
      const [r, gg, b] = replicatorRGB(g);
      this.replPal[g] = rgba(r, gg, b);
    }
    this.crystalPal = new Uint32Array([rgba(120, 220, 255), rgba(140, 255, 210), rgba(190, 170, 255), rgba(235, 245, 255)]);
    for (let i = 0; i < 256; i++) {
      const t = i / 255;
      // blue -> black -> red -> yellow -> white
      const r = t < 0.35 ? 0 : t < 0.7 ? (t - 0.35) / 0.35 * 255 : 255;
      const g = t < 0.7 ? 0 : t < 0.9 ? (t - 0.7) / 0.2 * 230 : 230 + (t - 0.9) / 0.1 * 25;
      const b = t < 0.35 ? (0.35 - t) / 0.35 * 200 : t > 0.9 ? (t - 0.9) / 0.1 * 255 : 0;
      this.thermal[i] = rgba(clamp(r), clamp(g), clamp(b));
    }
  }

  /** Fit the grid into the play area between the top HUD and the bottom dock. */
  resize(cssW: number, cssH: number, dpr: number, insetTop = 0, insetBottom = 0, insetRight = 0, insetLeft = 0): void {
    this.dpr = dpr;
    this.canvas.width = Math.max(1, Math.round(cssW * dpr));
    this.canvas.height = Math.max(1, Math.round(cssH * dpr));
    this.canvas.style.width = `${cssW}px`;
    this.canvas.style.height = `${cssH}px`;
    this.view.layout(cssW, cssH, dpr, insetTop, insetBottom, insetRight, insetLeft);
  }

  get rect(): DrawRect {
    return this.view.rect;
  }

  setTouch(): void {}

  stats(): Record<string, unknown> {
    return { renderer: 'classic' };
  }

  dispose(): void {}

  draw(w: World, _now = 0, _dt = 0): void {
    const { px, replPal, crystalPal, thermal } = this;
    const { type, temp, energy, gene, blue } = w;
    const W = w.w;
    const heatView = this.heatView;
    const f = w.ext?.fluid;
    const bg0 = BG[0], bg1 = BG[1], bg2 = BG[2];
    for (let i = 0; i < w.n; i++) {
      const t = type[i];
      const tc = temp[i];
      let c: number;
      switch (t) {
        case M.EMPTY: {
          if (blue[i] === M.MESH) {
            c = rgba(34, 24, 60);
          } else {
            let r = bg0, g = bg1, b = bg2;
            if (tc > 0.3) {
              const k = (tc - 0.3) * 1.4;
              r += 120 * k;
              g += 30 * k * k;
            } else if (tc < 0.12) {
              b += (0.12 - tc) * 260;
            }
            c = rgba(clamp(r), clamp(g), clamp(b));
          }
          break;
        }
        case M.WALL: {
          const v = 64 + (((i % W) * 7 + ((i / W) | 0) * 13) & 7) * 2;
          c = rgba(v, v + 6, v + 22);
          break;
        }
        case M.FEED: {
          const v = ((i * 2654435761) >>> 28) * 3;
          c = rgba(150 + v, 118 + v, 78 + (v >> 1));
          break;
        }
        case M.CRYSTAL:
          c = crystalPal[gene[i] & 3];
          break;
        case M.MESH: {
          const k = 0.55 + (energy[i] / 255) * 0.45;
          c = rgba(clamp(150 * k), clamp(96 * k), clamp(255 * k));
          break;
        }
        case M.REPLICATOR:
          c = replPal[gene[i]];
          break;
        case M.HEATER:
          c = rgba(255, 96 + ((i * 31) & 31), 40);
          break;
        default:
          c = rgba(255, 0, 255);
      }
      if (f && (f.liq[i] | f.ice[i] | f.vap[i]) !== 0) {
        // v11: water, ice and steam laid over the cell in that order, by how much of each it holds
        const over = (m: number, r: number, g: number, b: number, most: number) => {
          const k = Math.min(1, m / FULL) * most;
          if (k > 0) c = rgba(clamp((c & 255) * (1 - k) + r * k), clamp(((c >> 8) & 255) * (1 - k) + g * k), clamp(((c >> 16) & 255) * (1 - k) + b * k));
        };
        if (f.kind[i] === LIQUID.OIL) over(f.liq[i], 205, 140, 34, 0.85);
        else over(f.liq[i], 40, 116, 214, 0.8);
        over(f.ice[i], 196, 226, 244, 0.9);
        over(f.vap[i], 210, 218, 230, 0.6);
      }
      if (heatView) {
        const hc = thermal[(tc * 255) | 0];
        // 60/40 blend of thermal map over the material colour
        const r = ((hc & 255) * 0.6 + (c & 255) * 0.4) | 0;
        const g = (((hc >> 8) & 255) * 0.6 + ((c >> 8) & 255) * 0.4) | 0;
        const b = (((hc >> 16) & 255) * 0.6 + ((c >> 16) & 255) * 0.4) | 0;
        c = rgba(r, g, b);
      }
      px[i] = c;
    }
    if (w.ext?.life && !heatView) drawLife(px, w, w.ext.life);
    if (w.ext?.strikes && !heatView) { const g = w.ext.strikes.glass; for (let i = 0; i < w.n; i++) if (g[i]) px[i] = w.temp[i] > 0.6 ? rgba(255, 170, 70) : rgba(178, 202, 176); }
    if (w.ext?.plants && !heatView) drawPlants(px, W, w.h, w.ext.plants);
    if (w.ext?.env && !heatView) drawWeather(px, W, w.h, w.ext.env);
    if (w.ext?.strikes && !heatView && w.ext.strikes.burning !== 0) { const f = w.ext.strikes.fire; for (let i = W; i < w.n; i++) if (f[i]) { px[i] = rgba(255, 196, 84); px[i - W] = rgba(244, 112, 30); } }
    this.offCtx.putImageData(this.img, 0, 0);
    const ctx = this.ctx;
    const d = this.dpr;
    ctx.fillStyle = `rgb(${BG[0]},${BG[1]},${BG[2]})`;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.imageSmoothingEnabled = false;
    const r = this.rect;
    ctx.drawImage(this.off, Math.round(r.x * d), Math.round(r.y * d), Math.round(r.w * d), Math.round(r.h * d));
  }
}

/** v13: lying snow, what is falling, and the light of the hour over all of it. */
function drawWeather(px: Uint32Array, W: number, H: number, e: Env): void {
  const blend = (i: number, r: number, g: number, b: number, k: number): void => {
    const c = px[i];
    px[i] = rgba(clamp((c & 255) * (1 - k) + r * k), clamp(((c >> 8) & 255) * (1 - k) + g * k), clamp(((c >> 16) & 255) * (1 - k) + b * k));
  };
  for (let i = 0; i < e.snow.length; i++) if (e.snow[i] !== 0) blend(i, 236, 242, 250, Math.min(0.95, 0.25 + e.snow[i] / SNOW));
  for (let k = 0; k < e.n; k++) {
    const i = (e.dy[k] >> 6) * W + (e.dx[k] >> 6);
    if (e.dk[k]) blend(i, 240, 246, 255, 0.85); else { blend(i, 130, 176, 232, 0.7); if (i >= W * 2) blend(i - W, 130, 176, 232, 0.35); }
  }
  const t = hourTint(e);
  for (let y = 0; y < H; y++) {
    const u = 1 - y / H, m = [0, 1, 2].map((c) => Math.round((t.low[c] + (t.high[c] - t.low[c]) * u) * 256));
    for (let i = y * W, n = i + W; i < n; i++) { const c = px[i]; px[i] = rgba(clamp(((c & 255) * m[0]) >> 8), clamp((((c >> 8) & 255) * m[1]) >> 8), clamp((((c >> 16) & 255) * m[2]) >> 8)); }
  }
}

/** v14: threads in the ground, built walls a shade warmer than rock, and their broken joints dark. */
function drawLife(px: Uint32Array, w: World, l: Life): void {
  const { type } = w;
  for (let i = 0; i < w.n; i++) {
    if (type[i] === M.FEED) { const v = threadAt(l, i); if (v > 0.25) px[i] = rgba(110 + 125 * v, 90 + 125 * v, 62 + 115 * v); }
    else if (l.frame[i] && type[i] === M.WALL) px[i] = l.brk[i] ? rgba(46, 40, 38) : rgba(128 + ((i * 2654435761) >>> 29) * 2, 120, 106);
  }
}

/** v12: the plants as cells: roots, stems, leaves, flowers, then seeds that are still waiting. */
function drawPlants(px: Uint32Array, W: number, H: number, p: Plants): void {
  const dot = (x: number, y: number, c: number): void => { const i = Math.floor(x), j = Math.floor(y); if (i >= 0 && j >= 0 && i < W && j < H) px[j * W + i] = c; };
  const line = (x0: number, y0: number, x1: number, y1: number, r: number, c: number): void => {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 1.5));
    const nx = Math.abs(y1 - y0) >= Math.abs(x1 - x0) ? 1 : 0, k = Math.max(1, Math.round(r * 2));
    for (let t = 0; t <= n; t++) for (let e = 0; e < k; e++) {
      const o = e - (k - 1) / 2;
      dot(x0 + ((x1 - x0) * t) / n + o * nx, y0 + ((y1 - y0) * t) / n + o * (1 - nx), c);
    }
  };
  for (const pass of [NK.ROOT, NK.STEM, 0, NK.FLOWER]) for (let i = 0; i < p.n; i++) {
    const kind = p.kind[i], who = p.who[i], g = who * GENES, x = p.x[i] / 64, y = p.y[i] / 64, ill = p.ill[i] / 255;
    if (pass === 0) {
      if (kind !== NK.STEM || p.leaf[i] === 0) continue;
      const a = leafDir(p, i), len = p.leaf[i] / 16, t = Math.min(1, Math.max(0, (p.gene[g + G.HUE] - 50) / 130));
      const c = rgba(clamp(112 - 62 * t + 90 * ill), clamp(176 - 22 * t - 40 * ill), clamp(52 + 34 * t - 20 * ill));
      const ex = x + (COS[a] * len) / 1024, ey = y + (SIN[a] * len) / 1024;
      line(x, y, ex, ey, len > 3 && !(p.form[i] & NF.FLOAT) ? 1 : 0.5, c);
      continue;
    }
    if (kind !== pass) continue;
    if (kind === NK.FLOWER) {
      const c = p.kin[who] === 2 ? rgba(240, 84, 128) : p.kin[who] === 4 ? rgba(160, 120, 240) : rgba(250, 226, 232), r = p.len[i] > 100 ? 1 : 0;
      for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.abs(a) + Math.abs(b) <= 1) dot(x + a, y + b, a === 0 && b === 0 && r ? rgba(255, 214, 96) : c);
      continue;
    }
    const q = p.par[i];
    if (q < 0) continue;
    const wood = p.gene[g + G.WOOD];
    const c = kind === NK.ROOT ? rgba(222, 200, 160) : wood > 90 && p.gir[i] > 30 ? rgba(128, 92, 62) : rgba(92, 150, 62);
    line(p.x[q] / 64, p.y[q] / 64, x, y, p.gir[i] / 64, c);
  }
  for (let k = 0; k < p.st.length; k++) if (p.st[k] === PS.SEED) dot(p.sx[k] / 64, p.sy[k] / 64, rgba(226, 190, 120));
}
