// Continue Game/ferien: runUntil i en Web Worker (ui/dayWorker.ts), når CM 01/02's ønskelister kører (cmShortlistOn – den originale database i
// ægte tilstand). Spillet sendes som en struktureret kopi med indeksernes rækkefølge og kommer tilbage, når kørslen stopper; hovedtråden tegner
// imens fremdriftsbjælken. Samme kode og samme tilstand som i hovedtråden – scripts/day-worker-check.ts viser, at en kopi før hver dag giver
// præcis samme spil (sha1 pr. dag). Uden Worker (Node/test), i fællesspil online og nyt spil-forløbet, eller hvis arbejderen fejler: i hovedtråden
// (spillet er urørt, til arbejderen er færdig – en fejl midt i kørslen starter forfra her).
import { runUntil, type DayResult } from '../game/sim';
import { gs, hasGame, inSetup, indexSnapshot, restoreIndexes, packCarry, previewInfo } from '../game/state';
import { serialRuns } from './serialRuns';
import { setWorkerMessageError } from './workerMessageError';
import { dropWorkerSave, offerWorkerSave } from '../game/workerSave';
import { canSaveLocal } from '../game/localSave';
import { lowMemMobile } from './dbSize';
import { serializeBytes, deserializeState, type GzBytes } from '../game/snapshot';
import { cmShortlistOn } from '../game/cmShortlistGame';
import { getLang } from '../i18n';
import { rng } from '../game/rng';
import type { DayIn, DayOut, RunOpts } from './dayWorker';
import type { GameState } from '../game/types';
import { DAY_PROGRESS, reportStep, type DayPhase } from '../game/dayProgress';
import { adoptDayGame, autosaveNow, flushAutosave, savingNow } from '../game/save';
import { releaseDayMem } from '../game/dayMem';
import { limitPagePool } from '../game/cmMem';
import { tabInactive } from '../game/tabLock';
import { reportError } from '../online/errors';
import { decideWorkerFallback, workerErrorWhere } from './workerFallback';
import { newBuildAvailable } from './versionCheck';
import { noteContinueStep } from '../online/continueTrace';
import { SLICE_STATS } from '../game/dayProgress';

/** (6/12, Continue-hæng: 'N days done … last progress at Ns (daily)') hænger ét trin i 60 s, meldes trinnets navn (kun en melding, intet afbrydes).
 *  Fremdrift = trinnet eller datoen skifter. Meldingen sendes, når det langsomme trin er slut (med trinnets samlede tid), ved kørslens slutning
 *  (`end`, trinnet ikke færdigt: '+') eller senest efter STALL_OPEN_MS. Højst én melding pr. Continue-kørsel (én stallWatch) og STALL_PAGE_MAX pr. side.
 *  `now` kan overstyres i tests. */
export const STALL_MS = 60000, STALL_OPEN_MS = 300000, STALL_PAGE_MAX = 3, STALL_GAP_MS = 30000;
const WORKER_QUIET_MS = 120_000;
let stallReports = 0;
/** kun til tests */
export const resetStallReports = (): void => { stallReports = 0; };
/** (9/12, "ContinueStalled: contracts 2001-08-04 581s+" – Android, arbejderen: 100 ms-tjekket kom først efter 581 s) en skjult/frossen fane
 *  (Android/Chrome fryser baggrundsfaner – timere og arbejderen står) er ikke et hæng i spillet: hvert skift i synlighed/livscyklus tæller
 *  `pageEpoch` op, og vagten starter forfra (det langsomme trin måles kun, mens siden er synlig og kører) */
