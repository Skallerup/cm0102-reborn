// Originalens spillerdata til computerens holdudtagelse (game/cmPlayerData.ts): PlayerStats 0x7c0d70/0x7c2150, kontraktens tællere 0x4ca6d0,
// spilstartens omdømme (sub_535a80). Kontrolleret mod den instrumenterede original med scripts/pd-trace-check.ts.
import { intlHooks } from '../src/game/hooks';
import { describe, expect, it } from 'vitest';
import { ST, archiveCmStats, cmActive, cmFormRatings, contractAfterMatch, contractNotPlayed, fillReputation, newCmContract, notPlayedCounts, ratingByte, recordPlayerMatch, setCmPlayerCtx, statCell, statColumns, statValue } from '../src/game/cmPlayerData';
import { ATTRS } from '../src/game/attributes';
import type { GameState, Player } from '../src/game/types';

const g = () => ({ cmRatingAvg: [0, 0], date: '2001-09-01', seed: 1 }) as unknown as GameState;
const pl = (o: Partial<Player> = {}) => ({ id: 7, dob: '1980-01-01', attrs: new Array(ATTRS.length).fill(10), caps: 0, rep: 50, ...o }) as Player;

describe('PlayerStats (0x7c0d70 / 0x7c2150)', () => {
  it('karakteren trækkes mod standarden under 20 kampe, point pr. kamp mod 1,5', () => {
    const e = new Array(22).fill(0);
    expect(statValue(undefined, 0x12, 6.8)).toBeCloseTo(6.8, 5);
    expect(statValue(undefined, 0x14, 1.35)).toBeCloseTo(1.35, 5);
    e[ST.apps] = 5; e[ST.rating] = 40; e[ST.won] = 3; e[ST.lost] = 1;
    expect(statValue(e, 0x12, 6.8)).toBeCloseTo(Math.fround((15 * Math.fround(6.8) + 40) * Math.fround(0.05)), 5);
    expect(statValue(e, 0x14, 1.35)).toBeCloseTo(Math.fround((2 * 3 - 1 + 5 + 15 * 1.5) * Math.fround(0.05)), 5);
    e[ST.apps] = 25; e[ST.rating] = 175;
    expect(statValue(e, 0x12, 6.8)).toBeCloseTo(7, 5);
  });
  it('0x7c5fe0 nulstiller posterne, men indekset bliver (sæsonslut 0x7c1350, klubskifte) – profilen viser 0 og «----», formen bliver', () => {
    const G = g(), p = pl();
    recordPlayerMatch(G, p, 2, { rating: 7.4, goals: 1, minutes: 90, sub: false }, 2, 1, false);
    archiveCmStats(p);
    expect(Object.keys(p.cmStats!).sort()).toEqual(['2', '6']);
    expect(p.cmStats![2].every((v) => v === 0)).toBe(true);
    expect(statCell(p.cmStats![2], 1)).toBe('0');
    expect(statCell(p.cmStats![2], 17)).toBe('----');
    expect(statValue(p.cmStats![2], 0x12, 6.8)).toBeCloseTo(6.8, 5);
    expect(statValue(p.cmStats![2], 0x14, 1.35)).toBeCloseTo(1.5, 5);
    expect(cmFormRatings(p)).toEqual([0, 0, 0, 0, 7]);
    const q = pl(); archiveCmStats(q); expect(q.cmStats).toBeUndefined();
  });
  it('en ligakamp tæller i kategori 2 og 6, formens nibbles skubbes', () => {
    const G = g(), p = pl();
    recordPlayerMatch(G, p, 2, { rating: 7.4, goals: 1, minutes: 90, sub: false }, 2, 1, false);
    recordPlayerMatch(G, p, 1, { rating: 6.2, goals: 0, minutes: 45, sub: true }, 0, 0, false);
    expect(p.cmStats![2][ST.apps]).toBe(1);
    expect(p.cmStats![6][ST.apps]).toBe(1);
    expect(p.cmStats![6][ST.won]).toBe(1);
    expect(p.cmStats![1][ST.subApps]).toBe(1);
    expect(cmFormRatings(p)).toEqual([0, 0, 0, 7, 6]);
    expect(G.cmRatingAvg).toEqual([13, 2]);  // g() starter på [0, 0]
    expect(ratingByte(9.6)).toBe(10);
    expect(ratingByte(0.2)).toBe(1);
  });
  it('profilens celler som 0x7c2750: tællere, Pass/Sh Tar i %, Tck/Drb pr. kamp, Av R med to decimaler, "-"/"----"', () => {
    const G = g(), p = pl();
    // gittermotorens linje (cmr = [mål imod, straffe, straffemål, assists, skud, på mål, driblinger, gule, røde])
    recordPlayerMatch(G, p, 2, { rating: 7.4, goals: 1, minutes: 90, sub: false, passes: 40, passesOk: 31, tackles: 3, cmr: [0, 1, 1, 2, 4, 3, 1, 1, 0] }, 2, 1, true);
    recordPlayerMatch(G, p, 2, { rating: 7.6, goals: 0, minutes: 30, sub: true, passes: 10, passesOk: 8, tackles: 1, cmr: [0, 0, 0, 0, 0, 0, 0, 0, 0] }, 0, 0, false);
    const e = p.cmStats![2];
    expect(statCell(e, 1)).toBe('1 (1)');
    expect(statCell(e, 2)).toBe('1');
    expect(statCell(e, 4)).toBe('1 (1)');
    expect(statCell(e, 5)).toBe('2');
    expect(statCell(e, 10)).toBe('1');
    expect(statCell(e, 13)).toBe('78%');                 // 39/50
    expect(statCell(e, 14)).toBe('2.0');                 // 4 tacklinger / 2 kampe
    expect(statCell(e, 15)).toBe('0.5');
    expect(statCell(e, 16)).toBe('75%');
    expect(statCell(e, 17)).toBe('7.50');                // karakterbytes 7 + 8
    expect(statCell(undefined, 2)).toBe('-');
    expect(statCell(undefined, 17)).toBe('----');
    // en post uden kampe: tællerne 0, gennemsnittene "-" og Av R "----" (Finnans Non Competitive)
    const z = new Array(22).fill(0);
    expect([1, 2, 5, 12, 13, 14, 15, 16, 17].map((k) => statCell(z, k))).toEqual(['0', '0', '0', '0', '-', '-', '-', '-', '----']);
    expect(statColumns(0, true)[1]).toBe(3);             // keeperen: Con i stedet for Gls
    expect(statColumns(1, false)).toEqual([3, 4, 10, 11, 8, 9, 6, 7, 17]);
    // zonemotorens linje: keeperen i startopstillingen får holdets mål imod
    const k = pl({ id: 8, pos: [20, 0, 0, 0, 0, 0, 0, 0] });
    recordPlayerMatch(G, k, 4, { rating: 6, goals: 0, minutes: 90, sub: false, assists: 0, shots: 0, passes: 12, passesOk: 9, tackles: 0 }, 0, 3, false);
    expect(statCell(k.cmStats![4], 3)).toBe('3');
    expect(statCell(k.cmStats![6], 3)).toBe('3');
  });
});

