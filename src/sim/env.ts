/**
 * v13 weather, soil and seasons: an optional layer over v11's water and v12's plants (`world.ext.env`, only ever together with
 * `world.ext.fluid`). It holds the sky: the clock, wind, air temperature, damp in the air, cloud, what is falling, and lying snow.
 *
 * Water stays exact. What ponds, damp ground and leaves give off becomes damp air, then cloud, then rain or snow on the same
 * ground; only forced weather brings water in from outside, and counts it. Amounts are whole numbers, angles come from v12's
 * table, and the layer has a generator of its own. Everything else is worked out again in the step that uses it, so a save at
 * any tick goes on exactly. A world without the layer never reaches this file.
 */
import { M } from './materials';
import { chance, nextInt, seedState } from './rng';
import type { World } from './world';
import { CW, FR, FULL, LIQUID, mixed, PH, PORE, STEAM_HEAT, THICK, type Fluid } from './fluid';
import { COS, EVERY, SIN } from './plants';
import { AIR_PULL, GROUND_PULL } from './rates';

/** Switches, one each, stored with the world and changeable while it runs. */
export const EV = { wind: 1, rain: 2, snow: 4, heat: 8, soil: 16, day: 32, year: 64, eco: 128 } as const;
export const EV_ALL = 255;
export const EV_KNOWN = 255;
export const EV_NAMES: [keyof typeof EV, string][] = [['wind', 'Wind'], ['rain', 'Rain'], ['snow', 'Snow'], ['heat', 'Air temperature'], ['soil', 'Soil washing'], ['day', 'Day and night'], ['year', 'Seasons'], ['eco', 'Weather on plants']];

/** Ticks in a day (one minute at 1x) and days in a year. */
export const DAY = 3600;
export const YEAR_DAYS = 8;
export const YEAR = DAY * YEAR_DAYS;
/** Most drops and flakes in the air at once. */
export const MAX_DROPS = 512;
/** What a cell of fresh snow holds: a fifth of its room in water. */
export const SNOW = (FULL / 5) | 0;
const RAIN_M = FULL >> 4, FLAKE_M = FULL >> 5;
/** Drop and flake positions are in 1/64 cell, like plants'. */
const U = 64;

export interface Climate {
  /** Mean temperature, and how far the year and the day swing it, in thousandths of the scale (0.100 freezes, 5.2 to a degree C). */
  base: number;
  season: number;
  swing: number;
  /** Cloud that starts a shower, in cells of water: lower rains sooner and less at a time. */
  cloud: number;
  /** Usual wind, 0 to 256; the sign is the side it mostly blows to. */
  windy: number;
}
export const MILD: Climate = { base: 175, season: 75, swing: 22, cloud: 60, windy: 70 };

export const SKY = { AUTO: 0, DRY: 1, RAIN: 2, SNOW: 3 } as const;
/** Wind left to itself. */
export const FREE_WIND = 999;

export interface Env {
  rules: number;
  clock: number;
  climate: Climate;
  /** Weather asked for (SKY), wind asked for (FREE_WIND or -256 to 256), and degrees added to the climate (thousandths). */
  mode: number;
  hold: number;
  warm: number;
  wind: number;
  gust: number;
  /** Damp in the air and cloud, in units of water. */
  hum: number;
  sky: number;
  falls: number; // 1 while it rains or snows by itself
  // what is falling
  n: number;
  dx: Int16Array;
  dy: Int16Array;
  dm: Int32Array;
  dk: Uint8Array; // 0 rain, 1 snow
  /** Lying snow in each cell, as water. */
  snow: Int32Array;
  rng: Uint32Array;
  // ---- worked out again in the step that uses it, not state ----
  top: Int16Array;
  shel: Uint16Array;
  anySnow: boolean;
  /** Leaves over each column, and whether that is up to date: it is a function of the plants alone, worked out when a drop asks. */
  over: Uint16Array;
  down: Float64Array;
  known: boolean;
}
export const ENV_NUMBERS = ['rules', 'clock', 'mode', 'hold', 'warm', 'wind', 'gust', 'hum', 'sky', 'falls', 'n'] as const;
export const CLIMATE_KEYS = ['base', 'season', 'swing', 'cloud', 'windy'] as const;
export const DROP_ARRAYS = ['dx', 'dy', 'dm', 'dk'] as const;

