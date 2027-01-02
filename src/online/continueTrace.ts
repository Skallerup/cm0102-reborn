// (5/12, telefon: "Continue loader et par dage og går så ned/genindlæser") Markøren for "Continue Game kører" (localStorage) – som nyt spil-markøren
// (newGameTrace.ts): bliver siden dræbt/genindlæst midt i en kørsel (typisk browseren uden hukommelse – der kommer ingen JS-fejl), meldes
// ContinueInterrupted (eller ContinueAbandoned, når pagehide nåede at køre) ved næste start: startdato, dage kørt, worker/hovedtråd, hukommelse,
// sidste gemte dato. Ingen motor-imports (errors.ts og forsiden bruger modulet).
import { DAY_AT } from '../game/dayProgress';
import { holdTrace, RUNNING as KEY } from './traceOwner';

export interface ContinueTrace extends VisibilityTrace {
  /** spildatoen ved start og den seneste færdige dag */
  from: string;
  at: string;
  days: number;
  worker: boolean;
  /** (15/12) hvorfor hovedtråden (ui/dayRunner.ts dayWorkerWhy) */
  why?: string;
  /** brøkdel af den igangværende dag (kun arbejderen) */
  frac: number;
  /** spildatoen for det seneste vellykkede gem i denne kørsel ('' = intet) */
  saved: string;
  /** JS-heap i MB (Chrome performance.memory) ved start og største set */
  heap0: number | null;
  heapMax: number | null;
  hidden: number;
  leave: number;
  /** (5/12, "reloaded 482 s … +91 %, hidden 1x, pagehide no": regnede den, eller stod fanen frosset/kasseret?) tidspunktet (ms) for seneste
   *  fremdrift og dens fase (kampe i/n), og hvornår fanen første gang blev skjult – sekunderne i meldingen er vægtid fra start, ikke regnetid */
  ph?: string;
  th?: number;
  mem: number | null;
  ua: string;
}

/** Kun sammenhængende synlig stilstand efter sidste fremdrift tæller. Arbejderen kan fortsætte efter et appskift.
 *  Bevar længste færdige stræk uden at gemme en liste over alle synlighedsskift. */
export const STALL_MS = 20_000;
export interface VisibilityTrace {
  t0: number;
  /** Udgaven, der regnede. Ved næste start kan spillet være opdateret. */
  version?: string;
  tp?: number;
  visibility?: { since: number; hidden: boolean; progress: number; longest: number };
}
export function visibleStallMs(tr: VisibilityTrace, end: number, firstHidden = 0): number {
  const progress = tr.tp ?? tr.t0;
  const v = tr.visibility;
  if (!v) return Math.max(0, (firstHidden && firstHidden >= progress ? Math.min(firstHidden, end) : end) - progress);
  return Math.max(v.progress === progress ? v.longest : 0, v.hidden ? 0 : end - Math.max(progress, v.since));
}
export function noteVisibility(tr: VisibilityTrace, hidden: boolean, now: number) {
  tr.visibility = { since: now, hidden, progress: tr.tp ?? tr.t0, longest: visibleStallMs(tr, now) };
}

/** Ved tilbagevenden fra browserens sidecache fortsætter samme beregning.
 * Bevar synlig ventetid før pagehide, men regn ikke tiden i cachen med. */
export function resumeTrace(tr: VisibilityTrace & { leave: number }, event: PageTransitionEvent) {
  if (!event.persisted || !tr.leave) return false;
  noteVisibility(tr, true, tr.leave);
  tr.leave = 0;
  return true;
}

/** Chrome kan oplyse, om fanen blev kasseret, før den blev åbnet igen. Manglende browserstøtte er ikke et nej. */
export function discardedTab(): boolean {
  return typeof document !== 'undefined' && (document as Document & { wasDiscarded?: boolean }).wasDiscarded === true;
}

const get = () => { try { return localStorage.getItem(KEY); } catch { return undefined; } };
const clear = () => { try { localStorage.removeItem(KEY); } catch { /* ingen lagring */ } };

let cur: ContinueTrace | null = null;
let lastWrite = 0;
let off: (() => void) | null = null;
let release: (() => void) | undefined;
let written: string | null = null;
const storeTrace = (initial = false) => {
  if (!cur) return;
  if (!initial) {
    const stored = get();
    if (stored !== null && stored !== written) return;
  }
  // Kun en vellykket skrivning skifter vores mærke. Ellers ligner det
  // forrige mærke en anden fanes, og selv endContinue efterlader det.
  const next = JSON.stringify(cur);
  try { localStorage.setItem(KEY, next); written = next; } catch { /* behold sidste bekræftede mærke */ }
};
const write = (initial = false) => { lastWrite = Date.now(); storeTrace(initial); };

