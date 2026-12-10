// Én tilbudsliste +0x34 og én beslutningspost pr. person (0x4cd230/0x4ce4e0): kontraktfasens fornyelse (g.cmCm.off/dec) og buddene (g.offers)
// deler personens dag, og når et bud vinder, afvises og fjernes fornyelsen (cmContractManager.ts cmCmRenewal/cmCmSetDecision/cmCmDropRenewal)
import { describe, expect, it } from 'vitest';
import { cmCmDropRenewal, cmCmRenewal, cmCmSetDecision } from '../src/game/cmContractManager';
import type { GameState } from '../src/game/types';

/** en tilbudspost som hex (0x6f bytes, +0 = 0): klub +4, tilstand +0x50, bud +0x59, aktiv +0x62 */
function post(club: number, offerIdx = -1, state = 0, active = 1): string {
  const b = new Uint8Array(0x6f);
  const w32 = (i: number, v: number) => { for (let k = 0; k < 4; k++) b[i + k] = (v >>> (8 * k)) & 0xff; };
  w32(4, club); b[0x50] = state; w32(0x59, offerIdx); b[0x62] = active; b[0x4f] = 0x30;
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function game(): GameState {
  return {
    dbKind: 'cm0102', dbYear: 2001, season: 2001, date: '2001-11-30', options: { mode: 'authentic' },
    clubs: { 1515: { id: 1515, nation: 0 }, 1589: { id: 1589, nation: 0 } },
    players: { 5621: { id: 5621, club: 1515, contract: { wage: 1, expires: '2002-06-30' }, cmMem: 1 } },
    activeNations: [0],
    cmCm: { dec: [[7, 330, 2001, 2, 3], [5621, 335, 2001, 2, 3], [8, 340, 2001, 2, 3]], off: [[5621, post(1515)], [5621, post(1589, 145)]], row: { 5621: 0x81 } },
  } as unknown as GameState;
}

describe('fælles afgørelse af fornyelse og bud (0x4cd230/0x4ce4e0)', () => {
  it('fornyelsen er kontraktklubbens ventende post (+0x59 = −1, +0x50 = 0, aktiv)', () => {
    const g = game();
    const k = cmCmRenewal(g, 5621)!;
    expect(k).toHaveLength(0x50);
    expect(k.slice(0, 4)).toEqual([5621 & 0xff, 5621 >> 8, 0, 0]);
    expect(k[0x4f]).toBe(0x30);
    g.cmCm!.off = [[5621, post(1515, -1, 1)]];                                 // afvist (+0x50 = 1) – ikke ventende
    expect(cmCmRenewal(g, 5621)).toBeNull();
    g.cmCm!.off = [[5621, post(1589, 145)]];                                   // kun buddets post
    expect(cmCmRenewal(g, 5621)).toBeNull();
  });
  it('et nyt bud flytter personens ene art 3-post (sorteret efter dag), som 3961: 330 → 332 → 338', () => {
    const g = game();
    cmCmSetDecision(g, 5621, '2001-11-29');                                   // dag 332
    expect(g.cmCm!.dec.filter((d) => d[0] === 5621)).toEqual([[5621, 332, 2001, 2, 3]]);
    expect(g.cmCm!.dec.map((d) => d[1])).toEqual([330, 332, 340]);
    cmCmSetDecision(g, 5621, '2001-12-05');                                   // dag 338
    expect(g.cmCm!.dec.map((d) => [d[0], d[1]])).toEqual([[7, 330], [5621, 338], [8, 340]]);
  });
  it('uden post og uden fornyelse har kontraktfasen intet at afgøre', () => {
    const g = game();
    g.cmCm!.off = []; g.cmCm!.dec = [];
    cmCmSetDecision(g, 5621, '2001-12-01');
    expect(g.cmCm!.dec).toEqual([]);
  });
  it('et bud vandt (5621: T145 aftalt 6/12): fornyelsen afvises og fjernes, posten er brugt, rækkens 0x80 ryddes', () => {
    const g = game();
    cmCmDropRenewal(g, 5621);
    expect(g.cmCm!.off).toEqual([[5621, post(1589, 145)]]);
    expect(g.cmCm!.dec.some((d) => d[0] === 5621)).toBe(false);
    expect(g.cmCm!.row[5621]).toBe(1);
  });
});