export function createEnv(cells: number, width: number, seed: number, climate: Climate = MILD, rules = EV_ALL): Env {
  return {
    rules, clock: (DAY * 3) >> 3, climate: { ...climate }, mode: SKY.AUTO, hold: FREE_WIND, warm: 0,
    wind: climate.windy >> 1, gust: climate.windy, hum: 0, sky: 0, falls: 0, n: 0,
    dx: new Int16Array(MAX_DROPS), dy: new Int16Array(MAX_DROPS), dm: new Int32Array(MAX_DROPS), dk: new Uint8Array(MAX_DROPS),
    snow: new Int32Array(cells), rng: seedState((seed ^ 0x71c4e5b9) >>> 0),
    top: new Int16Array(width), shel: new Uint16Array(cells), anySnow: true, over: new Uint16Array(width), down: new Float64Array(width), known: false,
  };
}
export function copyEnv(dst: Env, src: Env): void {
  for (const k of ENV_NUMBERS) dst[k] = src[k];
  dst.climate = { ...src.climate };
  for (const k of DROP_ARRAYS) dst[k].set(src[k]);
  dst.snow.set(src.snow);
  dst.rng.set(src.rng);
  dst.anySnow = true; // looked up again when next needed
  dst.known = false;
}
export function cloneEnv(src: Env): Env {
  const e = createEnv(src.snow.length, src.top.length, 0, src.climate, src.rules);
  copyEnv(e, src);
  return e;
}
/** Water in the sky, in the air, falling and lying as snow. */
export function envWater(e: Env): number {
  let t = e.hum + e.sky;
  for (let k = 0; k < e.n; k++) t += e.dm[k];
  for (let i = 0; i < e.snow.length; i++) t += e.snow[i];
  return t;
}

// ---------- the sky, as plain functions of the state ----------
export const yearAngle = (e: Env): number => Math.floor(((e.clock % YEAR) * 256) / YEAR);
const dayAngle = (e: Env): number => Math.floor(((e.clock % DAY) * 256) / DAY);
/** 0 clear to 256 overcast. */
/** The wind that is felt: none while the part is off. */
export const windOf = (e: Env): number => (e.rules & EV.wind ? e.wind : 0);
/** Winter sends plants and seeds to rest only where there are seasons and the air has a temperature. */
export const winters = (e: Env | undefined): e is Env => e !== undefined && (e.rules & (EV.year | EV.heat)) === (EV.year | EV.heat);
export const cloudOf = (e: Env): number => (e.rules & (EV.rain | EV.snow) ? Math.max(Math.min(256, Math.floor(e.sky / (FULL >> 2))), e.mode >= SKY.RAIN ? 200 : 0) : 0);
/** Strength of the sun on the ground, 0 at night, about 230 at noon in spring under a clear sky. */
export function sunOf(e: Env): number {
  const decl = e.rules & EV.year ? (SIN[yearAngle(e)] * 5) >> 4 : 0;
  const up = (e.rules & EV.day ? (-COS[dayAngle(e)] * 7) >> 3 : 896) + decl;
  return up <= 0 ? 0 : ((up >> 2) * (448 - cloudOf(e))) / 448 | 0;
}
/** Side the light comes from, as in Plants.sun: morning from the left, evening from the right. */
export const slantOf = (e: Env): number => (e.rules & EV.day ? (SIN[dayAngle(e)] * 5) >> 10 : 0);
/** Warmth of the season without the time of day, in thousandths. */
export const seasonWarmth = (e: Env): number => e.climate.base + e.warm + (e.rules & EV.year ? (e.climate.season * SIN[(yearAngle(e) - 14) & 255]) >> 10 : 0);
export function airWarmth(e: Env): number {
  const c = cloudOf(e);
  const swing = e.rules & EV.day ? (e.climate.swing * (-COS[(dayAngle(e) - 22) & 255]) * (384 - c)) / (384 * 1024) | 0 : 0;
  return Math.max(0, Math.min(1000, seasonWarmth(e) + swing));
}
// vapour the air can hold at 0, 50, 100 ... thousandths, in cells of water: it doubles every ten degrees or so
const HOLDS = [1, 2, 4, 8, 15, 28, 50, 85, 140, 220, 330, 480, 680, 940, 1280, 1700, 2200, 2800, 3500, 4300, 5200];
function satOf(t: number): number {
  const k = t < 0 ? 0 : t > 999 ? 19 : Math.floor(t / 50), r = Math.max(0, Math.min(50, t - k * 50));
  return Math.floor((FULL * (HOLDS[k] * (50 - r) + HOLDS[k + 1] * r)) / 50);
}
/** Dryness of the air, 0 (misty) to 256 (parched). */
export const drynessOf = (e: Env): number => { const s = satOf(airWarmth(e)); return e.hum >= s ? 0 : Math.floor(((s - e.hum) * 256) / s); };
export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const seasonOf = (e: Env): number => yearAngle(e) >> 6;

