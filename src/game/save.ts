import { dropForeignRoles } from './tactics';
// Gem/indlæs i IndexedDB som gzip-komprimeret JSON (≈4-5 MB pr. save).
import { addMissingConference, repairBlankLeagueRows } from './competitions';
import { MODERN_ENABLED } from '../ui/modernFlag';
import { legacyExtended } from './rules';
const modernEnabledHere = () => { if (MODERN_ENABLED) return true; try { return localStorage.getItem('cm0102.modern') === '1'; } catch { return false; } };
import { fixClubName } from './data/clubNames';
import { cmDatabase } from './newgame';
import { get, keys, update } from 'idb-keyval';
import { deleteSaveData, PREV_SUFFIX, readSaveBlob, readSaveVersion, sweepSaveChunksOnce, writeSave, type SaveCommit } from './saveStore';
import { tabInactive, tabLock, TabInactiveError } from './tabLock';
import { ensureCmOfficials } from './cmOfficials';
import { gs, getVersion, hasGame, setGame, onGameSwitch, subscribe, addNews, notify, ensureNumbers, previewInfo, setPreview, NEWS_RING } from './state';
import { splitReserves } from './reserves';
import { cmCupName, cmLeagueRules, cmPlayoffRules } from './cmCalendar';
import { cashRound } from './cmTransferBid';
import { deserializeState, gunzipText, gzipChunks, gzSize, jsonChunks, readBlobBytes, serializeBytes, serializeState, type GzBytes } from './snapshot';
import { captureCarry } from './carry';
import { rng } from './rng';
import { takeWorkerSave } from './workerSave';
import { freshStore, guardWrite, handleSaveFailed, handleStorageFull, isIdbInternalError, isStorageProblem, retry, StorageFullError, storageWorks, type SaveRescue } from './storageGuard';
import { legacyExtendedFromText, saveKindFromText, saveKindOf, type SaveKind } from './saveKind';
import type { GameState, Player } from './types';
import { cmSlRepairHung } from './cmShortlistGame';
import { cmRsvNewGame } from './cmReserveMatches';
import { cmLogic, cmMarketOn, cmRand, setStatusCode } from './cmPlayerData';
import { cmRepairClosedWindowBids, cmRepairPermitConfirm, cmRoleExpected } from './cmTransferTalks';
import { isHumanClub } from './humans';
import { canSaveLocal } from './localSave';
import { dropStaleOffers } from './offerLive';
import { repairPositions } from './playerInit';
import { purgeInvisibleFakes } from './purgeFakes';
import { dropFromSquads } from './cmIntlSquad';
import { VIRTUAL_ID0 } from './cmVirtual';
import { migrateLangs } from './cmLanguage';
import { cloudTarget, setCloudOwner, type CloudTarget } from './cloudTarget';
import { cloudConflict } from '../../api/_lib/saveGuard';

export interface SaveMeta {
  id: string;
  manager: string;
  club: string;
  date: string;
  saved: string;
  /** CM 01/02's Save Game: filnavnet (et navngivet gemt spil er sin egen kopi – id = spillets id + navnet) */
  name?: string;
  /** hvilken slags spil (saveKind.ts) – 'oldOriginal'/'modern' kan konverteres (Restore Saved Game) */
  kind?: SaveKind;
  /** gammelt udvidet spil (legacyExtended) – mærkes i listen over gemte spil */
  ext?: boolean;
  /** (5/12, datatab ved 2 faner) gemmets løbenummer for dette id: stiger med 1 pr. gem – et gem overskriver aldrig et nyere (saveGuard) */
  seq?: number;
  /** rullende backup (`<id>~prev`, saveStore.ts) – vises ikke i listen over gemte spil */
  prev?: boolean;
  /** tidspunkt (ms), hvor backuppen blev lavet */
  rot?: number;
  /** skyen: overskriv selv et nyere gem (kun efter spillerens eget valg – gendan backup) */
  force?: boolean;
}

// ---------- gem-vagten (5/12, ejerens datatab: en gammel fane overskrev det nyere gem lokalt og i skyen) ----------
/** det gem af et id, denne fane bygger videre på (indlæst eller selv skrevet) */
export interface SaveBase { seq: number; saved?: string; cloudDate?: string }
const known = new Map<string, SaveBase>();
export const baseOf = (m: SaveMeta | undefined): SaveBase => ({ seq: m?.seq ?? 0, saved: m?.saved });
/** Er det gemte (`stored`) nyere end det, denne fane bygger videre på? Så må det ikke overskrives.
 *  – højere løbenummer end vores udgangspunkt: skrevet af en anden fane/enhed siden;
 *  – gemt af en ældre version (uden løbenummer) siden vores udgangspunkt og med en senere spildato;
 *  – intet kendt udgangspunkt og en senere spildato. */
export function staleWrite(stored: SaveMeta | undefined, base: SaveBase | undefined, myDate: string): boolean {
  if (!stored) return false;
  if (!base) return stored.date > myDate;
  if ((stored.seq ?? 0) > base.seq) return true;
  // Efter en lokal læsefejl er skykopien endnu ikke skrevet her. Sammenlign
  // med den åbnede kopi, også hvis spilleren allerede har spillet flere dage.
  if (base.cloudDate) return stored.date > base.cloudDate || ((stored.seq ?? 0) === base.seq && stored.saved !== base.saved);
  return stored.saved !== base.saved && stored.date > myDate;
}
/** Gemmet blev afvist: der findes en nyere udgave af spillet (lokalt eller i skyen). ui/SaveGuard.tsx giver valget: gem som kopi / indlæs den nyere */
export class SaveConflictError extends Error {
  current: SaveMeta & { device?: string };
  where: 'local' | 'cloud';
  constructor(where: 'local' | 'cloud', current: SaveMeta & { device?: string }) { super(`save-conflict-${where}`); this.name = 'SaveConflictError'; this.where = where; this.current = current; }
}
/** afvist gem venter på spillerens valg: autogemmet og skyen holder pause for dette id */
let conflict: { id: string; error: SaveConflictError; current: () => boolean; off: () => void } | undefined;
function showConflict(e: SaveConflictError | null) {
  try { window.dispatchEvent(new CustomEvent('cm-save-conflict', { detail: e })); } catch { /* ingen window */ }
}
function clearConflict() {
  if (!conflict) return;
  conflict.off();
  conflict = undefined;
  showConflict(null);
}
export function clearCloudConflict() {
  if (conflict?.error.where === 'cloud') clearConflict();
}
export function saveConflictId() {
  if (conflict && !conflict.current()) clearConflict();
  return conflict?.id ?? null;
}
export const currentConflict = (e: SaveConflictError) => conflict?.error === e && conflict.current();
export function reportSaveConflict(e: SaveConflictError, id: string, account?: () => boolean) {
  // Svar på et tidligere spil kan komme efter næste spil er åbnet. En
  // skykonflikt må heller ikke fortrænge en uafklaret lokal konflikt.
  const current = () => hasGame() && (gs().id === id || id.startsWith(gs().id + '~')) && (!account || account());
  if (!current() || (e.where === 'cloud' && (e.current?.id !== id || conflict?.error.where === 'local'))) return;
  conflict?.off();
  conflict = { id, error: e, current, off: subscribe(() => { if (!current()) clearConflict(); }) };
  showConflict(e);
}
/** rullende backup lokalt: den nuværende udgave bliver `~prev`, når backuppen er over 10 min gammel – eller når et gem ville føre spildatoen tilbage */
export const PREV_EVERY_MS = 10 * 60_000;
const rotatePrev = (date: string) => (oldMeta: unknown, prevMeta: unknown) => {
  const o = oldMeta as SaveMeta, p = prevMeta as SaveMeta | undefined;
  return !p || Date.now() - (p.rot ?? 0) > PREV_EVERY_MS || o.date > date;
};
/** Kun til tests */
export function resetSaveGuard() { known.clear(); clearConflict(); }

/** Alle filnavne i samme karriere er søskende, også efter åbning af en kopi. */
export const saveRoot = (id: string) => id.split('~', 1)[0];
export function namedSaveId(gameId: string, name: string) {
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9æøåäöü-]+/gi, '-').slice(0, 40);
  // ~prev er reserveret til backuppen. Understregning kan ikke opstå i et almindeligt navn.
  return `${saveRoot(gameId)}~${slug === 'prev' ? '_prev' : slug}`;
}

/** (målinger) gemmets trin i konsollen – localStorage['cm0102.ngTrace'] = '1' (scripts/webkit-newgame-raw.mjs) */
const ngTrace = () => { try { return localStorage.getItem('cm0102.ngTrace') === '1'; } catch { return false; } };
/** (målinger) arbejderens gem sammenlignes byte for byte med hovedtrådens – localStorage['cm0102.saveCheck'] = '1' (scripts/perf-days.mjs) */
const saveCheck = () => { try { return localStorage.getItem('cm0102.saveCheck') === '1'; } catch { return false; } };
async function checkWorkerBytes(g: GameState, w: Uint8Array<ArrayBuffer>[]): Promise<void> {
  const own = await serializeBytes(g);
  const a = new Uint8Array(gzSize(w)), b = new Uint8Array(gzSize(own));
  let o = 0; for (const x of w) { a.set(x, o); o += x.byteLength; }
  o = 0; for (const x of own) { b.set(x, o); o += x.byteLength; }
  let same = a.length === b.length;
  for (let i = 0; same && i < a.length; i++) if (a[i] !== b[i]) same = false;
  console.log(`savecheck ${same ? 'SAME' : 'DIFF'} worker ${a.length} B / main ${b.length} B (${g.date})`);
  if (!same) {
    const [ta, tb] = await Promise.all([gunzipText(new Blob([a])), gunzipText(new Blob([b]))]);
    let i = 0; while (i < ta.length && ta[i] === tb[i]) i++;
    console.log(`savecheck tekst ${ta === tb ? 'ENS (kun gzip)' : `forskel ved ${i}/${ta.length}: worker …${ta.slice(Math.max(0, i - 120), i + 80)}… main …${tb.slice(Math.max(0, i - 120), i + 80)}…`}`);
  }
}

