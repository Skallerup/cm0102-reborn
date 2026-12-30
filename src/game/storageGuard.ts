// Fuld disk/lagerkvote (QuotaExceededError, "Encountered full disk while opening backing store for indexedDB.open"): spillet må aldrig
// gå ned på det. Gemning viser én tydelig besked pr. session (indtil et gem lykkes igen) og spillet fortsætter; fejlen meldes til admin én gang.
// (Windows/Chrome 24/11) "DataError Failed to write blobs (IOError)" – Chrome kunne ikke skrive værdiens blob-fil (fuld disk, antivirus, rettigheder i
// profilmappen) – er samme slags lagerproblem. Et gem, der ikke kan skrives, får et nødgem (SaveRescue): skyen (logget ind) og en Eksport-knap.
import { createStore, type UseStore } from 'idb-keyval';
import { t } from '../i18n';

/** Kastes af saveGame m.fl., når disken er fuld – kaldere må ikke vise "Gemt" (fejlen er allerede vist og meldt) */
export class StorageFullError extends Error {
  constructor(cause?: unknown) { super(`StorageFull: ${String((cause as Error)?.message ?? cause ?? '').slice(0, 200)}`); this.name = 'StorageFullError'; }
}

/** Genkend en fuld disk/kvote på tværs af browsere (Chrome: QuotaExceededError "full disk"; Safari: QuotaExceededError; Firefox: NS_ERROR_DOM_QUOTA_REACHED) */
export function isQuotaError(e: unknown): boolean {
  const x = e as { name?: string; message?: string; code?: number } | null;
  if (!x) return false;
  return x.name === 'QuotaExceededError' || x.name === 'NS_ERROR_DOM_QUOTA_REACHED' || x.code === 22 || x.code === 1014 || /quota|full disk|disk is full|no space left/i.test(String(x.message ?? ''));
}

/** Edge/Chrome: lageret kunne slet ikke åbnes. Mindre bidder og sletning af
 * andre spils backups hjælper ikke på en afvist åbning. */
export function isOpenQuotaError(e: unknown): boolean {
  return isQuotaError(e) && /opening backing store|indexedDB\.open\b/i.test(String((e as Error).message));
}

/** Chrome kunne ikke skrive en IndexedDB-værdis blob-fil / LevelDB-fil: "DataError: Failed to write blobs (IOError)", "UnknownError … IO error".
 *  Også pakket i saveStore's SavePhaseError (cause eller tekst). */
export function isBlobWriteError(e: unknown): boolean {
  const x = e as { name?: string; message?: string; cause?: unknown } | null;
  if (!x || typeof x !== 'object') return false;
  if (x.name === 'SavePhaseError' && x.cause !== undefined && x.cause !== null && isBlobWriteError(x.cause)) return true;
  return /failed to write blobs?|\bIO ?error\b/i.test(String(x.message ?? '')) || isIdbInternalError(e);
}
/** Chrome bruger også UnknownError, når browseren nægter adgang. Mindre bidder og pladsoprydning hjælper ikke her. */
function isAccessDenied(e: unknown): boolean {
  const x = e as { name?: string; message?: string; cause?: unknown } | null;
  if (x?.name === 'SavePhaseError') return isAccessDenied(x.cause);
  return x?.name === 'UnknownError' && /denied permission to access the database\b/i.test(x.message ?? '');
}
/** (Windows/Chrome 10/12 "UnknownError Internal error", også navigator.storage.estimate fejler) Chromes IndexedDB-backend for oprindelsen (LevelDB) er i stykker:
 *  hverken fuld disk eller blob-fil. Også pakket i SavePhaseError. IO-fejl (29/11 "Connection is closing because of: IO error") er en anden besked og ikke med her. */