// ---------- a step ----------
export function stepEnv(w: World, f: Fluid, e: Env): void {
  const R = e.rules;
  if (R & (EV.day | EV.year)) e.clock = (e.clock + 1) % (YEAR * 1000);
  const phase = w.tick & (EVERY - 1);
  if (phase === 0) {
    if (R & EV.heat) w.params.ambient = Math.fround(airWarmth(e) / 1000);
    surface(w, f, e);
    if (R & EV.wind) blow(w, f, e);
    if (R & (EV.rain | EV.snow)) { dry(w, f, e); gather(w, f, e); }
    if (R & EV.heat) shineOn(w, f, e);
    if (R & EV.soil) wash(w, f, e);
  } else if (phase === 1) settleSnow(w, f, e);
  if (e.n > 0) moveDrops(w, f, e);
}

const open = (w: World, f: Fluid, i: number): boolean => w.type[i] === M.EMPTY && f.ice[i] < THICK;

/** First thing under the sky in each column: matter, ice, standing water or snow. */
function surface(w: World, f: Fluid, e: Env): void {
  const { top, snow } = e;
  const { type } = w;
  const W = w.w, H = w.h;
  for (let x = 0; x < W; x++) {
    let y = 1, i = W + x;
    while (y < H - 1 && type[i] === M.EMPTY && f.ice[i] < THICK && f.liq[i] < FULL >> 2 && snow[i] < SNOW >> 2) { y++; i += W; }
    top[x] = y;
  }
}

// ---------- wind ----------
/**
 * The free wind changes by itself. Each cell then has a share of it: full at the side it comes from, none behind a
 * hill, filled again from above farther on. On that depend sand, waves, steam and lying snow.
 */
