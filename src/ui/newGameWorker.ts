// Nyt spil i en Web Worker: createGame (med originalens forkørsel, økonomi, bestyrelse, forhold …) tager op til ~20 s med den originale
// database og fik ellers Chrome til at melde "Siden svarer ikke". Arbejderen sender status undervejs og til sidst hele GameState
// (samme form som et gemt spil – Start.tsx lægger den ind med setGame).
// Samme arbejder konverterer gamle gemte spil (game/cmConvert.ts): en frisk spilstart med samme database/klub/frø, og så konverteringen.
// (Hukommelse, iPhone 21/11) Med `src` henter og parser arbejderen selv databasen (worldFetch.ts) – hovedtråden holder den aldrig hele og
// kopierer den ikke over. `{ type: 'load' }` indlæser den og svarer med listerne til startforløbet (slimWorld); databasen bliver i arbejderen
// til det ene spil, den bygger bagefter (hvert spil bygges i sin egen arbejder, som før – ingen modultilstand fra et tidligere spil).
import { createGame, createGameBase, createGamePhase, setNewGameProgress, type NewGameCtx, type NewGameOptions, type NewGamePhase, type WorldData } from '../game/newgame';
import { gs, packCarry, setGame } from '../game/state';
import { rng } from '../game/rng';
import { releasePagePool, setPagePoolMax } from '../game/cmMem';
import { beatSent, setBeat } from '../game/beat';
import { receiveHandoff, serveHandoff } from './handoff';
import { slResumeTransfer } from '../game/cmShortlistGame';
import { convertOriginal, restartInOriginal, type ConvertReport } from '../game/cmConvert';
import type { CMWorld } from '../game/data/cm0102';
import type { GameState } from '../game/types';
import type { CustomDb } from '../game/dbEdit';
import { deserializeState, gzConcat, serializeNewGame } from '../game/snapshot';
import { saveMetaOf, type SaveMeta } from '../game/save';
import { writeSave } from '../game/saveStore';
import { applyCommunityEdits, onFetchProgress, fetchModernWorld, fetchOriginalWorld, fetchSlimWorld, slimWorld, type CommunityEdit, type OriginalVersion } from './worldFetch';

/** Hvor arbejderen selv henter databasen: den originale (udgaven) eller den moderne, evt. en egen database (editoren) ovenpå, og fællesskabets rettelser */
export interface WorldSrc { base: 'original' | 'modern'; ver: OriginalVersion; custom?: CustomDb; edits: CommunityEdit[] | null; /** originalens databasestørrelse (ui/dbSize.ts) */ size?: 'normal' | 'maximum' }

export type NewGameMsg = { type: 'progress'; step: string; frac: number; detail?: string } | { type: 'done'; game: unknown; report?: ConvertReport }
  /** (hukommelse, iPhone 23/11) det færdige spil som det gemte spils gzip-bytes (Transferable) – og det første gem, hvis arbejderen selv skrev det */
  | { type: 'done'; gz: ArrayBuffer; saved: SaveMeta | null } | { type: 'error'; message: string }
  | { type: 'slim'; slim: WorldData } | { type: 'handed' } | { type: 'trace'; s: string }
  /** (27/11) spillet er modtaget fra forrige trins arbejder – først nu afslutter hovedtråden afsenderen (ui/handoff.ts) */
  | { type: 'received' }
  /** (27/11) hjerteslag fra en lang løkke (src/game/beat.ts) – hovedtrådens vagt (startGame.ts SilenceGuard) ved, at arbejderen lever */
  | { type: 'beat' };