describe('kontrakten (0x4ca6d0)', () => {
  it('en starter med 90 minutter er tilfreds: +0x3f + 1, +0x3e = 0, +0x3d + 10 (højst 50 fra under)', () => {
    const p = pl({ contract: {} as Player['contract'] });
    p.cmContract = newCmContract(2);
    p.cmContract.b3e = 3;
    contractAfterMatch(g(), p, { starter: true, minutes: 90, injured: false, condition: 100, won: false, lost: false, clubRep: 5000, nationRep: 0, seed: 1, rand: () => 0 });
    expect(p.cmContract).toMatchObject({ b3e: 0, b3f: 1, b3d: 50 });
  });
  it('en, der ikke spillede: +0x3e + 1, +0x3f = 0, +0x3d − 8, +0x44 falder', () => {
    const p = pl({ contract: {} as Player['contract'] });
    p.cmContract = { b3d: 40, b3e: 0, b3f: 4, b44: 0, b45: 0 };
    contractNotPlayed(g(), p, 5000, 0);
    expect(p.cmContract.b3e).toBe(1);
    expect(p.cmContract.b3f).toBe(0);
    expect(p.cmContract.b3d).toBe(32);
    expect(p.cmContract.b44).toBeLessThan(0);
  });
  it('indskiftet: rand(30) to gange afgør (T − r2 > minutter → utilfreds)', () => {
    const p = pl({ contract: {} as Player['contract'] });
    p.cmContract = newCmContract(0);
    const seq = [29, 0];
    contractAfterMatch(g(), p, { starter: false, minutes: 10, injured: false, condition: 100, won: false, lost: false, clubRep: 5000, nationRep: 0, seed: 1, rand: () => seq.shift() ?? 0 });
    expect(p.cmContract).toMatchObject({ b3e: 1, b3f: 0 });
  });
});

