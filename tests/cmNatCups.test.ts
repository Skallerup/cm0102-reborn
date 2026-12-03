// (3/12) Scottish Cup (ScoFaCup::collect_entrants 0x7edaf0) og Taça de Portugal (PorCup::collect_entrants 0x7ce220) som originalen (cmCups.ts):
// divisionerne er nøgleglobalerne (KEY_COMP_GLOBALS – SCO 34/35/36/37, POR 46/47/48/49/50/51/106), "A Lower Division" = 357.
import { describe, expect, it } from 'vitest';
import { CM_CUP_ENTRANTS, FRA_ENTRANTS, cmFraCupEntrants, cmFraCupHomeFirst, GER_ENTRANTS, NOR_ENTRANTS, POR_ENTRANTS, SCO_ENTRANTS, cmCupHome, cmCupDrawDate, cmCupRoundMatchFlags, cmCupRoundShape, cmGerCupEntrants,
  cmGerCupHomeFirst, cmLeagueCupEntrants, cmNorCupEntrants, cmPorCupEntrants, cmScoCupEntrants, cmSortRoundTeams, LC_ENTRANTS, SWE_ENTRANTS, cmSweCupEntrants, cmSweGroups, cmSweGroupKey } from '../src/game/cmCups';
import type { Club, GameState } from '../src/game/types';

function world(spec: [number, number, number][]): GameState {
  const clubs: Record<number, Club> = {};
  const fin: Record<number, number[]> = {};
  let id = 1;
  for (const [n, div, nation] of spec) for (let i = 0; i < n; i++) { clubs[id] = { id, name: `K${id}`, nation, league: `HN${nation}`, rep: 20 } as Club; fin[id] = [div, 0, 0, 0]; id++; }
  return { clubs, leagues: {}, cmFinRaw: fin, cmLowerDiv: 357, clubRep: {} } as unknown as GameState;
}
const seq = (vals: number[]) => { let i = 0; return (n: number) => vals[i++ % vals.length] % n; };
// MSVC-rand (heltalspræcist – lcg ovenfor mister præcision og kan gå i ring)
const msrand = () => { let s = 7; return (n: number) => { s = (Math.imul(s, 214013) + 2531011) >>> 0; return ((s >>> 16) & 0x7fff) % n; }; };
const lcg = () => { let s = 7; return (n: number) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; }; };

describe('Scottish Cup – collect_entrants 0x7edaf0', () => {
  it('50: 8 amatører + Second/Third blandet, First (ombyttet) og Premier', () => {
    const g = world([[12, 34, 160], [18, 357, 160], [3, 357, 60], [10, 35, 160], [10, 36, 160], [10, 37, 160]]);
    const e = cmScoCupEntrants(g, 160, lcg());
    expect(e.length).toBe(SCO_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 28).filter((c) => div(c) === 357).length).toBe(8);
    expect(e.slice(0, 28).every((c) => [357, 36, 37].includes(div(c)) && g.clubs[c].nation === 160)).toBe(true);
    expect(e.slice(28, 38).every((c) => div(c) === 35)).toBe(true);
    expect(e.slice(38)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(CM_CUP_ENTRANTS.SCO).toBe(cmScoCupEntrants);
  });
  it('rundetabellen SCO: R1 16, R2 + 12, R3 + 22', () => {
    expect([1, 2, 3].map((r) => cmCupRoundShape('SCO', 2001, r))).toEqual([[16, 8, 16, 0], [20, 10, 12, 16], [32, 16, 22, 28]]);
  });
});

