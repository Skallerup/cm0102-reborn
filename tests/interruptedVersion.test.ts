import { afterEach, expect, it, vi } from 'vitest';

vi.mock('../src/ui/dbSize', () => ({ dbSizeAfterInterrupt: vi.fn(), readDbSize: () => 'normal' }));
vi.mock('../src/ui/lazyLoad', () => ({ handlePreloadError: vi.fn(), reloadOnce: vi.fn() }));
vi.mock('../src/game/state', () => ({ previewInfo: () => null }));
vi.mock('../src/online/rank', () => ({ rankingAvailable: () => true }));
vi.mock('../src/version', () => ({ APP_VERSION: '0.48.999' }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

it.each(['0.48.201', undefined, 'invalid'])('en genstart tilskriver afbrydelser den oprindelige version (%s)', async version => {
  const t0 = Date.now() - 60_000;
  const storage = new Map([
    ['cm0102.running', JSON.stringify({ t0, version, from: '2001-08-01', at: '2001-08-01', days: 0, hidden: 0, ua: 'ios' })],
    ['cm0102.creating', String(t0)],
    ['cm0102.creating.trace', JSON.stringify({ t0, version, hidden: [], steps: [], kind: 'preview' })],
  ]);
  vi.stubGlobal('localStorage', { getItem: (k: string) => storage.get(k) ?? null, removeItem: (k: string) => storage.delete(k) });
  vi.stubGlobal('window', { addEventListener: vi.fn() });
  vi.stubGlobal('document', { documentElement: { dataset: {}, lang: 'en' } });
  vi.stubGlobal('navigator', { userAgent: 'test' });
  vi.stubGlobal('location', { pathname: '/', search: '' });
  const reports: { msg: string; ver: string }[] = [];
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => { reports.push(JSON.parse(String(init.body))); });
  vi.stubEnv('DEV', false);
  const { startErrorReport, reportError } = await import('../src/online/errors');
  await startErrorReport();
  reportError(new Error('Current page'));
  const expected = version === '0.48.201' ? version : 'unknown';
  expect(reports.map(r => [r.msg.split(': ')[1], r.ver])).toEqual([
    ['NewGameInterrupted', expected], ['ContinueInterrupted', expected], ['Current page', '0.48.999'],
  ]);
});
