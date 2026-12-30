// Lagring af et gemt spil i IndexedDB som bidder af ArrayBuffer (ikke som Blob).
// Årsag til iPhone-fejlen "SaveFailed: null (aborted, no cause)": WebKit afbryder en IndexedDB-transaktion uden årsag, når værdien er en Blob
// (målt i Playwright-WebKit: Blob på 5–50 MB afbrydes altid med fejl null; de samme gzip-data som ArrayBuffer lykkes på 7–43 ms).
// Format: `save:<id>` = Blob (gammelt format, læses stadig) eller manifest { v: 2, gen, n, size }; bidderne ligger i `savec:<id>:<gen>:<i>`.
// Manifestet skrives til sidst (sammen med metadata), så et afbrudt gem aldrig ødelægger det forrige; gamle bidder ryddes bagefter.
// (24/11 "phase=buffer … NotReadableError The I/O read operation failed", også ved genforsøget) Gemmet kommer nu som Uint8Array-bidder fra
// komprimeringen (snapshot.ts GzBytes) og deles op i sidens egen hukommelse – en Blob i WebKit kan blive ulæselig (iOS smider dens data væk i
// baggrunden), og genforsøget læste den samme døde Blob. Blob-input (et gem hentet fra skyen) læses som før.
// Forældreløse bidder (en generation uden manifest – appen lukket midt i et gem eller før oprydningen) ryddes af sweepSaveChunks.
// (Windows/Chrome 24/11 "phase=chunk#2 … DataError Failed to write blobs (IOError)") Chrome lægger en IndexedDB-værdi over 64 KB i en egen blob-fil
// i profilmappen; kan den fil ikke skrives (fuld disk, antivirus, rettigheder), skrives gemmet igen i bidder under 64 KB (SMALL_CHUNK_BYTES), som
// Chrome lægger direkte i LevelDB uden blob-fil – resten af sessionen. Manifestet får `cs` (bidstørrelsen); læsningen er den samme (bidderne sættes sammen).
import { del, delMany, get, getMany, keys, set, setMany } from 'idb-keyval';
import type { UseStore } from 'idb-keyval';
import type { SaveMeta } from './save';
import { changeSaveRecords } from './saveRecords';
import { freshStore, isBlobWriteError, isIdbInternalError, isOpenQuotaError, isQuotaError, purgeCaches, retry } from './storageGuard';

export const CHUNK_BYTES = 4 * 1048576;
/** under Chromes grænse (64 KB, blink IDBValueWrapper::kWrapThreshold) for værdier, der lægges i en blob-fil */
export const SMALL_CHUNK_BYTES = 60 * 1024;
/** små bidder skrives/læses/slettes i transaktioner à så mange (≈2,3 MB) */
const SMALL_BATCH = 40;

/** of = bidderne tilhører et andet spils id (rullende backup `<id>~prev` peger på `<id>`s forrige generation – ingen kopi) */
export interface SaveManifest { v: 2; gen: string; n: number; size: number; cs?: number; of?: string }
/** (5/12, datatab ved 2 faner) rullende backup: `<id>~prev` = forrige generation af `<id>` (bidderne bliver liggende, ingen ekstra skrivning) */
export const PREV_SUFFIX = '~prev';
/** skal den nuværende generation blive til `~prev` før dette gem? (gammel metadata, nuværende `~prev`s metadata) */
export type PrevRotate = (oldMeta: unknown, prevMeta: unknown) => boolean;
/** Ved sidste kontrol er de aktuelle metadata læst under skrivelåsen. */
export type SaveCommit = { stored?: SaveMeta; backup?: SaveMeta; canRotate: boolean };
type CanWrite = (commit?: SaveCommit) => boolean;
const isManifest = (x: unknown): x is SaveManifest => !!x && typeof x === 'object' && !(x instanceof Blob) && (x as SaveManifest).v === 2;

