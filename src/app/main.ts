import './styles.css';
import { Engine, replayLog } from '../sim/engine';
import { EXPERIMENTS, WET_SCENES, getExperiment, CUSTOM, hasExperiment, setCustom } from '../sim/experiments';
import { REL11 } from '../sim/rel11';
import { FULL, type Pour } from '../sim/fluid';
import { MAX_PLANTS, nutrientTotal, plantStats, PS, SPECIES, waterTotal } from '../sim/plants';
import { PLANT_SCENES } from '../sim/scenes12';
import { WEATHER_SCENES } from '../sim/scenes13';
import { glassTint } from '../engine/open14';
import { STORMS } from '../engine/storm14';
import { LIFE_SCENES } from '../sim/scenes14';
import { LV, LV_NAMES, MAX_RULES, webNutrients, boundTotal, type Life } from '../sim/life';
import { BESIDE, cleanRule, ODDS, PRESETS, TURNS, WHENS, type Rule } from '../sim/custom';
import { cellStats, likes } from '../sim/cells';
import { airWarmth, DAY, drynessOf, EV, EV_NAMES, FREE_WIND, seasonOf, SEASONS, SKY, sunOf, type EnvKey } from '../sim/env';
import { M, MATERIAL_NAMES } from '../sim/materials';
import { step } from '../sim/step';
import { hashWorld } from '../sim/hash';
import { applyInput, type Input, type Tool } from '../sim/inputs';
import { cloneWorld, countMaterial, copyInto, type World } from '../sim/world';
import { makeSave, encodeSave, decodeSave } from '../sim/serialize';
import { ClassicRenderer, replicatorRGB } from './classicRenderer';
import { GLRenderer } from '../render/glRenderer';
import { LivingRenderer, V3_LEVELS } from '../render/v3/livingRenderer';
import { EngineRenderer, ENGINE_LEVELS, FX8 } from '../engine/renderer';
import { FX9, SKY_LOOKS, LANDSCAPES } from '../engine/sky9';
import { FX10_ROWS, FX10_ALL, FX10_DEF, FX10_RAYS, FX10, S10_DEF } from '../engine/fx10';
import { nearestRank } from './stats';
import { QualityController, LEVELS, type QualityMode, type Pace10 } from '../render/quality';
import type { WorldRenderer } from '../render/types';
import { putSave, putAutosave, setAside, getSave, listSaves, deleteSave, copyOlderSaves, requestPersistence, type SaveMeta } from './storage';
import { AUTOS, bootStart, GOOD_MS, whole } from './recovery';
import { fileName, giveFile, pickFile, readWorldFile } from './files';
import { Editor } from './editor';
import { Governor } from './governor';
import { run as runChecks, type Line } from './diagnostics';
import { buildRecipe, checkRecipe, type Recipe } from '../sim/recipe';
import { ICON } from './icons';

const TICK_MS = 1000 / 60;
// Up to 250 ms of sim per frame (the frame dt cap): on a slow GPU the simulation keeps real-time speed
// down to about 4 FPS instead of slowing with the renderer. Ticks are deterministic however they are grouped.
const MAX_STEPS_PER_FRAME = 16;
// v8.2.12: benchmark Auto runs measure once Auto has held one level this long (or after the cap)
const AUTO_HOLD_MS = 3000;
const AUTO_CAP_MS = 20000;
/**
 * v8.2.15-rc.1: settings migration. Every MORPH address shares this site's storage. At the production address
 * (/morph/) the v8 settings have names of their own, so effect strengths, the surface mesh choice and run logs set on
 * the /morph/v8/ preview never carry into production, and production starts on v8's defaults (all eight effects,
 * Light mesh). The v7-era settings (quality, graphics, dynamics) carry over from v7 exactly as they always have, and a
 * rollback to v7 reads only those. Every other address keeps the names used so far.
 */
const PREF_NS = typeof location !== 'undefined' && /^\/morph\/(index\.html)?$/.test(location.pathname) ? 'morph.main.'
  // v9.1: the /morph/v9/ preview keeps its effect settings and run logs apart from /morph/v8/ (v8 finding 66)
  : typeof location !== 'undefined' && /^\/morph\/v9\//.test(location.pathname) ? 'morph.v9p.'
  : typeof location !== 'undefined' && /^\/morph\/v10\//.test(location.pathname) ? 'morph.v10p.' // v10: likewise
  : typeof location !== 'undefined' && /^\/morph\/v11\//.test(location.pathname) ? 'morph.v11p.'
  : typeof location !== 'undefined' && /^\/morph\/v12\//.test(location.pathname) ? 'morph.v12p.' // v12: likewise
  : typeof location !== 'undefined' && /^\/morph\/v13\//.test(location.pathname) ? 'morph.v13p.'
  : typeof location !== 'undefined' && /^\/morph\/v14\//.test(location.pathname) ? 'morph.v14p.'
  : typeof location !== 'undefined' && /^\/morph\/v15\//.test(location.pathname) ? 'morph.v15p.' : 'morph.'; // v13 to v15: likewise
// v8.2.15: where the sustained run keeps its progress (one run, overwritten by the next)
const SUSTAIN_KEY = PREF_NS + 'v8.sustain';
// v8.2.15-rc.1: the last touch test
const TOUCH_KEY = PREF_NS + 'v8.touch';
const TOUCH_TAPS = 20;
type TapRec = { down: number; visArmed: boolean; vis: number; matQueued: boolean; matArmed: boolean; mat: number };
type SustainRun = { v: string; started: string; done: boolean; stopped: boolean; rounds: number; perSceneMs: number; fx: number; fx9?: number; mesh: string; ua: string; wake: string; lost: number; saved: string; cells: { round: number; id: string; name: string; fps: number; p95: number; work: number; level: string; steps: number; hold: boolean; hidden: boolean }[] };
function sustainedText(run: SustainRun, minutes?: number): string {
  const f1 = (v: number) => (v > 0 ? v.toFixed(1) : 'n/a');
  const names = [...new Set(run.cells.map((c) => c.name))];
  const maxRound = run.cells.reduce((m, c) => Math.max(m, c.round), 0);
  const state = run.done ? 'completed' : run.stopped ? `stopped early by the Stop button after ${run.cells.length} scene-minutes` : `did not finish: the page stopped after ${run.cells.length} of ${run.rounds * Math.max(names.length, 6)} scene-minutes (last saved ${run.saved.slice(11, 16)} UTC)`;
  const lines = [
    `MORPH v${run.v} sustained run ${run.started.slice(0, 16).replace('T', ' ')} UTC: ${state}`,
    `Device: ${run.ua.replace(/^Mozilla\/5\.0 /, '').slice(0, 110)}`,
    `v8 effects ${run.fx}${run.fx9 !== undefined ? `, v9 environment ${run.fx9}` : ''}, surface mesh ${run.mesh}; Auto quality as in normal use, running the whole time; sim 1x; each scene ${Math.round(run.perSceneMs / 1000)} s per round, ${run.rounds} rounds${minutes !== undefined ? ` (${minutes.toFixed(1)} min in all)` : ''}`,
    `Screen kept awake: ${run.wake}; graphics context lost: ${run.lost} time(s)${run.cells.some((c) => c.hidden) ? '; the page was hidden during at least one scene (marked *)' : ''}`,
    'Per cell: fps (p95 frame ms, CPU ms per frame) and the quality Auto held at the end of that minute; + marks a sustained-load hold:',
    `Scene               ${Array.from({ length: maxRound }, (_, i) => `round ${i + 1}`.padEnd(28)).join('| ')}`,
  ];
  for (const n of names) {
    lines.push(`${n.padEnd(19)} ${Array.from({ length: maxRound }, (_, i) => {
      const c = run.cells.find((x) => x.name === n && x.round === i + 1);
      return (c ? `${f1(c.fps)} (${Math.round(c.p95)}, ${f1(c.work)}) ${c.level}${c.hold ? '+' : ''}${c.hidden ? '*' : ''}` : '-').padEnd(28);
    }).join('| ')}`);
  }
  const avg = (k: number) => { const cs = run.cells.filter((c) => c.round === k && !c.hidden); return cs.length ? cs.reduce((a, c) => a + c.fps, 0) / cs.length : 0; };
  lines.push(`Average fps by round: ${Array.from({ length: maxRound }, (_, i) => `${i + 1}: ${f1(avg(i + 1))}`).join(', ')}`);
  if (maxRound >= 2) {
    const a = avg(1), b = avg(maxRound);
    if (a > 0 && b > 0) lines.push(`Last round against the first: ${b >= a ? '+' : ''}${(((b - a) / a) * 100).toFixed(1)}% fps; Auto steps in all: ${run.cells.reduce((t, c) => t + c.steps, 0)}`);
  }
  return lines.join('\n');
}
// a second finger landing within this window turns a touch into a pinch. v8.2.15-rc.2: 70 -> 30 ms (owner, Dec 24: the
// under-100 ms touch target is judged on matter appearing; rc.1 on the phone: matter p95 129 ms, about 59 ms plus this wait)
const PINCH_GRACE_MS = 30;
const SPEEDS = [0.25, 0.5, 1, 2, 4];
const DRAW_MATS = [M.FEED, M.CRYSTAL, M.MESH, M.REPLICATOR, M.WALL, M.HEATER];
const MAT_SWATCH: Record<number, string> = {
  [M.FEED]: 'radial-gradient(circle at 35% 30%, #d9b27a, #8a6438)',
  [M.CRYSTAL]: 'linear-gradient(135deg, #e8fbff 0%, #6fdcff 45%, #2a6f9c 100%)',
  [M.MESH]: 'linear-gradient(160deg, #f2eeff 0%, #a497d8 40%, #4b3f82 100%)',
  [M.REPLICATOR]: `radial-gradient(circle at 40% 40%, #fff 0 12%, rgb(${replicatorRGB(2).map((v) => v | 0).join(',')}) 30%, #12331f 100%)`,
  [M.WALL]: 'linear-gradient(160deg, #5c6478, #2a3040)',
  [M.HEATER]: 'radial-gradient(circle at 50% 50%, #fff3c0 0 10%, #ff9a30 35%, #ff2d55 100%)',
};
/** v11 brushes: offered only in a scene that has the liquid layer. */
const POURS: { id: Pour | 'snow'; name: string; sw: string }[] = ([
  { id: 'water', name: 'Water', rel: 1, sw: 'radial-gradient(circle at 35% 30%, #d8f1ff 0 12%, #4aa3e8 40%, #174a86 100%)' },
  { id: 'oil', name: 'Oil', rel: 3, sw: 'radial-gradient(circle at 35% 30%, #ffe9b0 0 12%, #dc9a2c 45%, #7a430c 100%)' },
  { id: 'ice', name: 'Ice', rel: 6, sw: 'linear-gradient(135deg, #ffffff 0%, #cfe9f7 45%, #86b4d2 100%)' },
  { id: 'steam', name: 'Steam', rel: 6, sw: 'radial-gradient(circle at 50% 55%, #eef2f7 0 20%, #98a4b5 70%, #5a6473 100%)' },
  { id: 'snow', name: 'Snow', rel: 6, sw: 'radial-gradient(circle at 40% 35%, #ffffff 0 30%, #dfe8f4 60%, #a9bad0 100%)' }, // v13: only where there is weather
] as { id: Pour | 'snow'; name: string; rel: number; sw: string }[]).filter((p) => p.rel <= REL11);
/** v12 brushes: the seeds, offered only in a scene with plants. One small picture each. */
const leafy = (d: string, more = ''): string => `<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="#5f9a3c" stroke-width="1.5" stroke-linecap="round"/>${more}</svg>`;
const SEED_ICON = [
  leafy('M8 15C8 10 6 6 3 3M8 15C8 9 8.5 5 9 1.500M8 15C8.500 11 10 7 13.500 5', ''),
  leafy('M8 15C8 9 8 5 12 2M8 12L4 10M8 12L12 11M8 9L4.500 7M8 9L12 8M8.500 6L6 4', ''),
  leafy('M8 15V7M8 12L5 10', '<g fill="#f0507c"><circle cx="8" cy="2.700" r="2"/><circle cx="5.700" cy="4.600" r="2"/><circle cx="10.300" cy="4.600" r="2"/><circle cx="6.700" cy="7" r="2"/><circle cx="9.300" cy="7" r="2"/></g><circle cx="8" cy="5" r="1.300" fill="#ffd75e"/>'),
  '<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15V7" stroke="#8a5f3c" stroke-width="2" stroke-linecap="round"/><g fill="#5f9a3c"><circle cx="8" cy="4" r="3.300"/><circle cx="4.600" cy="6.500" r="2.600"/><circle cx="11.400" cy="6.500" r="2.600"/></g></svg>',
  leafy('M3 15C3 9 12 12 12 7C12 3 7 3 7 6', '<g fill="#8f6bea"><circle cx="12.500" cy="6" r="2"/></g><g fill="#5f9a3c"><circle cx="4" cy="10.500" r="1.700"/><circle cx="9.500" cy="11.500" r="1.700"/></g>'),
  '<svg class="sw seed" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 11H15" stroke="#4aa3e8" stroke-width="1.500"/><ellipse cx="8" cy="10.500" rx="6" ry="2" fill="#5f9a3c"/><path d="M8 9L4.500 5.500L7 6.500L8 3L9 6.500L11.500 5.500Z" fill="#f6e6f0"/></svg>',
];
/** Seeds dropped by one stroke lie at least this many cells apart. */
const SEED_GAP = 7;
type RendererPref = 'engine' | 'living' | 'enhanced' | 'classic';
const RESTORE_WAIT_MS = 2500;
const MAX_REBUILDS = 2;
// v7 keeps its own renderer preference: every MORPH version shares this origin's storage.
const PREF_RENDERER = 'morph.v7.renderer';
const PREF_QUALITY = 'morph.quality';
const PREF_DYNAMICS = 'morph.v7.dynamics';
const PREF_MENU15 = PREF_NS + 'v15.menu'; // the page of the menu that was open last
const PREF_BOOT15 = PREF_NS + 'v15.boot'; // starts in a row that did not come far
const MENU_PAGES: [string, string][] = [['world', 'World'], ['look', 'Look'], ['speed', 'Speed'], ['files', 'Files'], ['checks', 'Checks']];
const PREF_PACE15 = PREF_NS + 'v15.governor'; // '0' keeps time at full speed whatever it costs
const PREF_LOAD14 = PREF_NS + 'v14.load'; // '1' shows the load in built walls
const PREF_STORM14 = PREF_NS + 'v14.storm'; // lightning: 0 off (as it starts), 1 now and then, 2 often
const PREF_OPEN14 = PREF_NS + 'v14.open'; // '0' keeps the weather inside the glass
const PREF_SKY13 = PREF_NS + 'v13.sky'; // '0' hides the painted sky in worlds with weather
// v8 rendering effects: each can be switched off (all off = the v7 image) and has a strength slider
const PREF_FX8 = PREF_NS + 'v8.fx';
// v8.2.4 Surface mesh: Fine = the level's relief mesh (2 vertices per cell at High), Light = 1 vertex per cell.
// v8.2.5: Light is the default (device: 3-27 ms per frame saved, owner saw no crystal difference); it applies only
// while a v8 effect is on, so all eight off stays the v7 image
// (a quarter of the surface triangles; edges move by about a pixel). Fine is the default.
const PREF_MESH8 = PREF_NS + 'v8.mesh';
const FX8_ROWS = [
  { bit: FX8.env, idx: 0, name: 'Studio lighting', max: 150, def: 100 },
  { bit: FX8.tone, idx: 1, name: 'Tone and colour', max: 100, def: 100 },
  { bit: FX8.bloom, idx: 2, name: 'Soft bloom', max: 200, def: 100 },
  { bit: FX8.plate, idx: 3, name: 'Mirror plate', max: 100, def: 70 },
  { bit: FX8.fire, idx: 4, name: 'Crystal flashes', max: 200, def: 100 },
  { bit: FX8.gem, idx: 5, name: 'Crystal optics', max: 150, def: 100 },
  { bit: FX8.mat, idx: 6, name: 'Material models', max: 150, def: 100 },
  { bit: FX8.bounce, idx: 7, name: 'Bounce light', max: 200, def: 100 },
];
const FX8_ALL = FX8_ROWS.reduce((a, r) => a | r.bit, 0);
// v9.1 sky and atmosphere: one switch and strength, a part that lets the sky light the scene, and the sky's look.
// Off draws v8's image exactly.
const PREF_FX9 = PREF_NS + 'v9.fx';
const FX9_MASK = FX9.sky | FX9.skyEnv | FX9.terrain | FX9.ground | FX9.veg | FX9.clouds | FX9.shadows | FX9.detail; // v9.4 vegetation, v9.5 clouds, v9.8 shadows and distance detail: on by default
// default look: Deep atmosphere (owner, Dec 24 15:14 "Publish with Deep"); v9.2: terrain with ridgelines and valley floor
const FX9_WX = FX9.rain | FX9.snow;
// v9.3: weather is off until chosen (it changes the whole frame); landscape Highlands is 9.2's land
const FX9_DEF = { fx: FX9_MASK, s: 1, t: 1, look: 1, land: 0, wi: 0.6, ww: 0.3, vw: 0, g: 1, c: 0.35, sh: 1 };
type Fx9Pref = { fx: number; s: number; t: number; look: number; land: number; wi: number; ww: number; vw: number; g: number; c: number; sh: number };
function readFx9(): Fx9Pref {
  try {
    const j = JSON.parse(readPref(PREF_FX9) ?? 'null');
    if (j && typeof j.fx === 'number') {
      // settings saved by 9.1 (no terrain strength yet) get the terrain parts added on, at full strength
      const added = (j.t === undefined ? FX9.terrain | FX9.ground : 0) | (j.g === undefined ? FX9.veg : 0) | (j.c === undefined ? FX9.clouds : 0) | (j.sh === undefined ? FX9.shadows | FX9.detail : 0); // v9.4 vegetation, v9.5 clouds, v9.8 shadows and detail added to older settings
      const cl = (v: unknown, d: number) => (typeof v === 'number' && isFinite(v) ? Math.min(1, Math.max(0, v)) : d);
      return { fx: (j.fx | added) & (FX9_MASK | FX9_WX), s: Math.min(1.5, Math.max(0, Number(j.s) || 0)), t: j.t === undefined ? 1 : Math.min(1, Math.max(0, Number(j.t) || 0)), look: SKY_LOOKS[j.look] ? j.look : 0, land: LANDSCAPES[j.land] ? j.land : 0, wi: cl(j.wi, FX9_DEF.wi), ww: cl(j.ww, FX9_DEF.ww), vw: j.vw === 1 ? 1 : 0, g: cl(j.g, 1), c: cl(j.c, FX9_DEF.c), sh: 1 };
    }
  } catch { /* defaults */ }
  return { ...FX9_DEF };
}
// v10 graphics: one switch per part, a strength where it means something, and the parts the saved settings knew (parts added
// since then start at their defaults). All off draws the v9 image exactly.
const PREF_FX10 = PREF_NS + 'v10.fx2'; // v10.10: a new name, because the costly parts are off until chosen (strengths carry over)
const PREF_PACE10 = PREF_NS + 'v10.pace'; // '60' or '30'
const PREF_AUTO10 = PREF_NS + 'v10.auto'; // the step each scene settled at, so the next visit starts there
function readFx10(): { fx: number; s: number[] } {
  const d = { fx: FX10_DEF, s: S10_DEF.slice() };
  try {
    const o = JSON.parse(readPref(PREF_NS + 'v10.fx') ?? 'null'); // v10.9 previews: strengths, and "everything off"
    if (o && Array.isArray(o.s)) d.s = d.s.map((v, i) => (Number.isFinite(Number(o.s[i])) ? Math.min(2, Math.max(0, Number(o.s[i]))) : v));
    if (o && o.fx === 0) d.fx = 0;
  } catch { /* defaults */ }
  try {
    const j = JSON.parse(readPref(PREF_FX10) ?? 'null');
    if (j && typeof j.fx === 'number' && Array.isArray(j.s)) {
      const known = Number(j.k) || 0;
      for (const r of FX10_ROWS) if (r.idx !== undefined && known & r.bit) d.s[r.idx] = Math.min((r.max ?? 100) / 100, Math.max(0, Number(j.s[r.idx]) || 0));
      return { fx: j.fx === 0 && known ? 0 : (j.fx | (FX10_DEF & ~known)) & FX10_ALL, s: d.s }; // everything off stays off when a later release adds a part
    }
  } catch { /* defaults */ }
  return d;
}
function readFx8(): { fx: number; s: number[] } {
  const d = { fx: FX8_ALL, s: FX8_ROWS.map((r) => r.def / 100) };
  try {
    const j = JSON.parse(readPref(PREF_FX8) ?? 'null');
    if (j && typeof j.fx === 'number' && Array.isArray(j.s) && j.s.length >= 4) {
      // settings saved by an earlier preview get the effects added since then switched on at their default strength
      const s = FX8_ROWS.map((r, i) => (i < j.s.length ? Math.min(r.max / 100, Math.max(0, Number(j.s[i]) || 0)) : r.def / 100));
      const added = FX8_ROWS.reduce((a, r, i) => (i >= j.s.length ? a | r.bit : a), 0);
      return { fx: (j.fx | added) & FX8_ALL, s };
    }
  } catch { /* defaults */ }
  return d;
}
function readPref(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writePref(key: string, v: string): void {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* private mode */
  }
}
const TOOLS: { id: Tool; label: string }[] = [
  { id: 'draw', label: 'Draw' },
  { id: 'erase', label: 'Erase' },
  { id: 'cut', label: 'Cut' },
  { id: 'heat', label: 'Heat' },
  { id: 'cool', label: 'Cool' },
  { id: 'push', label: 'Push' },
];

