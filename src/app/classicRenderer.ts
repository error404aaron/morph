import { M, geneDir, geneMeta, geneTol } from '../sim/materials';
import type { World } from '../sim/world';
import { FULL, LIQUID } from '../sim/fluid';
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
        if (f.kind[i] === LIQUID.SYRUP) over(f.liq[i], 205, 140, 34, 0.85);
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
