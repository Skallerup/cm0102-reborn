import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cloudSaves, cloudSavesAll, deleteAccount, deleteCloudSave, downloadCloudSave, getAccount, logout, uploadCloudSave } from '../src/online/account';

const upload = vi.hoisted(() => vi.fn());
vi.mock('@vercel/blob/client', () => ({ upload }));

const row = { id: 'a', club: 'C', manager: 'M', date: '2001-10-07', saved: '2026-12-22T01:00:00Z', url: '/test.gz' };
const saves = [row, { ...row, id: 'a~prev', prev: true }];
let sid: string;
beforeEach(() => {
  upload.mockReset();
  sid = 'first';
  vi.stubGlobal('localStorage', {
    getItem: () => sid ? JSON.stringify({ sid }) : null,
    removeItem: () => { sid = ''; },
  });
  vi.stubGlobal('window', new EventTarget());
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it.each(['slet', 'hent', 'backup', 'undervejs'])('en gammel skyliste må ikke bruges efter kontoskift: %s', async mode => {
  vi.stubGlobal('fetch', async () => Response.json({ saves }));
  const [main, prev] = await cloudSavesAll();
  const fetch = vi.fn(async () => {
    sid = 'second';
    return Response.json({ ok: true });
  });
  vi.stubGlobal('fetch', fetch);
  if (mode !== 'undervejs') sid = 'second';
  const result = mode === 'slet' ? deleteCloudSave(main) : downloadCloudSave(mode === 'backup' ? prev : main);
  await expect(result).rejects.toThrow('account changed');
  expect(fetch).toHaveBeenCalledTimes(mode === 'undervejs' ? 1 : 0);
});

it('sletning er bundet til den viste konto og kræver en kvittering', async () => {
  vi.stubGlobal('fetch', async () => Response.json({ saves }));
  const [main] = await cloudSaves();
  const fetch = vi.fn().mockResolvedValueOnce(new Response('<html>')).mockResolvedValueOnce(Response.json({ ok: true }));
  vi.stubGlobal('fetch', fetch);
  await expect(deleteCloudSave(main)).rejects.toThrow('cloud delete not confirmed');
  await deleteCloudSave(main);
  expect(fetch).toHaveBeenLastCalledWith('/api/account?op=save-delete',
    expect.objectContaining({ body: JSON.stringify({ id: main.id, listedUrl: main.url }), headers: expect.objectContaining({ authorization: 'Bearer first' }) }));
});

it.each(['fetch', 'json'])('tavst %s ved sletning frigiver dialogen uden nyt sletteforsøg', async phase => {
  vi.useFakeTimers();
  vi.stubGlobal('fetch', async () => Response.json({ saves }));
  const [main] = await cloudSaves();
  const late = Promise.withResolvers<void>();
  const fetch = vi.fn(async () => {
    if (phase === 'fetch') await late.promise;
    return { status: 401, ok: false, json: async () => { await late.promise; return {}; } };
  });
  vi.stubGlobal('fetch', fetch);
  const done = deleteCloudSave(main).catch(e => e.message);
  await vi.advanceTimersByTimeAsync(15_001);
  const result = await Promise.race([done, Promise.resolve('venter')]);
  late.resolve();
  await vi.advanceTimersByTimeAsync(0);
  expect(result).toBe('account timeout');
  expect(fetch).toHaveBeenCalledOnce();
  expect(getAccount()?.sid).toBe('first');
  expect(vi.getTimerCount()).toBe(0);
});

it.each(['fetch', 'json'])('tavst %s i skylisten må ikke blokere listen med lokale gem', async phase => {
  vi.useFakeTimers();
  const late = Promise.withResolvers<void>();
  let signal: AbortSignal | undefined;
  vi.stubGlobal('fetch', async (_: string, init: RequestInit) => {
    signal = init.signal ?? undefined;
    if (phase === 'fetch') await late.promise;
    return { status: 401, ok: false, json: async () => { await late.promise; return {}; } };
  });
  const list = Promise.all([Promise.resolve([row]), cloudSaves().catch(() => [])]);
  await vi.advanceTimersByTimeAsync(10_001);
  expect(await Promise.race([list, Promise.resolve('venter')])).toEqual([[row], []]);
  expect(signal?.aborted).toBe(true);
  late.resolve();
  await vi.advanceTimersByTimeAsync(0);
  expect(getAccount()?.sid).toBe('first');
  vi.stubGlobal('fetch', async () => Response.json({ saves }));
  expect(await cloudSaves()).toEqual([row]);
  expect(await cloudSavesAll()).toEqual(saves);
  expect(vi.getTimerCount()).toBe(0);
});

it.each([200, 401])('et sent svar (%i) til en gammel session må hverken vise dens spil eller logge den nye ud', async status => {
  const late = Promise.withResolvers<Response>();
  vi.stubGlobal('fetch', () => late.promise);
  const list = cloudSavesAll().catch(() => []);
  sid = 'second';
  late.resolve(Response.json({ saves }, { status }));
  expect(await list).toEqual([]);
  expect(getAccount()?.sid).toBe('second');
});

it('afviser en ulæselig liste, så gendannelse kan bruge den lokale backup', async () => {
  vi.stubGlobal('fetch', async () => new Response('{'));
  await expect(cloudSavesAll()).rejects.toThrow();
});

it('en aktuel 401 logger ud, og uden konto bruges nettet ikke', async () => {
  const fetch = vi.fn(async () => new Response(null, { status: 401 }));
  vi.stubGlobal('fetch', fetch);
  await expect(cloudSaves()).rejects.toThrow();
  expect(getAccount()).toBeNull();
  expect(await cloudSaves()).toEqual([]);
  expect(fetch).toHaveBeenCalledOnce();
});

it.each(['me', 'upload'])('kontoskift under %s stopper inden næste trin i uploaden', async phase => {
  sid = phase;
  const fetch = vi.fn(async () => {
    if (phase === 'me') sid = 'second';
    return Response.json({ uid: 'original' });
  });
  vi.stubGlobal('fetch', fetch);
  upload.mockImplementation(async () => { sid = 'second'; return { url: '/test.gz' }; });
  await expect(uploadCloudSave(row, new Blob(['A']))).rejects.toThrow();
  expect(fetch).toHaveBeenCalledOnce();
  expect(upload).toHaveBeenCalledTimes(phase === 'me' ? 0 : 1);
});

it('samme konto bruger sit eget upload og registrerer det én gang', async () => {
  sid = 'stabil';
  const fetch = vi.fn(async (url: string) => Response.json(url.endsWith('op=me') ? { uid: 'original' } : { ok: true }));
  vi.stubGlobal('fetch', fetch);
  upload.mockResolvedValue({ url: '/test.gz' });
  await uploadCloudSave(row, new Blob(['A']));
  expect(upload).toHaveBeenCalledWith('saves/original/a.json.gz', expect.any(Blob),
    expect.objectContaining({ clientPayload: JSON.stringify({ sid }) }));
  expect(fetch).toHaveBeenCalledTimes(2);
  expect(fetch).toHaveBeenLastCalledWith('/api/account?op=save-commit',
    expect.objectContaining({ headers: expect.objectContaining({ authorization: 'Bearer stabil' }) }));
});

it.each(['upload', 'fetch', 'json'])('tavs %s må ikke holde næste skygem tilbage eller behandle et sent svar', async phase => {
  vi.useFakeTimers();
  sid = `stall-${phase}`;
  const late = Promise.withResolvers<void>();
  const commits: string[] = [];
  vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
    if (url.endsWith('op=me')) return Response.json({ uid: 'original' });
    const file = JSON.parse(init.body as string).url;
    commits.push(file);
    if (file === '/B') return Response.json({ ok: true });
    if (phase === 'fetch') await late.promise;
    return { status: 401, ok: false, json: async () => { await late.promise; return {}; } };
  });
  upload.mockImplementationOnce(async () => {
    if (phase === 'upload') await late.promise;
    return { url: '/A' };
  }).mockResolvedValueOnce({ url: '/B' });
  const first = uploadCloudSave(row, new Blob(['A'])).then(() => 'ok', () => 'error');
  await vi.advanceTimersByTimeAsync(60_001);
  const result = await Promise.race([first, Promise.resolve('venter')]);
  await uploadCloudSave(row, new Blob(['B']));
  late.resolve();
  await vi.advanceTimersByTimeAsync(0);
  expect(result).toBe('error');
  expect(commits).toEqual(phase === 'upload' ? ['/B'] : ['/A', '/B']);
  expect(getAccount()?.sid).toBe(sid);
  expect(vi.getTimerCount()).toBe(0);
});

