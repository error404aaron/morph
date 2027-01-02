/**
 * v15 scene editor, the part with a screen. While it is on the world stands still at tick 0 and the finger draws shapes into a list
 * (sim/recipe.ts). Weather, life, gravity and mutation are set with the sheets the app already has: what they say when the scene is kept goes with it.
 */
import type { App } from './main';
import { Engine } from '../sim/engine';
import { cloneWorld, copyInto, type World } from '../sim/world';
import { CUSTOM, getExperiment } from '../sim/experiments';
import { encodeSave, makeSave } from '../sim/serialize';
import { closeLayers, emptyRecipe, LAYER, LAYER_NAMES, MAX_OPS, stamp, type Op, type Recipe, type Shape, type What } from '../sim/recipe';
import { DAY, seasonOf } from '../sim/env';
import { deleteSave, getSave, listSaves, putSave } from './storage';

const SHAPES: [Shape | 'line', string, string][] = [
  ['path', 'Free', '<path d="M4 17c3-9 6-10 8-5s5 3 8-4"/>'], ['line', 'Line', '<path d="M5 19 19 5"/>'], ['box', 'Box', '<rect x="5" y="6" width="14" height="12" rx="1"/>'],
  ['oval', 'Oval', '<ellipse cx="12" cy="12" rx="8" ry="6"/>'], ['fill', 'Fill', '<path d="M5 11l7-7 7 7-7 7zM20 15c1.5 2 1.5 4 0 4s-1.500-2 0-4"/>'],
];
const svg = (d: string): string => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const el = (html: string): HTMLElement => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
const $ = (q: string, r: ParentNode = document): HTMLElement => r.querySelector(q) as HTMLElement;

export class Editor {
  on = false;
  recipe: Recipe = emptyRecipe(1);
  shape: Shape | 'line' = 'path';
  solid = true;
  /** 'soil' or 'erase' when one of the two chips of the editor is chosen instead of a matter of the app. */
  extra: 'soil' | 'erase' | null = null;
  private undone: Op[] = [];
  private before: { engine: Engine; recipe: Recipe | null; playing: boolean } | null = null;
  private clean: World | null = null;
  private cur: Op | null = null;
  private keepId: string | null = null;
  private bar: HTMLElement | null = null;

  constructor(private app: App) {}

  // ---------- on and off ----------
  begin(r: Recipe, keepId: string | null = null): void {
    const a = this.app;
    this.before ??= { engine: a.engine, recipe: a.recipe, playing: a.playing };
    this.recipe = structuredClone(r);
    this.keepId = keepId; this.undone = []; this.cur = null; this.extra = null;
    this.on = true;
    a.playing = false;
    this.rebuild();
    this.screen();
    a.closeSheets();
    a.toast('Draw with the shapes below. Done keeps the scene.', '', 3600);
  }
  cancel(): void {
    const b = this.before, a = this.app;
    this.off();
    if (!b) return;
    a.useRecipe(b.recipe); a.engine = b.engine; a.playing = b.playing;
    a.snap(); a.syncControls();
  }
  /** Keeps the scene under its name and opens it. */
  async done(name: string): Promise<void> {
    const a = this.app, r = this.harvest();
    r.name = name.trim().slice(0, 40) || 'My scene';
    a.useRecipe(r);
    const e = new Engine(CUSTOM, r.seed), id = this.keepId ?? `scene-${Date.now()}`;
    try { await putSave({ id, name: r.name, createdAt: new Date().toISOString(), experimentId: CUSTOM, tick: 0, bytes: await encodeSave({ ...makeSave(r.name, CUSTOM, r.seed, e.world, e.base, []), scene: r }) }); } catch (err) { a.toast(`Could not keep the scene: ${(err as Error).message}`, 'err', 4000); return; }
    this.off();
    a.engine = e; a.playing = true; a.dirty = true;
    a.snap(); a.syncControls(); a.closeSheets();
    a.toast(`${r.name} is kept under My scenes`, 'ok', 3200);
  }
  private off(): void { this.on = false; this.before = null; this.clean = null; document.body.classList.remove('editing'); }