export type SavePhase = 'buffer' | 'chunk' | 'commit';
/** gemmets data: komprimeringens bidder (snapshot.ts GzBytes) eller en Blob */
export type SaveData = Blob | Uint8Array<ArrayBuffer>[];
const dataSize = (d: SaveData) => (d instanceof Blob ? d.size : d.reduce((n, b) => n + b.byteLength, 0));
/** Et gem fejlede i en bestemt fase (buffer = data → bidens ArrayBuffer, chunk = put af en bid, commit = manifest + metadata) */
export class SavePhaseError extends Error {
  phase: SavePhase;
  cause: unknown;
  constructor(phase: SavePhase, size: number, chunk: number, cause: unknown, small = false) {
    super(`phase=${phase}${phase === 'chunk' ? `#${chunk}` : ''} size=${(size / 1048576).toFixed(1)}MB${small ? ' small' : ''} cause=${cause === null || cause === undefined ? 'null (aborted, no cause)' : `${String((cause as Error).name ?? '')} ${String((cause as Error).message ?? cause).slice(0, 100)}`}`);
    this.name = 'SavePhaseError'; this.phase = phase; this.cause = cause;
  }
}

const chunkKey = (id: string, gen: string, i: number) => `savec:${id}:${gen}:${i}`;

// Bidder skrives før manifestet. Genbrug af en nøgle ville overskrive det
// forrige gem, selv hvis det nye gem afvises. Tælleren adskiller forsøg
// i samme fane/arbejder, det tilfældige id adskiller faner og arbejdere.
let writeSeq = 0;
function nextGeneration(): string {
  const nonce = globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2).padEnd(4, '0');
  // Ældre faner fjerner fire tegn og læser base 36 frem til første '-'.
  return `${Date.now().toString(36)}-${(++writeSeq).toString(36)}-${nonce}`;
}

/** Skriv et gemt spil (blob er allerede serialiseret og komprimeret FØR første transaktion åbnes) + metadata. Kvotefejl kastes uændret, andre som SavePhaseError. */
export function writeSave(id: string, blob: SaveData, meta: unknown, st?: UseStore, rotate?: PrevRotate, current?: CanWrite): Promise<void> {
  // (23/11) to gem af samme spil på én gang (autogem + Save/skyen) må ikke flettes: det seneste manifest kunne pege på bidder, som det andet gems
  // oprydning havde slettet ("ResumeMissing") – gemmene af ét spil køres efter hinanden
  const prev = queue.get(id) ?? Promise.resolve();
  const run = prev.catch(() => {}).then(async () => {
    if (current && !current()) return;
    try { await writeSaveNow(id, blob, meta, st, rotate, current); }
    catch (e) {
      if (!isOpenQuotaError(e)) throw e;
      // Bliv i køen, så et nyere gem ikke kan overhale genforsøget.
      await new Promise(resolve => setTimeout(resolve, retry.delayMs));
      if (!current || current()) await writeSaveNow(id, blob, meta, freshStore() ?? st, rotate, current);
    }
  });
  const tail = run.catch(() => {});
  queue.set(id, tail);
  void tail.then(() => { if (queue.get(id) === tail) queue.delete(id); });
  return run;
}
const queue = new Map<string, Promise<void>>();

/** bid nr. i (CHUNK_BYTES) af bidderne som eget ArrayBuffer – kopieret i sidens hukommelse */
function sliceParts(parts: Uint8Array<ArrayBuffer>[], start: number, end: number): ArrayBuffer {
  const out = new Uint8Array(Math.max(0, end - start));
  let o = 0;
  for (const b of parts) {
    const s = Math.max(start - o, 0), e = Math.min(end - o, b.byteLength);
    if (e > s) out.set(b.subarray(s, e), o + s - start);
    o += b.byteLength;
    if (o >= end) break;
  }
  return out.buffer;
}

/** Blob-skrivningen fejlede i denne session (Chrome "Failed to write blobs"): resten af sessionen gemmes i små bidder */
let smallChunks = false;
/** (8/12, QuotaExceededError ved 61 MB af 10 GB, 0 gemte spil) det seneste fejlede gems fase, bid og størrelse – til diagnosen (kvotefejl kastes
 *  uændret, så uden dette vidste meldingen ikke, om det var første bid, manifestet eller et gem på 80 MB) */
let lastFail = '';
/** Kun til tests */
export function resetSaveStore() { smallChunks = false; lastFail = ''; }
export const usingSmallChunks = () => smallChunks;