export function isIdbInternalError(e: unknown): boolean {
  const x = e as { name?: string; message?: string; cause?: unknown } | null;
  if (!x || typeof x !== 'object') return false;
  if (x.name === 'SavePhaseError' && x.cause !== undefined && x.cause !== null) return isIdbInternalError(x.cause);
  const msg = String(x.message ?? '');
  if (isAccessDenied(e) || /\bIO ?error\b|failed to write blobs?/i.test(msg)) return false;
  return x.name === 'UnknownError' || /internal error|connection is closing/i.test(msg);
}
/** Fuld disk/kvote, afvist adgang eller en lagerfil, der ikke kan skrives. Bevar nødgem og pausen i autogem. */
export const isStorageProblem = (e: unknown): boolean => isQuotaError(e) || isAccessDenied(e) || isBlobWriteError(e);

/** Nødgem, når et gemt spil ikke kan skrives: cloud() starter skygemmet (true = logget ind og i gang), download() gemmer spillet som fil */
export interface SaveRescue { cloud: () => boolean; download: () => void }

let warned = false;
let reported = false;
let failWarned = false;
let failReported = false;
/** Et gem lykkedes: næste fejl må vise beskeden igen */
export function storageWorks() { warned = false; failWarned = false; }
/** Kun til tests */
export function resetStorageGuard() { warned = false; reported = false; failWarned = false; failReported = false; }

/** Vis beskeden (højst én gang, indtil et gem lykkes; et manuelt gem viser den altid) og meld fejlen til admin (højst én gang pr. session). Kaster aldrig. */
export async function handleStorageFull(e: unknown, manual: boolean, rescue?: SaveRescue, what = 'save'): Promise<void> {
  const denied = isAccessDenied(e);
  const kind = denied ? 'SaveAccessDenied' : isQuotaError(e) ? 'QuotaExceededError'
    : isIdbInternalError(e) ? 'SaveIdbBroken' : isBlobWriteError(e) ? 'SaveIOError' : 'SaveFailed';
  if (!reported) {
    reported = true;
    try {
      const { reportError } = await import('../online/errors');
      const { saveStoreDiagText, usingSmallChunks } = await import('./saveStore');
      // (5/12) også kvotefejlen med diagnosen (brugt/kvote, gemte spil, bidder) – før kom den rå QuotaExceededError uden spor af, hvad der fyldte
      reportError(new Error(`${kind}: ${describeStorageError(e)} | ${await storageDiag({ op: what, small: usingSmallChunks() })} ${await saveStoreDiagText()}`));
    } catch { /* ignorér */ }
  }
  const show = !warned || manual;
  warned = true;
  const text = denied ? t('storage.accessDenied', { first: rescue ? t('storage.exportFirst') + ' ' : '' })
    : t(kind === 'QuotaExceededError' ? 'storage.full' : kind === 'SaveIdbBroken' ? 'storage.idbBroken' : 'storage.ioError');
  await notifyRescue(text, show, rescue);
}

/** Nødgem + beskeden: skygemmet startes (også når beskeden ikke vises igen); vises beskeden, tilbydes Eksport (et klik = brugerhandling, så
 *  browseren tillader download). Kaster aldrig. */
async function notifyRescue(text: string, show: boolean, rescue?: SaveRescue): Promise<void> {
  let cloud = false;
  try { cloud = !!rescue?.cloud(); } catch { /* ignorér */ }
  if (!show) return;
  try {
    const { askConfirm, askNotice } = await import('../ui/confirm');
    const msg = cloud ? `${text} ${t('storage.cloudRescue')}` : text;
    if (!rescue) { await askNotice(msg); return; }
    if (await askConfirm(msg, { ok: t('storage.exportBtn'), cancel: t('common.close') })) rescue.download();
  } catch { /* ingen dialog (fx i tests): spillet fortsætter */ }
}

/** Pause før genforsøget (iOS fryser en PWA i baggrunden og afbryder transaktionen; et øjeblik efter virker lageret igen). Kun tests ændrer den. */
export const retry = { delayMs: 400 };