it.each([true, false])('kun nye bytes forlænger en langsom upload (fremgang: %s)', async moves => {
  vi.useFakeTimers();
  sid = `slow-${moves}`;
  const late = Promise.withResolvers<{ url: string }>();
  vi.stubGlobal('fetch', async (url: string) => Response.json(url.endsWith('op=me') ? { uid: 'original' } : { ok: true }));
  upload.mockReturnValue(late.promise);
  const result = uploadCloudSave(row, new Blob(['ABC'])).then(() => 'ok', () => 'error');
  await vi.advanceTimersByTimeAsync(40_000);
  const options = upload.mock.calls[0][2];
  options.onUploadProgress({ loaded: 1 });
  await vi.advanceTimersByTimeAsync(40_000);
  options.onUploadProgress({ loaded: moves ? 2 : 1 });
  await vi.advanceTimersByTimeAsync(30_000);
  late.resolve({ url: '/slow' });
  expect(await result).toBe(moves ? 'ok' : 'error');
  expect(options.abortSignal.aborted).toBe(!moves);
  options.onUploadProgress({ loaded: 3 });
  expect(vi.getTimerCount()).toBe(0);
});

it.each(['{', '{"ok":false}', '<html>offline</html>'])('et ubekræftet skygem må ikke meldes gemt (%#)', async body => {
  sid = 'ukvitteret';
  vi.stubGlobal('fetch', async (url: string) => url.endsWith('op=me') ? Response.json({ uid: 'original' }) : new Response(body));
  upload.mockResolvedValue({ url: '/test.gz' });
  await expect(uploadCloudSave(row, new Blob(['A']))).rejects.toThrow();
  expect(upload).toHaveBeenCalledOnce();
});

it.each([logout, deleteAccount])('et gammelt svar fra %s må ikke rydde den næste session i en anden fane', async leave => {
  const late = Promise.withResolvers<Response>();
  vi.stubGlobal('fetch', () => late.promise);
  const leaving = leave().catch(() => {});
  sid = 'second';
  late.resolve(Response.json({ ok: true }));
  await leaving;
  expect(getAccount()?.sid).toBe('second');
});

it('udlogning virker stadig lokalt uden net', async () => {
  vi.stubGlobal('fetch', async () => { throw new Error('offline'); });
  await logout();
  expect(getAccount()).toBeNull();
});
