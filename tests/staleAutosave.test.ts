import { afterEach, expect, it, vi } from 'vitest';
import { gs, setGame } from '../src/game/state';
import type { GameState } from '../src/game/types';
import { adoptDayGame, autosaveNow, flushAutosave, flushForReload, resetSaveGuard, saveGame, scheduleAutosave, setCloudHook } from '../src/game/save';
import { retry, StorageFullError } from '../src/game/storageGuard';
import { dropWorkerSave, offerWorkerSave, sealWorkerSave } from '../src/game/workerSave';

const db = vi.hoisted(() => ({ write: vi.fn(), read: vi.fn(), pack: vi.fn(async () => [new Uint8Array(1)]) }));
vi.mock('idb-keyval', () => ({ get: db.read, createStore: () => 'fresh' }));
vi.mock('../src/ui/confirm', () => ({ askConfirm: async () => false }));
vi.mock('../src/game/saveStore', () => ({ writeSave: db.write }));
vi.mock('../src/game/snapshot', () => ({ serializeBytes: db.pack }));
vi.mock('../src/game/tabLock', () => ({ tabInactive: () => false, tabLock: { current: () => 'g' } }));

const game = () => ({
  id: 'g', date: '2002-06-20', rng: 42, players: {}, clubs: {}, fixtures: {}, manager: { name: 'Test' }, options: { mode: 'authentic' },
}) as GameState;

afterEach(async () => {
  setGame(null);
  await flushAutosave();
  dropWorkerSave(); setCloudHook(null); resetSaveGuard(); vi.clearAllMocks(); db.read.mockReset();
});

it('en vist skykonflikt tilhører kun sin oprindelige konto og karriere', async () => {
  const save = await import('../src/game/save');
  setGame(game());
  const meta = { id: 'g', manager: 'A', club: '', date: '2002-06-21', saved: '2026-12-22' };
  const cloud = new save.SaveConflictError('cloud', meta);
  let same = true;
  save.reportSaveConflict(cloud, 'g', () => same);
  expect(save.saveConflictId()).toBe('g');
  same = false;
  expect(save.saveConflictId()).toBeNull();
  await saveGame({ cloud: true });
  same = true;
  save.reportSaveConflict(cloud, 'g', () => same);
  adoptDayGame({ ...gs(), date: '2002-06-21' });
  expect(save.saveConflictId()).toBe('g');
  setGame({ ...game(), id: 'other' });
  expect(save.saveConflictId()).toBeNull();
  save.reportSaveConflict(cloud, 'g', () => same);
  expect(save.saveConflictId()).toBeNull();
});

it('et kontoskift må ikke frigive en reel lokal konflikt', async () => {
  const save = await import('../src/game/save');
  setGame(game());
  db.read.mockResolvedValue({ id: 'g', seq: 5, date: '2002-06-24' });
  await expect(saveGame()).rejects.toBeInstanceOf(save.SaveConflictError);
  save.clearCloudConflict();
  expect(save.saveConflictId()).toBe('g');
  await autosaveNow();
  expect(db.write).not.toHaveBeenCalled();
});

it.each(['manuel', 'navngivet', 'forsinket', 'dagsskift', 'uden login', 'skriver'])('skift før uploadkøen: %s gem forbliver lokalt', async phase => {
  let session = phase === 'uden login' ? undefined : 'a';
  const cloud = vi.fn();
  setCloudHook(cloud, () => session);
  setGame(game());
  if (phase === 'forsinket' || phase === 'dagsskift') {
    scheduleAutosave(10_000);
    session = 'b';
    if (phase === 'dagsskift') adoptDayGame({ ...gs(), date: '2002-06-21' });
    await flushAutosave();
  } else {
    if (phase === 'skriver') db.write.mockImplementationOnce(async () => { session = 'b'; });
    else db.pack.mockImplementationOnce(async () => { session = 'b'; return [new Uint8Array(1)]; });
    await saveGame({ cloud: true, name: phase === 'navngivet' ? 'kopi' : undefined });
  }
  expect(db.write).toHaveBeenCalledOnce();
  expect(cloud).not.toHaveBeenCalled();
  await saveGame({ cloud: true });
  expect(cloud).toHaveBeenCalledOnce();
});

it('nødgemmet må ikke lande på den konto der kom til under lagerfejlen', async () => {
  let session = 'a';
  const cloud = vi.fn(() => true);
  setCloudHook(cloud, () => session);
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  db.read.mockImplementation(async () => {
    session = 'b';
    throw new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError');
  });
  try { await expect(saveGame({ cloud: true })).rejects.toBeInstanceOf(StorageFullError); }
  finally { retry.delayMs = delay; }
  expect(cloud).not.toHaveBeenCalled();
});