describe('Taça de Portugal – collect_entrants 0x7ce220', () => {
  it('164: II B + 3. division/amatører højst 128, Second League, Premier; sidste plads ↔ n − rand(18) − 1', () => {
    const g = world([[18, 46, 149], [60, 357, 149], [20, 48, 149], [20, 49, 149], [20, 50, 149], [97, 51, 149], [18, 47, 149]]);
    const e = cmPorCupEntrants(g, 149, seq([0]));
    expect(e.length).toBe(POR_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 60).every((c) => [48, 49, 50].includes(div(c)))).toBe(true);
    expect(e.slice(60, 120).every((c) => div(c) === 357)).toBe(true);   // amatørerne (id'er før 3. division), så 3. division til 128
    expect(e.slice(120, 128).every((c) => div(c) === 51)).toBe(true);
    expect(e.slice(128, 146).every((c) => div(c) === 47)).toBe(true);
    expect(e.slice(146).every((c) => div(c) === 46)).toBe(true);
    const e2 = cmPorCupEntrants(g, 149, seq([5]));
    expect(e2[163]).toBe(e[158]);
    expect(e2[158]).toBe(e[163]);
  });
});

describe('DFB-Pokal – collect_entrants 0x5d9370, sort_round_teams 0x51d2d0 og hjemmereglen 0x5d9930', () => {
  // 1. BL = 16 ([0x9cf54c]), 2. BL = 17 ([0x9cf550]); sidste sæsons division +0x5b = cmClubStat[2]
  const mk = () => {
    const g = world([[18, 16, 73], [18, 17, 73], [40, 357, 73], [5, 357, 60]]);
    const st: Record<number, [number, number, number, number]> = {};
    for (let id = 1; id <= 18; id++) st[id] = [1, 0, id <= 3 ? 17 : 16, 1];                          // 3 oprykkere til 1. BL
    for (let id = 19; id <= 36; id++) st[id] = [1, 0, id <= 22 ? 20 : id <= 25 ? 16 : 17, 1];       // 4 oprykkere, 3 nedrykkere
    g.cmClubStat = st;
    return g;
  };
  it('64: 28 amatører (+4 = 2), 2. BL (oprykkere 2, ellers 1), 1. BL (1)', () => {
    const g = mk();
    const seed: number[] = [];
    const e = cmGerCupEntrants(g, 73, lcg(), seed);
    expect(e.length).toBe(GER_ENTRANTS);
    expect(seed.length).toBe(GER_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 28).every((c) => div(c) === 357 && g.clubs[c].nation === 73)).toBe(true);
    expect(seed.slice(0, 28).every((f) => f === 2)).toBe(true);
    expect(e.slice(28, 46)).toEqual(Array.from({ length: 18 }, (_, i) => 19 + i));
    expect(seed.slice(28, 46)).toEqual(Array.from({ length: 18 }, (_, i) => (i < 4 ? 2 : 1)));
    expect(e.slice(46)).toEqual(Array.from({ length: 18 }, (_, i) => 1 + i));
    expect(seed.slice(46).every((f) => f === 1)).toBe(true);
    expect(cmCupRoundShape('GER', 2001, 1)).toEqual([64, 32, 64, 0]);
    expect([1, 2, 3, 4].map((r) => cmCupRoundMatchFlags('GER', 2001, r) & 0x400)).toEqual([0x400, 0x400, 0x400, 0]);
    expect(CM_CUP_ENTRANTS.GER).toBeTypeOf('function');
  });
  it('runde 1 seedet: de 32 med +4 = 2 får hver sin kamp mod en med +4 = 1; amatøren hjemme mod et Bundesliga-hold', () => {
    const g = mk();
    const seed: number[] = [];
    const e = cmGerCupEntrants(g, 73, lcg(), seed);
    const alone: number[] = [];
    const f = (c: number) => seed[e.indexOf(c)];
    const pairs = cmSortRoundTeams(e, 32, f, lcg(), false, (c) => g.clubs[c]?.nation, alone);
    expect(pairs.length).toBe(32);
    expect(alone).toEqual([]);
    expect(pairs.every(([a, b]) => f(a) + f(b) === 3)).toBe(true);
    expect(new Set(pairs.flat()).size).toBe(64);
    const div = (c: number) => g.cmFinRaw![c][0];
    for (const [a, b] of pairs) {
      const homeA = cmGerCupHomeFirst(g, a, b);
      const h = homeA ? a : b, aw = homeA ? b : a;
      if (div(h) === 357 || div(aw) === 357) expect(div(h)).toBe(357);
      expect(cmCupHome(g, 'GER', a, b)).toBe(homeA);
    }
    expect(cmGerCupHomeFirst(g, 1, 20)).toBe(true);   // to proffer → 0 → side a
  });
});

