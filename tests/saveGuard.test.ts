// (5/12, ejerens datatab ved 2 faner) fanelåsen (én aktiv fane pr. spil), gem-vagten (et ældre gem overskriver aldrig et nyere – lokalt og i
// skyen) og den rullende backup `<id>~prev`.
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; }, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }; });
const db = vi.hoisted(() => ({ m: new Map<string, unknown>(), onChunk: undefined as (() => void) | undefined }));
vi.mock('../src/game/saveRecords', () => import('./helpers/saveRecords'));
vi.mock('idb-keyval', () => ({
  get: async (k: string) => db.m.get(k),
  set: async (k: string, v: unknown) => { db.m.set(k, v); if (k.startsWith('savec:')) db.onChunk?.(); },
  update: async (k: string, change: (v: unknown) => unknown) => { db.m.set(k, change(db.m.get(k))); },
  setMany: async (es: [string, unknown][]) => { for (const [k, v] of es) db.m.set(k, v); },
  getMany: async (ks: string[]) => ks.map((k) => db.m.get(k)),
  del: async (k: string) => { db.m.delete(k); },
  delMany: async (ks: string[]) => { for (const k of ks) db.m.delete(k); },
  keys: async () => [...db.m.keys()],
  createStore: () => undefined,
}));
import { createTabLock, type TabLockEnv } from '../src/game/tabLock';
import { deleteSave, staleWrite, baseOf, storeSave, storedLegacyExt, storedSaveKind, listSaves, namedSaveId, type SaveMeta } from '../src/game/save';
import { readSaveBlob, readSaveVersion, sweepSaveChunks, writeSave, deleteSaveData } from '../src/game/saveStore';
import { cloudConflict } from '../api/_lib/saveGuard';

/** Web Locks som i browseren: `steal` afviser den hidtidige indehavers løfte med AbortError */
function fakeLocks() {
  const held = new Map<string, (e: Error) => void>();
  return {
    request(name: string, opts: { steal?: boolean }, cb: (l: unknown) => Promise<unknown>) {
      return new Promise((resolve, reject) => {
        const prev = held.get(name);
        if (prev && opts.steal) { const e = new Error('stolen'); e.name = 'AbortError'; prev(e); }
        held.set(name, reject);
        void cb({ name }).then((v) => { if (held.get(name) === reject) held.delete(name); resolve(v); });
      });
    },
  };
}
/** BroadcastChannel mellem faner (beskeden når ikke afsenderen selv) */
function fakeBus() {
  const subs: { f: (e: { data: unknown }) => void; ch: object }[] = [];
  return () => {
    const ch = {
      postMessage(m: unknown) { for (const s of subs) if (s.ch !== ch) s.f({ data: m }); },
      addEventListener(_t: 'message', f: (e: { data: unknown }) => void) { subs.push({ f, ch }); },
    };
    return ch;
  };
}
const tick = () => new Promise((r) => setTimeout(r, 0));

describe('fanelåsen', () => {
  it('Web Locks: åbnes samme spil i en ny fane, bliver den gamle inaktiv; andre spil og den nye fane røres ikke', async () => {
    const locks = fakeLocks();
    const a = createTabLock({ locks }), b = createTabLock({ locks }), c = createTabLock({ locks });
    let lost = 0;
    a.onInactive(() => { lost++; });
    a.claim('g1'); c.claim('g2');
    await tick();
    expect(a.isInactive()).toBe(false);
    b.claim('g1');
    await tick();
    expect(a.isInactive()).toBe(true);
    expect(lost).toBe(1);
    expect(b.isInactive()).toBe(false);
    expect(c.isInactive()).toBe(false);
  });
  it('Web Locks: et nyt spil i samme fane frigiver det gamle uden at fanen bliver inaktiv', async () => {
    const locks = fakeLocks();
    const a = createTabLock({ locks });
    a.claim('g1'); a.claim('g2');
    await tick();
    expect(a.isInactive()).toBe(false);
    // en anden fane åbner det gamle spil: a har det ikke længere
    createTabLock({ locks }).claim('g1');
    await tick();
    expect(a.isInactive()).toBe(false);
  });
  it('uden Web Locks: BroadcastChannel/localStorage-claim gør den gamle fane inaktiv', async () => {
    const bus = fakeBus();
    const env = (): TabLockEnv => ({ channel: bus() });
    const a = createTabLock(env()), b = createTabLock(env());
    a.claim('g1');
    expect(a.isInactive()).toBe(false);
    b.claim('g1');
    expect(a.isInactive()).toBe(true);
    expect(b.isInactive()).toBe(false);
    // kun localStorage-hændelsen
    let fire: (k: string | null, v: string | null) => void = () => {};
    const store = { setItem(k: string, v: string) { fire(k, v); } };
    const c = createTabLock({ onStorage: (f) => { fire = f; } });
    c.claim('g3');
    createTabLock({ storage: store }).claim('g3');
    expect(c.isInactive()).toBe(true);
  });
});

