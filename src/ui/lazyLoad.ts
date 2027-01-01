// Robust React.lazy: efter en ny udgivelse (eller i en indbygget browser uden service worker) kan import() blive afvist, eller
// vite:preloadError + preventDefault (online/errors.ts) kan give undefined i stedet for et modul – så kastede React "reading 'default'".
// Her: én automatisk genindlæsning (sessionStorage-vagt mod løkker), ellers en lille fejlskærm med en genindlæs-knap.
import { createElement, lazy, type ComponentType } from 'react';
import { isLanguageError, loadingLanguage, t } from '../i18n';
import { allowSelfReload, creatingNewGame } from '../online/newGameTrace';
import { continueRunning, gameActivity } from '../online/continueTrace';

const KEY = 'cm0102.preloadReload';
const WINDOW_MS = 60_000;

// React venter kun så længe genindlæsningen stadig kan blive gennemført.
let reloading: Promise<{ default: typeof LoadFailed }> | null = null;
const offline = () => typeof navigator !== 'undefined' && navigator.onLine === false;
/** Kontrollér både igangværende og afsluttede beregninger efter hvert asynkront trin. */
export function autoReloadGuard(allowOffline = false): () => boolean {
  const start = gameActivity();
  return () => start === gameActivity() && (allowOffline || !offline()) && !continueRunning() && !creatingNewGame();
}
/** kun til tests */
export function resetReloadingForTest() { reloading = null; }

/** Hård genindlæsning: afregistrerer service workeren, rydder sidecacher og henter siden igen med en ny url (`_r`), så hverken SW-cachen
 *  eller browserens/den indbyggede browsers HTTP-cache kan give den gamle index.html tilbage (iPhone/Facebook-link, 22/11). */
/** (24/11) Mens et nyt spil oprettes, genindlæses der aldrig automatisk (spillet ville gå tabt midt i oprettelsen): årsagen står i sporet
 *  (online/newGameTrace.ts), og fejlen meldes i stedet. `user` = spilleren har selv trykket genindlæs (tillades, men skrives i sporet). */
function blocked(reason: string, user: boolean): boolean {
  if (!user && (continueRunning() || offline())) return true;
  if (allowSelfReload(reason, user)) return false;
  void import('../online/errors').then(({ reportError }) => reportError(new Error(`NewGameSelfReloadBlocked: ${reason}`))).catch(() => {});
  return true;
}

/** (5/12) diagnose: hvorfor genindlæste spillet sig selv? (online/continueTrace.ts melder det ved næste start som "self-reload <reason>") –
 *  (6/12) også ved de almindelige genindlæsninger (opdateringens location.reload, protokol, fejlskærm), ikke kun den hårde */
export function markSelfReload(reason: string): void {
  try { sessionStorage.setItem('cm-selfreload', `${reason}@${Date.now()}`); } catch { /* privat */ }
}

export function hardReload(reason = 'button', user = true, update?: { safe: () => boolean; finish: (ok: boolean) => void }): boolean {
  if (blocked(reason, user)) return false;
  if (reloading) return !update;
  const safe = update?.safe ?? (user ? () => true : autoReloadGuard());
  let cancel!: () => void;
  reloading = new Promise(resolve => { cancel = () => resolve({ default: LoadFailed }); });
  let navigating = false;
  const go = () => {
    // Oprydningen kan afsluttes længe efter tidsgrænsen. Navigér kun én gang.
    if (navigating) return;
    navigating = true;
    if (!safe()) { reloading = null; cancel(); update?.finish(false); return; }
    markSelfReload(reason);
    update?.finish(true);
    try {
      const u = new URL(location.href);
      u.searchParams.set('_r', String(Date.now()));
      location.replace(u.toString());
    } catch { location.reload(); }
  };
  // Ved et manuelt forsøg uden net kan kun den eksisterende service worker hjælpe.
  if (offline()) { go(); return true; }
  const done = setTimeout(go, 2500); // hænger oprydningen, genindlæses der alligevel
  void (async () => {
    try { for (const r of (await navigator.serviceWorker?.getRegistrations()) ?? []) {
      if (navigating || offline() || !safe()) return;
      await r.unregister();
    } } catch { /* ingen SW */ }
    try { for (const k of (await caches?.keys()) ?? []) {
      if (navigating || offline() || !safe()) return;
      // Ingen sidefiler her. worldFetch kan bruge en verificeret kopi, hvis næste hentning afbrydes.
      if (k === 'big-data') continue;
      await caches.delete(k);
    } } catch { /* ingen cache */ }
  })().finally(() => { clearTimeout(done); go(); });
  return true;
}

/** Genindlæser siden (hårdt, se hardReload) – dog højst én gang pr. minut i denne fane. Returnerer true, hvis der genindlæses. */
export function reloadOnce(reason = 'auto'): boolean {
  if (blocked(reason, false)) return false;
  if (!takeReloadSlot()) return false;
  return hardReload(reason, false);
}

/** Spærren mod genindlæsningsløkker: true højst én gang pr. minut i denne fane (bruges også af versionstjekket, ui/UpdateToast.tsx) */
export function takeReloadSlot(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY));
    if (last && Date.now() - last < WINDOW_MS) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
    return true;
  } catch { return false; }
}

