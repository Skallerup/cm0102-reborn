// Browser-notifikationer: når det er ens tur i multiplayer, eller der sker noget vigtigt,
// mens fanen ikke er i fokus. Valget gemmes i browseren.
const KEY = 'cm-notify';

export function notifySupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function notifyEnabled(): boolean {
  try { return notifySupported() && Notification.permission === 'granted' && localStorage.getItem(KEY) === '1'; } catch { return false; }
}

/** Slå til (spørger browseren om lov) eller fra */
export async function setNotify(on: boolean): Promise<boolean> {
  try {
    if (!on) { localStorage.setItem(KEY, '0'); return false; }
    if (!notifySupported()) return false;
    const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
    localStorage.setItem(KEY, perm === 'granted' ? '1' : '0');
    return perm === 'granted';
  } catch { return false; }
}

// CM Reborn-sidebaren: hvilke slags notifikationer man vil have (alle som standard). tag → type: news/match → news, turn → turn.
export type NotifyType = 'version' | 'replies' | 'turn' | 'news';
export const NOTIFY_TYPES: NotifyType[] = ['version', 'replies', 'turn', 'news'];
const TKEY = 'cm-notify-types';
const TAG_TYPE: Record<string, NotifyType> = { news: 'news', match: 'news', turn: 'turn', version: 'version', replies: 'replies' };
export function notifyTypeOn(ty: NotifyType): boolean {
  try { return JSON.parse(localStorage.getItem(TKEY) ?? '{}')[ty] !== false; } catch { return true; }
}
export function setNotifyType(ty: NotifyType, on: boolean): void {
  try { const o = JSON.parse(localStorage.getItem(TKEY) ?? '{}'); o[ty] = on; localStorage.setItem(TKEY, JSON.stringify(o)); } catch { /* privat vindue */ }
}
/** "blocked" = afvist i browseren, "unsupported" = ingen Notification-støtte */
export function notifyStatus(): 'on' | 'off' | 'blocked' | 'unsupported' {
  if (!notifySupported()) return 'unsupported';
  if (Notification.permission === 'denied') return 'blocked';
  return notifyEnabled() ? 'on' : 'off';
}

/** Vis en notifikation, hvis brugeren har slået det til, og fanen ikke er i fokus */
export function notifyUser(title: string, body: string, tag: string) {
  const ty = TAG_TYPE[tag];
  if (ty && !notifyTypeOn(ty)) return;
  if (!notifyEnabled() || (document.visibilityState === 'visible' && document.hasFocus())) return;
  try {
    const n = new Notification(title, { body, tag, icon: `${import.meta.env.BASE_URL}icon-192.png` });
    n.onclick = () => { window.focus(); n.close(); };
  } catch { /* fx iOS uden PWA */ }
}

// ---------- installér som app (PWA) ----------

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let installEvent: InstallEvent | null = null;
const listeners = new Set<() => void>();
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e as InstallEvent; listeners.forEach((f) => f()); });
  window.addEventListener('appinstalled', () => { installEvent = null; markInstalled(); listeners.forEach((f) => f()); requestPersist(); });
  // Åbnet som app: husk det, så knappen i browseren kan tilbyde "Åbn app"
  try { if (window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true) markInstalled(); } catch { /* ignorer */ }
  // web+cmreborn://play (protocol_handlers) lander på /?open=… – ikke en fejl, ryd det fra url'en
  try { const u = new URL(location.href); if (u.searchParams.has('open')) { u.searchParams.delete('open'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } } catch { /* ignorer */ }
}

const INSTALLED_KEY = 'cm0102.installed';
/** Appen er installeret på denne enhed (hændelsen appinstalled eller åbnet som app) – huskes i localStorage */
export function markInstalled(): void { try { localStorage.setItem(INSTALLED_KEY, '1'); } catch { /* privat vindue */ } }
export function wasInstalled(): boolean { try { return localStorage.getItem(INSTALLED_KEY) === '1'; } catch { return false; } }

/** Varigt lager (browseren rydder ikke gemte spil) – efter installation; saveGame beder også ved første gem */
export function requestPersist(): void {
  try { void navigator.storage?.persisted?.().then((p) => (p ? undefined : navigator.storage.persist?.())).catch(() => {}); } catch { /* ikke understøttet */ }
}

export function canInstall(): boolean {
  return !!installEvent;
}

export function onInstallChange(f: () => void): () => void {
  listeners.add(f);
  return () => { listeners.delete(f); };
}

let installing = false;
export async function installApp(): Promise<boolean> {
  const ev = installEvent;
  if (!ev || installing) return false; // intet prompt, eller et er allerede åbent (dobbeltklik)
  installing = true;
  try {
    await ev.prompt();
    const r = await ev.userChoice;
    return r.outcome === 'accepted';
  } catch {
    return false;
  } finally {
    installing = false;
    if (installEvent === ev) installEvent = null; // en nyere hændelse (eller appinstalled) røres ikke
    listeners.forEach((f) => f());
  }
}

/** Kan man bede om lov til notifikationer (understøttet og ikke allerede afvist)? */
export function notifyAskable(): boolean {
  return notifySupported() && Notification.permission !== 'denied';
}
