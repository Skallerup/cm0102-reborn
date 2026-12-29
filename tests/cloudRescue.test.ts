// Afprøv save, storageGuard, cloudTarget og cloudSync sammen uden en rigtig konto.
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { GameState } from '../src/game/types';
import { setGame } from '../src/game/state';
import { reportSaveConflict, SaveConflictError, saveGame, resetSaveGuard } from '../src/game/save';
import { retry, resetStorageGuard, StorageFullError } from '../src/game/storageGuard';
import { t } from '../src/i18n';

const stubs = vi.hoisted(() => ({
  sid: 'a', read: vi.fn(), write: vi.fn(), upload: vi.fn(), confirm: vi.fn(), click: vi.fn(),
}));
vi.mock('idb-keyval', () => ({ get: stubs.read, createStore: () => 'fresh' }));
vi.mock('../src/game/saveStore', () => ({
  writeSave: stubs.write, saveStoreDiagText: async () => '', usingSmallChunks: () => false,
}));
vi.mock('../src/game/tabLock', () => ({ tabInactive: () => false, tabLock: { current: () => 'g' } }));
vi.mock('../src/ui/confirm', () => ({ askConfirm: stubs.confirm, askNotice: vi.fn() }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
vi.mock('../src/online/account', () => ({
  getAccount: () => ({ sid: stubs.sid }), uploadCloudSave: stubs.upload, CloudConflictError: class {},
}));
vi.mock('../src/game/snapshot', () => ({
  serializeBytes: async (g: GameState) => [new TextEncoder().encode(g.date)],
}));

let start = Date.parse('2026-12-27T12:00:00Z');
const originalDelay = retry.delayMs;
const full = new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError');
let g: GameState;
let now: number;
beforeEach(async () => {
  vi.resetAllMocks();
  vi.stubGlobal('window', new EventTarget());
  vi.stubGlobal('fetch', vi.fn(() => { throw Error('unexpected network'); }));
  vi.stubGlobal('document', { createElement: () => ({ click: stubs.click }) });
  stubs.sid = 'a';
  stubs.confirm.mockResolvedValue(false);
  retry.delayMs = 0;
  start += 3_600_000; // adskil også modulernes sidste nødgem og seneste upload
  now = start;
  vi.spyOn(Date, 'now').mockImplementation(() => now);
  g = { id: 'g', date: '2002-06-20', rng: 42, players: {}, clubs: {}, fixtures: {},
    manager: { name: 'Test' }, options: { mode: 'authentic' } } as GameState;
  setGame(g);
  await import('../src/online/cloudSync');
});
afterEach(() => {
  retry.delayMs = originalDelay;
  resetStorageGuard();
  resetSaveGuard();
  setGame(null);
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function failed(manual = false, onRead?: () => void) {
  stubs.read.mockImplementationOnce(async () => { onRead?.(); throw full; }).mockRejectedValueOnce(full);
  const writes = stubs.write.mock.calls.length, reads = stubs.read.mock.calls.length;
  await expect(saveGame({ cloud: manual })).rejects.toBeInstanceOf(StorageFullError);
  expect(stubs.read).toHaveBeenCalledTimes(reads + 2);
  expect(stubs.write).toHaveBeenCalledTimes(writes);
}

it('efter et lokalt gem må en sprunget nødupload ikke loves i dialogen; eksport er stadig mulig', async () => {
  await failed();
  expect(stubs.confirm.mock.calls[0][0]).toContain(t('storage.cloudRescue'));
  now = start + 30_000;
  g.date = '2002-06-21';
  await saveGame({ cloud: true });
  expect(stubs.upload).toHaveBeenCalledTimes(2);
  now = start + 60_000;
  g.date = '2002-06-22';
  const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:synthetic');
  stubs.confirm.mockResolvedValueOnce(true);
  await failed();
  expect(stubs.confirm).toHaveBeenCalledTimes(2);
  expect(stubs.confirm.mock.calls[1][1].ok).toBe(t('storage.exportBtn'));
  expect(stubs.click).toHaveBeenCalledOnce();
  expect(await (create.mock.calls[0][0] as Blob).text()).toBe(g.date);
  expect(stubs.upload).toHaveBeenCalledTimes(2);
  expect(stubs.confirm.mock.calls[1][0]).not.toContain(t('storage.cloudRescue'));
  const receipt = vi.fn();
  await saveGame({ receipt });
  expect(receipt.mock.calls).toEqual([[false]]);
  expect(stubs.upload).toHaveBeenCalledTimes(2);
  now = start + 361_000;
  g.date = '2002-06-23';
  await failed();
  expect(stubs.confirm.mock.calls[2][0]).toContain(t('storage.cloudRescue'));
  expect(stubs.upload.mock.calls.map(([m]) => m.date)).toEqual(['2002-06-20', '2002-06-21', '2002-06-23']);
});

it('et manuelt nødgem må stadig sende inden fem minutter', async () => {
  await failed();
  now += 30_000;
  g.date = '2002-06-21';
  await failed(true);
  expect(stubs.upload.mock.calls.map(([m]) => m.date)).toEqual(['2002-06-20', '2002-06-21']);
  expect(stubs.confirm.mock.calls[1][0]).toContain(t('storage.cloudRescue'));
});

it.each(['account', 'conflict'])('afvisning under læsning: %s', async mode => {
  const meta = { id: g.id, date: g.date, saved: new Date().toISOString(), manager: 'Test', club: '' };
  await failed(true, () => {
    if (mode === 'account') stubs.sid = 'b';
    else reportSaveConflict(new SaveConflictError('cloud', meta), g.id);
  });
  expect(stubs.upload).not.toHaveBeenCalled();
  expect(stubs.confirm.mock.calls[0][0]).not.toContain(t('storage.cloudRescue'));
});

it('tvunget nødgem under aktiv upload accepteres og sendes efter den første', async () => {
  const first = Promise.withResolvers<void>();
  const receipt = vi.fn();
  stubs.upload.mockReturnValueOnce(first.promise);
  await saveGame({ cloud: true, receipt });
  g.date = '2002-06-21';
  try {
    await failed(true);
    expect(stubs.upload).toHaveBeenCalledOnce();
    expect(stubs.confirm.mock.calls[0][0]).toContain(t('storage.cloudRescue'));
  } finally { first.resolve(); await first.promise; }
  expect(receipt.mock.calls).toEqual([[true]]);
  expect(stubs.upload.mock.calls.map(([m, , sid]) => [m.date, sid])).toEqual([['2002-06-20', 'a'], ['2002-06-21', 'a']]);
});
