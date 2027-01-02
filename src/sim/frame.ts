/**
 * v14.1 to v14.3: structure that carries load, grows stronger where it is used, cracks, falls and heals.
 *
 * Every cell weighs something and passes it on through its bonds to what holds the structure: bedrock, or whatever it stands on. That flow is found
 * the way water finds its level, as a pressure (`pot`) that is worked on a little every tick, so a new load is felt along a span within
 * a second or two. It is a net, without bending; what a beam gains by being deep is put in the strength of its side bonds, which
 * grows with the root of the depth there. For an even beam that gives the lengths the bending rule gives.
 */
import { M } from './materials';
import { chance } from './rng';
import type { World } from './world';
import { FULL, THICK } from './fluid';
import { SNOW } from './env';
import { moveCell } from './step';
import { BASE, dropFrame, LV, type Life } from './life';

/** What one bond of a fresh cell bears: sideways (times the root of the depth), hanging, and standing. */
const SIDE = 20, HANG = 60, STAND = 300;
/** Ticks of a doubled load a bond stands before it gives way. */
const WEAR = 6;
const LEAST = 128, MOST = 1024, STORE = 768;
/** How hard the pressure is pulled to its answer in each pass: near 2 for long spans. */
const PULL = 1.88;
/** A cell is this much stiffer standing than it is sideways, so a tall tower does not lean its weight on a low one through a footbridge. */
const STIFF = 24;

export function stepFrame(w: World, l: Life): void {
  const phase = w.tick & 3, R = l.rules, gy = w.params.gy, dn = gy > 0 ? w.w : gy < 0 ? -w.w : 0;
  survey(w, l);
  if (l.n === 0) { l.falling = 0; return; }
  if (R & LV.stress) {
    if (dn !== 0) {
      load(w, l, dn);
      spread(w, l, dn);
      if (phase === 0 || l.falling !== 0) { fall(w, l, dn); if (l.falling !== 0) survey(w, l); } // places have changed
      if (phase === 1) test(w, l, dn);
    }
  } else l.falling = 0;
  if (phase !== 1) return;
  if ((R & LV.stress) === 0 || dn === 0) for (let q = 0; q < l.n; q++) l.use[l.list[q]] = 0;
  else { survey(w, l); if (R & LV.adapt) strengthen(w, l); }
  if (R & LV.heal) heal(w, l, dn);
}

/** The cells of structure there are; what a brush or a fire took away leaves the count. */
function survey(w: World, l: Life): void {
  const { frame, list, deep, brk } = l, { type } = w, n = w.n, W = w.w;
  let k = 0;
  for (let i = 0; i < n; i++) if (frame[i] !== 0) { if (type[i] === M.WALL) list[k++] = i; else dropFrame(l, i); }
  l.n = k;
  // depth of the section each cell is part of: unbroken cells above and below it
  for (let q = 0; q < k; q++) { const i = list[q]; deep[i] = frame[i - W] !== 0 && (brk[i - W] & 2) === 0 ? Math.min(64, deep[i - W] + 1) : 1; }
  for (let q = k - 1; q >= 0; q--) { const i = list[q]; if (frame[i + W] !== 0 && (brk[i] & 2) === 0) deep[i] = deep[i + W]; }
}

/** What each cell has to carry: itself, and what lies on it. */
function load(w: World, l: Life, dn: number): void {
  const { list, weight, frame } = l, { type } = w, f = w.ext!.fluid!, e = w.ext!.env;
  for (let q = 0; q < l.n; q++) {
    const i = list[q];
    let t = 1;
    for (let k = 1, j = i - dn; k <= 16 && j >= 0 && j < w.n && frame[j] === 0; k++, j -= dn) {
      const m = type[j], wet = f.liq[j] + f.ice[j];
      if (m === M.WALL) break;
      if (m === M.EMPTY && wet === 0) { if (e && k === 1 && e.snow[j] > 0) t += (0.4 * e.snow[j]) / SNOW; else if (!e || e.snow[j] === 0) break; else { t += (0.4 * e.snow[j]) / SNOW; } continue; }
      t += (m === M.EMPTY ? 0 : m === M.FEED ? 0.6 : 1) + (0.5 * wet) / FULL;
    }
    weight[i] = t;
  }
}

