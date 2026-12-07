// Medieporten: historietype 0x34 (den positive historie 0x744240 efter en slutrundekamp) – udløseren i 0x6b6cc0 @0x6b7017–0x6b7160
// (~/cm0102-engine/notes/media-morale.md, "0x34"). Kun bag g.cmStories.
//
// 0x6b6cc0(fixture, match_summary) efter hver kamp (fra MATCH_DAY 0x6b5f00, efter turneringens vtbl[1] – Comp_Stats for kampen):
//   [esp+0x2c] = 0x76d940(fixture +0x14)  – de ni store slutrunder (VM 404, OL 405, EM 406, Copa 407, ACN 408, Asian Cup 399, Asian Games 398,
//                                            OFC 402, Confed 403)
//   [esp+0x18] = [[0xadadfc][fixture +0]] +8 – turneringens Comp_Stats; match_summary +0x4c = 0 (ikke en «hurtig» kamp)
//   [esp+0x12] = 0 én gang pr. kamp (begge sider). For hver side (hjemme først) og hver af de 20 poster (match_summary +0x190 + 0x625·side +
//   0x49·i; +0 staff-id ≠ −1, staff +0x61 ≠ 0, id < [0xae2364] – ikke genererede):
//     karakteren +0x35 ≥ 9 (byte, jb), egne mål ≥ modstanderens (side +0x11f mål + side +0x120 straffesparkskonkurrencens mål),
//     r = rand(5) + 2; r < Comp_Stats kat. 1 (kampe i turneringen, +0xc) – trækkes også efter dagens historie;
//     ingen historie endnu; snittet [0xb74350] +0x10/+0x18 (6,8 uden kampe);
//     a = Comp_Stats kat. 0x11 (0x4a33df: karaktersum +0x1a / kampe +0xc; 0 når kampe < ½·holdets kampe 0x4a2ec0(række, 1) eller 0 kampe);
//     q = rand(9); q·0,1 + snit + 0,5 < a → 0x744240(staff, klub (landsholdet), 0x34, fixture), [esp+0x12] = 1.
//   Bagefter skrives postens moral/omdømme i spillerposten (0x6b7165) – også for historiens spiller.
//
// Comp_Stats for slutrunderne (spillets ligaer har deres i cmAwards.ts; landsholdsturneringerne havde ingen): g.cmIntlCs pr. turnering og år.
// Side +0x120 = straffesparkskonkurrencens mål: kamprapporten 0x71c270 @0x71cb16 skriver " Pens <score1>-<score2>" (a1668c; " 35yd …" a166b0)
// fra +0x120/+0x745 (= +0x120 + 0x625). Taberen af en straffesparkskonkurrence har derfor færre (mål + straffe) og udløser ikke 0x34.
import type { GameState, MatchReport } from './types';

/** 0x76d940: de ni store slutrunder (som adapter.ts MAJOR_COMPS) */
export const FINALS_COMPS: ReadonlySet<number> = new Set([404, 405, 406, 407, 408, 399, 398, 402, 403]);

/** 0x34-nyhedens overskrift (0x744f80 med a2 = 0): 0x74a33f varianten % 8 = staff-id % 7 → a39a70 "Praise for …" (fælles for typerne),
 *  ellers 0x74a510 (variant · staff-id) % 17 > 6 → a397c0 "<X> lights up <turnering>", ellers a39774 "<X> stars in <turnering>" */
export const cmBdd34HeadKey = (v: number, s0: number): string => (v % 8 === s0 % 7 ? 'a39a70' : Math.imul(v, s0) % 0x11 > 6 ? 'a397c0' : 'a39774');
/** 0x33-nyhedens overskrift (0x744f80 med a2 = 0): varianten % 8 = staff-id % 7 → a39a70, ellers a39734 "<X> tipped to shine on world stage"
 *  (unicorn: 56 kald, tests/fixtures/cm-bdd33-744f80.json) */
export const cmBdd33HeadKey = (v: number, s0: number): string => (v % 8 === s0 % 7 ? 'a39a70' : 'a39734');
/** 0x2a/0x2b/0x2f/0x31-nyhedens overskrift (0x744f80 med a2 = 0, tabellen 0x74ae2c): varianten % 8 = staff-id % 7 → a39a70, ellers 0x2b a39708
 *  "<X> praised", 0x2f a39a3c "<X> attitude praised", 0x31 a399d0 "<X> world class talent", 0x2a (0x74a47f) efter (varianten + staff-id) % 3:
 *  0 a39864 "<X> shows promise", 1 a39894 "Talented <X> given boost", 2 a398cc "Youngster <X> praised"
 *  (unicorn: tests/fixtures/cm-bdd2f31-744f80.json, cm-bdd2a-744f80.json) */
