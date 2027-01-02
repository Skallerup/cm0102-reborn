import { afterEach, describe, expect, it, vi } from 'vitest';
import { OnlineSession, type RoomInfo } from '../src/online/client';

vi.mock('../src/analytics', () => ({ track: vi.fn() }));

function lobby() {
  const s = new OnlineSession({ code: 'TEST', pid: 'host', token: 'test', name: 'Test' });
  s.room = { code: 'TEST', host: 'host', version: 0, players: [], settings: { mode: 'draft' },
    draft: { phase: 'lobby', teams: [], order: [], picks: [], now: Date.now() } } as RoomInfo;
  const started = { ...s.room, draft: { ...s.room.draft, phase: 'draft', order: [2, 1], picks: [{ slot: 2, player: 10, place: 0 }] } };
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  return { s, started, fetch };
}

afterEach(() => vi.unstubAllGlobals());

describe('Start i draft-lobbyen', () => {
  it('henter den igangværende draft efter 409 started uden at starte igen', async () => {
    const { s, started, fetch } = lobby();
    fetch.mockResolvedValueOnce(Response.json({ error: 'started' }, { status: 409 }))
      .mockResolvedValueOnce(Response.json(started));
    await s.draftStart();
    expect(s.room?.draft).toEqual(started.draft);
    expect(fetch.mock.calls.map(([url]) => url)).toEqual(['/api/mp?op=dstart', '/api/mp?code=TEST&pid=host']);
    expect(s.error).toBe('');
  });

  it('sender kun én start ved dobbeltklik og ignorerer en sen bekræftelse efter start', async () => {
    const { s, started, fetch } = lobby();
    fetch.mockImplementation(async () => Response.json(started));
    await Promise.all([s.draftStart(), s.draftStart()]);
    await s.draftStart();
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(s.room?.draft).toEqual(started.draft);
  });

  it('bevarer andre afslag og tillader et nyt forsøg fra lobbyen', async () => {
    const { s, started, fetch } = lobby();
    fetch.mockResolvedValueOnce(Response.json({ error: 'too-few' }, { status: 409 }))
      .mockResolvedValueOnce(Response.json(started));
    await expect(s.draftStart()).rejects.toThrow('too-few');
    await s.draftStart();
    expect(fetch.mock.calls.map(([url]) => url)).toEqual(['/api/mp?op=dstart', '/api/mp?op=dstart']);
    expect(s.room?.draft).toEqual(started.draft);
  });

  it('behandler kun 409 started fra selve starten som en igangværende draft', async () => {
    const { s, fetch } = lobby();
    fetch.mockResolvedValueOnce(Response.json({ error: 'started' }, { status: 500 }))
      .mockResolvedValueOnce(Response.json({ error: 'started' }, { status: 409 }));
    await expect(s.draftStart()).rejects.toThrow('started');
    await expect(s.draftAddAI({})).rejects.toThrow('started');
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('beholder et nyere svar, når rummet opdateres før afslaget', async () => {
    const { s, started, fetch } = lobby();
    let rejectStart!: (r: Response) => void;
    fetch.mockReturnValueOnce(new Promise<Response>((resolve) => { rejectStart = resolve; }))
      .mockResolvedValueOnce(Response.json(started));
    const start = s.draftStart();
    await s.refresh(false);
    rejectStart(Response.json({ error: 'started' }, { status: 409 }));
    await start;
    expect(s.room?.draft).toEqual(started.draft);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('starter ikke fra en forladt lobby', async () => {
    const { s, started, fetch } = lobby();
    fetch.mockResolvedValueOnce(Response.json(started));
    s.stop();
    await s.draftStart();
    expect(fetch).not.toHaveBeenCalled();
  });
});