function blow(w: World, f: Fluid, e: Env): void {
  const { rng, top, shel, snow } = e;
  const { type } = w;
  const W = w.w, H = w.h;
  if (e.hold !== FREE_WIND) e.gust = e.hold;
  else if (nextInt(rng, 300) === 0) {
    const c = e.climate.windy, back = nextInt(rng, 4) === 0;
    let g = Math.floor((c * (20 + nextInt(rng, 180))) / 100);
    if (e.falls) g = Math.floor((g * 3) / 2);
    if (back) g = -g;
    e.gust = g > 256 ? 256 : g < -256 ? -256 : g;
  }
  const d = e.gust - e.wind;
  e.wind += d > 2 ? 2 : d < -2 ? -2 : d;
  const wind = e.wind;
  if (wind === 0) { shel.fill(0); return; }
  const s = wind > 0 ? 1 : -1, x0 = wind > 0 ? 1 : W - 2;
  for (let y = 1; y < H - 1; y++) {
    let v = 256;
    for (let k = 0, i = y * W + x0; k < W - 2; k++, i += s) {
      if (type[i] !== M.EMPTY || f.ice[i] >= THICK || f.liq[i] > FULL >> 1 || snow[i] > SNOW >> 1) { v = 0; shel[i] = 0; continue; }
      const above = y === 1 ? 256 : shel[i - W];
      v = (v * 13 + above * 3) >> 4;
      if (type[i + W] !== M.EMPTY) v -= v >> 3; // the ground holds it back
      shel[i] = v;
    }
  }
  const plants = w.ext!.plants;
  const a = wind < 0 ? -wind : wind;
  for (let x = 1; x < W - 1; x++) {
    const y = top[x], i = y * W + x;
    if (y < 2) continue;
    const v = (a * shel[i - W]) >> 8;
    if (v < 24) continue;
    if (type[i] === M.FEED) {
      // dry grains hop downwind; damp ones cling, rooted ones are held
      if (v < 60 || f.liq[i] > PORE >> 5 || (plants && (plants.roots[i] | plants.roots[i - 1] | plants.roots[i + 1]) !== 0)) continue;
      if (!chance(rng, Math.min(30000, (v - 50) * 110))) continue;
      const hop = 2 + nextInt(rng, 2 + (v >> 5));
      w.fx[i] = s * 2; w.fy[i] = -1;
      for (let k = 1, j = i - W + s; k <= hop && j % W > 0 && j % W < W - 1 && type[j] === M.EMPTY; k++, j += s) { w.fx[j] = s * (k + 2); w.fy[j] = 0; }
    } else if (type[i] === M.EMPTY && f.liq[i] >= FULL >> 1) {
      w.fx[i] = s * Math.min(3, 1 + (v >> 6));
    } else if (type[i] === M.EMPTY && snow[i] > 0 && v > 80 && e.n < MAX_DROPS - 64 && w.temp[i] < PH.MELT && chance(rng, (v - 70) * 60)) {
      // powder is picked up and comes down again farther on
      const m = Math.min(snow[i], FLAKE_M);
      snow[i] -= m;
      addDrop(e, x * U + 32, (y - 1) * U + 8, m, 1);
    }
  }
  if (f.anyVap) for (let y = 1; y < H - 1; y++) for (let k = 0, i = y * W + (wind > 0 ? W - 3 : 2); k < W - 3; k++, i -= s) {
    const q = f.vap[i];
    if (q === 0 || !open(w, f, i) || !open(w, f, i + s)) continue;
    const t = Math.floor((q * ((a * shel[i]) >> 8)) / 1024);
    f.vap[i] -= t; f.vap[i + s] += t;
  }
}

// ---------- water in the air ----------
function addDrop(e: Env, x: number, y: number, m: number, kind: number): void {
  const k = e.n++;
  e.dx[k] = x; e.dy[k] = y; e.dm[k] = m; e.dk[k] = kind;
}

/** Wet ground, ponds and snow dry into the air, faster when it is warm, dry and windy. */
function dry(w: World, f: Fluid, e: Env): void {
  const { top, shel, snow } = e;
  const { type, temp } = w;
  const W = w.w;
  const p = w.ext!.plants;
  if (p && p.air > 0) { e.hum += p.air; p.air = 0; } // what the leaves gave off
  const a = Math.abs(windOf(e)); // `shel` is only kept up while the wind is on
  const heat = (f.rules & FR.heat) !== 0;
  for (let x = 1 + ((w.tick >> 2) & 1); x < W - 1; x += 2) {
    const i = top[x] * W + x;
    const lack = satOf(Math.floor(temp[i] * 1000)) - e.hum;
    if (lack <= 0) continue;
    const v = top[x] > 1 ? (a * shel[i - W]) >> 8 : 0;
    const most = Math.floor((Math.floor(lack / 2048) * (64 + v)) / 256);
    if (snow[i] > 0 && type[i] === M.EMPTY) { const d = Math.min(snow[i], most >> 3); snow[i] -= d; e.hum += d; continue; }
    const m = f.liq[i];
    if (m === 0 || f.kind[i] !== LIQUID.WATER || (type[i] !== M.EMPTY && type[i] !== M.FEED)) continue;
    const d = Math.min(m, type[i] === M.FEED ? Math.floor((most * Math.min(m, PORE)) / PORE) : most);
    f.liq[i] = m - d;
    e.hum += d;
    if (heat) { const c = 1 + (CW * m) / FULL; temp[i] = Math.max(0, temp[i] - (d * STEAM_HEAT) / FULL / c); }
  }
}

