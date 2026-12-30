// Europas tilmelding staff +0x6d (cmEuroReg.ts): 0x85aae0's udvalg og tællinger, 0x9058e0's datoer og klubskiftets overgange (konstrueret)
import { describe, expect, it } from 'vitest';
import { cmEuroRegDaily, cmEuroRegList, cmEuroRegMove, cmEuroRegResetDay, cmEuroRegStage, euroSelect, EURO_REG_MASKS } from '../src/game/cmEuroReg';
import type { GameState, Player } from '../src/game/types';

// kandidat i's værdi: højere for lavere indeks; målmænd (gk 20) kun gode i målet
const mk = (n: number, gks: number[]) => {
  const gk = (i: number) => (gks.includes(i) ? 20 : 1);
  const score = (i: number, mask: number) => ((mask & 1) === 1) === gks.includes(i) ? 1000 - i : 10 - i;
  return { gk, score, n };
};

describe('0x85aae0 select_euro_registered_players', () => {
  it('fase 1: 11 + 9 udvalgte får 2, resten 0', () => {
    const { gk, score } = mk(30, [0, 1, 2]);
    const r = euroSelect(new Array(30).fill(0), 1, false, score, gk);
    expect(r.regs.filter((v) => v === 2).length).toBe(20);
    expect(r.count).toBe(20);
    expect(r.regs.slice(0, 3)).toEqual([2, 2, 2]);             // maskerne har tre målmandspladser (1 på plads 0, 12 og 19 – kun 0 og 12 i fase 1's 20)
  });
  it('fase 2: de tilmeldte bliver, nye fylder op til 25; 4 → 2, 1 → 0', () => {
    const { gk, score } = mk(30, [0, 1, 2]);
    const regs = new Array(30).fill(0);
    for (let i = 0; i < 20; i++) regs[i] = 2;
    regs[25] = 4; regs[26] = 1;
    const r = euroSelect(regs, 2, false, score, gk);
    expect(r.regs[25]).toBe(2);
    expect(r.regs[26]).toBe(0);
    expect(r.regs.filter((v) => v === 2).length).toBe(25);
    expect(r.count).toBe(25);
  });
  it('fase 3: højst to tilmeldte uden plads afmeldes, T ≥ 21', () => {
    const { gk, score } = mk(30, [0, 1, 2]);
    const regs = new Array(30).fill(0);
    for (let i = 5; i < 30; i++) regs[i] = 2;                 // 25 tilmeldte – de fem bedste (0–4) er ikke
    const r = euroSelect(regs, 3, false, score, gk);
    expect(r.regs.slice(25).filter((v) => v === 0).length).toBe(2);   // to af de svageste afmeldes
    expect(r.count).toBe(25);                                  // 25 − 2 = 23, så 2 nye (T < 25)
    expect(r.regs.filter((v) => v === 2).length).toBe(25);
  });
  it('maskerne: 11 pladser + 14 udskiftere', () => expect(EURO_REG_MASKS.length).toBe(25));
});

describe('0x9058e0 datoerne', () => {
  it('fase 1 fre 3/8-01, fase 2 fre 31/8-01, fase 3 tir 5/2-02 (ikke 2001)', () => {
    expect(cmEuroRegStage('2001-08-03')).toBe(1);
    expect(cmEuroRegStage('2001-08-31')).toBe(2);
    expect(cmEuroRegStage('2002-02-05')).toBe(3);
    expect(cmEuroRegStage('2001-02-06')).toBe(0);
    expect(cmEuroRegStage('2001-08-04')).toBe(0);
  });
});

describe('overgangene', () => {
  const g = { cmEuroRegOn: true, clubs: {}, season: 2001, date: '2001-09-01' } as unknown as GameState;
  const pl = (v: number, euroApps = 0) => ({ id: 1, cmEuroReg: v, cmStats: euroApps ? { 4: [euroApps] } : undefined }) as unknown as Player;
  it('lejens start 2 → 0x10, slut 0x10 → 4 (0x8c2689/0x4d0b33)', () => {
    const p = pl(2);
    cmEuroRegMove(g, p, 5, true, false); expect(p.cmEuroReg).toBe(0x10);
    cmEuroRegMove(g, p, 6, false, true); expect(p.cmEuroReg).toBe(4);
  });
  it('frigivet → 0 (0x8c1af0); salg uden kampe i Europa → 0 (0x8c9f75)', () => {
    const p = pl(2); cmEuroRegMove(g, p, 0, false, false); expect(p.cmEuroReg).toBeUndefined();
    const q = pl(2); cmEuroRegMove(g, q, 7, false, false); expect(q.cmEuroReg).toBeUndefined();
  });
  it('menneskets klub (European Squad): den tilmeldte får overgangene som 2 (0x8c9f75/0x8c2689 har ingen menneskeprøve), de andre ikke', () => {
    const h = { ...g, clubs: { 3: { id: 3, euroSquad: { season: 2001, ids: [1] } } } } as unknown as GameState;
    const a = { id: 1, club: 3 } as unknown as Player; cmEuroRegMove(h, a, 5, true, false); expect(a.cmEuroReg).toBe(0x10);
    const b = { id: 2, club: 3 } as unknown as Player; cmEuroRegMove(h, b, 5, true, false); expect(b.cmEuroReg).toBeUndefined();
    const c = { id: 1, club: 3, cmEuroReg: 4 } as unknown as Player; cmEuroRegMove(h, c, 7, false, false); expect(c.cmEuroReg).toBeUndefined();
    const old = { ...h, season: 2002 } as GameState;
    const d = { id: 1, club: 3 } as unknown as Player; cmEuroRegMove(old, d, 5, true, false); expect(d.cmEuroReg).toBeUndefined();
  });
  it('uden for i gang: intet', () => {
    const p = pl(2); cmEuroRegMove({} as GameState, p, 0, false, false); expect(p.cmEuroReg).toBe(2);
  });
});

