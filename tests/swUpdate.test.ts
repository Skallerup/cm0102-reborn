import { describe, expect, it, vi, beforeEach } from 'vitest';
import { runUpdate, verifyAfterReload, TRY_KEY, type RegLike, type SwLike, type WorkerLike } from '../src/ui/swUpdate';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  (globalThis as unknown as { sessionStorage: unknown }).sessionStorage = {
    getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
  };
});

function mkSw(reg: RegLike | undefined) {
  const ls: Array<() => void> = [];
  const sw: SwLike = {
    getRegistration: async () => reg,
    addEventListener: (_t, fn) => { ls.push(fn); },
    removeEventListener: (_t, fn) => { const i = ls.indexOf(fn); if (i >= 0) ls.splice(i, 1); },
  };
  return { sw, fire: () => ls.slice().forEach((f) => f()) };
}
function mkWorker() {
  const ls: Array<() => void> = [];
  return { state: 'installing', postMessage: (_m: unknown) => {}, addEventListener: (_t: 'statechange', fn: () => void) => { ls.push(fn); }, fire() { ls.forEach((f) => f()); } } as WorkerLike & { fire(): void };
}

describe('runUpdate', () => {
  it('en selvaktiverende opdatering kan hentes under gemmet, men må først genindlæse bagefter', async () => {
    let finish!: (ok: boolean) => void;
    const saving = new Promise<boolean>(r => { finish = r; });
    const update = vi.fn(() => new Promise<void>(() => {}));
    const m = mkSw({ waiting:null, installing:null, update });
    const hard = vi.fn(() => true), reload = vi.fn();
    const p = runUpdate(m.sw, hard, reload, 1500, saving);
    await vi.waitFor(() => expect(update).toHaveBeenCalledOnce());
    m.fire();
    expect(reload).not.toHaveBeenCalled();
    finish(true);
    expect(await p).toBe(true);
    expect(reload).toHaveBeenCalledOnce();
    expect(hard).not.toHaveBeenCalled();
  });
  it('uden et sikkert gem må hverken almindelig eller hård genindlæsning ske', async () => {
    const hard = vi.fn(() => true), reload = vi.fn();
    expect(await runUpdate(undefined, hard, reload, 20, Promise.resolve(false))).toBe(false);
    expect(hard).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(store.has(TRY_KEY)).toBe(false);
  });
  it.each([true, false])('et controllerskift under oprydning giver ikke dobbelt genindlæsning (gennemført: %s)', async ok => {
    const m = mkSw(undefined);
    const reload = vi.fn();
    const hard = vi.fn(async () => { m.fire(); return ok; });
    expect(await runUpdate(m.sw, hard, reload, 100)).toBe(ok);
    expect(hard).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
    expect(store.has(TRY_KEY)).toBe(ok);
  });
  it.each([true, false])('genindlæs ikke, hvis Fortsæt begyndte mens gemmet ventede (skiftet: %s)', async swapped => {
    const m = mkSw(undefined);
    const hard = vi.fn(() => true), reload = vi.fn();
    const saved = Promise.withResolvers<boolean>();
    let running = false;
    const result = runUpdate(m.sw, hard, reload, 100, saved.promise, () => !running);
    if (swapped) m.fire();
    running = true;
    saved.resolve(true);
    expect(await result).toBe(false);
    expect(hard).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
    expect(store.has(TRY_KEY)).toBe(false);
  });
  it('tjekker igen efter aktivering af en ventende service worker', async () => {
    const w = mkWorker();
    const m = mkSw({ waiting: w, installing: null, update: async () => {} });
    const hard = vi.fn(() => true), reload = vi.fn();
    let running = false;
    w.postMessage = () => { running = true; m.fire(); };
    expect(await runUpdate(m.sw, hard, reload, 100, Promise.resolve(true), () => !running)).toBe(false);
    expect(reload).not.toHaveBeenCalled();
    expect(store.has(TRY_KEY)).toBe(false);
  });
  it('også en fastlåst getRegistration har en tidsgrænse', async () => {
    const m = mkSw(undefined);
    m.sw.getRegistration = () => new Promise(() => {});
    const hard = vi.fn(() => true);
    expect(await runUpdate(m.sw, hard, vi.fn(), 30)).toBe(true);
    expect(hard).toHaveBeenCalledOnce();
  });
  it('update() → installing → waiting → SKIP_WAITING → controllerchange → almindelig reload', async () => {
    const w = mkWorker();
    const reg: RegLike = { waiting: null, installing: null, update: async () => { reg.installing = w; setTimeout(() => { w.state = 'installed'; reg.waiting = w; w.fire(); }, 5); } };
    const m = mkSw(reg);
    const msg = vi.fn(() => { setTimeout(m.fire, 5); });
    w.postMessage = msg;
    const hard = vi.fn(() => true), reload = vi.fn();
    expect(await runUpdate(m.sw, hard, reload, 1000)).toBe(true);
    expect(msg).toHaveBeenCalledWith({ type: 'SKIP_WAITING' });
    expect(reload).toHaveBeenCalledTimes(1);
    expect(hard).not.toHaveBeenCalled();
    expect(store.get(TRY_KEY)).toBe('1');
  });
  it('ingen ny SW inden timeout → hård nødudgang', async () => {
    const reg: RegLike = { waiting: null, installing: null, update: async () => {} };
    const hard = vi.fn(() => true), reload = vi.fn();
    await runUpdate(mkSw(reg).sw, hard, reload, 30);
    expect(hard).toHaveBeenCalledTimes(1);
    expect(reload).not.toHaveBeenCalled();
  });
  it('ingen registrering → hård nødudgang', async () => {
    const hard = vi.fn(() => true);
    await runUpdate(mkSw(undefined).sw, hard, vi.fn(), 30);
    expect(hard).toHaveBeenCalled();
  });
});

describe('verifyAfterReload', () => {
  it('uden forsøg: intet. Med forsøg og stadig gammel: hård én gang. Derefter ingen løkke', async () => {
    const hard = vi.fn(() => true);
    expect(await verifyAfterReload(async () => true, hard)).toBe(false);
    store.set(TRY_KEY, '1');
    expect(await verifyAfterReload(async () => false, hard)).toBe(false);
    store.set(TRY_KEY, '1');
    expect(await verifyAfterReload(async () => true, hard)).toBe(true);
    store.set(TRY_KEY, '1');
    expect(await verifyAfterReload(async () => true, hard)).toBe(false);
    expect(hard).toHaveBeenCalledTimes(1);
  });
});

describe('autoaktivering (skipWaiting)', () => {
  it('vite.config aktiverer en ny service worker selv', async () => {
    const { readFileSync } = await import('node:fs');
    const cfg = readFileSync('vite.config.ts', 'utf8');
    expect(cfg).toMatch(/skipWaiting:\s*true/);
    expect(cfg).toMatch(/clientsClaim:\s*true/);
    expect(cfg).toMatch(/cleanupOutdatedCaches:\s*true/);
  });
});