let pageEpoch = 0;
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  for (const ev of ['visibilitychange', 'freeze', 'resume', 'pagehide', 'pageshow']) document.addEventListener(ev, () => { pageEpoch++; });
}
/** kun til tests: siden blev skjult/frosset */
export const notePageHidden = (): void => { pageEpoch++; };
const pageHidden = (): boolean => typeof document !== 'undefined' && document.visibilityState === 'hidden';
/** `maxGap`: kommer to tjek længere fra hinanden (timerne stod – fanen frosset), starter vagten forfra. Kun hvor tjekket kører uafhængigt af
 *  spillet (arbejderens 100 ms-tjek); i hovedtråden er et langt mellemrum selve hænget */
export function stallWatch(getStep: () => string, getDate: () => string, now: () => number = () => performance.now(), getBeat: () => number = () => 0, maxGap = Infinity) {
  let last = now(), key = '', step = '', date = '', stalled = false, sent = false, epoch = pageEpoch, prev = last;
  const send = (open: boolean) => {
    stalled = false;
    if (sent || stallReports >= STALL_PAGE_MAX) return;
    sent = true; stallReports++;
    reportError(new Error(`ContinueStalled: ${reportStep(step) || '?'} ${date} ${Math.round((now() - last) / 1000)}s${open ? '+' : ''}`));
  };
  const check = () => {
    const t = now(), gap = t - prev;
    prev = t;
    if (epoch !== pageEpoch || pageHidden() || gap > maxGap) { epoch = pageEpoch; last = t; stalled = false; return 0; }
    const k = `${getDate()}|${getStep()}|${getBeat()}`;
    if (k !== key) { if (stalled) send(false); key = k; step = getStep(); date = getDate(); last = t; return 0; }
    const quiet = t - last;
    if (!sent && quiet >= STALL_MS) stalled = true;
    if (stalled && quiet >= STALL_OPEN_MS) send(true);
    return quiet;
  };
  /** kørslen er slut: et trin, der stadig er langsomt, meldes med tiden indtil nu */
  const end = () => { check(); if (stalled) send(true); };
  return { check, end };
}

/** Spillets egen kode fejlede i arbejderen (ikke arbejderen selv): hovedtrådens spil er urørt – det samme spil ville fejle på samme måde i
 *  hovedtråden (20/11: ferien gik ned midt i en dag, og genkørslen i hovedtråden efterlod et halvt regnet spil), så kørslen stopper her */
export class GameRunError extends Error {
  readonly date: string;
  constructor(message: string, date: string) { super(message); this.name = 'GameRunError'; this.date = date; }
}

/** En bekræftet opdatering afbryder Continue, men er ikke en fejl i spillet. */
export class DayUpdateRequired extends Error {
  name = 'DayUpdateRequired';
}

/** Arbejderens script kunne ikke hentes/startes. */
class WorkerStartError extends Error {}

function classifyWorkerError(e: ErrorEvent): Error {
  const where = workerErrorWhere(e);
  if (e.message) {
    const err = new Error(`dayWorker: ${e.message}${where}`);
    const st = (e.error as Error | undefined)?.stack;
    if (st) err.stack = st;
    return err;
  }
  return new WorkerStartError(`dayWorker: script failed to load or start without a message${where}`);
}

/** Kun build.json afgør reservevejen. Et netværk, der forsvinder under opslag
 * eller læsning af svaret, må ikke holde hele Fortsæt-køen tilbage. */
async function workerBuildChanged(): Promise<boolean> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      newBuildAvailable(true, undefined, (input, init) => fetch(input, { ...init, signal: controller.signal })),
      new Promise<false>(resolve => { timer = setTimeout(() => { controller.abort(); resolve(false); }, 5000); }),
    ]);
  } catch { return false; }
  finally { clearTimeout(timer); }
}

type Opts = Parameters<typeof runUntil>[0] & {
  /** brøkdelen af dagen undervejs (0..1) – kun fra arbejderen */
  onFrac?: (date: string, frac: number, phase?: DayPhase, i?: number, n?: number) => void;
};

let worker: Worker | null = null;
/** Efter opstartssvigt: brug hovedtråden, eller afvent genindlæsning af en forældet fane. */
let fallback: 'main' | 'reload' | null = null;