async function writeSaveNow(id: string, blob: SaveData, meta: unknown, st?: UseStore, rotate?: PrevRotate, current?: CanWrite): Promise<void> {
  let firstErr: unknown;
  if (!smallChunks) {
    try { await writeGen(id, blob, meta, st, false, rotate, current); return; }
    catch (e) {
      if (isOpenQuotaError(e)) throw e;
      firstErr = e;
      // (8/12) kvotefejl trods masser af plads (61 MB af 10 GB): Chrome lægger bidder over 64 KB i egne blob-filer med deres egen pladskontrol –
      // samme gem prøves i små bidder (direkte i LevelDB), før fejlen gives videre; lykkes det, bruges små bidder resten af sessionen
      if (!(isBlobWriteError((e as SavePhaseError).cause ?? e) || isQuotaError(e))) { await freeSpace(id, st, e); throw e; }
      await freeSpace(id, st, e);
    }
    // blob-filen kunne ikke skrives: samme gem igen i bidder under 64 KB (ingen blob-fil)
    // (10/12 UnknownError Internal error) den gamle forbindelse kan være død: små bidder på en ny forbindelse efter en kort pause
    if (isIdbInternalError((firstErr as SavePhaseError).cause ?? firstErr)) { await new Promise((r) => setTimeout(r, 200)); st = freshStore() ?? st; }
  }
  // (14/12, QuotaExceededError på Chrome/Edge 159 Windows med 893 MB af 11 GB, første bid af små bidder) små bidder, men kvotefejlen fortsatte: prøv
  // igen med færre bidder pr. transaktion (40 → 4 → 1) på en ny forbindelse, efter at Cache Storage (genhentes af service workeren) og forældreløse
  // bidder er ryddet – lykkes det, bruges små bidder resten af sessionen
  let last: unknown;
  for (let k = 0; k < SMALL_STEPS.length; k++) {
    try { await writeGen(id, blob, meta, st, true, rotate, current, SMALL_STEPS[k]); smallChunks = true; return; }
    catch (e) {
      if (isOpenQuotaError(e)) throw e;
      last = e;
      if (!isQuotaError(e) || k === SMALL_STEPS.length - 1) break;
      await freeSpace(id, st, e);
      if (k === 0) await purgeCaches();
      st = freshStore() ?? st;
    }
  }
  smallChunks = true; await freeSpace(id, st, last); throw last;
}
/** bidder pr. transaktion ved små bidder, ved gentagne kvotefejl */
const SMALL_STEPS = [SMALL_BATCH, 4, 1];

/** et fejlet gem af et lagerproblem: ryd forældreløse bidder (også dette spils egne gamle generationer), så disken ikke fyldes yderligere */
async function freeSpace(id: string, st: UseStore | undefined, e: unknown) {
  if (!(isQuotaError(e) || isBlobWriteError((e as SavePhaseError).cause ?? e))) return;
  // En midlertidig I/O-fejl er ikke pladsmangel. Først ved vedvarende
  // kvotefejl kan guardWrite opgive rullende backups som sidste udvej.
  await sweepSaveChunks(true, st, id).catch(() => {});
}