function heapMB(): number | null {
  try {
    const m = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
    return m ? Math.round(m.usedJSHeapSize / 1048576) : null;
  } catch { return null; }
}

// Et helt Fortsæt eller Nyt spil kan nå at afslutte, mens en automatisk
// opdatering venter. Det tidligere gem dækker så ikke længere spillet.
let activity = 0;
export const gameActivity = () => activity;
export function noteGameStart(): void { activity++; }

/** en Continue-kørsel begynder (date = spildatoen) */
export function markContinue(date: string, worker: boolean, why = '', version?: string): void {
  noteGameStart();
  off?.(); off = null;
  release?.(); release = holdTrace(KEY);
  written = null;
  const n = (typeof navigator === 'undefined' ? {} : navigator) as { deviceMemory?: number; userAgent?: string };
  const h = heapMB();
  cur = { t0: Date.now(), version, from: date, at: date, days: 0, worker, ...(why ? { why } : {}), frac: 0, saved: '', heap0: h, heapMax: h, hidden: 0, leave: 0, mem: n.deviceMemory ?? null, ua: /iPhone|iPad|iPod/.test(n.userAgent ?? '') ? 'ios' : /Android/.test(n.userAgent ?? '') ? 'android' : /CrOS/.test(n.userAgent ?? '') ? 'chromeos' : 'other' };
  write(true);
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const vis = () => {
    if (!cur || cur.leave) return;
    const hidden = document.visibilityState === 'hidden', now = Date.now();
    noteVisibility(cur, hidden, now);
    if (hidden) { cur.hidden++; cur.th = cur.th || now; }
    write();
  };
  if (document.visibilityState === 'hidden') vis();
  const leave = () => { if (cur) { cur.leave = cur.leave || Date.now(); write(); } };
  const show = (event: PageTransitionEvent) => { if (cur && resumeTrace(cur, event)) vis(); };
  document.addEventListener('visibilitychange', vis);
  window.addEventListener('pagehide', leave);
  window.addEventListener('pageshow', show);
  window.addEventListener('beforeunload', leave);
  off = () => {
    document.removeEventListener('visibilitychange', vis);
    window.removeEventListener('pagehide', leave);
    window.removeEventListener('pageshow', show);
    window.removeEventListener('beforeunload', leave);
  };
}

/** kører Continue Game lige nu i denne side? */
export function continueRunning(): boolean { return !!cur; }

/** kørslen er slut (færdig, stoppet eller fejlet – fejl meldes af kalderen) */
export function endContinue(): void {
  off?.(); off = null; cur = null;
  // Ét afslag ved afslutning kan ellers efterlade en falsk afbrydelse.
  // Kontrollér ejerskabet igen før et eventuelt nyt forsøg.
  for (let attempt = 0; written && attempt < 2; attempt++) {
    try {
      if (localStorage.getItem(KEY) === written) localStorage.removeItem(KEY);
      break;
    } catch { /* lageret kan være midlertidigt utilgængeligt */ }
  }
  written = null;
  release?.(); release = undefined;
}

// Første svar og faste milepæle skrives også mellem to stikprøver.
// De ekstra skrivninger må ikke forsinke næste ordinære stikprøve.
function progress(immediate: boolean, checkpoint = false): void {
  if (!cur) return;
  const first = cur.tp === undefined;
  cur.tp = Date.now();
  if (immediate || cur.tp - lastWrite > 2000) write();
  else if (first || checkpoint) storeTrace();
}

/** Dagsskift, sidste klub og afsluttet budbehandling skrives straks, øvrige brøkdele efter den første højst hvert 2. sekund. */
export function noteContinueDay(date: string, frac = 1, phase?: string, i?: number, n?: number): void {
  if (!cur) return;
  // Ellers kan en brat afbrydelse efter buddene stadig pege på sl.due.
  const bidsDone = phase === 'daily' && (cur.ph === 'sl.due' || cur.ph?.startsWith('sl.due '));
  cur.ph = frac >= 1 ? 'day' : phase ? `${phase}${i !== undefined && n ? ` ${i}/${n}` : ''}` : undefined;
  const h = heapMB();
  if (h !== null) cur.heapMax = Math.max(cur.heapMax ?? 0, h);
  if (frac >= 1) { if (date !== cur.at) cur.days++; cur.at = date; cur.frac = 0; }
  else cur.frac = frac;
  progress(frac >= 1, bidsDone || (phase === 'transfers' && !!n && i === n));
}