/** (27/11) autogemmets bytes fra arbejderen pr. kørsel (game/workerSave.ts); null = arbejderen gemte ikke (afbrudt, fejl, lukket) */
let seq = 0;
const pendingSaves = new Map<number, (p: GzBytes | null) => void>();
const SAVE_STATS = { ms: 0, mb: 0 };
function onSaveMessage(e: MessageEvent<DayOut>) {
  const m = e.data;
  if (m.type !== 'save') return;
  const r = pendingSaves.get(m.seq);
  pendingSaves.delete(m.seq);
  if (m.error) console.warn('dayWorker: gem i arbejderen fejlede – hovedtråden gemmer selv', m.error);
  if (m.parts) { SAVE_STATS.ms = m.ms; SAVE_STATS.mb = m.parts.reduce((n, b) => n + b.byteLength, 0) / 1048576; }
  r?.(m.parts);
}
function retireWorker() {
  worker?.terminate(); worker = null;
  for (const r of pendingSaves.values()) r(null);
  pendingSaves.clear();
  dropWorkerSave();
}

// Efter 'done' kan arbejderen stadig være ved at pakke gemmet. Hvis den dør
// nu, skal hovedtråden selv gemme resultatet uden at regne dagen om.
function watchIdleWorker(w: Worker) {
  const failed = () => { if (worker === w && !w.onmessage) retireWorker(); };
  w.onerror = failed;
  setWorkerMessageError(w, failed);
}
/** skal arbejderen lave gemmets bytes efter kørslen? (autogem slået til, et lokalt spil, ikke en admin-preview – som saveGame; ikke på iOS/svage telefoner) */
function wantWorkerSave(): boolean {
  // iPhone/iPad og telefoner med lidt/ukendt hukommelse gemmer i hovedtråden som før (dbSize.ts lowMemMobile)
  if (lowMemMobile()) return false;
  const g = gs();
  const mode = g.options.autosaveMode ?? (g.options.autosave === false ? 'off' : 'changes');
  return mode !== 'off' && canSaveLocal(g) && !previewInfo();
}

/** kør i arbejderen? (kun ønskelisternes tunge dage; ikke fællesspil online, draft eller nyt spil-forløbet). Lokalt spil mod AI-managere
 *  (g.localMp – samme browser, Shell's Continue Game) kører også i arbejderen: hele runUntil med alle managerpladserne følger med i kopien
 *  (scripts/day-worker-check.ts BOTS=n CLONE=1: samme sha1 pr. dag) */
export function useDayWorker(): boolean {
  return dayWorkerWhy() === '';
}

/** (15/12, Android mem 8 "main thread … heap 1373 MB") hvorfor Continue kører i hovedtråden ('' = arbejderen) – med i ContinueInterrupted-meldingen */
export function dayWorkerWhy(): string {
  if (fallback) return fallback === 'reload' ? 'reload' : 'broken';
  if (typeof Worker === 'undefined') return 'noWorker';
  if (!hasGame() || inSetup()) return 'setup';
  // (5/12, telefon: "Continue loader et par dage og genindlæser") iPhone/svage telefoner kører i hovedtråden: med arbejderen ligger spillet to gange
  // i fanens hukommelse (hovedtråd + kopi, Normal ≈ 220 MB levende heap hver) og en tredje gang, når resultatet pakkes ud – browseren dræbte fanen.
  // Samme spil (scripts/day-worker-check.ts), kun fremdriften inden for dagen mangler
  if (lowMemMobile()) return 'lowMem';
  const g = gs();
  if (!cmShortlistOn(g)) return 'noSl';
  return g.humans?.length && !g.localMp ? 'humans' : '';
}

/** målinger (fejlsøgning i konsollen: window.__cmDayRun): sidste kørsels kopi frem/tilbage og tid */
const STATS = { sendMs: 0, recvMs: 0, runMs: 0, days: 0 };

