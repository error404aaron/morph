/**
 * MORPH v7 debug mode (debug build only, MORPH_DEBUG=1). One overlay that reads the same fields in emulation and on a
 * phone: frame rate and frame intervals, Auto quality state, per-phase timings, cache and upload work, and switches
 * that turn each v7 saving off. Two tests explain a low frame rate: the cap test (the browser's own frame rate with
 * MORPH doing nothing) and the isolate test (the same scene with the v6 path, the full v7 path and v7 with one saving
 * off at a time). Copy puts everything in one text block to paste back.
 */
import { GpuTimer, ENGINE_LEVELS } from '../engine/renderer';
import { EXPERIMENTS } from '../sim/experiments';

declare const __APP_VERSION__: string;

// Loose views of the app and renderer internals the overlay reads (debug only).
type R = {
  v7: boolean;
  fx8?: number;
  off7: Set<string>;
  why7: Record<string, number>;
  ebrArmed: boolean;
  sceneFrac: number;
  readonly ebrMissCount: number;
  profile: boolean;
  phases: Record<string, number>;
  gpuT: GpuTimer | null;
  dbgUpBytes: number;
  cacheShare: number;
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  hdr: boolean;
  tilesX: number;
  tilesY: number;
  view: { dpr: number; cssW: number; cssH: number; camera: { reset(i: boolean): void } };
  snap(): void;
  stats(): Record<string, unknown>;
  kind: string;
};
type Q = { mode: 'auto' | number; level: number; scale: number; thermal: boolean; changes: unknown[]; setMode(m: 'auto' | number, now: number): void };
type A = {
  renderer: R;
  quality: Q;
  engine: { experimentId: string; world: { tick: number }; tick(): void; constructor: new (id: string, seed: number) => A['engine'] };
  playing: boolean;
  speedIdx: number;
  acc: number;
  dbgIdle: boolean;
  dbgFrame: ((dt: number, w: number, rafTs?: number, startTs?: number, ticks?: number) => void) | null;
  bench: unknown;
  syncMenu(): void;
  syncControls(): void;
  frameTimes: number[];
  stepMs: number;
  touchLat: number[];
  drawMs: number;
};

/** v7 savings that can be switched off one at a time (each keeps v6's image; only cost changes). */
const PARTS: [string, string][] = [
  ['shader', 'shader early-outs'],
  ['order', 'draw order'],
  ['cull', 'back-face culling'],
  ['shellrows', 'shell rows only'],
  ['tiles', 'tiled cache'],
  ['uploads', 'upload skipping'],
  ['b1', 'B1 clears'],
  ['b2a', 'B2a half cache'],
  ['ebr', 'early busy resolution'],
];

const pct = (a: number[], q: number) => {
  if (!a.length) return 0;
  const s = a.slice().sort((x, y) => x - y);
  return s[Math.min(s.length - 1, Math.floor(s.length * q))];
};
const f1 = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : 'n/a');
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Frame pacing record (debug only): the last 60 s of frames in fixed rings (no per-frame allocation), percentiles,
 * missed display deadlines, CPU-side headroom, dip episodes with a likely cause, and a per-minute trend for sustained
 * (thermal) load. JS work = sim ticks + draw submission measured on the CPU; it does not include GPU execution or
 * Safari's compositing, so a long frame with short JS work points to the GPU or to the browser's scheduling.
 */