export type NewGameJob = { world?: WorldData; src?: WorldSrc; opts: NewGameOptions; convert?: { kind: 'convert' | 'restart'; old: GameState; picked?: boolean };
  /** (hukommelse, iPhone 22/11) kun disse trin af spilstarten ('base' = createGameBase, så createGamePhase); `from` modtager spillet fra forrige
   *  trins arbejder, `to` sender det videre til næste (uden om hovedtråden) – uden `to` svarer arbejderen med 'done' som før */
  phases?: ('base' | NewGamePhase)[]; from?: MessagePort; to?: MessagePort;
  /** (hukommelse, iOS) pause i arbejderen, før spillet tages fra `from` (forrige arbejders heap frigives imens) – arbejderens egen timer, ikke hovedtrådens */
  gapMs?: number;
  /** (hukommelse, iOS – startGame.ts senderMayClose) hovedtråden afslutter afsenderen straks efter 'handed': tabellerne flyttes (Transferable) */
  closeEarly?: boolean;
  /** (hukommelse, iPhone 23/11) arbejderen skriver selv nyt spils første gem i IndexedDB (kun et lokalt spil – ikke fællesspil eller den midlertidige verden) */
  save?: boolean;
  /** (hukommelse, iOS 26/11) sidepuljens loft (cmMem.ts setPagePoolMax) – kun genbrug, samme spil */
  poolMax?: number;
  /** (30/11, NewGameWorkerFailed "3/15 [plan] after 121 s" på 4 GB) overdragelsen mellem trinene som gemt-spil-bytes (gzip) i stedet for struktureret kopi af hele spillet */
  bytes?: boolean };
/** `rng` = talrækkens tilstand (g.rng røres ikke – som i ét forløb, hvor g.rng ikke opdateres undervejs) */
export type PhaseHandoff = { game: GameState; ctx: NewGameCtx; rng: number } | { gz: ArrayBuffer; ctx: NewGameCtx; rng: number };
/** `slimOnly`: kun listerne – arbejderen lukkes bagefter (startGame.ts openStartWorld), så databasen tolkes ikke hel (worldFetch.ts fetchSlimWorld) */
export type LoadJob = { type: 'load'; src: WorldSrc; slimOnly?: boolean };

export async function loadSrc(src: WorldSrc): Promise<WorldData> {
  let w = src.base === 'original' ? await fetchOriginalWorld(src.ver, src.size, true) : await fetchModernWorld();
  if (src.custom) { const { applyDb } = await import('../game/dbEdit'); w = applyDb(w, src.custom); }
  return applyCommunityEdits(w, src.edits);
}

let held: { src: WorldSrc; world: Promise<WorldData> } | null = null;
// databasen gives videre uden at blive liggende i en lokal variabel (den slippes, så snart spillet er bygget)
const take = (): WorldData | undefined => { const w = heldWorld; heldWorld = undefined; held = null; return w; };
let heldWorld: WorldData | undefined;