/** Damp air rises into cloud; enough cloud falls as rain or snow; air that is too damp leaves dew or frost. */
function gather(w: World, f: Fluid, e: Env): void {
  const { rng, top } = e;
  const W = w.w;
  const air = e.rules & EV.heat ? airWarmth(e) : Math.floor(w.params.ambient * 1000);
  const holds = satOf(air);
  const over = e.hum - holds;
  if (over > 0) {
    const dew = Math.floor(over / 16);
    const up = Math.floor(over / 8);
    e.hum -= up; e.sky += up;
    if (e.rules & EV.heat && sunOf(e) === 0) for (let q = 0; q < 4 && dew > 1024; q++) {
      const x = 1 + nextInt(rng, W - 2), y = top[x], i = y * W + x, d = dew >> 2;
      if (w.temp[i] < PH.FREEZE && e.rules & EV.snow) { if (w.type[i - W] !== M.EMPTY) continue; e.snow[i - W] += d; e.anySnow = true; }
      else if (w.type[i] === M.FEED && f.liq[i] + d < PORE && (f.liq[i] === 0 || f.kind[i] === LIQUID.WATER)) { if (f.liq[i] === 0) f.kind[i] = LIQUID.WATER; f.liq[i] += d; }
      else continue;
      e.hum -= d;
    }
  }
  const rise = Math.floor(e.hum / 512); // warm air carries damp up
  e.hum -= rise; e.sky += rise;
  const start = Math.floor((e.climate.cloud * FULL) / (air < 112 ? 3 : 1)); // cold air holds little, so a little cloud is enough for snow
  const cold = e.mode === SKY.SNOW || (e.mode !== SKY.RAIN && air < 112);
  if (!(e.rules & (cold ? EV.snow : EV.rain))) { e.falls = 0; return; } // the part that would fall is off: it stays cloud
  if (e.mode === SKY.AUTO) { if (e.falls === 0) { if (e.sky > start) e.falls = 1; } else if (e.sky < start >> 3) e.falls = 0; } else e.falls = e.mode >= SKY.RAIN ? 1 : 0;
  if (e.falls === 0) return;
  const size = cold ? FLAKE_M : RAIN_M;
  let many = e.mode >= SKY.RAIN ? (cold ? 10 : 5) : cold ? 5 + Math.floor((e.sky * 4) / start) : 2 + Math.min(18, Math.floor(e.sky / (FULL * 6)));
  while (many-- > 0 && e.n < MAX_DROPS) {
    if (e.sky < size) {
      if (e.mode < SKY.RAIN) break;
      e.sky += size; f.added += size; // asked for: it comes from elsewhere
    }
    const x = 1 + nextInt(rng, W - 2);
    if (!open(w, f, W + x)) continue;
    e.sky -= size;
    addDrop(e, x * U + nextInt(rng, U), U + nextInt(rng, U), size, cold ? 1 : 0);
  }
}

/** Every drop and flake, every tick. What leaves at one side comes in at the other. */
function moveDrops(w: World, f: Fluid, e: Env): void {
  const { dx, dy, dm, dk } = e;
  const W = w.w, H = w.h, wide = (W - 2) * U;
  const wind = windOf(e);
  for (let k = 0; k < e.n; k++) {
    const snow = dk[k] !== 0;
    const vy = snow ? 24 + (k & 7) : 88;
    const vx = snow ? (wind >> 2) + (COS[((w.tick + k * 37) * 3) & 255] >> 7) : wind >> 2;
    let gone = false;
    for (let part = 0; part < (snow ? 1 : 2) && !gone; part++) {
      let x = dx[k] + (snow ? vx : vx >> 1);
      const y = dy[k] + (snow ? vy : vy >> 1);
      if (x < U) x += wide; else if (x >= (W - 1) * U) x -= wide;
      const from = (dy[k] >> 6) * W + (dx[k] >> 6), to = (y >> 6) * W + (x >> 6);
      if (to === from) { dx[k] = x; dy[k] = y; continue; }
      if ((y >> 6) >= H - 1 || !open(w, f, to) || f.liq[to] > FULL >> 1 || (snow && e.snow[to] >= SNOW >> 1)) {
        // blown against a side, it slides down it
        const down = from + W;
        if ((x >> 6) !== (dx[k] >> 6) && (dy[k] >> 6) < H - 2 && open(w, f, down) && f.liq[down] <= FULL >> 1 && !(snow && e.snow[down] >= SNOW >> 1)) { dy[k] = Math.min(y, dy[k] + U); continue; }
        land(w, f, e, k, from, (x >> 6) !== (dx[k] >> 6) ? down : to);
        gone = true;
      } else { dx[k] = x; dy[k] = y; }
    }
    if (gone) {
      const l = --e.n;
      dx[k] = dx[l]; dy[k] = dy[l]; dm[k] = dm[l]; dk[k] = dk[l];
      k--;
    }
  }
}