export async function serialize(g: GameState): Promise<Blob> {
  return serializeState(g);
}

// gem også i skyen, når man er logget ind (sættes af src/online/cloudSync.ts – motoren kender ikke kontoen)
/** true = logget ind (gemmet uploades eller står i kø) */
export type CloudReceipt = (confirmed: boolean) => void;
type CloudHook = (meta: SaveMeta, blob: Blob, force: boolean, target: CloudTarget, receipt?: CloudReceipt) => boolean | void;
let cloudHook: CloudHook | null = null;
export function setCloudHook(h: CloudHook | null, owner?: () => string | undefined) {
  cloudHook = h;
  setCloudOwner(owner);
}

/** Bed browseren om varig lagring (én gang), så gemte spil ikke ryddes væk ved pladsmangel/inaktivitet (Safari/iOS mistede spil, rapport #18) */
let persistAsked = false;
function requestPersistentStorage() {
  if (persistAsked) return;
  persistAsked = true;
  try { void navigator.storage?.persist?.().catch(() => {}); } catch { /* ikke understøttet */ }
}

/** getSaveMeta er til visning og sidestiller læsefejl med tomt lager. Før en
 * overskrivning kræves et vellykket opslag, også ved hentning fra skyen. */
async function metaBeforeWrite(id: string, manual: boolean, checkCurrent?: () => void, rescue?: () => SaveRescue) {
  try { return await get<SaveMeta>(`meta:${id}`); }
  catch (first) {
    await new Promise(resolve => setTimeout(resolve, retry.delayMs));
    checkCurrent?.();
    try {
      try { return await get<SaveMeta>(`meta:${id}`, freshStore()); }
      catch (second) {
        // Chrome kan stadig genåbne lageret ved første genforsøg. Kun læsningen
        // gentages; en ukendt generation må aldrig overskrives.
        if (!isIdbInternalError(second)) throw second;
        await new Promise(resolve => setTimeout(resolve, 3 * retry.delayMs));
        checkCurrent?.();
        return await get<SaveMeta>(`meta:${id}`, freshStore());
      }
    }
    catch (e) {
      checkCurrent?.();
      if (isStorageProblem(e)) {
        await handleStorageFull(e, manual, rescue?.(), 'idb:read-before-save');
        throw new StorageFullError(e);
      }
      await handleSaveFailed(e, manual, first, rescue?.(), 'idb:read-before-save');
      throw e;
    }
  }
}

// Også manuelle og navngivne gem læser samme spil i bidder på telefonen.
// En genåbnet karriere med samme id er et andet spilobjekt.
const writes = new WeakMap<GameState, Set<Promise<unknown>>>();
let writeEpoch = 0;
export function savingNow(g: GameState): Promise<void> | undefined {
  const active = writes.get(g);
  // Kun vent på, at spillet er frigivet. Selve resultatet håndteres af
  // kalderen og storageGuard; kun et gennemført gem kalder noteContinueSaved.
  if (active?.size) return Promise.allSettled(active).then(() => {});
}

type RestoreSelection = { main?: SaveMeta; backup?: SaveMeta };
type SaveOptions = { cloud?: boolean; name?: string; listed?: SaveMeta; target?: CloudTarget; receipt?: CloudReceipt };
/** Gem lokalt (og i skyen: altid ved cloud=true, ellers højst hvert 5. minut) */
export async function saveGame(opts?: SaveOptions): Promise<SaveMeta> {
  const g = gs();
  return trackWrite(g, () => writeGame(g, opts));
}

async function trackWrite<T>(g: GameState, start: () => Promise<T>): Promise<T> {
  writeEpoch++;
  const active = writes.get(g) ?? new Set<Promise<unknown>>();
  writes.set(g, active);
  const write = start();
  active.add(write);
  try { return await write; }
  finally { active.delete(write); }
}

async function writeGame(g: GameState, opts?: SaveOptions): Promise<SaveMeta> {
  const target = opts?.target ?? cloudTarget();
  // online-spil gemmes på serveren – en lokal kopi ville blive genoptaget i stedet for det rigtige spil
  if (!canSaveLocal(g)) throw new Error('online');
  // spillet er åbnet i en anden fane: denne fane gemmer aldrig mere (tabLock.ts)
  if (tabInactive()) throw new TabInactiveError();
  const meta0 = { id: g.id, manager: g.manager.name, club: g.clubs[g.userClub]?.name ?? '—', date: g.date, saved: new Date().toISOString() };
  // admin-preview af en andens spil: gem aldrig (hverken lokalt eller i skyen)
  if (previewInfo()) { opts?.receipt?.(false); return meta0; }
  // En genåbning kan have samme id, og "Gem som kopi" kan skifte id på
  // samme objekt. Kontrollér begge dele efter ventetid og lige før commit.
  const current = () => hasGame() && gs() === g && g.id === meta0.id && !previewInfo() && !tabInactive();
  const checkCurrent = () => {
    if (tabInactive()) throw new TabInactiveError();
    if (!current()) throw new Error('save-game-changed');
  };
  const tr = ngTrace();
  if (tr) console.log('ngtrace save: start');
  // (iPhone 24/11 phase=buffer NotReadableError) bytes i sidens hukommelse, ikke en Blob, til lageret (saveStore.ts)
  // (27/11) lige efter en kørsel i dagens arbejder: arbejderens bytes for præcis dette spil (workerSave.ts) – ellers serialiseres her
  const name = opts?.name?.trim();
  const id = name ? namedSaveId(g.id, name) : g.id;
  const ownFile = id === g.id;
  // En anden navngivet kopi må ikke indeholde søsterfilens id. Som ved
  // saveAsCopy skifter kun det pakkede spil id, ikke det aktive spil.
  const sibling = !ownFile && g.id.includes('~');
  const wparts = sibling ? null : await takeWorkerSave(g);
  checkCurrent();
  // (5/12, telefon: Continue → siden genindlæst) på iPhone/svage telefoner i bidder – hele spillets JSON-tekst som én streng (UTF-16, ~2× bytes) ved
  // siden af objekterne var autogemmets hukommelsestop; samme tekst, samme spil
  const streamed = lowMemMobile();
  // Under Fortsæt venter næste dag på gemmet. Brug gzipChunks' pauser
  // mellem portioner, så telefonen kan tegne og modtage stop undervejs.
  const version = streamed && continueRunning() ? getVersion() : undefined;
  const abort = version === undefined ? undefined : () => !current() || version !== getVersion();
  // Hold cmCarry på eget topniveau gennem pauserne. En anden pakning
  // kan ellers fjerne feltet, mens vi stadig læser de første bidder.
  const parts = wparts ?? await serializeBytes(sibling || abort ? { ...g, id, cmCarry: captureCarry() } : g, streamed, abort);
  if (wparts && saveCheck()) await checkWorkerBytes(g, wparts);
  checkCurrent();
  if (version !== undefined && version !== getVersion()) throw new Error('save-game-changed');
  if (tr) console.log(`ngtrace save: serialiseret ${(gzSize(parts) / 1048576).toFixed(1)} MB`);
  // gem-vagten: spillets eget gem overskriver aldrig en nyere udgave (en anden fane/enhed har gemt siden); et navngivet gem er spillerens eget valg
  let seq = (opts?.listed?.seq ?? 0) + 1;
  let checked: SaveMeta | undefined;
  if (ownFile) {
    if (saveConflictId() === id) throw new SaveConflictError('local', (await getSaveMeta(id)) ?? meta0);
    const stored = await metaBeforeWrite(id, !!opts?.cloud, checkCurrent, () => rescueOf(g,
      { ...meta0, kind: saveKindOf(g), ext: extOf(g), seq: (known.get(id)?.seq ?? 0) + 1 }, parts, !!opts?.cloud, target));
    checkCurrent();
    if (name && !sameSave(stored, opts?.listed)) throw new Error('save-changed');
    if (staleWrite(stored, known.get(id), g.date)) { const e = new SaveConflictError('local', stored!); reportSaveConflict(e, id); throw e; }
    checked = stored;
    seq = Math.max(stored?.seq ?? 0, known.get(id)?.seq ?? 0) + 1;
    if (tabLock.current() !== id) tabLock.claim(id);
  }
  const fileName = name || checked?.name;
  const meta: SaveMeta = {
    id,
    manager: g.manager.name,
    club: g.clubs[g.userClub]?.name ?? '—',
    date: g.date,
    saved: new Date().toISOString(),
    ...(fileName ? { name: fileName } : {}),
    kind: saveKindOf(g),
    ext: extOf(g),
    seq,
  };
  requestPersistentStorage();
  let base = known.get(id);
  let conflict: SaveMeta | undefined;
  let cancelled = false;
  const canWrite = (commit?: { stored?: SaveMeta }) => {
    if (!current()) cancelled = true;
    // Navnet må kun erstatte den kopi, der blev vist og bekræftet.
    // Uden en vist kopi er navnet kun ledigt, hvis det stadig ikke findes.
    if (commit && name && !sameSave(commit.stored, opts?.listed)) cancelled = true;
    if (!cancelled && ownFile && commit && !sameSave(checked, commit.stored)) {
      // Et manuelt gem og et autogem fra samme spil kan have stået i kø
      // sammen. Fortsæt kun over en udgave, vi selv lige har skrevet.
      const own = known.get(id), latest = commit.stored;
      if (latest && own && own !== base && own.seq === latest.seq && own.saved === latest.saved) {
        meta.seq = own.seq + 1;
        checked = latest;
        base = own;
      } else {
        conflict = latest;
        cancelled = true;
      }
    }
    return !cancelled;
  };
  const rotate = ownFile ? rotatePrev(g.date) : undefined;
  await guardWrite((st) => writeSave(id, parts, meta, st, rotate, canWrite), !!opts?.cloud, rescueOf(g, meta, parts, !!opts?.cloud, target), name ? 'idb:save-named' : 'idb:save');
  // Fortsæt kan have afleveret næste dag under oprydningen efter commit.
  // Husk vores eget løbenummer, men aldrig over en genindlæsning (ny base).
  if (ownFile && !cancelled && known.get(id) === base) known.set(id, baseOf(meta));
  checkCurrent();
  if (conflict) { const e = new SaveConflictError('local', conflict); reportSaveConflict(e, id); throw e; }
  if (cancelled) throw new Error(name ? 'save-changed' : 'save-game-changed');
  if (tr) console.log('ngtrace save: gemt');
  return finishSave(meta, parts, target, opts);
}

