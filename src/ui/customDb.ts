// "Mine databaser" fra editoren: gemt lokalt i browseren (IndexedDB) og som fil til deling.
import { get, update } from 'idb-keyval';
import { sanitizeDb, type CustomDb } from '../game/dbEdit';
import { applyDb } from '../game/dbEdit';
import type { WorldData } from '../game/newgame';
import { guardWrite } from '../game/storageGuard';
import { t } from '../i18n';
import { loadOriginalWorld, loadWorld } from './world';

const KEY = 'cm-dbs';

// Før opstartsarbejderen er der endnu ingen vagt. Kun en vellykket læsning
// kan afgøre, om den valgte database er væk. Et sent svar må ikke skifte valg.
async function readDbs(): Promise<CustomDb[]> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const rows = await Promise.race([
      get<CustomDb[]>(KEY),
      new Promise<never>((_, reject) => { timer = setTimeout(reject, 15_000); }),
    ]);
    if (rows === undefined) return [];
    if (!Array.isArray(rows) || rows.some(d => !d?.id || typeof d.id !== 'string' ||
      typeof d.name !== 'string' || (d.base !== 'original' && d.base !== 'modern') ||
      !d.players || !d.clubs || !Array.isArray(d.added))) throw new Error('invalid cm-dbs');
    return rows;
  } catch {
    throw new Error(t('db.readFailed'));
  } finally { clearTimeout(timer); }
}

/** Valgfri visningsliste. Brug getDb til en konkret spilstart. */
export async function listDbs(): Promise<CustomDb[]> {
  return readDbs().catch(() => []);
}

export class DbChangedError extends Error {
  constructor() { super('db-changed'); }
}

// Læs og skriv i samme transaktion, også ved genforsøg. listDbs' tomme
// visningsliste ved læsefejl må aldrig bruges som grundlag for en skrivning.
async function changeDb(id: string, expected: string | undefined, next?: CustomDb): Promise<void> {
  const changed = await guardWrite(async st => {
    try {
      await update<CustomDb[]>(KEY, (all = []) => {
        const current = all.find(d => d.id === id);
        if (expected === undefined ? current : !current || current.updated !== expected) throw new DbChangedError();
        const rest = all.filter(d => d.id !== id);
        return next ? [next, ...rest] : rest;
      }, st);
      return true;
    } catch (e) {
      // En anden fane har ændret listen. Det er ikke en lagerfejl.
      if (e instanceof DbChangedError) return false;
      throw e;
    }
  }, true, undefined, 'idb:cm-dbs', { keepBackups: true });
  if (!changed) throw new DbChangedError();
}

/** Uden forventet udgave må kun en ny database oprettes. */
export async function saveDb(db: CustomDb, expected?: string): Promise<CustomDb> {
  const previous = expected ? Date.parse(expected) : NaN;
  const updated = new Date(Number.isFinite(previous) ? Math.max(Date.now(), previous + 1) : Date.now()).toISOString();
  const next = { ...db, updated };
  await changeDb(db.id, expected, next);
  return next;
}

export async function deleteDb(id: string, expected: string): Promise<void> {
  await changeDb(id, expected);
}

export async function getDb(id: string): Promise<CustomDb | undefined> {
  return (await readDbs()).find((d) => d.id === id);
}

export function baseWorld(db: Pick<CustomDb, 'base' | 'ver'>): Promise<WorldData> {
  return db.base === 'original' ? loadOriginalWorld(db.ver ?? '3.9.60') : loadWorld();
}

/** Udgavens navn til visning ('3.9.60' for gamle databaser) */
export const dbVerLabel = (d: Pick<CustomDb, 'base' | 'ver'>) => (d.base === 'original' ? d.ver ?? '3.9.60' : '2026/27');

/** Brug samme læste udgave til både grunddata og ændringer. */
export async function loadCustomWorld(db: CustomDb): Promise<WorldData> {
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
    return await saveDb(mine);
  } catch { return null; }
}
