// Fuld disk (QuotaExceededError i IndexedDB): gemning kaster StorageFullError, viser beskeden højst én gang, spillet går ikke ned.
import { describe, expect, it, vi, beforeEach } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }; });
const notice = vi.hoisted(() => vi.fn(async () => {}));
const confirm = vi.hoisted(() => vi.fn(async () => true));
vi.mock('../src/ui/confirm', () => ({ askNotice: notice, askConfirm: confirm }));
const sweep = vi.hoisted(() => vi.fn(async () => ({ swept: 0 })));
const dropPrev = vi.hoisted(() => vi.fn(async () => 0));
vi.mock('../src/game/saveStore', () => ({ saveStoreDiagText: async () => 'saves=1', usingSmallChunks: () => true, sweepSaveChunks: sweep, dropPrevBackups: dropPrev }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
import { describeStorageError, guardWrite, isBlobWriteError, isIdbInternalError, isQuotaError, isStorageProblem, resetStorageGuard, retry, StorageFullError } from '../src/game/storageGuard';
import { reportError } from '../src/online/errors';

retry.delayMs = 0;
const quota = () => Object.assign(new Error('QuotaExceededError: exceeded storage quota'), { name: 'QuotaExceededError' });

describe('fuld disk', () => {
  beforeEach(() => { resetStorageGuard(); notice.mockClear(); vi.mocked(reportError).mockClear(); });
  it('genkender kvotefejl, ikke andre', () => {
    expect(isQuotaError(quota())).toBe(true);
    expect(isQuotaError(Object.assign(new Error('x'), { name: 'NS_ERROR_DOM_QUOTA_REACHED' }))).toBe(true);
    expect(isQuotaError(new Error('boom'))).toBe(false);
  });
  it('fuld disk ved åbning skal ikke slette backups fra andre spil', async () => {
    sweep.mockClear(); dropPrev.mockClear();
    const open = new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError');
    await expect(guardWrite(async () => { throw open; })).rejects.toBeInstanceOf(StorageFullError);
    expect(sweep).not.toHaveBeenCalled();
    expect(dropPrev).not.toHaveBeenCalled();
    expect(notice).toHaveBeenCalledOnce();
    expect(reportError).toHaveBeenCalledOnce();
  });
  it('fuld disk under gendannelse må ikke slette den backup, der skal åbnes', async () => {
    sweep.mockClear(); dropPrev.mockClear();
    await expect(guardWrite(async () => { throw quota(); }, true, undefined, 'idb:restore', { keepBackups: true })).rejects.toBeInstanceOf(StorageFullError);
    expect(sweep).toHaveBeenCalledOnce();
    expect(dropPrev).not.toHaveBeenCalled();
  });
  it('autosave: én besked og én melding, indtil et gem lykkes', async () => {
    for (let i = 0; i < 3; i++) await expect(guardWrite(async () => { throw quota(); })).rejects.toBeInstanceOf(StorageFullError);
    expect(notice).toHaveBeenCalledTimes(1);
    expect(reportError).toHaveBeenCalledTimes(1);
    await guardWrite(async () => 1);
    await expect(guardWrite(async () => { throw quota(); })).rejects.toBeInstanceOf(StorageFullError);
    expect(notice).toHaveBeenCalledTimes(2);
    expect(reportError).toHaveBeenCalledTimes(1);
  });
  it('(5/12) kvotefejl: forældreløse bidder ryddes, og gemmet prøves én gang til', async () => {
    sweep.mockResolvedValueOnce({ swept: 3 });
    let n = 0;
    await expect(guardWrite(async () => { if (n++ === 0) throw quota(); return 7; })).resolves.toBe(7);
    expect(n).toBe(2);
    expect(notice).not.toHaveBeenCalled();
  });
  it('(5/12) kvotefejl uden forældreløse: de rullende backups slettes, og gemmet prøves én gang til; ellers meldes kvoten med diagnose', async () => {
    dropPrev.mockResolvedValueOnce(4);
    let n = 0;
    await expect(guardWrite(async () => { if (n++ === 0) throw quota(); return 8; })).resolves.toBe(8);
    expect(n).toBe(2);
    expect(notice).not.toHaveBeenCalled();
    await expect(guardWrite(async () => { throw quota(); })).rejects.toThrow();
    expect(String(vi.mocked(reportError).mock.calls[0][0])).toMatch(/QuotaExceededError: QuotaExceededError .*\| .*small=true.* saves=1/);
  });
  it('manuelt gem viser altid beskeden; andre fejl kastes uændret', async () => {
    await expect(guardWrite(async () => { throw quota(); }, true)).rejects.toThrow();
    await expect(guardWrite(async () => { throw quota(); }, true)).rejects.toThrow();
    expect(notice).toHaveBeenCalledTimes(2);
    await expect(guardWrite(async () => { throw new Error('boom'); })).rejects.toThrow('boom');
  });
});

describe('gemning fejler af anden grund (ikke kvote)', () => {
  beforeEach(() => { resetStorageGuard(); notice.mockClear(); vi.mocked(reportError).mockClear(); });
  it('kaster uændret, melder SaveFailed med diagnose én gang og viser besked én gang', async () => {
    for (let i = 0; i < 3; i++) await expect(guardWrite(async () => { throw Object.assign(new Error('db closed'), { name: 'InvalidStateError' }); })).rejects.toThrow('db closed');
    expect(notice).toHaveBeenCalledTimes(1);
    expect(reportError).toHaveBeenCalledTimes(1);
    expect(String(vi.mocked(reportError).mock.calls[0][0])).toMatch(/SaveFailed: InvalidStateError db closed/);
  });
});

describe('afbrudt transaktion (iOS/WebKit: fejlen er null)', () => {
  beforeEach(() => { resetStorageGuard(); notice.mockClear(); vi.mocked(reportError).mockClear(); });
  it('et genforsøg efter en afbrudt skrivning lykkes uden besked eller melding', async () => {
    let n = 0;
    const r = await guardWrite(async () => { if (n++ === 0) throw null; return 'ok'; });
    expect(r).toBe('ok');
    expect(n).toBe(2);
    expect(notice).not.toHaveBeenCalled();
    expect(reportError).not.toHaveBeenCalled();
  });
  it('fejler genforsøget også: besked + melding med årsag (ikke bare "null")', async () => {
    await expect(guardWrite(async () => { throw null; })).rejects.toBeNull();
    expect(notice).toHaveBeenCalledTimes(1);
    const msg = String(vi.mocked(reportError).mock.calls[0][0]);
    expect(msg).toMatch(/SaveFailed: null \(aborted, no cause/);
    expect(msg).toMatch(/first: null/);
  });
  it('kvotefejl i genforsøget behandles som fuld disk', async () => {
    let n = 0;
    await expect(guardWrite(async () => { if (n++ === 0) throw null; throw quota(); })).rejects.toBeInstanceOf(StorageFullError);
  });
  it('describeStorageError', () => {
    expect(describeStorageError(new DOMException('x', 'AbortError'))).toMatch(/^AbortError/);
    expect(describeStorageError('streng')).toMatch(/string streng/);
  });
});

describe('Chrome kan ikke skrive blob-filen (Windows 24/11: DataError Failed to write blobs (IOError))', () => {
  const blobErr = () => Object.assign(new Error('Failed to write blobs (IOError)'), { name: 'DataError' });
  // saveStore pakker fejlen i SavePhaseError (name + cause)
  const phaseErr = () => Object.assign(new Error('phase=chunk#2 size=17.8MB small cause=DataError Failed to write blobs (IOError)'), { name: 'SavePhaseError', cause: blobErr() });
  beforeEach(() => { resetStorageGuard(); notice.mockClear(); confirm.mockClear(); vi.mocked(reportError).mockClear(); });
  it('genkendes som lagerproblem (også pakket); andre fejl ikke', () => {
    expect(isBlobWriteError(blobErr())).toBe(true);
    expect(isBlobWriteError(phaseErr())).toBe(true);
    expect(isStorageProblem(phaseErr())).toBe(true);
    expect(isStorageProblem(quota())).toBe(true);
    expect(isStorageProblem(Object.assign(new Error('The I/O read operation failed.'), { name: 'NotReadableError' }))).toBe(false);
    expect(isStorageProblem(null)).toBe(false);
    // Windows Chrome 152 (28/11)
    const io = Object.assign(new Error('Connection is closing because of: IO error: /x/y.ldb: Unable to create writable file'), { name: 'UnknownError' });
    expect(isBlobWriteError(io)).toBe(true);
    expect(isQuotaError(io)).toBe(false);
    expect(isStorageProblem(new Error('db closed'))).toBe(false);
  });
  it('IO-fejl: ét genforsøg, så StorageFullError; én melding (SaveIOError med diagnose) og én besked pr. session; skyen hver gang, Eksport ved klik', async () => {
    const cloud = vi.fn(() => true), download = vi.fn();
    let n = 0;
    for (let i = 0; i < 3; i++) await expect(guardWrite(async () => { n++; throw phaseErr(); }, false, { cloud, download })).rejects.toBeInstanceOf(StorageFullError);
    expect(n).toBe(6);
    expect(cloud).toHaveBeenCalledTimes(3);
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(String((confirm.mock.calls[0] as unknown[])[0])).toMatch(/could not write to its storage/);
    expect(String((confirm.mock.calls[0] as unknown[])[0])).toMatch(/cloud save/);
    expect(download).toHaveBeenCalledTimes(1);
    expect(reportError).toHaveBeenCalledTimes(1);
    expect(String(vi.mocked(reportError).mock.calls[0][0])).toMatch(/SaveIOError: SavePhaseError .*Failed to write blobs.* \| .*small=true.* saves=1/);
    // manuelt gem viser beskeden igen; ikke logget ind = ingen sky-linje; Luk = ingen download
    confirm.mockResolvedValueOnce(false);
    await expect(guardWrite(async () => { throw blobErr(); }, true, { cloud: () => false, download })).rejects.toBeInstanceOf(StorageFullError);
    expect(confirm).toHaveBeenCalledTimes(2);
    expect(String((confirm.mock.calls[1] as unknown[])[0])).not.toMatch(/cloud save/);
    expect(download).toHaveBeenCalledTimes(1);
    expect(reportError).toHaveBeenCalledTimes(1);
  });
  it('et genforsøg efter en IO-fejl lykkes uden besked eller melding', async () => {
    let n = 0;
    expect(await guardWrite(async () => { if (n++ === 0) throw blobErr(); return 'ok'; })).toBe('ok');
    expect(confirm).not.toHaveBeenCalled();
    expect(reportError).not.toHaveBeenCalled();
  });
  it('anden gemmefejl med nødgem: Eksport tilbydes også', async () => {
    const download = vi.fn();
    await expect(guardWrite(async () => { throw new Error('db closed'); }, false, { cloud: () => false, download })).rejects.toThrow('db closed');
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(download).toHaveBeenCalledTimes(1);
  });
});

describe('UnknownError Internal error (Windows/Chrome 10/12: IndexedDB-backenden for oprindelsen er i stykker)', () => {
  const internal = () => Object.assign(new Error('Internal error.'), { name: 'UnknownError' });
  const phase = () => Object.assign(new Error('phase=chunk#0 size=11.1MB cause=UnknownError Internal error.'), { name: 'SavePhaseError', cause: internal() });
  beforeEach(() => { resetStorageGuard(); notice.mockClear(); confirm.mockClear(); vi.mocked(reportError).mockClear(); });
  it('klassificering: intern fejl (også pakket) ja; IO-fejl, kvote og andre ikke', () => {
    expect(isIdbInternalError(internal())).toBe(true);
    expect(isIdbInternalError(phase())).toBe(true);
    expect(isIdbInternalError(new Error('Connection is closing.'))).toBe(true);
    expect(isIdbInternalError(Object.assign(new Error('Connection is closing because of: IO error: x'), { name: 'UnknownError' }))).toBe(false);
    expect(isIdbInternalError(quota())).toBe(false);
    expect(isIdbInternalError(null)).toBe(false);
    expect(isStorageProblem(phase())).toBe(true);
  });
  it.each([false, true])('afvist databaseadgang: tilbyd eksport før ændring af tilladelser (pakket: %s)', async wrapped => {
    const denied = new DOMException('The user denied permission to access the database.', 'UnknownError');
    const error = wrapped ? Object.assign(new Error('phase=commit'), { name: 'SavePhaseError', cause: denied }) : denied;
    const download = vi.fn();
    await expect(guardWrite(async () => { throw error; }, true, { cloud: () => false, download })).rejects.toBeInstanceOf(StorageFullError);
    expect(download).toHaveBeenCalledOnce();
    const text = String((confirm.mock.calls[0] as unknown[])[0]);
    expect(text).toMatch(/blocked.*Export.*Allow.*site data/s);
    expect(text).not.toMatch(/restart|disk space|damaged|cloud save/i);
    expect(String(vi.mocked(reportError).mock.calls[0][0])).toContain('SaveAccessDenied:');
  });
  it('afvist adgang uden nødgem henviser ikke til en eksportknap', async () => {
    const denied = new DOMException('The user denied permission to access the database.', 'UnknownError');
    await expect(guardWrite(async () => { throw denied; }, true, undefined, 'idb:restore')).rejects.toBeInstanceOf(StorageFullError);
    expect(confirm).not.toHaveBeenCalled();
    const text = String((notice.mock.calls[0] as unknown[])[0]);
    expect(text).toContain('Allow site data');
    expect(text).not.toMatch(/Export|\{first\}/);
  });
  it('genforsøg på ny forbindelse, så StorageFullError med beskeden om genstart + Eksport; spillet bliver i hukommelsen; meldes som SaveIdbBroken', async () => {
    const download = vi.fn();
    let n = 0;
    await expect(guardWrite(async () => { n++; throw phase(); }, false, { cloud: () => false, download })).rejects.toBeInstanceOf(StorageFullError);
    expect(n).toBe(2);
    expect(String((confirm.mock.calls[0] as unknown[])[0])).toMatch(/restart the browser/);
    expect(download).toHaveBeenCalledTimes(1);
    expect(String(vi.mocked(reportError).mock.calls[0][0])).toMatch(/^Error: SaveIdbBroken|SaveIdbBroken: /);
  });
  it('lykkes genforsøget, er der ingen besked', async () => {
    let n = 0;
    await expect(guardWrite(async () => { if (n++ === 0) throw phase(); return 'ok'; })).resolves.toBe('ok');
    expect(confirm).not.toHaveBeenCalled();
  });
});