function finishSave(meta: SaveMeta, parts: GzBytes, target: CloudTarget, opts?: SaveOptions): SaveMeta {
  // "seneste spil" sættes først, når spillet er gemt (så den aldrig peger på et spil, der ikke findes)
  rememberLast({ kind: 'local', id: meta.id });
  noteContinueSaved(meta.date);
  fullUntil = 0;
  const sent = target() && cloudHook?.(meta, new Blob(parts), !!opts?.cloud, target, opts?.receipt);
  if (!sent) opts?.receipt?.(false);
  try { window.dispatchEvent(new Event('cm-saved')); } catch { /* ingen window */ }
  return meta;
}

/** (Windows/Chrome 24/11 "Failed to write blobs"/fuld disk) gemmet kunne ikke skrives lokalt: spillet kører videre i hukommelsen, og nødgemmet er
 *  skyen (logget ind: tvunget upload højst hvert 5. minut, ellers skyens egen takt) og en Eksport-knap i beskeden (de samme bytes som fil). */
let rescueAt = 0;
function rescueOf(g: GameState, meta: SaveMeta, parts: Uint8Array<ArrayBuffer>[], manual: boolean, target: CloudTarget): SaveRescue {
  const gameId = g.id;
  return {
    cloud: () => {
      if (!hasGame() || gs() !== g || g.id !== gameId || tabInactive() || previewInfo() || !target()) return false;
      const force = manual || Date.now() - rescueAt > 5 * 60_000;
      if (force) rescueAt = Date.now();
      return !!cloudHook?.(meta, new Blob(parts), force, target);
    },
    download: () => downloadSave(new Blob(parts), g),
  };
}

/** gem spillet som fil (Eksport) */
function downloadSave(blob: Blob, g: GameState): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const club = (g.clubs[g.userClub]?.short ?? 'cm').replace(/[^\w]+/g, '-');
  a.download = `cm0102-${club}-${g.date}.cm0102`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

const extOf = (g: GameState): boolean => !g.humans?.length && !g.draft && legacyExtended(g);

/** metadata for spillets eget (unavngivne) gem – som saveGame */
export function saveMetaOf(g: GameState): SaveMeta {
  return { id: g.id, manager: g.manager.name, club: g.clubs[g.userClub]?.name ?? '—', date: g.date, saved: new Date().toISOString(), kind: saveKindOf(g), ext: extOf(g) };
}

/** (hukommelse, iPhone 23/11) nyt spils første gem er skrevet af spilstartens arbejder (ui/newGameWorker.ts): hovedtråden gør resten af saveGame
 *  (seneste spil, varig lagring, skyen) uden at serialisere spillet igen – Shell.tsx' første gem springes så over (seneste = dette spil) */
export function adoptWorkerSave(meta: SaveMeta, blob: Blob, target = cloudTarget()): void {
  // Arbejderen har bekræftet skrivningen uden om hovedtrådens guardWrite.
  storageWorks();
  fullUntil = 0;
  requestPersistentStorage();
  known.set(meta.id, baseOf(meta));
  tabLock.claim(meta.id);
  rememberLast({ kind: 'local', id: meta.id });
  if (target()) cloudHook?.(meta, blob, false, target);
}

function sameSave(a?: SaveMeta, b?: SaveMeta) {
  return a?.id === b?.id && a?.seq === b?.seq && a?.saved === b?.saved && a?.date === b?.date;
}

// Listen kan stå åben under gem/sletning i en anden fane. Sammenlign og tilføj
// i én transaktion; et almindeligt set kan rulle gem-vagtens løbenummer tilbage.
async function cacheSaveFlag<K extends 'ext' | 'kind'>(meta: SaveMeta, key: K, value: NonNullable<SaveMeta[K]>) {
  const changed = new Error('save-changed');
  try {
    await update<SaveMeta>(`meta:${meta.id}`, current => {
      // update ville skrive en ny nøgle selv ved returværdien undefined.
      if (!current || !sameSave(current, meta)) throw changed;
      return { ...current, [key]: current[key] ?? value };
    });
  } catch (e) {
    if (e === changed) return null;
    // Cachefejl alene forhindrer ikke visningen af et læsbart gem.
  }
  return value;
}

/** Er et lokalt gemt spil et gammelt udvidet spil? Metadata uden `ext` (gemt af en ældre version): teksten læses og svaret gemmes. null = ukendt */
export async function storedLegacyExt(meta: SaveMeta): Promise<boolean | null> {
  if (meta.ext !== undefined) return meta.ext;
  try {
    const blob = await readSaveBlob(meta.id);
    if (!blob) return null;
    const ext = legacyExtendedFromText(await gunzipText(blob));
    return ext === null ? null : cacheSaveFlag(meta, 'ext', ext);
  } catch { return null; }
}

// Klargøringen bruger bl.a. Object.values(comps) lige efter setGame.
// Afvis ufuldstændige filer inden de bliver aktivt spil eller lokal udgave.
function validGame(game: GameState) {
  const record = (v: unknown) => !!v && typeof v === 'object' && !Array.isArray(v);
  // setGame og klargøringen læser rækkerne straks. En null-række må
  // ikke vælte indeksbygningen efter at en skykopi har erstattet gemmet.
  const rows = (v: object) => record(v) && Object.values(v).every(record);
  return typeof game?.date === 'string' && game.date.length > 0 && canSaveLocal(game, true) &&
    rows(game.players) && rows(game.clubs) && record(game.manager) && rows(game.fixtures) &&
    rows(game.comps) && rows(game.leagues) && rows(game.staff) && Array.isArray(game.offers) && Array.isArray(game.news);
}

function validCopy(game: GameState, id: string, date?: string) {
  // ~prev er en lagerplads, aldrig et selvstændigt skrivemål. Gendannelse
  // validerer altid mod den fil, backuppen tilhører.
  return !id.endsWith(PREV_SUFFIX) && validGame(game) && typeof game.id === 'string' && game.id.length > 0 &&
    (id === game.id || id.startsWith(game.id + '~')) && (!date || game.date === date);
}

type CloudRead = { listed?: SaveMeta; current?: () => boolean };

/** En skykopi kan have det rigtige byteantal, selv om gzip eller JSON er
 * beskadiget. Pak den ud før skiftet af lokal generation, og brug samme
 * spil ved åbning eller konvertering. Navngivne kopier indeholder grund-id'et. */
export async function storeSave(meta: SaveMeta, blob: Blob, options?: CloudRead) {
  const parts = [await readBlobBytes(blob)];
  const game = await deserializeState(blob);
  if (!validCopy(game, meta.id, meta.date)) throw new Error('invalid cloud save');
  // løbenummeret følger med fra skyen (så denne enheds næste gem ligger over skyens), og aldrig under det lokale
  const local = await metaBeforeWrite(meta.id, true);
  // Kun automatisk valg sammenligner med listen. Alle skykopier kan
  // miste deres konto under udpakning eller under skrivning af bidder.
  const stale = (stored?: SaveMeta) => options && 'listed' in options &&
    (!sameSave(stored, options.listed) || cloudConflict(stored, meta));
  if (stale(local) || options?.current?.() === false) throw new Error('save-changed');
  const seq = Math.max(meta.seq ?? 0, local?.seq ?? 0);
  // Gem kun lokale felter, ikke download-URL, enhed eller tvungen overskrivning.
  const { id, club, manager, date, saved } = meta;
  const m: SaveMeta = { id, club, manager, date, saved, ...(seq ? { seq } : {}), ...(local?.name ? { name: local.name } : {}) };
  let changed = false;
  const canWrite = (commit?: { stored?: SaveMeta }) => {
    if ((commit && stale(commit.stored)) || options?.current?.() === false) changed = true;
    return !changed;
  };
  await guardWrite((st) => writeSave(meta.id, parts, m, st, rotatePrev(meta.date), canWrite), true, undefined, 'idb:save-cloud');
  if (changed || options?.current?.() === false) throw new Error('save-changed');
  fullUntil = 0;
  return { game, base: baseOf(m) };
}

