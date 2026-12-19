import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { swUpdateReady, swControllerChanged } from './ui/UpdateToast';
import App, { warmGame } from './ui/App';
import './styles.css';
import { applyTheme } from './ui/theme';
import { ensureLang, getLang, t } from './i18n';
import './ui/notify'; // fanger browserens "kan installeres"-signal tidligt
import { startPresence } from './online/notify';
import { startErrorReport } from './online/errors';
import { ErrorBoundary } from './ui/ErrorBoundary';

// kun i udvikling: adgang til spiltilstanden fra konsollen/Playwright-tests (advance spoler dage frem)
// (motoren hentes dynamisk, så forsidens bundle ikke indeholder den – se ui/App.tsx; t findes med det samme)
if (import.meta.env.DEV) {
  const cm: Record<string, unknown> = { t };
  (window as unknown as { __cm: unknown }).__cm = cm;
  // (advance går gennem dagens Web Worker som Continue Game – ui/dayRunner.ts; ønskelisternes dage frøs ellers siden i et minut)
  void Promise.all([import('./game/state'), import('./ui/dayRunner'), import('./game/dates'), import('./game/press'), import('./game/cmTransferTalks'), import('./online/client'), import('./game/cmStaff'), import('./game/snapshot'), import('./ui/compare'), import('./game/workerSave')]).then(([{ gs, notify }, { runDays }, { addDays }, { invitePress }, { cmAcceptBid, cmAgreed, cmTalksSent }, { devFakeSession, closeSession }, { cmStaffInterestedIn }, { serializeState }, { setCompareSlot }, { sealWorkerSave }]) => {
    Object.assign(cm, { gs, notify, cmStaffInterestedIn, advance: (days: number) => runDays({ untilDate: addDays(gs().date, days), autoPlay: true }).then(() => { notify(); sealWorkerSave(); }), invitePress, cmAcceptBid, cmAgreed, cmTalksSent, devFakeSession, closeSession, serializeState, setCompareSlot });
  });
}

applyTheme();
try { const u = new URL(location.href); if (u.searchParams.has('_r')) { u.searchParams.delete('_r'); history.replaceState(null, '', u.pathname + u.search + u.hash); } } catch { /* ingen */ } // cache-brydende parameter fra hardReload (ui/lazyLoad.ts)
// ny version: ingen automatisk genindlæsning – knappen "Ny version klar" (eller næste besøg)
const updateSW = registerSW({ immediate: true, onNeedRefresh() { swUpdateReady(updateSW); } });
// service workeren aktiverer sig selv (skipWaiting/clientsClaim): skifter den under en åben side, er siden gammel → gem + "ny version klar"
// (genindlæsning med det samme kun lige efter åbning, ellers ved tryk – aldrig midt i en kamp/forhandling)
try {
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { swControllerChanged(had); });
  }
} catch { /* ingen SW */ }
startPresence(); // "online" i admin
const startup = startErrorReport(); // fejl i browseren → admin (Errors)
warmGame();

// hent det valgte sprogs tekster (spansk, fransk … ligger i egne filer), før siden tegnes
void Promise.allSettled([ensureLang(getLang()), startup]).then(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary><App /></ErrorBoundary>
  </StrictMode>,
));