  // ---------- the list ----------
  /** What the sheets and the menu have set in the meantime, read back from the world into the list. */
  private harvest(): Recipe {
    const w = this.app.engine.world, r = this.recipe, e = w.ext?.env, l = w.ext?.life;
    r.gx = Math.sign(w.params.gx); r.gy = Math.sign(w.params.gy); r.mutation = Math.round(w.params.mutation);
    if (e) r.sky = { mode: e.mode, hour: Math.round(((e.clock % DAY) * 24) / DAY) % 24, season: seasonOf(e), wind: Math.round(e.hold), warm: Math.round(e.warm), rules: e.rules, bolts: w.ext!.strikes?.bolts ?? 0 };
    if (l) r.life = { rules: l.rules, custom: l.custom.map((c) => ({ ...c })) };
    return r;
  }
  private rebuild(): void {
    const a = this.app, r = this.recipe;
    a.useRecipe(r);
    a.engine = new Engine(CUSTOM, r.seed);
    a.snap(); a.syncControls(); this.sync();
  }
  undo(): void { const r = this.harvest(), op = r.ops.pop(); if (!op) return; this.undone.push(op); this.rebuild(); }
  redo(): void { const op = this.undone.pop(); if (!op) return; this.harvest().ops.push(op); this.rebuild(); }
  layers(l: number): void { const r = this.harvest(); r.layers = closeLayers(l); if (!(r.layers & LAYER.weather)) delete r.sky; if (!(r.layers & LAYER.structure)) delete r.life; this.rebuild(); }

  // ---------- drawing ----------
  private what(): What {
    const a = this.app;
    if (this.extra === 'erase') return { e: 1 };
    if (this.extra === 'soil') return { soil: 1 };
    if (a.seed !== null && a.engine.world.ext?.plants) return { s: a.seed };
    if (a.pour && a.engine.world.ext?.fluid) return { p: a.pour };
    return { m: a.mat };
  }
  /** The finger is at a cell. */
  move(x: number, y: number): void {
    const w = this.app.engine.world;
    if (!this.cur) {
      if (this.recipe.ops.length >= MAX_OPS) { this.app.toast(`A scene holds at most ${MAX_OPS} strokes`); return; }
      this.clean = cloneWorld(w);
      this.cur = { s: this.shape === 'line' ? 'path' : this.shape, w: this.what(), r: this.shape === 'fill' ? 0 : this.app.brush - 1, solid: this.solid, xy: [x, y] };
    } else {
      const q = this.cur.xy, n = q.length;
      if (q[n - 2] === x && q[n - 1] === y) return;
      if (this.shape === 'path' && n < 1200) q.push(x, y); else if (this.shape === 'fill') return; else { q.length = 2; q.push(x, y); }
    }
    copyInto(w, this.clean!);
    stamp(w, this.cur);
  }
  /** The finger is lifted: the stroke is part of the scene. */
  end(): void {
    if (!this.cur) return;
    this.recipe.ops.push(this.cur); this.cur = null; this.clean = null; this.undone = [];
    this.sync();
  }