export async function loadCloudGame(meta: SaveMeta, blob: Blob, options?: CloudRead) {
  const { game, base } = await storeSave(meta, blob, options);
  return openLocalGame(meta.id, game, base);
}

/** Slags for et lokalt gemt spil uden `kind` i metadata (gemt af en ældre version): den udpakkede tekst læses (uden at bygge spillet) og
 *  svaret gemmes i metadata. null = ukendt (afgøres, når spillet åbnes) */
export async function storedSaveKind(meta: SaveMeta): Promise<SaveKind | null> {
  if (meta.kind) return meta.kind;
  try {
    const blob = await readSaveBlob(meta.id);
    if (!blob) return null;
    const kind = saveKindFromText(await gunzipText(blob));
    return kind === null ? null : cacheSaveFlag(meta, 'kind', kind);
  } catch { return null; }
}

/** Et gemt spil (lokalt eller hentet fra skyen) som GameState – til konverteringen (det gamle gem røres ikke) */
export async function readSave(id: string): Promise<GameState | null> {
  const blob = await readSaveBlob(id);
  return blob ? deserializeState(blob) : null;
}

/** Konverteringens resultat gemmes som et NYT gemt spil (eget id) – returnerer id'et */
export async function storeNewGame(g: GameState): Promise<string> {
  g.id = `save-${Date.now().toString(36)}`;
  const meta: SaveMeta = { id: g.id, manager: g.manager.name, club: g.clubs[g.userClub]?.name ?? '—', date: g.date, saved: new Date().toISOString(), kind: saveKindOf(g), ext: extOf(g) };
  // serializeState skriver den globale talrække i spillet – her er spillet ikke lagt ind, så dets egen bruges
  const keep = rng.state;
  rng.state = g.rng;
  const data = serializeBytes(g);
  rng.state = keep;
  const parts = await data;
  await guardWrite((st) => writeSave(g.id, parts, meta, st), true, undefined, 'idb:save-new');
  fullUntil = 0;
  requestPersistentStorage();
  return g.id;
}

export async function getSaveMeta(id: string): Promise<SaveMeta | undefined> {
  try { return await get<SaveMeta>(`meta:${id}`); } catch { return undefined; }
}

// ---------- seneste spil (så en genindlæsning fortsætter hvor man slap) ----------

import { forgetLast, getLast, rememberLast } from './last';
import { continueRunning, noteContinueSaved } from '../online/continueTrace';
import { lowMemMobile } from '../ui/dbSize';
import { IN_DAY } from './dayProgress';
export { forgetLast, getLast, rememberLast, type LastGame } from './last';

// ---------- autogem ----------

let timer: ReturnType<typeof setTimeout> | null = null;
let saving: Promise<void> | null = null;
let savingGame: GameState | null = null;
let dirty = false;
let autoTarget: CloudTarget | undefined;
/** (24/11) lageret er fuldt / kan ikke skrives: autogemmet holder pause så længe (hver dag ~20 MB skrevet og slettet igen fylder kun disken);
 *  Save Game prøver altid, og et vellykket gem ophæver pausen */
let fullUntil = 0;
export const AUTOSAVE_FULL_PAUSE_MS = 3 * 60_000;

/** Gem kort efter ændringer (debounced), så intet går tabt ved genindlæsning */
export function scheduleAutosave(delay = 2500, target = cloudTarget()) {
  dirty = true;
  autoTarget = target;
  if (timer) clearTimeout(timer);
  firstWait = firstWait || Date.now();
  timer = setTimeout(autosaveWhenQuiet, delay);
}

/** (26/11) selve gemmet (JSON-teksten ~250 ms i et sent spil) låser siden et øjeblik – vent, til spilleren har holdt en pause med musen/tasterne
 *  (1,2 s), så et klik på en menu ikke havner midt i det; højst 20 s, så et gem aldrig udebliver */
let lastInput = 0;
let firstWait = 0;
onGameSwitch(() => {
  if (timer) clearTimeout(timer);
  timer = null; firstWait = 0; dirty = false; autoTarget = undefined;
});

/** Fortsæt erstatter objektet, men karrieren fortsætter. Et allerede bestilt
 * dags-/ugegem skal følge med, også når næste dag ikke selv udløser et gem. */
export function adoptDayGame(g: GameState) {
  const pending = dirty || savingGame === gs();
  const target = autoTarget;
  setGame(g);
  if (pending && !dirty) scheduleAutosave(800, target);
}
if (typeof window !== 'undefined') for (const ev of ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) window.addEventListener(ev, () => { lastInput = Date.now(); }, { capture: true, passive: true });
function autosaveWhenQuiet() {
  const now = Date.now();
  if (now - lastInput < 1200 && now - firstWait < 20_000) { timer = setTimeout(autosaveWhenQuiet, 600); return; }
  firstWait = 0;
  void flushAutosave();
}

export async function flushAutosave() {
  if (timer) { clearTimeout(timer); timer = null; }
  // (14/12, 'Intet spil indlæst' fra gs()) intet spil i hukommelsen (tilbage til menuen / spillet lukket, mens et autogem var planlagt, eller pagehide/opdatering
  // før et spil er indlæst): intet at gemme – spring over i stedet for at kaste
  if (!hasGame()) { dirty = false; return; }
  // (5/12) midt i en dag i hovedtråden (sim.ts sliceDay giver browseren plads): ikke gemme en halv dag – dagens gem kommer bagefter
  if (saving) {
    if (!dirty) return saving;
    // Også den nye karriere skal kunne gemmes, mens den forriges gem afsluttes.
    await saving;
    return flushAutosave();
  }
  if (!dirty || IN_DAY.on || Date.now() < fullUntil) return;
  // (5/12) spillet er åbnet i en anden fane, eller et nyere gem venter på spillerens valg: intet autogem
  if (tabInactive() || saveConflictId() === gs().id) return;
  dirty = false;
  const game = gs(), id = game.id;
  savingGame = game;
  saving = saveGame({ target: autoTarget }).then(() => { fullUntil = 0; }, (e) => {
    if (!hasGame() || gs() !== game || game.id !== id || previewInfo() || tabInactive()) return;
    dirty = true;
    if (e instanceof StorageFullError) fullUntil = Date.now() + AUTOSAVE_FULL_PAUSE_MS;
  }).finally(() => { saving = null; savingGame = null; });
  return saving;
}

/** Vent på både autogem og manuelle gem. Opdateringen kan stadig vente på
 * service workeren bagefter, så kontrollér igen umiddelbart før navigation. */
export async function flushForReload(onReady?: (safe: () => boolean) => void): Promise<boolean> {
  const game = hasGame() ? gs() : null;
  const same = () => game === (hasGame() ? gs() : null);
  // Et afvist lokalt gem skal stadig holde genindlæsningen tilbage.
  const local = game && (game.localMp || !game.humans?.length) && !previewInfo() && !tabInactive();
  if (local) {
    const active = writes.get(game);
    if (active?.size) {
      try { await Promise.all(active); } catch { return false; }
    }
    if (saving) await saving;
    if (!same() || IN_DAY.on || saveConflictId() === game.id) return false;
    await flushAutosave();
  }
  const epoch = writeEpoch;
  const safe = () => same() && epoch === writeEpoch && (!local ||
    (!dirty && !saving && !writes.get(game)?.size && !IN_DAY.on && saveConflictId() !== game.id));
  if (!safe()) return false;
  onReady?.(safe);
  return true;
}

/** (5/12) telefonen i hovedtråden: gem efter en færdig dag midt i Continue (ui/dayRunner.ts), så en genindlæsning ikke taber dagene */
export async function autosaveNow(): Promise<void> { dirty = true; autoTarget = cloudTarget(); await flushAutosave(); }

/** (ResumeMissing, 23/11) hvad lageret har for det seneste spil: antal nøgler i alt/gemte spil (meta:), om manifestet/metadata/bidderne findes –
 *  og fejlen, hvis IndexedDB ikke kunne læses (listSaves sluger fejlen og gav saves=0, som om alt var væk). `idbError` = lageret svarede ikke. */
export async function resumeDiag(id: string): Promise<{ text: string; idbError: boolean }> {
  try {
    const st = freshStore();
    const all = (await keys(st)) as string[];
    const metas = all.filter((k) => typeof k === 'string' && k.startsWith('meta:')).length;
    const chunks = all.filter((k) => typeof k === 'string' && k.startsWith(`savec:${id}:`));
    const v = await get<unknown>(`save:${id}`, st);
    const kind = v === undefined ? 'none' : v instanceof Blob ? 'blob' : (v as SaveManifestLike)?.v === 2 ? `manifest n=${(v as SaveManifestLike).n} gen=${(v as SaveManifestLike).gen}` : typeof v;
    const gens = [...new Set(chunks.map((k) => k.split(':')[2]))].join('/');
    return { text: `keys=${all.length} metas=${metas} save=${kind} meta=${all.includes(`meta:${id}`) ? 'yes' : 'no'} chunks=${chunks.length}${gens ? ` gens=${gens}` : ''}`, idbError: false };
  } catch (e) {
    return { text: `idbError=${e === null || e === undefined ? 'null' : `${(e as Error).name ?? ''} ${String((e as Error).message ?? e).slice(0, 100)}`}`, idbError: true };
  }
}
type SaveManifestLike = { v: number; n: number; gen: string };

