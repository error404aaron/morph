import type { World } from '../sim/world';
import { Camera, fitRect, pointToCell, type DrawRect } from './camera';

/** What the app needs from a renderer. Renderers only read the world; they never mutate it. */
export interface WorldRenderer {
  readonly kind: 'living' | 'gl' | 'classic' | 'engine';
  readonly canvas: HTMLCanvasElement;
  readonly view: Viewport;
  heatView: boolean;
  resize(cssW: number, cssH: number, dpr: number, insetTop?: number, insetBottom?: number, insetRight?: number, insetLeft?: number): void;
  draw(w: World, now: number, dt: number): void;
  setTouch(gx: number, gy: number, on: boolean): void;
  stats(): Record<string, unknown>;
  dispose(): void;
}

/** Fitted play area + camera. `rect` maps grid cells to CSS pixels (equals the v1 rect at zoom 1). */
export class Viewport {
  readonly camera: Camera;
  fit: DrawRect = { x: 0, y: 0, w: 1, h: 1, scale: 1 };
  cssW = 1;
  cssH = 1;
  dpr = 1;

  constructor(readonly gw: number, readonly gh: number) {
    this.camera = new Camera(gw, gh);
  }

  layout(cssW: number, cssH: number, dpr: number, top = 0, bottom = 0, right = 0, left = 0): void {
    this.cssW = cssW;
    this.cssH = cssH;
    this.dpr = dpr;
    this.fit = fitRect(this.gw, this.gh, cssW, cssH, top, bottom, right, left);
  }

  get rect(): DrawRect {
    return this.camera.view(this.fit);
  }

  toCell(px: number, py: number): { x: number; y: number } | null {
    return pointToCell(this.rect, this.gw, this.gh, px, py);
  }

  /** CSS point to fractional grid coordinates (may lie outside the grid). */
  toGrid(px: number, py: number): { x: number; y: number } {
    const r = this.rect;
    return { x: (px - r.x) / r.scale, y: (py - r.y) / r.scale };
  }
}