/** Beskriv en IndexedDB-fejl læsbart: idb-keyval afviser med `request.error`/`transaction.error`, som er null, når en transaktion afbrydes uden årsag
 *  (WebKit: siden gik i baggrunden/blev suspenderet, forbindelsen blev lukket) – så står der ellers bare "null". */
export function describeStorageError(e: unknown): string {
  if (e === null || e === undefined) return `${String(e)} (aborted, no cause: transaction abort or closed connection)`;
  const x = e as { name?: string; message?: string; code?: number; constructor?: { name?: string } };
  if (typeof e !== 'object') return `${typeof e} ${String(e).slice(0, 120)}`;
  const kind = x.constructor?.name && x.constructor.name !== x.name && x.constructor.name !== 'Error' ? ` <${x.constructor.name}>` : '';
  return `${x.name ?? 'Error'}${x.code ? `#${x.code}` : ''}${kind} ${String(x.message ?? '').slice(0, 120)}`.trim();
}

/** (14/12) fuld kvote: slet Cache Storage (service workerens forhåndshentede filer, flere hundrede MB hos nogle spillere) – genhentes fra nettet efter behov.
 *  Rører aldrig IndexedDB/spil. Returnerer antal slettede cacher. Kaster aldrig. */
export async function purgeCaches(): Promise<number> {
  try {
    if (typeof caches === 'undefined') return 0;
    let n = 0;
    for (const k of await caches.keys()) if (await caches.delete(k)) n++;
    return n;
  } catch { return 0; }
}

/** en ny IndexedDB-forbindelse til idb-keyvals standardlager (en lukket/afbrudt forbindelse genbruges ellers for evigt) */
export const freshStore = (): UseStore | undefined => { try { return createStore('keyval-store', 'keyval'); } catch { return undefined; } };

/** Kør en skrivning til IndexedDB: ved fuld disk behandles fejlen, og StorageFullError kastes; en anden fejl (fx en afbrudt transaktion – iOS) prøves igen
 *  én gang efter en kort pause på en ny forbindelse (fn får lageret som argument; udefineret = standardlageret), og først hvis genforsøget også fejler,
 *  meldes den og vises for spilleren. Fejlen kastes uændret. */
export async function guardWrite<T>(fn: (store?: UseStore) => Promise<T>, manual = false, rescue?: SaveRescue, what = 'save', options?: { keepBackups?: boolean }): Promise<T> {
  let first: unknown;
  try { const r = await fn(); storageWorks(); return r; }
  catch (e) {
    // Åbningsfejlen er allerede prøvet igen i gemmekøen. Bevar også andre spils backups.
    if (isOpenQuotaError(e)) { await handleStorageFull(e, manual, rescue, what); throw new StorageFullError(e); }
    if (isQuotaError(e)) {
      // (5/12, QuotaExceededError ChromeOS) først plads: forældreløse bidder fra afbrudte gem (en dræbt fane midt i et gem efterlader op til et helt
      // spil) ryddes, og gemmet prøves én gang til – ellers den tydelige besked som før
      try {
        const { sweepSaveChunks, dropPrevBackups } = await import('./saveStore');
        if ((await sweepSaveChunks(true)).swept > 0) { const r = await fn(); storageWorks(); return r; }
        // (5/12) intet forældreløst: de rullende backups (en hel ekstra generation pr. gemt spil) må vige for selve gemmet
        // Gendannelse må ikke selv slette den valgte backup for at få plads.
        if (!options?.keepBackups && (await dropPrevBackups()) > 0) { const r = await fn(); storageWorks(); return r; }
      } catch { /* oprydningen/det nye forsøg fejlede – beskeden nedenfor */ }
      await handleStorageFull(e, manual, rescue, what); throw new StorageFullError(e);
    }
    first = e;
  }
  await new Promise((r) => setTimeout(r, retry.delayMs));
  try { const r = await fn(freshStore()); storageWorks(); return r; }
  catch (e) {
    if (isStorageProblem(e)) { await handleStorageFull(e, manual, rescue, what); throw new StorageFullError(e); }
    await handleSaveFailed(e, manual, first, rescue, what);
    throw e;
  }
}