export async function listSaves(): Promise<SaveMeta[]> {
  // (24/11) forældreløse bidder fra afbrudte gem ryddes én gang pr. session (saveStore.ts sweepSaveChunks)
  sweepSaveChunksOnce();
  // IndexedDB kan ikke åbnes (fuld disk, privat vindue): ingen lokale gemte spil frem for et nedbrud
  try {
    const all = (await keys()) as string[];
    const metas = await Promise.all(all.filter((k) => k.startsWith('meta:')).map((k) => get<SaveMeta>(k)));
    return (metas.filter((m) => m && !m.prev && !m.id.endsWith(PREV_SUFFIX)) as SaveMeta[]).sort((a, b) => b.saved.localeCompare(a.saved));
  } catch { return []; }
}

/** Trøjenumre i gemte spil fra før Squad Numbers (og efter et evt. hentet sæt fra databasen) */
/** (21/11) gemte spil fra før 20/11 med computerens transfers som originalen (cmMarketOn – ejerens Silkeborg-spil: 14 målmænd i Esbjerg, mange
 *  "Loa"): én gang ved indlæsningen (g.cmSlFix – nye spil har den fra start)
 *   – ønskelisternes hængende pladser (cmSlRepairHung): den ankomne spiller blev ikke pladsens indehaver (0x8c9720/0x8c9390 – porteret 20/11),
 *     så trupplanen 0x83cb40 ikke regnede ham med og klubben blev ved med at købe til pladsen;
 *   – reservekampene (cmReserveMatches.ts, porteret 20/11 – før kun i nye spil): uden dem falder reservernes kampform under −1000, og
 *     trupplanens gruppe B/C sætter dem til leje (+0x4e bit 2); bitten ryddes ved hver trupplan (0x83d281), så listen retter sig selv. */
export function repairOldMarket(): void {
  const g = gs();
  if (g.cmSlFix || g.draft) return;
  g.cmSlFix = 1;
  if (!cmMarketOn(g)) return;
  cmSlRepairHung(g);
  if (!g.cmRsv) cmRsvNewGame(g);
}

/** (27/11) gemte spil fra før offerLive.ts: åbne bud med et menneske som part, hvor sælgeren ikke længere er spillerens klub (efter et køb stod
 *  et andet klubs bud som aktivt; to accepterede bud solgte spilleren to gange) – de trækkes én gang ved indlæsningen */
export function repairStaleOffers(g: GameState = gs()): void {
  if (g.draft || g.fixes?.includes('staleOffers')) return;
  dropStaleOffers(g, isHumanClub);
  (g.fixes ??= []).push('staleOffers');
}

/** (6/12) gemte spil fra før rettelsen af playNation: slutrundernes knockoutkampe gik altid i forlænget og straffe (needsWinner var altid sand),
 *  også med en klar vinder – mærket '(straffe)' fjernes én gang ved indlæsningen fra enkeltkampe, der ikke endte lige (vinderen var allerede rigtig) */
export function repairIntlPens(g: GameState = gs()): void {
  if (g.draft || g.fixes?.includes('intlPens')) return;
  const single = new Set(['wc', 'euro', 'copa', 'afcon', 'asian']);
  const st = g.intl;
  if (st) {
    for (const t of [st.tournament, ...(st.cont ?? [])]) for (const k of t?.ko ?? []) if (k.pens && k.hg !== k.ag) k.pens = false;
    for (const r of st.results) if (r.pens && single.has(r.kind) && r.hg !== r.ag) delete r.pens;
  }
  (g.fixes ??= []).push('intlPens');
}

/** (28/11) gemte spil fra før cmIntlRetire (cmIntlSquad.ts – 0x775ba0/0x7aace0): pensionerede spillere stod tilbage i landsholdstrupperne og den
 *  menneskelige landstræners udtagelse (id'er, der ikke findes) – de fjernes én gang ved indlæsningen */
export function repairRetiredIntl(g: GameState = gs()): void {
  repairIntlPens(g);
  if (g.draft || g.fixes?.includes('intlRetired')) return;
  dropFromSquads(g, (id) => id < VIRTUAL_ID0 && !g.players[id]);
  (g.fixes ??= []).push('intlRetired');
}

/** (27/11) gemte spil fra før 6c3386bb: sæsonskiftets opdigtede spillere i de ikke-valgte landes klubber (purgeFakes.ts) – de usynlige fjernes
 *  én gang ved indlæsningen (originalen har kun fyldspillerne 0x90dae0 omkring kampene) */
export function repairFakePlayers(g: GameState = gs()): void {
  if (g.draft || g.fixes?.includes('fakePurge')) return;
  purgeInvisibleFakes(g);
  (g.fixes ??= []).push('fakePurge');
}

/** (#37, Staff Search "0 staff found") et spil med stabens hukommelse (g.cmStaffMem), hvor ingen person er i den (Staff.cmMem): søgningen 0x7afa70
 *  og de øvrige systemer, der kun ser hukommelsen, havde ingen. Hukommelsen kan ikke bygges 1:1 uden databasen (0x524d70 ved spilstarten) –
 *  spillet bruger da reglerne for spil uden hukommelsen (cmStaffInSearch: regionsreglen). Normale spil røres ikke. */
export function repairStaffMem(g: GameState = gs()): boolean {
  if (!g.cmStaffMem || g.draft) return false;
  for (const s of Object.values(g.staff)) if (s.cmMem) return false;
  delete g.cmStaffMem;
  (g.fixes ??= []).push('staffMemEmpty');
  return true;
}

export function ensureAllNumbers() {
  const g = gs();
  // et spil fra den nuværende kode har sine numre (dubletter, fx fyldspillerne og lejespillere, er spillets egne – en omnummerering ved
  // indlæsningen gjorde det gemte spil til et andet end det uafbrudte)
  if (currentSave(g)) return;
  for (const c of Object.values(g.clubs)) ensureNumbers(c.id);
}

/** Opgradér gemte spil fra ældre versioner (nye turneringer m.m.) */
/** Den originale økonomi: værdierne rundet som originalens (cashStep – £150,000, ikke £150,500) i gemte spil fra før rettelsen */
function roundValuesOnce() {
  const g = gs();
  if (!g.econ || g.fixes?.includes('cashRound')) return;
  for (const p of Object.values(g.players)) if (p.value > 0) p.value = cashRound(p.value);
  (g.fixes ??= []).push('cashRound');
}

/** Spillerrapport #26/#27: Portugals (og Japans) pokal hed "Portuguese Super Cup" (Supertaça) i gemte spil med den originale database */
function repairCupNames() {
  const g = gs();
  if (g.dbKind !== 'cm0102') return;
  for (const c of Object.values(g.comps)) if (c.type === 'cup' && cmCupName(c.name) !== c.name) c.name = cmCupName(c.name);
  if (g.customRules) g.customRules = cmLeagueRules(g.customRules);
  // (22/11) cmLeagueRules sætter Third Division til 4 op igen – spil med play-off'en får originalens +0xbe (cmPlayoffRules)
  if (g.customRules && g.cmPlayoff) g.customRules = cmPlayoffRules(g.customRules);
}

/** fællesspil er altid det originale (classic + ægte tilstand) – også et rum, der blev oprettet i udvidet tilstand (kaldes for hvert øjebliksbillede, alle klienter ens) */
export function forceMultiplayerAuthentic(g: GameState) {
  if (g.humans?.length && !modernEnabledHere() && legacyExtended(g)) { g.options.mode = 'authentic'; g.options.rules = 'classic'; }
}

/** Rettelserne fra før CM_SAVE_VER må ikke ændre et nyt spil ved genindlæsning. 2026/27 manglede versionsmærket,
 *  men cmNum findes kun i spil startet fra 8/12 med originalens trøjenumre, efter disse rettelser. */
const currentSave = (g: GameState) => (g.cmSaveVer ?? 0) >= 1 || g.cmNum === 1;

/** Spillerrapport #32 (Johan Mangfors: forsvarer med Left/Right/Centre = 1): spil startet før 9/11-2026 (a94f63f2) fik databasens positioner
 *  uden originalens reparation ved spilstarten (sub_535a80 0x536f01–0x5374f4, playerInit.ts repairPositions). En tredjedel af 3.9.60-
 *  databasens spillere har ingen sider (0) og ~10 % ingen position på 20 – originalen giver dem dem ved spilstarten, så ingen spiller (uden for
 *  målmændene) står uden en position og en side på 20. Spillere, der bryder den regel, får reparationen nu (egen talrække pr. spiller – spillets
 *  rng røres ikke). Nye spil (newgame.ts) har ingen af dem. */
export function repairPositionsOnce(g: GameState = gs()) {
  if (g.dbKind !== 'cm0102' || g.fixes?.includes('posRepair')) return;
  for (const p of Object.values(g.players)) {
    if (p.virtual || !p.pos || !p.side) continue;
    const noPos = !p.pos.slice(0, 8).some((v) => v === 20), noSide = p.pos[0] !== 20 && !p.side.some((v) => v === 20);
    if (!noPos && !noSide) continue;
    // [GK SW D DM M AM F WB R L C] – Player.side er [L C R]
    const pos11 = [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]];
    repairPositions(pos11, cmRand(g.seed, p.id, 536));
    p.pos = pos11.slice(0, 8); p.side = [pos11[9], pos11[10], pos11[8]];
  }
  (g.fixes ??= []).push('posRepair');
}

