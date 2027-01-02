/** View transform shared by both renderers. Pure (no DOM), so it is unit-tested in Node. */
export interface DrawRect {
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 8;

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

/**
 * Zoom/pan camera in grid units. (cx, cy) is the grid point shown at the centre of the fitted play area.
 * At zoom 1 the view equals the fitted rect exactly, so v1 layout and cell mapping are unchanged.
 */
export class Camera {
  zoom = 1;
  cx: number;
  cy: number;
  private tz = 1;
  private tcx: number;
  private tcy: number;

  constructor(readonly gw: number, readonly gh: number) {
    this.cx = this.tcx = gw / 2;
    this.cy = this.tcy = gh / 2;
  }

  get isZoomed(): boolean {
    return this.tz > 1.001 || this.zoom > 1.001;
  }

  private clampTarget(): void {
    this.tz = clamp(this.tz, MIN_ZOOM, MAX_ZOOM);
    const hx = this.gw / (2 * this.tz);
    const hy = this.gh / (2 * this.tz);
    this.tcx = clamp(this.tcx, hx, this.gw - hx);
    this.tcy = clamp(this.tcy, hy, this.gh - hy);
  }

  /** Zoom by `factor` keeping grid point (gx, gy) fixed on screen. */
  zoomAt(factor: number, gx: number, gy: number, immediate = false): void {
    const nz = clamp(this.tz * factor, MIN_ZOOM, MAX_ZOOM);
    const f = nz / this.tz;
    this.tcx = gx - (gx - this.tcx) / f;
    this.tcy = gy - (gy - this.tcy) / f;
    this.tz = nz;
    this.clampTarget();
    if (immediate) this.snap();
  }

  /** Pan by a grid-unit delta (positive moves the content right/down). */
  pan(dx: number, dy: number, immediate = false): void {
    this.tcx -= dx;
    this.tcy -= dy;
    this.clampTarget();
    if (immediate) this.snap();
  }

  reset(immediate = false): void {
    this.tz = 1;
    this.tcx = this.gw / 2;
    this.tcy = this.gh / 2;
    if (immediate) this.snap();
  }

  copyFrom(o: Camera): void {
    this.tz = o.tz;
    this.tcx = o.tcx;
    this.tcy = o.tcy;
    this.snap();
  }

  snap(): void {
    this.zoom = this.tz;
    this.cx = this.tcx;
    this.cy = this.tcy;
  }

  /** Ease towards the target; dt in ms. Returns true while still moving. */
  /** v15: still on its way to where it was sent. */
  get moving(): boolean { return Math.abs(this.tz - this.zoom) > 1e-4 || Math.abs(this.tcx - this.cx) > 1e-3 || Math.abs(this.tcy - this.cy) > 1e-3; }
  update(dt: number): boolean {
    const k = 1 - Math.exp(-dt * 0.016);
    const dz = this.tz - this.zoom;
    const dx = this.tcx - this.cx;
    const dy = this.tcy - this.cy;
    if (Math.abs(dz) < 1e-4 && Math.abs(dx) < 1e-3 && Math.abs(dy) < 1e-3) {
      this.snap();
      return false;
    }
    this.zoom += dz * k;
    this.cx += dx * k;
    this.cy += dy * k;
    return true;
  }

  /** Screen rect of the whole grid for a fitted play-area rect. */
  view(fit: DrawRect): DrawRect {
    const scale = fit.scale * this.zoom;
    return {
      x: fit.x + fit.w / 2 - this.cx * scale,
      y: fit.y + fit.h / 2 - this.cy * scale,
      w: this.gw * scale,
      h: this.gh * scale,
      scale,
    };
  }
}

/** Fit a gw x gh grid into the play area between the insets (CSS px). Same maths as v1. */
export function fitRect(gw: number, gh: number, cssW: number, cssH: number, insetTop = 0, insetBottom = 0, insetRight = 0, insetLeft = 0): DrawRect {
  const areaW = Math.max(gw / 2, cssW - insetRight - insetLeft);
  const areaH = Math.max(gh / 2, cssH - insetTop - insetBottom);
  const scale = Math.min(areaW / gw, areaH / gh);
  const w = gw * scale;
  const h = gh * scale;
  return { x: insetLeft + (areaW - w) / 2, y: insetTop + (areaH - h) / 2, w, h, scale };
}

/** CSS point to integer cell through a view rect, or null outside the grid. */
export function pointToCell(view: DrawRect, gw: number, gh: number, px: number, py: number): { x: number; y: number } | null {
  const x = Math.floor((px - view.x) / view.scale);
  const y = Math.floor((py - view.y) / view.scale);
  if (x < 0 || y < 0 || x >= gw || y >= gh) return null;
  return { x, y };
}