it('læsefejl er ikke et tomt lager: et nyere gem fra en anden fane må ikke overskrives', async () => {
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  db.read.mockRejectedValueOnce(new Error('closed')).mockResolvedValueOnce({ seq: 9, date: '2002-07-14' });
  try { await expect(saveGame()).rejects.toMatchObject({ name: 'SaveConflictError', current: { seq: 9 } }); }
  finally { retry.delayMs = delay; }
  expect(db.read).toHaveBeenLastCalledWith('meta:g', 'fresh');
  expect(db.write).not.toHaveBeenCalled();
});

it.each([false,true])('intern IndexedDB-fejl to gange: kontrollér generationen igen før skrivning (nyere gem: %s)', async newer => {
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  const error = new DOMException('Internal error.', 'UnknownError');
  db.read.mockRejectedValueOnce(error).mockRejectedValueOnce(error).mockResolvedValueOnce(newer ? {seq:9,date:'2002-07-14'} : undefined);
  try {
    if (newer) await expect(saveGame()).rejects.toMatchObject({name:'SaveConflictError'});
    else await saveGame();
    expect(db.read).toHaveBeenNthCalledWith(3, 'meta:g', 'fresh');
    expect(db.write).toHaveBeenCalledTimes(newer ? 0 : 1);
  } finally { retry.delayMs = delay; }
});

it('afvist adgang er ikke en intern fejl: ét nyt opslag, ingen overskrivning og stadig nødgem', async () => {
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  const cloud = vi.fn(() => true);
  setCloudHook(cloud);
  db.read.mockRejectedValue(new DOMException('The user denied permission to access the database.', 'UnknownError'));
  try { await expect(saveGame({ cloud: true })).rejects.toBeInstanceOf(StorageFullError); }
  finally { retry.delayMs = delay; }
  expect(db.write).not.toHaveBeenCalled();
  expect(cloud).toHaveBeenCalledOnce();
  expect(db.read).toHaveBeenLastCalledWith('meta:g', 'fresh');
  expect(db.read).toHaveBeenCalledTimes(2);
});

