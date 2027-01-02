// Gemt spil som bidder af ArrayBuffer (WebKit afbryder Blob-puts uden årsag): rundtur, gammelt Blob-format, afbrudt gem ødelægger ikke det forrige, fasen meldes.
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }; });
const db = vi.hoisted(() => ({ m: new Map<string, unknown>(), failOn: null as null | ((k: string) => unknown), maxBatch: Infinity, setFails: false, batchOnly: false, beforeCommit: undefined as undefined | (() => Promise<void>) }));
vi.mock('../src/game/saveRecords', () => import('./helpers/saveRecords'));
vi.mock('idb-keyval', () => ({
  get: async (k: string) => db.m.get(k),
  set: async (k: string, v: unknown) => { if (db.setFails && k.startsWith('savec:')) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError', code: 22 }); if (db.failOn) { const r = db.failOn(k); if (r !== undefined) throw r; } db.m.set(k, v); },
  setMany: async (es: [string, unknown][]) => {
    if (db.beforeCommit && es.some(([k]) => k.startsWith('save:'))) await db.beforeCommit();
    if (es.filter(([k]) => k.startsWith('savec:')).length > db.maxBatch) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError', code: 22 });
    for (const [k] of es) if (db.failOn) { const r = db.failOn(k); if (r !== undefined) throw r; }
    for (const [k, v] of es) db.m.set(k, v);
  },
  getMany: async (ks: string[]) => ks.map((k) => db.m.get(k)),
  del: async (k: string) => { db.m.delete(k); },
  delMany: async (ks: string[]) => { for (const k of ks) db.m.delete(k); },
  keys: async () => [...db.m.keys()],
  createStore: () => undefined,
}));
import { CHUNK_BYTES, deleteSaveData, dropPrevBackups, readSaveBlob, resetSaveStore, saveStoreDiagText, SavePhaseError, SMALL_CHUNK_BYTES, sweepSaveChunks, SWEEP_MIN_AGE_MS, usingSmallChunks, writeSave } from '../src/game/saveStore';
import { isStorageProblem, retry } from '../src/game/storageGuard';
import { gunzipText, gzipChunks } from '../src/game/snapshot';

const bytes = (n: number, seed = 1) => { const a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = (i * 31 + seed) & 255; return a; };
const same = async (b: Blob | undefined, a: Uint8Array) => { expect(b).toBeTruthy(); expect(new Uint8Array(await b!.arrayBuffer())).toEqual(a); };
const chunksOf = (id: string) => [...db.m.keys()].filter((k) => k.startsWith(`savec:${id}:`)).length;

describe('saveStore', () => {
  beforeEach(() => { db.m.clear(); db.failOn = null; db.maxBatch = Infinity; db.setFails = false; resetSaveStore(); });
  it.each(['arbejder', 'skykopi', 'konvertering'])('et bekræftet lokalt gem fra %s ophæver kvotepausen', async source => {
    const { setGame } = await import('../src/game/state');
    const save = await import('../src/game/save');
    const { resetStorageGuard } = await import('../src/game/storageGuard');
    const game = (id: string) => ({ id, date: '2001-10-01', manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {},
      staff: {}, comps: {}, leagues: {}, offers: [], news: [], rng: 42, options: { mode: 'authentic' } } as import('../src/game/types').GameState);
    try {
      setGame(game('old'));
      await save.saveGame();
      save.adoptDayGame({ ...game('old'), date: '2001-10-02' });
      db.failOn = k => k.startsWith('savec:') ? new DOMException('', 'QuotaExceededError') : undefined;
      await save.autosaveNow();
      db.failOn = null;
      expect(usingSmallChunks()).toBe(true);
      expect(await save.flushForReload()).toBe(false);
      expect((await save.readSave('old'))?.date).toBe('2001-10-01');
      setGame(null);
      const next = game('new');
      const meta = save.saveMetaOf(next), data = new Blob([JSON.stringify(next)]);
      if (source === 'arbejder') {
        await writeSave(next.id, data, meta);
        setGame(next);
        save.adoptWorkerSave(meta, data);
      } else {
        if (source === 'skykopi') await save.storeSave(meta, data);
        else await save.storeNewGame(next);
        setGame(next);
      }
      expect((await save.readSave(next.id))?.date).toBe('2001-10-01');
      next.date = '2001-10-02';
      await save.autosaveNow();
      expect((await save.readSave(next.id))?.date).toBe('2001-10-02');
      expect(await save.flushForReload()).toBe(true);
    } finally { setGame(null); save.resetSaveGuard(); resetStorageGuard(); }
  });
  it.each(['iPhone', 'Android'])('%s: afbryd Fortsæt før første dag og efter 12 gemte dage, og læs sidste hele generation', async device => {
    const { setGame, gs } = await import('../src/game/state');
    const { scheduleAutosave, flushAutosave, readSave, getSaveMeta, resetSaveGuard } = await import('../src/game/save');
    const { runDays } = await import('../src/ui/dayRunner');
    const { IN_DAY } = await import('../src/game/dayProgress');
    const sim = await import('../src/game/sim');
    const size = await import('../src/ui/dbSize');
    const low = size.lowMemMobile;
    vi.spyOn(size, 'lowMemMobile').mockImplementation(() => low(device, 5, device === 'Android' ? 4 : undefined));
    vi.spyOn(await import('../src/game/dayMem'), 'releaseDayMem').mockImplementation(() => {});
    let ms = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => ms);
    const date = (i: number) => `2001-10-${String(i + 1).padStart(2, '0')}`;
    const id = 'mobile-' + device;
    const game = { id, date: date(0), manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {}, rng: 42, options: { mode: 'authentic' } } as import('../src/game/types').GameState;
    // Kun dagens beregning er syntetisk. Brug den rigtige gemmekø, gzip,
    // manifest og genlæsning med testens isolerede lager.
    let days = 0;
    vi.spyOn(sim, 'runUntil').mockImplementation(async opts => {
      for (let i = 1; i <= days; i++) {
        gs().date = date(i);
        ms += 5000;
        await opts.afterDay!();
      }
      IN_DAY.on = true;
      try {
        gs().date = date(days + 1);
        scheduleAutosave();
        await flushAutosave(); // tabt fane midt i den næste dag
      } finally { IN_DAY.on = false; }
      return { stop: 'gameChanged' };
    });
    try {
      setGame(game);
      scheduleAutosave(10_000);
      for (days of [0, 12]) {
        await runDays({ maxDays: 13 });
        setGame(null);
        const saved = await readSave(id);
        expect(saved?.date).toBe(date(days));
        expect(await getSaveMeta(id)).toMatchObject({ date: date(days), seq: days + 1 });
        setGame(saved);
      }
    } finally { setGame(null); resetSaveGuard(); vi.restoreAllMocks(); }
  });
  it.each(['manuelt', 'faneskift'])('telefon: %s gem må læse en hel dag, før Fortsæt går videre', async kind => {
    const { setGame } = await import('../src/game/state');
    const { autosaveNow, saveGame, readSave, resetSaveGuard } = await import('../src/game/save');
    const { runDays } = await import('../src/ui/dayRunner');
    const id = 'mobile-' + kind;
    const manual = kind === 'manuelt';
    const game = {
      id, date: '2001-10-07', manager: { name: 'Test' }, clubs: {}, players: {}, rng: 42, userClub: 1,
      fixtures: { 33: { id: 33, home: 1, away: 2, date: '2001-10-08' } }, pendingFixture: manual ? 33 : null,
      nextId: { news: 1 }, dayDone: false, options: { mode: 'authentic', autosave: !manual },
    } as unknown as import('../src/game/types').GameState;
    const commit = Promise.withResolvers<void>(), writing = Promise.withResolvers<void>();
    vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
    vi.spyOn(await import('../src/game/dayMem'), 'releaseDayMem').mockImplementation(() => {});
    db.beforeCommit = () => { writing.resolve(); return commit.promise; };
    let write: Promise<unknown> | undefined;
    try {
      setGame(game);
      if (manual) write = saveGame({ cloud: true });
      let done = false;
      const next = runDays({ maxDays: 2, onProgress: () => {
        // Fanen skjules i browserens pause mellem dagene, efter afterDay.
        setTimeout(() => { game.pendingFixture = 33; write = autosaveNow(); }, 0);
      } }).finally(() => { done = true; });
      await writing.promise;
      await new Promise(resolve => setTimeout(resolve, 0));
      expect(done).toBe(false);
      commit.resolve();
      await write;
      await expect(next).resolves.toEqual({ match: 33 });
      expect((await readSave(id))?.date).toBe('2001-10-07');
    } finally {
      db.beforeCommit = undefined;
      commit.resolve();
      vi.restoreAllMocks(); setGame(null); resetSaveGuard();
    }
  });
  it('telefon: tavst lager efter en dag bevarer sidste generation og blokerer næste dag, indtil gemmet er færdigt', async () => {
    const { setGame } = await import('../src/game/state');
    const { autosaveNow, flushAutosave, readSave, getSaveMeta, resetSaveGuard } = await import('../src/game/save');
    const { runDays, DaySavePending } = await import('../src/ui/dayRunner');
    const sim = await import('../src/game/sim');
    const id = 'mobile-late-commit';
    const game = { id, date: '2001-10-07', manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {}, rng: 42, options: { mode: 'authentic' } } as import('../src/game/types').GameState;
    const commit = Promise.withResolvers<void>(), writing = Promise.withResolvers<void>();
    vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
    vi.spyOn(await import('../src/game/dayMem'), 'releaseDayMem').mockImplementation(() => {});
    const run = vi.spyOn(sim, 'runUntil').mockImplementation(async opts => {
      game.date = '2001-10-08';
      await vi.advanceTimersByTimeAsync(5000);
      await opts.afterDay!();
      game.date = '2001-10-09';
      return {};
    });
    try {
      setGame(game);
      await autosaveNow();
      db.beforeCommit = () => { writing.resolve(); return commit.promise; };
      vi.useFakeTimers();
      const next = () => runDays({ maxDays: 2 }).catch(e => e);
      const first = next();
      await writing.promise;
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await first).toBeInstanceOf(DaySavePending);
      expect((await readSave(id))?.date).toBe('2001-10-07');
      expect(await getSaveMeta(id)).toMatchObject({ seq: 1 });
      const retry = next();
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await retry).toBeInstanceOf(DaySavePending);
      expect(run).toHaveBeenCalledOnce();
      commit.resolve();
      await flushAutosave();
      expect((await readSave(id))?.date).toBe('2001-10-08');
      expect(await getSaveMeta(id)).toMatchObject({ seq: 2 });
      expect(game.date).toBe('2001-10-08');
    } finally {
      db.beforeCommit = undefined;
      commit.resolve();
      vi.useRealTimers(); vi.restoreAllMocks(); setGame(null); resetSaveGuard();
    }
  });
  it.each([false, true])('åbningsfejl udløser ét genforsøg uden at ofre backup (vedvarende: %s)', async permanent => {
    const save = (v: number) => writeSave('g', [bytes(64, v)], { v }, undefined, () => v === 2);
    await save(1);
    await save(2);
    const error = new DOMException('Encountered full disk while opening backing store for indexedDB.open.', 'QuotaExceededError');
    let attempts = 0;
    db.failOn = key => key.startsWith('savec:') && (++attempts === 1 || permanent) ? error : undefined;
    const delay = retry.delayMs;
    retry.delayMs = 0;
    try {
      if (permanent) await expect(save(3)).rejects.toBe(error);
      else await save(3);
    } finally { retry.delayMs = delay; }
    await same(await readSaveBlob('g~prev'), bytes(64, 1));
    await same(await readSaveBlob('g'), bytes(64, permanent ? 2 : 3));
    expect(attempts).toBe(2);
    expect(usingSmallChunks()).toBe(false);
    expect(chunksOf('g')).toBe(2);
  });
  it('rundtur over flere bidder, metadata skrives, kun én generation bliver', async () => {
    const a = bytes(CHUNK_BYTES * 2 + 123);
    await writeSave('g', new Blob([a]), { id: 'g' });
    await same(await readSaveBlob('g'), a);
    expect(db.m.get('meta:g')).toEqual({ id: 'g' });
    const b = bytes(1000, 7);
    await writeSave('g', new Blob([b]), { id: 'g' });
    await same(await readSaveBlob('g'), b);
    expect(chunksOf('g')).toBe(1);
  });
  it('to gem af samme spil på én gang flettes ikke (manifestet peger aldrig på slettede bidder)', async () => {
    const a = bytes(CHUNK_BYTES * 2 + 9, 3), b = bytes(CHUNK_BYTES + 1, 5);
    await Promise.all([writeSave('g', new Blob([a]), { v: 'a' }), writeSave('g', new Blob([b]), { v: 'b' })]);
    await same(await readSaveBlob('g'), b);
    expect(db.m.get('meta:g')).toEqual({ v: 'b' });
    expect(chunksOf('g')).toBe(2);
  });
  it.each(['rotation', 'afvist', 'skrivefejl'])('samme tid og tilfældige suffiks: %s må ikke overskrive det bekræftede gem', async mode => {
    vi.spyOn(Date, 'now').mockReturnValue(1798590600000);
    vi.spyOn(Math, 'random').mockReturnValue(0.123456);
    vi.stubGlobal('crypto', mode === 'afvist' ? undefined : { randomUUID: () => 'samme-id' });
    try {
      await writeSave('g', new Blob(['A']), { seq: 1 });
      if (mode === 'skrivefejl') db.failOn = key => key === 'save:g' ? new Error('aborted') : undefined;
      const second = writeSave('g', new Blob(['B']), { seq: 2 }, undefined, () => true,
        commit => !commit || mode !== 'afvist');
      if (mode === 'skrivefejl') await expect(second).rejects.toMatchObject({ phase: 'commit' });
      else await second;
      const rotated = mode === 'rotation';
      expect(db.m.get('meta:g')).toMatchObject({ seq: rotated ? 2 : 1 });
      expect(await (await readSaveBlob('g'))?.text()).toBe(rotated ? 'B' : 'A');
      expect(await (await readSaveBlob('g~prev'))?.text()).toBe(rotated ? 'A' : undefined);
      expect(await sweepSaveChunks(false)).toMatchObject({ gens: rotated ? 2 : 1, orphans: 0 });
    } finally { vi.unstubAllGlobals(); vi.restoreAllMocks(); }
  });
  it('ny og gammel generation følger samme ti minutters frist, også når en gammel backup er i brug', async () => {
    const now = 1798590600000, old = now.toString(36) + 'abcd';
    const clock = vi.spyOn(Date, 'now').mockReturnValue(now);
    try {
      db.m.set('save:g', { v: 2, gen: old, n: 1, size: 3 });
      db.m.set('meta:g', { seq: 1 });
      db.m.set(`savec:g:${old}:0`, bytes(3).buffer);
      await writeSave('g', [bytes(4)], { seq: 2 }, undefined, () => true);
      const gen = (db.m.get('save:g') as { gen: string }).gen;
      // Ældre faner læser stadig tidspunktet sådan.
      expect(parseInt(gen.slice(0, -4), 36)).toBe(now);
      for (const key of [gen, old]) db.m.set(`savec:gone:${key}:0`, bytes(2).buffer);
      clock.mockReturnValue(now + SWEEP_MIN_AGE_MS);
      expect((await sweepSaveChunks()).swept).toBe(0);
      clock.mockReturnValue(now + SWEEP_MIN_AGE_MS + 1);
      expect((await sweepSaveChunks()).swept).toBe(2);
      await same(await readSaveBlob('g'), bytes(4));
      await same(await readSaveBlob('g~prev'), bytes(3));
    } finally { clock.mockRestore(); }
  });
  it('en anden fanes første bid bevares, mens denne fane gemmer og skifter backup', async () => {
    const save = (v: string) => writeSave('g', new Blob([v]), { v }, undefined, () => true);
    await save('før');
    await save('nu');
    const gen = Date.now().toString(36) + 'abcd';
    const key = `savec:g:${gen}:`;
    db.m.set(key + 0, bytes(5).buffer);
    await save('senere');
    await same(await readSaveBlob('g~prev'), new TextEncoder().encode('nu'));
    expect(await (await readSaveBlob('g'))?.text()).toBe('senere');
    db.m.set(key + 1, bytes(2, 6).buffer);
    db.m.set('save:g', { v: 2, gen, n: 2, size: 7, cs: 5 });
    await same(await readSaveBlob('g'), Uint8Array.of(...bytes(5), ...bytes(2, 6)));
    expect(chunksOf('g')).toBe(4);
  });
  it('kontoskift under skrivning af en skykopi skal bevare det lokale gem', async () => {
    const { storeSave } = await import('../src/game/save');
    const local = { id: 'g', manager: 'Test', club: 'C', date: '2001-10-07', saved: '2026-12-22T01:00:00Z', seq: 1 };
    await writeSave('g', new Blob(['før']), local);
    let active = true;
    db.failOn = key => { if (key.startsWith('savec:g:')) active = false; };
    const file = new Blob([JSON.stringify({ id: 'g', date: local.date, manager: {}, clubs: {}, players: {}, fixtures: {}, comps: {}, leagues: {}, staff: {}, offers: [], news: [] })]);
    try {
      await expect(storeSave(local, file, { listed: local, current: () => active })).rejects.toThrow('save-changed');
      expect(active).toBe(false);
      expect(await (await readSaveBlob('g'))?.text()).toBe('før');
      expect(chunksOf('g')).toBe(1);
    } finally { db.failOn = null; }
  });
  it.each(['sky', 'lokalt'])('en nyere generation under skrivning af bidder skal bevares (%s)', async source => {
    const { saveGame, storeSave, resetSaveGuard, setCloudHook } = await import('../src/game/save');
    const { setGame } = await import('../src/game/state');
    const local = { id: 'g', manager: 'Test', club: 'C', date: '2001-10-07', saved: '2026-12-22T01:00:00Z', seq: 1 };
    const next = { ...local, date: '2001-10-08', saved: '2026-12-22T02:00:00Z', seq: 2 };
    const latest = { ...next, date: '2001-10-09', saved: '2026-12-22T03:00:00Z', seq: 3 };
    const hook = vi.fn();
    resetSaveGuard();
    setCloudHook(hook);
    try {
      await writeSave(local.id, new Blob(['før']), local);
      setGame({ id: 'g', date: next.date, manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {}, rng: 42, options: { mode: 'authentic' } } as import('../src/game/types').GameState);
      db.failOn = k => {
        if (!k.startsWith('savec:g:')) return;
        // Den anden fane har afsluttet sin transaktion efter vores opslag før skrivning.
        db.failOn = null;
        db.m.set('save:g~prev', { ...db.m.get('save:g') as object, of: 'g' });
        db.m.set('meta:g~prev', { ...local, id: 'g~prev', prev: true });
        db.m.set('save:g', new Blob(['seneste']));
        db.m.set('meta:g', latest);
      };
      if (source === 'sky') {
        const file = new Blob([JSON.stringify({ id: next.id, date: next.date, manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {}, comps: {}, leagues: {}, staff: {}, offers: [], news: [] })]);
        await expect(storeSave(next, file, { listed: local })).rejects.toThrow('save-changed');
      }
      else await expect(saveGame()).rejects.toMatchObject({ name: 'SaveConflictError', current: latest });
      expect(db.m.get('meta:g')).toEqual(latest);
      expect(await (await readSaveBlob('g'))?.text()).toBe('seneste');
      expect(await (await readSaveBlob('g~prev'))?.text()).toBe('før');
      expect(hook).not.toHaveBeenCalled();
      expect(chunksOf('g')).toBe(1);
    } finally { setGame(null); setCloudHook(null); resetSaveGuard(); }
  });
  it('samtidige gem fra samme spil kan bygge videre på hinanden uden falsk konflikt', async () => {
    const { saveGame, resetSaveGuard } = await import('../src/game/save');
    const { setGame } = await import('../src/game/state');
    resetSaveGuard();
    const first = Promise.withResolvers<void>(), finish = Promise.withResolvers<void>();
    db.beforeCommit = () => { first.resolve(); return finish.promise; };
    const lookup = Promise.withResolvers<void>();
    const read = db.m.get.bind(db.m);
    try {
      setGame({ id: 'g', date: '2001-10-07', manager: { name: 'Test' }, clubs: {}, players: {}, fixtures: {}, rng: 42, options: { mode: 'authentic' } } as import('../src/game/types').GameState);
      const a = saveGame();
      await first.promise;
      db.m.get = key => { if (key === 'meta:g') lookup.resolve(); return read(key); };
      const b = saveGame({ cloud: true });
      await lookup.promise;
      finish.resolve();
      expect((await Promise.all([a, b])).map(m => m.seq)).toEqual([1, 2]);
      expect((await saveGame()).seq).toBe(3);
    } finally {
      finish.resolve(); db.m.get = read; db.beforeCommit = undefined;
      setGame(null); resetSaveGuard();
    }
  });
  it('ved oprydning kan en gammel generation være blevet backup, efter nøglerne blev hentet', async () => {
    const gen = (Date.now() - 2 * SWEEP_MIN_AGE_MS).toString(36) + 'abcd';
    const initial = { v: 2, size: 3, n: 1, gen };
    db.m.set('save:g', initial);
    db.m.set(`savec:g:${gen}:0`, bytes(3).buffer);
    const sweeping = sweepSaveChunks();
    // Nøglerne afspejler situationen før første rotation.
    db.m.set('save:g~prev', { ...initial, of: 'g' });
    db.m.set('save:g', new Blob(['nu']));
    expect((await sweeping).swept).toBe(0);
    await same(await readSaveBlob('g~prev'), bytes(3));
  });
  it('frossen fane må ikke bekræfte en generation, som mangler første bid efter oprydning', async () => {
    await writeSave('g', [bytes(5)], { v: 1 });
    const blob = new Blob([bytes(CHUNK_BYTES + 1)]);
    const slice = blob.slice.bind(blob);
    blob.slice = (i, j) => {
      if (i) {
        const first = [...db.m.keys()].find(k => k.startsWith('savec:g:') && (db.m.get(k) as ArrayBuffer).byteLength === CHUNK_BYTES);
        expect(first).toBeTruthy();
        db.m.delete(first!);
      }
      return slice(i, j);
    };
    await expect(writeSave('g', blob, { v: 2 })).rejects.toMatchObject({ phase: 'commit' });
    await same(await readSaveBlob('g'), bytes(5));
    expect(db.m.get('meta:g')).toEqual({ v: 1 });
    expect(chunksOf('g')).toBe(1);
  });
  it('oprydning genkontrollerer en gammel, netop færdigskrevet generation uden tidligere manifest', async () => {
    const gen = (Date.now() - 2 * SWEEP_MIN_AGE_MS).toString(36) + 'abcd';
    db.m.set(`savec:g:${gen}:0`, bytes(3).buffer);
    const sweeping = sweepSaveChunks();
    db.m.set('save:g', { v: 2, size: 3, n: 1, gen });
    expect((await sweeping).swept).toBe(0);
    await same(await readSaveBlob('g'), bytes(3));
  });
  it('en blob-fejl med vellykket genforsøg bevarer den eksisterende backup', async () => {
    await writeSave('g', [bytes(5)], { v: 1 });
    await writeSave('g', [bytes(6)], { v: 2 }, undefined, () => true);
    db.failOn = k => {
      if (!k.startsWith('savec:')) return;
      db.failOn = null;
      return blobErr();
    };
    await writeSave('g', [bytes(7)], { v: 3 });
    await same(await readSaveBlob('g'), bytes(7));
    await same(await readSaveBlob('g~prev'), bytes(5));
    expect(db.m.get('meta:g~prev')).toMatchObject({ v: 1 });
  });
  it('kvoteoprydning må ikke slette et gammelt selvstændigt gem med navnet Prev', async () => {
    await writeSave('g~prev', [bytes(7)], { id: 'g~prev', name: 'Prev' });
    expect(await dropPrevBackups()).toBe(0);
    await writeSave('g', [bytes(5)], { id: 'g' });
    await writeSave('g', [bytes(6)], { id: 'g' }, undefined, () => true);
    await deleteSaveData('g');
    expect(db.m.get('meta:g~prev')).toMatchObject({ name: 'Prev' });
    await same(await readSaveBlob('g~prev'), bytes(7));
  });
  it('gammelt format (Blob under save:<id>) kan stadig læses', async () => {
    const a = bytes(500);
    db.m.set('save:old', new Blob([a]));
    await same(await readSaveBlob('old'), a);
    expect(await readSaveBlob('findes-ikke')).toBeUndefined();
  });
  it('afbrudt gem ødelægger ikke det forrige og melder fase og størrelse', async () => {
    const a = bytes(CHUNK_BYTES + 5);
    await writeSave('g', new Blob([a]), { v: 1 });
    db.failOn = (k) => (k.startsWith('savec:g:') ? null : undefined); // WebKit: fejl = null
    const e = await writeSave('g', new Blob([bytes(CHUNK_BYTES * 3)]), { v: 2 }).catch((x) => x);
    expect(e).toBeInstanceOf(SavePhaseError);
    expect(e.phase).toBe('chunk');
    expect(e.message).toMatch(/phase=chunk#0 size=12\.0MB cause=null/);
    db.failOn = null;
    await same(await readSaveBlob('g'), a);
    expect(db.m.get('meta:g')).toEqual({ v: 1 });
    expect(chunksOf('g')).toBe(2);
  });
  it('kvotefejl kastes uændret; commit-fase meldes; sletning fjerner bidderne', async () => {
    const q = Object.assign(new Error('full'), { name: 'QuotaExceededError' });
    db.failOn = () => q;
    await expect(writeSave('g', new Blob([bytes(10)]), {})).rejects.toBe(q);
    db.failOn = (k) => (k === 'save:g' ? new Error('x') : undefined);
    await expect(writeSave('g', new Blob([bytes(10)]), {})).rejects.toMatchObject({ phase: 'commit' });
    db.failOn = null;
    await writeSave('g', new Blob([bytes(10)]), {});
    await deleteSaveData('g');
    expect(db.m.size).toBe(0);
  });
  it.each(['meta:g', 'save:g', 'meta:g~prev', 'save:g~prev'])('fejl på %s ved commit bevarer både det sidste gem og dets forrige version', async key => {
    const save = (v: number) => writeSave('g', [bytes(64, v)], { v }, undefined, () => true);
    await save(1);
    await save(2);
    db.failOn = k => k === key ? new Error('transaction failed') : undefined;
    await expect(save(3)).rejects.toMatchObject({ phase: 'commit' });
    expect(db.m.get('meta:g')).toMatchObject({ v: 2 });
    expect(db.m.get('meta:g~prev')).toMatchObject({ v: 1 });
    await same(await readSaveBlob('g'), bytes(64, 2));
    await same(await readSaveBlob('g~prev'), bytes(64, 1));
    expect(chunksOf('g')).toBe(2);
  });
  it('spilskift under skrivning af bidder rydder kun det opgivne gems bidder', async () => {
    await writeSave('g', [bytes(64)], { v: 1 });
    let active = true;
    db.failOn = k => { if (k.startsWith('savec:')) active = false; };
    await writeSave('g', [bytes(64, 2)], { v: 2 }, undefined, () => true, () => active);
    await same(await readSaveBlob('g'), bytes(64));
    expect(db.m.get('meta:g')).toEqual({ v: 1 });
    expect(db.m.has('save:g~prev')).toBe(false);
    expect(chunksOf('g')).toBe(1);
  });
  it('(8/12) kvotefejl på de store bidder: samme gem i små bidder lykkes (resten af sessionen); fejler også de små, meldes fase/bid/størrelse i diagnosen', async () => {
    const q = Object.assign(new Error('quota'), { name: 'QuotaExceededError', code: 22 });
    const data = bytes(CHUNK_BYTES + 5000, 3);
    let firstGen = '';
    db.failOn = (k) => { if (!k.startsWith('savec:')) return undefined; const gen = k.split(':')[2]; firstGen ||= gen; return gen === firstGen ? q : undefined; };
    await writeSave('g', [data], { id: 'g' });
    expect(usingSmallChunks()).toBe(true);
    await same(await readSaveBlob('g'), data);
    resetSaveStore();
    db.m.clear();
    db.failOn = () => q;
    await expect(writeSave('h', [data], {})).rejects.toBe(q);
    expect(chunksOf('h')).toBe(0);
    expect(await saveStoreDiagText()).toMatch(/saves=0 .* fail=chunk#0\/\d+:4\.0MB:small:QuotaExceededError#22$/);
  });
  it('(14/12) kvotefejl også på små bidder i 40-batcher: færre bidder pr. transaktion (4, så 1) lykkes og læses bit for bit', async () => {
    const data = bytes(SMALL_CHUNK_BYTES * 50 + 17, 5);
    db.maxBatch = 1;
    db.setFails = true;
    await writeSave('q', [data], { id: 'q' });
    expect(usingSmallChunks()).toBe(true);
    await same(await readSaveBlob('q'), data);
    expect(chunksOf('q')).toBe(51);
  });
  it('bytes som bidder (komprimeringens uddata) deles op uden Blob – skæve grænser', async () => {
    const a = bytes(CHUNK_BYTES * 2 + 777, 9);
    const parts = [a.slice(0, 5), a.slice(5, CHUNK_BYTES + 3), a.slice(CHUNK_BYTES + 3, CHUNK_BYTES * 2 + 100), a.slice(CHUNK_BYTES * 2 + 100)];
    await writeSave('p', parts, { id: 'p' });
    await same(await readSaveBlob('p'), a);
    expect(chunksOf('p')).toBe(3);
    expect(db.m.get('save:p')).toMatchObject({ v: 2, n: 3, size: a.length });
  });
  it('ulæselig Blob (WebKit NotReadableError) melder fase buffer; de samme data som bidder lykkes', async () => {
    const bad = new Blob([bytes(100)]);
    const nre = Object.assign(new Error('The I/O read operation failed.'), { name: 'NotReadableError' });
    bad.slice = () => ({ arrayBuffer: () => Promise.reject(nre) }) as unknown as Blob;
    const e = await writeSave('g', bad, {}).catch((x) => x);
    expect(e).toMatchObject({ phase: 'buffer' });
    expect(e.message).toMatch(/phase=buffer size=0\.0MB cause=NotReadableError/);
    expect(chunksOf('g')).toBe(0);
    await writeSave('g', [bytes(100)], {});
    await same(await readSaveBlob('g'), bytes(100));
  });
  it('gzip-uddata som bidder pakkes ud til samme tekst og gemmes', async () => {
    const text = JSON.stringify({ x: Array.from({ length: 20000 }, (_, i) => i * 7) });
    const gz = await gzipChunks([text]);
    expect(gz.every((b) => b instanceof Uint8Array)).toBe(true);
    await writeSave('z', gz, {});
    expect(await gunzipText((await readSaveBlob('z'))!)).toBe(text);
  });
  it('oprydning: forældreløse generationer ældre end 10 min slettes, den levende og unge bliver', async () => {
    await writeSave('g', [bytes(CHUNK_BYTES + 1)], { id: 'g' });
    const live = (db.m.get('save:g') as { gen: string }).gen;
    const old = (Date.now() - SWEEP_MIN_AGE_MS - 60_000).toString(36) + 'abcd';
    const young = (Date.now() - 1000).toString(36) + 'wxyz';
    for (let i = 0; i < 3; i++) db.m.set(`savec:g:${old}:${i}`, new ArrayBuffer(8));
    db.m.set(`savec:g:${young}:0`, new ArrayBuffer(8));
    db.m.set(`savec:gone:${old}:0`, new ArrayBuffer(8)); // spillet er slettet, bidden blev
    expect(await saveStoreDiagText()).toBe('saves=1 chunks=7 gens=4 orphans=5/3g liveMB=4');
    const d = await sweepSaveChunks(true);
    expect(d).toMatchObject({ saves: 1, chunks: 7, orphans: 5, swept: 4 });
    const left = [...db.m.keys()].filter((k) => k.startsWith('savec:')).sort();
    expect(left).toEqual([`savec:g:${live}:0`, `savec:g:${live}:1`, `savec:g:${young}:0`].sort());
    await same(await readSaveBlob('g'), bytes(CHUNK_BYTES + 1));
  });
  // Windows/Chrome 24/11: "DataError Failed to write blobs (IOError)" – værdier over 64 KB lægges i en blob-fil, som ikke kunne skrives
  const blobErr = () => Object.assign(new Error('Failed to write blobs (IOError)'), { name: 'DataError' });
  it('afvist adgang ændrer ikke bidstørrelsen og bevarer både gemmet og backuppen', async () => {
    await writeSave('g', [bytes(32, 1)], { id: 'g', seq: 1 });
    await writeSave('g', [bytes(32, 2)], { id: 'g', seq: 2 }, undefined, () => true);
    const denied = new DOMException('The user denied permission to access the database.', 'UnknownError');
    db.failOn = k => k.startsWith('savec:') ? denied : undefined;
    await expect(writeSave('g', [bytes(32, 3)], { id: 'g', seq: 3 })).rejects.toMatchObject({ cause: denied });
    await same(await readSaveBlob('g'), bytes(32, 2));
    await same(await readSaveBlob('g~prev'), bytes(32, 1));
    expect(usingSmallChunks()).toBe(false);
  });
  // Windows/Chrome 10/12: "UnknownError Internal error." (LevelDB-backenden) – samme gem i små bidder på en ny forbindelse
  it('UnknownError Internal error: store bidder fejler, samme gem lykkes i små bidder', async () => {
    const a = bytes(CHUNK_BYTES + 777, 5);
    const origSet = db.m.set.bind(db.m);
    db.m.set = (k: string, v: unknown) => { if (k.startsWith('savec:') && v instanceof ArrayBuffer && v.byteLength > 64 * 1024) throw Object.assign(new Error('Internal error.'), { name: 'UnknownError' }); return origSet(k, v); };
    await writeSave('u', [a], { v: 1 });
    db.m.set = origSet;
    expect(usingSmallChunks()).toBe(true);
    await same(await readSaveBlob('u'), a);
  });
  it('blob-fejl: samme gem skrives igen i små bidder (< 64 KB, ingen blob-fil) og læses bit for bit; resten af sessionen små bidder', async () => {
    const a = bytes(CHUNK_BYTES * 2 + 4321, 11);
    await writeSave('g', [a.slice(0, 100)], { v: 1 });
    // en bid > 64 KB kan ikke skrives (som Chrome uden plads til blob-filen); små værdier lykkes
    const origSet = db.m.set.bind(db.m);
    db.m.set = (k: string, v: unknown) => { if (k.startsWith('savec:') && v instanceof ArrayBuffer && v.byteLength > 64 * 1024) throw blobErr(); return origSet(k, v); };
    await writeSave('g', [a.slice(0, 5), a.slice(5)], { v: 2 });
    db.m.set = origSet;
    expect(usingSmallChunks()).toBe(true);
    await same(await readSaveBlob('g'), a);
    expect(db.m.get('meta:g')).toEqual({ v: 2 });
    const man = db.m.get('save:g') as { n: number; cs: number; size: number };
    expect(man).toMatchObject({ cs: SMALL_CHUNK_BYTES, size: a.length, n: Math.ceil(a.length / SMALL_CHUNK_BYTES) });
    expect(chunksOf('g')).toBe(man.n); // ingen halve bidder fra det fejlede forsøg, ingen gamle generationer
    expect([...db.m.values()].every((v) => !(v instanceof ArrayBuffer) || v.byteLength <= SMALL_CHUNK_BYTES)).toBe(true);
    // næste gem går direkte i små bidder
    const b = bytes(SMALL_CHUNK_BYTES * 3 + 1, 4);
    await writeSave('g', [b], {});
    await same(await readSaveBlob('g'), b);
    expect(chunksOf('g')).toBe(4);
  });
  it('fejler også de små bidder: SavePhaseError (lagerproblem), det forrige gem urørt, ingen halve bidder; gamle forældreløse ryddes', async () => {
    const a = bytes(1000, 2);
    await writeSave('g', [a], { v: 1 });
    const old = (Date.now() - SWEEP_MIN_AGE_MS - 60_000).toString(36) + 'abcd';
    db.m.set(`savec:g:${old}:0`, new ArrayBuffer(8));
    db.failOn = (k) => (k.startsWith('savec:') ? blobErr() : undefined);
    const e = await writeSave('g', [bytes(CHUNK_BYTES + 9)], { v: 2 }).catch((x) => x);
    expect(e).toBeInstanceOf(SavePhaseError);
    expect(e.message).toMatch(/phase=chunk#0 size=4\.0MB small cause=DataError Failed to write blobs/);
    expect(isStorageProblem(e)).toBe(true);
    db.failOn = null;
    await same(await readSaveBlob('g'), a);
    expect(db.m.get('meta:g')).toEqual({ v: 1 });
    expect(chunksOf('g')).toBe(1);
  });
  it('(5/12) fuld kvote: dropPrevBackups sletter den rullende backup og dens generation, gemmet selv er urørt', async () => {
    const a = bytes(CHUNK_BYTES + 10), b = bytes(CHUNK_BYTES + 20, 3);
    await writeSave('g', new Blob([a]), { id: 'g' });
    await writeSave('g', new Blob([b]), { id: 'g' }, undefined, () => true);
    expect(db.m.get('save:g~prev')).toBeTruthy();
    expect(chunksOf('g')).toBe(4);
    expect(await dropPrevBackups()).toBe(2);
    expect(db.m.has('save:g~prev')).toBe(false);
    expect(db.m.has('meta:g~prev')).toBe(false);
    expect(chunksOf('g')).toBe(2);
    await same(await readSaveBlob('g'), b);
    expect(await dropPrevBackups()).toBe(0);
  });
});