describe('sort_round_teams 0x51d2d0 – landsreglen (+0x0b & 4)', () => {
  // gennemgang 0 (én klub pr. kamp) kender ikke reglen; den gælder først for de næste klubber (gennemgang 1) – grådigt, så med flere lande
  // kan originalen ende i en kamp mellem to fra samme land (reglen slås fra efter en hel runde). Med to lande og to kampe går det altid.
  it('to lande, to kampe: altid på tværs med reglen; uden reglen også ens lande', () => {
    const nat: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 2 };
    let same = 0;
    for (let s = 0; s < 40; s++) {
      const mkRand = () => { let x = s + 1; return (n: number) => { x = (x * 1103515245 + 12345) & 0x7fffffff; return (x >> 8) % n; }; };
      const pairs = cmSortRoundTeams([1, 2, 3, 4], 2, () => 0, mkRand(), true, (c) => nat[c]);
      expect(pairs.length).toBe(2);
      expect(pairs.every(([a, b]) => nat[a] !== nat[b])).toBe(true);
      same += cmSortRoundTeams([1, 2, 3, 4], 2, () => 0, mkRand(), false, (c) => nat[c]).filter(([a, b]) => nat[a] === nat[b]).length;
    }
    expect(same).toBeGreaterThan(0);
  });
});

describe('NM i fotball – collect_entrants 0x78f890', () => {
  it('128: divisionerne 315–324 (Premier +4 = 1) uden "2" i det korte navn, så 346', () => {
    const g = world([[14, 315, 138], [16, 316, 138], [52, 317, 138], [60, 346, 138]]);
    for (const c of Object.values(g.clubs)) c.short = 'Klubb';
    g.clubs[20].short = 'Rosenborg 2';
    const seed: number[] = [];
    const e = cmNorCupEntrants(g, 138, seed);
    expect(e.length).toBe(NOR_ENTRANTS);
    expect(e).not.toContain(20);
    expect(seed.slice(0, 14).every((f) => f === 1)).toBe(true);
    expect(seed.slice(14).every((f) => f === 0)).toBe(true);
    expect(e.slice(81).every((c) => g.cmFinRaw![c][0] === 346)).toBe(true);
    // koblet ind (3/12) med seedningen +4 som 4. argument
    const s2: number[] = [];
    expect(CM_CUP_ENTRANTS.NOR(g, 138, () => 0, s2, 2001)).toEqual(e);
    expect(s2).toEqual(seed);
  });
  it('2001-pokalen begynder før en spilstart i juli: R1 trækkes 4/4 (kampe 2/5) … R5 28/6 (kampe 1/8) – forkørslen 0x5cc850 (cmNatCupPrerun)', () => {
    expect([1, 2, 3, 4, 5].map((r) => cmCupDrawDate('NOR', 2001, r))).toEqual(['2001-04-04', '2001-05-03', '2001-05-24', '2001-05-31', '2001-06-28']);
    expect(cmCupDrawDate('NOR', 2002, 1)).toBe('2002-04-10');   // vt+8 0x78fb90: år + 1
  });
});

