// (5/12, telefon: "Continue loader et par dage og går så ned/genindlæser") Markøren for "Continue Game kører" (localStorage) – som nyt spil-markøren
// (newGameTrace.ts): bliver siden dræbt/genindlæst midt i en kørsel (typisk browseren uden hukommelse – der kommer ingen JS-fejl), meldes
// ContinueInterrupted (eller ContinueAbandoned, når pagehide nåede at køre) ved næste start: startdato, dage kørt, worker/hovedtråd, hukommelse,
// sidste gemte dato. Ingen motor-imports (errors.ts og forsiden bruger modulet).
const KEY = 'cm0102.running';

export interface ContinueTrace {
  t0: number;
  /** spildatoen ved start og den seneste færdige dag */
  from: string;
  at: string;
  days: number;
  worker: boolean;
  /** brøkdel af den igangværende dag (kun arbejderen) */
  frac: number;
  /** spildatoen for det seneste vellykkede gem i denne kørsel ('' = intet) */
  saved: string;
  /** JS-heap i MB (Chrome performance.memory) ved start og største set */
  heap0: number | null;
  heapMax: number | null;
  hidden: number;
  leave: number;
  mem: number | null;
  ua: string;
}

const get = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const put = (v: string | null) => { try { if (v === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, v); } catch { /* ingen lagring */ } };

let cur: ContinueTrace | null = null;
let lastWrite = 0;
let off: (() => void) | null = null;
const write = () => { if (cur) { lastWrite = Date.now(); put(JSON.stringify(cur)); } };

function heapMB(): number | null {
  try {
    const m = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
    return m ? Math.round(m.usedJSHeapSize / 1048576) : null;
  } catch { return null; }
}

/** en Continue-kørsel begynder (date = spildatoen) */
export function markContinue(date: string, worker: boolean): void {
  off?.(); off = null;
  const n = (typeof navigator === 'undefined' ? {} : navigator) as { deviceMemory?: number; userAgent?: string };
  const h = heapMB();
  cur = { t0: Date.now(), from: date, at: date, days: 0, worker, frac: 0, saved: '', heap0: h, heapMax: h, hidden: 0, leave: 0, mem: n.deviceMemory ?? null, ua: /iPhone|iPad|iPod/.test(n.userAgent ?? '') ? 'ios' : /Android/.test(n.userAgent ?? '') ? 'android' : /CrOS/.test(n.userAgent ?? '') ? 'chromeos' : 'other' };
  write();
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const vis = () => { if (cur && document.visibilityState === 'hidden') { cur.hidden++; write(); } };
  const leave = () => { if (cur) { cur.leave = cur.leave || Date.now(); write(); } };
  document.addEventListener('visibilitychange', vis);
  window.addEventListener('pagehide', leave);
  window.addEventListener('beforeunload', leave);
  off = () => { document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', leave); window.removeEventListener('beforeunload', leave); };
}

/** kører Continue Game lige nu i denne side? */
export function continueRunning(): boolean { return !!cur; }

/** kørslen er slut (færdig, stoppet eller fejlet – fejl meldes af kalderen) */
export function endContinue(): void { off?.(); off = null; cur = null; put(null); }

/** en dag er færdig (frac = 1) eller undervejs (arbejderen); dagsskift skrives straks, brøkdele højst hvert 2. sekund */
export function noteContinueDay(date: string, frac = 1): void {
  if (!cur) return;
  const h = heapMB();
  if (h !== null) cur.heapMax = Math.max(cur.heapMax ?? 0, h);
  if (frac >= 1) { if (date !== cur.at) cur.days++; cur.at = date; cur.frac = 0; write(); return; }
  cur.frac = frac;
  if (Date.now() - lastWrite > 2000) write();
}

/** et gem lykkedes undervejs (game/save.ts) */
export function noteContinueSaved(date: string): void { if (cur) { cur.saved = date; write(); } }

/** læser (og rydder) markøren ved sidens start; null = ingen afbrudt kørsel (eller ældre end 30 min) */
export function readContinueInterrupted(now = Date.now()): string | null {
  const raw = get();
  put(null);
  if (!raw) return null;
  let tr: ContinueTrace;
  try { tr = JSON.parse(raw) as ContinueTrace; } catch { return null; }
  if (!tr?.t0 || now - tr.t0 >= 30 * 60_000) return null;
  const head = tr.leave ? 'ContinueAbandoned' : 'ContinueInterrupted';
  const parts = [
    `${tr.worker ? 'worker' : 'main thread'}`, `from ${tr.from}`, `${tr.days} days done (at ${tr.at}${tr.frac ? ` +${Math.round(tr.frac * 100)}%` : ''})`,
    `saved ${tr.saved || 'none'}`, `mem ${tr.mem ?? '?'}`, `heap ${tr.heap0 ?? '?'}→${tr.heapMax ?? '?'} MB`, `${tr.ua}`,
    `hidden ${tr.hidden}x`, tr.leave ? `pagehide at ${Math.round((tr.leave - tr.t0) / 1000)} s` : 'pagehide no',
  ];
  return `${head}: the page was ${tr.leave ? 'left' : 'reloaded'} ${Math.round((now - tr.t0) / 1000)} s into Continue Game (${parts.join(', ')})`;
}
