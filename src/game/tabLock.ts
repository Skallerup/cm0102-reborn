// (5/12, ejerens datatab) Én aktiv fane pr. spil. Spillet var åbent i 2 faner; den gamle fane fortsatte og overskrev det nyere gem (lokalt og i
// skyen, ~halv sæson tabt). Åbnes et spil i en ny fane, tager den over: den gamle fane bliver "inaktiv" – den stopper Continue og autogemmet, gemmer
// aldrig mere og viser en besked (ui/SaveGuard.tsx) med en knap til at genindlæse dér.
// Web Locks (`navigator.locks.request('cm-game-<id>', { steal: true })`): den nye fane stjæler låsen, og den gamle fanes låse-løfte afvises
// (AbortError) – det er beskeden. Uden Web Locks (ældre browsere): BroadcastChannel + localStorage-hændelsen ('storage') med samme "claim".

export interface TabLockEnv {
  locks?: { request(name: string, opts: { steal?: boolean; ifAvailable?: boolean }, cb: (lock: unknown) => Promise<unknown>): Promise<unknown> };
  channel?: { postMessage(m: unknown): void; addEventListener(t: 'message', f: (e: { data: unknown }) => void): void };
  storage?: { setItem(k: string, v: string): void };
  onStorage?: (f: (key: string | null, value: string | null) => void) => void;
}

type Claim = { t: 'claim'; id: string; tab: string };
const CLAIM_KEY = 'cm0102.tabClaim';

export function createTabLock(env: TabLockEnv) {
  const tab = Math.random().toString(36).slice(2) + Date.now().toString(36);
  let current: string | null = null;
  let inactive = false;
  let release: (() => void) | null = null;
  const listeners = new Set<() => void>();
  const lose = (id: string) => {
    if (inactive || id !== current) return;
    inactive = true;
    for (const f of listeners) { try { f(); } catch { /* ignorér */ } }
  };
  const onClaim = (c: unknown) => {
    const m = c as Claim | null;
    if (m && m.t === 'claim' && m.tab !== tab) lose(m.id);
  };
  env.channel?.addEventListener('message', (e) => onClaim(e.data));
  env.onStorage?.((k, v) => { if (k === CLAIM_KEY && v) { try { onClaim(JSON.parse(v)); } catch { /* ignorér */ } } });

  return {
    /** denne fane har nu spillet `id` åbent (og tager det fra andre faner) */
    claim(id: string) {
      if (inactive) return;
      if (current === id) return;
      release?.(); release = null;
      current = id;
      const msg: Claim = { t: 'claim', id, tab };
      try { env.channel?.postMessage(msg); } catch { /* ignorér */ }
      try { env.storage?.setItem(CLAIM_KEY, JSON.stringify({ ...msg, at: Date.now() })); } catch { /* ignorér */ }
      if (env.locks) {
        let done!: () => void;
        const held = new Promise<void>((r) => { done = r; });
        release = done;
          // Afvist adgang før tildeling er ikke en overtagelse. Brug da
          // kanal/lager som uden Web Locks. En stjålet lås kan give
          // AbortError allerede inden browseren når at kalde os.
          let granted = false;
          try {
            env.locks.request(`cm-game-${id}`, { steal: true }, () => {
              granted = true;
              return held;
            }).catch(error => {
              if (release !== done) return;
              if (granted || error?.name === 'AbortError') lose(id);
              else release = null;
            });
          } catch { release = null; }
      }
    },
    /** spillet lukkes i denne fane (ny/anden indlæsning) – frigiv låsen */
    drop() { release?.(); release = null; current = null; },
    isInactive: () => inactive,
    current: () => current,
    onInactive(f: () => void) { listeners.add(f); return () => { listeners.delete(f); }; },
  };
}

function defaultEnv(): TabLockEnv {
  if (typeof window === 'undefined') return {};
  const env: TabLockEnv = {};
  try { const l = (navigator as { locks?: TabLockEnv['locks'] }).locks; if (l?.request) env.locks = l; } catch { /* ingen */ }
  try { if (typeof BroadcastChannel !== 'undefined') env.channel = new BroadcastChannel('cm0102-tabs') as unknown as TabLockEnv['channel']; } catch { /* ingen */ }
  try { env.storage = localStorage; } catch { /* ingen */ }
  env.onStorage = (f) => { try { window.addEventListener('storage', (e) => f(e.key, e.newValue)); } catch { /* ingen */ } };
  return env;
}

export const tabLock = createTabLock(defaultEnv());
/** denne fane har mistet spillet til en anden fane: intet gem, ingen Continue */
export const tabInactive = () => tabLock.isInactive();
export class TabInactiveError extends Error { constructor() { super('tab-inactive'); this.name = 'TabInactiveError'; } }