const RING = 3600;
class Pacing {
  dt = new Float32Array(RING);
  work = new Float32Array(RING);
  lat = new Float32Array(RING); // callback start minus the frame's rAF timestamp (main thread busy before MORPH ran)
  ticks = new Uint8Array(RING);
  at = new Float64Array(RING);
  i = 0;
  n = 0;
  period = 1000 / 60; // display frame period, re-estimated from the fastest steady intervals
  ep: null | { t0: number; t1: number; missed: number; worst: number; js: number; late: number; dbl: number; auto: number; other: number; ctx: string } = null;
  eps: { t0: number; dur: number; missed: number; worst: number; cause: string; ctx: string }[] = [];
  epCount = 0;
  epMs = 0;
  epMax = 0;
  missed = 0; // frames that missed a display deadline
  vsyncs = 0; // display refreshes skipped in total
  frames = 0;
  cause = { js: 0, late: 0, dbl: 0, auto: 0, other: 0 };
  minutes: { m: number; n: number; sum: number; missed: number; d: number[]; lvl: string }[] = [];
  minuteD = new Float32Array(4096);
  t0 = performance.now();
  ctx: () => string = () => '';
  autoNear: () => boolean = () => false;
  reset(): void {
    this.i = 0; this.n = 0; this.ep = null; this.eps = []; this.epCount = 0; this.epMs = 0; this.epMax = 0;
    this.missed = 0; this.vsyncs = 0; this.frames = 0; this.cause = { js: 0, late: 0, dbl: 0, auto: 0, other: 0 };
    this.minutes = []; this.t0 = performance.now();
  }
  frame(now: number, dt: number, work: number, lat: number, ticks: number): void {
    const k = this.i;
    this.dt[k] = dt; this.work[k] = work; this.lat[k] = lat; this.ticks[k] = Math.min(255, ticks); this.at[k] = now;
    this.i = (k + 1) % RING;
    if (this.n < RING) this.n++;
    this.frames++;
    // period: 10th percentile of recent intervals snapped to 60 or 120 Hz (ProMotion phones), every 2 s
    if (this.frames % 120 === 0 && this.n > 120) {
      const p10 = this.pct(this.dt, 0.1, 240);
      this.period = p10 < 11 ? 1000 / 120 : 1000 / 60;
    }
    const P = this.period;
    const late = dt > P * 1.5;
    if (late) {
      this.missed++;
      this.vsyncs += Math.max(1, Math.round(dt / P) - 1);
      // likeliest cause of this long frame, from what the CPU can see
      const c = work > P * 0.85 ? 'js' : lat > 4 ? 'late' : ticks >= 2 && work > P * 0.5 ? 'dbl' : this.autoNear() ? 'auto' : 'other';
      this.cause[c as keyof Pacing['cause']]++;
      if (!this.ep || now - this.ep.t1 > 500) {
        this.closeEp(now);
        this.ep = { t0: now - dt, t1: now, missed: 0, worst: 0, js: 0, late: 0, dbl: 0, auto: 0, other: 0, ctx: this.ctx() };
      }
      const e = this.ep;
      e.t1 = now; e.missed++; e.worst = Math.max(e.worst, dt); e[c as 'js']++;
    } else if (this.ep && now - this.ep.t1 > 500) this.closeEp(now);
    // per-minute trend
    const m = Math.floor((now - this.t0) / 60000);
    let b = this.minutes[this.minutes.length - 1];
    if (!b || b.m !== m) {
      if (b) b.d = [this.pctOf(this.minuteD, b.n, 0.95), this.pctOf(this.minuteD, b.n, 0.99)];
      b = { m, n: 0, sum: 0, missed: 0, d: [], lvl: '' };
      this.minutes.push(b);
      if (this.minutes.length > 30) this.minutes.shift();
    }
    if (b.n < this.minuteD.length) this.minuteD[b.n] = dt;
    b.n++; b.sum += dt; if (late) b.missed++;
    if (b.n % 120 === 1) b.lvl = this.ctx().split(' · ').slice(1, 3).join(' ');
  }
  private closeEp(now: number): void {
    const e = this.ep;
    if (!e) return;
    this.ep = null;
    const dur = e.t1 - e.t0;
    this.epCount++; this.epMs += dur; this.epMax = Math.max(this.epMax, dur);
    const top = (['js', 'late', 'dbl', 'auto', 'other'] as const).filter((k) => e[k] > 0).sort((a, b) => e[b] - e[a]);
    this.eps.push({ t0: e.t0, dur, missed: e.missed, worst: e.worst, cause: top.map((k) => `${CAUSE[k]} ${e[k]}`).join(', '), ctx: e.ctx });
    if (this.eps.length > 15) this.eps.shift();
    void now;
  }
  /** percentile q over the last `last` frames (or all recorded) of a ring */
  pct(a: Float32Array, q: number, last = this.n): number {
    const m = Math.min(last, this.n);
    if (!m) return 0;
    const tmp = Pacing.scratch.subarray(0, m);
    for (let j = 0; j < m; j++) tmp[j] = a[(this.i - 1 - j + RING) % RING];
    tmp.sort();
    return tmp[Math.min(m - 1, Math.floor(m * q))];
  }
  pctOf(a: Float32Array, n: number, q: number): number {
    const m = Math.min(n, a.length);
    if (!m) return 0;
    const tmp = Pacing.scratch.subarray(0, m);
    tmp.set(a.subarray(0, m));
    tmp.sort();
    return tmp[Math.min(m - 1, Math.floor(m * q))];
  }
  static scratch = new Float32Array(RING);
  lines(gpuMs: number): string[] {
    const P = this.period, n = this.n;
    if (n < 10) return ['pacing: collecting frames…'];
    const secs = ((performance.now() - this.t0) / 1000);
    const L: string[] = [];
    L.push(`pacing (last ${Math.min(n, RING)} frames, display ${Math.round(1000 / P)} Hz, deadline ${f1(P)} ms):`);
    L.push(`  frame interval p50 ${f1(this.pct(this.dt, 0.5))} · p95 ${f1(this.pct(this.dt, 0.95))} · p99 ${f1(this.pct(this.dt, 0.99))} · max ${f1(this.pct(this.dt, 1))} ms`);
    L.push(`  js work (CPU) p50 ${f1(this.pct(this.work, 0.5))} · p95 ${f1(this.pct(this.work, 0.95))} · p99 ${f1(this.pct(this.work, 0.99))} ms · late start p95 ${f1(this.pct(this.lat, 0.95))} ms`);
    const t = [0, 0, 0, 0];
    for (let j = 0; j < Math.min(n, RING); j++) t[Math.min(3, this.ticks[j])]++;
    const tot = Math.min(n, RING);
    L.push(`  sim ticks per frame: 0 ${Math.round((t[0] / tot) * 100)}% · 1 ${Math.round((t[1] / tot) * 100)}% · 2 ${Math.round((t[2] / tot) * 100)}% · 3+ ${Math.round((t[3] / tot) * 100)}%`);
    L.push(`  missed deadlines ${this.missed}/${this.frames} frames (${f1((this.missed / Math.max(1, this.frames)) * 100)}%) · refreshes skipped ${this.vsyncs} · since ${secs.toFixed(0)} s`);
    const hc = P - this.pct(this.work, 0.95);
    L.push(Number.isFinite(gpuMs) && gpuMs > 0
      ? `  headroom at p95: CPU ${f1(hc)} ms · GPU ${f1(P - gpuMs)} ms (GPU from timer queries, average)`
      : `  headroom at p95: CPU ${f1(hc)} ms (CPU-side only: GPU time is not visible here, so real headroom is this or less)`);
    const c = this.cause;
    L.push(`  dips (episodes of missed deadlines, 0.5 s apart): ${this.epCount} · ${f1(this.epCount / Math.max(1 / 60, secs / 60))}/min · avg ${f1(this.epCount ? this.epMs / this.epCount : 0)} ms · longest ${f1(this.epMax)} ms`);
    L.push(`  long-frame causes: js ${c.js} · late start ${c.late} · 2+ sim ticks ${c.dbl} · Auto change ${c.auto} · not visible to CPU ${c.other}`);
    return L;
  }
  dump(): string[] {
    const L: string[] = [];
    if (this.eps.length) {
      L.push('dip episodes (last 15): start · length · missed frames · worst frame · causes · where');
      for (const e of this.eps) L.push(`  ${((e.t0 - this.t0) / 1000).toFixed(1)}s · ${f1(e.dur)} ms · ${e.missed} · ${f1(e.worst)} ms · ${e.cause} · ${e.ctx}`);
    } else L.push('no dip episodes');
    if (this.minutes.length) {
      L.push('per minute (sustained load): minute · fps · p95 · p99 · missed · quality');
      const last = this.minutes[this.minutes.length - 1];
      if (last.n) last.d = [this.pctOf(this.minuteD, last.n, 0.95), this.pctOf(this.minuteD, last.n, 0.99)];
      for (const b of this.minutes) L.push(`  ${b.m} · ${f1(b.n ? (b.n * 1000) / b.sum : 0)} · ${f1(b.d[0] ?? 0)} · ${f1(b.d[1] ?? 0)} · ${b.missed} · ${b.lvl}`);
    }
    return L;
  }
}
const CAUSE = { js: 'js', late: 'late start', dbl: '2+ ticks', auto: 'Auto change', other: 'not visible to CPU' } as const;
const pace = new Pacing();

