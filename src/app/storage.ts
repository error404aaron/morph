// IndexedDB save slots. Each record holds a gzip-compressed, versioned save file.
export interface SaveRecord {
  id: string;
  name: string;
  createdAt: string;
  experimentId: string;
  tick: number;
  bytes: Uint8Array;
}
export type SaveMeta = Omit<SaveRecord, 'bytes'> & { size: number };

// v14 keeps its saves in a list of its own: it reads what every older MORPH saved, but its own scenes would not open there.
const DB = 'morph-v14';
const OLD_DBS = ['morph', 'morph-v11', 'morph-v12', 'morph-v13'];
const STORE = 'saves';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB unavailable'));
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const t = db.transaction(STORE, mode);
      const req = fn(t.objectStore(STORE));
      t.oncomplete = () => resolve(req.result);
      t.onerror = () => reject(t.error ?? new Error('Storage error'));
      t.onabort = () => reject(t.error ?? new Error('Storage aborted (quota?)'));
    });
  } finally {
    db.close();
  }
}

export const putSave = (r: SaveRecord) => tx('readwrite', (s) => s.put(r)).then(() => undefined);
export const getSave = (id: string) => tx<SaveRecord | undefined>('readonly', (s) => s.get(id) as IDBRequest<SaveRecord | undefined>);
export const deleteSave = (id: string) => tx('readwrite', (s) => s.delete(id)).then(() => undefined);
export async function listSaves(): Promise<SaveMeta[]> {
  const all = (await tx<SaveRecord[]>('readonly', (s) => s.getAll() as IDBRequest<SaveRecord[]>)) ?? [];
  return all
    .map(({ bytes, ...m }) => ({ ...m, size: bytes.byteLength }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Copies the saves of the older versions into v14's list (never the other way, and nothing there is changed). */
export async function copyOlderSaves(): Promise<number> {
  let n = 0;
  for (const name of OLD_DBS) n += await copyFrom(name);
  return n;
}
async function copyFrom(OLD_DB: string): Promise<number> {
  const old = await new Promise<IDBDatabase | null>((resolve) => {
    const req = indexedDB.open(OLD_DB);
    req.onupgradeneeded = () => req.transaction?.abort(); // there is no older list: leave none behind
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
  });
  if (!old) return 0;
  try {
    if (!old.objectStoreNames.contains(STORE)) return 0;
    const all = await new Promise<SaveRecord[]>((resolve, reject) => {
      const req = old.transaction(STORE, 'readonly').objectStore(STORE).getAll() as IDBRequest<SaveRecord[]>;
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error ?? new Error('Storage error'));
    });
    const have = new Set((await listSaves()).map((s) => s.id));
    let n = 0;
    for (const r of all) {
      const auto = r.id === 'autosave', wet = OLD_DB !== 'morph';
      const id = auto ? (wet ? OLD_DB.slice(6) + '-autosave' : 'older-autosave') : r.id;
      if (have.has(id)) continue;
      await putSave({ ...r, id, name: auto ? (wet ? OLD_DB.slice(6) + ' autosave' : 'Older autosave') : r.name });
      n++;
    }
    return n;
  } finally {
    old.close();
  }
}

export async function requestPersistence(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}
