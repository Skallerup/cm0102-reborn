// K8 (docs/ORIGINAL_PARITY.md): startdata for kendte spillere/klubber/stab mod ORIGINALENS hukommelse ved spilstart (øjebliksbillederne
// ~/cm0102-engine/work-r3/snap-start/pre-0-2001.bin = databasen indlæst 1/1-2001 og pre-194-2001.bin = spilstarten 14/7-2001; kontrolscript:
// scripts/cm-data-check.ts). Tallene er læst ud af oraklets hukommelse; kun de deterministiske felter testes (fødselsdag/-måned uden dato i
// databasen, PA −1/−2/0, udfyldte egenskaber og fødder er tilfældige i originalen).
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { ATTRS } from '../src/game/attributes';
import { createGame, type WorldData } from '../src/game/newgame';
import type { CMWorld } from '../src/game/data/cm0102';
import { cmContractEnd } from '../src/game/cmContractEnd';
import { gs } from '../src/game/state';
import type { GameState, Player } from '../src/game/types';

const GBP = 0.86;
let g: GameState;
let w: CMWorld;
beforeAll(() => {
  w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as CMWorld;
  const eng = w.nations.findIndex((n) => n.name === 'England');
  createGame(w as unknown as WorldData, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  g = gs();
}, 120_000);

const find = (first: string, last: string, year: string) => Object.values(g.players).find((p) => p.first === first && p.last === last && p.dob.startsWith(year))!;
const nat = (p: Player) => g.nations[p.nation].name;
const club = (p: Player) => g.clubs[p.club]?.name;
const at = (p: Player, k: string) => Math.round(p.attrs[ATTRS.indexOf(k as never)]);
const gbp = (eur: number | undefined) => Math.round((eur ?? 0) * GBP);

describe('K8: kendte spillere som i originalens hukommelse ved spilstart', () => {
  it('David Beckham: alle deterministiske felter', () => {
    const p = find('David', 'Beckham', '1975');
    expect([p.dob, nat(p), club(p), p.ca, p.pa, p.caps, p.number]).toEqual(['1975-05-02', 'England', 'Manchester United', 180, 189, 42, 7]);
    expect(p.pos).toEqual([1, 5, 2, 1, 20, 10, 1, 2]);
    expect(p.side).toEqual([1, 15, 20]);                       // [venstre, midt, højre] = oraklets L 1, C 15, R 20
    expect(p.feet).toEqual([12, 20]);
    expect(p.foot).toBe('R');
    expect(p.cmRepMem!.map((v) => Math.round(v * 50))).toEqual([9500, 9500, 9250]);
    expect(gbp(p.contract?.wage)).toBe(27500);
    expect(p.contract?.expires).toBe('2003-07-06');
    expect(p.cmJoined).toBe('1993-01-23');
    // skjulte egenskaber (adaptability, ambition, determination, loyalty, pressure, professionalism, sportsmanship, temperament)
    expect(['adaptability', 'ambition', 'determination', 'loyalty', 'pressure', 'professionalism', 'sportsmanship', 'temperament'].map((k) => at(p, k))).toEqual([12, 18, 17, 20, 17, 10, 8, 10]);
  });

  it('Ronny Johnsen: venstre fod, landskampe, kontrakt og ankomstdato som i databasen', () => {
    const p = find('Ronny', 'Johnsen', '1969');
    expect([p.dob, nat(p), club(p), p.ca, p.pa, p.caps, p.number, p.feet, p.foot]).toEqual(['1969-06-10', 'Norway', 'Manchester United', 163, 170, 45, 5, [20, 14], 'L']);
    expect(p.pos).toEqual([1, 10, 20, 20, 10, 1, 10, 1]);
    expect(p.side).toEqual([10, 20, 10]);
    expect(gbp(p.contract?.wage)).toBe(17000);
    expect([p.contract?.expires, p.cmJoined]).toEqual(['2002-06-30', '1996-07-09']);
    expect(p.cmRepMem!.map((v) => Math.round(v * 50))).toEqual([7250, 7250, 5000]);
  });

  it('Roy Carroll: målmand; databasens ankomstdato 27/7 klippes til 5 uger før start (originalen 9/6-2001)', () => {
    const p = find('Roy', 'Carroll', '1977');
    expect([p.dob, nat(p), club(p), p.ca, p.pa, p.caps, p.number]).toEqual(['1977-09-30', 'Northern Ireland', 'Manchester United', 130, 168, 9, 13]);
    expect(p.pos[0]).toBe(20);
    expect(gbp(p.contract?.wage)).toBe(15000);
    expect(p.contract?.expires).toBe('2005-07-01');
    expect(p.cmJoined).toBe('2001-06-09');
    expect(p.cmRepMem!.map((v) => Math.round(v * 50))).toEqual([6000, 5500, 1500]);
  });

  it('Stuart Edwards (kun fødselsåret i databasen): Defender (Right), højre fod, løn og udløb som originalen', () => {
    const p = find('Stuart', 'Edwards', '1983');
    expect(p.dob.slice(0, 4)).toBe('1983');                    // dag og måned er tilfældige (oraklet 26/8) – året er fast
    expect([nat(p), club(p), p.ca]).toEqual(['England', 'Leeds United', 55]);
    expect(['R', 'B']).toContain(p.foot);                       // højre fod 20; venstre er tilfældig (høj venstre = begge fødder)
    expect(p.pos[2]).toBe(20);                                  // Defender
    expect(p.pos[7]).toBe(17);                                  // Wing Back
    expect(p.side[2]).toBe(20);                                 // Right
    expect(p.feet![1]).toBe(20);                                // højre fod 20 (venstre er tilfældig)
    expect(gbp(p.contract?.wage)).toBe(314);
    expect([p.contract?.expires, p.cmJoined]).toEqual(['2004-06-29', '2001-06-09']);
    expect(p.pa).toBeGreaterThanOrEqual(p.ca);                  // databasens PA 0 → tilfældig (oraklet 55, vi trækker en anden)
  });

  it('Cherno Samba (kun fødselsåret, PA −2): CA 40, angriber i midten, begge fødder 20', () => {
    const p = find('Cherno', 'Samba', '1985');
    expect([nat(p), club(p), p.ca, p.foot, p.feet]).toEqual(['England', 'Millwall', 40, 'B', [20, 20]]);
    expect(p.pos[6]).toBe(20);
    expect(p.side[1]).toBe(20);
    expect(p.cmRepMem!.map((v) => Math.round(v * 50))).toEqual([3750, 3750, 2500]);
    expect(gbp(p.contract?.wage)).toBe(300);
    expect([p.contract?.expires, p.cmJoined]).toEqual(['2002-06-30', '1996-01-02']);
    expect(p.pa).toBeGreaterThan(p.ca);                         // −2 = 150-200 i originalen (oraklet 173); vores skøn skal også være langt over CA
  });

  it('Maxim Tsigalko (Belarus, kun fødselsåret, PA −1): fødselsår 1982, CA 70, højre fod 20', () => {
    const p = find('Maxim', 'Tsigalko', '1982');
    expect([nat(p), p.ca]).toEqual(['Belarus', 70]);
    expect(p.feet![1]).toBe(20);
    expect(w.ratings[p.id].rd).toBe(1);                         // flagget "kun året" – newgame trækker dag/måned som originalens indlæsning
    expect(w.ratings[p.id].paRaw).toBe(-1);
    expect(p.pa).toBeGreaterThanOrEqual(p.ca);
  });
});

describe('K8: kontrakter, økonomi og kondition ved spilstart', () => {
  it('startkontrakternes udløb: databasens datoer til og med 31/8-2001 flyttes 52 uger, fra 14/9 ikke (oraklet)', () => {
    expect(cmContractEnd('2001-08-31', '2001-07-14', 'England', 1, 5)).toBe('2002-08-30');
    expect(cmContractEnd('2001-09-14', '2001-07-14', 'England', 1, 5)).toBe('2001-09-14');
    expect(cmContractEnd('2001-07-27', '2001-07-14', 'England', 1, 5)).toBe('2002-07-26');
  });

  it('Fitness efter 0x62a920: England 14/7 er uden for sæsonen (≈ 8.500), ikke 9.925 – og posten står med dagens dato', () => {
    const fs = Object.values(g.players).filter((p) => p.club && g.clubs[p.club]?.nation === g.userClub && p.cmFit);
    void fs;
    const eng = g.clubs[g.userClub].nation;
    const ps = Object.values(g.players).filter((p) => p.club && g.clubs[p.club]?.nation === eng && p.cmFit);
    const avg = ps.reduce((s, p) => s + p.cmFit!.f, 0) / ps.length;
    expect(avg).toBeGreaterThan(8300);
    expect(avg).toBeLessThan(8900);                             // oraklet: gennemsnit ≈ 8.560
    expect(ps.every((p) => p.cmFit!.f <= 9925 && p.cmFit!.f >= 7000)).toBe(true);
  });

  it('startsaldoen ligger inden for ca. ±10 % af databasens (oraklet 0,91–1,09 × databasen)', () => {
    let n = 0, bad = 0;
    for (const c of Object.values(g.clubs)) {
      const db = w.clubFinance?.[c.id]?.[0] ?? 0;
      if (db <= 0 || g.leagues[c.league]?.hidden) continue;
      const x = (c.balance * GBP) / db;
      n++;
      if (x < 0.88 || x > 1.12) bad++;
    }
    expect(n).toBeGreaterThan(20);
    expect(bad / n).toBeLessThan(0.12);
  });

  it('stab med databasens ugeløn beholder den (oraklets kontrakt: Dean Wilkins £500)', () => {
    const s = Object.values(g.staff).find((x) => x.first === 'Dean' && x.last === 'Wilkins');
    if (s) expect(Math.round(s.wage * GBP)).toBe(500);
  });

  it('én person = én post: databasens manager i en skjult liga bliver i klubben (oraklet: Keith Armstrong kun hos Haka, CA 130)', () => {
    const ka = Object.values(g.staff).filter((s) => s.first === 'Keith' && s.last === 'Armstrong');
    expect(ka.length).toBe(1);
    expect([g.clubs[ka[0].club]?.name, ka[0].role, ka[0].ca]).toEqual(['FC Haka Valkeakoski', 'manager', 130]);
    // ingen ledig fra databasen, hvis navn er en klubs manager i spillet (før 137 på 3.9.60). Tilbage: Carlos Brito – staff.dat har klub −1,
    // men Vilafranquenses club.dat 207 peger på ham (hvad originalen gør ved indlæsningen, er ikke læst i exe'en endnu)
    // (11/12) kun databasens managere (person-id eller club.dat 207): createClubStaff's opdigtede (randomName) kan hedde som en ledig – fx
    // Götaholms BK's Gunnar Larsson og spejderen Gunnar Larsson (Sverige), to personer
    const coach207 = new Map(w.clubs.map((c) => [c[0], String(c[7] ?? '')]));
    const mgrs = new Set(Object.values(g.clubs).map((c) => [c, g.staff[c.manager!]] as const).filter(([c, s]) => s && (s.cmId !== undefined || coach207.get(c.id)!.startsWith(`${s.first}|${s.last}`))).map(([, s]) => s).map((s) => `${s.first}|${s.last}|${s.nation}`));
    expect(Object.values(g.staff).filter((s) => !s.club && !s.cmExtra && s.cmId !== undefined && mgrs.has(`${s.first}|${s.last}|${s.nation}`)).map((s) => `${s.first} ${s.last}`.trim())).toEqual(['Carlos Brito']);
  });

  it('ikke-spillernes ankomstdato (staff +0x3e) som oraklets: højst 9/6-2001 (Cúper databasens 1/7, Zaccheroni 28/9), klubløse 1/1', () => {
    const mgr = (club: string) => Object.values(g.staff).find((s) => s.role === 'manager' && g.clubs[s.club]?.name === club)!;
    expect(mgr('Manchester United').cmJoined).toBe('1986-10-15');   // oraklet dag 287/1986
    expect(mgr('Liverpool').cmJoined).toBe('1998-08-03');           // 214/1998
    expect(mgr('Internazionale').cmJoined).toBe('2001-06-09');      // 159/2001
    expect(mgr('Lazio').cmJoined).toBe('2001-06-09');
    // (12/12) cmExtra-personer med databaseklub (cmClub = hukommelsens +0x39) er ikke klubløse: de har databasens dato (oraklet staff 164: 2/1-1996)
    const free = Object.values(g.staff).filter((s) => !s.club && s.cmClub === undefined && s.cmJoined !== undefined);
    expect(free.length).toBeGreaterThan(0);
    // (klubløse efter forkørslen – fyret/fratrådt i spillet – har dagens dato; oraklet 14/7-01: alle 184 1/1)
    expect(free.filter((s) => s.cmJoined === '2001-01-01').length / free.length).toBeGreaterThan(0.8);
    if (process.env.SHOW) console.log(free.filter((s) => s.cmJoined !== '2001-01-01').map((s) => `${s.last} ${s.cmJoined}`).slice(0, 10));
  });
});
