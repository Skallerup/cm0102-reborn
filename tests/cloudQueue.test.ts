import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { SaveMeta } from '../src/game/save';

const stubs = vi.hoisted(() => ({
  sid: 'a', upload: vi.fn(), conflict: vi.fn(), saveGame: vi.fn(), clearConflict: vi.fn(),
  enqueue: null as unknown as (meta: SaveMeta, blob: Blob, force: boolean, target?: (sid: string) => boolean, receipt?: (ok: boolean) => void) => boolean,
}));
vi.mock('../src/game/save', () => ({
  setCloudHook: (fn: typeof stubs.enqueue) => {
    stubs.enqueue = (meta, blob, force, target = () => true, receipt) => fn(meta, blob, force, target, receipt);
  },
  saveGame: stubs.saveGame, saveConflictId: () => null, clearCloudConflict: stubs.clearConflict, reportSaveConflict: stubs.conflict,
  SaveConflictError: class {},
}));
vi.mock('../src/online/account', () => ({
  getAccount: () => stubs.sid ? { sid: stubs.sid } : null,
  uploadCloudSave: stubs.upload, CloudConflictError: class {},
}));
const meta = (id: string): SaveMeta => ({ id, manager: 'M', club: 'C', date: '2001-10-07', saved: '2026-12-22T01:00:00Z' });
beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  stubs.sid = 'a';
  vi.stubGlobal('window', new EventTarget());
});
afterEach(() => vi.unstubAllGlobals());

it('tavs upload melder stadig igangværende, og en senere kvittering kan afslutte den', async () => {
  const { saveToCloud, cloudState } = await import('../src/online/cloudSync');
  const slow = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(slow.promise);
  stubs.saveGame.mockImplementationOnce(({ cloud, receipt }) => stubs.enqueue(meta('g'), new Blob(), cloud, undefined, receipt));
  vi.useFakeTimers();
  try {
    const result = saveToCloud();
    await vi.advanceTimersByTimeAsync(15_001);
    expect(await Promise.race([result, Promise.resolve('låst')])).toBe('saving');
    expect(cloudState()).toBe('saving');
    slow.resolve();
    await slow.promise;
    expect(cloudState()).toBe('saved');
  } finally { vi.useRealTimers(); }
});

it.each(['ok', 'fejl', 'skift', 'konflikt'])('kvitter kun det konkrete skygem: %s', async mode => {
  const { CloudConflictError } = await import('../src/online/account');
  await import('../src/online/cloudSync');
  const one = Promise.withResolvers<void>(), two = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(one.promise).mockReturnValueOnce(two.promise);
  const receipts = [vi.fn(), vi.fn(), vi.fn()];
  receipts.forEach((cb, i) => stubs.enqueue({ ...meta('g'), seq: i + 1 }, new Blob(), true, undefined, cb));
  expect(receipts[1].mock.calls).toEqual([[false]]);
  expect(receipts[0]).not.toHaveBeenCalled();
  expect(receipts[2]).not.toHaveBeenCalled();
  if (mode === 'skift') {
    stubs.sid = 'b';
    window.dispatchEvent(new Event('cm-account'));
    expect(receipts[0].mock.calls).toEqual([[false]]);
    expect(receipts[2].mock.calls).toEqual([[false]]);
  }
  if (mode === 'konflikt') one.reject(new CloudConflictError({ ...meta('g'), size: 1, device: '' }));
  else one.resolve();
  await one.promise.catch(() => {});
  const continued = mode === 'ok' || mode === 'fejl';
  expect(receipts[0].mock.calls).toEqual([[continued]]);
  if (continued) {
    expect(receipts[2]).not.toHaveBeenCalled();
    if (mode === 'fejl') two.reject(new Error('offline')); else two.resolve();
    await two.promise.catch(() => {});
  }
  expect(receipts[2].mock.calls).toEqual([[mode === 'ok']]);
});

it('skift mens den færdige Blob oprettes: køen skal stadig kontrollere den bestilte modtager', async () => {
  const { cloudState } = await import('../src/online/cloudSync');
  const target = (sid: string) => sid === 'a';
  stubs.sid = 'b';
  expect(stubs.enqueue(meta('gammel'), new Blob(['A']), true, target)).toBe(false);
  expect(stubs.upload).not.toHaveBeenCalled();
  expect(cloudState()).toBe('idle');
});

it.each(['b', ''])('ventende gem tilhører kun den oprindelige konto (nu "%s")', async next => {
  const { cloudState } = await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(first.promise);
  stubs.enqueue(meta('første'), new Blob(['A']), true);
  stubs.enqueue(meta('ventende'), new Blob(['B']), true);
  stubs.sid = next;
  first.resolve();
  await first.promise;
  expect(stubs.upload).toHaveBeenCalledOnce();
  expect(cloudState()).toBe('idle');
  stubs.sid = 'b';
  stubs.enqueue(meta('ny'), new Blob(['C']), false);
  expect(stubs.upload.mock.calls.map(([m]) => m.id)).toEqual(['første', 'ny']);
});

