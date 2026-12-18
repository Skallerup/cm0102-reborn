import { expect, it } from 'vitest';
import { aiContract } from '../src/game/cmContractGame';
import { cmContractProtected } from '../src/game/cmApproachSign';
import type { Club, GameState, Player } from '../src/game/types';

function sign(day: number, year: number, endYear = 2030, deferred = true) {
  const g = { dbKind: 'cm0102', options: { mode: 'authentic' }, date: '2027-07-01' } as GameState;
  const p = { dob: '1993-03-15', joined: g.date } as Player;
  const bytes = new DataView(new ArrayBuffer(80));
  bytes.setUint16(0x25, day, true);
  bytes.setUint16(0x27, year, true);
  bytes.setUint16(0x2d, 170, true);
  bytes.setUint16(0x2f, endYear, true);
  const offer = { cmK: Array.from(new Uint8Array(bytes.buffer)), cmFut: deferred ? g.date : undefined };
  p.contract = aiContract(g, p, { id: 8 } as Club, () => { throw Error('mangler aftale'); }, undefined, offer).contract;
  return { g, p };
}

it('den aftalte kontraktstart styrer beskyttelsesperioden, selv om spilleren kom senere', () => {
  const { g, p } = sign(364, 2026);
  g.date = '2029-01-02';
  expect(cmContractProtected(g, p)).toBe(false);
  expect(p.joined).toBe('2027-07-01');
  expect(p.contract?.cmStart).toBe('2026-12-31');
});

it('en kort aftale beholder både start og udløb fra det accepterede tilbud', () => {
  expect(sign(364, 2026, 2027).p.contract).toMatchObject({ cmStart: '2026-12-31', expires: '2027-06-20' });
});

it('en manglende, ugyldig eller fremtidig start må ikke fortrænge ankomstdatoen', () => {
  for (const [d, y] of [[0, 0], [40, 1972], [365, 2026], [200, 2027]]) expect(sign(d, y).p.contract?.cmStart).toBeUndefined();
  expect(sign(365, 2024).p.contract?.cmStart).toBe('2024-12-31');
});

it('en handel uden aftalt fremtidig skiftedag bruger fortsat ankomsten', () => {
  expect(sign(179, 2027, 2030, false).p.contract?.cmStart).toBeUndefined();
});
