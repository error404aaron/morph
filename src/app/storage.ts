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

const DB = 'morph-matter4-candidate'; // keep the isolated candidate's autosaves out of established previews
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

export async function requestPersistence(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}
