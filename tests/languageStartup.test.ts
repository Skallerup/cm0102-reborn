import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.doUnmock('../src/i18n/da');
  vi.doUnmock('../src/i18n/boardPack');
  vi.resetModules();
});

it('kun sprogfilens egen Vite-fejl må springe genindlæsningen over', async () => {
  const start = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  const second = Promise.withResolvers<void>();
  vi.doMock('../src/i18n/boardPack', () => ({ loadBoardPack: (lang: string) => {
    if (lang === 'sv') return second.promise;
    start.resolve();
    return release.promise;
  }, boardPack: () => false }));
  vi.doMock('../src/i18n/da', () => ({ da: {} }));
  const replace = vi.fn();
  vi.stubGlobal('location', { href: 'https://x.test/', replace });
  vi.stubGlobal('sessionStorage', { getItem: () => null, setItem: vi.fn() });
  const { ensureLang } = await import('../src/i18n');
  const { handlePreloadError } = await import('../src/ui/lazyLoad');
  vi.useFakeTimers();
  const first = ensureLang('da');
  const other = ensureLang('sv');
  await start.promise;
  await vi.advanceTimersByTimeAsync(5001);
  await first;
  await other;
  const event = () => Object.assign(new Event('vite:preloadError', { cancelable: true }), { payload: new TypeError('Load failed') });
  const language = event();
  handlePreloadError(language);
  expect(language.defaultPrevented).toBe(false);
  release.reject(language.payload);
  await vi.advanceTimersByTimeAsync(0);
  expect(replace).not.toHaveBeenCalled();
  handlePreloadError(event());
  await vi.advanceTimersByTimeAsync(0);
  expect(replace).toHaveBeenCalledOnce();
  second.resolve();
});

it('en forsinket ordbog må ikke ændre et nyt sprogvalg og kan bruges senere', async () => {
  const release = Promise.withResolvers<void>();
  const started = Promise.withResolvers<void>();
  vi.doMock('../src/i18n/boardPack', () => ({ loadBoardPack: async () => {}, boardPack: () => true }));
  vi.doMock('../src/i18n/da', async () => {
    started.resolve();
    await release.promise;
    return { da: { 'land.play': 'Spil nu' } };
  });
  vi.stubGlobal('window', new EventTarget());
  const changed = vi.fn();
  window.addEventListener('cm-lang', changed);
  const { getLang, setLang, t, languageReady } = await import('../src/i18n');
  vi.useFakeTimers();
  try {
    setLang('da');
    await started.promise;
    setLang('en');
    await vi.advanceTimersByTimeAsync(5001);
    release.resolve();
    await vi.dynamicImportSettled();
    expect(getLang()).toBe('en');
    expect(changed).not.toHaveBeenCalled();
    setLang('da');
    expect(languageReady()).toBe(true);
    expect(t('land.play')).toBe('Spil nu');
  } finally { release.resolve(); }
});

it.each(['ordbog', 'bestyrelse'])('tavs %s må ikke blokere første side eller næste dag', async phase => {
  const release = Promise.withResolvers<void>();
  const started = Promise.withResolvers<void>();
  let ready = false;
  const board = vi.fn(async () => { if (phase === 'bestyrelse') { started.resolve(); await release.promise; } ready = true; });
  vi.doMock('../src/i18n/boardPack', () => ({ loadBoardPack: board, boardPack: () => ready }));
  vi.doMock('../src/i18n/da', async () => {
    if (phase === 'ordbog') { started.resolve(); await release.promise; }
    return { da: { 'land.play': 'Spil nu' } };
  });
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'cm0102.lang' ? 'da' : null });
  vi.stubGlobal('window', new EventTarget());
  const changed = vi.fn();
  window.addEventListener('cm-lang', changed);
  const { ensureLang, getLang, t, loadingLanguage } = await import('../src/i18n');
  vi.useFakeTimers();
  try {
    const first = ensureLang(getLang());
    await started.promise;
    await vi.advanceTimersByTimeAsync(5001);
    expect(await Promise.race([first, Promise.resolve('venter')])).toBeUndefined();
    expect(getLang()).toBe('da');
    expect(loadingLanguage()).toBe(true);
    expect(t('land.play')).toBe(phase === 'ordbog' ? 'Play free now' : 'Spil nu');
    const next = ensureLang('da');
    await vi.advanceTimersByTimeAsync(0);
    expect(await Promise.race([next, Promise.resolve('venter')])).toBeUndefined();
    expect(board).toHaveBeenCalledOnce();
    release.resolve();
    await vi.dynamicImportSettled();
    expect(t('land.play')).toBe('Spil nu');
    expect(loadingLanguage()).toBe(false);
    expect(changed).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  } finally { release.resolve(); }
});