/** skriv én generation af bidder + manifest + metadata; en halvt skrevet generation ryddes. Kvotefejl kastes uændret, andre som SavePhaseError */
async function writeGen(id: string, blob: SaveData, meta: unknown, st: UseStore | undefined, small: boolean, rotate?: PrevRotate, current?: CanWrite, batchN = SMALL_BATCH): Promise<void> {
  let phase: SavePhase = 'buffer';
  let i = 0;
  let retired: SaveManifest | undefined;
  let cancelled = false;
  const gen = nextGeneration();
  const size = dataSize(blob);
  const cs = small ? SMALL_CHUNK_BYTES : CHUNK_BYTES;
  const n = Math.max(1, Math.ceil(size / cs));
  try {
    const buf = async (k: number) => {
      const a = k * cs, z = Math.min(size, (k + 1) * cs);
      return blob instanceof Blob ? await blob.slice(a, z).arrayBuffer() : sliceParts(blob, a, z);
    };
    if (!small) {
      for (i = 0; i < n; i++) {
        phase = 'buffer';
        const b = await buf(i);
        phase = 'chunk';
        await set(chunkKey(id, gen, i), b, st);
      }
    } else {
      for (i = 0; i < n; i += batchN) {
        phase = 'buffer';
        const batch: [IDBValidKey, ArrayBuffer][] = [];
        for (let k = i; k < Math.min(n, i + batchN); k++) batch.push([chunkKey(id, gen, k), await buf(k)]);
        phase = 'chunk';
        await setMany(batch, st);
      }
    }
    phase = 'commit';
    // rullende backup: den nuværende generation bliver `<id>~prev` (dens bidder bliver liggende), når `rotate` siger ja
    const pid = id + PREV_SUFFIX;
    // Ét skift af generation: hvis metadata afvises, må hverken gemmet eller
    // backuppen pege på de bidder, fejlstien rydder. Ukendt backup er ikke en tom backup.
    await changeSaveRecords([`save:${id}`, `meta:${id}`, `save:${pid}`, `meta:${pid}`], ([oldMan, oldMeta, prevMan, prevMeta]) => {
      const backup = isManifest(prevMan) && prevMan.of === id ? prevMan : undefined;
      const canRotate = !id.endsWith(PREV_SUFFIX) && (prevMan === undefined || !!backup) &&
        isManifest(oldMan) && !oldMan.of && !!oldMeta && typeof oldMeta === 'object';
      if (current && !current({ stored: oldMeta as SaveMeta | undefined, backup: backup ? prevMeta as SaveMeta : undefined, canRotate })) {
        cancelled = true; return [];
      }
      const commit: [string, unknown][] = [[`meta:${id}`, meta],
        [`save:${id}`, { v: 2, gen, n, size, ...(small ? { cs } : {}) } satisfies SaveManifest]];
      if (rotate && canRotate && rotate(oldMeta, prevMeta)) {
        commit.push([`save:${pid}`, { ...oldMan, of: id } satisfies SaveManifest],
          [`meta:${pid}`, { ...oldMeta, id: pid, prev: true, rot: Date.now() }]);
        if (backup?.gen !== oldMan.gen) retired = backup;
      } else if (isManifest(oldMan) && !oldMan.of && oldMan.gen !== backup?.gen) {
        retired = oldMan;
      }
      return commit;
    }, st, { prefix: `savec:${id}:${gen}:`, n });
  } catch (e) {
    await cleanupChunks(id, gen, st); // en halvt skrevet generation ryddes (det forrige gem er urørt)
    const c = (e as { name?: string; code?: number } | null);
    lastFail = `fail=${phase}${phase === 'commit' ? '' : `#${i}`}/${n}:${(size / 1048576).toFixed(1)}MB${small ? ':small' : ''}:${c?.name ?? String(c)}${c?.code ? `#${c.code}` : ''}`;
    if (isQuotaError(e)) throw e;
    throw new SavePhaseError(phase, size, i, e, small);
  }
  if (cancelled) await cleanupChunks(id, gen, st);
  else if (retired && retired.gen !== gen) await cleanupChunks(id, retired.gen, st);
}

/** Kun den generation vi selv opgav eller erstattede. En anden fane kan
 * allerede have skrevet bidder uden endnu at have skiftet manifest. */
async function cleanupChunks(id: string, gen: string, st?: UseStore) {
  try {
    const prefix = `savec:${id}:${gen}:`;
    const doomed = (await keys(st)).filter((k): k is string => typeof k === 'string' && k.startsWith(prefix));
    await delKeys(doomed, st);
  } catch { /* ignorér */ }
}

/** slet nøgler i transaktioner à SMALL_BATCH (et gem i små bidder har hundredvis); bedste bud, kaster aldrig */
async function delKeys(ks: string[], st?: UseStore) {
  for (let i = 0; i < ks.length; i += SMALL_BATCH) {
    const part = ks.slice(i, i + SMALL_BATCH);
    await delMany(part, st).catch(async () => { for (const k of part) await del(k, st).catch(() => {}); });
  }
}

/** Tid i base 36 før første bindestreg, i ældre gem før de sidste fire tegn. */
function genAge(gen: string): number {
  const sep = gen.indexOf('-');
  const t = parseInt(gen.slice(0, sep < 0 ? -4 : sep), 36);
  return Number.isFinite(t) ? Date.now() - t : Infinity;
}
/** Bidder yngre end dette ryddes aldrig af sweepSaveChunks: et gem kan være i gang (også i spilstartens arbejder, som skriver manifestet til sidst) */
export const SWEEP_MIN_AGE_MS = 10 * 60_000;