describe('spilstartens omdømme (sub_535a80)', () => {
  it('databasens værdier i 1..200 beholdes; hjemme = nuværende for landets egne', () => {
    const r = fillReputation({ rep: [120, 150, 90], ca: 140, pa: 160, club: { rep: 7500, sameNation: true }, nationRep: 9000, caps: 10 }, () => 0);
    expect(r).toEqual([150, 150, 90]);
  });
  it('manglende udfyldes inden for 1..200', () => {
    const r = fillReputation({ rep: [0, 0, 0], ca: 120, pa: -1, club: { rep: 4500, sameNation: false }, nationRep: 500, caps: 0 }, (n) => Math.floor(n / 2));
    for (const v of r) { expect(v).toBeGreaterThanOrEqual(1); expect(v).toBeLessThanOrEqual(200); }
  });
});

describe('kun den originale database i ægte tilstand', () => {
  it('cmActive', () => {
    expect(cmActive({ dbKind: 'cm0102', dbYear: 2001, season: 2001, options: { mode: 'authentic' } } as unknown as GameState)).toBe(true);
    expect(cmActive({ dbKind: 'cm0102', dbYear: 2026, season: 2026, options: { mode: 'authentic' } } as unknown as GameState)).toBe(false);
    expect(cmActive({ dbKind: 'cm0102', dbYear: 2001, season: 2001, options: { mode: 'extended' } } as unknown as GameState)).toBe(false);
  });
});

describe('skadede og genoptrænende i 0x4cae7d (brugerens fund 25/11)', () => {
  // 0x4caf14: 0x62c400 ≠ 0 (2 skadet, 1 genoptræner) springer spilleren over – ingen +0x3e, ingen 0x4cb250 – før talte genoptræningen med
  it('en skadet og en genoptrænende spiller tæller ikke som "ikke spillet"; en rask, udelukket eller udlejet som originalen', () => {
    let st = 2;
    setCmPlayerCtx({ injury: () => st });
    try {
      const p = pl();
      expect(notPlayedCounts(p)).toBe(false);
      st = 1; expect(notPlayedCounts(p)).toBe(false);
      st = 0; expect(notPlayedCounts(p)).toBe(true);
      expect(notPlayedCounts(pl({ banned: 1 }))).toBe(false);
      expect(notPlayedCounts(pl({ loan: { from: 1 } as Player['loan'] }))).toBe(false);
      // 0x4caf21–0x4caf39: 0x7757d0(staff, i dag, klub, 0, 0) ≠ 0 (landsholdsopholdet, intlHooks.ntAway) → springes over
      const nt0 = intlHooks.ntAway;
      intlHooks.ntAway = (q, club, date) => q.id === p.id && club === 7 && date === '2001-09-01';
      try {
        expect(notPlayedCounts(p, 7, '2001-09-01')).toBe(false);
        expect(notPlayedCounts(p, 7, '2001-09-02')).toBe(true);
      } finally { intlHooks.ntAway = nt0; }
    } finally { setCmPlayerCtx({}); }
  });
  it('3 måneders skade + genoptræning: +0x3e/+0x44 står stille, ingen klage; efter comebacket tæller han igen fra tallet før skaden', () => {
    let st = 0;
    setCmPlayerCtx({ injury: () => st });
    try {
      const p = pl({ dob: '1975-01-01', rep: 150, contract: {} as Player['contract'] });
      p.cmContract = { b3d: 40, b3e: 2, b3f: 0, b44: 0, b45: 0 };
      const week = (status: number) => { st = status; if (notPlayedCounts(p)) contractNotPlayed(g(), p, 500, 0); };
      for (let i = 0; i < 5; i++) week(2);         // skadet
      for (let i = 0; i < 8; i++) week(1);         // genoptræning (op til 60 dage, 0x62d758)
      expect(p.cmContract).toMatchObject({ b3d: 40, b3e: 2, b44: 0, b45: 0 });
      week(0);                                     // rask og ikke udtaget: originalens forløb fortsætter
      expect(p.cmContract.b3e).toBe(3);
      expect(p.cmContract.b3d).toBe(32);
    } finally { setCmPlayerCtx({}); }
  });
});
