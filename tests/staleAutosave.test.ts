import { afterEach, expect, it, vi } from 'vitest';
import { gs, setGame } from '../src/game/state';
import type { GameState } from '../src/game/types';
import { adoptDayGame, autosaveNow, flushAutosave, resetSaveGuard, scheduleAutosave, setCloudHook } from '../src/game/save';
import { dropWorkerSave, offerWorkerSave, sealWorkerSave } from '../src/game/workerSave';

const db = vi.hoisted(() => ({ write: vi.fn(), read: vi.fn(), pack: vi.fn(async () => [new Uint8Array(1)]) }));
vi.mock('idb-keyval', () => ({ get: db.read }));
vi.mock('../src/game/saveStore', () => ({ writeSave: db.write }));
vi.mock('../src/game/snapshot', () => ({ serializeBytes: db.pack }));
vi.mock('../src/game/tabLock', () => ({ tabInactive: () => false, tabLock: { current: () => 'g' } }));

const game = () => ({
  id: 'g', date: '2002-06-20', rng: 42, players: {}, clubs: {}, fixtures: {}, manager: { name: 'Test' }, options: { mode: 'authentic' },
}) as GameState;

afterEach(async () => {
  setGame(null);
  await flushAutosave();
  dropWorkerSave(); setCloudHook(null); resetSaveGuard(); vi.clearAllMocks();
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
