// Opdateringsflowet (5/12, ejerens fejlmelding: "reload-knappen virker ikke – ændringerne kan ikke ses"): ved klik hentes en ny SW aktivt
// (registration.update()), der ventes på installing → waiting (timeout), SKIP_WAITING sendes, der ventes på controllerchange, og først
// så genindlæses. Kommer der ingen ny SW, eller viser /build.json stadig en nyere sha efter genindlæsningen, afregistreres SW og
// caches ryddes (hardReload) – højst én gang pr. fane (sessionStorage-markør mod løkker). Ingen motor-imports.
export const TRY_KEY = 'cm0102.updTry';
export const UPDATE_WAIT_MS = 8000;

export interface SwLike {
  getRegistration(): Promise<RegLike | undefined>;
  addEventListener(type: 'controllerchange', fn: () => void): void;
  removeEventListener(type: 'controllerchange', fn: () => void): void;
}
export interface WorkerLike { state: string; postMessage(m: unknown): void; addEventListener(t: 'statechange', fn: () => void): void }
export interface RegLike { waiting: WorkerLike | null; installing: WorkerLike | null; update(): Promise<unknown> }

/** Henter en ny SW og venter (højst `ms`), til den ligger i waiting. Returnerer den, eller null. */
export async function fetchWaiting(reg: RegLike, ms = UPDATE_WAIT_MS): Promise<WorkerLike | null> {
  if (reg.waiting) return reg.waiting;
  const deadline = new Promise<null>((r) => setTimeout(() => r(null), ms));
  const work = (async () => {
    try { await reg.update(); } catch { /* offline: ingen ny SW */ }
    if (reg.waiting) return reg.waiting;
    const w = reg.installing;
    if (!w) return null;
    await new Promise<void>((done) => {
      const chk = () => { if (w.state === 'installed' || w.state === 'activated' || w.state === 'redundant') done(); };
      w.addEventListener('statechange', chk); chk();
    });
    return reg.waiting;
  })();
  return Promise.race([work, deadline]);
}

/** true = den ventende SW har overtaget (controllerchange) inden `ms` */
export async function activateWaiting(sw: SwLike, w: WorkerLike, ms = 4000): Promise<boolean> {
  return new Promise<boolean>((done) => {
    const fin = (v: boolean) => { clearTimeout(t); sw.removeEventListener('controllerchange', on); done(v); };
    const on = () => fin(true);
    const t = setTimeout(() => fin(false), ms);
    sw.addEventListener('controllerchange', on);
    w.postMessage({ type: 'SKIP_WAITING' });
  });
}

/** Hent opdateringen samtidig med gemmet. Med skipWaiting kan browseren have
 * skiftet controller, allerede inden registration.update() er vendt tilbage. */
export async function runUpdate(sw: SwLike | undefined, hard: () => boolean | Promise<boolean>, reload: () => void,
  ms = UPDATE_WAIT_MS, saved: Promise<boolean> = Promise.resolve(true), canReload = () => true): Promise<boolean> {
  let changed = false;
  let wake: () => void;
  const swapped = new Promise<null>(done => { wake = () => { changed = true; done(null); }; });
  sw?.addEventListener('controllerchange', wake!);
  const limit = Date.now() + ms;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<null>(done => { timeout = setTimeout(() => done(null), ms); });
  try {
    const waiting = Promise.resolve().then(() => sw?.getRegistration())
      .then(reg => reg && !changed && Date.now() < limit ? fetchWaiting(reg, limit - Date.now()) : null).catch(() => null);
    const [w, safe] = await Promise.all([Promise.race([waiting, swapped, deadline]), saved]);
    if (!safe || !canReload()) return false;
    if (!changed && sw && w) {
      const activated = await activateWaiting(sw, w, Math.max(0, Math.min(4000, limit - Date.now()))).catch(() => false);
      if (!canReload()) return false;
      if (activated) changed = true;
    }
    // Oprydningen kan selv udløse controllerchange. Vælg kun én navigation.
    const useController = changed;
    if (!useController && !await hard()) return false;
    try { sessionStorage.setItem(TRY_KEY, '1'); } catch { /* ingen lagring */ }
    if (useController) reload();
    return true;
  } finally {
    clearTimeout(timeout);
    sw?.removeEventListener('controllerchange', wake!);
  }
}

/** Ved start: var der et opdateringsforsøg i denne fane, og er bygningen stadig gammel, ryddes SW/caches én gang. */
export async function verifyAfterReload(stillStale: () => Promise<boolean>, hard: () => boolean): Promise<boolean> {
  let tried = false;
  try { tried = sessionStorage.getItem(TRY_KEY) === '1'; sessionStorage.removeItem(TRY_KEY); } catch { /* ingen lagring */ }
  if (!tried) return false;
  if (!(await stillStale())) return false;
  try { if (sessionStorage.getItem(TRY_KEY + '.hard')) return false; sessionStorage.setItem(TRY_KEY + '.hard', '1'); } catch { return false; }
  return hard();
}
