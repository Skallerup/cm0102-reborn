// Buddets TRANSFER_MANAGER-tilstand (cmShortlistGame.ts cmTmState) – fælles for ønskelisternes budtabel (writeOfferRecs) og kontraktfasens
// 0x8cd150-svar (cmContractManager.ts: fornyelsesbeslutningen 0x4ce4e0 udsættes 2 dage, når et bud på spilleren står i tilstand 0/1/5/6)
import { describe, expect, it, vi } from 'vitest';
import { cmTmState } from '../src/game/cmShortlistGame';
import type { TransferOffer } from '../src/game/types';

vi.mock('../src/game/humans', async (orig) => ({ ...(await orig<object>()), isHumanClub: (cid: number) => cid === 8 || cid === 9 }));

const off = (x: Partial<TransferOffer>) => ({ id: 1, buyer: 2, seller: 3, player: 4, fee: 0, status: 'pending', created: '2001-08-01', loan: false, ...x }) as TransferOffer;

describe('cmTmState (0x8cd150 / budtabellen)', () => {
  it('tilstandene 0x8cd150 venter på (0, 1, 5, 6) og listens tilstande', () => {
    expect(cmTmState(off({}))).toBe(0);
    expect(cmTmState(off({ status: 'countered', cmAi: true }))).toBe(1);
    expect(cmTmState(off({ status: 'countered' }))).toBe(2);
    expect(cmTmState(off({ status: 'negotiating' }))).toBe(5);
    expect(cmTmState(off({ status: 'negotiating', cmK: [] }))).toBe(7);
    expect(cmTmState(off({ status: 'negotiating', loan: true, cmK: [] }))).toBe(8);
    expect(cmTmState(off({ status: 'accepted', cmFut: '2002-07-01' }))).toBe(0x13);
  });
  it('lukkede bud og menneske mod menneske står ikke i tabellen', () => {
    expect(cmTmState(off({ status: 'accepted' }))).toBe(-1);
    expect(cmTmState(off({ status: 'rejected' as TransferOffer['status'] }))).toBe(-1);
    expect(cmTmState(off({ buyer: 9, seller: 8 }))).toBe(-1);
  });
});
