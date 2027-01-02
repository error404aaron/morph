/** v15: one page that says whether this phone runs MORPH as it should. Each line is measured at that moment; nothing is sent anywhere. */
import answers from './answers.json';
import { getExperiment } from '../sim/experiments';
import { step, stepParts } from '../sim/step';
import { hashWorld } from '../sim/hash';
import { cloneWorld, type World } from '../sim/world';
import { MODULES } from './modules';
import { mb, worldBytes } from './memory';
import { getSave, listSaves } from './storage';
import { whole } from './recovery';
import { chipLine } from './gpuwater';

export interface Line { name: string; ok: boolean | null; text: string }
const pause = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

/** Does this phone compute what the reference computed? `answers.json` was made in Node; each world is run here and compared to the last bit. */
export async function checkAnswers(table: Record<string, string> = answers.hash): Promise<Line> {
  const t = performance.now(), wrong: string[] = [];
  for (const [id, want] of Object.entries(table)) { const w = getExperiment(id).build(1); for (let i = 0; i < answers.ticks; i++) step(w); if (hashWorld(w) !== want) wrong.push(getExperiment(id).name); await pause(); }
  const n = Object.keys(table).length, s = ((performance.now() - t) / 1000).toFixed(1);
  return { name: 'Simulation', ok: wrong.length === 0, text: wrong.length ? `${wrong.length} of ${n} worlds come out differently from the reference: ${wrong.join(', ')}. Saves from here may not replay elsewhere.` : `${n} worlds run ${answers.ticks} ticks each give the reference states to the last bit (${s} s)` };
}

/** Milliseconds of a tick by part, on a copy of the world that is open. */
export async function costs(w: World, ticks = 120): Promise<{ ms: Record<string, number>; total: number }> {
  const c = cloneWorld(w), ms: Record<string, number> = {};
  for (let i = 0; i < 20; i++) step(c);
  // the clock of a browser is coarse, so the same few ticks are summed many times over
  for (let i = 0; i < ticks; i++) { stepParts(c, () => performance.now(), ms); if (i % 20 === 19) await pause(); }
  let total = 0;
  for (const k of Object.keys(ms)) { ms[k] /= ticks; total += ms[k]; }
  return { ms, total };
}

async function saves(): Promise<Line> {
  try {
    const all = await listSaves(); let bad = 0, n = 0;
    for (const s of all) { if (s.id.startsWith('aside-')) continue; n++; const r = await getSave(s.id); if (r && !whole(r)) bad++; }
    const aside = all.filter((s) => s.id.startsWith('aside-')).length, est = await navigator.storage?.estimate?.().catch(() => null), kept = await navigator.storage?.persisted?.().catch(() => false);
    return { name: 'Saves', ok: bad === 0, text: `${n} stored${bad ? `, ${bad} damaged` : ', all whole'}${aside ? `, ${aside} set aside` : ''}. ${est?.usage !== undefined ? `${mb(est.usage)} used on this phone. ` : ''}${kept ? 'The phone keeps them.' : 'The phone may clear them when it is short of room: save to a file what matters.'}` };
  } catch (e) { return { name: 'Saves', ok: false, text: `Storage cannot be read: ${(e as Error).message}` }; }
}
async function offline(): Promise<Line> {
  if (!('serviceWorker' in navigator)) return { name: 'Offline', ok: null, text: 'This browser mode keeps no offline copy.' };
  const mine = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src;
  if (!mine) return { name: 'Offline', ok: null, text: 'One file, nothing to fetch.' };
  const have = await caches.match(mine).catch(() => undefined), on = !!navigator.serviceWorker.controller;
  return { name: 'Offline', ok: !!have && on ? true : null, text: have && on ? 'This build is on the phone and starts without a network.' : 'Not ready yet. It is, a moment after the first start with a network.' };
}

export interface Facts { world: World; gpu: { bytes: number; count: number } | null; chip: string; lost: number; strain: number; warm: boolean; pace: number; log: number; logBytes: number; errors: string[] }
/** Every line, one after the other, so the page fills while it works. */
export async function* run(f: Facts): AsyncGenerator<Line> {
  yield await checkAnswers();
  const c = await costs(f.world), named = MODULES.filter((m) => m.step && c.ms[m.step] !== undefined && (m.layer === undefined || f.world.ext?.[m.layer])), part = (k: string): number => (k === 'matter' ? c.ms.matter + c.ms.heat : c.ms[k]);
  yield { name: 'Cost of a tick', ok: c.total < 8 ? true : null, text: `${c.total.toFixed(2)} ms of 16.7. ${named.map((m) => `${m.name} ${part(m.step!).toFixed(2)}`).join(', ')}` };
  const b = worldBytes(f.world), sum = Object.values(b).reduce((x, y) => x + y, 0);
  yield { name: 'Memory', ok: true, text: `World ${mb(sum)}. Record ${f.log} entries, about ${mb(f.logBytes)}. ${f.gpu ? `Pictures ${mb(f.gpu.bytes)} in ${f.gpu.count}.` : 'Classic keeps no pictures on the chip.'}` };
  yield { name: 'Graphics', ok: f.lost === 0, text: `${f.chip}${f.lost ? `. The phone has taken the picture away ${f.lost} times since the start` : ''}` };
  await pause();
  yield chipLine(f.world.ext?.fluid && (f.world.params.gx || f.world.params.gy) ? f.world : getExperiment('pond').build(1));
  yield { name: 'Heat', ok: f.warm ? null : true, text: f.warm ? `A tick costs ${Math.round((f.strain - 1) * 100)}% more than in this scene's first minute: the phone has slowed itself down.` : 'No sign that the phone has slowed itself down.' };
  yield await saves();
  yield await offline();
  yield { name: 'Faults', ok: f.errors.length === 0, text: f.errors.length ? f.errors.slice(-5).join(' | ') : 'None since the start.' };
}