/** (6/12) gemte spil fra før rettelsen af cmTmCollapseGroup (0x8c2f50 lukker ALLE bud på spilleren, også menneskets): en klubløs aftalte et
 *  fremtidigt skifte med en computerklub (tilstand 0x13) og skrev så under hos mennesket – det aftalte skifte stod på profilen ("skifter til …")
 *  til datoen, hvor 0x8cbbe0 lod det falde. Det falder nu straks ved indlæsningen (idempotent – ingen markør). */
export function repairFutAfterHuman(g: GameState = gs()): void {
  if (!cmMarketOn(g)) return;
  for (const o of g.offers) {
    if (!o.cmAi || o.status !== 'accepted' || !o.cmFut) continue;
    const p = g.players[o.player];
    if (!p || !p.club || !isHumanClub(p.club) || p.club === o.seller || p.loan?.from === o.seller) continue;
    o.status = 'collapsed';
    if (p.contract?.futureClub === o.buyer) p.contract.futureClub = undefined;
  }
}

/** (25/11) Menneskets nye spillere fik trupstatus 0 i kontrakten (+0x4f): forkontrakten gemte ikke Set Role At Club-valget, og den nye
 *  kontrakt ved skiftet var uden status ("Fut", "Uncertain"). Originalen skriver altid tilbuddets status (sign_contract 0x4cf720) – her det
 *  valgte (buddets cmRole, hvis det findes endnu) eller Set Role At Club's forvalg (cmRoleExpected – det, skærmen foreslog). Også ventende forkontrakter. */
export function repairHumanStatus0(g: GameState = gs()): void {
  if (!cmMarketOn(g)) return;   // idempotent (ingen markør: et uafbrudt spil skal forblive bit for bit ens – snapCarry)
  const role = (p: Player, club: number) => g.offers.slice().reverse().find((o) => o.player === p.id && o.buyer === club && !o.loan && o.cmRole)?.cmRole ?? cmRoleExpected(g, p, club);
  for (const p of Object.values(g.players)) {
    if (p.virtual) continue;
    const f = p.contract?.futureClub;
    if (f && isHumanClub(f) && !p.contract!.futureRole && !g.offers.some((o) => o.player === p.id && o.preContract && o.status === 'accepted' && o.cmFut)) p.contract!.futureRole = role(p, f);
    if (!p.club || p.loan || !isHumanClub(p.club) || p.squadStatus || !p.cmContract || p.cmContract.b4f === undefined || (p.cmContract.b4f >> 4) & 0xf) continue;
    if ((p.contract?.cmType ?? 2) !== 2 || !p.moves?.some((mv) => mv.to === p.club && !mv.loan)) continue;
    p.squadStatus = role(p, p.club);
    setStatusCode(p);
  }
}

/** (4/12) Forlængelser med egen klub før 3/12 fik ingen kontraktstart (Contract.cmStart – tilbuddets +0x25 = dagen, 0x861e14), så starten faldt
 *  tilbage til ankomsten, og 0x5ce2d0's C ryddede aldrig kontraktklagen (+0x45 bit 2: "Wants a new contract" o.l.). Dagen findes entydigt i
 *  nyheden "… has signed a new contract" (contract.renewed: spillerens navn + klubben): kun en spiller i menneskets klub med det navn, kontrakten
 *  uden start og type (renewContract's), og nyheden efter ankomsten. Idempotent (sætter kun en manglende start). */
export function repairRenewStart(g: GameState = gs()): void {
  if (!cmLogic(g)) return;
  const nm = (p: Player) => `${p.first} ${p.last}`.trim();
  const lists = [g.news, ...(g.humans ?? []).map((h) => h.news)];
  for (const list of lists) {
    for (const n of list ?? []) {                                               // nyeste først
      if (n.key !== 'contract.renewed') continue;
      const club = Object.values(g.clubs).find((c) => c.name === n.params.club && isHumanClub(c.id));
      if (!club) continue;
      const same = Object.values(g.players).filter((p) => p.club === club.id && !p.loan && nm(p) === n.params.player);
      if (same.length !== 1) continue;
      const k = same[0].contract;
      if (!k || k.cmStart || k.cmType !== undefined || k.futureClub || n.date < (same[0].joined ?? '') || n.date > g.date) continue;
      k.cmStart = n.date;
    }
  }
  // Nyheden kan være faldet ud af ringen (100 pr. manager): en spiller, der har været i menneskets klub siden databasen (ingen flytning hertil i
  // spillet, en ankomst), har fra spilstarten en start fra 0x85e960 (cmContractInit initialStart_85e960). Mangler starten nu, og har kontrakten
  // ingen type, er den skrevet om af en forlængelse før 3/12 – den eneste vej uden start. Forlængelsesdagen kendes ikke; starten sættes til
  // indlæsningsdagen, så 0x5ce2d0's C rydder klagen ved næste gennemløb (originalen ryddede den inden for 60 dage efter forlængelsen).
  // Kun når klubben har andre spillere fra databasen MED start (gemte spil fra før startdatoerne 0x85e960 røres ikke).
  const sinceDb = (p: Player) => !!p.club && !p.loan && !!p.contract && !!(p.joined ?? p.cmJoined) && p.contract.cmType === undefined && !p.contract.futureClub
    && !p.virtual && !p.moves?.some((mv) => mv.to === p.club && !mv.loan);
  const byClub = new Map<number, Player[]>();
  for (const p of Object.values(g.players)) if (p.club && isHumanClub(p.club) && sinceDb(p)) { const l = byClub.get(p.club); if (l) l.push(p); else byClub.set(p.club, [p]); }
  for (const list of byClub.values()) {
    if (!list.some((p) => p.contract!.cmStart && p.contract!.cmStart <(g.cmStart ?? g.date))) continue;
    for (const p of list) if (!p.contract!.cmStart) p.contract!.cmStart = g.date;
  }
}

export function upgradeLoaded() {
  repairCupNames();
  const g = gs();
  repairBlankLeagueRows(g);
  // dommerpuljerne (cmOfficials.ts) i spil fra før dem – egne talrækker, spillets tal flytter sig ikke
  ensureCmOfficials(g);
  // (12/12) Player.cmLang → den globale sprogtabel GameState.cmLangTab (cmLanguage.ts)
  migrateLangs(g);
  if (!currentSave(g)) {
    repairInjuryWave();
    roundValuesOnce();
    splitReservesOnce();
    repairPositionsOnce(g);
  }
  syncHumanPlaceOnce(g);
  // (4/12) kaptajn/skytter fra en tidligere klub (jobskifte) nulstilles – menneskets taktik må kun pege på egen trup
  if (g.tactic && g.userClub) {
    const own = new Set(Object.values(g.players).filter((p) => p.club === g.userClub).map((p) => p.id));
    g.tactic = dropForeignRoles(g.tactic, own);
  }
  // gamle gemte spil i udvidet tilstand åbnes, som de blev gemt (moderne udseende + udvidet) – tilstanden ændres ikke (setGame → setSavedModern)
  // fællesspil er altid det originale (classic + ægte tilstand) – alle klienter stiller samme spil om ens
  forceMultiplayerAuthentic(g);
  repairHumanStatus0(g);
  repairFutAfterHuman(g);
  repairRenewStart(g);
  // (2/12) handler, der fik arbejdstilladelsen uden bekræftelsesnyheden 0x8da5e0, hang i "Awaiting Confirmation" – nyheden sendes nu
  cmRepairPermitConfirm(g);
  cmRepairClosedWindowBids(g);
  // spillere, der allerede er købt, men stod tilbage på kortlisten, fjernes (30/11)
  const mine = (club: number, l?: number[]) => l?.filter((id) => g.players[id]?.club !== club);
  if (g.shortlist) g.shortlist = mine(g.userClub, g.shortlist)!;
  for (const h of g.humans ?? []) if (h.shortlist) h.shortlist = mine(h.userClub, h.shortlist)!;
  // ferien kører kun, mens Shell's ferieløkke kører (manager.holiday sættes ved start og ryddes bagefter). Et spil gemt midt i ferien (fx før en
  // fejl i ferieløkken 20/11) havde ferien hængende: assistenten svarede på bud resten af spillet, uden at man var på ferie
  if (!g.humans?.length && g.manager?.holiday) g.manager.holiday = undefined;
  // (27/11) nyhedslisten som originalens ring på 100 pr. manager (state.ts NEWS_RING) – gemte spil fra før havde op til 700
  if (g.news?.length > NEWS_RING) g.news.length = NEWS_RING;
  for (const h of g.humans ?? []) if (h.news?.length > NEWS_RING) h.news.length = NEWS_RING;
  if (!currentSave(g) && addMissingConference()) {
    const club = g.clubs[g.userClub];
    if (club && g.comps.UECL?.clubs.includes(club.id)) addNews({ cat: 'general', key: 'news.ueclQualified', params: { club: club.name } });
    notify();
  }
}

/**
 * Ret stadionkapaciteten i gemte spil fra CM-databaserne: en fejl i indlæsningen af stadium.dat gav
 * alle klubber loftet 120.000 pladser. Kun klubber med præcis 120.000 rettes (egne udvidelser bevares).
 * Samme tur: stadionnavne ("<klub> Stadium" → det rigtige navn fra stadium.dat).
 */
