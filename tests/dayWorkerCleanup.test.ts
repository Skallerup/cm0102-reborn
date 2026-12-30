import { expect, it, vi } from 'vitest';
import type { DayOut } from '../src/ui/dayWorker';

vi.mock('../src/game/actions', () => ({}));
vi.mock('../src/game/newgame', () => ({}));
vi.mock('../src/i18n', () => ({ ensureLang: vi.fn(), setLang: vi.fn() }));
vi.mock('../src/game/cmShortlistGame', () => ({ SL_PROGRESS: {} }));
vi.mock('../src/game/sim', () => ({ ENGINE_DEV: {}, runUntil: vi.fn(async () => ({})) }));
vi.mock('../src/game/state', () => {
  let current: unknown;
  return {
    gs: () => current, hasGame: () => !!current, setGame: (g: unknown) => { current = g; },
    packCarry: vi.fn(), notify: vi.fn(), restoreIndexes: vi.fn(), indexSnapshot: () => ({}),
  };
});
vi.mock('../src/game/dayMem', () => ({ releaseDayMem: () => { throw Error('cache'); } }));
vi.mock('../src/game/snapshot', () => {
  class SaveAbortedError extends Error {}
  return {
    SaveAbortedError,
    serializeBytes: async (_g: unknown, _carry: boolean, aborted: () => boolean) => {
      await new Promise(r => setTimeout(r, 0));
      if (aborted()) throw new SaveAbortedError();
      return [new Uint8Array(1)];
    },
  };
});

it('melder sidste klub før bud, selv når de sidste fem klubber tager under 80 ms', async () => {
  vi.resetModules();
  const { dayBeat, DAY_AT } = await import('../src/game/dayProgress');
  const { runUntil } = await import('../src/game/sim');
  const replies: DayOut[] = [];
  const worker = { onmessage: vi.fn(), postMessage: (m: DayOut) => replies.push(m) };
  vi.stubGlobal('self', worker);
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const clock = vi.spyOn(performance, 'now').mockReturnValue(174_000);
  try {
    vi.mocked(runUntil).mockImplementationOnce(async () => {
      for (const [ms, i] of [[0, 9552], [80, 9568], [81, 9573]]) {
        clock.mockReturnValue(174_000 + ms);
        dayBeat(DAY_AT.clubs, DAY_AT.bids, i, 9573, 'transfers');
      }
      return {};
    });
    await import('../src/ui/dayWorker');
    worker.onmessage({ data: { type: 'run', seq: 1, env: { lang: 'en' }, game: { date: '2004-05-24' } } });
    await vi.waitFor(() => expect(replies.at(-1)?.type).toBe('done'));
    expect(replies.map(m => m.type === 'progress' ? m.step ?? m.i : m.type)).toEqual([9552, 9568, 9573, 'handoff.clone', 'done']);
    expect(replies[2]).toMatchObject({ phase: 'transfers', frac: 0.61, n: 9573, date: '2004-05-24' });
  } finally { clock.mockRestore(); warn.mockRestore(); vi.unstubAllGlobals(); }
});

it.each(['afbrudt', 'overførselsfejl'])('et gem (%s) og næste kørsel får begge svar, selv hvis cacheoprydningen fejler', async mode => {
  vi.resetModules();
  const replies: DayOut[] = [];
  let failed = false;
  const worker = { onmessage: vi.fn(), postMessage: (m: DayOut) => {
    if (mode === 'overførselsfejl' && m.type === 'save' && m.parts) {
      failed = true;
      throw new DOMException('transfer failed', 'DataCloneError');
    }
    replies.push(m);
  } };
  vi.stubGlobal('self', worker);
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  try {
    await import('../src/ui/dayWorker');
    const start = (seq: number) => worker.onmessage({ data: { type: 'run', seq, env: { lang: 'en' }, game: {}, save: seq === 1 } });
    start(1);
    if (mode === 'overførselsfejl') await vi.waitFor(() => expect(failed).toBe(true));
    start(2);
    await vi.waitFor(() => expect(replies.map(m => m.type === 'progress' ? m.step : m.type))
      .toEqual(['handoff.clone', 'done', 'save', 'handoff.clone', 'done']));
    expect(replies[2]).toMatchObject({ seq: 1, parts: null });
    expect((await import('../src/game/state')).hasGame()).toBe(false);
  } finally { warn.mockRestore(); vi.unstubAllGlobals(); }
});