const solid = (w: World, l: Life, j: number): boolean => w.type[j] !== M.EMPTY && l.frame[j] === 0;
const bedrock = (w: World, l: Life, j: number): boolean => w.type[j] === M.WALL && l.frame[j] === 0;

/** One pass of the load toward what holds it. Always in the same order: turning round each time takes ten times as long to settle. */
function spread(w: World, l: Life, dn: number): void {
  const { list, pot, brk, frame, weight } = l, n = l.n, W = w.w;
  const up = -dn, belowBit = (i: number): number => brk[dn > 0 ? i : i - W] & 2, aboveBit = (i: number): number => brk[dn > 0 ? i - W : i] & 2;
  for (let q = 0; q < n; q++) {
    const i = list[q], p = pot[i];
    let k = 0, s = weight[i];
    let j = i - 1;
    if (frame[j] !== 0) { if ((brk[j] & 1) === 0) { k++; s += pot[j]; } } else if (bedrock(w, l, j) && (brk[j] & 1) === 0) k++;
    j = i + 1;
    if (frame[j] !== 0) { if ((brk[i] & 1) === 0) { k++; s += pot[j]; } } else if (bedrock(w, l, j) && (brk[i] & 1) === 0) k++;
    j = i + dn;
    if (frame[j] !== 0) { if (belowBit(i) === 0 || p > pot[j]) { k += STIFF; s += STIFF * pot[j]; } } else if (solid(w, l, j)) k += STIFF; // it stands on what is there
    j = i + up;
    if (frame[j] !== 0) { if (aboveBit(i) === 0 || pot[j] > p) { k += STIFF; s += STIFF * pot[j]; } } else if (bedrock(w, l, j) && aboveBit(i) === 0) k += STIFF;
    if (k === 0) { pot[i] = 0; continue; }
    const v = p + PULL * (s / k - p);
    pot[i] = v < 0 ? 0 : v > 60000 ? 60000 : v;
  }
}

/** Every bond against what it can bear. Overload wears it; enough of it breaks the bond. */
function test(w: World, l: Life, dn: number): void {
  const { list, pot, brk, frame, str, deep, use, th, tv } = l, n = l.n, W = w.w;
  for (let q = 0; q < n; q++) use[list[q]] = 0;
  const side = (i: number, j: number, at: number): void => { // the bond between two cells in a row, kept at the left one
    if (brk[at] & 1) return;
    const a = frame[i] !== 0, b = frame[j] !== 0, d = (a ? pot[i] : 0) - (b ? pot[j] : 0), x = d < 0 ? -d : d;
    const s = a && b ? Math.min(str[i], str[j]) : a ? str[i] : str[j], h = a && b ? Math.min(deep[i], deep[j]) : a ? deep[i] : deep[j];
    const r = (x * BASE) / (SIDE * s * Math.sqrt(h));
    if (a && r > use[i]) use[i] = r;
    if (b && r > use[j]) use[j] = r;
    const t = worn(th[at], r);
    if (t >= 255) { brk[at] |= 1; th[at] = 0; } else th[at] = t;
  };
  const tall = (i: number, j: number, at: number): void => { // i above j, kept at the upper one
    const a = frame[i] !== 0, b = frame[j] !== 0, d = (a ? pot[i] : 0) - (b ? pot[j] : 0), down = (dn > 0 ? d : -d) * STIFF;
    const s = a && b ? Math.min(str[i], str[j]) : a ? str[i] : str[j], stands = down >= 0;
    if (brk[at] & 2 && !stands) return;
    const r = ((stands ? down : -down) * BASE) / ((stands ? STAND : HANG) * s);
    if (a && r > use[i]) use[i] = r;
    if (b && r > use[j]) use[j] = r;
    if (brk[at] & 2) return;
    const t = worn(tv[at], r);
    if (t >= 255) { brk[at] |= 2; tv[at] = 0; } else tv[at] = t;
  };
  for (let q = 0; q < n; q++) {
    const i = list[q];
    if (frame[i - 1] === 0 && bedrock(w, l, i - 1)) side(i - 1, i, i - 1);
    if (frame[i + 1] !== 0 || bedrock(w, l, i + 1)) side(i, i + 1, i);
    if (frame[i - W] === 0 && bedrock(w, l, i - W)) tall(i - W, i, i - W);
    if (frame[i + W] !== 0 || solid(w, l, i + W)) tall(i, i + W, i);
  }
}
function worn(t: number, r: number): number {
  if (r <= 1) return t > 2 ? t - 2 : 0;
  return Math.min(255, t + Math.ceil((Math.min(3, r - 1) * 255) / WEAR));
}

