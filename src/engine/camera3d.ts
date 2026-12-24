/**
 * MORPH Engine camera: a perspective rig driven by the app's existing 2D zoom/pan camera.
 *
 * World space: X = grid x, Y = -grid y (up), Z = relief height toward the viewer (back plate at Z = 0).
 * At zoom 1 with no orbit the plane Z = PICK_Z maps exactly onto the v1 fitted rect, so touch drawing lands
 * where it always did. Zooming in moves the camera closer and tilts it ("macro" view); picking always
 * casts a ray through the touch point onto that plane.
 */
import { Viewport } from '../render/types';
import { mat4, mul, perspective, lookAt, invert, clamp, smoothstep, type Mat4 } from './math';

export const PICK_Z = 1.2;

export interface OrbitState {
  yaw: number; // radians, user offset
  pitch: number; // radians, user offset
}

export class Viewport3D extends Viewport {
  readonly proj: Mat4 = mat4();
  readonly viewM: Mat4 = mat4();
  readonly viewProj: Mat4 = mat4();
  readonly inv: Mat4 = mat4();
  eye: [number, number, number] = [0, 0, 1];
  fovy = (34 * Math.PI) / 180;
  /** Tilt at zoom 1 (radians, camera above the target looking slightly down). */
  basePitch = 0.2;
  /** Extra tilt added as you zoom in, for macro viewing. */
  macroPitch = 0.58;
  orbit: OrbitState = { yaw: 0, pitch: 0 };
  /** v9.3 prototype "vista" framing (0 = the v8 framing exactly): the plate drawn smaller and lower, so the horizon,
   *  ridgelines and sky show above it. The pitch is unchanged; picking follows the same projection. */
  vista = 0;
  near = 1;
  far = 2000;

  /** Recompute matrices from the 2D camera (call once per frame, and before picking). */
  update(): void {
    const fit = this.fit;
    const cam = this.camera;
    const s = fit.scale * cam.zoom * (1 - 0.28 * this.vista); // CSS px per cell on the pick plane
    const t = Math.tan(this.fovy / 2);
    const D = this.cssH / (s * 2 * t);
    const pitch = clamp(this.basePitch + this.macroPitch * smoothstep(1, 6, cam.zoom) + this.orbit.pitch, -0.2, 1.2);
    const yaw = clamp(this.orbit.yaw, -0.9, 0.9);
    const tx = cam.cx, ty = -cam.cy, tz = PICK_Z;
    const ex = tx + D * Math.sin(yaw) * Math.cos(pitch);
    const ey = ty + D * Math.sin(pitch);
    const ez = tz + D * Math.cos(pitch) * Math.cos(yaw);
    this.eye = [ex, ey, ez];
    const fcx = fit.x + fit.w / 2, fcy = fit.y + fit.h / 2;
    const sx = (fcx / this.cssW) * 2 - 1;
    const sy = 1 - (fcy / this.cssH) * 2 - 0.18 * this.vista;
    this.near = Math.max(0.5, D * 0.05);
    this.far = D * 4 + 400;
    perspective(this.proj, this.fovy, this.cssW / this.cssH, this.near, this.far, sx, sy);
    lookAt(this.viewM, ex, ey, ez, tx, ty, tz);
    mul(this.viewProj, this.proj, this.viewM);
    invert(this.inv, this.viewProj);
  }

  /** CSS point to fractional grid coordinates on the pick plane (may lie outside the grid). */
  override toGrid(px: number, py: number): { x: number; y: number } {
    this.update();
    const nx = (px / this.cssW) * 2 - 1;
    const ny = 1 - (py / this.cssH) * 2;
    const a = unproject(this.inv, nx, ny, -1);
    const b = unproject(this.inv, nx, ny, 1);
    const dz = b[2] - a[2];
    const k = Math.abs(dz) < 1e-9 ? 0 : (PICK_Z - a[2]) / dz;
    const X = a[0] + (b[0] - a[0]) * k;
    const Y = a[1] + (b[1] - a[1]) * k;
    return { x: X, y: -Y };
  }

  override toCell(px: number, py: number): { x: number; y: number } | null {
    const g = this.toGrid(px, py);
    const x = Math.floor(g.x);
    const y = Math.floor(g.y);
    if (x < 0 || y < 0 || x >= this.gw || y >= this.gh) return null;
    return { x, y };
  }

  /** Project a world point to CSS pixels (for tests and overlays). */
  project(X: number, Y: number, Z: number): { x: number; y: number } {
    const m = this.viewProj;
    const cx = m[0] * X + m[4] * Y + m[8] * Z + m[12];
    const cy = m[1] * X + m[5] * Y + m[9] * Z + m[13];
    const cw = m[3] * X + m[7] * Y + m[11] * Z + m[15];
    return { x: ((cx / cw + 1) / 2) * this.cssW, y: ((1 - cy / cw) / 2) * this.cssH };
  }
}

function unproject(inv: Mat4, x: number, y: number, z: number): [number, number, number] {
  const X = inv[0] * x + inv[4] * y + inv[8] * z + inv[12];
  const Y = inv[1] * x + inv[5] * y + inv[9] * z + inv[13];
  const Z = inv[2] * x + inv[6] * y + inv[10] * z + inv[14];
  const W = inv[3] * x + inv[7] * y + inv[11] * z + inv[15];
  return [X / W, Y / W, Z / W];
}