/** kørsler efter hinanden: to samtidige (dobbeltklik på Continue, ugentlige dage + en fulgt dag) sendte to 'run' til samme arbejder – den anden
 *  satte spillet, og den første nulstillede det bagefter ('Intet spil indlæst' i arbejderen, fejl 29/11) */
const serial = serialRuns();
// Efter en fejl er det samme spilobjekt stadig aktivt. Et dobbeltklik i
// køen må ikke starte dagen igen, før spilleren har set fejlen.
let runEpoch = 0;
// (5/12) spillet er åbnet i en anden fane (game/tabLock.ts): Continue stopper efter den igangværende dag
export function runDays(opts: Opts): Promise<DayResult> {
  const stop = opts.shouldStop;
  const game = hasGame() ? gs() : null;
  // Gem som kopi kan skifte id på det samme objekt, mens dagen venter i
  // kø, beregnes i arbejderen eller pakkes ud. Det gamle svar tilhører ikke kopien.
  const id = game?.id;
  const changed = () => !game || !hasGame() || gs() !== game || game.id !== id;
  const epoch = runEpoch;
  return serial(async () => {
    if (epoch !== runEpoch || changed()) return { stop: 'gameChanged' };
    try { return await runDaysNow({ ...opts, shouldStop: () => tabInactive() || !!stop?.() }, changed); }
    catch (e) {
      if (hasGame() && gs() === game) runEpoch++;
      throw e;
    }
  });
}

/** (5/12, telefoner: "reloaded 12–35 s into Continue (main thread, 0 days done, saved none)") Continue i hovedtråden: dagen regnes i bidder på
 *  ~40 ms (sim.ts sliceDay – samme spil), så siden reagerer, og fremdriftsbjælken følger dagens faser som i arbejderen. På telefonerne gemmes
 *  der desuden efter hver færdig dag (højst hvert 4. sekund), så en genindlæsning eller en dræbt fane ikke taber dagene. */