/** Strength moves to where the load is, a little at a time, from the idle neighbour. */
function strengthen(w: World, l: Life): void {
  const { list, str, use, brk, frame } = l, W = w.w;
  const pass = (a: number, b: number): void => {
    const d = use[a] - use[b], to = d > 0 ? a : b, from = d > 0 ? b : a, x = d > 0 ? d : -d;
    if (x < 0.004) return;
    const m = Math.min(1 + Math.floor(x * 24), str[from] - LEAST, MOST - str[to]);
    if (m <= 0) return;
    str[from] -= m; str[to] += m;
  };
  for (let q = 0; q < l.n; q++) {
    const i = list[q];
    if (frame[i + 1] !== 0 && (brk[i] & 1) === 0) pass(i, i + 1);
    if (frame[i + W] !== 0 && (brk[i] & 2) === 0) pass(i, i + W);
  }
}

// ---------- falling ----------
/** Finds the parts nothing holds any more and lets each fall a cell, all of it or none of it; what lands hard breaks. */
function fall(w: World, l: Life, dn: number): void {
  const { list, lab, stack, brk, frame, drop } = l, { type } = w, n = l.n, W = w.w, up = -dn;
  for (let q = 0; q < n; q++) lab[list[q]] = 0;
  const off = [1, -1, W, -W];
  const whole = (i: number, d: number): boolean => (d === 1 ? brk[i] & 1 : d === -1 ? brk[i - 1] & 1 : d === W ? brk[i] & 2 : brk[i - W] & 2) === 0;
  let top = 0;
  for (let q = 0; q < n; q++) {
    const i = list[q];
    if (solid(w, l, i + dn) || (bedrock(w, l, i - 1) && whole(i, -1)) || (bedrock(w, l, i + 1) && whole(i, 1)) || (bedrock(w, l, i + up) && whole(i, up))) { lab[i] = 1; stack[top++] = i; }
  }
  while (top > 0) {
    const i = stack[--top];
    for (const d of off) { const j = i + d; if (frame[j] !== 0 && lab[j] === 0 && (d === up || whole(i, d))) { lab[j] = 1; stack[top++] = j; } }
  }
  // what has come to rest
  for (let q = 0; q < n; q++) {
    const i = list[q], h = drop[i];
    if (h === 0 || lab[i] !== 1) continue;
    drop[i] = 0;
    const stands = type[i + dn] !== M.EMPTY;
    if (h > 3 && chance(l.rng, Math.min(50000, (h - 3) * (stands ? 2600 : 420)))) brk[i] |= 1;
    if (h > 3 && chance(l.rng, Math.min(50000, (h - 3) * (stands ? 2600 : 420)))) brk[i] |= 2;
    if (stands && h > 9 && chance(l.rng, Math.min(40000, (h - 9) * 1500))) { dropFrame(l, i); type[i] = M.FEED; }
  }
  let parts = 1, moving = 0;
  for (let q = 0; q < n; q++) {
    const s = list[q];
    if (frame[s] === 0 || lab[s] !== 0) continue;
    const id = ++parts;
    let a = 0, b = 0;
    stack[b++] = s; lab[s] = id;
    while (a < b) { const i = stack[a++]; for (const d of off) { const j = i + d; if (frame[j] !== 0 && lab[j] === 0 && whole(i, d)) { lab[j] = id; stack[b++] = j; } } }
    moving++;
    let clear = true;
    for (let k = 0; k < b && clear; k++) { const t = stack[k] + dn; if (t < 0 || t >= w.n || !(frame[t] !== 0 ? lab[t] === id : type[t] === M.EMPTY && w.ext!.fluid!.ice[t] < THICK)) clear = false; }
    if (!clear) continue; // on another part that is itself about to fall
    const part = stack.subarray(0, b);
    part.sort();
    for (let k = 0; k < b; k++) shift(w, l, part[dn > 0 ? b - 1 - k : k], dn);
    // what it now touches it only leans on
    for (let k = 0; k < b; k++) lab[(part[k] += dn)] = id;
    for (let k = 0; k < b; k++) {
      const i = part[k];
      for (const d of off) { const j = i + d; if (type[j] === M.WALL && (frame[j] === 0 || lab[j] !== id)) { if (d === 1) brk[i] |= 1; else if (d === -1) brk[j] |= 1; else if (d === W) brk[i] |= 2; else brk[j] |= 2; } }
    }
  }
  l.falling = moving;
}
function shift(w: World, l: Life, i: number, dn: number): void {
  const t = i + dn;
  moveCell(w, i, t, (w.tick + 1) >>> 0);
  for (const a of [l.str, l.fed, l.pot, l.brk, l.th, l.tv, l.call] as Uint8Array[]) { a[t] = a[i]; a[i] = 0; }
  l.drop[t] = l.drop[i] < 255 ? l.drop[i] + 1 : 255; l.drop[i] = 0;
  l.frame[t] = 1; l.frame[i] = 0; l.lab[i] = 0;
}

