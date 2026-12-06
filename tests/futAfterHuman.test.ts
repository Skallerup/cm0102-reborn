// Spillerfejl 6/12: en klubløs aftalte et fremtidigt skifte (add_future_transfer 0x8cb9a0, tilstand 0x13) med en computerklub, mens menneskets
// kontraktforhandling med ham stod åben; bagefter skrev han under hos mennesket, og profilens Transfer-linje viste stadig skiftet til computerklubben.
// advance_offer_to_club_approval 0x8c2f50 lukker ALLE andre bud på spilleren (0xf, 20 dage) – også menneskets (cmTmCollapseGroup).
// Gemte spil: repairFutAfterHuman lader det døde fremtidige skifte falde ved indlæsningen. Syntetisk tilstand (ingen verden).
import { afterAll, describe, expect, it } from 'vitest';
import '../src/game/actions';
import { setGame } from '../src/game/state';
import { cmTmCollapseGroup } from '../src/game/transfers';
import { repairFutAfterHuman } from '../src/game/save';
import { arrangedMove } from '../src/game/cmStatusCode';
import type { GameState, TransferOffer } from '../src/game/types';

const HUMAN = 10, AI = 20, AI2 = 30, PID = 500;
function synth(offers: TransferOffer[], club = 0): GameState {
  const club0 = (id: number, manager: number) => ({ id, name: `C${id}`, short: `C${id}`, manager, nation: 0, league: 0 });
  return {
    date: '2001-07-06', season: 2001, dbKind: 'cm0102', options: { mode: 'authentic' }, cmPlan: {}, userClub: HUMAN,
    clubs: { [HUMAN]: club0(HUMAN, -1), [AI]: club0(AI, 1), [AI2]: club0(AI2, 2) },
    players: { [PID]: { id: PID, first: 'A', last: 'B', club, contract: club ? { wage: 100, expires: '2002-06-30' } : undefined } },
    offers, news: [], fixtures: {}, nextId: { offer: 100 }, cmTmKept: [],
  } as unknown as GameState;
}
const offer = (id: number, buyer: number, x: Partial<TransferOffer>): TransferOffer =>
  ({ id, player: PID, buyer, seller: 0, fee: 0, loan: false, status: 'negotiating', created: '2001-07-02', respondBy: '2001-07-10', ...x });

describe('fremtidigt skifte og menneskets forhandling (0x8c2f50)', () => {
  afterAll(() => setGame(null));

  it('computerens aftale lukker også menneskets åbne forhandling og bud på spilleren', () => {
    const ai = offer(1, AI, { cmAi: true, cmK: [1] as unknown as number[] });
    const ai2 = offer(2, AI2, { cmAi: true, status: 'pending' });
    const human = offer(3, HUMAN, { cmTalks: { rounds: 0, state: 0 } } as Partial<TransferOffer>);
    const g = synth([ai, ai2, human]);
    setGame(g);
    cmTmCollapseGroup(ai);
    expect(ai.status).toBe('negotiating');
    expect(ai2.status).toBe('collapsed');
    expect(human.status).toBe('collapsed');
    expect(g.cmTmKept!.map((k) => [k.id, k.st, k.until])).toEqual([[2, 0xf, '2001-07-26'], [3, 0xf, '2001-07-26']]);
  });

  it('gemt spil: computerens fremtidige skifte på en spiller, der siden skrev under hos mennesket, falder ved indlæsningen', () => {
    const fut = offer(1, AI, { cmAi: true, status: 'accepted', cmFut: '2001-07-23' });
    const done = offer(2, HUMAN, { status: 'completed' });
    const g = synth([fut, done], HUMAN);
    setGame(g);
    const p = g.players[PID];
    expect(arrangedMove(g, p)).toEqual({ club: AI, date: '2001-07-23' });
    repairFutAfterHuman(g);
    expect(fut.status).toBe('collapsed');
    expect(arrangedMove(g, p)).toBeNull();
  });

  it('reparationen rører ikke et levende fremtidigt skifte (klubløs, eller solgt fra menneskets klub)', () => {
    const free = offer(1, AI, { cmAi: true, status: 'accepted', cmFut: '2001-07-23' });
    setGame(synth([free], 0));
    repairFutAfterHuman();
    expect(free.status).toBe('accepted');
    const sold = offer(2, AI, { cmAi: true, status: 'accepted', cmFut: '2001-07-23', seller: HUMAN });
    setGame(synth([sold], HUMAN));
    repairFutAfterHuman();
    expect(sold.status).toBe('accepted');
  });
});