interface ReplayState {
  world: World;
  log: Input[];
  li: number;
  target: number;
  expectHash: string;
}

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector(sel) as T;
const h = (html: string) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as HTMLElement;
};

export class App {
  engine: Engine;
  renderer: WorldRenderer;
  quality = new QualityController();
  rendererPref: RendererPref = 'engine';
  private rebuilds = 0;
  private restoreTimer = 0;
  rendererNote = '';
  immersive = false;
  tool: Tool = 'draw';
  mat: number = M.FEED;
  /** v11: what the Draw tool pours in a water scene, or null when it draws matter. */
  pour: Pour | 'snow' | null = null;
  /** v12: the kind of seed the Draw tool sows in a scene with plants, or null. */
  seed: number | null = null;
  private sown: { x: number; y: number } | null = null;
  brush = 2;
  playing = true;
  speedIdx = 2;
  strokeCount = 0;
  replay: ReplayState | null = null;
  dirty = false;
  // metrics
  fps = 0;
  stepMs = 0;
  drawMs = 0;
  /**
   * Touch response (v7 qualification, debug readings): for each finger-down or finger-move that changes what is drawn,
   * the time from the input event to the start of the display refresh after the frame that first drew it. That refresh
   * is when the frame is shown on a 60 Hz display; a browser compositor may add up to one more refresh (not visible here).
   */
  touchLat: number[] = [];
  private inputTs = 0; // earliest input not yet drawn (event timestamp, ms)
  private drawnInputTs = 0; // input drawn by the last frame, waiting for the next refresh
  private noteInput(e: PointerEvent): void {
    if (!this.inputTs) this.inputTs = e.timeStamp || performance.now();
  }
  frameTimes: number[] = [];
  /** Debug build: skip sim and drawing (to measure the browser's own frame rate), and a per-frame observer. */
  dbgIdle = false;
  dbgFrame: ((dt: number, workMs: number, rafTs?: number, startTs?: number, ticks?: number) => void) | null = null;
  /** v6 in-app benchmark state: while set, frame intervals are recorded and autosave is held. */
  private bench: { rec: number[] | null; work: number[] | null; stop: boolean } | null = null;
  private acc = 0;
  private last = 0;
  private pointers = new Map<number, { x: number; y: number }>();
  private touches = new Map<number, { x: number; y: number }>();
  private gesture: { cx: number; cy: number; d: number } | null = null;
  private gestureLock = false;
  /** A single finger that has landed but not yet committed to a stroke (it may be the first of a pinch). */
  private pendingStroke: { id: number; c: { x: number; y: number }; timer: number } | null = null;
  /**
   * v8.2.15-rc.1 Touch test: for each tap, the time from the finger landing (the touch event) to the start of the display
   * refresh after the frame that first drew (a) the visual response under the finger (the dent) and (b) the matter the
   * simulation placed. The display may add up to one more refresh that the page cannot see.
   */
  private tt: { taps: TapRec[]; cur: TapRec | null; prevTool: Tool; t0: number; frames: number } | null = null;
  private root: HTMLElement;
  private toastTimer = 0;