// ---------- healing ----------
/** A gap calls; the call fades along the body; stores flow to where it is loudest, grains are taken in on the way, and the edge builds into the gap. */
function heal(w: World, l: Life, dn: number): void {
  const { list, call, fed, plan, frame, brk, str, use } = l, { type } = w, n = l.n, W = w.w, off = [1, -1, W, -W], f = w.ext!.fluid!;
  const gap = (j: number): boolean => plan[j] === 1 && frame[j] === 0 && type[j] === M.EMPTY && f.ice[j] < THICK;
  const back = (w.tick & 4) !== 0;
  for (let q = 0; q < n; q++) {
    const i = list[back ? n - 1 - q : q];
    let c = 0, g = 0;
    for (const d of off) { const j = i + d; if (frame[j] !== 0) { if (call[j] > c) c = call[j]; } else if (gap(j)) g++; }
    c = g > 0 ? 255 : c > 2 ? c - 2 : 0;
    call[i] = c;
    if (c === 0) continue;
    if (fed[i] < STORE) for (const d of off) {
      const j = i + d;
      if (d === dn || type[j] !== M.FEED || fed[i] + BASE > STORE || !chance(l.rng, 9000)) continue; // never the ground it stands on
      type[j] = M.EMPTY; w.energy[j] = w.gene[j] = 0; w.age[j] = 0;
      fed[i] += BASE; l.bound += BASE;
    }
    for (const d of [1, W]) { // each pair once
      const j = i + d;
      if (frame[j] === 0) continue;
      const dc = call[j] - c, from = dc > 0 ? i : j, to = dc > 0 ? j : i, m = Math.min(fed[from], dc === 0 ? 0 : 64, STORE - fed[to]);
      if (m > 0) { fed[from] -= m; fed[to] += m; }
    }
    if (g > 0 && fed[i] >= BASE) for (const d of off) {
      const j = i + d;
      if (!gap(j) || fed[i] < BASE || !chance(l.rng, 12000)) continue;
      fed[i] -= BASE;
      type[j] = M.WALL; w.energy[j] = w.gene[j] = 0; w.age[j] = 0; w.blue[j] = 0;
      frame[j] = 1; str[j] = BASE; fed[j] = 0; l.pot[j] = l.pot[i]; l.drop[j] = 0; call[j] = 0;
      brk[j] = 0; l.th[j] = l.tv[j] = 0;
      if (type[j - 1] === M.WALL) brk[j - 1] &= ~1;
      if (type[j - W] === M.WALL) brk[j - W] &= ~2;
    }
  }
  // cracks close while they are at rest
  for (let q = 0; q < n; q++) {
    const i = list[q];
    if (brk[i] === 0 || plan[i] === 0 || use[i] > 0.6) continue;
    if (brk[i] & 1 && plan[i + 1] && frame[i + 1] && chance(l.rng, 600)) brk[i] &= ~1;
    else if (brk[i] & 2 && plan[i + W] && frame[i + W] && chance(l.rng, 600)) brk[i] &= ~2;
  }
}