describe('Worthington Cup – EngCcCup::collect_entrants 0x56ccc0 (seedet R1–R2, 0x403)', () => {
  it('92: Third/Second (0), First, Premier efter sidste sæson, Europa 0x78; qsort stigende + omdømme; +4 → 1/2/3', () => {
    const names = ['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division'];
    const leagues: Record<string, unknown> = {};
    names.forEach((name, i) => { leagues[`CM${7 + i}`] = { name, nation: 60, tier: i + 1 }; });
    const clubs: Record<number, Club> = {};
    const st: Record<number, [number, number, number, number]> = {};
    let id = 1;
    for (const [div, n] of [[7, 20], [8, 24], [9, 24], [10, 24]] as const) for (let i = 0; i < n; i++) {
      clubs[id] = { id, name: `K${id}`, nation: 60, league: `CM${div}`, rep: 100 - id } as Club;
      st[id] = [1, 0, div, i + 1]; id++;
    }
    st[21] = [1, 0, 7, 18];                                           // nedrykket fra Premier → 0x46 − 18 = 52
    st[1] = [1, 0, 8, 1];                                             // oprykker til Premier → 0x64 − 1 = 99
    const g = { clubs, leagues, cmClubStat: st } as unknown as GameState;
    const seed: number[] = [];
    const lc = cmLeagueCupEntrants(g, new Set([2, 3]), seed)!;
    expect(lc.ent.length).toBe(LC_ENTRANTS);
    expect(lc.euros).toBe(2);
    expect(lc.ent.slice(90)).toEqual([3, 2]);                         // 0x78, omdømme +0x80 stigende
    expect(lc.ent.slice(0, 48).every((c) => c > 44)).toBe(true);    // Second/Third (0) først, laveste omdømme først
    expect(lc.ent[47]).toBe(45);
    expect(lc.ent.indexOf(21)).toBe(71);                              // nedrykkeren (52) efter resten af First (0x28 − placering)
    expect(lc.ent[72]).toBe(1);                                       // oprykkeren (99) laveste i Premier
    expect(lc.ent[89]).toBe(4);                                       // Premier nr. 4 (0x78 − 4 = 116)
    expect(seed.slice(0, 48).every((f) => f === 3) && seed[50] === 2 && seed[72] === 1).toBe(true);
  });
});

describe('Coupe de France – collect_entrants 0x5baa50 og hjemmereglen 0x5bb030', () => {
  // First 11 [0x9cf5cc], Second 12 [0x9cf5d0], National 13 [0x9cf5d4], CFA 14 [0x9cf5d8]; Frankrig = 70 her
  const mk = () => world([[18, 11, 70], [20, 12, 70], [20, 13, 70], [5, 14, 70], [3, -2, 70], [200, 357, 70], [4, 357, 60]]);
  it('National, franske A Lower/uden division til 184 (2001) eller 182, så Second og First til 222', () => {
    const g = mk();
    const e = cmFraCupEntrants(g, 70, 2001);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.length).toBe(FRA_ENTRANTS);
    expect(e.slice(0, 20).every((c) => div(c) === 13)).toBe(true);
    expect(e.slice(20, 184).every((c) => div(c) === 357 && g.clubs[c].nation === 70)).toBe(true);
    expect(e.slice(184, 204).every((c) => div(c) === 12)).toBe(true);
    expect(e.slice(204).every((c) => div(c) === 11)).toBe(true);
    const e2 = cmFraCupEntrants(g, 70, 2002);
    expect(e2.slice(0, 182).filter((c) => div(c) === 357).length).toBe(162);
    expect(e2.length).toBe(220);   // 182 + 20 + 18 – svar 0, pokalen spilles med de deltagere, der er
    expect(CM_CUP_ENTRANTS.FRA(g, 70, () => 0, [], 2001)).toEqual(e);
  });
  it('uden amatører: National + klubberne uden division, Second, First (60 deltagere)', () => {
    const g = world([[18, 11, 70], [20, 12, 70], [20, 13, 70], [54, 14, 70], [2, -2, 70]]);
    const e = cmFraCupEntrants(g, 70, 2001);
    expect(e.length).toBe(60);
    expect(e.slice(20, 22).every((c) => g.cmFinRaw![c][0] === -2)).toBe(true);
  });
  it('hjemmebanen: den lavere division hjemme mod First; Second/National mod en division med lavere +0x69', () => {
    const g = mk();
    g.cmCompRep = { 11: 100, 12: 80, 13: 60, 14: 40, 357: 10 } as never;
    const [f1, s1, n1, c1, x1, a1] = [1, 19, 39, 59, 64, 67];
    expect(cmFraCupHomeFirst(g, f1, s1)).toBe(true);     // First mod Second → 0
    expect(cmFraCupHomeFirst(g, f1, n1)).toBe(false);    // First mod National → b
    expect(cmFraCupHomeFirst(g, f1, x1)).toBe(false);    // b uden division → b
    expect(cmFraCupHomeFirst(g, s1, n1)).toBe(true);     // National's +0x69 er ikke < National's
    expect(cmFraCupHomeFirst(g, s1, c1)).toBe(false);    // CFA < National → b
    expect(cmFraCupHomeFirst(g, n1, c1)).toBe(true);     // CFA ikke < CFA
    expect(cmFraCupHomeFirst(g, n1, a1)).toBe(false);    // A Lower < CFA → b
    expect(cmFraCupHomeFirst(g, x1, f1)).toBe(true);     // a uden division → 0
    expect(cmFraCupHomeFirst(g, c1, a1)).toBe(true);     // a i CFA → 0
  });
});