/** orphans = forældreløse bidder (højst 4 MB hver) i orphanGens generationer; swept = slettet nu */
export interface SaveStoreDiag { saves: number; chunks: number; gens: number; orphans: number; orphanGens: number; swept: number; liveMB: number }
/** Lagerets gemte spil: manifester/gamle Blob-gem, bidder i alt, generationer og forældreløse (generationer, intet manifest peger på).
 *  sweep=true sletter de forældreløse, der er ældre end SWEEP_MIN_AGE_MS (og ikke tilhører et gem i gang her – undtagen `own`, spillet, hvis gem netop
 *  er fejlet i køen: dets gamle forældreløse generationer ryddes også). Kaster ikke ved sletning. */
export async function sweepSaveChunks(sweep = true, st?: UseStore, own?: string): Promise<SaveStoreDiag> {
  const all = ((await keys(st)) as unknown[]).filter((k): k is string => typeof k === 'string');
  const live = new Set<string>();
  let saves = 0, liveBytes = 0;
  // En anden fane kan have oprettet den første backup efter keys(). Læs
  // altid begge pladser sammen, så en rotation ikke skjuler en levende generation.
  const slots = new Set(all.filter(k => k.startsWith('save:')).map(k => k.endsWith(PREV_SUFFIX) ? k.slice(0, -PREV_SUFFIX.length) : k));
  for (const slot of slots) {
    const pair = [slot, slot + PREV_SUFFIX];
    for (const [i, v] of (await getMany<unknown>(pair, st)).entries()) {
      if (v === undefined) continue;
      saves++;
      if (isManifest(v)) { live.add(`${v.of ?? pair[i].slice(5)}:${v.gen}`); if (!v.of) liveBytes += v.size; }
      else if (v instanceof Blob) liveBytes += v.size;
    }
  }
  const gens = new Set<string>(), orphanGens = new Set<string>();
  const doomed = new Map<string, { id: string; gen: string; keys: string[] }>();
  let chunks = 0, orphans = 0;
  for (const k of all) {
    if (!k.startsWith('savec:')) continue;
    chunks++;
    const rest = k.slice(6), j = rest.lastIndexOf(':'), j2 = rest.lastIndexOf(':', j - 1);
    if (j2 < 0) continue;
    const id = rest.slice(0, j2), gen = rest.slice(j2 + 1, j);
    gens.add(`${id}:${gen}`);
    if (live.has(`${id}:${gen}`)) continue;
    orphans++; orphanGens.add(`${id}:${gen}`);
    if (sweep && (id === own || !queue.has(id)) && genAge(gen) > SWEEP_MIN_AGE_MS) {
      const key = `${id}:${gen}`;
      if (!doomed.has(key)) doomed.set(key, { id, gen, keys: [] });
      doomed.get(key)!.keys.push(k);
    }
  }
  let swept = 0;
  for (const { id, gen, keys } of doomed.values()) {
    // Fanen kan have afsluttet et langt gem siden keys(), selv det første
    // gem uden tidligere manifest. Kontrollér igen under skrivelåsen.
    for (let i = 0; i < keys.length; i += SMALL_BATCH) {
      const batch = keys.slice(i, i + SMALL_BATCH);
      let keep = false;
      try {
        await changeSaveRecords([`save:${id}`, `save:${id}${PREV_SUFFIX}`], records => {
          keep = records.some(v => isManifest(v) && v.gen === gen);
          return keep ? [] : batch.map(k => [k, undefined]);
        }, st);
        if (keep) break;
        swept += batch.length;
      } catch { break; }
    }
  }
  return { saves, chunks, gens: gens.size, orphans, orphanGens: orphanGens.size, swept, liveMB: Math.round(liveBytes / 1048576) };
}

/** (5/12, QuotaExceededError på Linux/Chrome trods oprydningen) fuld kvote: de rullende backups (`<id>~prev`) holder hver en hel ekstra generation af
 *  bidder – de slettes (manifest, metadata og generationens bidder, medmindre gemmet selv stadig bruger den), så det egentlige gem kan skrives.
 *  Returnerer antal slettede bidder. Kaster ikke ved sletning. */
