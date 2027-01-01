import { describe, expect, it, vi, beforeEach } from 'vitest';
const h = vi.hoisted(() => {
  const m = new Map<string, string>();
  const reload = vi.fn();
  (globalThis as any).sessionStorage = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), clear: () => m.clear() };
  const replace = vi.fn();
  (globalThis as any).location = { reload, replace, href: 'https://x.test/?fbclid=1' };
  (globalThis as any).window ??= { addEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  return { reload, replace };
});
import { handlePreloadError, hardReload, lazyRetry, loadPageModule, reloadOnce, resetReloadingForTest } from '../src/ui/lazyLoad';
import { markNewGame } from '../src/online/newGameTrace';
import { endContinue, markContinue } from '../src/online/continueTrace';
import { applyUpdate } from '../src/ui/UpdateToast';
vi.mock('../src/game/save', () => ({ flushForReload: async () => true }));

// React.lazy gemmer fabrikken i _payload._result; kald den direkte
const run = (c: any) => c._payload._result() as Promise<{ default: unknown }>;
const settled = (p: Promise<unknown>) => Promise.race([p.then(() => 'done'), new Promise((r) => setTimeout(() => r('pending'), 20))]);

describe('lazyRetry', () => {
  beforeEach(() => { (globalThis as any).sessionStorage.clear(); h.reload.mockClear(); h.replace.mockClear(); resetReloadingForTest(); });
  it.each(['undervejs', 'færdig', 'oprydning'])('opdateringsknappen smider ikke en ny dag væk: %s', async mode => {
    const cleanup = Promise.withResolvers<string[]>(), cleaning = Promise.withResolvers<void>();
    let swap!: () => void;
    vi.stubGlobal('navigator', { onLine: true, serviceWorker: {
      getRegistration: async () => undefined,
      addEventListener: (_: string, fn: () => void) => { swap = fn; },
      removeEventListener() {},
    } });
    vi.stubGlobal('caches', { keys: () => { cleaning.resolve(); return cleanup.promise; }, delete: vi.fn() });
    try {
      const updating = applyUpdate(true);
      if (mode === 'oprydning') await cleaning.promise;
      markContinue('2001-12-21', true);
      if (mode !== 'undervejs') endContinue();
      if (mode === 'oprydning') cleanup.resolve(['offline']);
      else swap();
      expect(await updating).toBe(false);
      expect(h.reload).not.toHaveBeenCalled();
      expect(h.replace).not.toHaveBeenCalled();
      expect(caches.delete).not.toHaveBeenCalled();
    } finally { endContinue(); cleanup.resolve([]); vi.unstubAllGlobals(); }
  });
  it('opdateringsknappen kan stadig bruge offlinefiler uden ny aktivitet', async () => {
    vi.stubGlobal('navigator', { onLine: false });
    const keys = vi.fn();
    vi.stubGlobal('caches', { keys });
    try {
      expect(await applyUpdate(true)).toBe(true);
      expect(h.replace).toHaveBeenCalledOnce();
      expect(keys).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it.each(['offline', 'færdig dag', 'færdigt nyt spil', 'uændret'])('automatisk opdatering efter skift af service worker: %s', async mode => {
    let swap!: () => void;
    const net = { onLine: true, serviceWorker: {
      getRegistration: () => new Promise(() => {}),
      addEventListener: (_: string, fn: () => void) => { swap = fn; },
      removeEventListener() {},
    } };
    vi.stubGlobal('navigator', net);
    try {
      const updating = applyUpdate(false);
      if (mode === 'offline') net.onLine = false;
      if (mode === 'færdig dag') { markContinue('2001-12-21', true); endContinue(); }
      if (mode === 'færdigt nyt spil') { markNewGame(true, 'maximum', 'game'); markNewGame(false); }
      swap();
      expect(await updating).toBe(mode === 'uændret');
      expect(h.reload).toHaveBeenCalledTimes(mode === 'uændret' ? 1 : 0);
      expect(h.replace).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it('oprydning må ikke afregistrere eller slette offlinefiler efter Fortsæt', async () => {
    const unregister = vi.fn(), remove = vi.fn();
    const regs = Promise.withResolvers<{ unregister: typeof unregister }[]>();
    vi.stubGlobal('navigator', { serviceWorker: { getRegistrations: () => regs.promise } });
    vi.stubGlobal('caches', { keys: async () => ['offline'], delete: remove });
    try {
      expect(reloadOnce('lazyLoad')).toBe(true);
      markContinue('2001-12-21', true);
      endContinue();
      regs.resolve([{ unregister }]);
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(unregister).not.toHaveBeenCalled();
      expect(remove).not.toHaveBeenCalled();
      expect(h.replace).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it('gyldigt modul går uændret igennem', async () => {
    const C = () => null;
    expect((await run(lazyRetry(() => Promise.resolve({ default: C })))).default).toBe(C);
    expect(h.replace).not.toHaveBeenCalled();
  });
  it('kort CSS-udfald ved direkte åbning: hent kun den afviste stil igen, selv med brugt genindlæsning', async () => {
    expect(takeReloadSlot()).toBe(true);
    const retry = new EventTarget();
    const link = Object.assign(new EventTarget(), {
      href: 'https://x.test/assets/page.css', rel: 'stylesheet', isConnected: true, cloneNode: () => retry,
      replaceWith: vi.fn(() => queueMicrotask(() => retry.dispatchEvent(new Event('load')))),
    });
    const links: typeof link[] = [];
    vi.stubGlobal('document', { head: { getElementsByTagName: () => links } });
    try {
      const C = () => null;
      const load = vi.fn(async () => {
        if (links.length) return { default: C };
        links.push(link);
        await Promise.resolve();
        link.dispatchEvent(new Event('error'));
        throw new Error(`Unable to preload CSS for ${link.href}`);
      });
      expect((await run(lazyRetry(() => loadPageModule(load)))).default).toBe(C);
      expect(load).toHaveBeenCalledTimes(2);
      expect(link.replaceWith).toHaveBeenCalledExactlyOnceWith(retry);
      expect(h.replace).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it('CSS-fejltekst uden et afvist link må ikke starte modulet en gang til', async () => {
    expect(takeReloadSlot()).toBe(true);
    const load = vi.fn(async () => { throw new Error('Unable to preload CSS for https://x.test/assets/other.css'); });
    expect(await settled(run(lazyRetry(load)))).toBe('done');
    expect(load).toHaveBeenCalledOnce();
  });
  it('efter afvist forvarmning venter åbning på netop den fejlede CSS, også med en tilsyneladende gyldig sheet', async () => {
    const retry = new EventTarget();
    const link = (rel: string) => Object.assign(new EventTarget(), {
      rel, sheet: {}, isConnected: true, cloneNode: () => retry, replaceWith: vi.fn(),
    });
    const existing = link('stylesheet'), script = link('modulepreload');
    const ok = link('stylesheet'), missing = link('stylesheet');
    const links = [existing];
    vi.stubGlobal('document', { head: { getElementsByTagName: () => links } });
    try {
      const warm = loadPageModule(async () => {
        links.push(script, ok, missing);
        await Promise.resolve();
        existing.dispatchEvent(new Event('error'));
        script.dispatchEvent(new Event('error'));
        ok.dispatchEvent(new Event('load'));
        missing.dispatchEvent(new Event('error'));
        throw new Error('Unable to preload CSS for https://x.test/assets/page.css');
      });
      await expect(warm).rejects.toThrow('Unable to preload CSS');
      expect(missing.replaceWith).not.toHaveBeenCalled();
      const C = () => null;
      const load = vi.fn(async () => ({ default: C }));
      const open = run(lazyRetry(() => loadPageModule(load)));
      const concurrent = loadPageModule(load);
      expect(missing.replaceWith).toHaveBeenCalledExactlyOnceWith(retry);
      for (const other of [existing, script, ok]) expect(other.replaceWith).not.toHaveBeenCalled();
      expect(load).not.toHaveBeenCalled();
      retry.dispatchEvent(new Event('load'));
      expect((await open).default).toBe(C);
      expect((await concurrent).default).toBe(C);
      expect(h.replace).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it('kortvarig netfejl efter en genindlæsning: modulet kommer ind uden at skifte side', async () => {
    expect(takeReloadSlot()).toBe(true);
    const C = () => null;
    const load = vi.fn(async () => ({ default: C })).mockRejectedValueOnce(new TypeError('Load failed'));
    expect((await run(lazyRetry(load))).default).toBe(C);
    expect(load).toHaveBeenCalledTimes(2);
    expect(h.replace).not.toHaveBeenCalled();
  });
  it('Vites preloadError ved forvarmning og åbning bruger ikke sidens eneste genindlæsning før et modulgenforsøg', async () => {
    const C = () => null;
    let attempts = 0;
    const load = () => loadPageModule(async () => {
      if (++attempts === 3) return { default: C };
      const event = new Event('vite:preloadError', { cancelable: true });
      handlePreloadError(event);
      if (event.defaultPrevented) return undefined;
      throw new TypeError('Failed to fetch dynamically imported module');
    });
    await expect(load()).rejects.toThrow('Failed to fetch');
    expect((await run(lazyRetry(load))).default).toBe(C);
    expect(h.replace).not.toHaveBeenCalled();
    const later = new Event('vite:preloadError', { cancelable: true });
    handlePreloadError(later);
    expect(later.defaultPrevented).toBe(true);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(h.replace).toHaveBeenCalledTimes(1);
  });
  it('et helt Fortsæt under genforsøget blokerer også efterfølgende automatisk genindlæsning', async () => {
    const load = vi.fn(async () => {
      markContinue('2001-12-21', true);
      endContinue();
      throw new TypeError('Load failed');
    }).mockRejectedValueOnce(new TypeError('Load failed'));
    expect(await settled(run(lazyRetry(load)))).toBe('done');
    expect(load).toHaveBeenCalledTimes(2);
    expect(h.replace).not.toHaveBeenCalled();
    expect(takeReloadSlot()).toBe(true);
  });
  it('en fejl inde i modulet må ikke køre det en ekstra gang', async () => {
    expect(takeReloadSlot()).toBe(true);
    const load = vi.fn(async () => { throw new TypeError('bad init'); });
    expect(await settled(run(lazyRetry(load)))).toBe('done');
    expect(load).toHaveBeenCalledTimes(1);
  });
  it('en fejl i en dynamisk import må ikke smide en igangværende Fortsæt væk', () => {
    markContinue('2001-12-21', true);
    try { expect(reloadOnce('preloadError')).toBe(false); }
    finally { endContinue(); }
    expect(takeReloadSlot()).toBe(true);
  });
  it('bevarer offlinefilerne og næste forsøg, når nettet er væk', async () => {
    const keys = vi.fn().mockResolvedValue(['pages']);
    vi.stubGlobal('navigator', { onLine: false });
    vi.stubGlobal('caches', { keys, delete: vi.fn() });
    try {
      expect(reloadOnce('preloadError')).toBe(false);
      expect(typeof (await run(lazyRetry(() => Promise.reject(new TypeError('Load failed'))))).default).toBe('function');
      expect(h.replace).not.toHaveBeenCalled();
      expect(keys).not.toHaveBeenCalled();
      expect(takeReloadSlot()).toBe(true);
    } finally { vi.unstubAllGlobals(); }
  });
  it.each(['lazyLoad', 'preloadError', 'staleImport', 'loadFailedButton'])('modulfejl (%s): forny siden uden at slette databasens reservekopi', async reason => {
    const stored = new Set(['pages', 'big-data', 'workbox-precache-v2-test']);
    const unregister = vi.fn(async () => true);
    vi.stubGlobal('navigator', { onLine: true, serviceWorker: { getRegistrations: async () => [{ unregister }] } });
    vi.stubGlobal('caches', { keys: async () => [...stored], delete: async (key: string) => stored.delete(key) });
    try {
      expect(reason === 'loadFailedButton' ? hardReload(reason, true) : reloadOnce(reason)).toBe(true);
      await vi.waitFor(() => expect(h.replace).toHaveBeenCalledOnce());
      expect(unregister).toHaveBeenCalledOnce();
      expect([...stored]).toEqual(['big-data']);
    } finally { vi.unstubAllGlobals(); }
  });
  it('en forsinket oprydning efter tidsgrænsen må ikke navigere en gang til', async () => {
    vi.useFakeTimers();
    const pending = Promise.withResolvers<string[]>();
    vi.stubGlobal('caches', { keys: () => pending.promise });
    try {
      expect(reloadOnce('lazyLoad')).toBe(true);
      await vi.advanceTimersByTimeAsync(2600);
      expect(h.replace).toHaveBeenCalledTimes(1);
      pending.resolve([]);
      await vi.advanceTimersByTimeAsync(0);
      expect(h.replace).toHaveBeenCalledTimes(1);
    } finally { vi.useRealTimers(); vi.unstubAllGlobals(); }
  });
  it('viser genindlæs-knappen, hvis nettet forsvinder under et automatisk forsøg', async () => {
    const pending = Promise.withResolvers<string[]>();
    const net = { onLine: true };
    vi.stubGlobal('navigator', net);
    vi.stubGlobal('caches', { keys: () => pending.promise });
    try {
      const start = run(lazyRetry(() => Promise.reject(new TypeError('Load failed'))));
      await Promise.resolve();
      net.onLine = false;
      pending.resolve([]);
      expect(await settled(start)).toBe('done');
      expect(h.replace).not.toHaveBeenCalled();
    } finally { vi.unstubAllGlobals(); }
  });
  it('undefined: genindlæser én gang og venter', async () => {
    expect(await settled(run(lazyRetry(() => Promise.resolve(undefined))))).toBe('pending');
    await new Promise((r) => setTimeout(r, 30));
    expect(String(h.replace.mock.calls[0]?.[0])).toMatch(/_r=\d+/);
    expect(h.replace).toHaveBeenCalledTimes(1);
  });
  it('afvist import: genindlæser én gang; derefter fejlskærm (ingen løkke)', async () => {
    const bad = () => Promise.reject(new Error('Failed to fetch dynamically imported module'));
    expect(await settled(run(lazyRetry(bad)))).toBe('pending');
    expect(h.replace).toHaveBeenCalledTimes(1);
    await new Promise((r) => setTimeout(r, 30));
    resetReloadingForTest();
    const m = await run(lazyRetry(bad));
    expect(typeof m.default).toBe('function');
    expect(h.replace).toHaveBeenCalledTimes(1);
    expect(reloadOnce()).toBe(false);
  });
  it('undefined efter genindlæsning giver fejlskærm', async () => {
    reloadOnce(); resetReloadingForTest();
    const m = await run(lazyRetry(() => Promise.resolve(undefined)));
    expect(typeof m.default).toBe('function');
  });
  it('under et nyt spils oprettelse: ingen automatisk genindlæsning – fejlskærm i stedet', async () => {
    markNewGame(true, 'maximum', 'preview');
    try {
      expect(reloadOnce('preloadError')).toBe(false);
      expect(hardReload('auto', false)).toBe(false);
      const m = await run(lazyRetry(() => Promise.reject(new Error('Failed to fetch dynamically imported module'))));
      expect(typeof m.default).toBe('function');
      await new Promise((r) => setTimeout(r, 30));
      expect(h.replace).not.toHaveBeenCalled();
      expect(h.reload).not.toHaveBeenCalled();
    } finally { markNewGame(false); }
  });
});

import { takeReloadSlot } from "../src/ui/lazyLoad";
describe("takeReloadSlot (spærren mod genindlæsningsløkker)", () => {
  it("giver kun én plads pr. minut", () => {
    (globalThis as any).sessionStorage.clear();
    expect(takeReloadSlot()).toBe(true);
    expect(takeReloadSlot()).toBe(false);
  });
});