describe('0x5d5ae0 række 3: nulstillingen ved sæsonslut', () => {
  it('dag 171 i året: 21/6 (skudår 20/6)', () => {
    expect(cmEuroRegResetDay('2002-06-21')).toBe(true);
    expect(cmEuroRegResetDay('2002-06-20')).toBe(false);
    expect(cmEuroRegResetDay('2002-06-22')).toBe(false);
    expect(cmEuroRegResetDay('2004-06-20')).toBe(true);
  });
  it('alle +0x6d = 0 på dagen (også udlejede og skiftede), ikke dagen før', () => {
    const players = { 1: { id: 1, cmEuroReg: 2 }, 2: { id: 2, cmEuroReg: 0x10 }, 3: { id: 3, cmEuroReg: 8 } } as unknown as Record<number, Player>;
    const g = { dbKind: 'cm0102', options: { mode: 'authentic' }, cmEuroRegOn: true, players, comps: {}, date: '2002-06-20' } as unknown as GameState;
    const regs = () => Object.values(players).map((p) => p.cmEuroReg ?? 0);
    cmEuroRegDaily(g); expect(regs()).toEqual([2, 0x10, 8]);
    expect(g.cmEuroRegOn).toBe(true);
    g.date = '2002-06-21'; cmEuroRegDaily(g); expect(regs()).toEqual([0, 0, 0]);
    expect(g.cmEuroRegOn).toBeFalsy();
    g.date = '2002-08-02'; cmEuroRegDaily(g);
    expect(g.cmEuroRegOn).toBe(true);
  });
});

describe('vt+0x58 klublisterne (0x586660 / 0x903120)', () => {
  const tie = (stage: string, a: number, b: number) => ({ id: a, a, b, stage, fx: [] });
  it('CL fase 1 uden status 7 (+0x1df = 1, direkte i gruppespillet), fase 2 alle', () => {
    const c = { clubs: [1, 2, 3, 4], ties: [], meta: { cmEuro: 'CL', entry: { G1: [1, 2], Q3: [3], Q2: [4] } } } as unknown as GameState['comps'][string];
    expect(cmEuroRegList(c, 1)).toEqual([3, 4]);
    expect(cmEuroRegList(c, 2)).toEqual([1, 2, 3, 4]);
  });
  it('UEFA Cup: fase 1/2/3 = kvalifikationens/1./4. rundes dobbeltkampe; uden kampe ingen', () => {
    const c = { clubs: [1, 2, 3, 4, 5, 6], ties: [tie('Q', 5, 6), tie('R1', 1, 2), tie('R1', 3, 4)], meta: { cmEuro: 'UEFA', cmAdd: [7] } } as unknown as GameState['comps'][string];
    expect(cmEuroRegList(c, 1)).toEqual([5, 6]);
    expect(cmEuroRegList(c, 2)).toEqual([1, 2, 3, 4]);
    expect(cmEuroRegList(c, 3)).toEqual([]);
  });
  it('Inter-Toto 0x633f70: holdposterne med skæbnen +5 ∈ {0, 1} – ikke de slåede ud (255)', () => {
    const t1 = { ...tie('R3', 1, 2), winner: 1 }, t2 = { ...tie('R3', 3, 4), winner: 4 }, t3 = tie('R4', 1, 4);
    const c = { clubs: [1, 2, 3, 4, 5], ties: [t1, t2, t3], meta: { cmEuro: 'UIC' } } as unknown as GameState['comps'][string];
    expect(cmEuroRegList(c, 1)).toEqual([1, 4, 5]);
    expect(cmEuroRegList({ ...c, ties: [t1, t2, { ...t3, winner: 1 }] } as typeof c, 2)).toEqual([1, 5]);
  });
});