export async function dropPrevBackups(st?: UseStore): Promise<number> {
  const all = ((await keys(st)) as unknown[]).filter((k): k is string => typeof k === 'string');
  const doomed: string[] = [];
  for (const k of all) {
    if (!k.startsWith('save:') || !k.endsWith(PREV_SUFFIX)) continue;
    const pid = k.slice(5), owner = pid.slice(0, -PREV_SUFFIX.length);
    let prefix: string | undefined;
    try {
      await changeSaveRecords([k, `save:${owner}`], ([v, cur]) => {
        // Ældre navngivne kopier kan også hedde ~prev. Kun en
        // bekræftet henvisning til hovedgemmet er en rullende backup.
        if (!isManifest(v) || v.of !== owner) return [];
        if (!isManifest(cur) || cur.gen !== v.gen) prefix = `savec:${owner}:${v.gen}:`;
        return [[k, undefined], [`meta:${pid}`, undefined]];
      }, st);
    } catch { continue; }
    if (prefix) for (const c of all) if (c.startsWith(prefix)) doomed.push(c);
  }
  await delKeys(doomed, st);
  return doomed.length;
}

let swept: Promise<unknown> | null = null;
/** én oprydning pr. session (ved første listning af de gemte spil); kaster aldrig */
export function sweepSaveChunksOnce(): void {
  if (!swept) swept = sweepSaveChunks(true).catch(() => null);
}
/** diagnose til fejlmeldinger (uden at slette): "saves=… chunks=… gens=… orphans=…/…g liveMB=…" – kaster aldrig */
export async function saveStoreDiagText(): Promise<string> {
  try {
    const d = await sweepSaveChunks(false);
    return `saves=${d.saves} chunks=${d.chunks} gens=${d.gens} orphans=${d.orphans}/${d.orphanGens}g liveMB=${d.liveMB}${lastFail ? ` ${lastFail}` : ''}`;
  } catch (e) { return `saveDiag=err ${String((e as Error)?.name ?? e)}`; }
}

/** Læs et gemt spil (gammelt Blob-format eller bidder) som Blob; undefined = findes ikke / bidder mangler */
export async function readSaveBlob(id: string, st?: UseStore): Promise<Blob | undefined> {
  return readParts(id, await get<unknown>(`save:${id}`, st), st);
}

/** Manifest og løbenummer skal være fra samme transaktion. En anden fane
 * kan nå at gemme, mens bidderne læses, eller mens spillet pakkes ud. */
export async function readSaveVersion(id: string, st?: UseStore) {
  const [v, meta] = await getMany<unknown>([`save:${id}`, `meta:${id}`], st);
  return { blob: await readParts(id, v, st), meta: meta as SaveMeta | undefined };
}

async function readParts(id: string, v: unknown, st?: UseStore): Promise<Blob | undefined> {
  if (!v) return undefined;
  if (v instanceof Blob) return v;
  if (v instanceof ArrayBuffer) return new Blob([v]);
  if (!isManifest(v)) return undefined;
  const parts: ArrayBuffer[] = [];
  // små bidder (cs): hundredvis – læses i transaktioner à SMALL_BATCH
  const step = v.cs ? SMALL_BATCH : 1;
  for (let i = 0; i < v.n; i += step) {
    const ks = Array.from({ length: Math.min(step, v.n - i) }, (_, k) => chunkKey(v.of ?? id, v.gen, i + k));
    const bs = step === 1 ? [await get<ArrayBuffer>(ks[0], st)] : await getMany<ArrayBuffer>(ks, st);
    for (const b of bs) { if (!b) return undefined; parts.push(b); }
  }
  return new Blob(parts);
}

export async function deleteSaveData(id: string, canDelete?: (stored?: SaveMeta) => boolean): Promise<void> {
  const ids = id.endsWith(PREV_SUFFIX) ? [id] : [id, id + PREV_SUFFIX];
  const retired = new Set<string>();
  await changeSaveRecords([`meta:${id}`, ...ids.map(k => `save:${k}`)], ([meta, ...records]) => {
    // Listen og bekræftelsen kan være fra før et nyt gem i en anden fane.
    if (canDelete && !canDelete(meta as SaveMeta | undefined)) throw new Error('save-changed');
    for (const [i, v] of records.entries()) {
      if (isManifest(v) && (v.of ?? ids[i]) === id) retired.add(v.gen);
    }
    const prev = records[1];
    const remove = prev === undefined || (isManifest(prev) && prev.of === id) ? ids : [id];
    return remove.flatMap<[string, undefined]>(k => [[`save:${k}`, undefined], [`meta:${k}`, undefined]]);
  });
  for (const gen of retired) await cleanupChunks(id, gen);
}
