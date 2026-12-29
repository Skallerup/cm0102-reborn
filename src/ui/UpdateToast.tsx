// "Ny version klar": siden genindlæser aldrig af sig selv midt i spillet (vite.config.ts: prompt; SW'en selv aktiverer sig med skipWaiting) –
// før genindlæste autoUpdate siden lige efter åbning, første gang efter hver udgivelse (ejerens fejlmelding 2026-11-10).
// Den nye version tages i brug ved næste besøg; her kan man vælge at genindlæse med det samme.
import { useEffect, useState, useSyncExternalStore } from 'react';
import { t } from '../i18n';
import { notifyUser } from './notify';
import { allowSelfReload, creatingNewGame } from '../online/newGameTrace';
import { autoReloadGuard, hardReload, markSelfReload, takeReloadSlot } from './lazyLoad';
import { newBuildAvailable, recentlyConfirmedUpdate, remoteVersionSeen, CHECK_GAP_MS } from './versionCheck';
import { runUpdate, verifyAfterReload, type SwLike } from './swUpdate';

let pending: ((reload?: boolean) => Promise<void>) | null = null;
// Forsiden og spillet monterer hver sin toast. Husk også lukning i fanen,
// selv når browseren nægter adgang til sessionStorage.
let shownVersion = '';
let dismissed = false;
let notifiedVersion = '';
const currentNotice = () => dismissed ? '' : shownVersion;
function subscribeNotice(onChange: () => void) {
  window.addEventListener('cm-sw-update', onChange);
  return () => window.removeEventListener('cm-sw-update', onChange);
}
export function dismissBuildNotice(version: string) {
  if (version !== shownVersion) return;
  dismissed = true;
  window.dispatchEvent(new Event('cm-sw-update'));
}
let applying: Promise<boolean> | undefined;
/** Kaldes efter bekræftet versionstjek. Én besked pr. version, medmindre Continue kræver genindlæsning. */
export function staleBuildNotice(required = false) {
  const rv = remoteVersionSeen() || '1';
  if (!required && shownVersion === rv) return;
  try { if (!required && sessionStorage.getItem('cm-stale-shown') === rv) return; sessionStorage.setItem('cm-stale-shown', rv); } catch { /* privat tilstand */ }
  shownVersion = rv;
  dismissed = false;
  window.dispatchEvent(new Event('cm-sw-update'));
}
/** Tag den nye version i brug: gem først (autogem), bed den ventende service worker om at tage over og genindlæs; findes der ingen
 *  ventende (eller tog den ikke over), genindlæses hårdt (afregistrerer SW, tømmer caches – ui/lazyLoad.ts). `user` = spilleren trykkede selv;
 *  ellers (kold start) højst én gang pr. minut (takeReloadSlot) og aldrig under oprettelse af et nyt spil (allowSelfReload). */
export async function applyUpdate(user: boolean): Promise<boolean> {
  if (applying) return applying;
  if (!allowSelfReload(user ? 'updateToast' : 'updateAuto', user)) return false;
  // (6/12, iPhone: genindlæst 1–6 s inde i Continue) aldrig automatisk midt i Continue Game – næste koldstart tager den nye version
  const sameActivity = autoReloadGuard(user);
  let stillSaved = () => true;
  const canReload = () => sameActivity() && stillSaved();
  if (!canReload()) return false;
  if (!user && !takeReloadSlot()) return false;
  const kind = user ? 'updateToast' : 'updateAuto';
  // Forsiden kan mangle spilbundlen efter en udgivelse. Er spillet åbent,
  // er gemmemodulet allerede indlæst. Et hængende gem giver et nyt forsøg.
  const saved = import('../game/save').then(m => m.flushForReload(check => { stillSaved = check; }), () => true);
  const hard = () => new Promise<boolean>(finish => {
    if (!hardReload(kind, user, { safe: canReload, finish })) finish(false);
  });
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const guard = new Promise<boolean>(resolve => { timeout = setTimeout(() => resolve(false), 30000); });
  applying = runUpdate(typeof navigator !== 'undefined' ? (navigator.serviceWorker as unknown as SwLike | undefined) : undefined,
    hard, () => { markSelfReload(`${kind}Swap`); location.reload(); },
    user ? 2500 : undefined, Promise.race([saved, guard]),
    canReload);
  try { return await applying; } finally { clearTimeout(timeout); applying = undefined; }
}

/** main.tsx: en ny service worker venter. Lige efter åbning (intet spil i gang endnu) tages den i brug med det samme – ellers ventede den,
 *  til alle faner/den installerede app var lukket, og spilleren blev på den gamle kode. */
export function swUpdateReady(update: (reload?: boolean) => Promise<void>) {
  pending = update;
  // (5/12) ingen besked: SW'en aktiverer sig selv (skipWaiting) – beskeden kommer kun ved ny spillerversion (versionCheck.ts)
  if (typeof performance !== 'undefined' && performance.now() < COLD_MS && !creatingNewGame()) void applyUpdate(false);
}
const COLD_MS = 6000;
/** main.tsx: den aktive service worker blev skiftet ud (skipWaiting) – `had` = siden var allerede styret af en SW, dvs. koden er gammel.
 *  Gem spillet; lige efter åbning genindlæses straks, ellers vises "ny version klar" (tryk = gem + hård genindlæsning). */