/** Ret forkert stavede klubnavne i gemte spil fra CM-databaserne (fx "Bröndby IF", "FC Copenhagen") */
/**
 * Engangsrettelse (2026-11-07): før restitutionen blev rettet (+9 + NF/2 pr. dag) gav originalens knock-regel op til 10 skader
 * i én kamp, så mange klubber i gamle gem har en halv trup på skadeslisten. Klubber med mere end 5 skadede beholder kun de 3
 * længste skader (højst 30 dage); resten er klar igen.
 */
function repairInjuryWave() {
  const g = gs();
  if (g.fixes?.includes('injuryWave')) return;
  const byClub = new Map<number, Player[]>();
  for (const p of Object.values(g.players)) if (p.club && p.injury && p.injury.key !== 'awol') byClub.set(p.club, [...(byClub.get(p.club) ?? []), p]);
  for (const list of byClub.values()) {
    if (list.length <= 5) continue;
    list.sort((a, b) => b.injury!.days - a.injury!.days);
    list.forEach((p, i) => { if (i >= 3) p.injury = null; else p.injury!.days = Math.min(p.injury!.days, 30); });
  }
  (g.fixes ??= []).push('injuryWave');
}

/**
 * Engangsrettelse (2026-11-07): gemte spil fra før førstehold/reservehold havde alle spillere på førsteholdet. Klubber, hvor
 * ingen er sat i reserverne, deles op (de 25 bedste på førsteholdet) – også ens egen; har man selv valgt reserver, røres de ikke.
 */
/** Engangsrettelse (4/12-2026): staff +0x5e er ét felt i originalen (state.ts setSquadPlace). Før skrev trupplanen og 0x4ca6d0 kun Player.cmPlace,
 *  så i menneskets klub kunne kontrakten regne en spiller som reserve (cmPlace 1), mens skærmene og udtagelsen (Player.reserves) havde ham på
 *  førsteholdet (ejerens spil: Scholes). Det, mennesket så og valgte (Player.reserves), gælder. */
function syncHumanPlaceOnce(g: GameState) {
  if (g.fixes?.includes('humanPlace5e')) return;
  let fixed = false;
  for (const p of Object.values(g.players)) {
    if (!p.club || p.cmPlace === undefined || g.clubs[p.club]?.manager !== -1) continue;
    if ((p.cmPlace === 1) !== !!p.reserves) { p.cmPlace = p.reserves ? 1 : 2; fixed = true; }
  }
  // flaget kun, når noget blev rettet: et spil fra efter 4/12 er allerede i takt, og et indlæst gem skal fortsætte bit for bit som uafbrudt
  // (snapCarry: g.fixes må ikke vokse ved gem/indlæs); uden flag er gennemløbet en uskadelig tom kørsel ved næste indlæsning
  if (fixed) (g.fixes ??= []).push('humanPlace5e');
}

function splitReservesOnce() {
  const g = gs();
  if (g.fixes?.includes('reserveSplit')) return;
  const withRes = new Set(Object.values(g.players).filter((p) => p.reserves && p.club).map((p) => p.club));
  for (const c of Object.values(g.clubs)) if (!withRes.has(c.id) && !g.leagues[c.league]?.hidden) splitReserves(c.id);
  // ens taktik må ikke pege på spillere, der nu er reserver
  if (g.tactic) {
    const res = (id: number) => !!g.players[id]?.reserves;
    g.tactic.lineup = g.tactic.lineup.map((id) => (id && res(id) ? 0 : id));
    g.tactic.bench = g.tactic.bench.filter((id) => !res(id));
  }
  (g.fixes ??= []).push('reserveSplit');
}

function repairClubNames() {
  const g = gs();
  if (g.dbKind !== 'cm0102') return;
  for (const c of Object.values(g.clubs)) fixClubName(c);
}

// Valgfri rettelse af ældre gem. Hverken et tavst svar eller en låst
// JSON-læsning må holde en ellers læsbar karriere tilbage.
async function stadiumData(file: string) {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const read = async () => {
    const r = await fetch(`${import.meta.env.BASE_URL}data/${file}`, { signal: controller.signal });
    if (!r.ok || controller.signal.aborted) return;
    return await r.json() as { clubs: [number, string, string, number, string, string, number, string][] };
  };
  try {
    return await Promise.race([
      read(),
      new Promise<undefined>(resolve => {
        timer = setTimeout(() => { resolve(undefined); controller.abort(); }, 10_000);
      }),
    ]);
  } finally { clearTimeout(timer); }
}

async function repairStadiums(g: GameState, id: string): Promise<void> {
  if (g.dbKind !== 'cm0102') return;
  const clubs = Object.values(g.clubs);
  const capped = clubs.filter((c) => c.seats === 120_000);
  // ældre gemte spil har ingen stadionnavne ("<klub> Stadium") – de rigtige hentes fra databasen (stadionbaggrunde)
  const generic = clubs.filter((c) => c.stadium === `${c.short} Stadium`);
  // ældre gemte spil har ingen trøjenumre – de rigtige fra databasen bruges for spillere, der stadig er i klubben
  const noNumbers = !Object.values(g.players).some((p) => p.number);
  if (capped.length < clubs.length / 2 && !generic.length && !noNumbers) return;
  try {
    const file = cmDatabase(g) === 'original' ? 'world-original.json' : 'world.json';
    const w = await stadiumData(file);
    if (!w || !hasGame() || gs() !== g || g.id !== id) return;
    // kun klubber med samme navn (id'erne er skiftet, da den originale database blev 3.9.60 i stedet for 3.9.68)
    const same = new Set(w.clubs.filter((c) => g.clubs[c[0]]?.name === c[1]).map((c) => c[0]));
    const seats = new Map(w.clubs.filter((c) => same.has(c[0])).map((c) => [c[0], c[6]]));
    const names = new Map(w.clubs.filter((c) => same.has(c[0])).map((c) => [c[0], c[5]]));
    let fixed = 0;
    if (capped.length >= clubs.length / 2) for (const c of capped) { const s = seats.get(c.id); if (s && s !== 120_000) { c.seats = s; fixed++; } }
    for (const c of generic) { const n = names.get(c.id); if (n) { c.stadium = n; fixed++; } }
    const pw = w as unknown as { playerFields: string[]; players: (string | number)[][] };
    const ni = pw.playerFields?.indexOf('number') ?? -1, ci = pw.playerFields?.indexOf('club') ?? -1, li = pw.playerFields?.indexOf('last') ?? -1;
    if (noNumbers && ni >= 0) {
      for (const r of pw.players) {
        const p = g.players[r[0] as number];
        if (p && p.club && p.club === r[ci] && same.has(p.club) && p.last === r[li] && (r[ni] as number) > 0) { p.number = r[ni] as number; fixed++; }
      }
    }
    if (fixed) notify();
  } catch { /* offline: prøv igen næste gang */ }
}

async function finishOpening(g: GameState) {
  const id = g.id;
  upgradeLoaded();
  repairClubNames();
  await repairStadiums(g, id);
  // Alle de efterfølgende rettelser bruger det aktive spil. Et sent svar
  // må hverken rette eller gemme et andet spil (heller ikke med samme id).
  if (!hasGame() || gs() !== g || g.id !== id) throw new Error('save-game-changed');
  repairOpenedGame();
}

function repairOpenedGame() {
  ensureAllNumbers();
  repairOldMarket();
  repairStaleOffers();
  repairFakePlayers();
  repairRetiredIntl();
  repairStaffMem();
}

export async function loadGame(id: string, onProgress?: (frac: number) => void): Promise<boolean> {
  // (5/12) iOS Safari: "The I/O read operation failed" ved genoptag – et forbigående læsefejl i IndexedDB/Blob. Prøv op til 3 gange (0,4 s / 1,2 s imellem),
  // før det meldes; kun en blob, der ikke findes (undefined), giver false uden nyt forsøg.
  let g: GameState | undefined;
  let base: SaveBase;
  let shown = 0;
  const read = onProgress && ((frac: number) => {
    // Også ved et nyt læseforsøg går bjælken kun fremad. Sidste del er klargøring af karrieren.
    const next = 0.05 + 0.9 * frac;
    if (next > shown) { shown = next; onProgress(next); }
  });
  for (let attempt = 0; ; attempt++) {
    try {
      let stored;
      // (5/12 Chrome "UnknownError: Internal error opening backing store") en mislykket åbning huskes af idb-keyvals standardlager for evigt:
      // genforsøgene bruger en ny forbindelse (freshStore)
      try { stored = await readSaveVersion(id, attempt === 0 ? undefined : freshStore()); } catch (e) { if (attempt >= 2) return false; throw e; }
      if (!stored.blob) return false;
      read?.(0);
      g = await deserializeState(stored.blob, read);
      base = baseOf(stored.meta);
      break;
    } catch (e) {
      if (attempt >= 2) throw e;
      await new Promise((r) => setTimeout(r, attempt === 0 ? 400 : 1200));
    }
  }
  return openLocalGame(id, g, base, onProgress);
}

async function openLocalGame(id: string, g: GameState, base: SaveBase, onProgress?: (frac: number) => void) {
  if (!validCopy(g, id)) return false;
  // Ældre navngivne filer og arbejderens bytes kan indeholde grund-id'et.
  // Lås, gem-vagt, næste autogem og genoptagelse skal alle bruge den valgte fil.
  g.id = id;
  // gem-vagten bygger videre på præcis det indlæste gem; denne fane tager spillet (en anden fane med samme spil bliver inaktiv)
  known.set(id, base);
  tabLock.claim(id);
  setGame(g);
  await finishOpening(g);
  rememberLast({ kind: 'local', id });
  onProgress?.(1);
  return true;
}