it('gentagen åbningsfejl afviser overskrivning, men tilbyder stadig nødgem', async () => {
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  const cloud = vi.fn(() => true);
  setCloudHook(cloud);
  db.read.mockRejectedValue(new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError'));
  try { await expect(saveGame({ cloud: true })).rejects.toBeInstanceOf(StorageFullError); }
  finally { retry.delayMs = delay; }
  expect(db.write).not.toHaveBeenCalled();
  expect(db.read).toHaveBeenCalledTimes(2);
  expect(cloud).toHaveBeenCalledOnce();
});

it('telefon med fuldt lager: Fortsæt frigives efter nødgem, et nyt manuelt gem kan stadig lykkes', async () => {
  const { runDays } = await import('../src/ui/dayRunner');
  const { flushForReload, savingNow } = await import('../src/game/save');
  const g = game();
  setGame(g);
  const size = vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
  const run = vi.spyOn(await import('../src/game/sim'), 'runUntil').mockResolvedValue({});
  const delay = retry.delayMs;
  retry.delayMs = 0;
  const cloud = vi.fn(() => true);
  setCloudHook(cloud);
  db.read.mockRejectedValue(new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError'));
  try {
    scheduleAutosave(10_000);
    await runDays({ maxDays: 1 });
    expect(savingNow(g)).toBeUndefined();
    expect(await flushForReload()).toBe(false);
    await runDays({ maxDays: 1 });
    expect(run).toHaveBeenCalledTimes(2);
    expect(db.read).toHaveBeenCalledTimes(2);
    expect(db.write).not.toHaveBeenCalled();
    expect(cloud).toHaveBeenCalledOnce();
    db.read.mockReset();
    await saveGame({ cloud: true });
    expect(db.write).toHaveBeenCalledOnce();
  } finally { retry.delayMs = delay; size.mockRestore(); run.mockRestore(); }
});

it('efter genåbning under det andet opslag sendes heller ikke et gammelt nødgem', async () => {
  setGame(game());
  const delay = retry.delayMs;
  retry.delayMs = 0;
  const cloud = vi.fn();
  setCloudHook(cloud);
  db.read.mockRejectedValueOnce(new Error('closed')).mockImplementationOnce(async () => {
    setGame(game());
    throw new DOMException('quota', 'QuotaExceededError');
  });
  try { await expect(saveGame()).rejects.toThrow('save-game-changed'); }
  finally { retry.delayMs = delay; }
  expect(db.write).not.toHaveBeenCalled();
  expect(cloud).not.toHaveBeenCalled();
});

it.each(['manual', 'named', 'failed'])('opdatering venter på skrivning og kræver en bekræftelse: %s', async mode => {
  setGame(game());
  const start = Promise.withResolvers<void>(), finish = Promise.withResolvers<void>();
  db.read.mockResolvedValue(undefined);
  db.write.mockImplementationOnce(() => { start.resolve(); return finish.promise; });
  const writing = saveGame({ cloud: true, name: mode === 'named' ? 'Test' : undefined }).catch(() => null);
  await start.promise;
  let reloading = false;
  const check = flushForReload().then(ok => { reloading = true; return ok; });
  try {
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(reloading).toBe(false);
    if (mode === 'failed') setGame(null);
    finish.resolve();
    expect(await check).toBe(mode !== 'failed');
  } finally { finish.resolve(); await writing; }
});

it('afvist pakning af en navngiven kopi tillader ikke den ventende opdatering', async () => {
  setGame(game());
  const start = Promise.withResolvers<void>(), finish = Promise.withResolvers<Uint8Array[]>();
  db.pack.mockImplementationOnce(() => { start.resolve(); return finish.promise; });
  const saving = saveGame({ name: 'Test' }).catch(() => null);
  await start.promise;
  const update = flushForReload();
  finish.reject(new Error('pack'));
  expect(await update).toBe(false);
  expect(await saving).toBeNull();
  expect(db.write).not.toHaveBeenCalled();
});

it.each(['spilskift', 'nyt autogem', 'manuel kopi'])('genkontrollér før opdateringen navigerer: %s', async mode => {
  setGame(game());
  db.read.mockResolvedValue(undefined);
  let safe!: () => boolean;
  expect(await flushForReload(check => { safe = check; })).toBe(true);
  expect(safe()).toBe(true);
  if (mode === 'spilskift') setGame(game());
  if (mode === 'nyt autogem') scheduleAutosave(10_000);
  if (mode === 'manuel kopi') await saveGame({ name: 'Test' });
  expect(safe()).toBe(false);
  expect(await flushForReload()).toBe(true);
});

it('et planlagt autogem fra før genåbning må ikke gemme den nye karriere', async () => {
  setGame(game());
  scheduleAutosave(10_000);
  setGame(game());
  await flushAutosave();
  expect(db.write).not.toHaveBeenCalled();
});

it('et planlagt ugegem følger den næste dag fra Fortsæt', async () => {
  setGame(game());
  scheduleAutosave(10_000);
  adoptDayGame({ ...gs(), date: '2002-06-21' });
  await flushAutosave();
  expect(db.write).toHaveBeenCalledOnce();
  expect(db.write.mock.calls[0][2].date).toBe('2002-06-21');
});

it('Fortsæt under oprydning efter commit udløser ikke konflikt med vores eget gem', async () => {
  setGame(game());
  db.read.mockResolvedValueOnce({ seq: 4, date: gs().date });
  await autosaveNow();
  expect(db.write.mock.calls[0][2].seq).toBe(5);
  db.read.mockResolvedValueOnce({ seq: 5, date: gs().date });
  db.write.mockImplementationOnce(async () => { adoptDayGame({ ...gs(), date: '2002-06-21' }); });
  await autosaveNow();
  db.read.mockResolvedValueOnce({ seq: 6, date: '2002-06-20' });
  await flushAutosave();
  expect(db.write).toHaveBeenCalledTimes(3);
  expect(db.write.mock.calls[2][2]).toMatchObject({ date: '2002-06-21', seq: 7 });
});

it('gammelt autogem venter på arbejderen: genåbningen med samme id må ikke overskrives', async () => {
  const pending = Promise.withResolvers<null>();
  const cloud = vi.fn();
  setCloudHook(cloud);
  setGame(game());
  offerWorkerSave(gs(), pending.promise); sealWorkerSave();
  const old = autosaveNow();
  setGame(game());
  pending.resolve(null);
  await old;
  await flushAutosave();
  expect(db.pack).not.toHaveBeenCalled();
  expect(db.write).not.toHaveBeenCalled();
  expect(cloud).not.toHaveBeenCalled();
  await autosaveNow();
  expect(db.write).toHaveBeenCalledOnce();
  expect(cloud).toHaveBeenCalledOnce();
});

it('lukning under opslag af metadata stopper gemmet før lageret opdateres', async () => {
  setGame(game());
  db.read.mockImplementationOnce(async () => { setGame(null); });
  await autosaveNow();
  expect(db.read).toHaveBeenCalledWith('meta:g');
  expect(db.write).not.toHaveBeenCalled();
});

it('et nyt autogem under ventetiden gemmer kun den nye karriere', async () => {
  const pending = Promise.withResolvers<null>();
  setGame(game());
  offerWorkerSave(gs(), pending.promise); sealWorkerSave();
  const old = autosaveNow();
  const fresh = game();
  fresh.manager.name = 'Ny';
  setGame(fresh);
  const next = autosaveNow();
  pending.resolve(null);
  await Promise.all([old, next]);
  expect(db.write).toHaveBeenCalledOnce();
  expect(db.write.mock.calls[0][2].manager).toBe('Ny');
});

it('afslutning efter spilskift må ikke sende det gamle gem til skyen', async () => {
  const cloud = vi.fn();
  setCloudHook(cloud);
  setGame(game());
  db.write.mockImplementationOnce(async () => { setGame(game()); });
  await autosaveNow();
  await flushAutosave();
  expect(db.write).toHaveBeenCalledOnce();
  expect(cloud).not.toHaveBeenCalled();
});
