import { describe, expect, it, vi, beforeEach } from 'vitest';
import { checkDue, CHECK_GAP_MS, isNewerBuild, newBuildAvailable, recentlyConfirmedUpdate, remoteVersionSeen, resetCheckForTest } from '../src/ui/versionCheck';

const ok = (sha: string) => (async () => ({ ok: true, json: async () => ({ sha }) })) as unknown as typeof fetch;

describe('versionstjek', () => {
  beforeEach(() => resetCheckForTest());
  it.each([true, false])('et ældre svar må ikke omstøde det nyere opslag (ny version: %s)', async newer => {
    const late = Promise.withResolvers<Response>();
    const build = (changed: boolean) => Response.json(changed ? { sha: 'ny', version: '999.0.2' } : { sha: 'her', version: '999.0.1' });
    const older = newBuildAvailable(true, 'her', () => late.promise);
    expect(await newBuildAvailable(true, 'her', async () => build(newer))).toBe(newer);
    late.resolve(build(!newer));
    expect(await older).toBe(newer);
    expect(remoteVersionSeen()).toBe(newer ? '999.0.2' : '999.0.1');
    expect(recentlyConfirmedUpdate()).toBe(newer);
  });
  it.each(['fetch', 'json'])('tavst %s må ikke udløse en sen genindlæsning eller ændre versionsnummeret', async phase => {
    vi.useFakeTimers();
    const late = Promise.withResolvers<void>();
    let signal: AbortSignal | undefined;
    try {
      const request = newBuildAvailable(true, 'her', async (_, init) => {
        signal = init?.signal ?? undefined;
        if (phase === 'fetch') await late.promise;
        return { ok: true, json: async () => { await late.promise; return { sha: 'sen', version: '999.0.1' }; } } as Response;
      });
      await vi.advanceTimersByTimeAsync(5001);
      expect(await Promise.race([request, Promise.resolve('venter')])).toBe(false);
      expect(signal?.aborted).toBe(true);
      late.resolve();
      await vi.advanceTimersByTimeAsync(0);
      expect(remoteVersionSeen()).toBe('');
      expect(recentlyConfirmedUpdate()).toBe(false);
      expect(await newBuildAvailable(true, 'her', ok('ny'))).toBe(true);
    } finally { late.resolve(); vi.useRealTimers(); }
  });
  it('et mislykket ekstra opslag må ikke skygge for et gyldigt svar', async () => {
    const late = Promise.withResolvers<Response>();
    const first = newBuildAvailable(false, 'her', () => late.promise);
    expect(await newBuildAvailable(true, 'her', async () => new Response(null, { status: 503 }))).toBe(false);
    late.resolve(Response.json({ sha: 'ny', version: '999.0.2' }));
    expect(await first).toBe(true);
    expect(recentlyConfirmedUpdate()).toBe(true);
    expect(await newBuildAvailable(true, 'her', ok('nyere'))).toBe(true);
    expect(remoteVersionSeen()).toBe('');
  });
  it('isNewerBuild: kun når begge sha er kendt og forskellige', () => {
    expect(isNewerBuild('a', 'b')).toBe(true);
    expect(isNewerBuild('a', 'a')).toBe(false);
    expect(isNewerBuild('', 'b')).toBe(false);
    expect(isNewerBuild('a', '')).toBe(false);
    expect(isNewerBuild('a', undefined)).toBe(false);
  });
  it('checkDue: højst hver 10. minut', () => {
    expect(checkDue(1000, 0)).toBe(true);
    expect(checkDue(1000 + CHECK_GAP_MS - 1, 1000)).toBe(false);
    expect(checkDue(1000 + CHECK_GAP_MS, 1000)).toBe(true);
  });
  it('henter build.json uden cache og er spærret mellem kald', async () => {
    const f = vi.fn(ok('new'));
    expect(await newBuildAvailable(false, 'old', f as unknown as typeof fetch)).toBe(true);
    expect((f.mock.calls[0] as unknown[])[1]).toMatchObject({ cache: 'no-store' });
    expect(await newBuildAvailable(false, 'old', f as unknown as typeof fetch)).toBe(false); // spærret
    expect(f).toHaveBeenCalledTimes(1);
    expect(await newBuildAvailable(true, 'old', f as unknown as typeof fetch)).toBe(true); // force
  });
  it('samme spillerversion med ny sha giver ingen besked (5/12: reload-løkke ved flere udgivelser om dagen)', async () => {
    const { APP_VERSION } = await import('../src/version');
    const f = (async () => ({ ok: true, json: async () => ({ sha: 'ny', version: APP_VERSION }) })) as unknown as typeof fetch;
    expect(await newBuildAvailable(true, 'gammel', f)).toBe(false);
    const g = (async () => ({ ok: true, json: async () => ({ sha: 'ny', version: '999.0.0' }) })) as unknown as typeof fetch;
    expect(await newBuildAvailable(true, 'gammel', g)).toBe(true);
  });
  it('samme sha, fejl og tom kørende sha giver false', async () => {
    expect(await newBuildAvailable(true, 'x', ok('x'))).toBe(false);
    expect(await newBuildAvailable(true, 'x', (async () => { throw new Error('offline'); }) as unknown as typeof fetch)).toBe(false);
    const f = vi.fn();
    expect(await newBuildAvailable(true, '', f as unknown as typeof fetch)).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });
  it('kun en frisk, bekræftet anden version kan erstatte beskedens ekstra opslag', async () => {
    const remote = (async () => ({ ok: true, json: async () => ({ sha: 'ny', version: '999.0.1' }) })) as unknown as typeof fetch;
    await newBuildAvailable(true, 'gammel', remote);
    expect(recentlyConfirmedUpdate()).toBe(true);
    expect(recentlyConfirmedUpdate(Date.now() + 30_000)).toBe(false);
    await newBuildAvailable(true, 'gammel', ok('ny'));
    expect(recentlyConfirmedUpdate()).toBe(false);
    await newBuildAvailable(true, 'ny', remote);
    expect(recentlyConfirmedUpdate()).toBe(false);
  });
});

describe('patch-version', () => {
  it('ny patch-version (0.48.0 → 0.48.1) giver besked og huskes pr. version', async () => {
    resetCheckForTest();
    const f = (async () => ({ ok: true, json: async () => ({ sha: 'ny', version: '999.0.1' }) })) as unknown as typeof fetch;
    expect(await newBuildAvailable(true, 'gammel', f)).toBe(true);
    expect(remoteVersionSeen()).toBe('999.0.1');
  });
});
