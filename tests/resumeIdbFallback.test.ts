// (5/12) Chrome "UnknownError: Internal error opening backing store": genforsøg på en ny forbindelse, skykopi som udvej, beskeden på alle sprog.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }; });
const db = vi.hoisted(() => ({ m: new Map<string, unknown>() }));
// standardlageret (st = undefined) kan ikke åbnes; en ny forbindelse virker
vi.mock('idb-keyval', () => ({
  get: async (k: string, st?: unknown) => { if (!st) throw new DOMException('Internal error opening backing store', 'UnknownError'); return db.m.get(k); },
  getMany: async (ks: string[], st?: unknown) => { if (!st) throw new DOMException('x', 'UnknownError'); return ks.map((k) => db.m.get(k)); },
  keys: async (st?: unknown) => { if (!st) throw new DOMException('x', 'UnknownError'); return [...db.m.keys()]; },
  set: async () => {}, setMany: async () => {}, del: async () => {}, delMany: async () => {},
  createStore: () => ({ fresh: true }),
}));
import { readSaveBlob } from '../src/game/saveStore';
import { resumeDiag } from '../src/game/save';
import { freshStore } from '../src/game/storageGuard';
import { pickCloudSave } from '../src/ui/ResumeFallback';

describe('genoptag ved ulæseligt lager', () => {
  it('standardlageret fejler, en ny forbindelse læser spillet', async () => {
    db.m.set('save:g', new Blob([new Uint8Array([1, 2, 3])]));
    await expect(readSaveBlob('g')).rejects.toThrow();
    const b = await readSaveBlob('g', freshStore());
    expect(b?.size).toBe(3);
  });
  it('resumeDiag bruger en ny forbindelse (lageret er ikke tomt, fejlen ikke idbError)', async () => {
    const r = await resumeDiag('g');
    expect(r.idbError).toBe(false);
  });
  it('skykopi: samme id først, ellers den nyeste', () => {
    const mk = (id: string, saved: string) => ({ id, saved }) as never;
    expect(pickCloudSave([mk('a', '2026-12-01'), mk('b', '2026-12-04')], 'a')?.id).toBe('a');
    expect(pickCloudSave([mk('a', '2026-12-01'), mk('b', '2026-12-04')], 'zz')?.id).toBe('b');
    expect(pickCloudSave([], 'a')).toBeUndefined();
  });
});