export const MAIN_SLICE_MS = 40;
// Afbryd kun ventetiden. Gemmet kan stadig læse spillet i bidder, så der
// må hverken regnes videre eller startes en ny dag ved tidsudløb.
export class DaySavePending extends Error {
  name = 'DaySavePending';
}
async function waitForPhoneSave(game: GameState, save: () => Promise<void>): Promise<boolean> {
  const id = game.id;
  let timer: ReturnType<typeof setTimeout> | undefined;
  // Et normalt tomt køtjek skal ikke overskrive beregningens seneste trin.
  let waiting = false;
  const trace = setTimeout(() => { waiting = true; noteContinueStep('autosave'); }, 1000);
  try {
    const finished = await Promise.race([
      save().then(async () => {
        // Et nyt gem kan være begyndt under ventetiden. Start aldrig selv
        // et nyt forsøg her – heller ikke efter tidsudløb eller fuldt lager.
        for (let other = savingNow(game); other; other = savingNow(game)) await other;
        return true;
      }),
      new Promise<false>(resolve => { timer = setTimeout(() => resolve(false), STALL_MS); }),
    ]);
    if (!hasGame() || gs() !== game || game.id !== id || tabInactive()) return false;
    if (!finished) throw new DaySavePending();
    return true;
  } finally {
    clearTimeout(timer);
    clearTimeout(trace);
    if (waiting) noteContinueStep('day');
  }
}
async function runMain(opts: Opts): Promise<DayResult> {
  const game = gs();
  const low = lowMemMobile(), save = low && !inSetup() && wantPhoneSave();
  const beforeDay = low ? () => {
    const active = savingNow(game);
    if (active) return waitForPhoneSave(game, () => active);
  } : undefined;
  const active = beforeDay?.();
  if (active && !await active) return { stop: 'gameChanged' };
  if (save) {
    // På telefonen læser gemmet spillet i bidder mellem await. Afslut et
    // bestilt gem, før første dag ændrer det samme spilobjekt og dets dato.
    if (!await waitForPhoneSave(game, flushAutosave)) return { stop: 'gameChanged' };
  }
  const { onFrac, ...rest } = opts;
  let last = 0, lastPhase = '';
  const frac = (f: number, phase: DayPhase, i?: number, n?: number) => {
    const now = performance.now();
    // Som i dayWorker: behold sluttælleren før buddene i samme fase.
    const clubsDone = phase === 'transfers' && n && i === n;
    if (!clubsDone && phase === lastPhase && now - last < 100) return;
    last = now; lastPhase = phase;
    onFrac?.(gs().date, f, phase, i, n);
  };
  DAY_PROGRESS.cb = frac;
  DAY_PROGRESS.step = noteContinueStep;
  const wd = stallWatch(() => SLICE_STATS.phase, () => (hasGame() ? gs().date : ''), undefined, () => SLICE_STATS.beat); // (16/12) spillet kan være væk (menu/andet gem), mens vagten stadig tikker/afslutter: aldrig gs() her
  const wdTimer = setInterval(wd.check, 2000);
  // Som i nyt spil på iPhone: højst 8 MiB ubrugte 4 KiB-sider under
  // beregningen, ikke op til 94 MiB ved siden af kontrakt- og transferdata.
  const trim = low && !(globalThis as { __noDayMem?: boolean }).__noDayMem;
  const restorePool = trim ? limitPagePool(2048) : undefined;
  let saved = performance.now(), changed = false, released = '';
  const afterDay = low ? async () => {
    if (trim) { releaseDayMem(game); released = game.date; }
    if (!save || performance.now() - saved < 4000) return;
    SLICE_STATS.phase = 'autosave';
    changed = !await waitForPhoneSave(game, autosaveNow);
    saved = performance.now();
  } : undefined;
  try {
    const result = await runUntil({ ...rest, shouldStop: () => changed || !!rest.shouldStop?.(), sliceMs: MAIN_SLICE_MS, beforeDay, afterDay });
    // Vigtig post og fulgte kampdage kan afslutte runUntil før afterDay.
    // Slip kun en færdig dags data i samme spil, aldrig midt i en kamp.
    if (trim && !changed && hasGame() && gs() === game && game.dayDone && !game.pendingFixture && released !== game.date) {
      releaseDayMem(game);
    }
    return changed ? { stop: 'gameChanged' } : result;
  } finally { restorePool?.(); clearInterval(wdTimer); wd.end(); DAY_PROGRESS.cb = undefined; DAY_PROGRESS.step = undefined; }
}
function wantPhoneSave(): boolean {
  const g = gs();
  const mode = g.options.autosaveMode ?? (g.options.autosave === false ? 'off' : 'changes');
  return mode !== 'off' && canSaveLocal(g) && !previewInfo();
}

async function runDaysNow(opts: Opts, changed: () => boolean): Promise<DayResult> {
  if (fallback === 'reload') throw new DayUpdateRequired();
  if (!useDayWorker()) { dropWorkerSave(); return runMain(opts); }
  try {
    return await inWorker(opts, changed);
  } catch (e) {
    if (!(e instanceof GameRunError)) {
      // Også ved spilskift: næste kørsel må ikke genbruge en død arbejder.
      retireWorker();
    }
    if (e instanceof GameRunError) throw e;
    if (changed()) return { stop: 'gameChanged' };
    if (e instanceof WorkerStartError) {
      // (9/12) arbejderen kunne ikke hentes/startet: viser /build.json en ny version, er fanen åben hen over en udgivelse → gem (spillet i
      // hovedtråden er urørt, ingen halv dag), vis "ny version – genindlæs" og kør ikke videre i hovedtråden. Ellers fallback som før.
      const newer = await workerBuildChanged();
      if (changed()) return { stop: 'gameChanged' };
      fallback = decideWorkerFallback(newer);
      if (fallback === 'reload') {
        try { await import('../game/save').then((m) => m.flushAutosave()); } catch { /* intet spil/ingen lagring */ }
        throw new DayUpdateRequired();
      }
      return runMain(opts);
    }
    reportError(e, '\n--- dayWorker (infrastruktur) – kører i hovedtråden ---');
    console.warn('Continue Game i en Worker fejlede – kører i hovedtråden', e);
    fallback = 'main';
    return runMain(opts);
  }
}

