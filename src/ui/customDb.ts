// "Mine databaser" fra editoren: gemt lokalt i browseren (IndexedDB) og som fil til deling.
import { get, set } from 'idb-keyval';
import { sanitizeDb, type CustomDb } from '../game/dbEdit';
import { applyDb } from '../game/dbEdit';
import type { WorldData } from '../game/newgame';
import { guardWrite } from '../game/storageGuard';
import { loadOriginalWorld, loadWorld } from './world';

const KEY = 'cm-dbs';

export async function listDbs(): Promise<CustomDb[]> {
  try { return ((await get(KEY)) as CustomDb[] | undefined) ?? []; } catch { return []; }
}

export async function saveDb(db: CustomDb): Promise<void> {
  const all = await listDbs();
  const next = { ...db, updated: new Date().toISOString() };
  await guardWrite((st) => set(KEY, [next, ...all.filter((d) => d.id !== db.id)], st), true, undefined, 'idb:cm-dbs');
}

export async function deleteDb(id: string): Promise<void> {
  await guardWrite(async (st) => set(KEY, (await listDbs()).filter((d) => d.id !== id), st), true, undefined, 'idb:cm-dbs');
}

export async function getDb(id: string): Promise<CustomDb | undefined> {
  return (await listDbs()).find((d) => d.id === id);
}

export function baseWorld(db: Pick<CustomDb, 'base' | 'ver'>): Promise<WorldData> {
  return db.base === 'original' ? loadOriginalWorld(db.ver ?? '3.9.60') : loadWorld();
}

/** Grunddatabasen med ændringerne lagt ovenpå (til et nyt spil) */
/** Udgavens navn til visning ('3.9.60' for gamle databaser) */
export const dbVerLabel = (d: Pick<CustomDb, 'base' | 'ver'>) => (d.base === 'original' ? d.ver ?? '3.9.60' : '2026/27');

export async function loadCustomWorld(id: string): Promise<WorldData> {
  const db = await getDb(id);
  if (!db) throw new Error('database not found');
  return applyDb(await baseWorld(db), db);
}

export function exportDb(db: CustomDb) {
  const blob = new Blob([JSON.stringify({ format: 'cm-reborn-db', version: 1, ...db })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${db.name.replace(/[^\w\- ]+/g, '').trim() || 'database'}.cmdb.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Importér en delt fil. Får et nyt id, så den ikke overskriver en eksisterende database. */
export async function importDb(file: File): Promise<CustomDb | null> {
  try {
    const db = sanitizeDb(JSON.parse(await file.text()));
    if (!db) return null;
    const mine = { ...db, id: `db${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` };
    await saveDb(mine);
    return mine;
  } catch { return null; }
}
