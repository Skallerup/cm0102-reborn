// Fejl i spillernes browsere → admin (fanen "Errors"): window-fejl, afviste promises og React-nedbrud. Samme fejl sendes
// højst 3 gange pr. side, højst 20 i alt, og kun fra den rigtige side (ikke udvikling/tests). Ingen personlige data.
import { dbSizeAfterInterrupt, readDbSize } from '../ui/dbSize';
import { APP_VERSION } from '../version';
import { rankingAvailable } from './rank';
import { previewInfo } from '../game/state';
import { handlePreloadError, reloadOnce } from '../ui/lazyLoad';
import { markNewGame as markNew, readInterrupted } from './newGameTrace';
import { readContinueInterrupted } from './continueTrace';
import { activeTraces, CREATING, RUNNING } from './traceOwner';
import { browserError } from './browserError';
export { noteNewGameStep } from './newGameTrace';

/** et nyt spil begynder/er færdigt (markør + spor, online/newGameTrace.ts) */
export function markNewGame(on: boolean, kind?: 'preview' | 'game') { markNew(on, readDbSize(), kind, APP_VERSION); }

const sent = new Map<string, number>();
let total = 0;
// Støj, der ikke er spillets: browserudvidelser (krypto-wallets sætter window.ethereum, Firefox på iOS injicerer __firefox__),
// indlejrede browsere i apps (Android WebView: "Java object is gone") og netværksfejl
const IGNORE = /^Error: online$|ResizeObserver loop|Script error\.?$|chrome-extension:|moz-extension:|safari-extension:|safari-web-extension:|window\.ethereum|selectedAddress|__firefox__|Java object is gone|Load failed|Importing a module script failed|Unable to preload CSS|NetworkError|Failed to fetch|AbortError|The play\(\) request/i;

export function reportError(err: unknown, extra?: string, version = APP_VERSION) {
  // admin-preview af en spillers spil: fejlen står i konsollen – den skal ikke tælle som en spillers fejl
  if (import.meta.env.DEV || !rankingAvailable() || previewInfo()) return;
  const e = browserError(err);
  // fuld disk er allerede vist for spilleren og meldt én gang (game/storageGuard.ts) – ikke igen fra window-handlerne
  if (e.name === 'StorageFullError') return;
  const msg = `${e.name}: ${e.message}`.slice(0, 300);
  // stakken først (højst 1800 tegn), så komponentstakken stadig er med inden for de 3000 tegn, adminlisten gemmer
  // Safari har kun kaldesteder i stack. Bevar også den del af afbrydelsens
  // tidslinje, som ikke er med i de første 300 tegn.
  const trace = msg.length === 300 && /^(NewGame|Continue)(Interrupted|Abandoned):/.test(e.message) && !e.stack?.includes(e.message);
  const stack = `${(e.stack ?? '').slice(0, extra || trace ? 1800 : 3000)}${trace ? `\n--- trace ---\n${e.message}` : ''}${extra ? `\n--- component stack ---${extra}` : ''}`;
  if (IGNORE.test(msg) || IGNORE.test(stack.split('\n')[1] ?? '')) return;
  const n = sent.get(msg) ?? 0;
  if (n >= 3 || total >= 20) return;
  sent.set(msg, n + 1); total++;
  const root = document.documentElement;
  // Ved opstart kan loginlinket stadig stå i adressen. Send kun stien, heller ingen Referer.
  const body = {
    op: 'error', msg, stack: stack.slice(0, 3000), ver: version, url: location.pathname,
    theme: root.dataset.skin === 'retro' ? 'classic' : 'modern', lang: root.lang, ua: navigator.userAgent.slice(0, 160),
  };
  try { void fetch('/api/notify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), keepalive: true, referrerPolicy: 'no-referrer' }).catch(() => {}); } catch { /* ignorér */ }
}

// efter en ny udgivelse hænger en gammel side på filer, der er væk: genindlæs højst én gang pr. minut (vagten ligger i ui/lazyLoad.ts)
const STALE = /Importing a module script failed|Unable to preload CSS|Failed to fetch dynamically imported module|error loading dynamically imported module/i;

// Genindlæses siden, mens et nyt spil oprettes (ingen JS-fejl: browseren/appen har lukket siden – typisk for lidt hukommelse i en
// indbygget browser som Facebooks), ender spilleren på forsiden uden spil. Det meldes til admin ved næste start (21/11).
function reportInterruption({ text, version }: { text: string; version?: string }) {
  // Ældre markører har ingen version. En genstart er ikke belæg for,
  // at det var den nye udgave, der blev afbrudt.
  const known = typeof version === 'string' && version.length <= 12 && /^\d+\.\d+\.\d+$/.test(version);
  reportError(new Error(text), undefined, known ? version : 'unknown');
}
let interrupted: boolean | null = null;
/** Siden blev lukket under et nyt spil (læst én gang ved sidens start): forsiden og spillet viser beskeden (ui/InAppBanner.tsx) */
export function newGameInterrupted(): boolean {
  if (interrupted !== null) return interrupted;
  const info = readInterrupted(Date.now(), readDbSize());
  interrupted = !!info;
  if (info) {
    if (info.report) reportInterruption(info);
    // (22/11) næste nye spil med originalens mindre databasestørrelse (Normal) – men ikke når spilleren selv forlod siden
    if (!info.abandoned) dbSizeAfterInterrupt();
  }
  return interrupted;
}
/** beskeden er lukket – vises ikke igen i samme besøg */
export function dismissNewGameInterrupted() { interrupted = false; }

export async function startErrorReport() {
  window.addEventListener('vite:preloadError', handlePreloadError);
  window.addEventListener('unhandledrejection', (ev) => { if (STALE.test(String((ev.reason as Error)?.message ?? ev.reason))) reloadOnce('staleImport'); });
  window.addEventListener('error', (ev) => reportError(browserError(ev.error ?? ev.message, ev)));
  window.addEventListener('unhandledrejection', (ev) => reportError(ev.reason, ev.reason?.stack ? undefined : '\nunhandledrejection'));
  const active = await activeTraces();
  if (active.has(CREATING)) interrupted = false;
  else newGameInterrupted();
  const ci = readContinueInterrupted(Date.now(), active.has(RUNNING));
  if (ci) reportInterruption(ci);
}
