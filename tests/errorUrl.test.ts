import { afterEach, expect, it, vi } from 'vitest';

vi.mock('../src/online/rank', () => ({ rankingAvailable: () => true }));
vi.mock('../src/game/state', () => ({ previewInfo: () => null }));
vi.mock('../src/ui/lazyLoad', () => ({ handlePreloadError: vi.fn(), reloadOnce: vi.fn() }));
vi.mock('../src/ui/dbSize', () => ({ dbSizeAfterInterrupt: vi.fn(), readDbSize: () => 'normal' }));
const redis = vi.hoisted(() => ({
  incr: async () => 2, exists: async () => false, hset: vi.fn(), hincrby: vi.fn(), zadd: vi.fn(), zrange: async () => [],
}));
vi.mock('../api/_lib/redis.js', () => ({ makeRedis: () => redis }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  vi.resetModules();
});

it('en afvisning før loginlinket er læst meldes uden adressens parametre', async () => {
  vi.stubEnv('DEV', false);
  vi.stubGlobal('location', new URL('https://test.invalid/?login=synthetic-link&room=private-room'));
  vi.stubGlobal('navigator', { userAgent: 'test' });
  vi.stubGlobal('document', { documentElement: { dataset: {}, lang: 'en' } });
  vi.stubGlobal('localStorage', { getItem: () => null, removeItem: vi.fn() });
  const win = new EventTarget();
  vi.stubGlobal('window', win);
  const send = vi.fn(async (_url: string, _init: RequestInit) => new Response());
  vi.stubGlobal('fetch', send);
  const { startErrorReport } = await import('../src/online/errors');
  await startErrorReport();
  win.dispatchEvent(Object.assign(new Event('unhandledrejection'), { reason: { message: 'Internal JSON-RPC error.' } }));
  expect(send).toHaveBeenCalledOnce();
  const [url, init] = send.mock.calls[0];
  expect(url).toBe('/api/notify');
  expect(JSON.parse(String(init.body))).toMatchObject({
    op: 'error', msg: 'Error: Internal JSON-RPC error.', url: '/', stack: 'no stack: Error\n--- component stack ---\nunhandledrejection',
  });
  expect(init.referrerPolicy).toBe('no-referrer');
  expect(location.search).toContain('login=synthetic-link');
});

it.each(['/play?login=synthetic-link&room=private-room', '/play#fragment', '/play'])(
  'en ældre fanes fejlrapport gemmer kun stien fra %s', async url => {
    vi.stubEnv('KV_REST_API_URL', 'https://test.invalid');
    vi.stubEnv('KV_REST_API_TOKEN', 'test');
    const { POST } = await import('../api/notify');
    const res = await POST(new Request('https://test.invalid/api/notify', {
      method: 'POST', body: JSON.stringify({ op: 'error', msg: 'Error: probe', ver: '0.48.231', url }),
    }));
    expect(await res.json()).toEqual({ ok: true });
    expect(redis.hset).toHaveBeenCalledWith(expect.stringMatching(/^err:/), expect.objectContaining({ url: '/play', ver: '0.48.231' }));
    expect(JSON.stringify(redis.hset.mock.calls)).not.toMatch(/synthetic-link|private-room|fragment/);
  },
);