// Undertrin kan være indlejrede. Bevar kun den sidst meldte spillerposition
// inden for kontraktløkken: tilbud senere på dagen hedder også 'contracts'.
const contractStep = /^contracts(?:\.(?:mediaMem|slWantMem|slMem))?$/;
function contractCount(tr: ContinueTrace, step: string): string {
  if (tr.frac < DAY_AT.contracts || tr.frac > DAY_AT.staff || !contractStep.test(step)) return '';
  const prev = tr.ph?.match(/^(\S+)( \d+\/\d+)$/);
  return prev && contractStep.test(prev[1]) ? prev[2] : '';
}

/** (6/12) dagens finere trin (game/dayProgress.ts dayStep): navnet står i markøren som 'ph' – ved et hæng ses det sidste trin */
export function noteContinueStep(step: string): void {
  if (!cur) return;
  const saving = step === 'autosave' || cur.ph === 'autosave';
  // Buddene følger lige efter den sidste klub. Bevar tælleren i sporet indtil næste fase.
  const clubs = step.startsWith('sl.') && cur.ph?.match(/^(?:transfers|sl\.\w+)( \d+\/\d+)$/);
  const next = step + (clubs ? clubs[1] : contractCount(cur, step));
  // Uden pagehide kan en gammel klub ellers stå tilbage under buddene.
  // Skriv kun ved trinskift, ikke ved hvert levetegn fra sl.due.
  const bidStep = !!clubs && next !== cur.ph;
  cur.ph = next;
  // Overdragelse og ventetid på lager kan komme lige efter dagsskiftet.
  progress(saving || step.startsWith('handoff.'), bidStep);
}

/** et gem lykkedes undervejs (game/save.ts) */
export function noteContinueSaved(date: string): void { if (cur) { cur.saved = date; write(); } }

/** læser (og rydder) markøren ved sidens start; null = ingen afbrudt kørsel (eller ældre end 30 min, eller ikke et tegn på et problem: se visibleStallMs) */
export function readContinueInterrupted(now = Date.now(), activeElsewhere = false): { text: string; version?: string } | null {
  let self: string | null = null;
  try { self = sessionStorage.getItem('cm-selfreload'); sessionStorage.removeItem('cm-selfreload'); } catch { /* privat */ }
  if (activeElsewhere) return null;
  const raw = get();
  if (!raw) return null;
  clear();
  let tr: ContinueTrace;
  try { tr = JSON.parse(raw) as ContinueTrace; } catch { return null; }
  if (!tr?.t0 || now - tr.t0 >= 30 * 60_000) return null;
  const end = tr.leave || now;
  if (visibleStallMs(tr, end, tr.th) < STALL_MS) return null;
  const head = tr.leave ? 'ContinueAbandoned' : 'ContinueInterrupted';
  const parts = [
    `${tr.worker ? 'worker' : `main thread${tr.why ? ` [${tr.why}]` : ''}`}`, `from ${tr.from}`, `${tr.days} days done (at ${tr.at}${tr.frac ? ` +${Math.round(tr.frac * 100)}%` : ''})`,
    `saved ${tr.saved || 'none'}`, `mem ${tr.mem ?? '?'}`, `heap ${tr.heap0 ?? '?'}→${tr.heapMax ?? '?'} MB`, `${tr.ua}`,
    ...(discardedTab() ? ['tab discarded'] : []),
    `hidden ${tr.hidden}x${tr.th ? ` (first at ${Math.round((tr.th - tr.t0) / 1000)} s)` : ''}`,
    ...(tr.tp ? [`last progress at ${Math.round((tr.tp - tr.t0) / 1000)} s${tr.ph ? ` (${tr.ph})` : ''}`] : []), tr.leave ? `pagehide at ${Math.round((tr.leave - tr.t0) / 1000)} s` : 'pagehide no',
  ];
  if (self) {
    const [reason, time] = self.split('@'), at = Number(time);
    if (reason && at >= tr.t0 && at <= end && now - at < 10 * 60_000) parts.splice(1, 0, `self-reload ${reason}`);
  }
  if (tr.leave) parts.push(`next start at ${Math.round((now - tr.t0) / 1000)} s`);
  const text = `${head}: the page was ${tr.leave ? 'left' : 'reloaded'} ${Math.round((end - tr.t0) / 1000)} s into Continue Game (${parts.join(', ')})`;
  return { text, version: tr.version };
}