/** (30/11, "DataCloneError … out of memory" – Edge/Windows, Continue Game 2001) spillet (Maximum ≈ 60 MB JSON, millioner af små objekter) som
 *  struktureret kopi kan løbe tør for hukommelse. Bytes-tilstand: spillet sendes begge veje som gemt-spil-bytes (gzip-JSON, samme som et gem;
 *  ingen kopi af objekttræet). Tændes af navigator.deviceMemory ≤ 4 og, fra første DataCloneError (begge retninger), resten af sessionen. */
let bytesMode = ((): boolean => {
  const dm = typeof navigator !== 'undefined' ? (navigator as { deviceMemory?: number }).deviceMemory : undefined;
  return dm !== undefined && dm <= 4;
})();
const isCloneError = (e: unknown) => e instanceof Error && e.name === 'DataCloneError';

function inWorker(opts: Opts, changed: () => boolean): Promise<DayResult> {
  if (!worker) {
    worker = new Worker(new URL('./dayWorker.ts', import.meta.url), { type: 'module' });
    worker.addEventListener('message', onSaveMessage);
  }
  const w = worker;
  const mySeq = ++seq;
  const save = wantWorkerSave();
  const bytes = save ? new Promise<GzBytes | null>((r) => { pendingSaves.set(mySeq, r); }) : null;
  const { onProgress, shouldStop, onFrac, ...rest } = opts;
  let engine: string | null = null;
  try { engine = localStorage.getItem('cm0102.engine'); } catch { engine = null; }
  const t0 = performance.now();
  const start = gs().date;
  return new Promise<DayResult>((resolve, reject) => {
    let stopSent = false, sent = false, finished = false;
    let wStep = '', wDate = start, wBeat = 0;
    const wd = stallWatch(() => wStep, () => wDate, undefined, () => wBeat, STALL_GAP_MS);
    // Kun synlig tid uden svar efter afsendelse. Spillet på hovedtråden er
    // stadig helt: stop her i stedet for at gentage en muligvis fastlåst dag.
    const poll = setInterval(() => {
      if (changed()) { close(); retireWorker(); discard(); return; }
      if (!sent) return;
      const quiet = wd.check();
      if (quiet >= WORKER_QUIET_MS) {
        close();
        retireWorker();
        reject(new GameRunError(`dayWorker: no progress for ${Math.round(quiet / 1000)} s (${wStep || 'start'})`, wDate));
        return;
      }
      if (!stopSent && shouldStop?.()) { stopSent = true; w.postMessage({ type: 'stop' } satisfies DayIn); }
    }, 100);
    const close = () => {
      finished = true;
      clearInterval(poll);
      w.onmessage = w.onerror = w.onmessageerror = null;
    };
    const done = () => { close(); wd.end(); watchIdleWorker(w); };
    const discard = () => {
      pendingSaves.get(mySeq)?.(null); pendingSaves.delete(mySeq);
      resolve({ stop: 'gameChanged' });
    };
    w.onmessage = (e: MessageEvent<DayOut>) => {
      if (finished) return;
      const m = e.data;
      if (m.type === 'save') return;
      if (m.type === 'progress') {
        if (changed()) return;
        wDate = m.date; wBeat++;
        if (m.step) { wStep = m.step; noteContinueStep(m.step); return; }
        // Tælleren flytter bjælken uden at overskrive det mere præcise trin.
        const counting = m.n && (m.phase === 'contracts' || (m.phase === 'transfers' && wStep === 'sl.clubs'));
        if (m.phase && !counting) wStep = m.phase;
        if (m.frac >= 1) onProgress?.(m.date);
        else onFrac?.(m.date, m.frac, m.phase, m.i, m.n);
        return;
      }
      done();
      if (changed()) { discard(); return; }
      if (m.type === 'error') {
        pendingSaves.get(mySeq)?.(null); pendingSaves.delete(mySeq);
        const err = new GameRunError(m.message.split('\n')[0], m.date ?? start);
        err.stack = m.message;
        reject(err);
        return;
      }
      void (async () => {
        const t1 = performance.now();
        let g: GameState;
        if (m.gz) noteContinueStep('handoff.unpack');
        try { g = m.gz ? await deserializeState(new Blob(m.gz)) : m.game!; }
        catch (e) { pendingSaves.get(mySeq)?.(null); pendingSaves.delete(mySeq); reject(e); return; }
        if (changed()) { discard(); return; }
        if (m.gz) bytesMode = true;
        else if (m.game) noteContinueStep('handoff.received');
        adoptDayGame(g);
        restoreIndexes(m.idx);
        // Først nu har hovedtråden hele dagen. Kun gemmets egen kvittering må ændre saved.
        noteContinueStep('handoff.adopted');
        if (bytes) offerWorkerSave(gs(), bytes);
        STATS.recvMs = Math.round(performance.now() - t1);
        STATS.runMs = Math.round(performance.now() - t0);
        STATS.days = Math.max(0, Math.round((Date.parse(gs().date) - Date.parse(start)) / 86400000));
        (globalThis as { __cmDayRun?: typeof STATS & { save?: typeof SAVE_STATS } }).__cmDayRun = { ...STATS, save: SAVE_STATS };
        resolve(m.result);
      })().catch(e => {
        // done() har stoppet vagten. Overtagelsen kan allerede have skiftet
        // spilobjekt, så afvis kørslen uden at regne dagen om i hovedtråden.
        retireWorker();
        const err = new GameRunError(`dayWorker handoff: ${e instanceof Error ? e.message : String(e)}`, wDate);
        if (e instanceof Error && e.stack) err.stack = e.stack;
        reject(err);
      });
    };
    // spillet kom ikke frem i arbejderen (messageerror) – hovedtrådens spil er urørt; kør forfra dér
    setWorkerMessageError(w, () => { done(); pendingSaves.get(mySeq)?.(null); pendingSaves.delete(mySeq); bytesMode = true; reject(new Error('dayWorker messageerror')); });
    w.onerror = (e) => { done(); reject(classifyWorkerError(e)); };
    const t1 = performance.now();
    void (async () => {
      // tilfældighedernes tilstand med (hovedtrådens notify gør det samme)
      try {
        gs().rng = rng.state;
        const base = { type: 'run', seq: mySeq, save, idx: indexSnapshot(), opts: rest as RunOpts, env: { engine, lang: getLang() }, bytes: bytesMode } as const;
        if (!bytesMode) {
          // modulernes tilstand (carry.ts) med – arbejderen fortsætter præcis som hovedtråden (og sender sin tilbage)
          packCarry(gs());
          try { w.postMessage({ ...base, game: gs() } satisfies DayIn); }
          catch (e) { if (!isCloneError(e)) throw e; bytesMode = true; } finally { delete gs().cmCarry; }
        }
        if (bytesMode) {
          const gz = await serializeBytes(gs(), true);
          if (finished) return;
          if (changed()) { done(); discard(); return; }
          w.postMessage({ ...base, bytes: true, gz } satisfies DayIn, [...new Set(gz.map((b) => b.buffer))]);
        }
        sent = true;
        wd.check();
        STATS.sendMs = Math.round(performance.now() - t1);
      } catch (e) {
        if (finished) return;
        done(); pendingSaves.get(mySeq)?.(null); pendingSaves.delete(mySeq); reject(e);
      }
    })();
  });
}