/** (5/12) Genoptag fra en kopi uden om det lokale lager (skyen), når IndexedDB ikke kan læses: spillet åbnes, og et gem prøves bagefter (kan fejle stille). */
export async function loadGameFromBlob(blob: Blob, id: string, opts?: { source?: SaveMeta; current?: () => boolean }): Promise<boolean> {
  const source = opts?.source;
  if (source && source.id !== id) return false;
  const g = await deserializeState(blob);
  if (!validCopy(g, id, source?.date)) return false;
  g.id = id;
  if (opts?.current?.() === false) throw new Error('save-changed');
  // Et lokalt gem, der pludselig kan læses igen, er ikke det, vi åbnede.
  known.set(id, { ...baseOf(source), cloudDate: g.date });
  tabLock.claim(id);
  setGame(g);
  await finishOpening(g);
  if (!hasGame() || gs() !== g || g.id !== id) throw new Error('save-game-changed');
  rememberLast({ kind: 'local', id });
  return true;
}

/** Admin: åbn en spillers gemte spil i preview (gemmes ikke, huskes ikke ved genindlæsning) */
export async function openPreview(blob: Blob, label: string, theme?: string): Promise<void> {
  const g = await deserializeState(blob);
  setGame(g);
  setPreview({ label, theme });
  await finishOpening(g);
  notify();
}

export async function deleteSave(id: string, listed: SaveMeta, current?: () => boolean, removeCloud?: () => Promise<void>) {
  const selected = (stored?: SaveMeta) => sameSave(stored, listed) && (!current || current());
  if (removeCloud) {
    // Undgå et skykald for et forældet valg. Vent uden at holde en
    // IndexedDB-lås, og kontrollér igen under låsen efter kvitteringen.
    if (!selected(await getSaveMeta(id))) throw new Error('save-changed');
    await removeCloud();
  }
  await deleteSaveData(id, selected);
  // peger "seneste spil" på det slettede, ville næste genindlæsning melde et manglende spil
  const last = getLast();
  if (last?.kind === 'local' && last.id === id) forgetLast();
}

export async function exportSave(): Promise<void> {
  const g = gs();
  downloadSave(await serialize(g), g);
}

export async function importSave(file: File): Promise<boolean> {
  const active = hasGame() ? gs() : null;
  const run = () => importFile(file, active);
  return active ? trackWrite(active, run) : run();
}

async function importFile(file: File, active: GameState | null): Promise<boolean> {
  const target = cloudTarget(), version = getVersion(), oldId = active?.id;
  const current = () => getVersion() === version && oldId === active?.id && !previewInfo() && !tabInactive() && !IN_DAY.on;
  try {
    const g = await deserializeState(file);
    if (!current() || !validGame(g)) return false;
    g.id = `save-${Date.now().toString(36)}-i${Math.random().toString(36).slice(2, 6)}`;
    const meta = { ...saveMetaOf(g), seq: 1 };
    // Pak kun filens data med det nye id. serializeBytes ville hente
    // talrækken fra det aktive spil og fjerne filens cmCarry før åbning.
    const parts = await gzipChunks(jsonChunks(g), () => !current());
    if (!await writeNewSave(meta, parts, current, 'idb:import') || !current()) return false;
    known.set(g.id, baseOf(meta));
    tabLock.claim(g.id);
    setGame(g);
    upgradeLoaded();
    repairOpenedGame();
    requestPersistentStorage();
    finishSave(meta, parts, target);
    return true;
  } catch {
    return false;
  }
}

// Import og konfliktkopi må først skifte spil og fanelås, når en ny,
// ledig nøgle er skrevet. Kontrollér igen under lagerets skrivelås.
async function writeNewSave(meta: SaveMeta, parts: GzBytes, current: () => boolean, what: string, rescue?: SaveRescue) {
  let cancelled = false;
  const canWrite = (commit?: SaveCommit) => {
    if (!current() || commit?.stored) cancelled = true;
    return !cancelled;
  };
  await guardWrite(st => writeSave(meta.id, parts, meta, st, undefined, canWrite), true,
    rescue, what, { keepBackups: true });
  return !cancelled;
}

// ---------- gem-vagtens valg (ui/SaveGuard.tsx) og den rullende backup (Game Options) ----------

/** "Gem som kopi": spillet i denne fane fortsætter som et nyt gemt spil (eget id) – den nyere udgave røres ikke */
export async function saveAsCopy(): Promise<SaveMeta> {
  const g = gs(), old = g.id, selected = conflict, version = getVersion(), target = cloudTarget();
  const current = () => hasGame() && gs() === g && g.id === old && !previewInfo() && !tabInactive() &&
    !IN_DAY.on && version === getVersion() && selected === conflict && (!selected || selected.current());
  if (!canSaveLocal(g) || !current()) throw new Error('save-game-changed');
  return trackWrite(g, async () => {
    // Nyt kort id giver også plads til ~ og 40 tegn i skyens felt på 60.
    // Kun topniveauet kopieres. packCarry ser kun det aktive spil, så
    // medtag modulernes tilstand her uden at skifte id på det aktive spil.
    const id = `save-${Date.now().toString(36)}-c${Math.random().toString(36).slice(2, 6)}`;
    const meta = { ...saveMetaOf(g), id, seq: 1 };
    const parts = await serializeBytes({ ...g, id, cmCarry: captureCarry() }, lowMemMobile());
    const saved = await writeNewSave(meta, parts, current, 'idb:save-copy', rescueOf(g, meta, parts, true, target));
    if (!saved || !current()) throw new Error('save-changed');
    g.id = id;
    known.set(id, baseOf(meta));
    tabLock.claim(id);
    clearConflict();
    requestPersistentStorage();
    return finishSave(meta, parts, target, { cloud: true });
  });
}

/** Den lokale rullende backup (`<id>~prev`) af spillet – eller undefined */
export async function localPrev(id: string): Promise<SaveMeta | undefined> {
  const prev = await getSaveMeta(id + PREV_SUFFIX);
  // Et ældre navngivet gem med navnet Prev kan ligge på samme nøgle.
  return prev?.prev === true && prev.id === id + PREV_SUFFIX ? prev : undefined;
}

/** Skriv den kontrollerede backup, før den bliver aktiv. Ellers kan en
 * afvist skrivning alligevel skifte spil og kassere ventende autogem. */
export async function restorePrev(id: string, blob?: Blob, current?: () => boolean, selected?: RestoreSelection): Promise<boolean> {
  const restore = () => restoreBackup(id, blob, current, selected);
  return hasGame() ? trackWrite(gs(), restore) : restore();
}

async function restoreBackup(id: string, blob?: Blob, current?: () => boolean, selected?: RestoreSelection): Promise<boolean> {
  const target = cloudTarget();
  const version = getVersion(), local = !blob;
  const active = hasGame() ? gs() : null;
  const stillCurrent = () => !tabInactive() && !previewInfo() && !IN_DAY.on && version === getVersion() &&
    (!active || active.id === id) && current?.() !== false;
  if (!stillCurrent()) throw new Error('save-changed');
  const restore = selected ?? { main: await metaBeforeWrite(id, true) };
  if (selected && (!selected.backup?.prev || selected.backup.id !== id + PREV_SUFFIX)) return false;
  if (!blob) {
    const prev = await readSaveVersion(id + PREV_SUFFIX);
    if (selected && !sameSave(prev.meta, selected.backup)) throw new Error('save-changed');
    if (!prev.meta?.prev || prev.meta.id !== id + PREV_SUFFIX) return false;
    if (!selected) restore.backup = prev.meta;
    blob = prev.blob;
  }
  if (!blob) return false;
  const parts = [await readBlobBytes(blob)];
  const g = await deserializeState(blob);
  if (!validCopy(g, id, restore.backup?.date)) return false;
  g.id = id;
  const meta = { ...saveMetaOf(g), seq: (restore.main?.seq ?? 0) + 1, ...(restore.main?.name ? { name: restore.main.name } : {}) };
  let changed = false;
  const canWrite = (commit?: SaveCommit) => {
    // Også på samme dato skal spilleren kunne bytte tilbage. En ældre
    // navngiven kopi på ~prev kan blokere rotationen.
    if (!stillCurrent() || (commit && (!sameSave(commit.stored, restore.main) ||
        (restore.main && !commit.canRotate) || (local && !sameSave(commit.backup, restore.backup))))) changed = true;
    return !changed;
  };
  await guardWrite(st => writeSave(id, parts, meta, st, () => true, canWrite), true, undefined, 'idb:restore', { keepBackups: true });
  if (changed || !stillCurrent()) throw new Error('save-changed');
  if (saveConflictId() === id) clearConflict();
  const base = baseOf(meta);
  await openLocalGame(id, g, base);
  if (known.get(id) !== base || !hasGame() || gs() !== g || g.id !== id || tabInactive()) throw new Error('save-game-changed');
  requestPersistentStorage();
  fullUntil = 0;
  // Kun de valgte bytes må erstatte en nyere skykopi. Næste gem
  // må ikke arve valget, heller ikke ved en forsinket kvittering.
  if (target()) cloudHook?.({ ...meta, force: true }, new Blob(parts), true, target);
  try { window.dispatchEvent(new Event('cm-saved')); } catch { /* ingen window */ }
  return true;
}