function LoadFailed() {
  return createElement('div', { className: 'progress' },
    createElement('div', null, t('start.loadFailed'), ' ',
      createElement('button', { className: 'small primary', onClick: () => hardReload('loadFailedButton', true) }, t('start.reloadBtn'))));
}

const fetchFailure = (err: unknown) => /importing a module|dynamically imported|load failed|failed to fetch/i.test(String((err as Error)?.message));

// Vite husker også afviste stilfiler som hentet. Selv efter HTTP 503 kan
// link.sheet være sat. Del ét nyt forsøg pr. fejlet link ved næste åbning.
const missingStyles = new Map<HTMLLinkElement, Promise<void> | null>();
class StyleRetryError extends Error {}

// Vite afviser før modulet køres. Kræv også en fejl på det konkrete
// link, så en lignende fejl fra selve modulet ikke starter det igen.
function failedStyle(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  for (const link of missingStyles.keys()) {
    if (err.message === `Unable to preload CSS for ${link.href}`) return true;
  }
  return false;
}

function retryStyle(link: HTMLLinkElement): Promise<void> {
  const pending = missingStyles.get(link);
  if (pending) return pending;
  const retry = new Promise<void>((resolve, reject) => {
    const fail = () => reject(new StyleRetryError('Unable to preload CSS'));
    if (!link.isConnected) return fail();
    const copy = link.cloneNode(false) as HTMLLinkElement;
    copy.addEventListener('load', () => { missingStyles.delete(link); resolve(); }, { once: true });
    copy.addEventListener('error', fail, { once: true });
    link.replaceWith(copy); // bevar rækkefølge og attributter
  });
  missingStyles.set(link, retry);
  return retry;
}

// Vite sender preloadError FØR import() afvises. Giv AppPage's egen
// fejlhåndtering chancen, også når modulet kun forvarmes på forsiden.
// En ufanget import har stadig window.unhandledrejection som sikkerhedsnet.
let loadingPage = 0;
export async function loadPageModule<T>(load: () => Promise<T>): Promise<T> {
  loadingPage++;
  try {
    if (missingStyles.size) await Promise.all(Array.from(missingStyles.keys(), retryStyle));
    // Vite tilføjer links synkront i load(). Følg kun denne imports nye stilfiler.
    const links = typeof document !== 'undefined' && document.head?.getElementsByTagName('link');
    const start = links ? links.length : 0;
    const page = load();
    if (links) for (let i = start; i < links.length; i++) {
      const link = links[i];
      // Vites lytter afviser importen. Browseren kan nå at behandle
      // afvisningen mellem to lyttere, så registrér linket i capture først.
      if (link.rel === 'stylesheet') link.addEventListener('error', () => missingStyles.set(link, null), { capture: true, once: true });
    }
    return await page;
  }
  finally { loadingPage--; }
}
export function handlePreloadError(ev: Event): void {
  if (loadingPage) return;
  // Vite kaster samme fejlobjekt efter hændelsen. Lad sprogimporten fange
  // netop sin egen fejl, også hvis et andet modul fejler imens.
  const error = (ev as Event & { payload?: object }).payload;
  if (error && loadingLanguage()) {
    const safe = autoReloadGuard();
    setTimeout(() => { if (!isLanguageError(error) && safe()) reloadOnce('preloadError'); }, 0);
    return;
  }
  if (reloadOnce('preloadError')) ev.preventDefault();
}

function failed(err?: unknown, allowReload = true): Promise<{ default: ComponentType<any> }> {
  // spillet kunne ikke hentes – genindlæsningen fører tilbage til forsiden: meld det til admin (kun fejltypen – selve teksten, fx "Load failed", filtreres fra som støj i errors.ts)
  if (reloading) return reloading;
  const retry = allowReload && reloadOnce('lazyLoad');
  const css = failedStyle(err) || err instanceof StyleRetryError;
  const kind = css ? 'css' : fetchFailure(err) ? 'fetch' : 'unknown';
  const reason = offline() ? 'offline' : retry ? 'reload' : 'manual';
  void import('../online/errors').then(({ reportError }) => reportError(new Error(
    `LazyLoadFailed: ${err ? (err as Error).name ?? 'error' : 'no module'} (${kind}, ${reason})`,
  ))).catch(() => {});
  return reloading ?? Promise.resolve({ default: LoadFailed });
}

/** lazy(), der aldrig lader React læse undefined.default */
export function lazyRetry<T extends ComponentType<any>>(load: () => Promise<{ default: T } | undefined | null>) {
  return lazy<T>(async () => {
    const safe = autoReloadGuard();
    const fallback = (err?: unknown) => failed(err, safe()) as Promise<{ default: T }>;
    try { return await load() ?? fallback(); }
    catch (err) {
      // Vite kan allerede have startet en genindlæsning. Ellers prøv modulet
      // én gang i samme side ved netudfald, også når minutspærren er aktiv.
      if (reloading || !safe() || !(failedStyle(err) || fetchFailure(err))) return fallback(err);
      try { return await load() ?? fallback(); }
      catch (second) { return fallback(second); }
    }
  });
}