export const cmBddTypeHeadKey = (t: number, v: number, s0: number): string =>
  (v % 8 === s0 % 7 ? 'a39a70' : t === 0x2f ? 'a39a3c' : t === 0x31 ? 'a399d0' : t === 0x2a ? ((v + s0) % 3 === 0 ? 'a39864' : (v + s0) % 3 === 1 ? 'a39894' : 'a398cc') : 'a39708');

/** slutrundernes navne i club_comp.dat (+4 langt, +0x38 kort – [0xae23d0] + 107·id på dagsbilledet k-2001-10-13) til 0x34-nyhedens tekst */
export const FINALS_NAMES: Readonly<Record<number, [string, string]>> = {
  396: ['European Championship Qualifying', "Euro Ch'ship Quals"], 398: ['Asian Games Football Tournament', 'Asian Games'], 399: ['Asian Cup', 'Asian Cup'],
  402: ['Oceania Nations Cup', 'OFC Nations Cup'], 403: ['Confederations Cup', 'Confederations Cup'], 404: ['FIFA World Cup', 'World Cup'],
  405: ['Olympic Games', 'Olympics'], 406: ['European Football Championship', 'European Championship'], 407: ['Copa America', 'Copa America'],
  408: ['African Cup of Nations', 'African Nations'],
};

/** Comp_Stats for én slutrunde: spillernes [kampe (+0xc), karaktersum (+0x1a)] og holdenes kampe (klubrækkens +4) */
export interface CmIntlCs { y: number; p: Record<number, [number, number]>; t: Record<number, number> }

/** én kamppost (match_summary +0x190 + 0x49·i) for udløseren */
export interface S34Line { id: number; rating: number; generated: boolean }
/** goals = side +0x11f + side +0x120 (mål + straffesparkskonkurrencens mål) */
export interface S34Side { lines: S34Line[]; goals: number }

/** 0x4a3250 kat. 1 og 0x11 (0x4a33df) for spilleren i turneringens Comp_Stats */
export function csApps(cs: CmIntlCs | undefined, id: number): number { return cs?.p[id]?.[0] ?? 0; }
export function csAvg(cs: CmIntlCs | undefined, id: number, team: number): number {
  const e = cs?.p[id];
  if (!e) return 0;
  const tg = cs!.t[team] ?? 0;
  if (!(tg * 0.5 <= e[0]) || e[0] === 0) return 0;     // 0x4a3475: test ah,0x41 → 0 (0x968970) når ½·holdets kampe > kampe; kampe = 0 → 0
  return e[1] / e[0];
}

/** 0x6b7017–0x6b7160 for begge sider: svar = [side, spiller-id] for historien (højst én pr. kamp) eller null. rand trækkes i originalens orden. */
export function story34Trigger(sides: [S34Side, S34Side], teams: [number, number], cs: CmIntlCs | undefined, avg: number, rand: (n: number) => number): [0 | 1, number] | null {
  let done: [0 | 1, number] | null = null;
  for (const s of [0, 1] as const) {
    const own = sides[s], opp = sides[1 - s];
    for (const l of own.lines) {
      if (l.generated) continue;                                    // 0x6b6dac: staff-id ≥ [0xae2364]
      const apps = csApps(cs, l.id);
      if ((l.rating & 0xff) < 9) continue;                          // 0x6b7054
      if (own.goals < opp.goals) continue;                          // 0x6b70a1
      const r = rand(5) + 2;                                        // 0x6b70a9
      if (!(r < apps)) continue;                                    // 0x6b70c5
      if (done) continue;                                           // 0x6b70d1
      const a = csAvg(cs, l.id, teams[s]);                          // 0x6b7113 (kat. 0x11)
      const q = rand(9);                                            // 0x6b711e
      if (q * 0.1 + avg + 0.5 < a) done = [s, l.id];                // 0x6b712a–0x6b7147
    }
  }
  return done;
}

/** turneringens vtbl[1] før 0x6b6cc0: Comp_Stats for kampen – spillerne med minutter (kampe +1, karakteren +0x35 til summen), holdene +1 */
export function csAddMatch(g: GameState, compId: number, teams: [number, number], rep: MatchReport, ratingOf: (r: number) => number): CmIntlCs {
  const y = +g.date.slice(0, 4), all = (g.cmIntlCs ??= {});
  let cs = all[compId];
  if (!cs || cs.y !== y) cs = all[compId] = { y, p: {}, t: {} };
  for (const t of teams) cs.t[t] = (cs.t[t] ?? 0) + 1;
  for (const l of rep.players) {
    if (l.minutes <= 0) continue;
    const e = (cs.p[l.id] ??= [0, 0]);
    e[0]++; e[1] += ratingOf(l.rating);
  }
  return cs;
}