describe('gem-vagten', () => {
  const meta = (date: string, seq?: number, saved = `${date}T10:00:00Z`): SaveMeta => ({ id: 'g', manager: 'M', club: 'C', date, saved, ...(seq ? { seq } : {}) });
  const game = (date: string, name: string) => ({
    id: 'g', date, manager: { name }, players: {}, clubs: {}, fixtures: {}, rng: 42,
    comps: {}, leagues: {}, staff: {}, offers: [], news: [],
  });
  const fileOf = (date: string, name: string) => new Blob([JSON.stringify(game(date, name))]);
  it('lokal AI: autogem og genåbning bevarer værten, botten og et åbent stabsbud', async () => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { enableMultiplayer, emptySlot, withHuman } = await import('../src/game/humans');
    const { tabLock } = await import('../src/game/tabLock');
    const { pid: _pid, name: _name, ...person } = emptySlot('host', 'A', 1);
    const g = { ...game('2001-10-06', 'A'), ...person, fixes: ['staleOffers'],
      options: { mode: 'authentic', autosaveMode: 'changes' } } as ReturnType<typeof gs>;
    db.m.clear(); save.resetSaveGuard();
    try {
      setGame(g);
      expect((await save.saveGame()).seq).toBe(1);
      enableMultiplayer('host', 'A');
      g.localMp = true;
      g.humans!.push({ ...emptySlot('bot-2-3', 'B', 1), bot: { style: 'developer' } });
      g.date = '2001-10-07';
      g.cmStaffOffers = [{ club: 3, staff: 4, role: 'coach', date: g.date, wage: 100, years: 2, signOn: 0, hold: 51 }];
      withHuman('bot-2-3', () => { g.shortlist = [44]; });
      save.scheduleAutosave(10_000);
      g.lastActionIdx = 0;
      expect(await save.flushForReload()).toBe(false);
      expect(db.m.get('meta:g')).toMatchObject({ seq: 1, date: '2001-10-06' });
      delete g.lastActionIdx;
      expect(await save.flushForReload()).toBe(true);
      expect(db.m.get('meta:g')).toMatchObject({ seq: 2, date: g.date });
      expect((await save.saveGame({ cloud: true })).seq).toBe(3);
      setGame(null);
      expect(await save.loadGame('g')).toBe(true);
      expect(gs()).toMatchObject({ active: 'host', localMp: true, date: g.date, cmStaffOffers: g.cmStaffOffers });
      expect(withHuman('bot-2-3', () => [gs().manager.name, gs().shortlist])).toEqual(['B', [44]]);
      expect(gs().manager.name).toBe('A');
    } finally { tabLock.drop(); setGame(null); save.resetSaveGuard(); db.m.clear(); }
  });
  it('localMp alene gør ikke online, draft eller beskadigede pladser til lokale gem', async () => {
    const { emptySlot } = await import('../src/game/humans');
    const host = emptySlot('host', 'A', 1);
    const bot = { ...emptySlot('bot-2-3', 'B', 1), bot: { style: 'trader' } };
    const date = '2001-10-07';
    const state = { ...game(date, 'A'), ...host, active: 'host', localMp: true, humans: [host, bot] };
    db.m.clear();
    for (const change of [{ localMp: false }, { lastActionIdx: 0 }, { draft: {} }, { active: bot.pid },
      { shortlist: null }, { humans: [host, null] }, { humans: [host, bot, bot] }, { humans: [host, { ...bot, news: null }] },
      { humans: [host, { ...bot, manager: { name: 'B' } }] }, { humans: [host, { ...bot, name: {} }] },
      { humans: [host, { ...bot, userClub: 99 }] }, { humans: [host, { ...bot, bot: { style: 'invalid' } }] },
      { humans: [host, emptySlot('guest', 'B', 1)] }]) {
      await expect(storeSave(meta(date, 1), new Blob([JSON.stringify({ ...state, ...change })]))).rejects.toThrow('invalid cloud save');
      expect(db.m.size).toBe(0);
    }
    await storeSave(meta(date, 1), new Blob([JSON.stringify(state)]));
    expect(db.m.get('meta:g')).toMatchObject({ seq: 1 });
    db.m.clear();
  });
  it.each(['comps', 'leagues', 'staff', 'news', 'offers'])('ufuldstændig skykopi uden %s må ikke erstatte to læsbare udgaver', async field => {
    db.m.clear();
    const date = '2001-10-07', local = meta(date, 2);
    await writeSave('g', fileOf(date, 'A'), meta(date, 1));
    await writeSave('g', fileOf(date, 'B'), local, undefined, () => true);
    const file = new Blob([JSON.stringify({ ...game(date, 'C'), [field]: undefined })]);
    await expect(storeSave(meta(date, 3), file, { listed: local })).rejects.toThrow('invalid cloud save');
    expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(date, 'B').text());
    expect(await (await readSaveBlob('g~prev'))?.text()).toBe(await fileOf(date, 'A').text());
  });
  it.each(['import', 'lokalt'])('%s uden turneringer må ikke efterlade den afviste fil som aktivt spil', async mode => {
    const { importSave, loadGame } = await import('../src/game/save');
    const { setGame, gs } = await import('../src/game/state');
    const current = game('2001-10-07', 'Current') as unknown as ReturnType<typeof gs>;
    const file = new File([JSON.stringify({ ...game('2001-10-07', 'Broken'), comps: null })], 'broken.json');
    try {
      setGame(current);
      if (mode === 'lokalt') await writeSave('g', file, meta('2001-10-07'));
      expect(await (mode === 'lokalt' ? loadGame('g') : importSave(file))).toBe(false);
      expect(gs()).toBe(current);
    } finally { setGame(null); db.m.clear(); }
  });
  it('det gamle navn Prev må ikke tilbydes eller åbnes som en rullende backup', async () => {
    const save = await import('../src/game/save');
    const { setGame } = await import('../src/game/state');
    const date = '2001-10-07';
    db.m.clear();
    try {
      await writeSave('g', fileOf(date, 'B'), meta(date, 2));
      await writeSave('g~prev', fileOf(date, 'Navn'), { ...meta(date), id: 'g~prev', name: 'Prev' });
      expect(await save.localPrev('g')).toBeUndefined();
      expect(await save.restorePrev('g')).toBe(false);
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect((await save.readSave('g~prev'))?.manager.name).toBe('Navn');
    } finally { save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it('gendannelse afviser en skykopi med en anden dato end den valgte inden spilskift', async () => {
    const save = await import('../src/game/save');
    const { setGame, hasGame } = await import('../src/game/state');
    db.m.clear();
    setGame(null);
    try {
      const selected = { ...meta('2001-10-08'), id: 'g~prev', prev: true };
      const file = new Blob([JSON.stringify({ ...game('2001-10-07', 'A'), leagues: {}, comps: {}, cups: {}, offers: [], staff: {}, news: [], fixes: ['staleOffers'] })]);
      expect(await save.restorePrev('g', file, undefined, { backup: selected })).toBe(false);
      expect(hasGame()).toBe(false);
      expect(db.m.size).toBe(0);
    } finally { save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['byt', 'ny backup', 'nyt hovedgem'])('gendannelse på samme dato følger det viste par: %s', async mode => {
    const save = await import('../src/game/save');
    const { setGame } = await import('../src/game/state');
    db.m.clear();
    const date = '2001-10-07';
    const data = (name: string) => new Blob([JSON.stringify({
      ...game(date, name), leagues: {}, comps: {}, cups: {}, offers: [], staff: {}, news: [], fixes: ['staleOffers'],
    })]);
    try {
      await writeSave('g', data('A'), meta(date, 1));
      await writeSave('g', data('B'), meta(date, 2), undefined, () => true);
      const pair = { main: await save.getSaveMeta('g'), backup: await save.localPrev('g') };
      if (mode === 'byt') {
        expect(await save.restorePrev('g', undefined, undefined, pair)).toBe(true);
        expect((await save.readSave('g'))?.manager.name).toBe('A');
        expect((await save.readSave('g~prev'))?.manager.name).toBe('B');
        expect(await save.restorePrev('g')).toBe(true);
        expect((await save.readSave('g'))?.manager.name).toBe('B');
        expect((await save.readSave('g~prev'))?.manager.name).toBe('A');
      } else {
        await writeSave('g', data('C'), meta(date, 3), undefined, () => mode === 'ny backup');
        await expect(save.restorePrev('g', undefined, undefined, pair)).rejects.toThrow('save-changed');
        expect((await save.readSave('g'))?.manager.name).toBe('C');
        expect((await save.readSave('g~prev'))?.manager.name).toBe(mode === 'ny backup' ? 'B' : 'A');
      }
      expect((await sweepSaveChunks(false)).orphans).toBe(0);
    } finally { save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['oprettet', 'ændret', 'slettet'])('en gammel navnebekræftelse kan ikke overskrive en kopi, der er %s i en anden fane', async mode => {
    const save = await import('../src/game/save');
    const { setGame, gs } = await import('../src/game/state');
    db.m.clear();
    const upload = vi.fn();
    save.setCloudHook(upload);
    try {
      setGame({ ...game('2001-10-07', 'A'), options: { mode: 'authentic' } } as ReturnType<typeof gs>);
      const name = 'Test', id = namedSaveId('g', name);
      const listed = mode === 'oprettet' ? undefined : { ...meta('2001-10-07'), id, name };
      const newer = mode === 'slettet' ? undefined : { ...meta('2001-10-07', undefined, '2001-10-07T10:01:00Z'), id, name };
      if (newer) await writeSave(id, fileOf(newer.date, 'B'), newer);
      await expect(save.saveGame({ name, listed, cloud: true })).rejects.toThrow('save-changed');
      expect(upload).not.toHaveBeenCalled();
      expect((await save.readSave(id))?.manager.name).toBe(newer ? 'B' : undefined);
      expect((await sweepSaveChunks(false)).orphans).toBe(0);
      await save.saveGame({ name, listed: newer, cloud: true });
      expect((await save.readSave(id))?.manager.name).toBe('A');
      expect(upload).toHaveBeenCalledOnce();
    } finally { save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['pakning', 'skrivefejl', 'anden konflikt', 'spillet ændret'])('Gem som kopi skifter ikke id eller fanelås ved %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame, notify } = await import('../src/game/state');
    const { tabLock } = await import('../src/game/tabLock');
    const storage = await import('../src/game/storageGuard');
    const date = '2001-10-07', upload = vi.fn();
    const active = { ...game(date, 'A'), options: { mode: 'authentic' } } as ReturnType<typeof gs>;
    db.m.clear();
    save.setCloudHook(upload);
    try {
      setGame(active);
      tabLock.claim('g');
      await writeSave('g', fileOf(date, 'B'), meta(date, 2));
      const current = new save.SaveConflictError('local', meta(date, 2));
      const next = new save.SaveConflictError('local', meta(date, 3));
      save.reportSaveConflict(current, 'g');
      if (mode === 'pakning') Object.assign(active, { cycle: active });
      if (mode === 'skrivefejl') vi.spyOn(storage, 'guardWrite').mockRejectedValueOnce(new Error('aborted'));
      if (mode === 'anden konflikt') db.onChunk = () => save.reportSaveConflict(next, 'g');
      if (mode === 'spillet ændret') db.onChunk = notify;
      await expect(save.saveAsCopy()).rejects.toThrow();
      expect(gs().id).toBe('g');
      expect(tabLock.current()).toBe('g');
      expect(save.currentConflict(mode === 'anden konflikt' ? next : current)).toBe(true);
      expect(upload).not.toHaveBeenCalled();
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect((await sweepSaveChunks(false)).orphans).toBe(0);
      db.onChunk = undefined;
      Reflect.deleteProperty(active, 'cycle');
      const copy = await save.saveAsCopy();
      expect(gs().id).toBe(copy.id);
      expect(tabLock.current()).toBe(copy.id);
      expect(save.saveConflictId()).toBeNull();
      expect((await save.readSave(copy.id))?.manager.name).toBe('A');
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect(upload).toHaveBeenCalledOnce();
    } finally {
      db.onChunk = undefined;
      vi.restoreAllMocks(); tabLock.drop(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear();
    }
  });
  it('et mobilgem mellem dage må ikke blande to spiltilstande, hvis spillet ændres under pakning', async () => {
    const save = await import('../src/game/save');
    const { gs, notify, setGame } = await import('../src/game/state');
    const trace = await import('../src/online/continueTrace');
    const device = await import('../src/ui/dbSize');
    const date = '2001-10-07';
    const active = { ...game(date, 'A'), options: { mode: 'authentic' }, payload: 'x'.repeat(1 << 20) };
    db.m.clear(); save.resetSaveGuard();
    try {
      vi.spyOn(device, 'lowMemMobile').mockReturnValue(true);
      vi.spyOn(trace, 'continueRunning').mockReturnValue(true);
      setGame(active as unknown as ReturnType<typeof gs>);
      await writeSave('g', fileOf(date, 'Før'), meta(date, 1));
      const channel = MessageChannel;
      vi.stubGlobal('MessageChannel', class extends channel {
        constructor() {
          super();
          queueMicrotask(() => { gs().manager.name = 'B'; notify(); });
        }
      });
      await save.autosaveNow();
      expect(gs().manager.name).toBe('B');
      expect((await save.readSave('g'))?.manager.name).toBe('Før');
      vi.unstubAllGlobals();
      await save.flushAutosave();
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect((await save.getSaveMeta('g'))?.seq).toBe(2);
    } finally { vi.unstubAllGlobals(); vi.restoreAllMocks(); setGame(null); save.resetSaveGuard(); db.m.clear(); }
  });
  it.each(['lokalt', 'sky'])('åbn navngivet gem %s: næste skrivning tilhører kopien, selv på samme dato', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { tabLock } = await import('../src/game/tabLock');
    const date = '2001-10-07', id = namedSaveId('g', 'Finale');
    const listed = { ...meta(date, 2), id, name: 'Finale' };
    const data = new Blob([JSON.stringify({ ...game(date, 'A'), options: { mode: 'authentic' }, fixes: ['staleOffers'] })]);
    const upload = vi.fn();
    db.m.clear(); save.resetSaveGuard(); setGame(null); tabLock.drop(); save.setCloudHook(upload);
    try {
      await writeSave('g', fileOf(date, 'B'), meta(date, 8));
      await writeSave(id, data, listed);
      if (mode === 'lokalt') expect(await save.loadGame(id)).toBe(true);
      else expect(await save.loadCloudGame({ ...listed, seq: 3 }, data, { listed })).toBe(true);
      const lock = tabLock.current();
      gs().manager.name = 'C';
      const saved = await save.saveGame();
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect(lock).toBe(id);
      expect(saved).toMatchObject({ id, name: 'Finale', seq: mode === 'lokalt' ? 3 : 4 });
      expect(upload.mock.calls[0][0].id).toBe(id);
      expect((await save.readSave(id))?.manager.name).toBe('C');
      expect(await save.restorePrev(id)).toBe(true);
      expect(gs().id).toBe(id);
      expect(gs().manager.name).toBe('A');
      expect((await save.getSaveMeta(id))?.name).toBe('Finale');
      expect(await save.restorePrev(id)).toBe(true);
      expect(gs().manager.name).toBe('C');
      expect((await save.readSave('g'))?.manager.name).toBe('B');
    } finally { tabLock.drop(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['lokalt', 'sky', 'uden lager'])('den rullende backup må ikke åbnes som selvstændigt gem: %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const date = '2001-10-07', id = 'g~prev';
    const data = fileOf(date, 'A');
    db.m.clear(); setGame(game(date, 'Aktiv') as ReturnType<typeof gs>);
    try {
      await writeSave('g', data, meta(date, 1));
      await writeSave('g', fileOf(date, 'B'), meta(date, 2), undefined, () => true);
      if (mode === 'lokalt') expect(await save.loadGame(id)).toBe(false);
      if (mode === 'sky') await expect(save.loadCloudGame({ ...meta(date), id }, fileOf(date, 'C'))).rejects.toThrow('invalid cloud save');
      if (mode === 'uden lager') expect(await save.loadGameFromBlob(data, id)).toBe(false);
      expect(gs().manager.name).toBe('Aktiv');
      expect((await save.readSave(id))?.manager.name).toBe('A');
      expect((await save.localPrev('g'))?.seq).toBe(1);
    } finally { save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it('navngivne gem: samme navn og andet navn efter genåbning holder én liste og separate generationer', async () => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { tabLock } = await import('../src/game/tabLock');
    const date = '2001-10-07', id = 'g~finale', name = 'Finale';
    const listed = { ...meta(date, 5), id, name };
    db.m.clear(); save.resetSaveGuard();
    try {
      setGame({ ...game(date, 'A'), id, options: { mode: 'authentic' } } as ReturnType<typeof gs>);
      await writeSave(id, fileOf(date, 'før'), listed);
      const saved = await save.saveGame({ name, listed });
      expect(saved).toMatchObject({ id, seq: 6, name });
      await expect(save.saveGame({ name, listed })).rejects.toThrow('save-changed');
      expect((await save.saveGame()).seq).toBe(7);
      gs().manager.name = 'B';
      const other = await save.saveGame({ name: 'Anden' });
      expect(other.id).toBe('g~anden');
      expect(gs().id).toBe(id);
      expect((await save.readSave(id))?.manager.name).toBe('A');
      expect(await save.loadGame(other.id)).toBe(true);
      expect(gs().id).toBe(other.id);
      expect(gs().manager.name).toBe('B');
    } finally { tabLock.drop(); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it('Gem som kopi efter en konflikt: arbejderens gamle id må ikke følge med i lokale eller uploadede bytes', async () => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { offerWorkerSave, sealWorkerSave, dropWorkerSave } = await import('../src/game/workerSave');
    const { serializeBytes, deserializeState } = await import('../src/game/snapshot');
    db.m.clear();
    const upload = vi.fn();
    save.setCloudHook(upload);
    try {
      setGame({ ...game('2001-10-07', 'A'), options: { mode: 'authentic' } } as ReturnType<typeof gs>);
      offerWorkerSave(gs(), Promise.resolve(await serializeBytes(gs())));
      sealWorkerSave();
      const { id } = await save.saveAsCopy();
      expect(id).not.toBe('g');
      const copy = await save.readSave(id);
      expect(copy?.id).toBe(id);
      expect(copy?.cmCarry).toEqual((await import('../src/game/carry')).captureCarry());
      expect((await deserializeState(upload.mock.calls[0][1])).id).toBe(id);
      expect(db.m.has('meta:g')).toBe(false);
    } finally { dropWorkerSave(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  const legacy = () => new Blob([JSON.stringify({
    ...game('2001-10-07', 'A'), dbKind: 'cm0102', dbYear: 2001, cmSaveVer: 1,
    clubs: { 1: { id: 1, name: 'Test', short: 'T', stadium: 'T Stadium', seats: 120000 } },
    leagues: {}, comps: {}, cups: {}, offers: [], staff: {}, news: [], fixes: ['staleOffers'],
  })]);
  it.each(['players', 'fixtures', 'clubs', 'comps'])('en ugyldig række i %s skal afvises før gendannelse', async field => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const date = '2001-10-07', active = game(date, 'Aktiv') as unknown as ReturnType<typeof gs>;
    db.m.clear();
    setGame(active);
    try {
      await writeSave('g', fileOf(date, 'B'), meta(date, 2));
      const file = new Blob([JSON.stringify({ ...game(date, 'Broken'), [field]: { 1: null } })]);
      expect(await save.restorePrev('g', file)).toBe(false);
      expect(gs() === active).toBe(true);
      expect((await save.readSave('g'))?.manager.name).toBe('B');
    } finally { save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it('genindlæsning skal afvente gendannelse; kun den bekræftede udgave sendes', async () => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const date = '2001-10-07', active = game(date, 'Aktiv') as unknown as ReturnType<typeof gs>;
    const cloud = vi.fn();
    save.setCloudHook(cloud);
    db.m.clear();
    setGame(active);
    try {
      await writeSave('g', fileOf(date, 'B'), meta(date, 2));
      const restoring = save.restorePrev('g', fileOf(date, 'A'), () => gs() === active);
      const reload = save.flushForReload();
      expect(await restoring).toBe(true);
      expect(await reload).toBe(false);
      expect(gs().manager.name).toBe('A');
      expect((await save.readSave('g~prev'))?.manager.name).toBe('B');
      expect(cloud).toHaveBeenCalledOnce();
      expect(cloud.mock.calls[0][0]).toMatchObject({ seq: 3, force: true, manager: 'A' });
      expect(await cloud.mock.calls[0][1].text()).toBe(await fileOf(date, 'A').text());
    } finally { save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['under upload', 'efter ny åbning'])('et almindeligt gem %s må ikke arve gendannelsens ret til at overskrive skyen', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const date = '2001-10-07', upload = vi.fn((_meta: SaveMeta) => true);
    db.m.clear();
    setGame(null);
    save.setCloudHook(upload, () => 'a');
    try {
      expect(await save.restorePrev('g', fileOf(date, 'A'))).toBe(true);
      if (mode === 'efter ny åbning') {
        setGame(null);
        expect(await save.loadGame('g')).toBe(true);
      }
      gs().manager.name = 'B';
      await save.saveGame({ cloud: true });
      expect(upload.mock.calls.map(([m]) => [m.manager, m.force])).toEqual([['A', true], ['B', undefined]]);
    } finally { save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['nyt hovedgem', 'fjernet backup', 'kontoskift', 'navnet Prev'])('afvist gendannelse bevarer det aktive spil og gem: %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame, subscribe } = await import('../src/game/state');
    const date = '2001-10-07', active = game(date, 'Aktiv') as unknown as ReturnType<typeof gs>;
    const data = (name: string) => new Blob([JSON.stringify({ ...game(date, name), fixes: ['staleOffers'] })]);
    db.m.clear();
    setGame(active);
    const switched = vi.fn(), off = subscribe(() => { if (gs() !== active) switched(); });
    const cloud = vi.fn();
    save.setCloudHook(cloud);
    try {
      const remote = mode === 'navnet Prev';
      await writeSave('g', data('A'), meta(date, 1));
      await writeSave('g', data('B'), meta(date, 2), undefined, () => !remote);
      if (remote) await writeSave('g~prev', data('Navn'), { ...meta(date), id: 'g~prev', name: 'Prev' });
      const backup = remote ? { ...meta(date, 1), id: 'g~prev', prev: true } : await save.localPrev('g');
      const main = await save.getSaveMeta('g');
      let same = true;
      db.onChunk = () => {
        if (mode === 'nyt hovedgem') db.m.set('meta:g', meta(date, 3));
        if (mode === 'fjernet backup') { db.m.delete('save:g~prev'); db.m.delete('meta:g~prev'); }
        if (mode === 'kontoskift') same = false;
      };
      const restored = save.restorePrev('g', remote ? data('A') : undefined, () => same, { main, backup });
      await expect(restored).rejects.toThrow('save-changed');
      expect(gs() === active).toBe(true);
      expect(switched).not.toHaveBeenCalled();
      expect((await save.readSave('g'))?.manager.name).toBe('B');
      expect((await save.readSave('g~prev'))?.manager.name).toBe(remote ? 'Navn' : mode === 'fjernet backup' ? undefined : 'A');
      expect(cloud).not.toHaveBeenCalled();
    } finally { db.onChunk = undefined; off(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['fetch', 'json', 'svar', 'andet spil'])('valgfrit stadionopslag ved gendannelse: %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    db.m.clear();
    const started = Promise.withResolvers<void>(), late = Promise.withResolvers<void>();
    const json = vi.fn(async () => {
      started.resolve();
      if (mode === 'json') await late.promise;
      return { clubs: [[1, 'Test', '', 0, '', 'Test Park', 12000]] };
    });
    const fetch = vi.fn(async (_url: string, _opts?: RequestInit) => {
      if (mode !== 'json') started.resolve();
      if (mode !== 'json') await late.promise;
      return { ok: true, json };
    });
    vi.stubGlobal('fetch', fetch);
    vi.useFakeTimers();
    const read = (mode === 'andet spil' ? save.restorePrev('g', legacy()) : save.loadGameFromBlob(legacy(), 'g')).catch(e => e);
    try {
      expect(await Promise.race([started.promise, read])).toBeUndefined();
      expect(fetch).toHaveBeenCalledOnce();
      const original = gs();
      if (mode === 'andet spil') setGame({ ...original, id: 'other' });
      if (mode === 'svar' || mode === 'andet spil') late.resolve();
      await vi.advanceTimersByTimeAsync(10_001);
      if (mode === 'andet spil') {
        const result = await read;
        expect(db.m.has('meta:other')).toBe(false);
        expect(result).toMatchObject({ message: 'save-game-changed' });
      } else {
        expect(await Promise.race([read, Promise.resolve('låst')])).toBe(true);
      }
      if (mode === 'fetch' || mode === 'json') {
        expect(fetch.mock.calls[0][1]?.signal?.aborted).toBe(true);
        late.resolve();
        await vi.advanceTimersByTimeAsync(1);
        if (mode === 'fetch') expect(json).not.toHaveBeenCalled();
      }
      expect(original.clubs[1].stadium).toBe(mode === 'svar' ? 'Test Park' : 'T Stadium');
    } finally {
      late.resolve();
      await read;
      vi.useRealTimers(); vi.unstubAllGlobals();
      setGame(null); save.resetSaveGuard(); db.m.clear();
    }
  });
  it.each(['skrivefejl', 'skift under læsning', 'skift under skrivning'])('filimport må ikke aktivere et afvist gem: %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { tabLock } = await import('../src/game/tabLock');
    const storage = await import('../src/game/storageGuard');
    const file = new File([JSON.stringify({ ...game('2001-10-07', 'A'), fixes: ['staleOffers'] })], 'A.json');
    const active = { ...game('2001-10-06', 'B'), rng: 777 } as ReturnType<typeof gs>;
    const next = { ...active, id: 'h' };
    const change = () => { setGame(next); tabLock.claim(next.id); };
    const upload = vi.fn();
    db.m.clear(); save.setCloudHook(upload);
    try {
      setGame(active);
      tabLock.claim(active.id);
      if (mode === 'skrivefejl') vi.spyOn(storage, 'guardWrite').mockRejectedValueOnce(new Error('aborted'));
      if (mode === 'skift under skrivning') db.onChunk = change;
      const read = save.importSave(file);
      if (mode === 'skift under læsning') change();
      expect(await read).toBe(false);
      expect(gs()).toBe(mode === 'skrivefejl' ? active : next);
      expect(tabLock.current()).toBe(gs().id);
      expect(upload).not.toHaveBeenCalled();
      expect([...db.m.keys()]).toEqual([]);
      db.onChunk = undefined;
      expect(await save.importSave(file)).toBe(true);
      const id = gs().id;
      expect(id).not.toBe('g');
      expect(tabLock.current()).toBe(id);
      expect(await save.readSave(id)).toMatchObject({ id, rng: 42, manager: { name: 'A' } });
      expect(upload).toHaveBeenCalledOnce();
    } finally {
      db.onChunk = undefined;
      vi.restoreAllMocks(); tabLock.drop(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear();
    }
  });
  it.each(['import', 'gendan'])('kontoskift under læsning af fil: %s må ikke overføre gem eller ret til overskrivning', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    db.m.clear();
    const data = { ...game('2001-10-07', 'A'), leagues: {}, comps: {}, cups: {}, offers: [], staff: {}, news: [], fixes: ['staleOffers'] };
    const file = new File([JSON.stringify(data)], 'synthetic.json');
    let sid = 'a';
    const cloud = vi.fn();
    save.setCloudHook(cloud, () => sid);
    try {
      const read = mode === 'import' ? save.importSave(file) : save.restorePrev('g', file);
      sid = 'b';
      expect(await read).toBe(true);
      expect(db.m.get(`meta:${gs().id}`)).toMatchObject({ manager: 'A', seq: 1 });
      expect(cloud).not.toHaveBeenCalled();
      await save.saveGame({ cloud: true });
      expect(cloud).toHaveBeenCalledOnce();
      expect(cloud.mock.calls[0][0].force).toBeUndefined();
    } finally { save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it.each(['gzip', 'json', 'forkert spil', 'forkert dato', 'manglende klubber', 'online'])('afvis ugyldig skykopi før begge lokale udgaver risikeres: %s', async fault => {
    db.m.clear();
    const old = meta('2001-10-06', 1), local = meta('2001-10-07', 2), cloud = meta('2001-10-08', 3);
    await writeSave('g', fileOf(old.date, 'A'), old);
    await writeSave('g', fileOf(local.date, 'B'), local, undefined, () => true);
    const { gzipText } = await import('../src/game/snapshot');
    const state = game(cloud.date, 'C');
    const gzip = await gzipText(JSON.stringify(state));
    const bad = new Uint8Array(await gzip.arrayBuffer());
    bad[bad.length - 8] ^= 1;
    const file = fault === 'gzip' ? new Blob([bad]) : fault === 'json' ? new Blob(['{"id":']) :
      new Blob([JSON.stringify({ ...state, ...(fault === 'forkert spil' ? { id: 'h' } : fault === 'forkert dato' ? { date: old.date } : fault === 'online' ? { humans: [{}] } : { clubs: null }) })]);
    if (fault === 'gzip') expect(file.size).toBe(gzip.size);
    for (const mode of [{ listed: local }, undefined]) {
      await expect(storeSave(cloud, file, mode)).rejects.toThrow();
      expect(db.m.get('meta:g')).toEqual(local);
      expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(local.date, 'B').text());
      expect(await (await readSaveBlob('g~prev'))?.text()).toBe(await fileOf(old.date, 'A').text());
    }
    await storeSave(cloud, gzip, { listed: local });
    expect(db.m.get('meta:g')).toEqual(cloud);
    expect(await (await readSaveBlob('g'))?.arrayBuffer()).toEqual(await gzip.arrayBuffer());
  });
  it('et skift af generation under læsning giver ikke det gamle spil lov til at gemme over det nye', async () => {
    db.m.clear();
    const old = meta('2001-10-07', 1), next = { ...old, seq: 2 };
    await writeSave(old.id, new Blob(['før']), old);
    const pending = readSaveVersion(old.id);
    db.m.set('save:g', new Blob(['efter']));
    db.m.set('meta:g', next);
    const { blob, meta: loaded } = await pending;
    expect(await blob?.text()).toBe('før');
    expect(staleWrite(next, baseOf(loaded), old.date)).toBe(true);
    const fresh = await readSaveVersion(old.id);
    expect(await fresh.blob?.text()).toBe('efter');
    expect(staleWrite(next, baseOf(fresh.meta), next.date)).toBe(false);
  });
  it('listen husker begge mærker fra samme gamle gem', async () => {
    const old = meta('2001-10-07');
    db.m.set('save:g', new Blob(['{"dbKind":"cm0102","dbYear":2001}']));
    db.m.set('meta:g', old);
    expect(await storedSaveKind(old)).toBe('oldOriginal');
    expect(await storedLegacyExt(old)).toBe(true);
    expect(db.m.get('meta:g')).toEqual({ ...old, kind: 'oldOriginal', ext: true });
  });
  it.each(['slettet', 'ny generation', 'nyt tidspunkt'])('sen aflæsning af gammel liste: %s', async change => {
    const old = meta('2001-10-07', 1);
    db.m.set('save:g', new Blob(['{"mode":"authentic"}']));
    db.m.set('meta:g', old);
    const pending = Promise.all([storedSaveKind(old), storedLegacyExt(old)]);
    const next = change === 'slettet' ? undefined : change === 'ny generation'
      ? { ...old, seq: 2, name: 'Seneste' } : { ...old, saved: '2001-10-07T10:01:00Z' };
    if (next) db.m.set('meta:g', next);
    else { db.m.delete('meta:g'); db.m.delete('save:g'); }
    expect(await pending).toEqual([null, null]);
    expect(db.m.has('meta:g')).toBe(!!next);
    expect(db.m.get('meta:g')).toEqual(next);
  });
  it('en navngivet kopi i skyen kan indeholde grundspillets id og have ældre metadata', async () => {
    db.m.clear();
    const cloud = { ...meta('2004-06-23'), id: 'g~_prev' };
    const remote = { ...cloud, url: 'https://test.invalid/save', device: 'Test', force: true };
    const { game: opened } = await storeSave(remote, fileOf(cloud.date, 'Målmand 🧤'), { listed: undefined });
    expect(opened.manager.name).toBe('Målmand 🧤');
    expect(db.m.get('meta:g~_prev')).toEqual(cloud);
    expect(db.m.has('meta:g')).toBe(false);
  });
  it('gendannelse omdøber ikke en kopi af en anden karriere til det aktive spil', async () => {
    const { loadGameFromBlob } = await import('../src/game/save');
    expect(await loadGameFromBlob(fileOf('2001-10-07', 'Anden'), 'h')).toBe(false);
  });
  it.each(['tomt', 'samme', 'nyere', 'anden udgave', 'senere dato', 'forkert dato', 'forkert id'])('genoptag fra sky ved lagerfejl: %s', async mode => {
    const save = await import('../src/game/save');
    const { gs, setGame } = await import('../src/game/state');
    const { tabLock } = await import('../src/game/tabLock');
    const date = '2001-10-07', cloud = meta(date, 7);
    const data = (name: string) => new Blob([JSON.stringify({ ...game(date, name), fixes: ['staleOffers'], options: { mode: 'authentic' } })]);
    const upload = vi.fn();
    db.m.clear();
    setGame(null);
    save.setCloudHook(upload);
    try {
      const local = mode === 'nyere' ? meta(date, 8)
        : mode === 'anden udgave' ? meta(date, 7, '2001-10-07T10:01:00Z')
        : mode === 'senere dato' ? meta('2001-10-08', 6) : cloud;
      if (mode !== 'tomt') await writeSave('g', fileOf(local.date, 'B'), local);
      if (mode === 'forkert dato' || mode === 'forkert id') {
        const source = mode === 'forkert dato' ? meta('2001-10-08', 7) : { ...cloud, id: 'h' };
        expect(await save.loadGameFromBlob(data('A'), 'g', { source })).toBe(false);
        expect((await save.readSave('g'))?.manager.name).toBe('B');
        return;
      }
      expect(await save.loadGameFromBlob(data('A'), 'g', { source: cloud })).toBe(true);
      expect(gs().manager.name).toBe('A');
      if (mode === 'tomt' || mode === 'samme') {
        expect((await save.saveGame()).seq).toBe(8);
        expect((await save.saveGame()).seq).toBe(9);
      } else {
        gs().date = '2001-10-09';
        await expect(save.saveGame()).rejects.toBeInstanceOf(save.SaveConflictError);
        expect((await save.readSave('g'))?.manager.name).toBe('B');
        expect(upload).not.toHaveBeenCalled();
      }
    } finally { tabLock.drop(); save.setCloudHook(null); save.resetSaveGuard(); setGame(null); db.m.clear(); }
  });
  it('det næste gem på samme dato må ikke blive afvist efter indlæsning fra skyen', async () => {
    db.m.clear();
    const cloud = meta('2004-06-23', 25);
    await storeSave(cloud, fileOf(cloud.date, 'sky'));
    const local = db.m.get('meta:g') as SaveMeta;
    expect(cloudConflict(cloud, { ...local, seq: (local.seq ?? 0) + 1 })).toBe(false);
    await storeSave(meta(cloud.date, 2), fileOf(cloud.date, 'anden kopi'));
    expect(db.m.get('meta:g')).toMatchObject({ seq: 25 });
  });
  it.each([
    ['tidligere spildag', '2001-10-06', 9],
    ['lavere løbenummer', '2001-10-07', 6],
    ['manglende løbenummer', '2001-10-07', undefined],
  ] as const)('senere enhedstid i skyen må ikke rulle et uændret lokalt gem tilbage: %s', async (_, date, seq) => {
    db.m.clear();
    const local = meta('2001-10-07', 7, '2026-12-22T11:00:00Z');
    const cloud = meta(date, seq, '2026-12-22T12:00:00Z');
    await writeSave('g', fileOf(local.date, 'A'), { ...local, seq: 5 });
    await writeSave('g', fileOf(local.date, 'B'), local, undefined, () => true);
    await expect(storeSave(cloud, fileOf(date, 'C'), { listed: local })).rejects.toThrow('save-changed');
    expect(db.m.get('meta:g')).toEqual(local);
    expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(local.date, 'B').text());
    expect(await (await readSaveBlob('g~prev'))?.text()).toBe(await fileOf(local.date, 'A').text());
    // Profilens særskilt bekræftede valg af skykopien gælder stadig.
    await storeSave(cloud, fileOf(date, 'C'), { current: () => true });
    expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(date, 'C').text());
  });
  it.each([true, false])('en automatisk hentning må ikke overskrive et nyt lokalt gem (tidligere lokalt: %s)', async existed => {
    db.m.clear();
    const listed = existed ? meta('2001-10-06', 1) : undefined;
    if (listed) await storeSave(listed, fileOf(listed.date, 'før'));
    const local = meta('2001-10-08', 3);
    await storeSave(local, fileOf(local.date, 'seneste'));
    await expect(storeSave(meta('2001-10-07', 2), fileOf('2001-10-07', 'sky'), { listed })).rejects.toThrow('save-changed');
    expect(db.m.get('meta:g')).toEqual(local);
    expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(local.date, 'seneste').text());
    await storeSave(meta('2001-10-09', 4), fileOf('2001-10-09', 'ny sky'), { listed: local });
    expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf('2001-10-09', 'ny sky').text());
  });
  it('en tavs skykopi må heller ikke skrives efter tidsgrænsen', async () => {
    db.m.clear();
    const local = meta('2001-10-07', 1), cloud = meta('2001-10-08', 2);
    await storeSave(local, fileOf(local.date, 'lokal'));
    const file = fileOf(cloud.date, 'sky');
    const late = Promise.withResolvers<ArrayBuffer>();
    vi.spyOn(file, 'arrayBuffer').mockReturnValueOnce(late.promise);
    vi.useFakeTimers();
    try {
      const pending = storeSave(cloud, file).catch(e => e);
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await Promise.race([pending, Promise.resolve('låst')])).toBeInstanceOf(Error);
      late.resolve(await file.arrayBuffer());
      await vi.advanceTimersByTimeAsync(1);
      expect(db.m.get('meta:g')).toEqual(local);
      expect(await (await readSaveBlob('g'))?.text()).toBe(await fileOf(local.date, 'lokal').text());
    } finally { vi.useRealTimers(); }
    await storeSave(cloud, file);
    expect(await (await readSaveBlob('g'))?.text()).toBe(await file.text());
  });
  it('ældre over nyere afvises (ejerens tilfælde: gammel fane fra 29/5 over 23/6), egen videreførelse tilladt', () => {
    const loaded = meta('2004-05-29', 10);
    const base = baseOf(loaded);
    // den nye fane har gemt siden (højere løbenummer, senere dato)
    expect(staleWrite(meta('2004-06-23', 25), base, '2004-05-30')).toBe(true);
    // samme dato, men en anden fane har gemt imellem
    expect(staleWrite(meta('2004-05-29', 11), base, '2004-05-29')).toBe(true);
    // det gemte er præcis vores udgangspunkt: vi må gemme videre
    expect(staleWrite(loaded, base, '2004-05-30')).toBe(false);
    // intet gemt endnu
    expect(staleWrite(undefined, base, '2004-05-30')).toBe(false);
    // gemt af en ældre version (uden løbenummer) siden vi indlæste, med senere spildato
    expect(staleWrite(meta('2004-06-23', undefined, '2026-12-05T12:00:00Z'), baseOf(meta('2004-05-29')), '2004-05-30')).toBe(true);
    // ukendt udgangspunkt: aldrig over en senere spildato
    expect(staleWrite(meta('2004-06-23', 3), undefined, '2004-05-30')).toBe(true);
    expect(staleWrite(meta('2004-05-01', 3), undefined, '2004-05-30')).toBe(false);
  });
  it('skyen: et ældre gem over et nyere afvises (409), force = spillerens eget valg', () => {
    expect(cloudConflict({ date: '2004-06-23', seq: 25 }, { date: '2004-05-29', seq: 26 })).toBe(true);
    expect(cloudConflict({ date: '2004-06-23', seq: 25 }, { date: '2004-05-29' }, true)).toBe(false);
    expect(cloudConflict({ date: '2004-06-23', seq: 25 }, { date: '2004-06-23', seq: 24 })).toBe(true);
    expect(cloudConflict({ date: '2004-06-23', seq: 25 }, { date: '2004-06-23', seq: 26 })).toBe(false);
    expect(cloudConflict({ date: '2004-06-23' }, { date: '2004-06-24', seq: 1 })).toBe(false);
    expect(cloudConflict(undefined, { date: '2001-07-14' })).toBe(false);
  });
});

describe('rullende backup ~prev (lokalt)', () => {
  beforeEach(() => db.m.clear());
  it.each(['før', 'undervejs', 'konto', 'afvist', 'godkendt'])('samlet sletning kontrollerer lokalt gem før og efter skyen: %s', async mode => {
    const listed = { id: 'g', club: 'C', manager: 'M', saved: '2026-12-22T01:00:00Z', date: '2001-10-07', seq: 2 };
    const replace = () => writeSave('g', new Blob(['C']), { ...listed, seq: 3 }, undefined, () => true);
    await writeSave('g', new Blob(['A']), { ...listed, seq: 1 });
    await writeSave('g', new Blob(['B']), listed, undefined, () => true);
    if (mode === 'før') await replace();
    let active = true;
    const remote = vi.fn(async () => {
      if (mode === 'afvist') throw new Error('save-changed');
      if (mode === 'undervejs') await replace();
      if (mode === 'konto') active = false;
    });
    const done = deleteSave('g', listed, () => active, remote);
    if (mode === 'godkendt') await done;
    else await expect(done).rejects.toThrow('save-changed');
    expect(remote).toHaveBeenCalledTimes(mode === 'før' ? 0 : 1);
    const pair = await Promise.all(['g', 'g~prev'].map(async id => (await readSaveBlob(id))?.text()));
    expect(pair).toEqual(mode === 'godkendt' ? [undefined, undefined] :
      mode === 'før' || mode === 'undervejs' ? ['C', 'B'] : ['B', 'A']);
    expect((await sweepSaveChunks(false)).orphans).toBe(0);
  });
  it('slet fra en gammel liste må ikke fjerne et nyt gem i den anden fane eller dets backup', async () => {
    const listed = { id: 'g', club: 'C', manager: 'M', saved: '2026-12-22T01:00:00Z', date: '2001-10-07', seq: 1 };
    await writeSave('g', new Blob(['A']), listed);
    const current = { ...listed, seq: 2 };
    await writeSave('g', new Blob(['B']), current, undefined, () => true);
    await expect(deleteSave('g', listed)).rejects.toThrow('save-changed');
    expect(await (await readSaveBlob('g'))?.text()).toBe('B');
    expect(await (await readSaveBlob('g~prev'))?.text()).toBe('A');
    await deleteSave('g', current);
    expect(await readSaveBlob('g')).toBeUndefined();
    expect(await readSaveBlob('g~prev')).toBeUndefined();
    expect((await sweepSaveChunks(false)).orphans).toBe(0);
  });
  const bytes = (n: number, seed: number) => { const a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = (i * 7 + seed) & 255; return a; };
  const rot = (oldMeta: unknown, prev: unknown) => !prev || (oldMeta as { date: string }).date > '2004-06-01';
  it('en navngiven kopi kaldet Prev er synlig og erstatter ikke den rullende backup', async () => {
    await writeSave('g', new Blob(['før']), { id: 'g' });
    await writeSave('g', new Blob(['nu']), { id: 'g', saved: '2026-12-22T01:00:00Z' }, undefined, () => true);
    const id = namedSaveId('g', ' Prev ');
    await writeSave(id, new Blob(['kopi']), { id, name: 'Prev', saved: '2026-12-22T02:00:00Z' });
    expect(await (await readSaveBlob('g~prev'))?.text()).toBe('før');
    expect((await listSaves()).map(m => m.id)).toContain(id);
    expect(namedSaveId('g', 'PREV')).toBe(id);
    expect(namedSaveId('g', 'PreV-')).toBe('g~prev-');
    expect(namedSaveId('g', '_prev')).not.toBe(id);
    await writeSave('g', new Blob(['senere']), { id: 'g' }, undefined, () => true);
    expect(await (await readSaveBlob(id))?.text()).toBe('kopi');
    expect(await (await readSaveBlob('g~prev'))?.text()).toBe('nu');
  });
  it('det forrige gem bliver ~prev uden kopi; kun én backup; oprydningen rører den ikke', async () => {
    const a = bytes(5000, 1), b = bytes(6000, 2), c = bytes(7000, 3);
    await writeSave('g', new Blob([a]), { id: 'g', date: '2004-05-01' }, undefined, rot);
    expect(db.m.get('save:g~prev')).toBeUndefined();
    await writeSave('g', new Blob([b]), { id: 'g', date: '2004-05-02' }, undefined, rot);
    expect(new Uint8Array(await (await readSaveBlob('g~prev'))!.arrayBuffer())).toEqual(a);
    expect((db.m.get('meta:g~prev') as { prev: boolean; date: string })).toMatchObject({ prev: true, date: '2004-05-01', id: 'g~prev' });
    // rotate siger nej: backuppen (a) bliver, og dens bidder ryddes ikke
    await writeSave('g', new Blob([c]), { id: 'g', date: '2004-05-03' }, undefined, rot);
    expect(new Uint8Array(await (await readSaveBlob('g~prev'))!.arrayBuffer())).toEqual(a);
    expect(new Uint8Array(await (await readSaveBlob('g'))!.arrayBuffer())).toEqual(c);
    const d = await sweepSaveChunks(false);
    expect(d.orphans).toBe(0);
    expect(d.gens).toBe(2);
    await deleteSaveData('g');
    expect(db.m.get('save:g~prev')).toBeUndefined();
  });
});