  readonly editor = new Editor(this);
  /** v15: what gives way when the simulation takes too long, and rest when nothing moves. */
  readonly governor = new Governor();
  private stirred = 0; // when a finger, key or wheel last did anything
  private lostCount = 0;
  private readonly faults: string[] = [];
  /** v15: frames drawn since the start. */
  ran = 0;
  constructor(root: HTMLElement, safe = false) {
    root.innerHTML = '';
    this.root = root;
    this.engine = new Engine(EXPERIMENTS[0].id, 1);
    const params = new URLSearchParams(location.search);
    const rp = params.get('renderer');
    this.rendererPref = parseRendererPref(rp) ?? parseRendererPref(readPref(PREF_RENDERER)) ?? 'engine';
    if (safe) this.rendererPref = 'classic'; // v15: the plainest picture; the setting itself is left alone
    const qp = params.get('quality') ?? readPref(PREF_QUALITY) ?? 'auto';
    this.quality.setMode(qp === 'auto' || !/^[0-3]$/.test(qp) ? 'auto' : (Number(qp) as QualityMode));
    this.quality.pace = readPref(PREF_PACE10) === '30' ? '30' : '60';
    try {
      const a = JSON.parse(readPref(PREF_AUTO10) ?? 'null');
      if (a && a.v === __APP_VERSION__) for (const [k, st] of Object.entries(a.m ?? {})) if (Number.isInteger(st)) this.quality.mem10.set(k, { step: st as number });
    } catch { /* start afresh */ }
    this.renderer = this.makeRenderer(this.rendererPref);
    this.buildUI(root);
    this.onResize();
    window.addEventListener('resize', () => this.onResize());
    window.visualViewport?.addEventListener('resize', () => this.onResize());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') void this.autosave();
    });
    window.addEventListener('pagehide', () => void this.autosave());
    setInterval(() => void this.autosave(), 15000);
    this.governor.on = readPref(PREF_PACE15) !== '0';
    for (const k of ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'keydown', 'click', 'resize', 'visibilitychange']) window.addEventListener(k, () => { this.stirred = performance.now(); }, { capture: true, passive: true });
    const fault = (m: unknown): void => { const t = String(m ?? 'unknown').slice(0, 200); if (this.faults.length < 40 && this.faults[this.faults.length - 1] !== t) this.faults.push(t); };
    window.addEventListener('error', (e) => fault(e.message || (e.error as Error)?.message));
    window.addEventListener('unhandledrejection', (e) => fault((e.reason as Error)?.message ?? e.reason));
  }

  // ---------- renderer ----------
  private makeRenderer(pref: RendererPref): WorldRenderer {
    const canvas = h('<canvas id="world" aria-label="Simulation canvas"></canvas>') as HTMLCanvasElement;
    const old = document.getElementById('world');
    if (old) old.replaceWith(canvas);
    else this.root.prepend(canvas);
    const { w, h: gh } = this.engine.world;
    let r: WorldRenderer;
    this.rendererNote = '';
    if (pref === 'engine') {
      try {
        const g = new EngineRenderer(canvas, w, gh, this.quality, 'materials');
        g.dynamics = readPref(PREF_DYNAMICS) !== '0';
        g.sky13 = readPref(PREF_SKY13) !== '0';
        g.load14 = readPref(PREF_LOAD14) === '1';
        g.open14 = readPref(PREF_OPEN14) !== '0';
        g.storm14 = Math.max(0, Math.min(2, Number(readPref(PREF_STORM14)) || 0));
        const f8 = readFx8();
        g.fx8 = f8.fx;
        g.s8.set(f8.s);
        const f9 = readFx9();
        g.fx9 = f9.fx; g.s9[0] = f9.s; g.s9[1] = f9.t; g.skyLook = f9.look; g.landscape = f9.land; g.s9[2] = f9.wi; g.s9[3] = f9.ww; g.view.vista = f9.vw; g.s9[4] = f9.g; g.s9[5] = f9.c; // v9.3: wider view, off by default (owner's choice to change)
        const f10 = readFx10(); g.fx10 = f10.fx; g.s10.set(f10.s);
        g.forceDensity = readPref(PREF_MESH8) === 'fine' ? undefined : 1; // v8.2.5: Light is the default (owner Dec 20 23:55)
        g.prime(); // v10.9: one set of shaders, with the effects chosen above; a compile error lands in the catch below
        g.onLost = () => this.onGpuLost(g, 'engine');
        g.onRestored = () => {
          window.clearTimeout(this.restoreTimer);
          this.rendererNote = '';
          this.syncMenu();
        };
        r = g;
      } catch (err) {
        console.warn('MORPH Engine unavailable, using Classic', err);
        this.rendererNote = 'The MORPH Engine needs WebGL 2; using Classic.';
        const c2 = h('<canvas id="world" aria-label="Simulation canvas"></canvas>') as HTMLCanvasElement;
        canvas.replaceWith(c2);
        r = new ClassicRenderer(c2, w, gh);
      }
    } else if (pref === 'living') {
      try {
        const g = new LivingRenderer(canvas, w, gh, this.quality);
        g.onLost = () => this.onGpuLost(g, 'living');
        g.onRestored = () => {
          window.clearTimeout(this.restoreTimer);
          this.rendererNote = '';
          this.syncMenu();
        };
        r = g;
      } catch (err) {
        console.warn('v3 renderer unavailable, using Classic', err);
        this.rendererNote = 'Living graphics need WebGL 2; using Classic.';
        const c2 = h('<canvas id="world" aria-label="Simulation canvas"></canvas>') as HTMLCanvasElement;
        canvas.replaceWith(c2);
        r = new ClassicRenderer(c2, w, gh);
      }
    } else if (pref === 'enhanced') {
      try {
        const g = new GLRenderer(canvas, w, gh, this.quality);
        g.onLost = () => {
          this.rendererNote = 'Graphics context lost; switched to Classic.';
          this.switchRenderer('classic', false);
          this.toast(this.rendererNote, 'err', 4000);
        };
        r = g;
      } catch (err) {
        console.warn('WebGL 2 renderer unavailable, using Classic', err);
        this.rendererNote = 'Enhanced graphics need WebGL 2; using Classic.';
        const c2 = h('<canvas id="world" aria-label="Simulation canvas"></canvas>') as HTMLCanvasElement;
        canvas.replaceWith(c2);
        r = new ClassicRenderer(c2, w, gh);
      }
    } else {
      r = new ClassicRenderer(canvas, w, gh);
    }
    if (this.renderer) {
      // carry the view over
      r.view.camera.copyFrom(this.renderer.view.camera);
      r.heatView = this.renderer.heatView;
      this.renderer.dispose();
    }
    this.bindCanvas(r.canvas);
    return r;
  }

  /**
   * The GPU context went away (background tab, memory pressure, driver reset). Give the browser a moment
   * to restore it; if it does not, build a fresh renderer on a new canvas; after repeated failure fall back
   * to Classic so the simulation is never left without a picture. The simulation itself is unaffected.
   */
  private onGpuLost(g: WorldRenderer & { lost: boolean }, pref: RendererPref): void {
    this.lostCount++;
    window.clearTimeout(this.restoreTimer);
    this.restoreTimer = window.setTimeout(() => {
      if (this.renderer !== g || !g.lost) return;
      if (this.rebuilds < MAX_REBUILDS) {
        this.rebuilds++;
        this.rendererNote = '';
        this.switchRenderer(pref, false);
      } else {
        this.rendererNote = 'Graphics context lost; switched to Classic.';
        this.switchRenderer('classic', false);
        this.toast(this.rendererNote, 'err', 4000);
      }
    }, RESTORE_WAIT_MS);
  }

  switchRenderer(pref: RendererPref, persist = true): void {
    this.rendererPref = pref;
    if (persist) writePref(PREF_RENDERER, pref);
    this.renderer = this.makeRenderer(pref);
    this.onResize();
    this.syncMenu();
  }

  setQuality(mode: QualityMode): void {
    this.quality.setMode(mode, performance.now());
    writePref(PREF_QUALITY, String(mode));
    this.syncMenu();
  }

  setImmersive(on: boolean): void {
    this.immersive = on;
    document.body.classList.toggle('immersive', on);
    this.onResize();
  }

  // ---------- UI ----------
  private buildUI(root: HTMLElement): void {
    root.append(
      h(`<div class="hud-top">
        <button class="pill" id="exp-btn" aria-haspopup="dialog"><span id="exp-name"></span><span class="caret">▼</span></button>
        <div class="stats" id="stats" aria-live="off"><div id="st-a">tick 0</div><div id="st-b">-- fps</div></div>
        <button class="icon-btn" id="zoom-reset" aria-label="Reset zoom" hidden>${ICON.zoomOut}</button>
        <button class="icon-btn" id="immersive-btn" aria-label="Immersive view">${ICON.expand}</button>
        <button class="icon-btn" id="menu-btn" aria-label="Menu">${ICON.menu}</button>
      </div>`),
      h(`<button class="icon-btn exit-immersive" id="exit-immersive" aria-label="Show controls">${ICON.collapse}</button>`),
      h('<div class="replay-banner" id="replay-banner">Replaying…</div>'),
      h('<div class="toast" id="toast" role="status"></div>'),
      h('<div class="bench-ov" id="bench-ov" role="status"><div><p>Benchmark running</p><p class="muted small" id="bench-msg"></p><p class="muted small">Keep the phone still and the screen on.</p><button class="btn" id="bench-stop">Stop</button></div></div>'),
      h('<div id="safe-probe" aria-hidden="true"></div>'),
      h('<div id="sat-probe" aria-hidden="true"></div>'),
    );
    const dock = h('<div class="dock" id="dock"></div>');
    const mats = h('<div class="row mats" id="mats" role="toolbar" aria-label="Material"></div>');
    SPECIES.forEach((sp, i) => mats.append(h(`<button class="chip" data-seed="${i}" aria-pressed="false" hidden>${SEED_ICON[i]}${sp.name}</button>`)));
    for (const p of POURS) mats.append(h(`<button class="chip" data-pour="${p.id}" aria-pressed="false" hidden><span class="sw" style="background:${p.sw}"></span>${p.name}</button>`));
    for (const m of DRAW_MATS) {
      mats.append(
        h(`<button class="chip" data-mat="${m}" aria-pressed="false"><span class="sw" style="background:${MAT_SWATCH[m]}"></span>${MATERIAL_NAMES[m]}</button>`),
      );
    }
    const tools = h('<div class="row tools" id="tools" role="toolbar" aria-label="Tools"></div>');
    for (const t of TOOLS) {
      tools.append(h(`<button class="tool" data-tool="${t.id}" aria-pressed="false">${ICON[t.id]}<span>${t.label}</span></button>`));
    }
    const transport = h(`<div class="row transport">
      <button class="tbtn" id="reset-btn" aria-label="Reset experiment">${ICON.reset}</button>
      <button class="tbtn" id="step-btn" aria-label="Single step">${ICON.step}</button>
      <button class="tbtn primary" id="play-btn" aria-label="Pause"></button>
      <button class="tbtn" id="speed-btn" aria-label="Speed">1x</button>
      <button class="tbtn" id="brush-btn" aria-label="Brush size"><span class="brush-dot"></span></button>
    </div>`);
    dock.append(mats, tools, transport);
    root.append(dock);
    root.append(h('<div class="scrim" id="scrim"></div>'));
    root.append(h('<div class="pills"><button class="sky-btn" id="sky-btn" aria-haspopup="dialog" aria-label="Weather" hidden><span id="sky-line"></span><span class="caret">▼</span></button><button class="sky-btn" id="life-btn" aria-haspopup="dialog" aria-label="Matter and rules" hidden><span id="life-line"></span><span class="caret">▼</span></button></div>'));
    root.append(this.buildExperimentSheet(), this.buildMenuSheet(), this.buildBenchSheet(), this.buildSkySheet(), this.buildLifeSheet());
    this.editor.build(root);
    root.append(h(`<div class="sheet" id="check-sheet" role="dialog" aria-label="Check this phone"><div class="grab"></div><h2>Check this phone</h2><div id="check-list"></div><div class="btn-row"><button class="btn accent" id="check-save">Save the report</button><button class="btn" id="check-close">Close</button></div><p class="muted small">Nothing is sent anywhere. The report is a text file, with the last benchmark in it if there is one.</p></div>`));
    $('#check-close').addEventListener('click', () => this.closeSheets());
    $('#check-save').addEventListener('click', () => { const t = ($('#check-sheet').dataset.report ?? '') + ($('#bench-out').textContent ? `\n${$('#bench-out').textContent}\n` : ''); void giveFile(new TextEncoder().encode(t), `MORPH-check-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.txt`, 'text/plain'); });
    root.append(h(`<div class="sheet" id="safe-sheet" role="dialog" aria-label="Safe mode"><div class="grab"></div><h2>MORPH did not start well twice</h2><p>It has opened in its plainest form. Your saves are all still here.</p><div class="btn-row"><button class="btn accent" id="safe-go">Go on with my last world</button></div><div class="btn-row" style="margin-top:8px"><button class="btn" id="safe-full">Start normally</button><button class="btn" id="safe-new">Fresh world</button></div></div>`));
    $('#life-btn').addEventListener('click', () => { this.openSheet('life-sheet'); this.ruleText = ''; this.syncLife(); });
    $('#sky-btn').addEventListener('click', () => { this.openSheet('sky-sheet'); this.syncSky(); });

    $('#exp-btn').addEventListener('click', () => { if (this.editor.on) return; void this.editor.refresh(); this.openSheet('exp-sheet'); });
    $('#menu-btn').addEventListener('click', () => {
      void this.refreshSlots();
      this.syncMenu();
      this.openSheet('menu-sheet');
    });
    $('#scrim').addEventListener('click', () => this.closeSheets());
    $('#zoom-reset').addEventListener('click', () => this.renderer.view.camera.reset());
    $('#immersive-btn').addEventListener('click', () => this.setImmersive(true));
    $('#exit-immersive').addEventListener('click', () => this.setImmersive(false));
    mats.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-mat], [data-pour], [data-seed]') as HTMLElement | null;
      if (!b) return;
      this.pour = (b.dataset.pour as Pour | 'snow' | undefined) ?? null;
      this.seed = b.dataset.seed !== undefined ? Number(b.dataset.seed) : null;
      if (b.dataset.mat !== undefined) this.mat = Number(b.dataset.mat);
      this.tool = 'draw';
      this.syncControls();
    });
    tools.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-tool]') as HTMLElement | null;
      if (!b) return;
      this.tool = b.dataset.tool as Tool;
      this.syncControls();
    });
    $('#play-btn').addEventListener('click', () => {
      this.playing = !this.playing;
      this.syncControls();
    });
    $('#step-btn').addEventListener('click', () => {
      if (this.replay) return;
      this.playing = false;
      this.engine.tick();
      this.dirty = true;
      this.syncControls();
    });
    $('#speed-btn').addEventListener('click', () => {
      this.speedIdx = (this.speedIdx + 1) % SPEEDS.length;
      this.syncControls();
    });
    $('#brush-btn').addEventListener('click', () => {
      this.brush = (this.brush % 4) + 1;
      this.syncControls();
    });
    $('#reset-btn').addEventListener('click', () => this.loadExperiment(this.engine.experimentId, this.engine.seed));
    this.syncControls();
  }

  private buildExperimentSheet(): HTMLElement {
    const sheet = h(`<div class="sheet" id="exp-sheet" role="dialog" aria-label="Experiments"><div class="grab"></div><h2>Experiments</h2><div class="cards" id="exp-cards"></div></div>`);
    const cards = $('#exp-cards', sheet);
    EXPERIMENTS.forEach((ex, i) => {
      const b = h(`<button class="card" data-exp="${ex.id}"><span class="t">${i + 1}. ${ex.name}</span><span class="d">${ex.blurb}</span></button>`);
      b.addEventListener('click', () => {
        this.loadExperiment(ex.id, 1);
        this.closeSheets();
      });
      cards.append(b);
    });
    if (WET_SCENES.length) {
      sheet.append(h('<h3>Water</h3>'));
      const wet = h('<div class="cards" id="wet-cards"></div>');
      for (const ex of WET_SCENES) {
        const b = h(`<button class="card" data-exp="${ex.id}"><span class="t">${ex.name}</span><span class="d">${ex.blurb}</span></button>`);
        b.addEventListener('click', () => {
          this.pour = 'water';
          this.seed = null;
          this.tool = 'draw';
          this.loadExperiment(ex.id, 1);
          this.closeSheets();
        });
        wet.append(b);
      }
      sheet.append(wet);
    }
    if (PLANT_SCENES.length) {
      sheet.append(h('<h3>Plants</h3>'));
      const green = h('<div class="cards" id="green-cards"></div>');
      for (const ex of PLANT_SCENES) {
        const b = h(`<button class="card" data-exp="${ex.id}"><span class="t">${ex.name}</span><span class="d">${ex.blurb}</span></button>`);
        b.addEventListener('click', () => {
          this.pour = null;
          this.seed = ex.id === 'pond' ? 5 : 2;
          this.tool = 'draw';
          this.loadExperiment(ex.id, 1);
          this.closeSheets();
        });
        green.append(b);
      }
      sheet.append(green);
    }
    sheet.append(h('<h3>Weather</h3>'));
    const sky = h('<div class="cards" id="sky-cards"></div>');
    for (const ex of WEATHER_SCENES) {
      const b = h(`<button class="card" data-exp="${ex.id}"><span class="t">${ex.name}</span><span class="d">${ex.blurb}</span></button>`);
      b.addEventListener('click', () => {
        this.pour = ex.id === 'snowfield' ? 'snow' : null;
        this.seed = ex.id === 'dunes' || ex.id === 'snowfield' ? null : 2;
        this.tool = 'draw';
        this.loadExperiment(ex.id, 1);
        this.closeSheets();
      });
      sky.append(b);
    }
    sheet.append(sky);
    sheet.append(h('<h3>Emergence</h3>'));
    const life = h('<div class="cards" id="life-cards"></div>');
    for (const ex of LIFE_SCENES) {
      const b = h(`<button class="card" data-exp="${ex.id}"><span class="t">${ex.name}</span><span class="d">${ex.blurb}</span></button>`);
      b.addEventListener('click', () => {
        this.pour = null;
        this.seed = ex.id === 'threads' ? 2 : null;
        this.mat = ex.id === 'climates' || ex.id === 'givers' ? M.REPLICATOR : ex.id === 'mending' || ex.id === 'city' ? M.WALL : M.FEED;
        this.tool = ex.id === 'mending' ? 'cut' : 'draw';
        this.loadExperiment(ex.id, 1);
        this.closeSheets();
      });
      life.append(b);
    }
    sheet.append(life);
    return sheet;
  }

  /** v14: what matter does by itself, a switch for each part, and a person's own rules. Every change is an input, so a replay makes it too. */
  private buildLifeSheet(): HTMLElement {
    const sheet = h(`<div class="sheet" id="life-sheet" role="dialog" aria-label="Matter and rules"><div class="grab"></div>
      <h2>Matter</h2>
      <p class="muted small" id="life-now"></p>
      <div class="row-between" id="life-load-row"><span>Show the load</span><button class="switch" id="life-load" role="switch" aria-checked="false" aria-label="Show the load"></button></div>
      <h3>My rules</h3>
      <div id="rule-list"></div>
      <div class="btn-row"><button class="btn" id="rule-add">Add a rule</button><button class="btn" id="rule-clear">Clear</button></div>
      <p class="muted small">Or start from an example:</p>
      <div class="btn-row">${PRESETS.map((p, i) => `<button class="btn" data-preset="${i}">${p.name}</button>`).join('')}</div>
      <p class="muted small">Up to ${MAX_RULES}, tried from the top. They are kept in saves and repeat exactly in a replay.</p>
      <h3>Parts</h3>
      ${LV_NAMES.map(([k, n]) => `<div class="row-between"><span>${n}</span><button class="switch" data-part="${LV[k]}" role="switch" aria-checked="true" aria-label="${n}"></button></div>`).join('')}
      <p class="muted small">Switching a part off stops it in this world. Everything else goes on.</p>
    </div>`);
    const put = (list: Rule[]): void => {
      const l = this.engine.world.ext?.life;
      if (!l || this.replay) return;
      this.engine.queue({ k: 'rules', rules: list.slice(0, MAX_RULES) });
      if (list.length > 0 && !(l.rules & LV.custom)) this.engine.queue({ k: 'life', key: 'rule', value: LV.custom });
      if (!this.playing) this.engine.flush();
      this.dirty = true;
      requestAnimationFrame(() => requestAnimationFrame(() => this.syncLife()));
    };
    const now = (): Rule[] => (this.engine.world.ext?.life?.custom ?? []).map((r) => ({ ...r }));
    $('#rule-add', sheet).addEventListener('click', () => put([...now(), { a: M.FEED, b: M.HEATER, when: 0, odds: 1, to: M.CRYSTAL, bto: 7 }]));
    $('#rule-clear', sheet).addEventListener('click', () => put([]));
    sheet.querySelectorAll<HTMLElement>('[data-preset]').forEach((b) => b.addEventListener('click', () => put(PRESETS[Number(b.dataset.preset)].rules.map((r) => ({ ...r })))));
    $('#rule-list', sheet).addEventListener('change', (e) => {
      const s = e.target as HTMLSelectElement, row = s.closest('[data-rule]') as HTMLElement | null;
      if (!row) return;
      const list = now(), i = Number(row.dataset.rule), r = cleanRule({ ...list[i], [s.name]: Number(s.value) });
      if (r) { list[i] = r; put(list); }
    });
    $('#rule-list', sheet).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-del]') as HTMLElement | null; if (b) put(now().filter((_, i) => i !== Number(b.dataset.del))); });
    $('#life-load', sheet).addEventListener('click', () => { const r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null; if (!r) return; r.load14 = !r.load14; writePref(PREF_LOAD14, r.load14 ? '1' : '0'); this.syncLife(); });
    sheet.querySelectorAll<HTMLElement>('[data-part]').forEach((b) => b.addEventListener('click', () => {
      const v = Number(b.dataset.part), l = this.engine.world.ext?.life;
      if (!l || this.replay) return;
      this.engine.queue({ k: 'life', key: 'rule', value: l.rules & v ? -v : v });
      if (!this.playing) this.engine.flush();
      this.dirty = true;
      requestAnimationFrame(() => requestAnimationFrame(() => this.syncLife()));
    }));
    return sheet;
  }

  private ruleText = '';
  private lifeText = '';
  /** One line on what matter is doing. */
  private lifeLine(w: World, l: Life): string {
    const out: string[] = [];
    let built = 0, broken = 0, most = 0;
    if (l.rules & (LV.stress | LV.heal | LV.adapt)) for (let i = 0; i < w.n; i++) if (l.frame[i]) { built++; if (l.brk[i]) broken++; if (l.use[i] > most) most = l.use[i]; }
    if (built) out.push(`load ${Math.min(999, Math.round(most * 100))}%`, broken ? `${broken} cracks` : 'sound');
    if (l.rules & LV.breed) {
      const c = (t: number) => `${Math.round((likes(t) * 1000 - 100) * 0.192)}°`, a = cellStats(w, l, 0, w.w >> 2), b = cellStats(w, l, w.w - (w.w >> 2)), all = cellStats(w, l);
      if (l.rules & LV.share) out.push(`${all.n} living`, `giving ${Math.round(all.mean[2] / 2.55)}%`);
      else out.push(a.n && b.n ? `left likes ${c(a.mean[0])}, right ${c(b.mean[0])}` : `${all.n} living`);
    }
    if (l.rules & LV.web && w.ext!.plants) { let n = 0; for (let i = 0; i < l.carriers; i++) if (l.cn[i] > 0) n++; out.push(`${n} loads under way`); }
    if (l.rules & LV.custom) out.push(l.custom.length === 1 ? '1 rule' : `${l.custom.length} rules`);
    return out.slice(0, 2).join(' · ') || 'at rest';
  }
  syncLife(): void {
    const w = this.replay ? this.replay.world : this.engine.world, l = w.ext?.life, btn = $('#life-btn');
    if (btn.hidden === !!l) { btn.hidden = !l; document.body.classList.toggle('has-life', !!l); this.onResize(); }
    if (!l) return;
    const text = this.lifeLine(w, l);
    if (text !== this.lifeText) { this.lifeText = text; $('#life-line').textContent = text; }
    if (!$('#life-sheet').classList.contains('open')) return;
    $('#life-now').textContent = text[0].toUpperCase() + text.slice(1) + '.';
    document.querySelectorAll<HTMLElement>('#life-sheet [data-part]').forEach((b) => b.setAttribute('aria-checked', String((l.rules & Number(b.dataset.part)) !== 0)));
    const load = $('#life-load') as HTMLButtonElement, eng = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null;
    load.disabled = !eng; load.setAttribute('aria-checked', String(!!eng && eng.load14));
    const rules = JSON.stringify(l.custom);
    if (rules === this.ruleText) return;
    this.ruleText = rules;
    const pick = (name: string, list: string[], v: number, from = 0): string => `<select name="${name}" aria-label="${name}">${list.map((n, i) => (i < from ? '' : `<option value="${i}"${i === v ? ' selected' : ''}>${n}</option>`)).join('')}</select>`;
    $('#rule-list').innerHTML = l.custom.map((r, i) => `<div class="rule" data-rule="${i}"><div>${pick('a', BESIDE.slice(0, 7), r.a, 1)}<span>beside</span>${pick('b', BESIDE, r.b)}</div><div>${pick('when', WHENS, r.when)}${pick('odds', ODDS, r.odds)}</div><div><span>turn into</span>${pick('to', TURNS, r.to)}<span>and</span>${pick('bto', TURNS, r.bto)}<button class="del" data-del="${i}" aria-label="Remove rule ${i + 1}">✕</button></div></div>`).join('') || '<p class="muted small">None yet. Add one, or start from an example.</p>';
  }

  /** v13: what the sky does, the time, and a switch for each part of the weather. Every change is an input, so a replay makes it too. */
  private buildSkySheet(): HTMLElement {
    const sheet = h(`<div class="sheet" id="sky-sheet" role="dialog" aria-label="Weather"><div class="grab"></div>
      <h2>Weather</h2>
      <p class="muted small" id="sky-now"></p>
      <h3>Sky</h3>
      <div class="seg" id="sky-mode"><button data-v="${SKY.AUTO}">By itself</button><button data-v="${SKY.DRY}">Dry</button><button data-v="${SKY.RAIN}">Rain</button><button data-v="${SKY.SNOW}">Snow</button></div>
      <h3>Wind <span class="muted small" id="sky-wind-v"></span></h3>
      <div class="seg" id="sky-wind"><button data-v="${FREE_WIND}">By itself</button><button data-v="-220">Storm left</button><button data-v="-110">Left</button><button data-v="0">Calm</button><button data-v="110">Right</button><button data-v="220">Storm right</button></div>
      <h3>Hour <span class="muted small" id="sky-hour-v"></span></h3>
      <input class="range" id="sky-hour" type="range" min="0" max="23" step="1" aria-label="Hour of the day" />
      <h3>Season</h3>
      <div class="seg" id="sky-season">${SEASONS.map((n, i) => `<button data-v="${i}">${n}</button>`).join('')}</div>
      <h3>Climate <span class="muted small" id="sky-warm-v"></span></h3>
      <input class="range" id="sky-warm" type="range" min="-15" max="15" step="1" aria-label="Warmer or colder than usual" />
      <div class="row-between"><span>Show the sky</span><button class="switch" id="sky-air" role="switch" aria-checked="true" aria-label="Show the sky"></button></div>
      <div class="row-between"><span>Fill the screen</span><button class="switch" id="sky-open" role="switch" aria-checked="true" aria-label="Fill the screen with the weather"></button></div>
      <h3>Lightning</h3>
      <div class="seg" id="sky-storm">${STORMS.map((n, i) => `<button data-v="${i}">${n}</button>`).join('')}</div>
      <p class="muted small">Flashing light, with or without rain. Never more than two flashes a second. With Reduce Motion on, a slow glow instead.</p>
      <div class="row-between"><span>Strikes act on the world</span><button class="switch" id="sky-bolts" role="switch" aria-checked="false" aria-label="Strikes act on the world"></button></div>
      <p class="muted small">A dry tree burns, dry sand melts to glass, water boils. Kept in saves and replays. Off in every world until you switch it on.</p>
      <h3>Parts</h3>
      ${EV_NAMES.map(([k, n]) => `<div class="row-between"><span>${n}</span><button class="switch" data-part="${EV[k]}" role="switch" aria-checked="true" aria-label="${n}"></button></div>`).join('')}
      <p class="muted small">Switching a part off stops it in this world. Everything else goes on.</p>
    </div>`);
    const set = (key: EnvKey, value: number): void => {
      if (!this.sky || this.replay) return;
      this.engine.queue({ k: 'env', key, value });
      if (!this.playing) this.engine.flush();
      this.dirty = true;
      requestAnimationFrame(() => requestAnimationFrame(() => this.syncSky()));
    };
    for (const [id, key] of [['sky-mode', 'mode'], ['sky-wind', 'wind'], ['sky-season', 'season']] as [string, EnvKey][])
      $(`#${id}`, sheet).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-v]') as HTMLElement | null; if (b) set(key, Number(b.dataset.v)); });
    $('#sky-storm', sheet).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-v]') as HTMLElement | null, r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null; if (!b || !r) return; r.storm14 = Number(b.dataset.v); writePref(PREF_STORM14, String(r.storm14)); if (r.storm14 > 0 && (this.engine.world.ext?.strikes?.bolts ?? 0) > 0) set('bolts', r.storm14); this.syncSky(); });
    $('#sky-bolts', sheet).addEventListener('click', () => { const on = (this.engine.world.ext?.strikes?.bolts ?? 0) > 0, r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null; if (this.replay) return; if (!on && r && r.storm14 === 0) { r.storm14 = 1; writePref(PREF_STORM14, '1'); } set('bolts', on ? 0 : Math.max(1, r?.storm14 ?? 1)); });
    $('#sky-open', sheet).addEventListener('click', () => { const r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null; if (!r) return; r.open14 = !r.open14; writePref(PREF_OPEN14, r.open14 ? '1' : '0'); this.syncSky(); });
    $('#sky-air', sheet).addEventListener('click', () => { const r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null; if (!r) return; r.sky13 = !r.sky13; writePref(PREF_SKY13, r.sky13 ? '1' : '0'); this.syncSky(); });
    $('#sky-hour', sheet).addEventListener('change', (e) => set('hour', Math.round((Number((e.target as HTMLInputElement).value) * DAY) / 24)));
    $('#sky-warm', sheet).addEventListener('change', (e) => set('warm', Number((e.target as HTMLInputElement).value) * 5.2));
    sheet.querySelectorAll<HTMLElement>('[data-part]').forEach((b) => b.addEventListener('click', () => { const v = Number(b.dataset.part), e = this.engine.world.ext?.env; if (e) set('rule', e.rules & v ? -v : v); }));
    return sheet;
  }

  private skyText = '';
  /** v13: the line under the scene's name, and the open sheet. */
  syncSky(): void {
    const e = (this.replay ? this.replay.world : this.engine.world).ext?.env, btn = $('#sky-btn');
    if (btn.hidden === !!e) { btn.hidden = !e; document.body.classList.toggle('has-sky', !!e); this.onResize(); }
    if (!e) return;
    const min = Math.floor(((e.clock % DAY) * 1440) / DAY), hh = `${Math.floor(min / 60)}:${String(Math.floor((min % 60) / 10) * 10).padStart(2, '0')}`;
    const deg = Math.round((airWarmth(e) - 100) * 0.192), falls = e.n > 12 ? (e.dk[0] ? 'snow' : 'rain') : sunOf(e) === 0 ? 'night' : e.sky > 50 * FULL ? 'cloudy' : 'clear';
    const text = `${e.rules & EV.year ? SEASONS[seasonOf(e)] + ' · ' : ''}${e.rules & EV.day ? hh + ' · ' : ''}${e.rules & EV.heat ? deg + '° · ' : ''}${falls}`;
    if (text !== this.skyText) { this.skyText = text; $('#sky-line').textContent = text; }
    if (!$('#sky-sheet').classList.contains('open')) return;
    $('#sky-now').textContent = `${text}. Wind ${!(e.rules & EV.wind) || Math.abs(e.wind) < 20 ? 'calm' : `${Math.round(Math.abs(e.wind) / 10)} m/s to the ${e.wind > 0 ? 'right' : 'left'}`}, air ${100 - Math.round(drynessOf(e) / 2.56)}% humid.`;
    const press = (id: string, v: number) => document.querySelectorAll<HTMLElement>(`#${id} [data-v]`).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.v) === v)));
    press('sky-mode', e.mode); press('sky-wind', e.hold); press('sky-season', seasonOf(e));
    for (const [id, v] of [['sky-hour', Math.floor(min / 60)], ['sky-warm', Math.round(e.warm / 5.2)]] as [string, number][]) if (document.activeElement?.id !== id) ($(`#${id}`) as HTMLInputElement).value = String(v);
    $('#sky-hour-v').textContent = hh;
    $('#sky-warm-v').textContent = e.warm === 0 ? 'as usual' : `${e.warm > 0 ? '+' : ''}${Math.round(e.warm / 5.2)}°`;
    document.querySelectorAll<HTMLElement>('#sky-sheet [data-part]').forEach((b) => b.setAttribute('aria-checked', String((e.rules & Number(b.dataset.part)) !== 0)));
    for (const [id, part] of [['sky-season', EV.year], ['sky-wind', EV.wind], ['sky-mode', EV.rain | EV.snow]] as [string, number][]) document.querySelectorAll<HTMLButtonElement>(`#${id} button`).forEach((b) => { b.disabled = !(e.rules & part); });
    ($('#sky-hour') as HTMLInputElement).disabled = !(e.rules & EV.day); ($('#sky-warm') as HTMLInputElement).disabled = !(e.rules & EV.heat);
    const air = $('#sky-air') as HTMLButtonElement, eng = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null;
    air.disabled = !eng; air.setAttribute('aria-checked', String(!!eng && eng.sky13));
    document.querySelectorAll<HTMLButtonElement>('#sky-storm button').forEach((b) => { b.disabled = !eng || !eng.sky13; b.setAttribute('aria-pressed', String((eng?.storm14 ?? 0) === Number(b.dataset.v))); });
    $('#sky-bolts').setAttribute('aria-checked', String(((this.replay ? this.replay.world : this.engine.world).ext?.strikes?.bolts ?? 0) > 0));
    const open = $('#sky-open') as HTMLButtonElement;
    open.disabled = !eng || !eng.sky13; open.setAttribute('aria-checked', String(!!eng && eng.sky13 && eng.open14));
  }

  private openText = '';
  private openAt = 0;
  private litNow = 0;
  private readonly calm = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  /** v14 open sky, the controls' side of it: where they are, for what falls, and the colour of the sky they float over. Four times a second. */
  private syncOpen(now: number): void {
    // v14 lightning: the controls catch the flash with everything else
    const lit = this.renderer.kind === 'engine' ? Math.round(((this.renderer as EngineRenderer).storm?.flash ?? 0) * 50) / 50 : 0;
    if (lit !== this.litNow) { this.litNow = lit; if (lit > 0) document.body.style.setProperty('--flash', String(lit)); else document.body.style.removeProperty('--flash'); }
    if (now - this.openAt < 250 && now >= this.openAt) return;
    this.openAt = now;
    if (this.renderer.kind === 'engine') (this.renderer as EngineRenderer).calm14 = !!this.calm?.matches;
    const r = this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null, e = (this.replay ? this.replay.world : this.engine.world).ext?.env, on = !!r && !!e && r.openNow && r.openSky !== null;
    let text = '';
    if (on) {
      const list: number[] = [], dock = $('#dock'), sheet = document.querySelector('.sheet.open'), add = (b: DOMRect, low = b.bottom) => { if (b.width > 0 && list.length < 32) list.push(b.left, b.right, b.top, low); };
      if (!this.immersive) {
        for (const el of document.querySelectorAll<HTMLElement>('.hud-top > *, .pills > *')) if (!el.hidden && getComputedStyle(el).visibility !== 'hidden') add(el.getBoundingClientRect());
        if (!sheet) { const rows = [...dock.querySelectorAll<HTMLElement>('.row')].filter((x) => x.offsetHeight > 0); if (rows.length) { const a = rows[0].getBoundingClientRect(); add(a, rows[rows.length - 1].getBoundingClientRect().bottom); } }
      }
      if (sheet) { const b = sheet.getBoundingClientRect(); add(b, window.innerHeight + 99); }
      r!.openSky!.setLedges(list);
      const t = glassTint(e!, r!.openSky!.pour, r!.openSky!.white);
      text = `${t.bar.join(', ')}|${t.sky.join(', ')}`;
    }
    if (text === this.openText) return;
    const was = this.openText !== '';
    this.openText = text;
    const st = document.body.style, meta = document.querySelector('meta[name="theme-color"]');
    if (on !== was) document.body.classList.toggle('open-sky', on);
    if (on) { const [bar, sky] = text.split('|'); st.setProperty('--glass', bar); meta?.setAttribute('content', `rgb(${sky})`); } else { st.removeProperty('--glass'); meta?.setAttribute('content', '#05070d'); }
  }

  private buildBenchSheet(): HTMLElement {
    const sheet = h(`<div class="sheet" id="bench-sheet" role="dialog" aria-label="Benchmark results"><div class="grab"></div>
      <h2>Benchmark</h2>
      <pre class="bench-out" id="bench-out"></pre>
      <div class="btn-row"><button class="btn accent" id="bench-copy">Copy results</button><button class="btn" id="bench-close">Close</button></div>
    </div>`);
    $('#bench-copy', sheet).addEventListener('click', () => {
      const text = $('#bench-out').textContent ?? '';
      const ok = () => this.toast('Results copied', 'ok');
      const fallback = () => {
        const range = document.createRange();
        range.selectNodeContents($('#bench-out'));
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        this.toast(document.execCommand?.('copy') ? 'Results copied' : 'Select the text to copy it', '');
      };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
      else fallback();
    });
    $('#bench-close', sheet).addEventListener('click', () => this.closeSheets());
    return sheet;
  }

  /** v15: the Checks sheet, filled line by line; the same lines make the report. */
  async checkPhone(): Promise<Line[]> {
    const sheet = $('#check-sheet'), list = $('#check-list'), e = this.engine, r = this.renderer, lines: Line[] = [];
    if (sheet.dataset.busy) return lines;
    sheet.dataset.busy = '1'; list.innerHTML = '<p class="muted">Checking…</p>';
    this.openSheet('check-sheet');
    const eng = r.kind === 'engine' ? (r as EngineRenderer) : null, playing = this.playing;
    this.playing = false;
    try {
      const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2'), ext = gl?.getExtension('WEBGL_debug_renderer_info');
      const chip = gl ? `${String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER))}, pictures up to ${gl.getParameter(gl.MAX_TEXTURE_SIZE)}` : 'No WebGL 2 here: Classic is used';
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      for await (const l of runChecks({ world: e.world, gpu: eng?.gpu ? { bytes: eng.gpu.bytes, count: eng.gpu.count } : null, chip, lost: this.lostCount, strain: this.governor.strain, warm: this.governor.warm, pace: this.governor.speed, log: e.log.length, logBytes: e.log.length * 70, errors: this.faults })) {
        if (!lines.length) list.innerHTML = '';
        lines.push(l);
        const row = h(`<div class="check" data-ok="${l.ok}"><b></b><p></p></div>`); $('b', row).textContent = l.name; $('p', row).textContent = l.text; list.append(row);
      }
    } finally { delete sheet.dataset.busy; this.playing = playing; }
    sheet.dataset.report = `MORPH ${__APP_VERSION__}, ${new Date().toISOString()}\n${navigator.userAgent}\nScreen ${window.innerWidth}x${window.innerHeight} at ${window.devicePixelRatio}. Scene ${getExperiment(e.experimentId).name}, tick ${e.world.tick}. Graphics ${r.kind}, ${this.quality.current.name} ${Math.round(this.quality.scale * 100)}%, ${this.fps.toFixed(0)} fps\n\n${lines.map((l) => `${l.ok === true ? 'ok  ' : l.ok === false ? 'BAD ' : '-   '}${l.name}: ${l.text}`).join('\n')}\n`;
    return lines;
  }

  private buildMenuSheet(): HTMLElement {
    const sheet = h(`<div class="sheet" id="menu-sheet" role="dialog" aria-label="Menu"><div class="grab"></div>
      <h2>MORPH</h2>
      <div class="seg" id="menu-tabs" role="tablist">${MENU_PAGES.map(([id, n]) => `<button role="tab" data-page="${id}">${n}</button>`).join('')}</div>
      <section data-page="world">
      <div class="btn-row"><button class="btn" id="reseed-btn">New random seed</button></div>
      <h3>Gravity</h3>
      <div class="seg" id="grav">
        <button data-g="0,1">Down</button><button data-g="0,-1">Up</button><button data-g="-1,0">Left</button><button data-g="1,0">Right</button><button data-g="0,0">Off</button>
      </div>
      <h3>Mutation <span id="mut-val"></span></h3>
      <input class="range" id="mut" type="range" min="0" max="200" step="5" aria-label="Mutation rate per thousand" />
      </section>
      <section data-page="look">
      <h3>Graphics</h3>
      <div class="seg" id="rend">
        <button data-r="engine">Engine</button><button data-r="living">v3</button><button data-r="enhanced">v2</button><button data-r="classic">Classic</button>
      </div>
      <div class="row-between"><span>Heat overlay</span><button class="switch" id="heat-view" role="switch" aria-checked="false" aria-label="Heat overlay"></button></div>
      <h3>v8 rendering</h3>
      ${FX8_ROWS.map((r) => `<div class="row-between"><span>${r.name} <span class="muted small" id="fx8v-${r.bit}"></span></span><button class="switch" id="fx8-${r.bit}" role="switch" aria-checked="true" aria-label="${r.name}"></button></div>
      <input class="range" id="fx8s-${r.bit}" type="range" min="0" max="${r.max}" step="5" aria-label="${r.name} strength" />`).join('')}
      <h3>v9 environment</h3>
      <div class="row-between"><span>Sky and atmosphere <span class="muted small" id="fx9v-sky"></span></span><button class="switch" id="fx9-sky" role="switch" aria-checked="true" aria-label="Sky and atmosphere"></button></div>
      <input class="range" id="fx9s-sky" type="range" min="0" max="150" step="5" aria-label="Sky strength" />
      <div class="row-between"><span>Sky lights the scene</span><button class="switch" id="fx9-env" role="switch" aria-checked="true" aria-label="Sky lights the scene"></button></div>
      <div class="row-between"><span>Terrain <span class="muted small" id="fx9v-ter"></span></span><button class="switch" id="fx9-ter" role="switch" aria-checked="true" aria-label="Terrain"></button></div>
      <input class="range" id="fx9s-ter" type="range" min="0" max="100" step="5" aria-label="Terrain strength" />
      <div class="row-between"><span>Valley floor</span><button class="switch" id="fx9-gnd" role="switch" aria-checked="true" aria-label="Valley floor"></button></div>
      <div class="row-between"><span>Clouds <span class="muted small" id="cl9v"></span></span><button class="switch" id="v9-cl" role="switch" aria-checked="true" aria-label="Clouds"></button></div>
      <input class="range" id="v9-cl-amt" type="range" min="5" max="90" step="5" aria-label="Cloud cover" />
      <div class="row-between"><span>Vegetation <span class="muted small" id="veg9v"></span></span><button class="switch" id="v9-veg" role="switch" aria-checked="true" aria-label="Vegetation"></button></div>
      <input class="range" id="v9-veg-amt" type="range" min="10" max="100" step="5" aria-label="Vegetation density" />
      <div class="row-between"><span>Shadows <span class="muted small">hills shade the floor and ridges</span></span><button class="switch" id="v9-sh" role="switch" aria-checked="true" aria-label="Shadows"></button></div>
      <div class="row-between"><span>Distance detail <span class="muted small">less work on far scenery</span></span><button class="switch" id="v9-lod" role="switch" aria-checked="true" aria-label="Distance detail"></button></div>
      <div class="row-between"><span>Wider view <span class="muted small">smaller plate, more landscape</span></span><button class="switch" id="v9-vista" role="switch" aria-checked="false" aria-label="Wider view"></button></div>
      <div class="seg" id="land9" style="flex-wrap:wrap">${LANDSCAPES.map((l, i) => `<button data-n="${i}">${l.name}</button>`).join('')}</div>
      <div class="row-between"><span>Weather <span class="muted small" id="wx9v"></span></span><div class="seg" id="wx9" style="min-width:180px"><button data-w="0">Off</button><button data-w="1">Rain</button><button data-w="2">Snow</button></div></div>
      <input class="range" id="wx9-amt" type="range" min="5" max="100" step="5" aria-label="Weather intensity" />
      <div class="row-between"><span>Wind <span class="muted small" id="wind9v"></span></span></div>
      <input class="range" id="wx9-wind" type="range" min="0" max="100" step="5" aria-label="Wind strength" />
      <div class="seg" id="look9">${SKY_LOOKS.map((l, i) => `<button data-l="${i}">${l.name}</button>`).join('')}</div>
      <h3>v10 graphics</h3>
      <div class="row-between"><span>All v10 parts <span class="muted small">off: the v9 picture</span></span><button class="switch" id="fx10-all" role="switch" aria-checked="true" aria-label="All v10 parts"></button></div>
      ${FX10_ROWS.map((r) => `<div class="row-between"><span>${r.name} <span class="muted small" id="fx10v-${r.bit}">${r.note ?? ''}</span></span><button class="switch" id="fx10-${r.bit}" role="switch" aria-checked="true" aria-label="${r.name}"></button></div>
      ${r.idx !== undefined ? `<input class="range" id="fx10s-${r.bit}" type="range" min="0" max="${r.max ?? 100}" step="5" aria-label="${r.name} strength" />` : ''}`).join('')}
      <p class="muted small" id="fx10-note"></p>
      </section>
      <section data-page="speed">
      <h3>Quality</h3>
      <div class="seg" id="qual">
        <button data-q="auto">Auto</button>${LEVELS.map((l, i) => `<button data-q="${i}">${l.name}</button>`).join('')}
      </div>
      <p class="muted small" id="gfx-note"></p>
      <div class="row-between"><span>Frame pace <span class="muted small">for Auto and every level</span></span><div class="seg" id="pace10" style="min-width:150px"><button data-p="60">60</button><button data-p="30">Even 30</button></div></div>
      <div class="row-between"><span>Matter dynamics</span><button class="switch" id="dyn-view" role="switch" aria-checked="true" aria-label="Matter dynamics"></button></div>
      <div class="row-between"><span>Surface mesh</span><div class="seg" id="mesh8" style="min-width:150px"><button data-m="fine">Fine</button><button data-m="light">Light</button></div></div>
      <div class="row-between"><span>Keep it smooth <span class="muted small" id="gov-v">slows time when a world is too heavy, never what happens in it</span></span><button class="switch" id="gov-btn" role="switch" aria-checked="true" aria-label="Keep it smooth"></button></div>
      </section>
      <section data-page="files">
      <h3>Saves</h3>
      <div class="btn-row"><button class="btn accent" id="save-btn">Save now</button><button class="btn" id="replay-btn">Replay &amp; verify</button></div>
      <div id="slots"></div>
      <div class="btn-row" style="margin-top:10px"><button class="btn" id="older-btn">Copy saves from older versions</button></div>
      <h3>Files</h3>
      <div class="btn-row"><button class="btn" id="export-btn">Save to a file</button><button class="btn" id="import-btn">Open a file</button></div>
      <p class="muted small">A file holds the whole world and its record, so it replays anywhere. Files and saves of every MORPH version open here.</p>
      </section>
      <section data-page="checks">
      <div class="btn-row"><button class="btn accent" id="check-btn">Check this phone</button></div>
      <h3>Benchmarks</h3>
      <div class="btn-row"><button class="btn" id="bench-btn">Benchmark</button></div>
      <div class="btn-row"><button class="btn" id="bench8-btn">Benchmark v8 effects</button></div>
      <div class="btn-row"><button class="btn" id="bench9-btn">Benchmark v9 environment</button></div>
      <div class="btn-row"><button class="btn" id="bench10-btn">Benchmark v10 rendering</button></div>
      <div class="btn-row"><button class="btn" id="bench11-btn">Benchmark water</button></div>
      <div class="btn-row"><button class="btn" id="bench12-btn">Benchmark plants</button></div>
      <p class="muted small" id="bench-note" hidden>Benchmarks and profiles measure the 3D picture. Set Graphics to Engine to run them.</p>
      <div class="btn-row"><button class="btn" id="prof8-btn">Profile v8 frame</button></div>
      <div class="btn-row"><button class="btn" id="soup8-btn">Profile Replicator Soup</button></div>
      <div class="btn-row"><button class="btn" id="sus8-btn">Sustained run (30 min)</button><button class="btn" id="sus8-last">Last sustained run</button></div>
      <div class="btn-row"><button class="btn" id="touch8-btn">Touch test</button><button class="btn" id="touch8-last">Last touch test</button></div>
      <p class="muted" id="about"></p>
      <div class="btn-row"><button class="btn" id="upd-btn">Update to latest build</button></div>
      </section>
    </div>`);
    const page = (id: string): void => { sheet.dataset.page = id; sheet.querySelectorAll<HTMLElement>('#menu-tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.page === id))); sheet.scrollTop = 0; };
    const last = readPref(PREF_MENU15);
    page(MENU_PAGES.some(([id]) => id === last) ? last! : 'world');
    $('#menu-tabs', sheet).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-page]') as HTMLElement | null; if (b) { page(b.dataset.page!); writePref(PREF_MENU15, b.dataset.page!); } });
    $('#gov-btn', sheet).addEventListener('click', () => { this.governor.on = !this.governor.on; writePref(PREF_PACE15, this.governor.on ? '1' : '0'); this.syncMenu(); });
    $('#check-btn', sheet).addEventListener('click', () => void this.checkPhone());
    $('#export-btn', sheet).addEventListener('click', () => void this.exportFile());
    $('#import-btn', sheet).addEventListener('click', () => void pickFile('.morph,.gz,application/gzip,application/octet-stream').then((f) => { if (f) void this.importFile(f); }));
    $('#save-btn', sheet).addEventListener('click', () => void this.saveSlot());
    $('#older-btn', sheet).addEventListener('click', () => void copyOlderSaves().then(
      (n) => { this.toast(n ? `Copied ${n} save${n === 1 ? '' : 's'}` : 'No older saves to copy on this device', n ? 'ok' : ''); void this.refreshSlots(); },
      (err) => this.toast(`Could not copy: ${(err as Error).message}`, 'err', 4000),
    ));
    $('#replay-btn', sheet).addEventListener('click', () => {
      this.closeSheets();
      this.startReplay();
    });
    $('#grav', sheet).addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-g]') as HTMLElement | null;
      if (!b) return;
      const [gx, gy] = (b.dataset.g ?? '0,1').split(',').map(Number);
      this.engine.queue({ k: 'param', key: 'gx', value: gx });
      this.engine.queue({ k: 'param', key: 'gy', value: gy });
      this.engine.flush();
      this.dirty = true;
      this.syncMenu();
    });
    $('#mut', sheet).addEventListener('change', (e) => {
      this.engine.queue({ k: 'param', key: 'mutation', value: Number((e.target as HTMLInputElement).value) });
      this.engine.flush();
      this.dirty = true;
      this.syncMenu();
    });
    $('#rend', sheet).addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-r]') as HTMLElement | null;
      if (b) this.switchRenderer(b.dataset.r as RendererPref);
    });
    $('#qual', sheet).addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-q]') as HTMLElement | null;
      if (b) this.setQuality(b.dataset.q === 'auto' ? 'auto' : (Number(b.dataset.q) as QualityMode));
    });
    $('#pace10', sheet).addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('[data-p]') as HTMLElement | null;
      if (!b) return;
      this.quality.setPace(b.dataset.p as Pace10, performance.now());
      writePref(PREF_PACE10, this.quality.pace);
      this.syncMenu();
    });
    $('#heat-view', sheet).addEventListener('click', () => {
      this.renderer.heatView = !this.renderer.heatView;
      this.syncMenu();
    });
    $('#dyn-view', sheet).addEventListener('click', () => {
      const r = this.renderer as Partial<EngineRenderer>;
      if (this.renderer.kind !== 'engine' || r.dynamics === undefined) return;
      r.dynamics = !r.dynamics;
      writePref(PREF_DYNAMICS, r.dynamics ? '1' : '0');
      this.syncMenu();
    });
    sheet.querySelectorAll<HTMLElement>('#mesh8 [data-m]').forEach((b) => b.addEventListener('click', () => {
      if (this.renderer.kind !== 'engine') return;
      const light = b.dataset.m === 'light';
      (this.renderer as EngineRenderer).forceDensity = light ? 1 : undefined;
      writePref(PREF_MESH8, light ? 'light' : 'fine');
      this.syncMenu();
    }));
    const saveFx8 = (r: EngineRenderer) => writePref(PREF_FX8, JSON.stringify({ fx: r.fx8, s: FX8_ROWS.map((x) => +r.s8[x.idx].toFixed(2)) }));
    const saveFx9 = (r: EngineRenderer) => writePref(PREF_FX9, JSON.stringify({ fx: r.fx9, s: +r.s9[0].toFixed(2), t: +r.s9[1].toFixed(2), look: r.skyLook, land: r.landscape, wi: +r.s9[2].toFixed(2), ww: +r.s9[3].toFixed(2), vw: r.view.vista ? 1 : 0, g: +r.s9[4].toFixed(2), c: +r.s9[5].toFixed(2), sh: 1 }));
    const eng = (): EngineRenderer | null => (this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer) : null);
    // the sky switch turns its parts on and off together; terrain and its valley floor need the sky
    const saveFx10 = (r: EngineRenderer) => writePref(PREF_FX10, JSON.stringify({ fx: r.fx10, s: Array.from(r.s10, (x) => +x.toFixed(2)), k: FX10_ALL }));
    $('#fx10-all', sheet).addEventListener('click', () => { const r = eng(); if (!r) return; r.fx10 = r.fx10 ? 0 : FX10_DEF; saveFx10(r); this.syncMenu(); });
    for (const row of FX10_ROWS) {
      $(`#fx10-${row.bit}`, sheet).addEventListener('click', () => { const r = eng(); if (!r) return; r.fx10 ^= row.bit; saveFx10(r); this.syncMenu(); });
      if (row.idx !== undefined) $(`#fx10s-${row.bit}`, sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s10[row.idx!] = Number((e.target as HTMLInputElement).value) / 100; saveFx10(r); this.syncMenu(); });
    }
    $('#fx9-sky', sheet).addEventListener('click', () => { const r = eng(); if (!r) return; r.fx9 = r.fx9 & FX9.sky ? r.fx9 & FX9_WX : FX9_MASK | (r.fx9 & FX9_WX); saveFx9(r); this.syncMenu(); });
    // v9.3: landscape, weather (independent of the sky switch), intensity and wind
    $('#v9-cl', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.sky)) return; r.fx9 ^= FX9.clouds; saveFx9(r); this.syncMenu(); });
    $('#v9-cl-amt', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[5] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    $('#v9-sh', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.terrain)) return; r.fx9 ^= FX9.shadows; saveFx9(r); this.syncMenu(); });
    $('#v9-lod', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.terrain)) return; r.fx9 ^= FX9.detail; saveFx9(r); this.syncMenu(); });
    $('#v9-veg', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.terrain)) return; r.fx9 ^= FX9.veg; saveFx9(r); this.syncMenu(); });
    $('#v9-veg-amt', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[4] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    $('#v9-vista', sheet).addEventListener('click', () => { const r = eng(); if (!r) return; r.view.vista = r.view.vista ? 0 : 1; saveFx9(r); this.syncMenu(); });
    sheet.querySelectorAll<HTMLElement>('#land9 [data-n]').forEach((b) => b.addEventListener('click', () => { const r = eng(); if (!r) return; r.landscape = Number(b.dataset.n); saveFx9(r); this.syncMenu(); }));
    sheet.querySelectorAll<HTMLElement>('#wx9 [data-w]').forEach((b) => b.addEventListener('click', () => { const r = eng(); if (!r) return; const w = Number(b.dataset.w); r.fx9 = (r.fx9 & ~FX9_WX) | (w === 1 ? FX9.rain : w === 2 ? FX9.snow : 0); saveFx9(r); this.syncMenu(); }));
    $('#wx9-amt', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[2] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    $('#wx9-wind', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[3] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    $('#fx9-ter', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.sky)) return; r.fx9 = r.fx9 & FX9.terrain ? r.fx9 & ~(FX9.terrain | FX9.ground) : r.fx9 | FX9.terrain | FX9.ground; saveFx9(r); this.syncMenu(); });
    $('#fx9-gnd', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.terrain)) return; r.fx9 ^= FX9.ground; saveFx9(r); this.syncMenu(); });
    $('#fx9s-ter', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[1] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    $('#fx9-env', sheet).addEventListener('click', () => { const r = eng(); if (!r || !(r.fx9 & FX9.sky)) return; r.fx9 ^= FX9.skyEnv; saveFx9(r); this.syncMenu(); });
    $('#fx9s-sky', sheet).addEventListener('input', (e) => { const r = eng(); if (!r) return; r.s9[0] = Number((e.target as HTMLInputElement).value) / 100; saveFx9(r); this.syncMenu(); });
    sheet.querySelectorAll<HTMLElement>('#look9 [data-l]').forEach((b) => b.addEventListener('click', () => { const r = eng(); if (!r) return; r.skyLook = Number(b.dataset.l); saveFx9(r); this.syncMenu(); }));
    for (const row of FX8_ROWS) {
      $(`#fx8-${row.bit}`, sheet).addEventListener('click', () => {
        if (this.renderer.kind !== 'engine') return;
        const r = this.renderer as EngineRenderer;
        r.fx8 ^= row.bit;
        saveFx8(r);
        this.syncMenu();
      });
      $(`#fx8s-${row.bit}`, sheet).addEventListener('input', (e) => {
        if (this.renderer.kind !== 'engine') return;
        const r = this.renderer as EngineRenderer;
        r.s8[row.idx] = Number((e.target as HTMLInputElement).value) / 100;
        saveFx8(r);
        this.syncMenu();
      });
    }
    $('#bench-btn', sheet).addEventListener('click', () => void this.runBenchmark());
    $('#bench8-btn', sheet).addEventListener('click', () => void this.runBenchmark({ effects: true }));
    $('#bench9-btn', sheet).addEventListener('click', () => void this.runBenchmark({ env9: true }));
    $('#bench10-btn', sheet).addEventListener('click', () => void this.runBenchmark({ v10: true }));
    $('#bench11-btn', sheet).addEventListener('click', () => void this.runBenchmark({ profile: true, wet11: true, settle: 1000, measure: 5000 }));
    $('#bench12-btn', sheet).addEventListener('click', () => void this.runBenchmark({ profile: true, green12: true, settle: 1000, measure: 5000 }));
    $('#upd-btn', sheet).addEventListener('click', () => void this.updateBuild());
    $('#prof8-btn', sheet).addEventListener('click', () => void this.runBenchmark({ profile: true, settle: 1000, measure: 4000 }));
    $('#soup8-btn', sheet).addEventListener('click', () => void this.runBenchmark({ profile: true, soup: true, scenes: ['replicator-soup'], settle: 1000, measure: 6000 }));
    $('#sus8-btn', sheet).addEventListener('click', () => void this.runSustained());
    $('#sus8-last', sheet).addEventListener('click', () => this.showLastSustained());
    $('#touch8-btn', sheet).addEventListener('click', () => this.startTouchTest());
    $('#touch8-last', sheet).addEventListener('click', () => this.showLastTouch());
    $('#reseed-btn', sheet).addEventListener('click', () => {
      this.loadExperiment(this.engine.experimentId, (Date.now() % 1_000_000) + 2);
      this.closeSheets();
    });
    return sheet;
  }

  openSheet(id: string): void {
    this.closeSheets();
    $('#scrim').classList.add('open');
    $('#' + id).classList.add('open');
  }
  closeSheets(): void {
    $('#scrim').classList.remove('open');
    document.querySelectorAll('.sheet.open').forEach((s) => s.classList.remove('open'));
  }

  /** v11: whether the scene on screen has the liquid layer. */
  private get wet(): boolean {
    return !!this.engine.world.ext?.fluid;
  }

  /** v13: whether the scene on screen has weather. */
  private get sky(): boolean {
    return !!this.engine.world.ext?.env;
  }

  /** v12: whether the scene on screen has plants. */
  private get green(): boolean {
    return !!this.engine.world.ext?.plants;
  }

  syncControls(): void {
    document.querySelectorAll<HTMLElement>('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tool === this.tool)));
    const wet = this.wet, green = this.green, seeding = green && this.seed !== null;
    document.querySelectorAll<HTMLElement>('[data-mat]').forEach((b) =>
      b.setAttribute('aria-pressed', String(this.tool === 'draw' && !(wet && this.pour) && !seeding && Number(b.dataset.mat) === this.mat)),
    );
    document.querySelectorAll<HTMLElement>('[data-pour]').forEach((b) => {
      const show = b.dataset.pour === 'snow' ? this.sky : wet;
      if (b.hidden === show) { b.hidden = !show; $('#mats').scrollLeft = 0; }
      b.setAttribute('aria-pressed', String(this.tool === 'draw' && wet && b.dataset.pour === this.pour));
    });
    document.querySelectorAll<HTMLElement>('[data-seed]').forEach((b) => {
      if (b.hidden === green) { b.hidden = !green; $('#mats').scrollLeft = 0; }
      b.setAttribute('aria-pressed', String(this.tool === 'draw' && seeding && Number(b.dataset.seed) === this.seed));
    });
    const play = $('#play-btn');
    play.innerHTML = this.playing ? `${ICON.pause}<span>Pause</span>` : `${ICON.play}<span>Play</span>`;
    play.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    play.classList.toggle('paused', !this.playing);
    $('#speed-btn').textContent = `${SPEEDS[this.speedIdx]}x`;
    const dot = $('.brush-dot');
    const px = 4 + this.brush * 4;
    dot.style.width = dot.style.height = `${px}px`;
    $('#brush-btn').setAttribute('aria-label', `Brush size ${this.brush}`);
    const ex = getExperiment(this.engine.experimentId);
    $('#exp-name').textContent = ex.name;
    if (this.pour === 'snow' && !this.sky) this.pour = null;
    this.syncSky();
    this.syncLife();
    document.querySelectorAll<HTMLElement>('[data-exp]').forEach((c) => c.setAttribute('aria-current', String(c.dataset.exp === ex.id)));
  }

  syncMenu(): void {
    $('#gov-btn').setAttribute('aria-checked', String(this.governor.on));
    const p = this.engine.world.params;
    document.querySelectorAll<HTMLElement>('#grav [data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === `${p.gx},${p.gy}`)));
    ($('#mut') as HTMLInputElement).value = String(p.mutation);
    $('#mut-val').textContent = `(${(p.mutation / 10).toFixed(1)}%)`;
    $('#heat-view').setAttribute('aria-checked', String(this.renderer.heatView));
    const kind = this.renderer.kind;
    const dynBtn = $('#dyn-view') as HTMLButtonElement;
    dynBtn.setAttribute('aria-checked', String(kind === 'engine' && (this.renderer as EngineRenderer).dynamics));
    dynBtn.disabled = kind !== 'engine';
    {
      const light = kind === 'engine' && (this.renderer as EngineRenderer).forceDensity === 1;
      document.querySelectorAll<HTMLButtonElement>('#mesh8 [data-m]').forEach((b) => { b.setAttribute('aria-pressed', String((b.dataset.m === 'light') === light)); b.disabled = kind !== 'engine'; });
    }
    for (const row of FX8_ROWS) {
      const r = kind === 'engine' ? (this.renderer as EngineRenderer) : null;
      const on = !!r && (r.fx8 & row.bit) !== 0;
      const sw = $(`#fx8-${row.bit}`) as HTMLButtonElement;
      sw.setAttribute('aria-checked', String(on));
      sw.disabled = !r;
      const sl = $(`#fx8s-${row.bit}`) as HTMLInputElement;
      const pct = r ? Math.round(r.s8[row.idx] * 100) : row.def;
      sl.value = String(pct);
      sl.disabled = !on;
      $(`#fx8v-${row.bit}`).textContent = on ? `${pct}%` : 'off';
    }
    {
      const r = kind === 'engine' ? (this.renderer as EngineRenderer) : null;
      const on = !!r && (r.fx9 & FX9.sky) !== 0;
      const sw = $('#fx9-sky') as HTMLButtonElement;
      sw.setAttribute('aria-checked', String(on)); sw.disabled = !r;
      const env = $('#fx9-env') as HTMLButtonElement;
      env.setAttribute('aria-checked', String(on && (r!.fx9 & FX9.skyEnv) !== 0)); env.disabled = !on;
      const sl = $('#fx9s-sky') as HTMLInputElement;
      const pct = r ? Math.round(r.s9[0] * 100) : 100;
      sl.value = String(pct); sl.disabled = !on;
      $('#fx9v-sky').textContent = on ? `${pct}%` : 'off';
      const ter = on && (r!.fx9 & FX9.terrain) !== 0;
      const tsw = $('#fx9-ter') as HTMLButtonElement;
      tsw.setAttribute('aria-checked', String(ter)); tsw.disabled = !on;
      const gsw = $('#fx9-gnd') as HTMLButtonElement;
      gsw.setAttribute('aria-checked', String(ter && (r!.fx9 & FX9.ground) !== 0)); gsw.disabled = !ter;
      const tsl = $('#fx9s-ter') as HTMLInputElement;
      const tp = r ? Math.round(r.s9[1] * 100) : 100;
      tsl.value = String(tp); tsl.disabled = !ter;
      $('#fx9v-ter').textContent = ter ? `${tp}%` : 'off';
      const clOn = on && (r!.fx9 & FX9.clouds) !== 0;
      const cls = $('#v9-cl') as HTMLButtonElement; cls.setAttribute('aria-checked', String(clOn)); cls.disabled = !on;
      const cla = $('#v9-cl-amt') as HTMLInputElement; const clp = r ? Math.round(r.s9[5] * 100) : 35; cla.value = String(clp); cla.disabled = !clOn;
      $('#cl9v').textContent = clOn ? `${clp}%` : 'off';
      const vegOn = ter && (r!.fx9 & FX9.veg) !== 0;
      const vgs = $('#v9-veg') as HTMLButtonElement; vgs.setAttribute('aria-checked', String(vegOn)); vgs.disabled = !ter;
      const vga = $('#v9-veg-amt') as HTMLInputElement; const vgp = r ? Math.round(r.s9[4] * 100) : 100; vga.value = String(vgp); vga.disabled = !vegOn;
      $('#veg9v').textContent = vegOn ? `${vgp}%` : 'off';
      const shs = $('#v9-sh') as HTMLButtonElement; shs.setAttribute('aria-checked', String(ter && (r!.fx9 & FX9.shadows) !== 0)); shs.disabled = !ter;
      const lds = $('#v9-lod') as HTMLButtonElement; lds.setAttribute('aria-checked', String(ter && (r!.fx9 & FX9.detail) !== 0)); lds.disabled = !ter;
      const vsw = $('#v9-vista') as HTMLButtonElement; vsw.setAttribute('aria-checked', String(!!r && r.view.vista === 1)); vsw.disabled = !r;
      document.querySelectorAll<HTMLButtonElement>('#land9 [data-n]').forEach((b) => { b.setAttribute('aria-pressed', String(!!r && Number(b.dataset.n) === r.landscape)); b.disabled = !ter; });
      const wx = r ? (r.fx9 & FX9.rain ? 1 : r.fx9 & FX9.snow ? 2 : 0) : 0;
      document.querySelectorAll<HTMLButtonElement>('#wx9 [data-w]').forEach((b) => { b.setAttribute('aria-pressed', String(Number(b.dataset.w) === wx)); b.disabled = !r; });
      const wa = $('#wx9-amt') as HTMLInputElement, ww = $('#wx9-wind') as HTMLInputElement;
      wa.value = String(r ? Math.round(r.s9[2] * 100) : 60); wa.disabled = !wx;
      ww.value = String(r ? Math.round(r.s9[3] * 100) : 30); ww.disabled = !wx;
      $('#wx9v').textContent = wx ? `${wa.value}%` : 'off';
      $('#wind9v').textContent = wx ? `${ww.value}%` : '';
      document.querySelectorAll<HTMLButtonElement>('#look9 [data-l]').forEach((b) => { b.setAttribute('aria-pressed', String(!!r && Number(b.dataset.l) === r.skyLook)); b.disabled = !on; });
    }
    {
      const r = kind === 'engine' ? (this.renderer as EngineRenderer) : null;
      const can = !!r && r.fx10Can;
      const all = $('#fx10-all') as HTMLButtonElement; all.setAttribute('aria-checked', String(can && r!.fx10 !== 0)); all.disabled = !can;
      const lean = !!r && r.lean10;
      document.querySelectorAll<HTMLButtonElement>('#pace10 [data-p]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.p === this.quality.pace)); b.disabled = !lean; });
      $('#fx10-note').textContent = r && !can ? 'v10 parts need Studio lighting (under v8 rendering) switched on.' : '';
      for (const row of FX10_ROWS) {
        const on = can && (r!.fx10 & row.bit) !== 0;
        const sw = $(`#fx10-${row.bit}`) as HTMLButtonElement; sw.setAttribute('aria-checked', String(on)); sw.disabled = !can;
        if (row.bit === FX10.p3 && r && !r.p3Can) { sw.setAttribute('aria-checked', 'false'); sw.disabled = true; ($(`#fx10s-${row.bit}`) as HTMLInputElement).disabled = true; $(`#fx10v-${row.bit}`).textContent = 'needs a wide-colour screen'; continue; }
        if (row.bit & FX10_RAYS && r && this.quality.mode !== 'auto' && this.quality.level < 2 && on) { if (row.idx !== undefined) $(`#fx10v-${row.bit}`).textContent = 'High and Ultra only'; continue; }
        if (row.idx === undefined) continue;
        const sl = $(`#fx10s-${row.bit}`) as HTMLInputElement, pct = r ? Math.round(r.s10[row.idx] * 100) : row.def ?? 100;
        sl.value = String(pct); sl.disabled = !on;
        $(`#fx10v-${row.bit}`).textContent = on ? `${pct}%` : row.note ? `off, ${row.note}` : 'off';
      }
    }
    ($('#bench-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#bench8-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#bench9-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#bench10-btn') as HTMLButtonElement).disabled = kind !== 'engine' || !(this.renderer as EngineRenderer).fx10Can;
    ($('#bench11-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#bench12-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    $('#bench-note').hidden = kind === 'engine';
    ($('#prof8-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#soup8-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    ($('#sus8-btn') as HTMLButtonElement).disabled = kind !== 'engine';
    const gl = kind !== 'classic';
    const active = kind === 'engine' ? 'engine' : kind === 'living' ? 'living' : kind === 'gl' ? 'enhanced' : 'classic';
    document.querySelectorAll<HTMLElement>('#rend [data-r]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.r === active)));
    document.querySelectorAll<HTMLElement>('#qual [data-q]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.q === String(this.quality.mode)));
      (b as HTMLButtonElement).disabled = !gl;
    });
    $('#gfx-note').textContent = this.rendererNote || (this.wet && (kind === 'living' || kind === 'gl') ? `This graphics mode does not draw ${this.green ? 'plants or water' : 'water'}. Use Engine or Classic. ` : '') + (gl ? `${kind === 'engine' ? 'MORPH Engine (3D)' : kind === 'living' ? 'Living matter (v3)' : 'WebGL 2 (v2)'} · ${(kind === 'engine' ? ENGINE_LEVELS : kind === 'living' ? V3_LEVELS : LEVELS)[this.quality.level].name}${kind === 'engine' && this.quality.scale < 1 ? ` ${Math.round(this.quality.scale * 100)}%` : ''}${this.quality.mode === 'auto' ? ' (auto)' : ''}${this.quality.thermal ? ' · sustained-load hold' : ''}` : 'Canvas 2D (v1 look)');
    const sw = 'serviceWorker' in navigator ? (navigator.serviceWorker.controller ? 'Available offline.' : 'Offline cache not active yet.') : 'Offline mode not supported here.';
    $('#about').textContent = `v${__APP_VERSION__} · seed ${this.engine.seed} · tick ${this.engine.world.tick} · ${sw}`;
  }

  /**
   * v8.2.15: "Sustained run (30 min)" (owner ask: the roadmap's 30-minute sustained workload). v8 as in normal use:
   * the effects and mesh as set, Auto quality running the whole time across scenes (resolution drop and shedding
   * armed), simulation at 1x. Each scene plays for one minute, all six in turn, five rounds; every scene-minute records
   * FPS, p95 frame ms, CPU ms, the quality Auto held at its end, Auto steps and any sustained-load hold. Progress is
   * saved after every scene-minute, so if Safari stops or reloads the page the run up to that minute can still be read
   * (Last sustained run). The screen is kept awake where the browser allows it.
   */
  async runSustained(opts: { rounds?: number; perSceneMs?: number } = {}): Promise<string> {
    if (this.bench || this.renderer.kind !== 'engine' || this.replay) return '';
    const rounds = opts.rounds ?? 5, per = opts.perSceneMs ?? 60000;
    await this.autosave();
    this.closeSheets();
    const r = this.renderer as EngineRenderer;
    const saved = { engine: this.engine, playing: this.playing, speedIdx: this.speedIdx, mode: this.quality.mode };
    const bench: { rec: number[] | null; work: number[] | null; stop: boolean } = (this.bench = { rec: null, work: null, stop: false });
    const ov = $('#bench-ov');
    const title = ov.querySelector('p');
    const oldTitle = title?.textContent ?? '';
    if (title) title.textContent = 'Sustained run';
    ov.classList.add('on');
    $('#bench-stop').onclick = () => { bench.stop = true; };
    const sleep = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));
    // keep the screen awake (iOS 16.4+ Safari); re-request after the page comes back
    let lock: { release(): Promise<void> } | null = null;
    let wake = 'not supported';
    const wl = (navigator as unknown as { wakeLock?: { request(t: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock;
    const getLock = async () => { if (!wl) return; try { lock = await wl.request('screen'); wake = 'on'; } catch { wake = 'refused'; } };
    await getLock();
    let hiddenMs = 0, hiddenAt = 0, lost = 0;
    const onVis = () => {
      if (document.visibilityState === 'hidden') hiddenAt = performance.now();
      else { if (hiddenAt) hiddenMs += performance.now() - hiddenAt; hiddenAt = 0; void getLock(); }
    };
    const onLost = () => { lost++; };
    document.addEventListener('visibilitychange', onVis);
    r.canvas.addEventListener('webglcontextlost', onLost);
    type Cell = { round: number; id: string; name: string; fps: number; p95: number; work: number; level: string; steps: number; hold: boolean; hidden: boolean };
    const run = { v: __APP_VERSION__, started: new Date().toISOString(), done: false, stopped: false, rounds, perSceneMs: per, fx: r.fx8, fx9: r.fx9, vista: r.view.vista, mesh: r.forceDensity === 1 ? 'Light' : 'Fine', ua: navigator.userAgent, wake, lost: 0, cells: [] as Cell[], saved: '' };
    const store = () => { run.saved = new Date().toISOString(); run.wake = wake; run.lost = lost; try { localStorage.setItem(SUSTAIN_KEY, JSON.stringify(run)); } catch { /* storage full or blocked: the run still reports at the end */ } };
    store();
    this.quality.setMode('auto', performance.now());
    const t0 = performance.now();
    try {
      outer: for (let round = 1; round <= rounds; round++) {
        for (const ex of EXPERIMENTS) {
          if (bench.stop) break outer;
          const left = Math.ceil(((rounds - round) * EXPERIMENTS.length + EXPERIMENTS.length - EXPERIMENTS.indexOf(ex)) * per / 60000);
          $('#bench-msg').textContent = `Round ${round}/${rounds} · ${ex.name} · about ${left} min left`;
          this.engine = new Engine(ex.id, 1);
          for (let i = 0; i < 300; i++) this.engine.tick();
          r.snap();
          this.renderer.view.camera.reset(true);
          this.acc = 0;
          this.playing = true;
          this.speedIdx = SPEEDS.indexOf(1);
          const steps0 = this.quality.changeCount, hid0 = hiddenMs;
          await sleep(1000); // scene load and first frames are not part of the minute
          bench.rec = []; bench.work = [];
          const end = performance.now() + per - 1000;
          while (performance.now() < end && !bench.stop) await sleep(250);
          const rec = bench.rec.slice(1), work = bench.work.slice(1);
          bench.rec = bench.work = null;
          const sum = rec.reduce((a, b) => a + b, 0), sorted = rec.slice().sort((a, b) => a - b);
          run.cells.push({
            round, id: ex.id, name: ex.name,
            fps: rec.length ? (rec.length * 1000) / sum : 0,
            p95: sorted[Math.floor(sorted.length * 0.95)] ?? 0,
            work: work.length ? work.reduce((a, b) => a + b, 0) / work.length : 0,
            level: `${ENGINE_LEVELS[this.quality.level].name}${this.quality.scale < 1 ? ` ${Math.round(this.quality.scale * 100)}%` : ''}`,
            steps: this.quality.changeCount - steps0,
            hold: this.quality.thermal,
            hidden: hiddenMs > hid0 || !!hiddenAt,
          });
          store();
        }
      }
      run.done = !bench.stop;
      run.stopped = bench.stop;
      store();
    } finally {
      document.removeEventListener('visibilitychange', onVis);
      r.canvas.removeEventListener('webglcontextlost', onLost);
      if (lock) void (lock as { release(): Promise<void> }).release().catch(() => undefined);
      this.engine = saved.engine;
      this.quality.setMode(saved.mode, performance.now());
      this.playing = saved.playing;
      this.speedIdx = saved.speedIdx;
      r.snap();
      this.renderer.view.camera.reset(true);
      this.acc = 0;
      this.bench = null;
      if (title) title.textContent = oldTitle;
      ov.classList.remove('on');
      this.syncControls();
      this.syncMenu();
    }
    const text = sustainedText(run, (performance.now() - t0) / 60000);
    $('#bench-out').textContent = text;
    this.openSheet('bench-sheet');
    return text;
  }

  /** v8.2.15-rc.1: start the touch test (Draw tool, the current scene and settings as they are). */
  startTouchTest(): void {
    this.closeSheets();
    this.tt = { taps: [], cur: null, prevTool: this.tool, t0: performance.now(), frames: 0 };
    this.tool = 'draw';
    this.syncControls();
    this.toast(`Touch test: tap the plate ${TOUCH_TAPS} times with one finger, about a second apart`, 'ok', 5000);
  }

  private touchFrame(now: number): void {
    const t = this.tt;
    if (!t) return;
    t.frames++;
    const c = t.cur;
    if (c) {
      if (c.visArmed && Number.isNaN(c.vis)) c.vis = now - c.down;
      if (c.matArmed && Number.isNaN(c.mat)) c.mat = now - c.down;
      if (!Number.isNaN(c.vis) && !Number.isNaN(c.mat)) { t.taps.push(c); t.cur = null; }
      else if (now - c.down > 1500) t.cur = null; // no matter placed (pinch, off the plate): not counted
    }
    if (t.taps.length >= TOUCH_TAPS) this.finishTouchTest(now);
  }

  private finishTouchTest(now: number): void {
    const t = this.tt;
    if (!t) return;
    this.tt = null;
    this.tool = t.prevTool;
    this.syncControls();
    const fps = t.frames / Math.max(0.001, (now - t.t0) / 1000);
    const run = { v: __APP_VERSION__, at: new Date().toISOString(), ua: navigator.userAgent, scene: getExperiment(this.engine.experimentId).name,
      quality: `${this.quality.mode === 'auto' ? 'Auto' : 'fixed'} ${ENGINE_LEVELS[this.quality.level].name}${this.quality.scale < 1 ? ` ${Math.round(this.quality.scale * 100)}%` : ''}`,
      fx: this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer).fx8 : 0, fx9: this.renderer.kind === 'engine' ? (this.renderer as EngineRenderer).fx9 : 0, mesh: this.renderer.kind === 'engine' && (this.renderer as EngineRenderer).forceDensity === 1 ? 'Light' : 'Fine', fps, vis: t.taps.map((x) => x.vis), mat: t.taps.map((x) => x.mat) };
    try { localStorage.setItem(TOUCH_KEY, JSON.stringify(run)); } catch { /* storage blocked: still shown */ }
    this.showTouch(run);
  }

  private showTouch(run: { v: string; at: string; ua: string; scene: string; quality: string; fx: number; fx9?: number; mesh: string; fps: number; vis: number[]; mat: number[] }): string {
    const pct = nearestRank; // v9.1: nearest rank (v8 printed the largest tap as "p95")
    const line = (a: number[]) => `p50 ${pct(a, 0.5).toFixed(0)} ms, p95 ${pct(a, 0.95).toFixed(0)} ms, max ${Math.max(...a).toFixed(0)} ms; ${a.filter((x) => x >= 100).length} of ${a.length} at 100 ms or more`;
    const text = [
      `MORPH v${run.v} touch test ${run.at.slice(0, 16).replace('T', ' ')} UTC`,
      `Device: ${run.ua.replace(/^Mozilla\/5\.0 /, '')}`,
      `${run.scene}, ${run.quality}, v8 effects ${run.fx}${run.fx9 !== undefined ? `, v9 environment ${run.fx9}` : ''}, surface mesh ${run.mesh}; ${run.vis.length} taps; ${run.fps.toFixed(1)} fps during the test`,
      `First visual response (the dent under the finger): ${line(run.vis)}`,
      `Matter appears (placed by the simulation):        ${line(run.mat)}`,
      'Each time runs from the touch event to the start of the display refresh that shows it; the display may add up to one more refresh (about 17 ms) that the page cannot see.',
      `Matter waits up to ${PINCH_GRACE_MS} ms after a finger lands so that a two-finger pinch never leaves a dab; lifting the finger sooner places it at once.`,
      `Per tap, visual / matter ms: ${run.vis.map((v, i) => `${v.toFixed(0)}/${run.mat[i].toFixed(0)}`).join(' ')}`,
    ].join('\n');
    $('#bench-out').textContent = text;
    this.openSheet('bench-sheet');
    return text;
  }

  /** v8.2.15-rc.1: the last touch test on this device. */
  showLastTouch(): string {
    try {
      const raw = localStorage.getItem(TOUCH_KEY);
      if (raw) { this.closeSheets(); return this.showTouch(JSON.parse(raw)); }
    } catch { /* fall through */ }
    this.closeSheets();
    const text = 'No touch test has been saved on this device yet.';
    $('#bench-out').textContent = text;
    this.openSheet('bench-sheet');
    return text;
  }

  /** v8.2.15: the last sustained run's results, complete or as far as it got (also after Safari stopped the page). */
  showLastSustained(): string {
    let text = 'No sustained run has been saved on this device yet.';
    try {
      const raw = localStorage.getItem(SUSTAIN_KEY);
      if (raw) text = sustainedText(JSON.parse(raw));
    } catch { text = 'The saved sustained run could not be read.'; }
    this.closeSheets();
    $('#bench-out').textContent = text;
    this.openSheet('bench-sheet');
    return text;
  }

  /**
   * v8.2.12: "Update to latest build" (owner ask): fetch this address's newest service worker and, once it serves a
   * newer build, reload into it, so a new version needs no close-and-reopen. Only this page's own worker and scope are
   * touched. The session is autosaved first and resumes after the reload, as on any reload.
   */
  async updateBuild(): Promise<void> {
    const btn = $('#upd-btn') as HTMLButtonElement;
    if (btn.disabled || this.bench) return;
    const swc = 'serviceWorker' in navigator ? navigator.serviceWorker : null;
    const reg = swc ? await swc.getRegistration('./').catch(() => undefined) : undefined;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Checking for a newer build…';
    try {
      await this.autosave();
      if (!swc || !reg) { location.reload(); return; }
      const checked = await reg.update().then(() => true, () => false);
      const next = reg.installing || reg.waiting;
      if (next) {
        btn.textContent = 'Getting the newer build…';
        // the worker activates itself once its files are cached (skipWaiting + clients.claim)
        await new Promise<void>((res) => {
          const t = setTimeout(res, 30000);
          swc.addEventListener('controllerchange', () => { clearTimeout(t); res(); }, { once: true });
        });
      }
      // the build this page runs against the one its worker now serves (also catches a build that was fetched in the
      // background earlier, which the page only picks up on its next load)
      const mine = document.querySelector<HTMLScriptElement>('script[type="module"][src*="assets/index-"]')?.src.split('/').pop() ?? '';
      const html = await fetch('./index.html', { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).catch(() => '');
      const served = /assets\/(index-[^"']+\.js)/.exec(html)?.[1] ?? '';
      if (served && mine && served !== mine) { btn.textContent = 'Reloading…'; location.reload(); return; }
      if (checked) this.toast(`Already on the latest build (v${__APP_VERSION__}).`, 'ok', 3200);
      else this.toast(`Couldn't check for a newer build just now (offline?). Still on v${__APP_VERSION__}.`, 'err', 3600);
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  }

  /** v15: two starts in a row did not come far. Nothing was lost; the person says how to go on. */
  showSafe(): void {
    const sheet = $('#safe-sheet');
    if (!sheet.dataset.bound) {
      sheet.dataset.bound = '1';
      $('#safe-go', sheet).addEventListener('click', () => { writePref(PREF_BOOT15, ''); void this.resume().then((ok) => { this.closeSheets(); if (!ok) this.toast('No autosave could be read. This is a fresh world.'); }); });
      $('#safe-full', sheet).addEventListener('click', () => { writePref(PREF_BOOT15, ''); location.reload(); });
      $('#safe-new', sheet).addEventListener('click', () => { writePref(PREF_BOOT15, ''); this.closeSheets(); });
    }
    this.openSheet('safe-sheet');
  }

  toast(msg: string, kind: '' | 'ok' | 'err' = '', ms = 2600): void {
    const t = $('#toast');
    t.textContent = msg;
    t.className = `toast show ${kind}`;
    clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => t.classList.remove('show'), ms);
  }

  // ---------- experiments & saves ----------
  loadExperiment(id: string, seed: number): void {
    this.replay = null;
    $('#replay-banner').classList.remove('on');
    this.engine.reset(id, seed);
    (this.renderer as Partial<GLRenderer>).snap?.();
    this.acc = 0;
    this.dirty = true;
    this.syncControls();
    this.toast(getExperiment(id).hint, '', 3600);
  }

  private currentSaveBytes(): Promise<Uint8Array> {
    const e = this.engine;
    return encodeSave({ ...makeSave(getExperiment(e.experimentId).name, e.experimentId, e.seed, e.world, e.base, e.log), ...(e.experimentId === CUSTOM && this.recipe ? { scene: this.recipe } : {}) });
  }

  private autoSaved = '';
  /** v10.10: remember where Auto settled in each scene (this build only: another build costs differently). */
  private saveAuto10(): void {
    if (this.bench) return;
    const t = JSON.stringify({ v: __APP_VERSION__, m: Object.fromEntries([...this.quality.mem10].map(([k, x]) => [k, x.step])) });
    if (t !== this.autoSaved && this.quality.mem10.size) { this.autoSaved = t; writePref(PREF_AUTO10, t); }
  }

  async autosave(): Promise<void> {
    this.saveAuto10();
    if (!this.dirty || this.replay || this.bench || this.editor.on) return;
    this.dirty = false;
    try {
      const bytes = await this.currentSaveBytes();
      await putAutosave({
        id: 'autosave',
        name: 'Autosave',
        createdAt: new Date().toISOString(),
        experimentId: this.engine.experimentId,
        tick: this.engine.world.tick,
        bytes,
      });
    } catch (err) {
      this.dirty = true;
      console.warn('autosave failed', err);
    }
  }

  async saveSlot(): Promise<void> {
    try {
      const bytes = await this.currentSaveBytes();
      const id = `slot-${Date.now()}`;
      const ex = getExperiment(this.engine.experimentId);
      await putSave({ id, name: ex.name, createdAt: new Date().toISOString(), experimentId: ex.id, tick: this.engine.world.tick, bytes });
      void requestPersistence();
      this.toast(`Saved ${ex.name} at tick ${this.engine.world.tick}`, 'ok');
      await this.refreshSlots();
    } catch (err) {
      this.toast(`Save failed: ${(err as Error).message}`, 'err', 4000);
    }
  }

  /** The picture takes the world as it is, without easing into it. */
  snap(): void { (this.renderer as Partial<GLRenderer>).snap?.(); this.acc = 0; }
  /** v15: the scene of one's own that is open, if one is. */
  recipe: Recipe | null = null;
  useRecipe(r: Recipe | null): void {
    this.recipe = r;
    if (r) setCustom(r.name, (seed) => buildRecipe(r, seed, (id, sd) => getExperiment(hasExperiment(id) && id !== CUSTOM ? id : EXPERIMENTS[0].id).build(sd)));
  }
  /** Takes over what a save or file held. */
  private adopt(s: Awaited<ReturnType<typeof decodeSave>>): void {
    const own = s.experimentId === CUSTOM ? checkRecipe(s.scene) : null;
    if (s.experimentId === CUSTOM) this.useRecipe(own ?? { v: 1, name: s.name || 'My scene', seed: s.seed, layers: 0, base: '', gx: 0, gy: 1, ambient: 0.2, mutation: 0, ops: [] });
    this.engine = Engine.fromWorlds(hasExperiment(s.experimentId) ? s.experimentId : EXPERIMENTS[0].id, s.seed, s.current, s.base, s.log);
    (this.renderer as Partial<GLRenderer>).snap?.();
    this.replay = null; this.acc = 0;
  }
  /** v15: the world and its record as one file, through the share sheet or as a download. */
  async exportFile(): Promise<void> {
    try {
      const e = this.engine, name = fileName(getExperiment(e.experimentId).name, e.world.tick), how = await giveFile(await this.currentSaveBytes(), name);
      if (how !== 'cancelled') this.toast(how === 'shared' ? 'Shared' : `Saved as ${name}`, 'ok', 3200);
    } catch (err) { this.toast(`Could not make the file: ${(err as Error).message}`, 'err', 4000); }
  }
  /** v15: a file from anywhere. It is checked whole before the running world is touched, and that world is saved first. */
  async importFile(f: File): Promise<boolean> {
    try {
      const s = await readWorldFile(new Uint8Array(await f.arrayBuffer()));
      if (this.dirty) { const e = this.engine, x = getExperiment(e.experimentId); await putSave({ id: `slot-${Date.now()}`, name: `${x.name}, before opening a file`, createdAt: new Date().toISOString(), experimentId: x.id, tick: e.world.tick, bytes: await this.currentSaveBytes() }); }
      this.adopt(s); this.dirty = true;
      this.syncControls(); this.closeSheets();
      this.toast(`Opened ${s.name} at tick ${s.current.tick}`, 'ok');
      return true;
    } catch (err) { this.toast((err as Error).message || 'Could not open this file', 'err', 5000); return false; }
  }

  /** v15: the newest autosave that can be read. One that cannot is set aside and the one before it is tried. */
  async resume(): Promise<boolean> {
    for (const id of AUTOS) {
      const rec = await getSave(id).catch(() => undefined);
      if (!rec) continue;
      if (whole(rec) && (await this.loadSlot(id, true))) { if (id !== AUTOS[0]) this.toast('The last autosave could not be read. This is the one before it.', '', 5000); return true; }
      await setAside(id).catch(() => 0);
    }
    return false;
  }

  async loadSlot(id: string, quiet = false): Promise<boolean> {
    try {
      const rec = await getSave(id);
      if (!rec) throw new Error('Save not found');
      if (!whole(rec)) throw new Error('this save was damaged in storage');
      const s = await decodeSave(rec.bytes);
      getExperiment(s.experimentId);
      this.adopt(s);
      this.syncControls();
      if (!quiet) {
        this.toast(`Loaded ${s.name} · tick ${s.current.tick}`, 'ok');
        this.closeSheets();
      }
      return true;
    } catch (err) {
      if (!quiet) this.toast(`Could not load: ${(err as Error).message}`, 'err', 4000);
      return false;
    }
  }

  async refreshSlots(): Promise<void> {
    const box = $('#slots');
    let saves: SaveMeta[] = [];
    try {
      saves = await listSaves();
    } catch {
      box.innerHTML = '<p class="muted">Storage is unavailable in this browser mode.</p>';
      return;
    }
    box.innerHTML = saves.length ? '' : '<p class="muted">No saves yet.</p>';
    for (const s of saves) {
      if (s.id.startsWith('scene-')) continue;
      const when = new Date(s.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      const row = h(`<div class="slot" data-slot="${s.id}"><div class="meta"><div class="n"></div><div class="s"></div></div>
        <button class="btn" data-act="load">Load</button>${s.id === 'autosave' ? '' : '<button class="btn del" data-act="del" aria-label="Delete save">✕</button>'}</div>`);
      $('.n', row).textContent = s.name;
      $('.s', row).textContent = `${when} · tick ${s.tick} · ${(s.size / 1024).toFixed(0)} KB`;
      row.addEventListener('click', async (e) => {
        const act = (e.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
        if (!act) return;
        if (act.dataset.act === 'load') await this.loadSlot(s.id);
        else {
          await deleteSave(s.id);
          await this.refreshSlots();
        }
      });
      box.append(row);
    }
  }

  // ---------- deterministic replay ----------
  startReplay(): void {
    this.engine.flush();
    const e = this.engine;
    if (e.world.tick === e.base.tick) {
      this.toast('Nothing to replay yet.');
      return;
    }
    const world = cloneWorld(e.base);
    copyInto(world, e.base);
    this.replay = { world, log: e.log.slice(), li: 0, target: e.world.tick, expectHash: e.hash() };
    while (this.replay.li < this.replay.log.length && this.replay.log[this.replay.li].t < world.tick) this.replay.li++;
    $('#replay-banner').classList.add('on');
  }

  private advanceReplay(steps: number): void {
    const r = this.replay;
    if (!r) return;
    for (let k = 0; k < steps && r.world.tick < r.target; k++) {
      while (r.li < r.log.length && r.log[r.li].t === r.world.tick) applyInput(r.world, r.log[r.li++]);
      step(r.world);
    }
    $('#replay-banner').textContent = `Replaying ${r.world.tick} / ${r.target}`;
    if (r.world.tick >= r.target) {
      while (r.li < r.log.length && r.log[r.li].t === r.world.tick) applyInput(r.world, r.log[r.li++]);
      const got = hashWorld(r.world);
      const ok = got === r.expectHash;
      this.replay = null;
      $('#replay-banner').classList.remove('on');
      (window as unknown as { __morphLastReplay: unknown }).__morphLastReplay = { ok, got, expected: r.expectHash, tick: r.target };
      this.toast(ok ? `Replay matched exactly (hash ${got})` : `Replay mismatch: ${got} ≠ ${r.expectHash}`, ok ? 'ok' : 'err', 4200);
    }
  }

  // ---------- input ----------
  private bindCanvas(canvas: HTMLCanvasElement): void {
    const local = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const gestureInfo = () => {
      const pts = [...this.touches.values()];
      const a = pts[0];
      const b = pts[1];
      return { cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, d: Math.max(8, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    const commit = (id: number) => {
      const ps = this.pendingStroke;
      if (!ps || ps.id !== id) return;
      clearTimeout(ps.timer);
      this.pendingStroke = null;
      if (this.replay || this.gestureLock) return;
      this.strokeCount++;
      this.pointers.set(id, ps.c);
      this.brushAt(ps.c.x, ps.c.y, 0, 0);
    };
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      this.touches.set(e.pointerId, local(e));
      if (this.touches.size >= 2) {
        // two fingers: pinch-zoom / pan, never draw (the first finger's stroke is still pending)
        if (this.pendingStroke) clearTimeout(this.pendingStroke.timer);
        this.pendingStroke = null;
        this.pointers.clear();
        this.gestureLock = true;
        if (this.tt) this.tt.cur = null;
        this.renderer.setTouch(0, 0, false);
        this.gesture = gestureInfo();
        return;
      }
      if (this.replay || this.gestureLock) return;
      const p = local(e);
      const c = this.renderer.view.toCell(p.x, p.y);
      if (!c) return;
      const g = this.renderer.view.toGrid(p.x, p.y);
      this.renderer.setTouch(g.x, g.y, true);
      this.noteInput(e);
      if (this.tt) this.tt.cur = { down: e.timeStamp || performance.now(), visArmed: false, vis: NaN, matQueued: false, matArmed: false, mat: NaN };
      if (e.pointerType !== 'touch') {
        this.strokeCount++;
        this.pointers.set(e.pointerId, c);
        this.brushAt(c.x, c.y, 0, 0);
        return;
      }
      // Touch: wait briefly for a second finger before committing to a stroke, so a pinch never
      // leaves a dab of matter where the first finger landed.
      const id = e.pointerId;
      this.pendingStroke = { id, c, timer: window.setTimeout(() => commit(id), PINCH_GRACE_MS) };
    });
    canvas.addEventListener('pointermove', (e) => {
      if (this.touches.has(e.pointerId)) this.touches.set(e.pointerId, local(e));
      if (this.gesture && this.touches.size >= 2) {
        e.preventDefault();
        const g = gestureInfo();
        const cam = this.renderer.view.camera;
        const at = this.renderer.view.toGrid(this.gesture.cx, this.gesture.cy);
        cam.zoomAt(g.d / this.gesture.d, at.x, at.y, true);
        const s = this.renderer.view.rect.scale;
        cam.pan((g.cx - this.gesture.cx) / s, (g.cy - this.gesture.cy) / s, true);
        this.gesture = g;
        return;
      }
      if (this.pendingStroke?.id === e.pointerId) {
        const p0 = local(e);
        const c0 = this.renderer.view.toCell(p0.x, p0.y);
        const ps = this.pendingStroke.c;
        if (c0 && (c0.x !== ps.x || c0.y !== ps.y)) commit(e.pointerId); // moved: it is a stroke
      }
      const prev = this.pointers.get(e.pointerId);
      if (!prev || this.replay) return;
      e.preventDefault();
      const p = local(e);
      const gp = this.renderer.view.toGrid(p.x, p.y);
      this.renderer.setTouch(gp.x, gp.y, true);
      this.noteInput(e);
      const c = this.renderer.view.toCell(p.x, p.y);
      if (!c) return;
      const dx = c.x - prev.x;
      const dy = c.y - prev.y;
      const dist = Math.max(Math.abs(dx), Math.abs(dy));
      if (dist === 0) return;
      const stepLen = Math.max(1, Math.floor(this.brush / 2));
      const n = Math.ceil(dist / stepLen);
      for (let k = 1; k <= n; k++) {
        this.brushAt(Math.round(prev.x + (dx * k) / n), Math.round(prev.y + (dy * k) / n), dx, dy);
      }
      this.pointers.set(e.pointerId, c);
    });
    const end = (e: PointerEvent) => {
      if (e.type === 'pointerup') commit(e.pointerId); // a quick tap still places matter
      if (e.type === 'pointerup' && this.editor.on && this.pointers.has(e.pointerId)) { const p = local(e), c = this.renderer.view.toCell(p.x, p.y); if (c) this.editor.move(c.x, c.y); } // v15: the last place of a fast finger
      else if (this.pendingStroke?.id === e.pointerId) {
        clearTimeout(this.pendingStroke.timer);
        this.pendingStroke = null;
      }
      this.pointers.delete(e.pointerId);
      this.touches.delete(e.pointerId);
      if (this.touches.size < 2) this.gesture = null;
      if (this.touches.size === 0) this.gestureLock = false;
      if (this.editor.on && this.pointers.size === 0) this.editor.end();
      if (this.pointers.size === 0) this.renderer.setTouch(0, 0, false);
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const b = canvas.getBoundingClientRect();
        const at = this.renderer.view.toGrid(e.clientX - b.left, e.clientY - b.top);
        this.renderer.view.camera.zoomAt(Math.exp(-e.deltaY * 0.0015), at.x, at.y);
      },
      { passive: false },
    );
    document.addEventListener('gesturestart', (e) => e.preventDefault());
  }

  brushAt(x: number, y: number, dx: number, dy: number): void {
    if (this.editor.on) { this.editor.move(x, y); return; }
    if (this.tool === 'push' && dx === 0 && dy === 0) return;
    if (this.tool === 'draw' && this.seed !== null && this.green) {
      const l = this.sown;
      if (l && (dx !== 0 || dy !== 0) && Math.max(Math.abs(x - l.x), Math.abs(y - l.y)) < SEED_GAP) return;
      this.sown = { x, y };
      const p = this.engine.world.ext!.plants!;
      if (p.st.every((v) => v !== PS.NONE)) { this.toast(`No room for more: ${MAX_PLANTS} plants and seeds is the most a scene holds`); return; }
      this.engine.queue({ k: 'sow', kin: this.seed, x, y });
      this.dirty = true;
      if (this.tt?.cur) this.tt.cur.matQueued = true;
      return;
    }
    if (this.tool === 'draw' && this.pour && this.wet) {
      this.engine.queue({ k: 'pour', what: this.pour, x, y, r: this.brush - 1 });
      this.dirty = true;
      if (this.tt?.cur) this.tt.cur.matQueued = true;
      return;
    }
    const gene = this.mat === M.CRYSTAL ? this.strokeCount & 3 : this.mat === M.REPLICATOR ? 2 : 0;
    this.engine.queue({ k: 'brush', tool: this.tool, mat: this.tool === 'draw' ? this.mat : undefined, gene, x, y, r: this.brush - 1, dx: Math.sign(dx), dy: Math.sign(dy) });
    this.dirty = true;
    if (this.tt?.cur) this.tt.cur.matQueued = true;
  }

  // ---------- loop ----------
  /** v10.10: installed on an iPhone, iOS can report a page shorter than the screen by exactly the status bar, which leaves an empty
   *  strip under the page (owner's screenshots, Dec 26). There the page is made as tall as the screen. Returns the pixels added. */
  private fixInstalledHeight(): number {
    const st = document.documentElement.style;
    const installed = (navigator as unknown as { standalone?: boolean }).standalone === true || (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches);
    const sat = $('#sat-probe').getBoundingClientRect().height;
    const portrait = window.innerHeight > window.innerWidth, short = (portrait ? Math.max(screen.width, screen.height) : 0) - window.innerHeight;
    const add = installed && portrait && sat > 0 && Math.abs(short - sat) <= 2 ? short : 0;
    if (add) st.setProperty('--add-h', `${add}px`); else st.removeProperty('--add-h');
    return add;
  }

  onResize(): void {
    const vv = window.visualViewport;
    const w = Math.round(vv?.width ?? window.innerWidth);
    const hh = Math.round(vv?.height ?? window.innerHeight) + this.fixInstalledHeight();
    const top = $('.hud-top').getBoundingClientRect().bottom - 4;
    const dock = $('#dock').getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    if (this.renderer.kind === 'engine') {
      const er = this.renderer as EngineRenderer, a = $('#mats').getBoundingClientRect(), b = $('.transport').getBoundingClientRect();
      // only where the bars span the screen (on a tablet they are a column in the middle, and the land shows beside them)
      const on = !this.immersive && dock.top >= hh / 2 && a.width > w * 0.9;
      er.dockTop = on ? a.top : 0; er.dockEnd = on ? b.bottom : 0;
    }
    if (this.immersive) {
      this.renderer.resize(w, hh, dpr, 0, 0);
    } else if (dock.top < hh / 2) {
      // landscape: the dock is a column on the right
      const probe = $('#safe-probe').getBoundingClientRect(); // width = left inset, height = bottom inset
      this.renderer.resize(w, hh, dpr, Math.max(0, top), probe.height + 4, Math.max(0, w - dock.left + 2), probe.width);
    } else {
      this.renderer.resize(w, hh, dpr, Math.max(0, top), Math.max(0, hh - dock.top + 2));
    }
  }

  private qKey = '';
  private qTick = 0;
  private rested = false;
  frame = (now: number): void => {
    // v10.10 even 30: every second display refresh is let pass, so frames come at one steady interval
    if (this.quality.capped && this.last && now - this.last < 26) { requestAnimationFrame(this.frame); return; }
    // v15: a world that stands still, with no finger near it, is drawn one frame in six
    if (this.governor.rests({ now, playing: this.playing || !!this.replay || !!this.bench || !!this.tt || this.editor.on, busy: now - this.stirred < 1500 || this.renderer.view.camera.moving })) { this.rested = true; requestAnimationFrame(this.frame); return; }
    {
      const e = this.engine, key = e.experimentId;
      if (key !== this.qKey || e.world.tick < this.qTick) { this.qKey = key; this.quality.newScene(key, now); this.governor.newScene(now); }
      this.qTick = e.world.tick;
    }
    this.ran++;
    const rest = this.rested; this.rested = false;
    const dt = this.last && !rest ? Math.min(now - this.last, 250) : TICK_MS;
    this.last = now;
    if (this.drawnInputTs) {
      this.touchLat.push(now - this.drawnInputTs);
      if (this.touchLat.length > 300) this.touchLat.shift();
      this.drawnInputTs = 0;
    }
    if (this.tt) this.touchFrame(now);
    this.frameTimes.push(dt);
    if (this.bench?.rec) this.bench.rec.push(dt);
    if (this.frameTimes.length > 240) this.frameTimes.shift();
    if (this.dbgIdle) {
      this.dbgFrame?.(dt, 0);
      requestAnimationFrame(this.frame);
      return;
    }
    const t0 = performance.now();
    let n = 0;
    if (this.replay) {
      this.advanceReplay(Math.max(1, SPEEDS[this.speedIdx] * 4));
    } else if (this.playing) {
      this.acc += dt * SPEEDS[this.speedIdx] * (this.bench ? 1 : this.governor.speed);
      while (this.acc >= TICK_MS && n < MAX_STEPS_PER_FRAME) {
        this.engine.tick();
        this.acc -= TICK_MS;
        n++;
      }
      if (n === MAX_STEPS_PER_FRAME) this.acc = 0; // drop backlog instead of spiralling
      if (n > 0) this.dirty = true;
    } else {
      this.engine.flush();
    }
    const t1 = performance.now();
    const cam = this.renderer.view.camera;
    cam.update(dt);
    const zr = $('#zoom-reset');
    if (zr.hidden === cam.isZoomed) zr.hidden = !cam.isZoomed;
    if (!rest && this.quality.sample(dt, now)) this.syncMenu();
    this.renderer.draw(this.replay ? this.replay.world : this.engine.world, now, dt);
    this.syncOpen(now);
    if (this.inputTs) { this.drawnInputTs = this.inputTs; this.inputTs = 0; }
    const tc = this.tt?.cur;
    if (tc) {
      tc.visArmed = true;
      // the matter is drawn once the simulation has taken the queued stroke (it does so before this frame's draw)
      if (tc.matQueued && (this.engine as unknown as { pending: unknown[] }).pending.length === 0) tc.matArmed = true;
    }
    const t2 = performance.now();
    this.stepMs = this.stepMs * 0.9 + (t1 - t0) * 0.1;
    this.drawMs = this.drawMs * 0.9 + (t2 - t1) * 0.1;
    if (this.bench?.work) this.bench.work.push(t2 - t0);
    if (!this.bench && !this.replay && this.governor.beat({ now, dt, simMs: t1 - t0, ticks: n, drawMs: t2 - t1, playing: this.playing, busy: false, capped: this.quality.capped }) && this.governor.changes < 2) this.toast('This world is heavy for the phone. Time runs a little slower so it stays smooth.', '', 4200);
    this.dbgFrame?.(dt, t2 - t0, now, t0, n);
    this.fps = this.fps * 0.95 + (1000 / Math.max(dt, 1)) * 0.05;
    if ((this.engine.world.tick & 15) === 0 || !this.playing) {
      if (this.sky) this.syncSky();
      if (this.engine.world.ext?.life) this.syncLife();
      // v10.10: with v10 parts on, the box shows the quality and the rate and never changes size; the tick is in the menu
      const lean = this.renderer.kind === 'engine' && (this.renderer as EngineRenderer).lean10, gl = this.renderer.kind !== 'classic';
      if (document.body.classList.contains('lean') !== lean) document.body.classList.toggle('lean', lean); // v10.10: bars without live blur (it reread the picture behind them on every frame)
      const q = `${this.quality.current.name}${this.quality.scale < 1 ? ` ${Math.round(this.quality.scale * 100)}%` : ''}`;
      $('#st-a').textContent = (lean ? q : `tick ${this.engine.world.tick}`) + (this.governor.speed < 1 ? ` ·${Math.round(this.governor.speed * 100)}%` : '');
      $('#st-b').textContent = gl && !lean ? `${this.fps.toFixed(0)} fps · ${q}` : `${this.fps.toFixed(0)} fps`;
    }
    requestAnimationFrame(this.frame);
  };

  start(): void {
    // The shell is a fixed full-screen layout: nothing should ever scroll it (a programmatic
    // scrollIntoView can scroll an overflow:hidden body and slide the controls over the grid).
    const pin = (el: Element) => el.addEventListener('scroll', () => { if (el.scrollTop || el.scrollLeft) el.scrollTo(0, 0); }, { passive: true });
    pin(document.documentElement);
    pin(document.body);
    pin(this.root);
    window.addEventListener('scroll', () => { if (window.scrollX || window.scrollY) window.scrollTo(0, 0); }, { passive: true });
    requestAnimationFrame(this.frame);
  }

  /**
   * v7 benchmark: every experiment three times, the v6 engine path and the v7 path at fixed High quality (same
   * scene, same look) and the v7 path under automatic quality, 1.5 s settle (3 s for auto) then 6 s measured while
   * the sim plays at 1x. The
   * person's own session is put aside and restored afterwards; autosave is held while it runs.
   */
  async runBenchmark(opts: { settle?: number; measure?: number; scenes?: string[]; effects?: boolean; profile?: boolean; soup?: boolean; env9?: boolean; v10?: boolean; wet11?: boolean; green12?: boolean } = {}): Promise<string> {
    // v9.2: the environment benchmark runs like the v8 effects benchmark (mirrored repeats, warm-up, held shedding)
    if (opts.v10) opts = { ...opts, env9: true };
    if (opts.env9) opts = { ...opts, effects: true };
    if (this.bench || this.renderer.kind !== 'engine' || this.replay) return '';
    const settle = opts.settle ?? 1500, measure = opts.measure ?? 6000;
    if (opts.v10 && !opts.scenes) opts.scenes = ['crystal-garden', 'healing-bridge', 'replicator-soup']; // v10.10: three scenes, about six minutes
    // v11: the water benchmark has its own scenes; every other run keeps to the six it always had
    const scenes = opts.green12 ? PLANT_SCENES.filter((e) => (opts.scenes ?? ['meadow', 'pond', 'terrarium']).includes(e.id)) : opts.wet11 ? WET_SCENES.filter((e) => (opts.scenes ?? ['dam', 'thaw', 'river']).includes(e.id)) : EXPERIMENTS.filter((e) => !opts.scenes || opts.scenes.includes(e.id));
    await this.autosave();
    this.closeSheets();
    const r = this.renderer as EngineRenderer;
    this.quality.noCap = true;
    const mem10 = new Map(this.quality.mem10);
    const saved = { engine: this.engine, playing: this.playing, speedIdx: this.speedIdx, mode: this.quality.mode, v7: r.v7, fx8: r.fx8, mesh: r.forceDensity, ebrArmed: r.ebrArmed, fx9: r.fx9, fx10: r.fx10, vista: r.view.vista };
    r.view.vista = 0; // v9.3: benchmarks keep v8's view so the columns stay comparable
    r.fx10 = 0; // v10: likewise, its own columns only
    r.fx9 = 0; // v9.1: the benchmarks measure v7/v8 exactly as before; v9 environment columns come with 9.5
    const meshName = r.forceDensity === 1 ? 'Light' : 'Fine';
    // v8: the effects as set in the menu (all four if every one is off, so the comparison still means something)
    const fx8On = r.fx8 || FX8_ALL;
    const fx9On = saved.fx9 || FX9_MASK;
    const fx10On = saved.fx10 || FX10_DEF;
    const bench: { rec: number[] | null; work: number[] | null; stop: boolean } = (this.bench = { rec: null, work: null, stop: false });
    const ov = $('#bench-ov');
    ov.classList.add('on');
    $('#bench-stop').onclick = () => { bench.stop = true; };
    const sleep = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));
    // v8: each scene three ways on identical state: v7 (effects off) and v8 (effects on) at fixed High, then v8
    // under automatic quality (which level and resolution it settles on is the stable-performance answer)
    // "Benchmark v8 effects": every run at fixed High; v8 with all its effects, then without Material models and without
    // Bounce light, so one run on the phone shows what each of the two heaviest per-pixel effects costs there
    // v8.2: also v8 at half the render resolution per axis (a quarter of the pixels): if a scene speeds up there it is
    // limited by pixel work or memory traffic; if not, by the CPU (simulation, uploads, draw calls) or by scheduling
    // v8.2.3 "Profile v8 frame": on iOS a 1x1 readPixels does not wait for the GPU, so a per-phase timing measures only
    // CPU submission. Instead, take one part of the frame away at a time and read the frame interval: what it saves is
    // that part's real cost (all eight effects, fixed High, adaptive held off, each run twice, mirrored)
    const RUNS: { label: string; v7: boolean; fx: number; fx9?: number; fx10?: number; auto: boolean; scale?: number; skip?: string[]; mesh?: 'fine' | 'light'; dbg?: number; live?: boolean; paused?: boolean; old?: boolean }[] = opts.v10
      ? [
          // v10.10: v9, v10 as it now draws and v10.9's way of drawing at fixed High (cost), then v10.9's Auto against the steady one
          { label: 'v9 High', v7: true, fx: fx8On, fx9: fx9On, auto: false },
          { label: 'v10 High', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false },
          { label: 'old v10 High', v7: true, fx: fx8On, fx9: fx9On, fx10: FX10_ALL, auto: false, old: true },
          { label: 'old v10 Auto', v7: true, fx: fx8On, fx9: fx9On, fx10: FX10_ALL, auto: true, live: true, old: true },
          { label: 'v10 Auto', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: true, live: true },
        ]
      : opts.env9
      ? [
          // v9.2 consolidated device check: v8 against v9 (sky and terrain on), v9 without terrain (the terrain's cost at
          // fixed High), and Auto as in normal use for both
          { label: 'v8 High', v7: true, fx: fx8On, fx9: 0, auto: false },
          { label: 'v9 High', v7: true, fx: fx8On, fx9: fx9On, auto: false },
          { label: 'v9 no terrain', v7: true, fx: fx8On, fx9: fx9On & ~(FX9.terrain | FX9.ground), auto: false },
          { label: 'v8 Auto', v7: true, fx: fx8On, fx9: 0, auto: true, live: true },
          { label: 'v9 Auto', v7: true, fx: fx8On, fx9: fx9On, auto: true, live: true },
        ]
      : opts.green12
      ? [
          // v12: grown plants. What drawing them costs at fixed High, what growing them costs, then Auto as in normal use
          { label: 'full frame', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light' },
          { label: 'plants not drawn', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light', skip: ['plants'] },
          { label: 'no plant shadow', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light', skip: ['plantshadow'] },
          { label: 'no simulation', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light', paused: true },
          { label: 'Auto', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: true, live: true, mesh: 'light' },
        ]
      : opts.wet11
      ? [
          // v11: what the water sheet and the whole simulation cost at fixed High, then Auto as in normal use
          { label: 'full frame', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light' },
          { label: 'water not drawn', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light', skip: ['water'] },
          { label: 'no simulation', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: false, mesh: 'light', paused: true },
          { label: 'Auto', v7: true, fx: fx8On, fx9: fx9On, fx10: fx10On & ~FX10_RAYS, auto: true, live: true, mesh: 'light' },
        ]
      : opts.soup
      ? [
          // v8.2.13 (cycle 13): where Replicator Soup's frame goes. All eight effects, fixed High, Light mesh; each test
          // column takes one part away: the surface cache redraw (cache kept as it is), then the simulation as well (no
          // ticks, so nothing changes or uploads; the cache is held too, because the membrane's breathing alone redraws
          // its tiles every frame), three quarters of the pixels, the surface
          { label: 'full frame', v7: true, fx: fx8On, auto: false, mesh: 'light' },
          { label: 'no cache redraw', v7: true, fx: fx8On, auto: false, mesh: 'light', skip: ['cache'] },
          { label: 'no sim, no cache', v7: true, fx: fx8On, auto: false, mesh: 'light', paused: true, skip: ['cache'] },
          { label: 'half res', v7: true, fx: fx8On, auto: false, mesh: 'light', scale: 0.5 },
          { label: 'no surface', v7: true, fx: fx8On, auto: false, mesh: 'light', skip: ['surface'] },
          // v8.2.14 (cycle 13, part 2): which part of the surface tips Soup between 60 and 30 FPS (finding 59);
          // flat living, no cell pattern and flat plate are test-only shading, no membrane skips the membrane layer
          { label: 'flat living', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 1 },
          { label: 'no cell pattern', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 4 },
          { label: 'no membrane', v7: true, fx: fx8On, auto: false, mesh: 'light', skip: ['shell'] },
          { label: 'flat plate', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 2 },
        ]
      : opts.profile
      ? [
          // v8.2.7 (cycle 9): where the surface time goes on living matter. Light mesh throughout; the middle
          // columns are diagnostics (flat living matter, no cell pattern, flat bare plate), not effects
          { label: 'full frame', v7: true, fx: fx8On, auto: false, mesh: 'light' },
          { label: 'flat living', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 1 },
          { label: 'no cell pattern', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 4 },
          { label: 'flat plate', v7: true, fx: fx8On, auto: false, mesh: 'light', dbg: 2 },
          { label: 'half res', v7: true, fx: fx8On, auto: false, mesh: 'light', scale: 0.5 },
          { label: 'no surface', v7: true, fx: fx8On, auto: false, skip: ['surface'], mesh: 'light' },
        ]
      : opts.effects
      ? [
          // v8.2.10 milestone check: fixed High (cost, adaptive held off) and Auto as in normal use (auto quality,
          // busy-frame resolution drop and effect shedding armed), v7 against the v8 default, plus one test-only
          // column (bare plate shaded flat) for the scenes that sit at the edge of 60 FPS
          { label: 'v7 High', v7: true, fx: 0, auto: false },
          { label: 'v8 High', v7: true, fx: fx8On, auto: false },
          { label: 'v7 Auto', v7: true, fx: 0, auto: true, live: true },
          { label: 'v8 Auto', v7: true, fx: fx8On, auto: true, live: true },
          { label: 'v8 flat plate', v7: true, fx: fx8On, auto: false, dbg: 2 },
        ]
      : [
          { label: 'v7 High', v7: true, fx: 0, auto: false },
          { label: 'v8 High', v7: true, fx: fx8On, auto: false },
          { label: 'v8 Auto', v7: true, fx: fx8On, auto: true },
        ];
    type Row = { id: string; name: string; fps: number[]; p95: number[]; work: number[]; settled: string; reps: { fps: number; p95: number; work: number; un: number }[][]; phases: Record<string, number>[]; settledBy?: Record<string, string>; stepsBy?: Record<string, number[]>; settleBy?: Record<string, string[]> };
    const rows: Row[] = [];
    // v8.2 effects benchmark: hold v7's busy-frame resolution drop (EBR) and v8's shedding off, so every run draws the
    // configuration it names; run each configuration twice in a mirrored order (A..E, E..A) so steady warming cancels
    const held = opts.effects || opts.profile ? ['ebr', 'shed8'].filter((k) => !r.off7.has(k)) : [];
    for (const k8 of held) r.off7.add(k8);
    const reps = opts.effects || opts.profile ? 2 : 1;
    let skipped: string[] = []; // parts taken away for the current profile run (restored even if the run is stopped)
    // v8.2.9: each scene starts with one uncounted warm-up run of its first column (device: the first run after a
    // scene loads read slower than the rest, which made every other column look like a saving; finding 41)
    const warm = opts.effects || opts.profile;
    const total = scenes.length * (RUNS.length * reps + (warm ? 1 : 0));
    let k = 0;
    const GROWN = 3000;
    try {
      for (const [si, ex] of scenes.entries()) {
        const row: Row = { id: ex.id, name: ex.name, fps: [], p95: [], work: [], settled: '', reps: RUNS.map(() => []), phases: [] };
        rows.push(row);
        let grown: World | null = null;
        // alternate which path goes first, so a phone warming up during the run does not favour either one
        const fwd = RUNS.map((_, i) => i);
        const order = opts.effects || opts.profile ? [...fwd, ...fwd.slice().reverse()] : si % 2 === 0 ? [0, 1, 2] : [1, 0, 2];
        const steps = (warm ? [-1] : []).concat(order);
        for (const step of steps) {
          const isWarm = step === -1;
          const ri = isWarm ? order[0] : step;
          const run = RUNS[ri];
          if (bench.stop) break;
          k++;
          $('#bench-msg').textContent = `${k}/${total} · ${ex.name} · ${isWarm ? 'warm-up' : run.label}`;
          r.v7 = run.v7;
          r.fx8 = run.fx;
          r.fx9 = run.fx9 ?? 0;
          r.fx10 = run.fx10 ?? 0;
          if (run.old) r.off7.add('lean10'); else r.off7.delete('lean10');
          this.quality.mem10.clear();
          const fresh = new Engine(ex.id, 1);
          if (opts.green12) {
            // v12: plants are measured grown; each scene is grown once, in pieces so the screen stays alive, and copied for every run
            if (!grown) {
              for (let i = 0; i < GROWN && !bench.stop; i++) {
                fresh.tick();
                if (i % 100 === 99) { $('#bench-msg').textContent = `${ex.name} · growing ${Math.round(((i + 1) * 100) / GROWN)}%`; await sleep(0); }
              }
              grown = cloneWorld(fresh.world);
              $('#bench-msg').textContent = `${k}/${total} · ${ex.name} · ${isWarm ? 'warm-up' : run.label}`;
            } else fresh.world = cloneWorld(grown);
          } else for (let i = 0; i < 300; i++) fresh.tick();
          this.engine = fresh;
          r.snap();
          this.renderer.view.camera.reset(true);
          this.acc = 0;
          this.playing = !run.paused;
          this.speedIdx = SPEEDS.indexOf(1);
          this.quality.setMode(run.auto ? 'auto' : 2, performance.now());
          this.quality.forceScale = run.scale;
          r.forceDensity = run.mesh ? (run.mesh === 'light' ? 1 : undefined) : saved.mesh;
          r.dbg8 = run.dbg ?? 0;
          // v8.2.10: an Auto column runs as in normal use (resolution drop and shedding armed, arming from scratch)
          if (run.live) { for (const k8 of held) r.off7.delete(k8); r.ebrArmed = false; } else for (const k8 of held) r.off7.add(k8);
          skipped = (run.skip ?? []).filter((x) => !r.skip.has(x));
          for (const x of skipped) r.skip.add(x);
          if (run.auto) this.quality.level = 2;
          // v8.2.12 (cycle 12): an Auto run waits for state, not a fixed time: at least the old 3 s, then until Auto has
          // held one level for AUTO_HOLD_MS and judged it twice without a step (at most AUTO_CAP_MS), so the 6 s measured is
          // the settled level, not the descent
          let settledMs = 0, capped = false;
          if (run.auto && !isWarm) {
            const t0 = performance.now();
            let c = this.quality.changeCount, lastAt = t0;
            await sleep(settle * 2);
            if (this.quality.changeCount !== c) { c = this.quality.changeCount; lastAt = performance.now(); }
            while (!bench.stop) {
              const t = performance.now();
              if (this.quality.changeCount !== c) { c = this.quality.changeCount; lastAt = t; }
              if (t - lastAt >= AUTO_HOLD_MS && this.quality.held >= 2) break;
              if (t - t0 >= AUTO_CAP_MS) { capped = true; break; }
              await sleep(100);
            }
            settledMs = (capped ? performance.now() : lastAt) - t0;
          } else await sleep(run.auto ? settle * 2 : settle);
          bench.rec = [];
          bench.work = [];
          const steps0 = this.quality.changeCount;
          // v8.2.2 frame profile: each phase is followed by a GPU sync (readPixels), so its time is that phase's CPU
          // submission plus its GPU work; frames are slower than unprofiled ones, the split is what counts
          await sleep(isWarm ? Math.min(measure, 2000) : measure);
          for (const x of skipped) r.skip.delete(x);
          skipped = [];
          if (isWarm) { bench.rec = bench.work = null; this.quality.forceScale = undefined; continue; }
          const rec = bench.rec.slice(1), work = bench.work.slice(1);
          bench.rec = bench.work = null;
          const sum = rec.reduce((a, b) => a + b, 0);
          const sorted = rec.slice().sort((a, b) => a - b);
          row.fps[ri] = rec.length ? (rec.length * 1000) / sum : 0;
          row.p95[ri] = sorted[Math.floor(sorted.length * 0.95)] ?? 0;
          row.work[ri] = work.length ? work.reduce((a, b) => a + b, 0) / work.length : 0;
          // v10.10 pacing: the share of frames whose interval is not the run's usual one (more than 5 ms off its median)
          const md = sorted[sorted.length >> 1] ?? 0;
          row.reps[ri].push({ fps: row.fps[ri], p95: row.p95[ri], work: row.work[ri], un: rec.length ? rec.filter((x) => Math.abs(x - md) > 5).length / rec.length : 0 });
          this.quality.forceScale = undefined;
          if (run.auto) {
            row.settled = `${ENGINE_LEVELS[this.quality.level].name}${this.quality.scale < 1 ? ` ${Math.round(this.quality.scale * 100)}%` : ''}`;
            // v8.2.11: how many Auto steps fell inside the measured 6 s (each pass), so a descent is not read as steady
            const n = this.quality.changeCount - steps0;
            const st = ((row.stepsBy ??= {})[run.label] ??= []);
            st.push(n);
            const tm = ((row.settleBy ??= {})[run.label] ??= []);
            tm.push(capped ? 'not settled in 20 s' : `${(settledMs / 1000).toFixed(1)} s`);
            (row.settledBy ??= {})[run.label] = `${row.settled}, settled after ${tm.join(' / ')} (steps while measuring ${st.join('+')}, a minute ${Math.round((st.reduce((a, b) => a + b, 0) / st.length) * 60000 / measure)})`;
          }
        }
      }
    } finally {
      this.engine = saved.engine;
      r.off7.delete('lean10');
      this.quality.noCap = false; this.quality.mem10.clear(); for (const [k10, v10] of mem10) this.quality.mem10.set(k10, v10);
      r.v7 = saved.v7;
      r.fx8 = saved.fx8;
      r.fx9 = saved.fx9; r.fx10 = saved.fx10; r.view.vista = saved.vista;
      r.forceDensity = saved.mesh;
      r.dbg8 = 0;
      r.profile = false; r.phaseSum = null;
      for (const x of skipped) r.skip.delete(x);
      for (const k8 of held) r.off7.delete(k8);
      r.ebrArmed = saved.ebrArmed;
      this.quality.forceScale = undefined;
      this.quality.setMode(saved.mode, performance.now());
      this.playing = saved.playing;
      this.speedIdx = saved.speedIdx;
      r.snap();
      this.renderer.view.camera.reset(true);
      this.acc = 0;
      this.bench = null;
      ov.classList.remove('on');
      this.syncControls();
      this.syncMenu();
    }
    const f1 = (v: number | undefined) => (v === undefined || v <= 0 ? '  n/a' : v.toFixed(1).padStart(5));
    const lines = [
      `MORPH v${__APP_VERSION__} benchmark ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC${bench.stop ? ' (stopped early)' : ''}`,
      `Device: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /, '').slice(0, 110)}`,
      `Screen ${screen.width}x${screen.height} @${devicePixelRatio}x, sim 1x, ${measure / 1000} s per run`,
      `v8 effects ${fx8On} (${FX8_ROWS.map((x) => `${x.name} ${Math.round(r.s8[x.idx] * 100)}%`).join(', ')}); surface mesh ${opts.profile ? 'Light' : meshName}`,
    ];
    const done = rows.filter((x) => RUNS.every((_, i) => x.fps[i] !== undefined));
    if (opts.profile) {
      lines[0] = lines[0].replace(' benchmark ', ' frame profile ');
      const mean = (a: { fps: number; p95: number; work: number; un: number }[], k: 'fps' | 'p95' | 'work' | 'un') => (a.length ? a.reduce((t, v) => t + v[k], 0) / a.length : -1);
      const spread = (a: { fps: number }[]) => (a.length > 1 ? Math.abs(a[0].fps - a[a.length - 1].fps) / 2 : 0);
      for (const x of rows) RUNS.forEach((_, i) => { if (x.reps[i].length) { x.fps[i] = mean(x.reps[i], 'fps'); x.p95[i] = mean(x.reps[i], 'p95'); x.work[i] = mean(x.reps[i], 'work'); } });
      lines.push('All eight effects, fixed High, busy-frame resolution drop and effect shedding held off; one uncounted warm-up per scene, then each run twice (mirrored).');
      if (opts.soup) lines[0] = lines[0].replace(' frame profile ', ' Replicator Soup profile ');
      if (opts.green12) lines[0] = lines[0].replace(' frame profile ', ' plant benchmark ');
      if (opts.wet11) lines[0] = lines[0].replace(' frame profile ', ' water benchmark ');
      lines.push(opts.green12
        ? `Plants grown for ${GROWN} ticks first. High in the first four columns: the whole frame, without drawing the plants, without their shadow map, and without any simulation. Auto: as in normal use, once it has held one level. Per cell: fps ± half the difference of the two runs (CPU ms per frame);`
        : opts.wet11
        ? 'High in the first three columns: the whole frame, without drawing the water, and without any simulation (nothing moves). Auto: as in normal use, once it has held one level. Per cell: fps ± half the difference of the two runs (CPU ms per frame);'
        : opts.soup
        ? 'Each column takes one part away (no cache redraw keeps the surface cache as it is; no sim, no cache also runs no simulation ticks, so nothing changes or uploads; half res draws a quarter of the pixels; no surface skips the matter surface; flat living, no cell pattern and flat plate are test-only shading; no membrane skips the membrane layer). Per cell: fps ± half the difference of the two runs (CPU ms per frame);'
        : 'Each column simplifies or removes one part of the frame (flat living, no cell pattern and flat plate are test-only shading; half res draws a quarter of the pixels). Per cell: fps ± half the difference of the two runs (CPU ms per frame);');
      lines.push('below each scene, the ms per frame that taking the part away saved (its cost):');
      lines.push(`Scene               ${RUNS.map((x) => x.label.padEnd(17)).join('| ')}`);
      const c1 = (v: number) => (v > 0 ? v.toFixed(1) : 'n/a');
      for (const x of rows) {
        lines.push(`${x.name.padEnd(19)} ${RUNS.map((_, i) => (x.reps[i].length ? `${c1(x.fps[i])}±${spread(x.reps[i]).toFixed(1)} (${c1(x.work[i])})` : 'n/a').padEnd(17)).join('| ')}`);
        const base = x.fps[0] > 0 ? 1000 / x.fps[0] : NaN;
        lines.push(`${'  saves ms'.padEnd(19)} ${RUNS.map((_, i) => (i === 0 ? `${c1(base)} ms frame` : x.fps[i] > 0 ? (base - 1000 / x.fps[i]).toFixed(1) : 'n/a').padEnd(17)).join('| ')}`);
        if (x.settledBy) for (const [n, t] of Object.entries(x.settledBy)) lines.push(`  ${n}: ${t}`);
      }
      const text = lines.join('\n');
      $('#bench-out').textContent = text;
      this.openSheet('bench-sheet');
      return text;
    }
    if (opts.effects) {
      lines[0] = lines[0].replace(' benchmark ', opts.v10 ? ' v10 rendering benchmark ' : opts.env9 ? ' v9 environment benchmark ' : ' v8 effects benchmark ');
      if (opts.env9) lines.push(`v9 environment ${fx9On} (sky ${Math.round(r.s9[0] * 100)}%, terrain ${Math.round(r.s9[1] * 100)}%, ${SKY_LOOKS[r.skyLook]?.name ?? ''}, ${LANDSCAPES[r.landscape]?.name ?? ''}, vegetation ${fx9On & FX9.veg ? Math.round(r.s9[4] * 100) + '%' : 'off'})`);
      // mean of the repeats; the spread (half the difference) shows how far one run can be trusted
      const mean = (a: { fps: number; p95: number; work: number; un: number }[], k: 'fps' | 'p95' | 'work' | 'un') => (a.length ? a.reduce((t, v) => t + v[k], 0) / a.length : -1);
      const spread = (a: { fps: number }[]) => (a.length > 1 ? Math.abs(a[0].fps - a[a.length - 1].fps) / 2 : 0);
      for (const x of rows) RUNS.forEach((_, i) => { if (x.reps[i].length) { x.fps[i] = mean(x.reps[i], 'fps'); x.p95[i] = mean(x.reps[i], 'p95'); x.work[i] = mean(x.reps[i], 'work'); } });
      if (opts.v10) lines.push(`v10 parts ${fx10On & ~FX10_RAYS} (${FX10_ROWS.filter((x) => fx10On & ~FX10_RAYS & x.bit).map((x) => x.name + (x.idx === undefined ? '' : ` ${Math.round(r.s10[x.idx] * 100)}%`)).join(', ')})${r.p3Can ? '' : '; wide colour not available on this screen'}`, 'High columns: fixed High (cost). old = v10.9.0-exp.3 with every part on. Auto columns: as in normal use, measured once Auto has held one step for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A).');
      else if (opts.env9) lines.push('High columns: fixed High, busy-frame resolution drop and shedding held off (cost); v9 no terrain = sky only. Auto columns: as in normal use, measured once Auto has held one level for 3 s (at most 20 s). One uncounted warm-up per scene, then each run twice (A..E then E..A).');
      else lines.push(`High columns: fixed High, busy-frame resolution drop and effect shedding held off (cost). Auto columns: as in normal use (auto quality, resolution drop and shedding armed), measured once Auto has held one level for 3 s (at most 20 s). v8 flat plate is test-only shading. One uncounted warm-up per scene, then each run twice (A..E then E..A). v7 columns draw exactly the v7 frame.`);
      lines.push(`Per cell: fps ± half the difference of the two runs (p95 frame ms, CPU ms per frame${opts.v10 ? ', share of frames off the usual interval' : ''}):`);
      lines.push(`Scene               ${RUNS.map((x) => x.label.padEnd(21)).join('| ')}`);
      const c1 = (v: number) => (v > 0 ? v.toFixed(1) : 'n/a');
      for (const x of rows) lines.push(`${x.name.padEnd(19)} ${RUNS.map((_, i) => (x.reps[i].length ? `${c1(x.fps[i])}±${spread(x.reps[i]).toFixed(1)} (${Math.round(x.p95[i])}, ${c1(x.work[i])}${opts.v10 ? `, ${Math.round(mean(x.reps[i], 'un') * 100)}%` : ''})` : 'n/a').padEnd(21)).join('| ')}`);
      if (done.length) {
        const avg = (i: number) => done.reduce((a, x) => a + x.fps[i], 0) / done.length;
        lines.push(`Average fps: ${RUNS.map((x, i) => `${x.label} ${avg(i).toFixed(1)}`).join(', ')}`);
      }
      if (RUNS.some((x) => x.live)) lines.push(`Auto settled at: ${rows.map((x) => `${x.name} ${RUNS.filter((r8) => r8.live).map((r8) => `${r8.label.split(' ')[0]} ${x.settledBy?.[r8.label] ?? 'n/a'}`).join(' / ')}`).join('; ')}`);
      const text = lines.join('\n');
      $('#bench-out').textContent = text;
      this.openSheet('bench-sheet');
      return text;
    }
    lines.push('Scene               v7 High fps (p95 ms) | v8 High fps (p95 ms) | v8 Auto fps, settles at');
    for (const x of rows) lines.push(`${x.name.padEnd(19)} ${f1(x.fps[0])} (${f1(x.p95[0])})       | ${f1(x.fps[1])} (${f1(x.p95[1])})       | ${f1(x.fps[2])}  ${x.settled}`);
    if (done.length) {
      const avg = (i: number) => done.reduce((a, x) => a + x.fps[i], 0) / done.length;
      lines.push(`Average fps: v7 High ${avg(0).toFixed(1)}, v8 High ${avg(1).toFixed(1)}, v8 Auto ${avg(2).toFixed(1)}`);
    }
    const text = lines.join('\n');
    $('#bench-out').textContent = text;
    this.openSheet('bench-sheet');
    return text;
  }

  /** Read-only diagnostics used by automated browser tests. */
  debug() {
    const w = this.engine.world;
    const ft = this.frameTimes.slice().sort((a, b) => a - b);
    return {
      experiment: this.engine.experimentId,
      tick: w.tick,
      hash: this.engine.hash(),
      playing: this.playing,
      tool: this.tool,
      mat: this.mat,
      logLength: this.engine.log.length,
      counts: Object.fromEntries([1, 2, 3, 4, 5, 6].map((m) => [MATERIAL_NAMES[m], countMaterial(w, m)])),
      fps: this.fps,
      stepMs: this.stepMs,
      drawMs: this.drawMs,
      frameP50: ft[Math.floor(ft.length * 0.5)] ?? 0,
      frameP95: ft[Math.floor(ft.length * 0.95)] ?? 0,
      rect: this.renderer.view.rect,
      zoom: this.renderer.view.camera.zoom,
      render: this.renderer.stats(),
      replaying: !!this.replay,
      water: w.ext?.fluid ? { total: waterTotal(w) / FULL, exact: waterTotal(w) === w.ext.fluid.added, pour: this.pour } : null,
      plants: w.ext?.plants ? { ...plantStats(w.ext.plants), exact: nutrientTotal(w.ext.plants) + (w.ext.life ? webNutrients(w.ext.life) : 0) === w.ext.plants.given, seed: this.seed } : null,
      strikes: w.ext?.strikes ? { bolts: w.ext.strikes.bolts, seq: w.ext.strikes.seq, x: w.ext.strikes.x, y: w.ext.strikes.y, burning: w.ext.strikes.burning, glass: w.ext.strikes.glass.reduce((t, v) => t + v, 0) } : null,
      life: w.ext?.life ? { line: this.lifeText, exact: boundTotal(w.ext.life) === w.ext.life.bound, rules: w.ext.life.rules, custom: w.ext.life.custom.length, built: w.ext.life.frame.reduce((t, v) => t + v, 0) } : null,
      swControlled: !!navigator.serviceWorker?.controller,
    };
  }
}

declare const __APP_VERSION__: string;
declare const __MORPH_DEBUG__: boolean;

async function boot(): Promise<void> {
  const begin = bootStart(readPref(PREF_BOOT15), Date.now(), __APP_VERSION__);
  writePref(PREF_BOOT15, JSON.stringify(begin.note));
  const app = new App(document.getElementById('app')!, begin.safe);
  (window as unknown as { __morph: App }).__morph = app;
  const resumed = !begin.safe && (await app.resume());
  if (begin.safe) app.showSafe();
  else if (resumed) app.toast(`Resumed ${getExperiment(app.engine.experimentId).name} at tick ${app.engine.world.tick}`);
  else app.toast(getExperiment(app.engine.experimentId).hint, '', 3600);
  app.start();
  setTimeout(() => { if (app.ran > 20) writePref(PREF_BOOT15, ''); }, GOOD_MS); // this start was a good one
  // the debug overlay: always in the debug build; in other builds only when the address ends in ?debug
  if (__MORPH_DEBUG__ || new URLSearchParams(location.search).has('debug')) void import('./debug').then((m) => m.installDebug(app));
  try {
    sessionStorage.removeItem('morph.v7.bridge'); // v7 started: a bridge retry counter is no longer needed
  } catch {}
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('SW registration failed', err));
  }
}

void boot();
// keep replayLog reachable for console diagnostics
(window as unknown as { __morphReplayLog: typeof replayLog }).__morphReplayLog = replayLog;
(window as unknown as { __morphHash: typeof hashWorld }).__morphHash = hashWorld;

function parseRendererPref(v: string | null | undefined): RendererPref | null {
  if (v === 'engine' || v === 'v4' || v === 'v5' || v === 'v6' || v === 'v7') return 'engine';
  if (v === 'living' || v === 'v3') return 'living';
  if (v === 'enhanced' || v === 'gl' || v === 'v2') return 'enhanced';
  if (v === 'classic') return 'classic';
  return null;
}