it('en gammel konflikt må ikke fjerne den nye kontos første gem', async () => {
  const { CloudConflictError } = await import('../src/online/account');
  await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(first.promise);
  stubs.enqueue(meta('første'), new Blob(['A']), true);
  stubs.sid = 'b';
  stubs.enqueue(meta('ny'), new Blob(['C']), true);
  expect(stubs.upload.mock.calls.map(([m, , sid]) => [m.id, sid])).toEqual([['første', 'a'], ['ny', 'b']]);
  first.reject(new CloudConflictError({ ...meta('første'), device: '', size: 1 }));
  await first.promise.catch(() => {});
  expect(stubs.conflict).not.toHaveBeenCalled();
  expect(stubs.upload.mock.calls.map(([m]) => m.id)).toEqual(['første', 'ny']);
});

it('en sen konflikt må heller ikke kassere den næste karrieres gem på samme konto', async () => {
  const { CloudConflictError } = await import('../src/online/account');
  await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(first.promise);
  stubs.enqueue(meta('gammel'), new Blob(), true);
  stubs.enqueue(meta('ny'), new Blob(), true);
  first.reject(new CloudConflictError({ ...meta('gammel'), device: '', size: 1 }));
  await first.promise.catch(() => {});
  expect(stubs.upload.mock.calls.map(([m]) => m.id)).toEqual(['gammel', 'ny']);
});

it.each(['samme konto', 'kontoskift', 'konflikt'])('en bestilt gendannelse i kø efterfulgt af et almindeligt gem: %s', async mode => {
  const { CloudConflictError } = await import('../src/online/account');
  await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  const restored = vi.fn(), normal = vi.fn();
  stubs.upload.mockReturnValueOnce(first.promise);
  stubs.enqueue(meta('g'), new Blob(), true);
  stubs.enqueue({ ...meta('g'), force: true, seq: 2 }, new Blob(['A']), true, undefined, restored);
  stubs.enqueue({ ...meta('g'), seq: 3 }, new Blob(['B']), true, undefined, normal);
  if (mode === 'kontoskift') stubs.sid = 'b';
  if (mode === 'konflikt') first.reject(new CloudConflictError({ ...meta('g'), device: '', size: 1 }));
  else first.resolve();
  await first.promise.catch(() => {});
  await Promise.resolve();
  const ok = mode === 'samme konto';
  expect(stubs.upload.mock.calls.slice(1).map(([m]) => [m.seq, m.force])).toEqual(ok ? [[2, true], [3, undefined]] : []);
  expect(restored.mock.calls).toEqual([[ok]]);
  expect(normal.mock.calls).toEqual([[ok]]);
});

it('ved tilbagebytning må ingen af de to forældede udgaver følge efter det sidste valg', async () => {
  await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  const callbacks = [vi.fn(), vi.fn(), vi.fn()];
  stubs.upload.mockReturnValueOnce(first.promise);
  stubs.enqueue(meta('g'), new Blob(), true);
  for (const [i, receipt] of callbacks.entries()) {
    stubs.enqueue({ ...meta('g'), seq: i + 2, force: i !== 1 }, new Blob(), true, undefined, receipt);
  }
  first.resolve();
  await first.promise;
  await Promise.resolve();
  expect(stubs.upload.mock.calls.slice(1).map(([m]) => [m.seq, m.force])).toEqual([[4, true]]);
  expect(callbacks.map(f => f.mock.calls)).toEqual([[[false]], [[false]], [[true]]]);
});

it('kontoskift nulstiller status og tidsgrænse, selv hvis den nye konto kun bruger autogem', async () => {
  const { cloudState } = await import('../src/online/cloudSync');
  stubs.enqueue(meta('første'), new Blob(['A']), true);
  await Promise.resolve();
  expect(cloudState()).toBe('saved');
  const onChange = vi.fn();
  window.addEventListener('cm-cloud', onChange);
  stubs.sid = 'b';
  window.dispatchEvent(new Event('cm-account'));
  expect(onChange).toHaveBeenCalledOnce();
  expect(stubs.clearConflict).toHaveBeenCalledOnce();
  expect(cloudState()).toBe('idle');
  stubs.enqueue(meta('ny'), new Blob(['C']), false);
  expect(stubs.upload.mock.calls.map(([m]) => m.id)).toEqual(['første', 'ny']);
});

it('samme konto sender fortsat seneste gem i køen og begrænser efterfølgende autogem', async () => {
  const { cloudState } = await import('../src/online/cloudSync');
  const first = Promise.withResolvers<void>();
  stubs.upload.mockReturnValueOnce(first.promise);
  for (const id of ['første', 'mellem', 'sidste']) stubs.enqueue(meta(id), new Blob([id]), true);
  first.resolve();
  await first.promise;
  await Promise.resolve();
  stubs.enqueue(meta('auto'), new Blob(['auto']), false);
  expect(stubs.upload.mock.calls.map(([m]) => m.id)).toEqual(['første', 'sidste']);
  expect(cloudState()).toBe('saved');
});