export function swControllerChanged(had: boolean) {
  if (!had) return; // første installation (clientsClaim) – koden er ny
  void import('../game/save').then((m) => m.flushAutosave()).catch(() => {});
  // (5/12) INGEN besked her: en ny SW aktiverer sig selv ved hver udgivelse (skipWaiting) – også lige efter en genindlæsning, fordi
  // navigationen henter den nye sw.js. Beskeden her gav ejerens reload-løkke på Chrome mobil. Næste indlæsning har den nye bygning;
  // brugeren får kun besked ved en ny spillerversion (versionCheck.ts).
  if (typeof performance !== 'undefined' && performance.now() < COLD_MS && !creatingNewGame()) void applyUpdate(false);
}

export function UpdateToast() {
  // Ved skift fra forsiden til spillet monteres beskeden igen. En ventende
  // service worker kan tilhøre samme spilversion; kun staleBuildNotice tæller.
  const ready = useSyncExternalStore(subscribeNotice, currentNotice, currentNotice);
  const [phase, setPhase] = useState<'ready' | 'busy' | 'retry'>('ready');
  const update = async () => {
    if (phase === 'busy') return;
    setPhase('busy');
    // Lad browseren tegne kvitteringen før et stort spil serialiseres.
    await new Promise<void>(resolve => {
      requestAnimationFrame(() => setTimeout(resolve, 0));
      setTimeout(resolve, 100);
    });
    try {
      if (!await applyUpdate(true)) setPhase('retry');
    } catch { setPhase('retry'); }
  };
  const [creating, setCreating] = useState(() => creatingNewGame());
  useEffect(() => {
    const tick = () => setCreating(creatingNewGame());
    window.addEventListener('cm-creating', tick);
    return () => window.removeEventListener('cm-creating', tick);
  }, []);
  // efter et opdateringsforsøg: viser /build.json stadig en nyere sha, ryddes SW + caches én gang (swUpdate.ts)
  useEffect(() => {
    const safe = autoReloadGuard();
    if (safe()) void verifyAfterReload(() => newBuildAvailable(true), () => safe() && hardReload('updateVerify', false));
  }, []);
  // versionstjek: ved åbning (også ved Continue Game – AppPage monterer toasten), når fanen bliver synlig og hver 10. minut; højst hver 10. minut i alt
  useEffect(() => {
    const check = () => { if (document.visibilityState === 'visible') void newBuildAvailable().then((n) => { if (n) { staleBuildNotice(); try { void navigator.serviceWorker?.getRegistration().then((r) => r?.update()).catch(() => {}); } catch { /* ingen SW */ } } }); };
    check();
    const iv = setInterval(check, CHECK_GAP_MS);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(iv); document.removeEventListener('visibilitychange', check); };
  }, []);
  // (5/12) diagnose: hvorfor vises beskeden (ejeren: bliver ved på iPhone/Chrome)? Meldes én gang pr. session til admin-fejlloggen.
  useEffect(() => {
    if (!ready || creating) return;
    if (recentlyConfirmedUpdate()) return;
    try { if (sessionStorage.getItem('cm-toast-diag')) return; sessionStorage.setItem('cm-toast-diag', '1'); } catch { /* privat */ }
    void (async () => {
      let remote = '';
      try { const r = await fetch(`/build.json?_=${Date.now()}`, { cache: 'no-store' }); remote = JSON.stringify(await r.json()); } catch { remote = 'fetch-fail'; }
      const sw = typeof navigator !== 'undefined' && 'serviceWorker' in navigator ? (navigator.serviceWorker.controller ? 'ctrl' : 'nocontrol') : 'nosw';
      const { BUILD_SHA, APP_VERSION } = await import('../version');
      // (6/12) kun en fejl, hvis beskeden vises uden en ny version (løkken) – en ny patch-version er normal
      let rv = ''; try { rv = String(JSON.parse(remote).version ?? ''); } catch { /* fetch-fail */ }
      if (rv && rv !== APP_VERSION) return;
      void import('../online/errors').then((m) => m.reportError(new Error(`UpdateToastShown: pending=${!!pending} stale=${!!ready} running=${APP_VERSION}/${BUILD_SHA.slice(0, 8)} remote=${remote} sw=${sw}`)));
    })();
  }, [ready, creating]);
  useEffect(() => {
    if (!ready || creating || creatingNewGame() || notifiedVersion === ready) return;
    notifiedVersion = ready;
    notifyUser('CM Reborn', t('update.ready'), 'version');
  }, [ready, creating]);
  // (25/11, NewGameAbandoned) et tryk på toasten midt i oprettelsen genindlæste siden: skjult, til spillet er oprettet
  if (creating || creatingNewGame() || !ready) return null;
  return (
    <div className="acc-toast sw-toast" role="status">
      {phase === 'busy' ? <><span className="sw-progress" aria-hidden="true" />{t('update.reloading')}</> : <>
        {t(phase === 'retry' ? 'update.retry' : 'update.ready')}{' '}
        <button className="small primary" onClick={() => void update()}>{t('update.reload')}</button>{' '}
        <button className="small" onClick={() => dismissBuildNotice(ready)} aria-label={t('common.close')}>×</button>
      </>}
    </div>
  );
}
