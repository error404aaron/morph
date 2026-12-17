/**
 * MORPH Engine lab: standalone test environment for the v4 engine. Drives the real deterministic simulation
 * (never modified here) and renders it with the engine in any of the three prototype styles, with identical
 * scenes and camera presets for comparison. window.__lab is the automation API used by scripts/v4-proto.mjs.
 */
import { Engine } from '../sim/engine';
import { EXPERIMENTS } from '../sim/experiments';
import { GRID_W, GRID_H } from '../sim/world';
import { M } from '../sim/materials';
import { QualityController } from '../render/quality';
import { EngineRenderer } from '../engine/renderer';
import type { StyleId } from '../engine/materials';
import type { InputDraft } from '../sim/inputs';

const q = new URLSearchParams(location.search);
if (q.has('clean')) document.body.classList.add('clean');
const canvas = document.getElementById('c') as HTMLCanvasElement;
const quality = new QualityController();
if (q.has('q')) quality.setMode(Number(q.get('q')) as 0 | 1 | 2 | 3);
let style = (q.get('style') as StyleId) || 'materials';
const engine = new Engine(q.get('exp') || 'healing-bridge', Number(q.get('seed') || 1));
const renderer = new EngineRenderer(canvas, GRID_W, GRID_H, quality, style);

function layout(): void {
  const vv = window.visualViewport;
  const w = vv ? vv.width : innerWidth;
  const h = vv ? vv.height : innerHeight;
  renderer.resize(w, h, devicePixelRatio || 1, 44, 24, 0, 0);
}
layout();
addEventListener('resize', layout);

let playing = !q.has('paused');
let ticksPerFrame = 1;
let last = 0;
let frames: number[] = [];
let recording = false;
const info = document.getElementById('info')!;
let infoAt = 0;

type Demo = { at: number; act: () => void }[];
let demo: Demo = [];

function frame(now: number): void {
  const raw = last ? now - last : 16.7;
  const dt = Math.min(raw, 250);
  last = now;
  if (recording) frames.push(raw);
  if (playing) {
    for (let i = 0; i < ticksPerFrame; i++) {
      while (demo.length && demo[0].at <= engine.world.tick) demo.shift()!.act();
      engine.tick();
    }
  }
  renderer.view.camera.update(dt);
  quality.sample(dt, now);
  renderer.draw(engine.world, now, dt);
  if (now - infoAt > 500) {
    infoAt = now;
    const s = renderer.stats();
    info.textContent = `${style}  tick ${engine.world.tick}  ${(1000 / dt).toFixed(0)} fps  q ${s.quality}\n` +
      `cpu ${s.cpuMs} ms  draws ${s.draws}  tris ${s.triangles}  inst ${s.instances}  shards ${s.shards}  sparks ${s.sparks}  hdr ${s.hdr}`;
  }
  if (!manual || looping) requestAnimationFrame(frame);
}
let looping = false;
// ?manual: no continuous loop; automation renders frames on demand (keeps a software GPU free between shots)
const manual = q.has('manual');
requestAnimationFrame(frame);

// ---- touch: draw with one finger, orbit with two
const pts = new Map<number, { x: number; y: number }>();
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); paint(e); });
canvas.addEventListener('pointermove', (e) => {
  const p = pts.get(e.pointerId);
  if (!p) return;
  if (pts.size >= 2) {
    renderer.view.orbit.yaw += (e.clientX - p.x) * 0.004;
    renderer.view.orbit.pitch += (e.clientY - p.y) * 0.004;
  } else paint(e);
  p.x = e.clientX; p.y = e.clientY;
});
const up = (e: PointerEvent) => { pts.delete(e.pointerId); if (!pts.size) renderer.setTouch(0, 0, false); };
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
let tool: 'draw' | 'cut' | 'heat' = 'cut';
function paint(e: PointerEvent): void {
  if (pts.size > 1) return;
  const g = renderer.view.toGrid(e.clientX, e.clientY);
  renderer.setTouch(g.x, g.y, true);
  const inp: InputDraft = tool === 'draw' ? { k: 'brush', tool: 'draw', mat: M.MESH, x: g.x | 0, y: g.y | 0, r: 2 } : { k: 'brush', tool, x: g.x | 0, y: g.y | 0, r: 3 };
  engine.queue(inp);
}

// ---- camera presets (identical for every prototype)
export type CamPreset = 'overview' | 'macro' | 'orbit';
function camera(p: CamPreset | { zoom: number; gx: number; gy: number; yaw?: number; pitch?: number }): void {
  const cam = renderer.view.camera;
  cam.reset(true);
  renderer.view.orbit.yaw = 0;
  renderer.view.orbit.pitch = 0;
  if (p === 'overview') return;
  if (p === 'macro' || p === 'orbit') {
    const c = busiest();
    cam.zoomAt(4, c[0], c[1], true);
    if (p === 'orbit') { renderer.view.orbit.yaw = 0.45; renderer.view.orbit.pitch = 0.15; }
    return;
  }
  cam.zoomAt(p.zoom, p.gx, p.gy, true);
  renderer.view.orbit.yaw = p.yaw ?? 0;
  renderer.view.orbit.pitch = p.pitch ?? 0;
}
function busiest(): [number, number] {
  const w = engine.world, S = 24;
  let best: [number, number] = [64, 88], bv = -1;
  for (let y = 0; y + S <= GRID_H; y += 4) for (let x = 0; x + S <= GRID_W; x += 4) {
    let v = 0;
    for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { const t = w.type[(y + j) * GRID_W + x + i]; if (t > 1) v++; }
    if (v > bv) { bv = v; best = [x + S / 2, y + S / 2]; }
  }
  return best;
}