/** What a drop does where it lands: `i` is the last open cell it was in, `j` what it met. */
function land(w: World, f: Fluid, e: Env, k: number, i: number, j: number): void {
  const { type, temp } = w;
  let m = e.dm[k];
  const air = e.rules & EV.heat ? Math.fround(airWarmth(e) / 1000) : w.params.ambient;
  const heat = (f.rules & FR.heat) !== 0;
  if (!open(w, f, i)) { e.hum += m; return; } // shut in on its way
  if (e.dk[k] !== 0) {
    if (f.liq[j] > FULL >> 1 && type[j] === M.EMPTY && f.kind[j] === LIQUID.WATER) melt(w, f, j, m);
    else e.snow[i] += m;
    e.anySnow = true;
    return;
  }
  const wet = (c: number): boolean => f.liq[c] === 0 || f.kind[c] === LIQUID.WATER;
  const give = (c: number, d: number): void => {
    if (heat) temp[c] = mixed(temp[c], f.liq[c] + f.ice[c], air, d);
    if (f.liq[c] === 0) f.kind[c] = LIQUID.WATER;
    f.liq[c] += d;
  };
  if (type[j] === M.FEED && wet(j)) {
    // ground takes in only so much at once, and the rest runs off
    const room = PORE - f.liq[j] - f.ice[j], most = e.rules & EV.soil ? PORE >> 3 : m;
    const d = Math.max(0, Math.min(m, room, most));
    if (d > 0) { give(j, d); m -= d; }
    if (e.rules & EV.soil && !rooted(w, j)) {
      // a drop on bare ground knocks a grain loose, mostly down the slope; leaves overhead break its fall
      const x = j % w.w, hit = 18000 - leavesOver(w, e, x) * 120;
      if (hit > 0 && chance(e.rng, hit)) {
        const l = type[j - 1] === M.EMPTY, r = type[j + 1] === M.EMPTY;
        const s = l === r ? (nextInt(e.rng, 2) === 0 ? 1 : -1) : r ? 1 : -1;
        w.fx[j] = s * 2;
        w.fy[j] = type[j + s] === M.EMPTY ? 0 : -1;
        if (type[j + s] === M.EMPTY && x + 2 * s > 0 && x + 2 * s < w.w - 1) w.fx[j + s] = s * 3;
      }
    }
  } else if (type[j] === M.EMPTY && f.liq[j] > FULL >> 1 && wet(j)) { give(j, m); return; }
  if (m > 0) { if (wet(i)) give(i, m); else e.hum += m; }
}
const rooted = (w: World, j: number): boolean => { const p = w.ext!.plants; return !!p && (p.roots[j] | p.roots[j - 1] | p.roots[j + 1]) !== 0; };

function leavesOver(w: World, e: Env, x: number): number {
  const p = w.ext!.plants;
  if (!p) return 0;
  if (!e.known) {
    e.known = true;
    e.over.fill(0);
    for (let i = 0; i < p.n; i++) if (p.leaf[i] > 0) e.over[p.x[i] >> 6] += (p.leaf[i] * p.leaf[i]) >> 7;
  }
  return e.over[x] + ((x > 1 ? e.over[x - 1] : 0) + e.over[x + 1]) / 2;
}

/** Snow turns to water in a cell and takes up the heat for it. */
function melt(w: World, f: Fluid, i: number, m: number): void {
  if (f.rules & FR.heat) { const c = 1 + (CW * (f.liq[i] + f.ice[i] + m)) / FULL; w.temp[i] = Math.max(0, w.temp[i] - (m * PH.L_ICE) / FULL / c); }
  if (f.liq[i] === 0) f.kind[i] = LIQUID.WATER;
  f.liq[i] += m;
}

