import { beforeEach, expect, it, vi } from 'vitest';
import { emptyDb, type CustomDb } from '../src/game/dbEdit';
import { deleteDb, listDbs, saveDb } from '../src/ui/customDb';

const storage = vi.hoisted(() => ({ rows: [] as CustomDb[], readError: false }));
vi.mock('../src/ui/world', () => ({}));
vi.mock('../src/game/storageGuard', () => ({
  guardWrite: (write: () => Promise<void>) => write(),
}));
vi.mock('idb-keyval', () => {
  const read = () => {
    if (storage.readError) throw new Error('read failed');
    return structuredClone(storage.rows);
  };
  return {
    get: async () => read(),
    set: async (_key: string, value: CustomDb[]) => { storage.rows = value; },
    update: async (_key: string, change: (rows: CustomDb[]) => CustomDb[]) => { storage.rows = change(read()); },
  };
});

const a = emptyDb('A', 'original'), b = emptyDb('B', 'modern');
beforeEach(() => {
  storage.rows = [a, b];
  storage.readError = false;
});

it('to samtidige oprettelser bevarer begge databaser og de gamle', async () => {
  await Promise.all([saveDb(emptyDb('C', 'modern')), saveDb(emptyDb('D', 'original'))]);
  expect((await listDbs()).map(d => d.name).sort()).toEqual(['A', 'B', 'C', 'D']);
});

it('sletning og gemning af en anden database kan ikke rulle hinanden tilbage', async () => {
  await Promise.all([deleteDb(a.id, a.updated), saveDb({ ...b, name: 'Ny' }, b.updated)]);
  expect((await listDbs()).map(d => d.name)).toEqual(['Ny']);
});

it.each(['save', 'delete'])('en læsefejl må ikke tømme listen ved %s', async op => {
  storage.readError = true;
  await expect(op === 'save' ? saveDb(emptyDb('C', 'modern')) : deleteDb(a.id, a.updated)).rejects.toThrow('read failed');
  expect(storage.rows).toEqual([a, b]);
});

it('en gammel fane kan hverken erstatte eller slette en ændret udgave', async () => {
  await saveDb({ ...a, name: 'Ny' }, a.updated);
  await expect(saveDb({ ...a, name: 'Ældre' }, a.updated)).rejects.toThrow('db-changed');
  await expect(deleteDb(a.id, a.updated)).rejects.toThrow('db-changed');
  expect((await listDbs()).map(d => d.name)).toEqual(['Ny', 'B']);
});

it('en gammel fane kan ikke genskabe en slettet udgave', async () => {
  await deleteDb(a.id, a.updated);
  await expect(saveDb(a, a.updated)).rejects.toThrow('db-changed');
  expect(await listDbs()).toEqual([b]);
});