self.onmessage = async (e: MessageEvent<NewGameJob | LoadJob>) => {
  const post = (m: NewGameMsg, tf?: Transferable[]) => { (self as unknown as Worker).postMessage(m, tf ?? []); beatSent(); };
  const data = e.data;
  // (27/11) hjerteslag fra de lange løkker (forkørslen, kampene, pakningen …) – kun fra arbejde, der skrider frem: en arbejder, der venter på en
  // tabt kanalbesked (Firefox), slår ikke, så vagten fanger den stadig
  setBeat(() => post({ type: 'beat' }));
  // (målinger: webkit-newgame.mjs TIMELINE) trinenes tidspunkter i arbejderen – hovedtråden skriver dem i konsollen med localStorage cm0102.ngTrace
  const tr = (s: string) => post({ type: 'trace', s });
  // (10/12) første besked med det samme (hovedtrådens vagt mod en arbejder, der aldrig svarer) og databasens hentning som fremgang (0–2 %, 'download')
  tr('start');
  let lastDl = -1;
  onFetchProgress((got, total) => {
    if (!total) return;
    const f = Math.min(got / total, 1);
    if (f - lastDl >= 0.02 || (f === 1 && lastDl < 1)) { lastDl = f; post({ type: 'progress', step: 'download', frac: f * 0.02 }); }
  });
  try {
    if ('type' in data && data.type === 'load') {
      const slim = data.slimOnly ? await fetchSlimWorld(data.src) : null;
      if (slim) { tr('load: lister'); post({ type: 'slim', slim }); return; }
      held = { src: data.src, world: loadSrc(data.src) };
      heldWorld = await held.world;
      tr('load: parset');
      post({ type: 'slim', slim: slimWorld(heldWorld) });
      return;
    }
    const job = data as NewGameJob;
    if (job.from) tr('job modtaget');
    if (job.poolMax !== undefined) setPagePoolMax(job.poolMax);
    const cv = job.convert;
    // konverteringen: spilstarten er de første 90 %
    setNewGameProgress((step, frac, detail) => post({ type: 'progress', step, detail, frac: cv ? frac * 0.9 : frac }));
    let ctx: NewGameCtx | null = null;
    if (job.from) {
      if (job.gapMs) await new Promise((r) => setTimeout(r, job.gapMs));
      tr('pause færdig');
      // forrige trins spil (med modulernes tilstand og talrækken) – setGame lægger carry.ts' tilstand tilbage
      // (24/11) kan spillet ikke pakkes ud i denne arbejder (messageerror – fx for lidt hukommelse til kopien), meldes fejlen; før ventede
      // arbejderen for evigt ("step fitness 17 %" i 150 s, så "NewGameWorkerFailed: worker")
      // (27/11) alle browsere: afsenderen lever med åben port, til spillet er her; ledig for længe uden spillet → gensendelse (ui/handoff.ts)
      const h = await receiveHandoff<PhaseHandoff>(job.from, `before ${(job.phases ?? []).join(' ')}`, { onResend: (n) => tr(`beder om gensendelse ${n}`) });
      tr('modtaget');
      post({ type: 'received' });
      // (25/11) nødvej (se afsenderen): spillet som gzip-bytes, når den strukturerede kopi løb tør for hukommelse
      setGame('game' in h ? h.game : await deserializeState(new Blob([h.gz])));
      rng.state = h.rng;
      ctx = h.ctx;
      tr('udpakket');
    } else if (!job.world) {
      if (held) heldWorld = await held.world;
      else if (job.src) heldWorld = await loadSrc(job.src);
      job.world = take();
      tr('database parset');
      // (6/12, iPhone: nyt spils forhåndsvisning) en kort pause efter tolkningen: Safaris GC (timerstyret – kører kun, når arbejderen er ledig) rydder
      // tolkningens affald, før spillet bygges oven i det. WebKit (iPhone-UA, Normal, produktionsbygning): forhåndsvisningens top 1038–1092 →
      // 772–784 MB sammen med tolkningen element for element (worldFetch.ts jsonTopKeys deep). Rører ikke spillet.
      await new Promise((r) => setTimeout(r, 300));
      tr('pause efter tolkning');
    }
    if (job.phases) {
      for (const ph of job.phases) {
        if (ph === 'base') { if (!job.world) throw new Error('no world'); ctx = createGameBase(job.world, job.opts); job.world = undefined; }
        else { if (!ctx) throw new Error('no ctx'); createGamePhase(ph, ctx); }
        tr(`trin ${ph} færdigt`);
      }
      if (job.to) {
        const g = gs();
        packCarry(g);
        releasePagePool();
        tr('overdrager');
        // (27/11) beskeden kopieres (ingen Transferable): afsenderen beholder alt til en gensendelse (ui/handoff.ts) og afsluttes først, når
        // modtageren har spillet ('received' til hovedtråden) – i alle browsere
        // (iOS, `closeEarly`) afsenderen afsluttes straks efter 'handed' – ønskelisternes tabeller (~50 MB pr. portion) flyttes da som før
        const rs = rng.state, resent = (n: number) => tr(`gensender ${n}`), sl = job.closeEarly ? slResumeTransfer(ctx!.sl ?? null) : undefined;
        try { if (job.bytes) throw new Error('bytes'); serveHandoff(job.to, { game: g, ctx: ctx!, rng: rs } satisfies PhaseHandoff, resent, sl); }
        catch (err) {
          // (25/11, "Data cannot be cloned, out of memory" på en 32-bit browser) den strukturerede kopi af hele spillet kan løbe tør for hukommelse:
          // spillet sendes i stedet som gemt-spil-bytes (gzip-JSON i bidder; g.rng røres ikke, talrækken følger med for sig). Modtageren pakker
          // det ud som et gemt spil (setGame lægger modulernes tilstand tilbage).
          tr(job.bytes ? 'overdrager som bytes' : `overdragelse fejlede (${String((err as Error)?.message ?? err).slice(0, 80)}) – sender bytes`);
          const gz = gzConcat(await serializeNewGame(g));
          serveHandoff(job.to, { gz, ctx: ctx!, rng: rs } satisfies PhaseHandoff, resent, sl && [gz, ...sl]);
        }
        tr('overdraget');
        post({ type: 'handed' });
        return;
      }
    } else {
      if (!job.world) throw new Error('no world');
      createGame(job.world, job.opts);
    }
    let report: ConvertReport | undefined;
    if (cv) {
      post({ type: 'progress', step: 'convert', frac: 0.92 });
      const fresh = gs();
      report = cv.kind === 'convert' ? convertOriginal(cv.old, fresh, job.world as CMWorld) : restartInOriginal(cv.old, fresh, job.world as CMWorld, !!cv.picked);
    }
    // (hukommelse, 21/11) arbejderens kopi af databasen slippes, før spillet kopieres tilbage – ellers lever begge under kopieringen
    job.world = undefined;
    releasePagePool();
    // (2/12) uden konvertering: bjælken står på 97 % under pakningen/gemmet/udpakningen (hovedtråden sætter 100 %, når spillet er lagt ind – startGame.ts)
    post({ type: 'progress', step: 'done', frac: cv ? 1 : 0.97 });
    const g = gs();
    if (!cv) {
      // (hukommelse, iPhone/Android 23/11) Spillet sendes som det gemte spils bytes (gzip-JSON, som et gem: serializeState med modulernes tilstand og
      // talrækken), ikke som struktureret kopi af hele objektgrafen: kopien af ~50 MB JSON-data (kopibufferen + spillet i begge tråde) fejlede på
      // telefonerne lige efter 'done', og hovedtråden byggede så hele spillet igen selv (createGameAsync's nødløsning) og blev lukket af browseren.
      // Hovedtråden pakker bytes ud som ved indlæsning af et gemt spil (loadGame) – spillet fortsætter præcis som her (snapshot.ts). Arbejderen skriver
      // også selv det første gem, så hovedtråden ikke serialiserer hele spillet lige efter starten (Shell.tsx' gem 300 ms efter start).
      tr('pakker spillet');
      const gzParts = await serializeNewGame(g);
      let saved: SaveMeta | null = null;
      if (job.save) {
        const meta = saveMetaOf(g);
        try { await writeSave(meta.id, gzParts, meta); saved = meta; tr('gemt'); } catch (e) { tr(`gem fejlede: ${String((e as Error)?.message ?? e).slice(0, 120)}`); }
      }
      setGame(null);
      const gz = gzConcat(gzParts);
      gzParts.length = 0;
      tr(`sender spillet ${(gz.byteLength / 1048576).toFixed(1)} MB`);
      post({ type: 'done', gz, saved }, [gz]);
      return;
    }
    tr('sender spillet');
    // modulernes tilstand (carry.ts) og indeksernes rækkefølge med – hovedtråden fortsætter præcis som spillet bygget her
    packCarry(g);
    post({ type: 'done', game: g, report });
    setGame(null);
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err) });
  }
};