/** Gemningen fejlede af en anden grund end fuld disk (fx IndexedDB utilgængelig/ryddet, privat tilstand, indbygget browser): meld til admin (højst én gang
 *  pr. session, med diagnose) og vis spilleren en tydelig besked (højst én gang, indtil et gem lykkes; manuelt gem viser den altid). Kaster aldrig. */
export async function handleSaveFailed(e: unknown, manual: boolean, first?: unknown, rescue?: SaveRescue, what = 'save'): Promise<void> {
  if (!failReported) {
    failReported = true;
    try {
      const { reportError } = await import('../online/errors');
      const { saveStoreDiagText } = await import('./saveStore');
      reportError(new Error(`SaveFailed: ${describeStorageError(e)}${first !== undefined || e === null ? ` [first: ${describeStorageError(first)}; retried]` : ''} | ${await storageDiag({ op: what })} ${await saveStoreDiagText()}`));
    } catch { /* ignorér */ }
  }
  const show = !failWarned || manual;
  failWarned = true;
  await notifyRescue(t('storage.saveFailed'), show, rescue);
}

/** localStorage: antal nøgler, fyld i KB (UTF-16: 2 byte pr. tegn, nøgle + værdi – grænsen er ~5 MB pr. origin) og den største nøgle over 50 KB. Kaster aldrig. */
export function localStorageUse(): { ls: number | 'err'; lsKB?: number; lsTop?: string } {
  try {
    const n = localStorage.length;
    let bytes = 0, top = '', topBytes = 0;
    for (let i = 0; i < n; i++) {
      const k = localStorage.key(i) ?? '';
      const b = (k.length + (localStorage.getItem(k) ?? '').length) * 2;
      bytes += b;
      if (b > topBytes) { topBytes = b; top = k; }
    }
    return { ls: n, lsKB: Math.round(bytes / 1024), ...(topBytes > 50 * 1024 ? { lsTop: `${top.slice(0, 40)}:${Math.round(topBytes / 1024)}KB` } : {}) };
  } catch { return { ls: 'err' }; }
}

/** Kort diagnose til fejlmeldinger: hvad der blev skrevet (op), gemte spil, kvote (og hvad der fylder: IndexedDB/cache), localStorage-fyld, varig lagring,
 *  visningstilstand og indbygget browser. Kaster aldrig. */
export async function storageDiag(extra: Record<string, unknown> = {}): Promise<string> {
  const d: Record<string, unknown> = { ...extra };
  try { Object.assign(d, localStorageUse()); } catch { /* */ }
  try { if (typeof indexedDB === 'undefined') d.idb = 'none'; } catch { d.idb = 'err'; }
  try {
    const est = await navigator.storage?.estimate?.();
    if (est) {
      d.usedMB = Math.round((est.usage ?? 0) / 1048576); d.quotaMB = Math.round((est.quota ?? 0) / 1048576);
      // (8/12) Chrome deler forbruget op: IndexedDB, Cache Storage (service worker-precache) – hvad fylder de 61 MB?
      const det = (est as { usageDetails?: Record<string, number> }).usageDetails;
      if (det) { if (det.indexedDB !== undefined) d.idbMB = Math.round(det.indexedDB / 1048576); if (det.caches !== undefined) d.cacheMB = Math.round(det.caches / 1048576); }
    }
  } catch { d.est = 'err'; }
  try { d.persisted = await navigator.storage?.persisted?.(); } catch { d.persisted = 'err'; }
  try {
    d.standalone = typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches;
    d.inApp = /; wv\)|FBAN|FBAV|Instagram|Line\/|MicroMessenger|GSA\//i.test(navigator.userAgent);
  } catch { /* */ }
  return Object.entries(d).map(([k, v]) => `${k}=${String(v)}`).join(' ');
}