// ---------- lying snow ----------
/** Snow packs down, slides off what is too steep, drops into water, and melts with the heat there is. */
function settleSnow(w: World, f: Fluid, e: Env): void {
  const { snow } = e;
  const { type, temp } = w;
  const W = w.w, n = w.n;
  let any = false;
  for (let i = 0; i < n; i++) if (snow[i] !== 0) { any = true; break; }
  e.anySnow = any;
  if (!any) return;
  const { gx, gy } = w.params;
  const g = gy * W + gx, side = gy !== 0 ? 1 : W;
  const free = (j: number): boolean => j >= 0 && j < n && type[j] === M.EMPTY && f.ice[j] < THICK && f.liq[j] <= FULL >> 1;
  for (let q = 0; q < n; q++) {
    const i = g > 0 ? n - 1 - q : q;
    let s = snow[i];
    if (s === 0) continue;
    if (type[i] !== M.EMPTY) { e.hum += s; snow[i] = 0; continue; } // something was put where it lay
    const t = temp[i];
    if (t > PH.MELT && (f.liq[i] === 0 || f.kind[i] === LIQUID.WATER)) {
      const c = 1 + (CW * (f.liq[i] + f.ice[i] + s)) / FULL;
      const d = Math.min(s, Math.floor(((t - PH.MELT) * c * FULL) / PH.L_ICE));
      if (d > 0) { s -= d; snow[i] = s; melt(w, f, i, d); if (s === 0) continue; }
    }
    if (g === 0) continue;
    const j = i + g;
    if (free(j)) {
      const d = Math.min(s, SNOW - snow[j]);
      if (d > 0) { snow[i] = s - d; snow[j] += d; continue; }
      if (s < SNOW >> 1) continue;
      // steeper than it can lie
      const a = (w.tick >> 2) & 1 ? side : -side;
      for (const b of [i + a, i - a]) {
        if (!free(b) || !free(b + g) || snow[b] > s >> 1 || snow[b + g] > SNOW >> 1) continue;
        const h = s >> 1;
        snow[i] = s - h; snow[b] += h;
        break;
      }
    } else if (j >= 0 && j < n && type[j] === M.EMPTY && f.liq[j] > FULL >> 1 && f.kind[j] === LIQUID.WATER && temp[j] > PH.FREEZE) { snow[i] = 0; melt(w, f, j, s); }
  }
}

// ---------- heat ----------
/** The sun warms the first thing it meets; at night that cools first. */
function shineOn(w: World, f: Fluid, e: Env): void {
  const { top, snow } = e;
  const W = w.w;
  const sun = sunOf(e), cloud = cloudOf(e);
  const gain = sun * 0.00007, loss = ((384 - cloud) / 384) * 0.0045;
  for (let x = 1; x < W - 1; x++) {
    const i = top[x] * W + x;
    if (w.type[i] === M.HEATER) continue;
    const c = 1 + (CW * (f.liq[i] + f.ice[i])) / FULL;
    const t = w.temp[i] + ((snow[i] > 0 ? gain * 0.25 : gain) - loss) / c;
    w.temp[i] = t < 0 ? 0 : t > 1 ? 1 : t;
  }
}
/** How fast heat crosses into a kind of cell, and lying snow, which hardly lets any through. */
const LETS = new Float64Array([0.05, 0.05, 0.03, 0.05, 0.05, 0.04, 0.05, 0.05]);
const LETS_SNOW = 0.006;

/**
 * v1's spread of heat, for worlds with weather: open air follows the air temperature, matter does not, so the ground warms and
 * cools through its surface and the depths lag behind. What leaves one cell enters its neighbour.
 */