  // ---------- screen ----------
  private screen(): void {
    document.body.classList.add('editing');
    if (!this.bar) {
      this.bar = el(`<div id="edit-bar">
        <div class="row tools" role="toolbar" aria-label="Shapes">${SHAPES.map(([id, n, d]) => `<button class="tool" data-shape="${id}" aria-pressed="false">${svg(d)}<span>${n}</span></button>`).join('')}<button class="tool" id="ed-solid" aria-pressed="true">${svg('<rect x="5" y="6" width="14" height="12" rx="1" fill="currentColor"/>')}<span>Solid</span></button></div>
        <div class="row tools"><button class="tool" id="ed-undo">${svg('<path d="M9 7 4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2"/>')}<span>Undo</span></button><button class="tool" id="ed-redo">${svg('<path d="m15 7 5 5-5 5M20 12H10a5 5 0 0 0 0 10h2"/>')}<span>Redo</span></button><button class="tool" id="ed-size"><b id="ed-size-n">1</b><span>Size</span></button><button class="tool" id="ed-layers">${svg('<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>')}<span>Layers</span></button><button class="tool" id="ed-cancel">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}<span>Cancel</span></button><button class="tool go" id="ed-done">${svg('<path d="m5 13 5 5L20 7"/>')}<span>Done</span></button></div></div>`);
      $('#dock').append(this.bar);
      this.bar.addEventListener('click', (e) => {
        const b = (e.target as HTMLElement).closest('button'); if (!b) return;
        if (b.dataset.shape) this.shape = b.dataset.shape as Shape;
        else if (b.id === 'ed-solid') this.solid = !this.solid;
        else if (b.id === 'ed-undo') this.undo();
        else if (b.id === 'ed-redo') this.redo();
        else if (b.id === 'ed-size') this.app.brush = (this.app.brush % 4) + 1;
        else if (b.id === 'ed-layers') this.openLayers();
        else if (b.id === 'ed-cancel') this.cancel();
        else if (b.id === 'ed-done') { ($('#done-name') as HTMLInputElement).value = this.recipe.name; this.app.openSheet('done-sheet'); }
        this.sync();
      });
      const mats = $('#mats');
      for (const [id, n, c] of [['erase', 'Erase', 'transparent;box-shadow:inset 0 0 0 1.5px currentColor'], ['soil', 'Soil', '#6b4a2f']]) mats.prepend(el(`<button class="chip only-edit" data-extra="${id}" aria-pressed="false"><span class="sw" style="background:${c}"></span>${n}</button>`));
      mats.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button') as HTMLElement | null; if (!b || !this.on) return; this.extra = (b.dataset.extra as 'soil' | 'erase' | undefined) ?? null; this.app.syncControls(); this.sync(); });
    }
    this.sync();
  }
  sync(): void {
    if (!this.bar || !this.on) return;
    this.bar.querySelectorAll<HTMLElement>('[data-shape]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shape === this.shape)));
    $('#ed-solid').setAttribute('aria-pressed', String(this.solid)); ($('#ed-solid') as HTMLButtonElement).disabled = this.shape !== 'box' && this.shape !== 'oval';
    ($('#ed-undo') as HTMLButtonElement).disabled = this.recipe.ops.length === 0; ($('#ed-redo') as HTMLButtonElement).disabled = this.undone.length === 0;
    $('#ed-size-n').textContent = String(this.app.brush);
    document.querySelectorAll<HTMLElement>('#mats .chip').forEach((b) => { if (b.dataset.extra) b.setAttribute('aria-pressed', String(b.dataset.extra === this.extra)); else if (this.extra) b.setAttribute('aria-pressed', 'false'); });
  }
  private openLayers(): void { this.app.openSheet('layers-sheet'); this.syncLayers(); }
  private syncLayers(): void { const l = closeLayers(this.recipe.layers); document.querySelectorAll<HTMLElement>('#layers-sheet [data-layer]').forEach((b) => b.setAttribute('aria-checked', String((l & Number(b.dataset.layer)) !== 0))); }

  /** The sheets of the editor and the list of one's own scenes in the picker. */
  build(root: HTMLElement): void {
    const list = el(`<div id="mine"><h3>My scenes</h3><div id="mine-list"></div><div class="btn-row"><button class="btn accent" id="make-btn">Make a scene</button><button class="btn" id="make-from">Start from this one</button></div></div>`);
    $('#exp-sheet h2', root).after(list);
    root.append(
      el(`<div class="sheet" id="layers-sheet" role="dialog" aria-label="Layers"><div class="grab"></div><h2>Layers</h2>${LAYER_NAMES.map(([k, n, t]) => `<div class="row-between"><span>${n} <span class="muted small">${t}</span></span><button class="switch" data-layer="${LAYER[k]}" role="switch" aria-checked="false" aria-label="${n}"></button></div>`).join('')}<p class="muted small">With Weather or Structure on, their buttons appear at the top. What you set there goes into the scene, like gravity and mutation in the menu.</p></div>`),
      el(`<div class="sheet" id="done-sheet" role="dialog" aria-label="Keep the scene"><div class="grab"></div><h2>Keep this scene</h2><input class="text" id="done-name" maxlength="40" aria-label="Name" autocomplete="off" /><div class="btn-row" style="margin-top:12px"><button class="btn accent" id="done-go">Keep and play</button></div></div>`),
    );
    $('#make-btn', root).addEventListener('click', () => this.begin(emptyRecipe((Date.now() % 1_000_000) + 2)));
    $('#make-from', root).addEventListener('click', () => this.begin(this.fromOpen()));
    $('#done-go', root).addEventListener('click', () => void this.done(($('#done-name') as HTMLInputElement).value));
    $('#layers-sheet', root).addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('[data-layer]') as HTMLElement | null; if (!b) return; const v = Number(b.dataset.layer), have = closeLayers(this.recipe.layers); this.layers(have & v ? (v === LAYER.water ? 0 : have & ~v) : have | v); this.syncLayers(); });
    $('#mine-list', root).addEventListener('click', (e) => void this.pick(e.target as HTMLElement));
  }
  /** The scene that is open, as a start: its layers stay, and what is drawn comes on top. */
  private fromOpen(): Recipe {
    const a = this.app, e = a.engine;
    if (e.experimentId === CUSTOM && a.recipe) return { ...structuredClone(a.recipe), name: `${a.recipe.name} 2`.slice(0, 40) };
    const w = getExperiment(e.experimentId).build(e.seed), x = w.ext, r = emptyRecipe(e.seed);
    return { ...r, name: `My ${getExperiment(e.experimentId).name}`, base: e.experimentId, layers: (x?.fluid ? 1 : 0) | (x?.plants ? 2 : 0) | (x?.env ? 4 : 0) | (x?.life ? 8 : 0), gx: Math.sign(w.params.gx), gy: Math.sign(w.params.gy), ambient: w.params.ambient, mutation: w.params.mutation };
  }
  async refresh(): Promise<void> {
    const box = $('#mine-list'), all = await listSaves().catch(() => []);
    box.innerHTML = '';
    for (const s of all.filter((x) => x.id.startsWith('scene-'))) {
      const row = el(`<div class="slot" data-scene="${s.id}"><div class="meta"><div class="n"></div></div><button class="btn" data-act="open">Play</button><button class="btn" data-act="edit">Edit</button><button class="btn del" data-act="del" aria-label="Delete scene">✕</button></div>`);
      $('.n', row).textContent = s.name;
      box.append(row);
    }
    if (!box.children.length) box.append(el('<p class="muted small">None yet. Draw one from an empty box, or start from the scene that is open.</p>'));
  }
  private async pick(t: HTMLElement): Promise<void> {
    const b = t.closest('[data-act]') as HTMLElement | null, id = (t.closest('[data-scene]') as HTMLElement | null)?.dataset.scene;
    if (!b || !id) return;
    if (b.dataset.act === 'del') { if (b.textContent === 'Sure?') { await deleteSave(id); await this.refresh(); } else { b.textContent = 'Sure?'; setTimeout(() => { b.textContent = '✕'; }, 3000); } return; }
    if (!(await getSave(id)) || !(await this.app.loadSlot(id))) return;
    if (b.dataset.act === 'edit' && this.app.recipe) this.begin(this.app.recipe, id);
    else { this.app.playing = true; this.app.syncControls(); }
  }
}