export function installDebug(app0: unknown): void {
  const app = app0 as A;
  const st = {
    timing: 'off' as 'off' | 'gpu' | 'split',
    busy: '',
    cap: '' as string,
    iso: [] as string[],
    isoMeta: '',
    win: [] as number[], // frame intervals, last ~2 s
    work: [] as number[], // JS work per frame (sim + draw submit)
    rec: null as null | { dt: number[]; work: number[] },
    stop: false,
    last: 0,
    idleFrames: 0,
    sec: { n: 0, sum: 0, max: 0, work: 0 },
    minFps: Infinity,
    minAt: '',
    hitches: 0, // frames over 25 ms since the overlay started (or was reset)
    frames: 0,
    dips: [] as string[],
    t0: performance.now(),
  };
  // one line of context for a dip: where the app was and what Auto was doing around it
  const ctx = () => {
    const q = app.quality, rr = app.renderer;
    const ex = EXPERIMENTS.find((e) => e.id === app.engine.experimentId)?.name ?? app.engine.experimentId;
    const now = performance.now();
    const near = (q.changes as { at: number; from: number; to: number; scale?: number }[]).filter((c) => Math.abs(now - c.at) < 2500);
    return `${ex} · ${rr.kind === 'engine' ? (rr.v7 ? 'v7' : 'v6') + (rr.fx8 ? ' v8fx' + rr.fx8 : '') : rr.kind} · ${q.mode === 'auto' ? 'Auto' : 'fixed'} ${ENGINE_LEVELS[q.level].name}${q.scale < 1 ? ` ${Math.round(q.scale * 100)}%` : ''}${q.thermal ? ' · hold ON' : ''}${near.length ? ` · Auto changed ${near.map((c) => `${ENGINE_LEVELS[c.from].name[0]}>${ENGINE_LEVELS[c.to].name[0]}${c.scale !== undefined && c.scale < 1 ? `${Math.round(c.scale * 100)}%` : ''}`).join(',')}` : ''}${st.busy ? ` · during ${st.busy}` : ''}`;
  };
  pace.ctx = ctx;
  pace.autoNear = () => {
    const now = performance.now();
    return (app.quality.changes as { at: number }[]).some((c) => now - c.at < 600 && now - c.at > -50);
  };
  app.dbgFrame = (_dt, w, rafTs, startTs, ticks) => {
    // raw interval (the app clamps its own at 250 ms; a very slow emulator needs the real figure)
    const now = performance.now();
    const dt = st.last ? now - st.last : 16.7;
    st.last = now;
    if (!app.dbgIdle && dt < 10000 && document.visibilityState === 'visible') pace.frame(now, dt, w, rafTs !== undefined && startTs !== undefined ? Math.max(0, startTs - rafTs) : 0, ticks ?? 0);
    if (app.dbgIdle) { st.idleFrames++; idleTick.textContent = String(st.idleFrames); }
    st.frames++;
    if (dt > 25) st.hitches++;
    const sc = st.sec;
    sc.n++; sc.sum += dt; sc.max = Math.max(sc.max, dt); sc.work += w;
    if (sc.sum >= 1000) {
      const fps = (sc.n * 1000) / sc.sum;
      if (!app.dbgIdle && dt < 1000) {
        const t = ((now - st.t0) / 1000).toFixed(0);
        if (fps < st.minFps) { st.minFps = fps; st.minAt = `${t}s · ${ctx()}`; }
        if (fps < 54) {
          st.dips.push(`${t}s  ${f1(fps)} fps · longest frame ${f1(sc.max)} ms · js ${f1(sc.work / sc.n)} ms/frame · ${ctx()}`);
          if (st.dips.length > 25) st.dips.shift();
        }
      }
      st.sec = { n: 0, sum: 0, max: 0, work: 0 };
    }
    st.win.push(dt);
    if (st.win.length > 120) st.win.shift();
    if (w > 0) { st.work.push(w); if (st.work.length > 120) st.work.shift(); }
    if (st.rec) { st.rec.dt.push(dt); if (w > 0) st.rec.work.push(w); }
  };

  const css = document.createElement('style');
  css.textContent = `
#dbg{position:fixed;left:calc(4px + env(safe-area-inset-left,0px));top:calc(56px + env(safe-area-inset-top,0px));z-index:60;
 width:min(360px,calc(100vw - 8px));max-height:calc(100vh - 140px);overflow:auto;background:rgba(5,8,16,.86);color:#d8e0ff;
 font:11px/1.35 ui-monospace,Menlo,monospace;border:1px solid rgba(160,180,255,.25);border-radius:8px;padding:6px;-webkit-user-select:text;user-select:text}
#dbg.min{width:auto;max-height:none;overflow:visible}
#dbg.min .b{display:none}
#dbg button{font:11px ui-monospace,Menlo,monospace;color:#e8ecff;background:#1b2238;border:1px solid #3a4670;border-radius:5px;padding:4px 6px;margin:2px 2px 2px 0}
#dbg button.on{background:#4b3a8f;border-color:#9a6bff}
#dbg button.off{background:#5a2330;border-color:#ff6b6b}
#dbg pre{margin:4px 0;white-space:pre-wrap}
#dbg .h{color:#6fe0ff}
#dbg textarea{width:100%;height:120px;font:10px ui-monospace,Menlo,monospace;background:#0b0f1c;color:#d8e0ff}`;
  document.head.appendChild(css);
  const el = document.createElement('div');
  el.id = 'dbg';
  el.innerHTML = `<div><button data-a="min">DEBUG</button><span class="b"><button data-a="copy">Copy readings</button><button data-a="cap">Cap test</button><button data-a="iso">Isolate test</button><button data-a="stop">Stop</button><button data-a="reset">Reset lows</button></span></div>
<div class="b"><div>Engine <button data-e="v6">v6</button><button data-e="v7">v7</button> · Quality <button data-q="auto">Auto</button><button data-q="0">L</button><button data-q="1">M</button><button data-q="2">H</button><button data-q="3">U</button></div>
<div>Timings <button data-t="off">off</button><button data-t="gpu">GPU</button><button data-t="split">split</button></div>
<div>v7 parts ${PARTS.map(([k, n]) => `<button data-p="${k}">${n}</button>`).join('')}</div>
<pre id="dbg-live"></pre><pre id="dbg-tests"></pre><textarea id="dbg-out" hidden readonly></textarea></div>`;
  document.body.appendChild(el);
  // a counter that changes every idle frame, so the page keeps producing frames during the cap test
  const idleTick = document.createElement('span');
  idleTick.style.cssText = 'position:fixed;right:0;bottom:0;font-size:1px;opacity:.01;pointer-events:none';
  document.body.appendChild(idleTick);
  // keep taps on the overlay from reaching the canvas
  for (const ev of ['pointerdown', 'touchstart', 'mousedown']) el.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });

  const r = () => app.renderer;
  const isEngine = () => r().kind === 'engine';
  const gpuName = (() => {
    try {
      const gl = r().gl;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    } catch {
      return 'unknown';
    }
  })();
  const timerAvail = (() => {
    try { return !!r().gl.getExtension('EXT_disjoint_timer_query_webgl2'); } catch { return false; }
  })();

  const setTiming = (t: 'off' | 'gpu' | 'split') => {
    const rr = r();
    st.timing = t;
    rr.profile = t === 'split';
    rr.phases = {};
    rr.gpuT = t === 'gpu' ? GpuTimer.create(rr.gl) : null;
    if (t === 'gpu' && !rr.gpuT) st.timing = 'off';
  };

  const live = (): string[] => {
    const rr = r();
    const q = app.quality;
    const win = st.win;
    const avg = win.length ? win.reduce((a, b) => a + b, 0) / win.length : 0;
    const L: string[] = [];
    L.push(`fps ${f1(avg ? 1000 / avg : 0)} · interval avg ${f1(avg)} p50 ${f1(pct(win, 0.5))} p90 ${f1(pct(win, 0.9))} max ${f1(Math.max(0, ...win))} ms`);
    const p10 = pct(win, 0.1), p50 = pct(win, 0.5);
    if (win.length > 60 && p50 > 30.5 && p50 < 36 && p10 > 28) L.push('!! frame intervals locked near 33 ms: looks like a 30 fps cap (Low Power Mode?). Run the cap test.');
    L.push(`lowest 1 s ${Number.isFinite(st.minFps) ? f1(st.minFps) : 'n/a'} fps · seconds under 54 fps ${st.dips.length} · frames over 25 ms ${st.hitches}/${st.frames} · since ${((performance.now() - st.t0) / 1000).toFixed(0)} s`);
    L.push(`js per frame ${f1(st.work.length ? st.work.reduce((a, b) => a + b, 0) / st.work.length : 0)} ms (sim ${f1(app.stepMs)}, draw submit ${f1(app.drawMs)})`);
    {
      const t = app.touchLat;
      L.push(t.length ? `touch response ${t.length} inputs · p50 ${f1(pct(t, 0.5))} · p95 ${f1(pct(t, 0.95))} · max ${f1(Math.max(...t))} ms (finger to the refresh showing it; target under 100) · ${t.filter((x) => x >= 100).length} at 100 ms or more` : 'touch response: drag a finger on the matter to measure (target under 100 ms)');
    }
    const g0 = r().gpuT;
    L.push(...pace.lines(st.timing === 'gpu' && g0 && g0.frames ? g0.total : NaN));
    if (!isEngine()) { L.push(`renderer ${rr.kind} (debug readings need the MORPH Engine)`); return L; }
    const s = rr.stats() as Record<string, number | string | boolean | number[]>;
    L.push(`path ${rr.v7 ? 'v7' : 'v6'}${rr.fx8 ? ' + v8 effects ' + rr.fx8 : ''} · ${q.mode === 'auto' ? 'Auto' : 'fixed'} ${ENGINE_LEVELS[q.level].name}${q.scale < 1 ? ` ${Math.round(q.scale * 100)}%` : ''}${q.thermal ? ' · sustained-load hold ON' : ''}`);
    L.push(`buffer ${(s.buffer as number[]).join('x')} · css ${rr.view.cssW}x${rr.view.cssH} @${rr.view.dpr} · hdr ${rr.hdr}`);
    const tiles = rr.tilesX * rr.tilesY;
    const w = rr.why7;
    L.push(`cache ${rr.v7 ? (w.full ? 'full redraw' : `${w.tiles}/${tiles} tiles${w.b2a ? ' (B2a: half held to next frame)' : ''}`) : 'full redraw (v6)'} · share ${f1(rr.cacheShare * 100)}%`);
    if (rr.v7) L.push(`early busy resolution ${rr.off7.has('ebr') ? 'switched off' : rr.ebrArmed ? `armed · ${w.ebr ? `ON now (scene at ${Math.round(rr.sceneFrac * 100)}%)` : 'off now (scene calm or touched)'}` : `not armed (busy misses ${rr.ebrMissCount}/3)`}`);
    L.push(`upload ${f1(rr.dbgUpBytes / 1024)} KB/frame · textures skipped ${s.uploadsSkipped} · cpu upload ${f1(s.uploadMs as number)} ms`);
    L.push(`draws ${s.draws} · tris ${s.triangles} · instances ${s.instances} · particles ${Number(s.shards) + Number(s.sparks)}`);
    L.push(`renderer cpu ${f1(s.cpuMs as number)} ms · dynamics cpu ${f1(s.physMs as number)} ms`);
    const off = PARTS.filter(([k]) => rr.off7.has(k)).map(([, n]) => n);
    if (rr.v7 && off.length) L.push(`v7 parts OFF: ${off.join(', ')}`);
    if (st.timing === 'gpu' && rr.gpuT) {
      const g = rr.gpuT;
      L.push(g.frames ? `GPU ms/frame (timer queries) total ${f1(g.total)}${g.disjoint ? ` · disjoint ${g.disjoint}` : ''}` : 'GPU timer queries: waiting for results');
      L.push('  ' + Object.entries(g.ms).filter(([k]) => k !== 'pre').map(([k, v]) => `${k} ${f1(v)}`).join(' · '));
    } else if (st.timing === 'split') {
      L.push('split ms/frame (CPU-side wall time incl. waiting for the GPU after each phase; the wait itself slows the frame, so use for shares, not absolute cost):');
      L.push('  ' + Object.entries(rr.phases).filter(([k]) => k !== 'pre').map(([k, v]) => `${k} ${f1(v)}`).join(' · '));
    } else L.push(`per-phase timings off (GPU timer queries ${timerAvail ? 'available' : 'not available here: GPU cost can only be estimated with split timings'})`);
    const ch = (q.changes as { at: number; from: number; to: number; p90: number; scale?: number; thermal?: boolean }[]).slice(-4);
    if (ch.length) L.push('auto changes: ' + ch.map((c) => `${(c.at / 1000).toFixed(0)}s ${ENGINE_LEVELS[c.from].name[0]}>${ENGINE_LEVELS[c.to].name[0]}${c.scale !== undefined && c.scale < 1 ? `${Math.round(c.scale * 100)}%` : ''} p90 ${c.p90}${c.thermal ? ' hold' : ''}`).join(', '));
    return L;
  };

  const header = (): string[] => {
    const ex = EXPERIMENTS.find((e) => e.id === app.engine.experimentId);
    return [
      `MORPH v${__APP_VERSION__} debug readings ${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC`,
      `device ${navigator.userAgent.replace(/^Mozilla\/5\.0 /, '').slice(0, 120)}`,
      `screen ${screen.width}x${screen.height} @${devicePixelRatio}x · gpu ${gpuName} · timer queries ${timerAvail ? 'yes' : 'no'}`,
      `scene ${ex?.name ?? app.engine.experimentId} · tick ${app.engine.world.tick} · ${app.playing ? 'playing' : 'paused'}`,
      timerAvail ? 'GPU cost: timer queries available (choose Timings GPU)' : 'GPU cost: no timer queries on this browser; all ms figures are CPU-side (JS) unless marked split',
    ];
  };

  const dump = () => [...header(), ...live(), '', `lowest 1 s: ${Number.isFinite(st.minFps) ? `${f1(st.minFps)} fps at ${st.minAt}` : 'n/a'}`, ...(st.dips.length ? ['seconds under 54 fps (last 25):', ...st.dips] : ['no second under 54 fps']), '', ...pace.dump(), ...(st.cap ? ['', st.cap] : []), ...(st.iso.length ? ['', st.isoMeta, ...st.iso] : [])].join('\n');

  const sync = () => {
    const rr = r();
    el.querySelectorAll<HTMLButtonElement>('[data-e]').forEach((b) => b.classList.toggle('on', isEngine() && (b.dataset.e === 'v7') === rr.v7));
    el.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.classList.toggle('on', String(app.quality.mode) === b.dataset.q));
    el.querySelectorAll<HTMLButtonElement>('[data-t]').forEach((b) => b.classList.toggle('on', st.timing === b.dataset.t));
    el.querySelectorAll<HTMLButtonElement>('[data-p]').forEach((b) => b.classList.toggle('off', rr.off7?.has(b.dataset.p!)));
  };

  // ---- tests
  const restartScene = () => {
    const E = app.engine.constructor;
    app.engine = new E(app.engine.experimentId, 1);
    for (let i = 0; i < 300; i++) app.engine.tick();
    r().snap();
    r().view.camera.reset(true);
    app.acc = 0;
    app.playing = true;
  };
  const measure = async (settle: number, ms: number) => {
    await sleep(settle);
    st.rec = { dt: [], work: [] };
    r().gpuT?.resetWindow();
    await sleep(ms);
    const g = r().gpuT;
    const gpu = g && g.winN ? g.winSum / g.winN : NaN;
    const rec = st.rec;
    st.rec = null;
    const dt = rec.dt.slice(1);
    const sum = dt.reduce((a, b) => a + b, 0);
    const missed = dt.filter((v) => v > pace.period * 1.5).length;
    return { fps: dt.length ? (dt.length * 1000) / sum : 0, p50: pct(dt, 0.5), p90: pct(dt, 0.9), p95: pct(dt, 0.95), p99: pct(dt, 0.99), missed, n: dt.length, work: rec.work.length ? rec.work.reduce((a, b) => a + b, 0) / rec.work.length : 0, w95: pct(rec.work, 0.95), gpu };
  };

  const capTest = async (o: { ms?: number } = {}) => {
    if (st.busy) return;
    st.busy = 'cap test';
    st.stop = false;
    try {
      app.dbgIdle = true;
      const m = await measure(500, o.ms ?? 3000);
      app.dbgIdle = false;
      const hz = m.fps;
      const verdict = !(hz > 0) ? 'no frames came in (the page may have been in the background), so run it again' : hz < 40 ? 'the browser itself is limited to about 30 frames a second (Low Power Mode or a 30 Hz limit), so no engine change can go higher' : hz < 70 ? 'the browser runs at the display rate (about 60), so any lower figure comes from MORPH' : 'the browser runs above 60 Hz';
      st.cap = `Cap test (MORPH paused, nothing drawn): ${f1(hz)} frames/s, interval p50 ${f1(m.p50)} ms → ${verdict}`;
    } finally {
      app.dbgIdle = false;
      st.busy = '';
    }
  };

  const isoTest = async (o: { settle?: number; ms?: number } = {}) => {
    const SET = o.settle ?? 1500, MS = o.ms ?? 4000;
    if (st.busy || !isEngine()) return;
    st.busy = 'isolate test';
    st.stop = false;
    const rr = r();
    const saved = { v7: rr.v7, off: [...rr.off7], mode: app.quality.mode, level: app.quality.level, engine: app.engine, playing: app.playing, speedIdx: app.speedIdx };
    const lvl = app.quality.mode === 'auto' ? 2 : (app.quality.mode as number);
    const runs: { label: string; v7: boolean; off: string[] }[] = [
      { label: 'v6 path', v7: false, off: [] },
      { label: 'v7 full', v7: true, off: [] },
      ...PARTS.map(([k, n]) => ({ label: `v7 without ${n}`, v7: true, off: [k] })),
      { label: 'v6 path again', v7: false, off: [] },
    ];
    st.iso = [];
    st.isoMeta = `Isolate test: ${EXPERIMENTS.find((e) => e.id === app.engine.experimentId)?.name ?? ''}, fixed ${ENGINE_LEVELS[lvl].name}, ${SET / 1000} s settle + ${MS / 1000} s measured each, timings ${st.timing}`;
    (app as { bench: unknown }).bench = { rec: null, work: null, stop: false }; // holds autosave
    try {
      app.quality.setMode(lvl, performance.now());
      app.syncMenu();
      for (const [i, run] of runs.entries()) {
        if (st.stop) { st.iso.push('(stopped)'); break; }
        st.busy = `isolate ${i + 1}/${runs.length}: ${run.label}`;
        rr.v7 = run.v7;
        rr.off7.clear();
        run.off.forEach((k) => rr.off7.add(k));
        restartScene();
        const m = await measure(SET, MS);
        st.iso.push(`${run.label.padEnd(30)} fps ${f1(m.fps).padStart(5)} · p50 ${f1(m.p50).padStart(5)} p95 ${f1(m.p95).padStart(5)} p99 ${f1(m.p99).padStart(5)} ms · missed ${m.missed}/${m.n} · js avg ${f1(m.work)} p95 ${f1(m.w95)} ms${Number.isFinite(m.gpu) ? ` · gpu ${f1(m.gpu)} ms` : ''}`);
      }
    } finally {
      rr.v7 = saved.v7;
      rr.off7.clear();
      saved.off.forEach((k) => rr.off7.add(k));
      app.engine = saved.engine as A['engine'];
      app.playing = saved.playing;
      app.speedIdx = saved.speedIdx;
      app.quality.setMode(saved.mode, performance.now());
      if (saved.mode === 'auto') app.quality.level = saved.level;
      rr.snap();
      rr.view.camera.reset(true);
      app.acc = 0;
      (app as { bench: unknown }).bench = null;
      app.syncMenu();
      app.syncControls();
      st.busy = '';
    }
  };

  const copy = async () => {
    const text = dump();
    const out = el.querySelector<HTMLTextAreaElement>('#dbg-out')!;
    out.value = text;
    out.hidden = false;
    try {
      await navigator.clipboard.writeText(text);
      out.dataset.msg = 'copied';
    } catch {
      out.select();
      out.dataset.msg = 'select and copy';
    }
  };

  el.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    const d = b.dataset;
    const rr = r();
    if (d.a === 'min') el.classList.toggle('min');
    else if (d.a === 'copy') void copy();
    else if (d.a === 'cap') void capTest();
    else if (d.a === 'iso') void isoTest();
    else if (d.a === 'stop') st.stop = true;
    else if (d.a === 'reset') { pace.reset(); st.minFps = Infinity; st.minAt = ''; st.dips = []; st.hitches = 0; st.frames = 0; st.t0 = performance.now(); }
    else if (st.busy) return;
    else if (d.e && isEngine()) rr.v7 = d.e === 'v7';
    else if (d.q) { app.quality.setMode(d.q === 'auto' ? 'auto' : Number(d.q), performance.now()); app.syncMenu(); }
    else if (d.t && isEngine()) setTiming(d.t as 'off' | 'gpu' | 'split');
    else if (d.p && isEngine()) { if (rr.off7.has(d.p)) rr.off7.delete(d.p); else rr.off7.add(d.p); }
    sync();
  });

  const liveEl = el.querySelector('#dbg-live')!;
  const testEl = el.querySelector('#dbg-tests')!;
  setInterval(() => {
    if (el.classList.contains('min')) return;
    liveEl.textContent = live().join('\n');
    const out = el.querySelector<HTMLTextAreaElement>('#dbg-out')!;
    testEl.textContent = [st.busy ? `running: ${st.busy}…` : '', st.cap, st.iso.length ? st.isoMeta : '', ...st.iso, out.hidden ? '' : `readings ${out.dataset.msg ?? ''} (below)`].filter(Boolean).join('\n');
    sync();
  }, 250);
  sync();

  // automation hook for the emulation runs (same fields as the overlay)
  (window as unknown as { __morphDbg: unknown }).__morphDbg = { capTest, isoTest, dump, setTiming, busy: () => st.busy };
}