export function spreadHeat(w: World, e: Env): void {
  const { w: W, h: H, temp, tempB, type } = w;
  const { snow, down } = e;
  const amb = w.params.ambient, deep = Math.fround((e.climate.base + e.warm) / 1000);
  const thick = e.anySnow ? SNOW >> 2 : 0x7fffffff;
  down.fill(0);
  // each border between two cells is crossed once: `left` is what came in from the left, `down` what came in from above
  for (let y = 0, i = 0; y < H; y++) {
    let left = 0, t = temp[i], k = snow[i] > thick ? LETS_SNOW : LETS[type[i]];
    const last = y === H - 1;
    for (let x = 0; x < W; x++, i++) {
      let q = left + down[x], t2 = 0, k2 = 0;
      if (x < W - 1) {
        t2 = temp[i + 1]; k2 = snow[i + 1] > thick ? LETS_SNOW : LETS[type[i + 1]];
        left = (k2 < k ? k2 : k) * (t - t2);
        q -= left;
      }
      if (!last) {
        const j = i + W, kd = snow[j] > thick ? LETS_SNOW : LETS[type[j]], d = (kd < k ? kd : k) * (t - temp[j]);
        down[x] = d;
        q -= d;
      }
      const ty = type[i];
      const nt = ty === M.HEATER ? 1 : t + q + (ty === M.EMPTY ? AIR_PULL * (amb - t) : GROUND_PULL * (deep - t));
      tempB[i] = nt < 0 ? 0 : nt > 1 ? 1 : nt;
      t = t2; k = k2;
    }
  }
}

// ---------- soil ----------
/** Runoff rolls loose grains along; soaked ground with nothing to hold it slips toward the lower side. */
function wash(w: World, f: Fluid, e: Env): void {
  const { type } = w;
  const { rng } = e;
  const W = w.w, H = w.h;
  for (let x = 2; x < W - 2; x++) {
    // the ground itself, under any standing water
    let y = e.top[x];
    while (y < H - 1 && type[y * W + x] === M.EMPTY && f.ice[y * W + x] < THICK && y < e.top[x] + 6) y++;
    const i = y * W + x;
    if (y < 2 || type[i] !== M.FEED || f.liq[i] < (PORE >> 3) * 6 || rooted(w, i) || w.fx[i] !== 0) continue;
    const over = i - W, run = type[over] === M.EMPTY ? (f.tr[over] + f.tr[over - 1]) >> 1 : 0, a = run < 0 ? -run : run;
    if (a > FULL >> 7 && chance(rng, Math.min(16000, a >> 4))) {
      const s = run > 0 ? 1 : -1;
      w.fx[i] = s * 2; w.fy[i] = type[i + s] === M.EMPTY ? 0 : -1;
      continue;
    }
    if (f.liq[i] < PORE - (PORE >> 4) || !chance(rng, 700)) continue;
    const l = type[i - 1] === M.EMPTY && type[i - 2 + W] === M.EMPTY, r = type[i + 1] === M.EMPTY && type[i + 2 + W] === M.EMPTY;
    if (l !== r) w.fx[i] = r ? 2 : -2;
  }
}

// ---------- tools ----------
export type EnvKey = 'rule' | 'mode' | 'wind' | 'warm' | 'hour' | 'season' | 'bolts';
/** A change of weather. `rule` takes the bit, negative to switch it off. */
export function setEnv(w: World, e: Env, key: EnvKey, value: number): void {
  const v = Math.round(value);
  if (key === 'rule') {
    const b = Math.abs(v) & EV_KNOWN;
    e.rules = v > 0 ? e.rules | b : e.rules & ~b;
    if (b & EV.heat && v < 0) w.params.ambient = Math.fround((e.climate.base + e.warm) / 1000);
  } else if (key === 'mode') e.mode = v >= 0 && v <= 3 ? v : 0;
  else if (key === 'wind') e.hold = v === FREE_WIND ? v : Math.max(-256, Math.min(256, v));
  else if (key === 'warm') e.warm = Math.max(-150, Math.min(150, v));
  else if (key === 'hour') e.clock = e.clock - (e.clock % DAY) + (((v % DAY) + DAY) % DAY);
  else if (key === 'season') e.clock = e.clock - (e.clock % YEAR) + (v & 3) * (YEAR >> 2) + DAY + (e.clock % DAY);
}
/** Puts snow down in an empty cell. */
export function pourSnow(w: World, f: Fluid, e: Env, i: number): void {
  if (!open(w, f, i) || f.liq[i] > FULL >> 1) return;
  const d = Math.max(0, SNOW - e.snow[i]);
  e.snow[i] += d;
  f.added += d;
  e.anySnow = true;
}
export function eraseSnow(f: Fluid, e: Env, i: number): void {
  f.added -= e.snow[i];
  e.snow[i] = 0;
}
