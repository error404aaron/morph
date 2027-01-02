/** v15: a world as a file. Out: through the phone's share sheet where there is one, otherwise as a download. In: opened, measured, checked, then loaded. */
import { parseSave, type LoadedSave } from '../sim/serialize';
import { checkLog, checkWorld } from '../sim/check';

export const FILE_END = '.morph';
/** A packed file, and what may come out of it. The largest world there is unpacks to about 8 MB; the rest is room for a long record. */
const MOST_PACKED = 24 << 20, MOST_TEXT = 96 << 20;

export function fileName(name: string, tick: number): string {
  const plain = name.normalize('NFKD').replace(/[^\w -]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40) || 'World';
  return `MORPH-${plain}-${tick}${FILE_END}`;
}

/** 'shared', 'saved' as a download, or 'cancelled' by the person. */
export async function giveFile(bytes: Uint8Array, name: string, type = 'application/gzip'): Promise<'shared' | 'saved' | 'cancelled'> {
  const file = new File([bytes as BlobPart], name, { type });
  if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return 'shared'; } catch (e) { if ((e as Error).name === 'AbortError') return 'cancelled'; /* not allowed here: give it as a download */ }
  }
  const url = URL.createObjectURL(file), a = document.createElement('a');
  a.href = url; a.download = name; a.style.display = 'none';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return 'saved';
}

/** Lets the person pick a file; null when they pick none. Must be called from a tap. */
export function pickFile(accept: string): Promise<File | null> {
  return new Promise((done) => {
    const i = document.createElement('input');
    i.type = 'file'; i.accept = accept; i.style.display = 'none';
    i.addEventListener('change', () => { done(i.files?.[0] ?? null); i.remove(); });
    i.addEventListener('cancel', () => { done(null); i.remove(); });
    document.body.append(i); i.click();
  });
}

/** Unpacks at most so much: a small file can be made to unpack without end. */
export async function unpack(bytes: Uint8Array, most = MOST_TEXT): Promise<string> {
  if (bytes.length > MOST_PACKED) throw new Error('This file is too large to be a MORPH world');
  if (bytes[0] !== 0x1f || bytes[1] !== 0x8b) throw new Error('This is not a MORPH file');
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(), parts: Uint8Array[] = [];
  let n = 0;
  try { for (;;) { const { done, value } = await reader.read(); if (done) break; n += value.length; if (n > most) { void reader.cancel(); throw new RangeError('big'); } parts.push(value); } } catch (e) { throw new Error(e instanceof RangeError ? 'This file is too large to be a MORPH world' : 'The file is damaged: it cannot be unpacked'); }
  return new TextDecoder().decode(await new Blob(parts as BlobPart[]).arrayBuffer());
}

/** Everything a file must pass before a world made from it may run. */
export async function readWorldFile(bytes: Uint8Array): Promise<LoadedSave> {
  let raw: unknown;
  try { raw = JSON.parse(await unpack(bytes)); } catch (e) { throw e instanceof SyntaxError ? new Error('The file is damaged: it cannot be read') : e; }
  const s = parseSave(raw);
  if (typeof s.name !== 'string' || typeof s.experimentId !== 'string' || !Number.isFinite(s.seed)) throw new Error('The file is damaged: its name or seed');
  checkWorld(s.current); checkWorld(s.base);
  if (s.base.w !== s.current.w || s.base.h !== s.current.h || s.base.tick > s.current.tick) throw new Error('The file is damaged: its two states do not belong together');
  return { ...s, name: s.name.slice(0, 60), log: checkLog(s.log) };
}