// ---- scripted demos: assembly, fracture, regeneration on the real sim (inputs go through the normal log)
const DEMOS: Record<string, () => void> = {
  cut: () => {
    engine.reset('healing-bridge', 1);
    const t = engine.world.tick;
    const y = Math.round(GRID_H * 0.6) - 2;
    demo = [60, 62, 64].map((d, i) => ({ at: t + d, act: () => engine.queue({ k: 'brush', tool: 'cut', x: 56 + i * 6, y, r: 5 }) }));
  },
  heat: () => {
    engine.reset('fire-lattice', 1);
    const t = engine.world.tick;
    demo = [{ at: t + 30, act: () => engine.queue({ k: 'brush', tool: 'heat', x: 64, y: 90, r: 8 }) }];
  },
  grow: () => { engine.reset('crystal-garden', 1); demo = []; },
};

// ---- HUD
const hud = document.getElementById('hud')!;
function btn(label: string, fn: () => void): HTMLButtonElement {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = fn;
  hud.appendChild(b);
  return b;
}
const styleSel = document.createElement('select');
for (const [v, l] of [['materials', 'v5 materials'], ['metal', 'A metal'], ['organic', 'B organic'], ['nano', 'C nano']]) styleSel.add(new Option(l, v));
styleSel.value = style;
styleSel.onchange = () => setStyle(styleSel.value as StyleId);
hud.appendChild(styleSel);
const expSel = document.createElement('select');
for (const e of EXPERIMENTS) expSel.add(new Option(e.name, e.id));
expSel.value = engine.experimentId;
expSel.onchange = () => { engine.reset(expSel.value, 1); demo = []; };
hud.appendChild(expSel);
btn('⏯', () => { playing = !playing; });
btn('cut', () => { tool = 'cut'; });
btn('heat', () => { tool = 'heat'; });
btn('draw', () => { tool = 'draw'; });
btn('macro', () => camera('macro'));
btn('fit', () => camera('overview'));
btn('demo', () => DEMOS.cut());

function setStyle(s: StyleId): void {
  style = s;
  renderer.setStyle(s);
}

const raf = () => new Promise<number>((r) => {
  if (!manual) { requestAnimationFrame(r); return; }
  requestAnimationFrame((t) => { frame(t); r(t); });
});
const api = {
  engine,
  renderer,
  quality,
  get playing() { return playing; },
  set playing(v: boolean) { playing = v; },
  setStyle,
  camera,
  demo: (id: string) => DEMOS[id](),
  /** Load an experiment and advance it to `ticks` (all but the last 10 instantly, then 10 rendered frames). */
  async load(id: string, seed = 1, ticks = 600) {
    playing = false;
    demo = [];
    engine.reset(id, seed);
    while (engine.world.tick < ticks - 6) engine.tick();
    while (engine.world.tick < ticks) { engine.tick(); await raf(); }
    for (let i = 0; i < 4; i++) await raf();
    return engine.hash();
  },
  /** Render n frames, stepping the sim `tpf` ticks per frame. */
  async run(n: number, tpf = 1) {
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < tpf; k++) { while (demo.length && demo[0].at <= engine.world.tick) demo.shift()!.act(); engine.tick(); }
      await raf();
    }
  },
  /** Measure frame intervals for `ms` while the sim plays at 1 tick per frame. */
  async perf(ms = 4000) {
    frames = [];
    last = 0;
    playing = true;
    recording = true;
    const kick = manual && !looping;
    if (kick) { looping = true; requestAnimationFrame(frame); }
    await new Promise((r) => setTimeout(r, ms));
    recording = false;
    if (kick) looping = false;
    playing = false;
    const s = frames.slice(5).sort((a, b) => a - b);
    const avg = s.reduce((a, b) => a + b, 0) / Math.max(1, s.length);
    return { frames: s.length, fps: Math.round(1000 / avg * 10) / 10, p50: Math.round(s[Math.floor(s.length * 0.5)] ?? 0), p90: Math.round(s[Math.floor(s.length * 0.9)] ?? 0), stats: renderer.stats() };
  },
  /** Advance one tick without rendering (applies scripted demo inputs). */
  tickOnce() { while (demo.length && demo[0].at <= engine.world.tick) demo.shift()!.act(); engine.tick(); },
  stats: () => renderer.stats(),
  hash: () => engine.hash(),
};
(window as unknown as { __lab: typeof api }).__lab = api;
