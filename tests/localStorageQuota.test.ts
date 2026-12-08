// (8/12) Spillerfejl "QuotaExceededError#22 … ls=7 usedMB=61 quotaMB=10301 saves=0": localStorage-kvoten (~5 MB pr. origin) simuleres –
// spillets små localStorage-skrivninger må aldrig kaste, diagnosen viser localStorage-fyld (KB, største nøgle) og hvilken skrivning (op) der fejlede.
import { describe, expect, it, vi, beforeEach } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }; });
vi.mock('../src/ui/confirm', () => ({ askNotice: vi.fn(async () => {}), askConfirm: vi.fn(async () => false) }));
vi.mock('../src/game/saveStore', () => ({ saveStoreDiagText: async () => 'saves=0 fail=chunk#0/9:33.1MB:QuotaExceededError#22', usingSmallChunks: () => false, sweepSaveChunks: async () => ({ swept: 0 }), dropPrevBackups: async () => 0 }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
import { guardWrite, localStorageUse, resetStorageGuard, retry, storageDiag } from '../src/game/storageGuard';
import { reportError } from '../src/online/errors';
import { getLast, rememberLast } from '../src/game/last';

retry.delayMs = 0;
const quotaErr = () => Object.assign(new Error("Failed to execute 'setItem' on 'Storage': Setting the value exceeded the quota."), { name: 'QuotaExceededError', code: 22 });

/** localStorage med en kvote i bytes (UTF-16, nøgle + værdi), som browserne: setItem kaster QuotaExceededError (#22) og gemmer intet */
function fakeLocalStorage(capBytes: number) {
  const m = new Map<string, string>();
  const used = () => [...m].reduce((n, [k, v]) => n + (k.length + v.length) * 2, 0);
  return {
    get length() { return m.size; },
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => { const old = m.get(k); const next = used() - (old === undefined ? 0 : (k.length + old.length) * 2) + (k.length + String(v).length) * 2; if (next > capBytes) throw quotaErr(); m.set(k, String(v)); },
    removeItem: (k: string) => { m.delete(k); },
    clear: () => m.clear(),
  };
}

describe('localStorage-kvote (simuleret 5 MB)', () => {
  beforeEach(() => { resetStorageGuard(); vi.mocked(reportError).mockClear(); (globalThis as { localStorage?: unknown }).localStorage = fakeLocalStorage(5 * 1024 * 1024); });

  it('fuld localStorage: spillets skrivninger kaster ikke, og den gamle værdi bliver', () => {
    rememberLast({ kind: 'local', id: 'save-a' });
    localStorage.setItem('fyld', 'x'.repeat(2.4 * 1024 * 1024)); // ≈ 4,8 MB i UTF-16 → næsten fuld
    expect(() => localStorage.setItem('mere', 'y'.repeat(200_000))).toThrow(/quota/);
    expect(() => rememberLast({ kind: 'local', id: 'save-' + 'b'.repeat(400_000) })).not.toThrow();
    expect(getLast()).toEqual({ kind: 'local', id: 'save-a' });
  });

  it('diagnosen viser localStorage-fyld i KB og den største nøgle', async () => {
    localStorage.setItem('cm0102.lang', 'da');
    localStorage.setItem('stor', 'z'.repeat(100 * 1024));
    const u = localStorageUse();
    expect(u.ls).toBe(2);
    expect(u.lsKB).toBe(200);
    expect(u.lsTop).toBe('stor:200KB');
    const d = await storageDiag({ op: 'idb:save' });
    expect(d).toMatch(/op=idb:save ls=2 lsKB=200 lsTop=stor:200KB/);
  });

  it('kvotefejl i en IndexedDB-skrivning: meldingen siger hvilken (op), localStorage-fyld og gemmets fase/bid', async () => {
    localStorage.setItem('cm0102.lang', 'da');
    await expect(guardWrite(async () => { throw quotaErr(); }, false, undefined, 'idb:cm-world')).rejects.toThrow(/StorageFull/);
    const msg = String(vi.mocked(reportError).mock.calls[0][0]);
    expect(msg).toMatch(/QuotaExceededError: QuotaExceededError#22 .*\| op=idb:cm-world small=false ls=1 lsKB=0 .*saves=0 fail=chunk#0\/9:33.1MB/);
  });

  it('localStorage utilgængelig (privat vindue/blokeret): diagnosen kaster ikke', async () => {
    (globalThis as { localStorage?: unknown }).localStorage = undefined;
    expect(localStorageUse()).toEqual({ ls: 'err' });
    await expect(storageDiag()).resolves.toMatch(/ls=err/);
  });
});