describe('Svenska Cupen – collect_entrants 0x88da20, grupperne 0x88d5a0/0x88dda0 og hovedturneringen', () => {
  // division 108 (alle), svenske 97 til 214, First 39 til 244, Premier 38 kommer ikke med (listen er fuld)
  const g = world([[100, 108, 179], [130, 97, 179], [5, 97, 60], [40, 39, 179], [14, 38, 179]]);
  const div = (c: number) => g.cmFinRaw![c][0];
  it('244: 108, svenske 97 til 214, First til 244; 8 bidder 30/31 med 2/1 af de 12 sidste bagerst', () => {
    const e = cmSweCupEntrants(g, 179, msrand());
    expect(e.length).toBe(SWE_ENTRANTS);
    expect(new Set(e).size).toBe(SWE_ENTRANTS);
    expect(e.filter((c) => div(c) === 108).length).toBe(100);
    expect(e.filter((c) => div(c) === 97).length).toBe(114);
    expect(e.filter((c) => div(c) === 97).every((c) => g.clubs[c].nation === 179)).toBe(true);
    expect(e.filter((c) => div(c) === 39).length).toBe(30);
    expect(e.some((c) => div(c) === 38)).toBe(false);
    expect(CM_CUP_ENTRANTS.SWE).toBe(cmSweCupEntrants);
    // bidderne: 30, 31, 30, 31 … – de sidste 2/1 pladser er fra de 12 sidste (First, efter 0x4afb40)
    let p = 0;
    for (let k = 0; k < 8; k++) { const n = k % 2 ? 31 : 30, top = k % 2 ? 1 : 2; expect(e.slice(p + n - top, p + n).every((c) => div(c) === 39)).toBe(true); p += n; }
  });
  it('grupperne: pokalen selv 30 (28 + 2), stage 0..6 skiftevis 31 (30 + 1) og 30', () => {
    const G = cmSweGroups(cmSweCupEntrants(g, 179, msrand()));
    expect(G.map((x) => x.length)).toEqual([30, 31, 30, 31, 30, 31, 30, 31]);
    expect(G.map((_, s) => cmSweGroupKey(s))).toEqual(['SWE_G1', 'SWE_G0', 'SWE_G1', 'SWE_G0', 'SWE_G1', 'SWE_G0', 'SWE_G1', 'SWE_G0']);
    expect([1, 2].map((r) => cmCupRoundShape('SWE_G1', 2001, r))).toEqual([[28, 14, 28, 0], [16, 8, 2, 28]]);
    expect([1, 2].map((r) => cmCupRoundShape('SWE_G0', 2001, r))).toEqual([[30, 15, 30, 0], [16, 8, 1, 30]]);
    // 8 grupper × 8 = 64 i hovedturneringens første runde (Third Round, lodtrækning 30/8 → kamp 26/9)
    expect(cmCupRoundShape('SWE', 2001, 1)).toEqual([64, 32, 64, 0]);
    expect(cmCupDrawDate('SWE', 2001, 1)).toBe('2001-08-30'); // 0x521e60(29, 7, 0, 3) → torsdag 30/8
  });
});
