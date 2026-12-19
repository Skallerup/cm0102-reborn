// Originalens spillerdata, som computerens holdudtagelse (0x6e2f20, engine/grid/roleScore.ts) læser – holdt i vores spiltilstand og opdateret
// på de samme tidspunkter som i cm0102.exe 3.9.68 (afkodet 11/11-2026; noten ~/cm0102-engine/notes/cm-player-data.md):
//
//   PlayerStats ([0xb74350]):  0x7c0d70 efter hver kamp (kategori 1–6, 32-bytes poster), 0x7c2150/0x7c1e30 (snittene), formens nibbles
//                              +0x24..+0x26 og spillets karaktersnit +0x10/+0x18; 0x7c5fe0 arkiverer/nulstiller posterne ved klubskifte og
//                              ved sæsonslut (0x7c1350 pr. land).
//   Kontrakten (0x4cf5f0):     0x4ca6d0 efter hver kamp: +0x3d (spilletid), +0x3e/+0x3f (kampe i træk uden/med tilfredsstillende spilletid),
//                              +0x44 (tilfredshed: ±3 ved sejr/nederlag, 0x4cb0a0/0x4cb250); +0x3d sat af status ved ny kontrakt (0x4cf720).
//   Spilstarten (sub_535a80):  manglende omdømme (0 eller over 200) udfyldes (0x536321–0x536783) og ganges med 50 (0x536e8e).
//
// Kun den originale database i ægte tilstand (cmActive) – den moderne database og zonemotoren røres ikke. Originalens tilfældige tal i
// disse opdateringer (rand(30) to gange, rand(21 − Ambition) og spilstartens udfyldning) trækkes af en egen deterministisk talrække
// (hash af spillets frø, spilleren og datoen), så spillets rng er uændret.

import { DAY_AT, dayBeat, drain, inScope, type DayGen } from './dayProgress';
import type { Fixture, GameState, MatchReport, Player, Staff } from './types';
import { ATTRS } from './attributes';
import { ageOn, ageCm } from './dates';
import { rand90cfc0 } from './rng';
import { addNews, gs, hasGame, setSquadPlace } from './state';
import { asOwner } from './humans';
import { origLogic } from './rules';
import { contractLanguageNibble, languageDay, languageFluency } from './cmLanguage';
import { x72 } from './engine/grid/gameTable';
import { humanClub0 } from './cmHoliday';
import { linkedClub } from './cmBTeam';
import { intlHooks } from './hooks';

/** "2001-verdenen": kun den originale database i ægte tilstand (som cmDatabase i newgame.ts – ikke importeret: cirkulær import) */
export function cmActive(g: GameState): boolean {
  if (!cmLogic(g)) return false;
  return (g.dbYear ?? g.seasonHistory?.[0]?.season ?? g.season) < 2020;
}
/** originalens LOGIK (docs/MODERN_PARITY.md): en database i CM 01/02-format i ægte tilstand uanset år – også 2026/27-opdateringen (ejerens
 *  beslutning 17/11). Udvidet tilstand beholder CM Reborns regler. 2001-specifikke tal, regler og kalender hører under cmActive. For den originale
 *  database er cmLogic = cmActive. */
export function cmLogic(g: GameState): boolean {
  return g.dbKind === 'cm0102' && origLogic(g);
}
/** (MODERN_PARITY §0 A) originalens landshold (cmIntl.ts og international.ts' ægte gren): 2001-verdenen, eller en CM-database i ægte tilstand fra
 *  et spil, der er startet med dem (g.cmIntl – newgame.ts) */
export const cmIntlOn = (g: GameState): boolean => (cmActive(g) || (cmLogic(g) && g.cmIntl === 1)) && !g.draft;
/** (MODERN_PARITY 5+6) originalens kondition/skader (injury.cpp), udvikling 0x5ce2d0 og træning TRAINING_MANAGER: 2001-verdenen, eller en CM-database
 *  i ægte tilstand fra et spil, der er startet med modulerne (Injury::Injury ved spilstarten sætter g.cmFitStart – cmFitnessGame.ts). Ældre
 *  2026/27-spil uden spilstartens poster beholder spillets egen model. For den originale database = cmActive. */
export function cmBodyOn(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && g.cmFitStart !== undefined);
}

/** (MODERN_PARITY §0 C+D+E) originalens kampregler og taktikkens forvalg (udskiftningerne, kampkonstanterne, formationernes preset-instruktioner ved
 *  overtagelse og formationsskift): 2001-verdenen, eller en CM-database i ægte tilstand fra et spil startet med dem (g.cmMatch – newgame.ts) */
export function cmMatchOn(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && g.cmMatch === 1);
}

/** (MODERN_PARITY 3) computerens marked – trupplanen 0x83cb40, ønskelisterne 0x83b6e0/0x84a020, buddene 0x8e5d60 og svarene 0x8c8090/0x8c63a0:
 *  2001-verdenen, eller en CM-database i ægte tilstand fra et spil, hvis spilstart kørte trupplanen 0x83a1b0 (g.cmPlan – cmSquadPlanGame.ts).
 *  Ældre 2026/27-spil uden trupplanen beholder spillets eget marked. For den originale database = cmActive. */
export function cmMarketOn(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && g.cmPlan !== undefined);
}

/** originalens trøjenumre: spilstarten uddeler ingen (databasens byte, også 0 og dubletter), og byten ændres ikke ved klubskifte, leje,
 *  B-holdsflytning eller indtag – kun menneskets Squad Numbers sætter den. Spil startet med modulet (g.cmNum – newgame.ts), alle CM-databaser. */
export function cmNumbersOn(g: GameState): boolean {
  return !g.draft && g.cmNum === 1;
}

/** (MODERN_PARITY 7) originalens bestyrelse og managerjob – MANAGER_MANAGER (cmBoard.ts/cmBoardGame.ts), viljen 0x844780 og bestyrelsens loft
 *  0x598800 på budskærmen: 2001-verdenen, eller en CM-database i ægte tilstand fra et spil, hvis spilstart kørte 0x68f130 (g.cmBoard – cmBoardInit).
 *  Ældre 2026/27-spil uden bestyrelsens poster beholder board.ts' regler. For den originale database = cmActive && g.cmBoard. */
export function cmBoardLogic(g: GameState): boolean {
  return cmLogic(g) && !g.draft && !!g.cmBoard;
}

/** (MODERN_PARITY 8) originalens forhold (0x5d6d10, relationsflagene), medier (Staff_Records, sign_contract 0x4cf720), rygter 0x754a30, moral
 *  (0x5ce2d0/0x5ce0b0, spilstartens +0x45 = 10) og nyhedsomfang (cmNewsScope.ts, nyhedsfilteret): 2001-verdenen, eller en CM-database i ægte
 *  tilstand fra et spil, der er startet med dem (g.cmMedia – newgame.ts). Ældre 2026/27-spil og udvidet tilstand beholder spillets egne. */
export function cmMediaOn(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && g.cmMedia === 1);
}

/** (MODERN_PARITY 9) originalens kendskab (fog_of_war.cpp, cmKnow.ts) og spejdere (SCOUT_MANAGER/PLAYER_SEARCH, cmScout.ts/cmScoutAsg.ts):
 *  2001-verdenen, eller en CM-database i ægte tilstand fra et spil, der er startet med modulerne (g.cmScoutStart – newgame.ts). Ældre 2026/27-spil
 *  beholder scouting.ts' eget kendskab og spejdere. For den originale database = cmActive. */
export function cmScoutLogic(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && g.cmScoutStart !== undefined);
}
/** (MODERN_PARITY 10) originalens karantæner/appel (discipline.cpp + RulingBody, cmDiscipline.ts) og Discipline Player (Fine.cpp, cmFine.ts):
 *  2001-verdenen, eller en CM-database i ægte tilstand fra et spil, der er startet med modulerne (g.cmDiscStart – newgame.ts). Ældre 2026/27-spil
 *  beholder sim.ts' karantæner og personality.ts' bøder. For den originale database = cmActive. */
export function cmDiscLogic(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && g.cmDiscStart !== undefined);
}
/** (MODERN_PARITY 13) originalens stab – Staff Search 0x7afa70 (hukommelsen 0x524d70), stabsprofilen, menneskets kontrakttilbud 0x4e06e0,
 *  startkontrakterne 0x4c7560/0x83a1b0 og computerens stabsskifter (trupplanens hale 0x83ebfb, målet 0x83f3a0, buddet 0x84a020): 2001-verdenen,
 *  eller en CM-database i ægte tilstand fra et spil, hvis spilstart byggede stabens hukommelse (g.cmStaffMem – newgame.ts). Ældre 2026/27-spil
 *  beholder spillets egen stab (staff.ts). For den originale database = cmActive. */
export function cmStaffOn(g: GameState): boolean {
  return cmActive(g) || (cmLogic(g) && !g.draft && !!g.cmStaffMem);
}

// ---------------------------------------------------------------- en egen talrække (0x90cfc0's rolle)

function mix(...xs: number[]): number {
  let h = 0x811c9dc5 | 0;
  for (const x of xs) { h = Math.imul(h ^ (x | 0), 0x01000193); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; }
  return h >>> 0;
}
/** rand(n) som 0x90cfc0 af en deterministisk talrække: 0..n−1, n = 0 → 0, negativt n → −(0..|n|−1) (idiv med negativ divisor og `neg edx`,
 *  0x90d020–0x90d026 – udviklingen 0x5d38f9 trækker rand(T) og rand(L) med negative grænser) */
export function cmRand(...seed: number[]): (n: number) => number {
  let s = mix(...seed) || 1;
  // 0x90cfc0's regning (forskydning + puljeord, idiv n – rng.ts rand90cfc0) af ét xorshift-træk pr. kald; før s % k (ligefordelt)
  return rand90cfc0(() => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>>= 0); });
}
const dayNum = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);

// ---------------------------------------------------------------- PlayerStats

/** Postens felter (32 bytes): +0 kampe, +1 indskiftet, +2..+6 (+2 mål), +7 holdets mål, +8 modstanderens, +9 sejre, +0xa nederlag, +0xb/+0xc,
 *  +0xd kampens spiller, +0xe karaktersum, +0x10..+0x1a (words), +0x1c minutter (dword) */
export const ST = { apps: 0, subApps: 1, goals: 2, b3: 3, b4: 4, b5: 5, b6: 6, gf: 7, ga: 8, won: 9, lost: 10, b11: 11, b12: 12, mom: 13,
  rating: 14, w10: 15, w12: 16, w14: 17, w16: 18, w18: 19, w1a: 20, minutes: 21 } as const;
const NFIELD = 22;
const u8 = (v: number) => v & 0xff;
const s16 = (v: number) => (v << 16) >> 16;
const u16 = (v: number) => v & 0xffff;

/** 0x7c0d70: kategorien for et holds kamp – 1 venskabskamp (og kampe uden statistik), 2 liga (0x4b0700), 3 pokal, 4 Europa (+0x42 = 2),
 *  5 landskamp (+0x42 = 4 / 0x5c6710); 6 = summen af 2, 3 og 4. Vores turneringstyper: league/playoff → 2, cup → 3, continental → 4. */
export function statCategory(g: GameState, f: Fixture): number {
  const c = g.comps[f.comp];
  if (!c) return 1;
  return c.type === 'league' || c.type === 'playoff' ? 2 : c.type === 'cup' ? 3 : c.type === 'continental' ? 4 : 1;
}

/** originalens kampkarakter (resultatposten +0x35, 0x6ce4f7): trunc((karakter·1000 + 500)/1000) mellem 1 og 10 */
export const ratingByte = (r: number) => Math.max(1, Math.min(10, Math.trunc((Math.round(r * 1000) + 500) / 1000)));

/** kampens linje → resultatpostens felter (0x729ff0 kopierer MATCH_PLAYER ind i resultatet, 0x7c0d70 lægger dem i posten):
 *  +0x22 mål imod (MP +0xf, keeperen), +0x23 straffespark taget (+0xd), +0x24 straffemål (+0xe), +0x25 skud (+0xa), +0x26 på mål (+0xb),
 *  +0x27 assists (+0x10), +0x28 driblinger forbi en modstander (+0x11), +0x2c gule (+0x24), +0x2d røde (+0x23), +0x3e afleveringer (+1),
 *  +0x3f afleveringer der nåede en medspiller (+2), +0x42 vundne tacklinger (+5). Gittermotoren giver dem som `cmr` (adapter.ts); andre
 *  kampe (zonemotoren har ikke tællerne) bruger linjens egne tal: mål imod = holdets for en keeper i startopstillingen, ingen driblinger, ingen straffe. */
export interface StatLine {
  rating: number; goals: number; minutes: number; sub: boolean; cmMin?: number;
  assists?: number; shots?: number; on?: number; passes?: number; passesOk?: number; tackles?: number; yellow?: number; red?: boolean; cmr?: number[];
}
function lineFields(line: StatLine, ga: number, keeper: boolean): number[] {
  if (line.cmr) return line.cmr;
  // [mål imod, straffe taget, straffemål, assists, skud, på mål, driblinger, gule, røde]
  return [keeper && !line.sub ? ga : 0, 0, 0, line.assists ?? 0, line.shots ?? 0, line.on ?? 0, 0, line.yellow ?? 0, line.red ? 1 : 0];
}

/** 0x7c0d70 for én spiller i én kamp (kaldt for begge hold, alle 20 i kamptruppen der spillede). `res` = holdets mål / modstanderens. */
export function recordPlayerMatch(g: GameState, p: Player, cat: number, line: StatLine, gf: number, ga: number, mom: boolean, avgOk = true, quick = false): void {
  // 0x7c1032: genererede spillere (staff-id ≥ [0xae2364]) får ingen statistik og tæller ikke i karaktersnittet – fyldspillerne (0x90d2f0,
  // cmVirtual.ts), der ligger i staffposter efter de rigtige (cmGenerated: ikke regens med PLAYER_REGEN)
  if (cmGenerated(g, p)) return;
  const r = ratingByte(line.rating);
  // spillets karaktersnit (double, 680/100 ved spilstart 0x7c0073): resultatposten +0x4c = engine+0 (0x729ff0) = 0 → +0x10/+0x18 (cmRatingAvg –
  // 0x6e2f20 læser det for spillere over 33, 0x6e41a8), ellers +0x20/+0x28 (cmRatingAvgQ) – de «hurtige» kampe (cmQuickMatch.ts 0x6b66a0:
  // reservekampene, de fleste venskabskampe og Intertoto-kampe uden menneske) og baggrundskampene (−2, 0x84be20: init_match(…, 1, …) 0x84c3e8).
  if (avgOk) { const avg = quick ? (g.cmRatingAvgQ ??= [680, 100]) : (g.cmRatingAvg ??= [680, 100]); avg[0] += r; avg[1] += 1; }
  const [con, pens, penGoals, asts, shots, on, drb, yel, red] = lineFields(line, ga, (p.pos?.[0] ?? 0) >= 20);
  const stats = (p.cmStats ??= {});
  for (const k of [1, 2]) {                                                  // 0x7c10b4: kategorien, derefter 6 (ikke for 1 og 5)
    const c = k === 1 ? cat : 6;
    if (k === 2 && (cat === 5 || cat === 1)) continue;
    const e = (stats[c] ??= new Array(NFIELD).fill(0));                     // 0x7c5d80: posten oprettes
    while (e.length < NFIELD) e.push(0);
    e[ST.apps] = u8(e[ST.apps] + 1);
    if (line.sub) e[ST.subApps] = u8(e[ST.subApps] + 1);
    e[ST.goals] = u8(e[ST.goals] + line.goals);
    e[ST.b3] = u8(e[ST.b3] + con);                                           // 0x7c111e–0x7c1147: +3..+6 (mål imod, straffe, straffemål, assists)
    e[ST.b4] = u8(e[ST.b4] + pens);
    e[ST.b5] = u8(e[ST.b5] + penGoals);
    e[ST.b6] = u8(e[ST.b6] + asts);
    e[ST.gf] = u8(e[ST.gf] + gf);
    e[ST.ga] = u8(e[ST.ga] + ga);
    if (gf > ga) e[ST.won] = u8(e[ST.won] + 1);
    if (gf < ga) e[ST.lost] = u8(e[ST.lost] + 1);
    e[ST.b11] = u8(e[ST.b11] + yel);                                         // 0x7c118a: +0xb gule, +0xc røde
    e[ST.b12] = u8(e[ST.b12] + red);
    if (mom) e[ST.mom] = u8(e[ST.mom] + 1);
    e[ST.rating] = u16(e[ST.rating] + r);
    e[ST.w10] = u16(e[ST.w10] + ((line.passes ?? 0) & 0xff));              // 0x7c11b4–0x7c11ea: words +0x10..+0x1a
    e[ST.w12] = u16(e[ST.w12] + ((line.passesOk ?? 0) & 0xff));
    e[ST.w14] = u16(e[ST.w14] + ((line.tackles ?? 0) & 0xff));
    e[ST.w16] = u16(e[ST.w16] + (drb & 0xff));
    e[ST.w18] = u16(e[ST.w18] + (shots & 0xff));
    e[ST.w1a] = u16(e[ST.w1a] + (on & 0xff));
    e[ST.minutes] = (e[ST.minutes] + (line.cmMin ?? line.minutes)) | 0;          // 0x7c11ee: hurtigkampen trunc(minut/11) (MatchLine.cmMin)
  }
  // 0x7c12e1: formen – fem nibbles (+0x24..+0x26, nyeste i bit 16..19), skubbes for hver kamp i alle kategorier
  const v = p.cmForm ?? 0;
  p.cmForm = (((v >>> 4) & 0xffff) | (v & 0xf00000) | ((r & 0xf) << 16)) >>> 0;
}

/** 0x7c2150(post, art, standard): snittet af en post (artene 0x12 karakter og 0x14 point pr. kamp porteret; de andre er tællerne) */
export function statValue(e: readonly number[] | undefined, kind: number, def: number): number {
  const f32 = Math.fround;
  if (!e) return kind === 0x12 || kind === 0x14 ? def : 0;                   // 0x7c1f23: ingen post
  const n = e[ST.apps];
  switch (kind) {
    case 0x12:                                                               // 0x7c23b2: karakteren, trukket mod standarden under 20 kampe
      return n < 20 ? f32(((20 - n) * f32(def) + s16(e[ST.rating])) * f32(0.05)) : f32(s16(e[ST.rating]) / n);
    case 0x14: {                                                             // 0x7c2415: point pr. kamp (2·sejre − nederlag + kampe)/kampe
      if (n === 0) return 1.5;
      const pts = 2 * e[ST.won] - e[ST.lost] + n;
      return n < 20 ? f32((pts + (20 - n) * 1.5) * f32(0.05)) : f32(pts / n);
    }
    case 0x11: return n ? f32(s16(e[ST.rating]) / n) : 0;
    case 13: return s16(e[ST.w10]) > 0 ? f32(f32(s16(e[ST.w12]) / s16(e[ST.w10])) * 100) : 0;   // 0x7c22ee: afleveringer i %
    case 14: return n ? f32(s16(e[ST.w14]) / n) : 0;                         // 0x7c2322: tacklinger pr. kamp
    case 15: return n ? f32(s16(e[ST.w16]) / n) : 0;                         // 0x7c2350: driblinger pr. kamp
    case 16: return s16(e[ST.w18]) > 0 ? f32(f32(s16(e[ST.w1a]) / s16(e[ST.w18])) * 100) : 0;   // 0x7c237e: skud på mål i %
    case 0x15: return n ? f32(s16(e[ST.w18]) / n) : 0;                       // 0x7c24a5: skud pr. kamp
    case 0x16: return e[ST.minutes];
    default: return kind >= 1 && kind <= 12 ? e[COUNT_FIELD[kind]] : 0;      // 0x7c21ad–0x7c22a9: tællerne
  }
}

/** 0x7c2150's tællere: art → postens byte (1 kampe, 2 mål, 3 mål imod, 4 straffe, 5 assists (+6), 6/7 holdets mål for/imod, 8 sejre,
 *  9 nederlag, 10 gule, 11 røde, 12 kampens spiller) */
const COUNT_FIELD = [0, ST.apps, ST.goals, ST.b3, ST.b4, ST.b6, ST.gf, ST.ga, ST.won, ST.lost, ST.b11, ST.b12, ST.mom];

/** Spillerprofilens kolonner (0x870650 → lister 0xa84a78/0xa84a84/0xa84a90/0xa84a9c, valgt af de blå pile og om spilleren er keeper –
 *  spillerposten +0xf (Goalkeeper) = 20): side 1 Apps/Gls (Con)/Asts/MoM/Pass/Tck/Drb/Sh Tar/Av R, side 2 Con (Gls)/Pens/Yel/Red/Won/Lost/
 *  Tgls/Tcon/Av R. Arterne er 0x7c1b20's: 1 Apps … 17 Av R. */
export function statColumns(page: number, keeper: boolean): number[] {
  if (page === 0) return keeper ? [1, 3, 5, 12, 13, 14, 15, 16, 17] : [1, 2, 5, 12, 13, 14, 15, 16, 17];
  return keeper ? [2, 4, 10, 11, 8, 9, 6, 7, 17] : [3, 4, 10, 11, 8, 9, 6, 7, 17];
}

/** 0x7c25b0 → 0x7c2750(post, art, buf, 0x7d0, 1, 0, 1) – tallet i profilens celle: uden post "-" (Av R "----"); kampe "%d (%d)" (start, indskiftet)
 *  når han er skiftet ind, ellers "%d"; straffe "%d (%d)" (taget, scoret); tællerne "%d" (også 0); Av R "%4.2f" (0 kampe "----"); Pass og
 *  Sh Tar "%d%%" af ftol(100·a/b) (ingen forsøg "-"); Tck og Drb "%3.1f" pr. kamp (0 kampe "-"). */
export function statCell(e: readonly number[] | undefined, kind: number): string {
  if (!e) return kind === 17 ? '----' : '-';
  const n = e[ST.apps] & 0xff;
  const fmt1 = (v: number) => v.toFixed(1);
  switch (kind) {
    case 1: return e[ST.subApps] ? `${n - e[ST.subApps]} (${e[ST.subApps]})` : String(n);
    case 4: return e[ST.b4] ? `${e[ST.b4]} (${e[ST.b5]})` : String(e[ST.b4]);
    case 17: return n ? (s16(e[ST.rating]) / n).toFixed(2) : '----';
    case 13: { const a = s16(e[ST.w10] ?? 0); return a > 0 ? `${Math.trunc((s16(e[ST.w12]) * 100) / a)}%` : '-'; }
    case 16: { const a = s16(e[ST.w18] ?? 0); return a > 0 ? `${Math.trunc((s16(e[ST.w1a]) * 100) / a)}%` : '-'; }
    case 14: return n ? fmt1(s16(e[ST.w14] ?? 0) / n) : '-';
    case 15: return n ? fmt1(s16(e[ST.w16] ?? 0) / n) : '-';
    default: return kind >= 1 && kind <= 12 ? String(e[COUNT_FIELD[kind]] ?? 0) : '-';
  }
}

/** 0x7c1e30(spillerpost, kategori, art, standard) – kategori 1..6 (100–102 = sammenvejninger af 2–5, ikke brugt af udvælgelsen) */
/** genererede personer (staff-id ≥ [0xae2364], spillerpost ≥ [0xae236c] – 0x7c1032/0x7c1ec7): fyldspillerne (cmVirtual.ts). En regen er det
 *  ikke, når spillet kører PLAYER_REGEN (cmRetire.ts cmRetireOn): 0x7abac0 genføder den pensioneredes staffpost (esi, +0x39 = 0) og lægger
 *  regen-køens spillerpost i +0x61 – begge under tællerne, så regens får statistik og karakterer som alle andre (udviklingen 0x5d3eba).
 *  Uden modulet (udvidet spil, ældre spil): vores regens som hidtil (ingen statistik). */
export function cmGenerated(g: GameState, p: Player): boolean {
  if (p.virtual) return true;
  if (!p.regen) return false;
  // kun 0x7abac0's regens (den pensioneredes post: regenOf, cmRetire.ts RegenSeed.fromId) – spillets egne opdigtede spillere med regen-flaget
  // (fillSquad's trupfyld ved spilstarten, ungdomsårgange, nødmålmænd) findes ikke i originalens staff-tabel og forbliver genererede
  if (p.regenOf === undefined) return true;
  return !(!g.draft && (cmActive(g) || (cmLogic(g) && g.cmRet !== undefined)));
}
/** cmGenerated i det aktive spil (uden spil: regens som genererede) */
export const cmGeneratedNow = (p: Player): boolean => !!p.virtual || (!!p.regen && (p.regenOf === undefined || !hasGame() || cmGenerated(gs(), p)));
export function statAvg(p: Player, cat: number, kind: number, def: number): number {
  if (cmGeneratedNow(p)) return 0;   // 0x7c1ec7: genererede spillere → 0
  return statValue(p.cmStats?.[cat], kind, def);
}

/** 0x7c1950's nibbles (de fem seneste karakterer, ældste først; 0 = ingen kamp) */
export function cmFormRatings(p: Player): number[] {
  const v = p.cmForm ?? 0;
  return [0, 4, 8, 12, 16].map((b) => (v >>> b) & 0xf);
}

/** [0xb74350]+0x10/+0x18: spillets karaktersnit (begge 0 → 6,8) */
export function leagueAverage(g: GameState): number {
  const a = g.cmRatingAvg ?? [680, 100];
  return a[1] ? a[0] / a[1] : 6.8;
}

/** 0x7c5fe0: posterne arkiveres og nulstilles (klubskifte, leje, fritstilling; sæsonslut 0x7c1350). Formen (+0x24..+0x26) bliver.
 *  Kun de 32 bytes nulstilles (0x7c6159 rep stosd) – indekset pr. kategori (+0x30-tabellen) bliver stående, så spilleren har stadig sin post
 *  (oraklet 1/8-02: kontraktspillere 18–19 år med poster 552/768). Før slettede vi posterne, og 0x7c1e30 så «ingen post». */
export function archiveCmStats(p: Player): void {
  const s = p.cmStats;
  if (!s) return;
  for (const k in s) if (s[k]) s[k] = new Array(NFIELD).fill(0);
}

// ---------------------------------------------------------------- kontrakten +0x3d/+0x3e/+0x3f/+0x44/+0x45

export interface CmContract { b3d: number; b3e: number; b3f: number; b44: number; b45: number; b4e?: number; b4f?: number;
  /** +0x40 begivenhederne (0x8676f0; 0x867560 sætter, 0x8676d0 rydder – efterkampsfunktionen 0x6b74a0, cmMatchStoriesGame.ts) */ b40?: number }
const s8 = (v: number) => (v << 24) >> 24;
const clamp100 = (v: number) => (v > 100 ? 100 : v < -100 ? -100 : v);

/** 0x4cf720: +0x3d ved en ny kontrakt efter trupstatus (1 → 75, 2 → 50, 3 → 40, ellers 0); tællerne og +0x44/+0x45 fra 0 (*estimeret*: originalen
 *  kopierer dem fra en skabelon/den forrige kontrakt; startværdien af +0x44 i databasens kontrakter er ikke afkodet) */
export function newCmContract(status: number): CmContract {
  return { b3d: status === 1 ? 75 : status === 2 ? 50 : status === 3 ? 40 : 0, b3e: 0, b3f: 0, b44: 0, b45: 0 };
}

const STATUS_CODE: Record<string, number> = { key: 1, first: 2, rotation: 3, backup: 4, prospect: 5, young: 6, surplus: 7 };
/** trupstatus (kontrakt +0x4f >> 4): computerens trupplan 0x83cb40 skriver den i kontrakten (cmSquadPlan.ts); ellers vores Player.squadStatus (0 uden) */
export const statusCode = (p: Player) => (p.cmContract?.b4f !== undefined ? (p.cmContract.b4f >> 4) & 0xf : STATUS_CODE[p.squadStatus ?? ''] ?? 0);
/** manageren sætter trupstatus (menneskets klub): kontraktens +0x4f følger med */
export function setStatusCode(p: Player): void {
  if (p.cmContract?.b4f !== undefined) p.cmContract.b4f = (p.cmContract.b4f & 0xf) | ((STATUS_CODE[p.squadStatus ?? ''] ?? 0) << 4);
}

export function cmContractOf(p: Player): CmContract {
  if (p.cmContract) return p.cmContract;
  const c = newCmContract(statusCode(p));
  // 0x85e960/0x866ee0: +0x4f's lave nibble = hvor flydende spilleren er i klubbens sprog (cmLanguage.ts) – kun med sprogdata (den originale
  // database); høj nibble = trupstatus som statusCode
  if (hasGame() && p.club) { const g = gs(); if (g.nations[p.nation]?.lang) c.b4f = ((statusCode(p) & 0xf) << 4) | contractLanguageNibble(g, p, p.club); }
  return (p.cmContract = c);
}

/** lejekontrakten (rækken +4) for en udlejet: 0x8c0f40 → 0x85e590 laver den med +0x3d/+0x3e/+0x3f/+0x44/+0x45 = 0, +0x4e = 4 og +0x4f's lave
 *  nibble = sproget i lejeklubben (cmWageGame.ts writeLoanContract). Lejeklubbens trupplan 0x83cb40 læser og skriver DENNE (0x4cf5f0(staff, klub)
 *  @0x83d249) – før delte de to klubbers planer hovedkontrakten, så lejeklubbens +0x3d > 0 havnede i hovedkontrakten og hævede værdien 0x4d0c60
 *  (oraklet 28/1-02: hovedkontrakt −100 hos 72 af 114 udlejede, lejekontrakt > 0 hos ~107; os −100 hos 13–19, > 0 hos 58–60, lejekontrakt 0) */
export function cmLoanContractOf(p: Player): CmContract & { b4e: number; b4f: number } {
  const l = p.loan!;
  if (l.cmK) return l.cmK;
  const lang = hasGame() && gs().nations[p.nation]?.lang ? contractLanguageNibble(gs(), p, p.club) & 0xf : 0;
  return (l.cmK = { b3d: 0, b3e: 0, b3f: 0, b44: 0, b45: 0, b4e: 4, b4f: lang });
}

/** 0x4cf5f0(staff, klub) med spillets kontrakter: i lejeklubben lejekontrakten, ellers hovedkontrakten */
export function cmContractFor(p: Player, club: number | undefined): CmContract {
  return p.loan && club !== undefined && club !== p.loan.from ? cmLoanContractOf(p) : cmContractOf(p);
}

const sh = (p: Player, k: string) => p.attrs[ATTRS.indexOf(k as never)] || 10;
/** staffpostens skjulte egenskab (+0x56..+0x5d) som 0x5ce2d0 læser den (cmContractManager.ts' forlængelsesgren 0x5d188f) */
export const cmHid = sh;
/** 0x4cb2b0–0x4cb30f: dagene som originalens datoforskel – 365·(årNu − år) + dagNu − dag (dag i året fra datopostens word, skudår tæller ikke
 *  med), klemt 0..400. Før: ægte dage (dayNum), så en spiller, der kom før et skuddag, fik én dag for meget – exact-phase 0x6b4360 happyShadow
 *  (statsAdapters.ts): staff 7504 på 236-2001 (kom 24/7-00, 397 mod originalens 396 → +0x44 −8 i stedet for −7) */
const yd = (iso: string) => { const y = +iso.slice(0, 4); return [y, dayNum(iso) - dayNum(`${iso.slice(0, 4)}-01-01`)]; };
const daysClamp = (from: string | undefined, today: string) => {
  const d = from ? ((a, b) => 365 * (a[0] - b[0]) + a[1] - b[1])(yd(today), yd(from)) : 400;
  return d < 0 ? 0 : d > 400 ? 400 : d;
};

/** 0x4cb0a0 (tilfreds med spilletiden): +0x44 += min(10, trunc((+0x3f + 5)/clamp(1 + F·k, 0,01, 2))) og loftet efter flagene */
function happyStep(p: Player, c: CmContract, clubRep: number, age: number): void {
  const F = s16(curRep(p)) - s16(clubRep) + s8(age) * 417 - 11680;
  let x = 1 + (F < 0 ? F * 6.6e-5 : F * 6.666666666666667e-5);
  if (x < 0.01) x = 0.01; else if (x > 2) x = 2;
  // 0x4cb15b: fild (+0x3f + 5); fxch; fdivp st(1) → (+0x3f + 5)/x (ikke x/(…) – rettet 12/11 mod sporet)
  let y = s8(Math.trunc((s8(c.b3f) + 5) / x));
  if (y > 10) y = 10;
  const fl = c.b45;
  let cap = fl & 2 ? 50 : 100;
  for (const bit of [1, 8, 0x20, 0x40, 0x80, 0x100]) { if (cap < -50) break; if (fl & bit) cap = s8(cap - 50); }
  c.b44 = clamp100(s8(c.b44) + y);
  if (c.b44 > cap) c.b44 = cap;
  // 0x4cb1f7–0x4cb238: flag 4/0x10 ryddes (0x8674e0) – ikke når kontraktens +0x49 er sat (0x4cb1fc, dq-08)
  // (0x8674e0 kalder 0x867240 efter hver rydning), og til sidst 0x4cb23c: 0x867240(kontrakten, 0) – transferønsket trækkes tilbage
  if (!(c === p.cmContract && p.contract?.cmB49) && !((y <= 5 || s8(c.b44) + y <= 0) && s8(c.b3d) < 75 - y)) {
    if (fl & 4) { const old = c.b45; c.b45 &= ~4; cmWithdrawRequest(p, c, old); }
    if (c.b45 & 0x10) { const old = c.b45; c.b45 &= ~0x10; cmWithdrawRequest(p, c, old); }
  }
  cmWithdrawRequest(p, c);
}

/** 0x867240 STAFF_CONTRACT (trækker transferønsket tilbage): spillerens hovedkontrakt (0x4cf5a0, ikke prøvekontrakt +0x35 = 5) med +0x4e bit 8,
 *  +0x49 = 0, vil ikke længere væk (0x866f60 = 0), trupstatus ≠ 7 (+0x4f høj nibble) og intet aftalt skifte (0x8c5450 = 0x4cca30's kommende
 *  kontrakt) → nyheden 0xbc0 (0x4d9460 – cmStayNews i cmTransferList.ts, kun menneskets klub), bit 8 ryddes, +0x44 = Professionalism + Loyalty + 5, +0x3e = 0, +0x3d mindst 15, og
 *  klagerne 0x10/1/4/8/0x100/0x80/0x10000 ryddes (hver med 0x549d60 – forholdets grund-felter staff-rel +0x37/+0x4b findes ikke hos os;
 *  de rekursive 0x867240-kald er tomme, da bit 8 nu er væk). Kaldes fra 0x8674e0 (cmFlagClear) og 0x4cb0a0 (happyStep). */
export function cmWithdrawRequest(p: Player, c: CmContract, oldFlags = 0): void {
  if (c !== p.cmContract || !p.club || (p.contract?.cmType ?? 2) === 5) return;
  if (!((c.b4e ?? 0) & 8) || p.contract?.cmB49) return;
  if (wantsToLeave({ id: p.id, loy: sh(p, 'loyalty'), pres: sh(p, 'pressure'), prof: sh(p, 'professionalism'), temp: sh(p, 'temperament'),
    amb: sh(p, 'ambition'), repCur: curRep(p), b40: c.b40 ?? 0 }, c)) return;
  if (statusCode(p) === 7 || p.contract?.futureClub) return;
  // 0x867319: nyheden 0xbc0 (0x4d9460) til klubbens menneskelige manager – argumentet er klagerne før rydningen (0x8674e0: +0x45 før &= ~flag; 0x4cb23c: 0)
  reqHooks?.stay?.(p, c, oldFlags);
  c.b4e = (c.b4e! & ~8) & 0xff;
  c.b44 = s8(sh(p, 'professionalism') + sh(p, 'loyalty') + 5);
  if (c.b3e) c.b3e = 0;
  if (s8(c.b3d) < 15) c.b3d = 15;
  c.b45 = (c.b45 & ~(0x10 | 1 | 4 | 8 | 0x100 | 0x80 | 0x10000)) >>> 0;
}

/** 0x867700 (STAFF_CONTRACT::apply_event_flags): +0x45 |= flag for en spiller (job 11/13/15 – alle vores), derefter transferønsket (0x8677a0–
 *  0x86781b: ikke klubbens manager/assistent, +0x44 ≥ 0, +0x49 = 0, 0x866f60, ingen aftalt skifte, ikke listet/ønsket (+0x4e & 9), ikke på vej
 *  til fritstilling, over 20 år eller nuværende omdømme over 4250 → 0x4d8610). I spillet kun med en spiller i sammenhængen (flagCtx – de rene
 *  kontrolfunktioner som unhappyCore kører uden). Managerens forhold (+0x59, 0x547af0 "disliked staff", 0x549cf0) findes ikke hos os. */
export function cmFlagSet(c: CmContract, flag: number): void {
  c.b45 = (c.b45 | flag) >>> 0;
  if (flagCtx && flagCtx.depth < 8) requestAfterFlag(flagCtx.g, flagCtx.p, c);
  // 0x867820–0x867915: managerens uven (forholdene – cmRelations.ts cmRelOnFlag)
  if (flagCtx && relFlagHook) relFlagHook(flagCtx.g, flagCtx.p, flag, c.b44, flagCtx.rand);
}
/** 0x867700's forholdsdel (cmRelations.ts registrerer den – ingen cirkulær import) */
let relFlagHook: ((g: GameState, p: Player, flag: number, b44: number, rand: (n: number) => number) => void) | null = null;
export const setRelFlagHook = (h: typeof relFlagHook) => { relFlagHook = h; };
/** (tests/helpers/gameCache.ts – nøglen) er krogen sat */
export const relFlagHookSet = (): boolean => !!relFlagHook;
let flagCtx: { g: GameState; p: Player; rand: (n: number) => number; depth: number } | null = null;
/** kør fn med en spiller i sammenhængen, så 0x867700's transferønske kan følge et flag */
export function withFlagCtx<T>(g: GameState, p: Player, rand: (n: number) => number, fn: () => T): T {
  const prev = flagCtx;
  flagCtx = { g, p, rand, depth: prev && prev.p === p ? prev.depth : 0 };
  try { return fn(); } finally { flagCtx = prev; }
}

/** withFlagCtx for en generator: konteksten er sat, mens generatoren kører, og sat tilbage ved hvert yield (andre faser ser den ikke) */
export function* withFlagCtxGen<T>(g: GameState, p: Player, rand: (n: number) => number, mk: () => DayGen<T>): DayGen<T> {
  const ctx = { g, p, rand, depth: flagCtx && flagCtx.p === p ? flagCtx.depth : 0 };
  const it = mk();
  for (;;) {
    const prev = flagCtx; flagCtx = ctx;
    let r: IteratorResult<void, T>;
    try { r = it.next(); } finally { flagCtx = prev; }
    if (r.done) return r.value;
    yield;
  }
}

/** hvad 0x866f60 læser: staff-id, +0x59 Loyalty, +0x5a Pressure, +0x5b Professionalism, +0x5d Temperament, +0x57 Ambition, spillerpostens
 *  nuværende omdømme +0xb, kontraktens begivenheder +0x40 */
export interface LeaveIn { id: number; loy: number; pres: number; prof: number; temp: number; amb: number; repCur: number; b40: number }
/** 0x866f60 STAFF_CONTRACT::wants_to_leave: en score af personligheden, tilfredsheden +0x44 og omdømmet, minus antallet af klagegrupper, mod
 *  klagerne +0x45 (og +0x4e bit 1: listet) – 1 = han beder om at blive sat til salg */
export function wantsToLeave(i: LeaveIn, c: CmContract): boolean {
  const fl = c.b45 >>> 0;
  if (!fl) return false;
  const prof = s8(i.prof), pres = s8(i.pres), loy = s8(i.loy), temp = s8(i.temp), b44 = s8(c.b44);
  let dl = s8((i.id % 7) + loy + pres + prof);
  if (pres === 1) dl = s8(dl - 2);
  if (loy === 1) dl = s8(dl - 3); else if (loy < 6) dl = s8(dl - 1);
  if (prof === 1) dl = s8(dl - 3); else if (prof < 6) dl = s8(dl - 1);
  if (temp === 1) dl = s8(dl - 2);
  dl = s8(dl + (b44 > 75 ? 10 : b44 > 50 ? 5 : b44 > 0 ? 2 : 0));
  const rc = s16(i.repCur);
  if (rc > 7250) dl = s8(dl - 5); else if (rc > 5750) dl = s8(dl - 3);
  let n = 0;
  for (const m of [0x20000, 0x40000, 0x1000002, 0x200600, 0x2840, 0x14]) if (fl & m) n++;
  if (i.b40 & 8 || fl & 0x4582208) n++;
  if (n > 1) {
    dl = s8(dl - 3);
    if (prof < 6) dl = s8(dl - n);
    if (temp < 6) dl = s8(dl - n);
    if (loy === 1) dl = s8(dl + s8(n * -2)); else if (loy < 6) dl = s8(dl - n);
    if (pres < 6) dl = s8(dl - n);
  }
  if (loy < 15 && (c.b4e ?? 0) & 1) return true;
  if (fl & 0x1000002 && loy < 10 && dl < 25) return true;
  if (fl & 0x20020 && dl < 25) return true;
  if (fl & 0x200 && dl < 18) return true;
  if (fl & 4 && s8(i.amb) > 15 && prof < 10) return true;
  if (fl & 0x2808 && loy < 10 && pres < 6 && dl < 30) return true;
  if ((fl & 0x82200 || i.b40 & 8) && prof < 10 && dl < 20) return true;
  if (fl & 0x111) return true;
  return b44 < -70 - loy;
}

/** spillets egne dele af 0x4d8610: prisen 0x4d1600 (transfers.ts – cmAskingPrice i spillets valuta) og menneskets nyhed (0xbbf – will.ts) */
export interface RequestHooks { asking: (p: Player) => number;
  /** 0x4d8705/0x4d8720: [prisen 0x4d1600, værdien 0x4d0c60(staff, sælger, 0, −1, 0)] i £ – null uden originalens hukommelse (så asking og Player.value) */
  prices?: (p: Player) => [number, number] | null; human: (p: Player, c: CmContract) => void; isHuman: (club: number) => boolean;
  /** 0x4d9460: "happy to stay" – ønsket trukket tilbage (flags = klagerne før rydningen) */
  stay?: (p: Player, c: CmContract, flags: number) => void }
let reqHooks: RequestHooks | null = null;
export function setRequestHooks(h: RequestHooks): void { reqHooks = h; }

function requestAfterFlag(g: GameState, p: Player, c: CmContract): void {
  if (!p.club || s8(c.b44) < 0 || p.contract?.futureClub || (c.b4e ?? 0) & 9) return;
  const rep = curRep(p);
  if (!wantsToLeave({ id: p.id, loy: sh(p, 'loyalty'), pres: sh(p, 'pressure'), prof: sh(p, 'professionalism'), temp: sh(p, 'temperament'), amb: sh(p, 'ambition'),
    repCur: rep, b40: c.b40 ?? 0 }, c)) return;
  if (!(ageOn(p.dob, g.date) > 20 || rep > 4250)) return;
  handleTransferRequest(p, c);
}
/** 0x4d8610 CONTRACT_MANAGER::handle_transfer_request: computerens klub giver lov (kontrakt +0x4e: bit 2 ryddes, bit 8 sættes) medmindre han er
 *  nøglespiller (status 1) eller prisen er over 1,5 × værdien (0x4d0c60 – hos os Player.value); ellers afslag: rand(+0x44 + 20·(Loyalty + 5)) <
 *  rand(50) → flag 0x10000, og +0x44 += s8(5·Loyalty + 56) (sic: 8 bit). Menneskets klub: en nyhed til manageren (hvis han ikke er på vej væk). */
function handleTransferRequest(p: Player, c: CmContract): void {
  const ctx = flagCtx!;
  if (reqHooks?.isHuman(p.club)) { reqHooks.human(p, c); return; }
  // 0x4d8720: 1,5 × 0x4d0c60(staff, sælger, 0, −1, 0) – originalens værdimodel (+0x52), ikke Player.value – mod prisen (dq-08c)
  const pr = statusCode(p) !== 1 && reqHooks ? reqHooks.prices?.(p) ?? null : null;
  const grant = statusCode(p) !== 1 && !!reqHooks && (pr ? pr[1] * 1.5 > pr[0] : p.value * 1.5 > reqHooks.asking(p));
  if (grant) {
    c.b4e = (((c.b4e ?? 0) & ~2) | 8) & 0xff;
    if (!MORALE_OFF) cmAdjustMorale(p, 0xc, false, ctx.rand);                 // 0x4d8757: staff_adjust_morale(staff, +12, 0)
    p.wantsAway = true;                                                        // 0x842c00: på klubbernes ønskelister
    return;
  }
  const loy = sh(p, 'loyalty');
  const r1 = ctx.rand(s8(c.b44) + 20 * (s8(loy) + 5)), r2 = ctx.rand(50);
  if (r1 < r2) { ctx.depth++; try { cmFlagSet(c, 0x10000); } finally { ctx.depth--; } }
  if (!MORALE_OFF) cmAdjustMorale(p, -0xc, false, ctx.rand);                  // 0x4d87bd: staff_adjust_morale(staff, −12, 0)
  c.b44 = clamp100(s8(c.b44) + s8(s8(loy * 5) + 0x38));
}
/** 0x8674e0 (clear_grievances): +0x45 &= ~flag, så 0x867240 (cmWithdrawRequest – med spilleren i sammenhængen; uden den tager happyStep's
 *  0x867240 efter kampen det) og 0x549d60 (forholdets grund – findes ikke hos os) */
export function cmFlagClear(c: CmContract, flag: number): void {
  const old = c.b45;
  c.b45 = (c.b45 & ~flag) >>> 0;
  if (flagCtx && flagCtx.p.cmContract === c) cmWithdrawRequest(flagCtx.p, c, old);
}

/** Hvad 0x4cb250 læser ud over kontrakten (alt i originalens skala) */
export interface UnhappyIn {
  /** staff +0x18 alder, +0x57 Ambition, +0x59 Loyalty, +0x22 landskampe; spillerposten +0xb nuværende og +0xd verdensomdømme (0..10000) */
  age: number; amb: number; loyalty: number; caps: number; repCur: number; repWorld: number;
  /** club +0x80 (klubben i kaldet), nation +0x8e (spillerens land) */
  clubRep: number; nationRep: number;
  /** A: dage siden han kom til klubben (staff +0x3e), B: siden kontrakten (+0x2d) – begge 0..400 */
  daysAt: number; daysContract: number;
  status: number;
  /** 0x62c400 (0/1/2), lejekontrakt (0x4cf6d0 ≠ 0), karrieren slutter (0x7a7eb0 ≠ 0), kontrakt +0x49, placeringen 0x4cbb60 (1 reserver, 2 førsteholdet) */
  injury: number; onLoan: boolean; retiring: boolean; b49: number; placement: number;
  /** kontraktklubbens land har en række i sæsontabellen 0xb63d60 (0x669340 < 0x23), og i dag ligger efter dens start og før dens slut */
  inSeason: boolean;
}
/** 0x4cb250 (utilfreds): +0x44 −= x = trunc((+0x3e + 4)/clamp(1 − F·k, 0,1, 10) + 0,5). F af omdømmet mod klubbens, dagene i klubben (A) og siden
 *  kontrakten (B, begge højst 400 – B ≤ 400 gør grenen for 24–31-årige død, som i originalen), alderen, landskampe/landets omdømme og trupstatus.
 *  Flagene (0x4cb4c9–0x4cb90a): skadet/lejet/stopper/under 18/+0x49 → 4 og 0x10 ryddes; ellers, når x > 5 og +0x44 − x < −30 − Loyalty: op til 21 år
 *  på førsteholdet (0x4cbb60 = 1, sic) med rand(Ambition) > 5 og omdømmet over klubbens og 1250 → 0x10; ældre med omdømmet over klubbens og 2250
 *  → 4 i sæsonen; ellers på førsteholdet med omdømmet over 1250, over 23 år og rand(Loyalty + 5) = 0 → 0x10; ellers verdensomdømmet over klubbens
 *  − 1500 og 500, rand(Ambition) ≠ 0 og +0x3d < 0 → 4 i sæsonen. 4 ryddes altid før det sættes. */
export function unhappyCore(i: UnhappyIn, c: CmContract, rand: (n: number) => number): void {
  const age = s8(i.age);
  let F = s16(i.repCur) - s16(i.clubRep) + 50 * i.daysAt + age * 417 - 31680;
  let capped = true;
  const amb = s8(i.amb);
  if (i.daysContract > 400 && age > 23 && age < 32) F += 250 * amb + 5000;
  else if (u8(i.caps) && i.nationRep > 3500 && age < 32) F += 250 * amb + 25 * u8(i.caps) + 2500;
  else if (i.status === 1) F += 250 * amb + 5000;
  else if (i.status === 2) F += 125 * amb + 2500;
  else if (i.status === 3) F += 1000 * s8(c.b3e);
  else capped = false;
  if (capped && F >= 15000) F = 15000;
  let G = 1 - (F < 0 ? F * 0.0006666666666666666 : F * 6e-5);
  if (G < 0.1) G = 0.1; else if (G > 10) G = 10;
  // 0x4cb4ab: fild (+0x3e + 4); fxch; fdivp st(1) → (+0x3e + 4)/G + 0,5 (rettet 12/11 mod sporet ct3: 0x4cb250 kald for kald)
  const x = s8(Math.trunc((s8(c.b3e) + 4) / G + 0.5));
  if (i.injury !== 0 || i.onLoan || i.retiring || age < 18 || i.b49 !== 0) {    // 0x4cb8f1
    if (c.b45 & 4) cmFlagClear(c, 4);
    if (c.b45 & 0x10) cmFlagClear(c, 0x10);
  } else if (x > 5 && s8(c.b44) - x < -30 - s8(i.loyalty)) {
    const rc = s16(i.repCur), cr = s16(i.clubRep);
    if (age <= 21) {                                                         // 0x4cb8a0
      if (i.placement === 1 && rand(amb) > 5 && rc > cr && rc > 1250) { cmFlagClear(c, 4); cmFlagSet(c, 0x10); }
    } else if (rc > cr && rc > 2250) {                                       // 0x4cb574
      if (i.inSeason) { cmFlagClear(c, 4); cmFlagSet(c, 4); }
    } else if (i.placement === 1 && rc > 1250 && age > 23 && rand(s8(i.loyalty) + 5) === 0) {   // 0x4cb6df
      cmFlagClear(c, 4); cmFlagSet(c, 0x10);
    } else if (s16(i.repWorld) > cr - 1500 && s16(i.repWorld) > 500 && rand(amb) !== 0 && s8(c.b3d) < 0) {   // 0x4cb72b
      if (i.inSeason) { cmFlagClear(c, 4); cmFlagSet(c, 4); }
    }
  }
  c.b44 = clamp100(s8(c.b44) - x);
}

/** spillets oplysninger til 0x4cb250 (de ikke porterede systemer: lejekontrakten = Player.loan, karrierens slut = Player.cmRetire, +0x49 = 0) */
export interface CmPlayerCtx {
  /** 0x62c400 – konditionsmodulet */
  injury?: (p: Player) => number;
  /** sæsontabellen (cmFitness.ts clubSeason) for klubbens land */
  inSeason?: (club: number) => boolean;
  /** 0x62ed70: den nuværende skades +0x2c-tæller (null = ingen skade) */
  injuryW2c?: (p: Player) => number | null;
  /** 0x62c3d0: trætheden (konditionspostens +0xc, uden opdatering) */
  fatigue?: (p: Player) => number;
}
let pctx: CmPlayerCtx = {};
/** konditionsmodulet sætter sine aflæsninger her (cmFitnessGame.ts – undgår en cirkulær import) */
export function setCmPlayerCtx(c: CmPlayerCtx): void { pctx = c; }

/** 0x4cbb60 CONTRACT_MANAGER::get_squad_placement: 1 reserverne, 2 førsteholdet (staff +0x5e bit 0 – sat af 0x83cb40; hos os Player.reserves),
 *  0 for klubber uden reservehold (0x542740 club_has_reserve_team: klubben har en B-holdspartner 0x540a50(klub, 0, 1) ≠ 0, eller den ligger
 *  i Spanien [0x9cf488], Tyskland [0x9cf314] eller Portugal [0x9cf434] – notes/reserve-matches.md) */
export const NO_RESERVES = new Set(['Spain', 'Germany', 'Portugal']);
/** 0x542740 for klubber (landsholdenes gren bruges ikke her): B-holdsparret (cmBTeam.ts linkedClub) eller landet */
export const clubHasReserves = (g: GameState, club: number): boolean =>
  !linkedClub(g, club) && !NO_RESERVES.has(g.nations[g.clubs?.[club]?.nation ?? -1]?.name ?? '');
export function squadPlacement(g: GameState, p: Player, club: number): number {
  const c = g.clubs?.[club];
  if (!c || p.club !== club || !clubHasReserves(g, club)) return 0;
  return p.cmPlace ?? (p.reserves ? 1 : 2);
}

function unhappyStep(g: GameState, p: Player, c: CmContract, club: number, clubRep: number, age: number, today: string, nationRep: number, rand: (n: number) => number): void {
  const days = staffJoined(p);   // staff +0x3e: skiftet i spillet går forud for databasens dato
  const rep = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
  withFlagCtx(g, p, rand, () => unhappyCore({
    age, amb: sh(p, 'ambition'), loyalty: sh(p, 'loyalty'), caps: p.caps, repCur: curRep(p), repWorld: Math.round(rep[2] * 50), clubRep, nationRep,
    daysAt: daysClamp(days, today), daysContract: daysClamp(days, today),
    // 0x4cb3d2: trupstatus = [den givne kontrakt + 0x4f] >> 4 – i lejeklubben lejekontraktens (lejeklubbens plan), ikke hovedkontraktens
    status: p.loan?.cmK && c === p.loan.cmK ? (c.b4f ?? 0) >> 4 & 0xf : statusCode(p),
    injury: pctx.injury?.(p) ?? (p.injury ? 2 : 0), onLoan: !!p.loan, retiring: !!p.cmRetire, b49: c === p.cmContract ? p.contract?.cmB49 ?? 0 : 0, placement: squadPlacement(g, p, club),
    // 0x4cb5d0: kontraktklubbens land (den primære kontrakt – hos os spillerens klub)
    inSeason: p.club ? pctx.inSeason?.(p.club) ?? false : false,
  }, c, rand));
}

/** spillerpostens nuværende omdømme +0xb (0..10000) */
export function curRep(p: Player): number {
  return Math.round((p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[1] * 50);
}

/** 0x4ca6d0 for en spiller, der spillede (starter eller indskiftet): +0x3d af minutterne, +0x3e/+0x3f og +0x44. `minutes` = 0x4ca6d0's bl:
 *  startere 90 eller minuttet for udvisningen/skaden (+0x30), indskiftede 90 − indskiftningsminuttet. Kun klubkampe (ikke landskampe). */
export function contractAfterMatch(g: GameState, p: Player, o: { starter: boolean; minutes: number; injured: boolean; condition: number; won: boolean; lost: boolean;
  clubRep: number; nationRep: number; seed: number; rand?: (n: number) => number; club?: number }): void {
  // 0x4ca92c: 0x4cf5f0(staff, holdets klub) – en udlejet i lejeklubben får +0x3d/+0x3e/+0x3f/+0x44 i LEJEKONTRAKTEN (før i hovedkontrakten:
  // oraklet 28/1-02 hovedkontrakt > 0 hos 1 af 114 udlejede, os 58–60 – værdien 0x4d0c60 steg, så build_bid gav kontrakttilbud i stedet for fee-bud)
  const c = cmContractFor(p, o.club ?? p.club);
  const age = ageOn(p.dob, g.date);
  const rand = o.rand ?? cmRand(g.seed, p.id, dayNum(g.date), o.seed);
  const bl = s8(o.minutes);
  // 0x4caa92: +0x3d af spilletiden (d = trunc(10·min/90))
  const d = s8(Math.trunc((bl * 10) / 90));
  if (s8(c.b3d) > 50) c.b3d = clamp100(s8(c.b3d) + d);
  else c.b3d = s8(c.b3d) + d > 50 ? 50 : clamp100(s8(s8(c.b3d) + d));
  // 0x4cab0f: en starter med mindst 31 minutter (eller skadet/træt) er tilfreds; ellers rand(30) to gange
  let content = o.starter && (bl > 30 || o.injured || o.condition < 70);
  if (!content) {
    const r1 = rand(30), r2 = rand(30);
    content = !(r1 + 45 - s8(c.b44) * 0.30303030303030304 - r2 > bl);
  }
  if (content) {
    c.b3e = 0; if (c.b3f !== 100) c.b3f = u8(c.b3f + 1);
    // 0x4caba5–0x4cabc7: +0x3f ≥ 5 og ikke menneskets klub (0x600a50(klub, 0, 1, 0, 0)) → 0x540980(staff, 1): staff +0x5e's to lave bit = 1,
    // førsteholdet (placering 2 – som trupplanens 0x4cc0b0, men uden 0x4cbb60's kontrol)
    if (s8(c.b3f) >= 5 && !humanClub0(g, o.club ?? p.club)) setSquadPlace(g, p, 2);
    happyStep(p, c, o.clubRep, age);
  } else {
    c.b3f = 0; if (c.b3e !== 100) c.b3e = u8(c.b3e + 1);
    c.b3d = clamp100(s8(c.b3d) - 4);
    unhappyStep(g, p, c, o.club ?? p.club, o.clubRep, age, g.date, o.nationRep, rand);
  }
  // 0x4cac6a: sejr/nederlag – rand(21 − Ambition) < 4 → +0x44 ±3
  if (o.won || o.lost) { if (rand(21 - s8(sh(p, 'ambition'))) < 4) c.b44 = clamp100(s8(c.b44) + (o.won ? 3 : -3)); }
}

/** 0x4cb250(staff, klub, kontrakt) udefra (computerens trupplan 0x83cb40 ved første kald) */
export function cmUnhappy(g: GameState, p: Player, club: number): void {
  const c = cmContractFor(p, club);
  unhappyStep(g, p, c, club, clubRepMem(g, club), ageOn(p.dob, g.date), g.date, nationRepMem(g, p.nation), cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x83cb40, 0x4cb250));
}

/** 0x4caf00–0x4caf71: hvem i truppen 0x4cae7d's løkke (kampe uden spilletid) tæller med – ikke udelukket (0x55d270, ikke for fixture −2), ikke
 *  0x62c400 ≠ 0 (`test al, al; jne` 0x4caf19: skadet 2 OG genoptræner 1), ikke på landsholdet (0x4caf21–0x4caf39: 0x7757d0(staff, i dag
 *  0xae2c90, klub = fixture +0x1c/+0x20, 0, 0) ≠ 0 → 0x4cb060 – samme kald som pick_teams 0x6dcbc9, cmIntl.ts intlHooks.ntAway) og ikke udlejet
 *  (0xae2d0c-postens +4). Før talte kun Player.injury (konditionsmodulets 2), så en
 *  spiller under genoptræningen (op til 60 dage efter en lang skade, 0x62d758) fik +0x3e + 1 og 0x4cb250 for hver kamp og klagede (0x10/4 →
 *  transferønsket 0x4d8610) i den første kamp uden ham efter comebacket – brugerens fund 25/11 (v0.37.0). */
export function notPlayedCounts(p: Player, club = p.club, date?: string): boolean {
  return !(p.banned > 0) && (pctx.injury?.(p) ?? (p.injury ? 2 : 0)) === 0   // originalens rækkefølge (0x62c400 opdaterer posten)
    && !(date !== undefined && intlHooks.ntAway?.(p, club, date)) && !p.loan;
}

/** 0x4cae7d: truppens spillere, der ikke spillede (ikke skadede, udelukkede eller udlejede): +0x3f = 0, +0x3e += 1, 0x4cafe0's degradering,
 *  +0x3d −= 8, 0x4cb250. */
export function contractNotPlayed(g: GameState, p: Player, clubRep: number, nationRep: number, club = p.club, seed = 0, rand?: (n: number) => number): void {
  const c = cmContractOf(p);
  c.b3f = 0; if (c.b3e !== 100) c.b3e = u8(c.b3e + 1);
  // 0x4cafe0–0x4cb02b: +0x3e ≥ [esp+0xf] (0x4cadaf: 0x540a50(klub, 0, 1) ≠ 0 → 14, ellers 8), ikke menneskets klub (0x600a50(klub, 0, 1, 0, 0)),
  // intet B-hold (0x540a50 ≠ 0 springer over – derfor gælder kun 8) og placeringen 0x4cbb60 = 2 eller 4 → 0x4cbd20(staff, klub, 0): for 2 (de
  // udlejede er sorteret fra i 0x4caf3f) 0x540980(staff, 2) – staff +0x5e's to lave bit = 2, dvs. reserverne (placering 1, som trupplanens 0x4cc0f0).
  // Først derefter 0x4cb250, som læser placeringen (0x10-grenene kræver 1). Før blev en førsteholdsspiller uden kampe aldrig sat på reserveholdet:
  // oraklet 12/11-01 har 223 engelske trupstatus 2-spillere og 401 med status 4 på reserverne (+0x44 −68/−32, nøglespillernes 0x10 19–24), vi 1/0.
  if (s8(c.b3e) >= 8 && !humanClub0(g, club) && !linkedClub(g, club)) {
    // (4 – B-holdets moderklub – kan ikke forekomme her: klubber med B-hold er sorteret fra)
    if (squadPlacement(g, p, club) === 2) setSquadPlace(g, p, 1);
  }
  c.b3d = clamp100(s8(c.b3d) - 8);
  unhappyStep(g, p, c, club, clubRep, ageOn(p.dob, g.date), g.date, nationRep, rand ?? cmRand(g.seed ?? 0, p.id, dayNum(g.date), seed, 0x4cb250));
}

// ---------------------------------------------------------------- efter kampen (sim.ts applyMatchResult)

/** 0x7c1950: formsummen af de fem nibbles +0x24..+0x26 (0 → 27, ellers 4n), /4 (cdq/and 3/sar – mod nul) */
export function formSum_7c1950(p: Player): number {
  const v = p.cmForm ?? 0;
  let s = 0;
  for (const b of [0, 4, 8, 12, 16]) { const n = (v >>> b) & 0xf; s += n ? 4 * n : 27; }
  return Math.trunc(((s << 16) >> 16) / 4);
}
/** staff +0x3e/+0x40 for en spiller: datoen, han kom til klubben (skiftet i spillet – Player.joined – går forud for databasens dato
 *  Player.cmJoined); uden klub datoen, han blev klubløs (0x53c190 database_remove_staff_from_club – Player.cmFreeSince, cmRetire.ts) */
export function staffJoined(p: Player): string | undefined {
  return (p.club ? undefined : p.cmFreeSince) ?? p.joined ?? p.cmJoined;
}

/** Klubbens division +0x57's omdømme +0x69 (club_comp.dat +105): den kørende liga (CM<id>), ellers club.dat's division (cmFinRaw[0] – som
 *  hukommelsens +0x57, cmSlMem.ts). Englands non-league-klubber ligger i den skjulte liga «HN60», men har i originalen deres egne divisioner
 *  (357 «A Lower Division» +0x69 = 1, 358–360 = 2, Conference 93 = 3) – før blev tallet i «HN60» læst som turnering 60 (omdømme 12), så
 *  0x7bca90's omdømmemål R og grænsen T for alle non-league-klubber var for høje (Lordswood: T 6.824 mod oraklets 4.900) og 0x83f3a0 fandt
 *  næsten ingen klubløse. null = ingen division. */
export function clubDivRep(g: GameState, cid: number): number | null {
  const c = g.clubs[cid];
  if (!c) return null;
  const lm = /^CM(\d+)$/.exec(c.league ?? '');
  const id = lm ? +lm[1] : g.cmFinRaw?.[cid]?.[0];
  return id === undefined || id < 0 ? null : g.cmCompRep?.[id] ?? 0;
}

/** Klubbens omdømme i originalens skala (club +0x80): databasens rå værdi, ellers vores 0–100 ×100 (*estimeret*) */
export function clubRepMem(g: GameState, club: number): number {
  return g.cmClubRep?.[club] ?? (g.clubs[club]?.rep ?? 50) * 100;
}
/** landets omdømme (nation +0x8e) */
export const nationRepMem = (g: GameState, nation: number) => g.cmNationRep?.[nation] ?? 0;

/** v/50 som den double, hvis ·50 trunkeret giver v igen (aiTeam.ts playerRecord skriver cmRepMem·50 med & 0xff/>> 8, dvs. mod nul) */
export function repMemOf(v: number): number {
  let x = v / 50;
  const b = new DataView(new ArrayBuffer(8));
  for (let k = 0; k < 8 && Math.trunc(x * 50) !== v; k++) {
    b.setFloat64(0, x); b.setBigInt64(0, b.getBigInt64(0) + 1n); x = b.getFloat64(0);   // én ulp væk fra nul
  }
  return x;
}

/** gittermotorens kamprapport (MatchReport.cmPost, engine/grid/postMatch.ts – originalens 0x6d1cc0/0x6d26b0): moralen (MATCH_PLAYER +0x17 →
 *  spillerposten +0x45 = Player.morale), omdømmet (+0x49/+0x47/+0x4b → +9/+0xb/+0xd = cmRepMem ·50) og klubbens omdømme (engine+0x1d6 →
 *  club +0x80 = cmClubRep). Originalen overfører dem i 0x6b5f00 før 0x4ca6d0/0x7c0d70 (0x6b6cc0 kommer først) – derfor først her. */
/** cmBoardGame.ts registrerer managerens omdømme (undgår en cirkulær import) */
export const postHooks: { managerRep?: (g: GameState, club: number, v: [number, number, number]) => void;
  /** cmQuickMatch.ts registrerer engine+0 (0x6b66a0) – undgår en cirkulær import */
  quick?: (g: GameState, f: Fixture, picked: [Player[], Player[]], watched: boolean) => 0 | 1;
  /** postMatchGame.ts registrerer 0x4ca6d0's rapport for spillerne, der ikke spillede (0x4cafc8 → 0x6d26b0 uden MATCH_PLAYER) */
  notPlayed?: (f: Fixture, side: 0 | 1, p: Player, goals: [number, number], rand: (n: number) => number) => { md: number; rep: [number, number, number] } | null;
  /** cmMatchStoriesGame.ts registrerer efterkampsfunktionen 0x6b74a0 (listen [0xb67dc8]) */
  stories?: (g: GameState, f: Fixture, items: NonNullable<NonNullable<MatchReport['cmPost']>['items']>) => void } = {};
export function cmApplyPost(g: GameState, f: Fixture, rep: MatchReport, world2001 = true): void {
  const post = rep.cmPost;
  if (!post) return;
  for (const [id, v] of Object.entries(post.players)) {
    const p = g.players[+id]; if (!p) continue;
    if (world2001) { moraleTap.f?.(p, p.morale, v.morale, 'post'); p.morale = v.morale; }
    p.cmRepMem = [repMemOf(v.rep[0]), repMemOf(v.rep[1]), repMemOf(v.rep[2])];
  }
  // 0x6b6cc0: managerens omdømme (og en fjerdedel til assistenten og trænerne) FØR klubbens omdømme
  if (world2001 && post.managers) [f.home, f.away].forEach((c, i) => { const v = post.managers![i]; if (v) postHooks.managerRep?.(g, c, v); });
  if (g.cmClubRep) [f.home, f.away].forEach((c, i) => { const v = post.clubRep[i]; if (v !== null) g.cmClubRep![c] = v; });
  // MATCH_DAY 0x6b5f00: 0x6b74a0 efter 0x6b6cc0 – historieposterne og begivenhederne i [0xb67dc8] (kontraktens klager, cmMatchStoriesGame.ts)
  if (world2001 && post.items?.length) postHooks.stories?.(g, f, post.items);
}

/** 0x7c0d70 + 0x4ca6d0 for en klubkamp: statistik pr. kategori, formen, karaktersnittet og kontraktens tællere for begge hold. */
/** 0x4ca6d0 (0x4ca9e4–0x4caa0d): kontraktens minutter bl af resultatpostens bytes – starter: +0x30 (ud) > −1 ? den : 90 (rød +0x34/skadet +0x33
 *  bruges ikke); indskiftet: +0x32 (ind) > −1 ? max(90 − +0x32, 0) : 0. Gittermotoren (adapter.ts → MatchLine.cmBl) og exact-phase (statsAdapters.ts) */
export const contractBl = (sub: boolean, off: number, on: number): number => !sub ? (off > -1 ? off : 90) : on > -1 ? Math.max(90 - on, 0) : 0;

export function cmAfterMatch(g: GameState, f: Fixture, rep: MatchReport, squadOf: (club: number) => Player[],
  bg?: { cats: [number, number]; avg?: boolean; contract?: boolean; quick?: boolean; post?: boolean; avgOf?: (p: Player) => boolean; stats?: boolean }, inMemory?: (p: Player) => boolean): void {
  // 2026/27 i ægte tilstand (cmLogic uden cmActive): ældre spil uden moralmodulet (g.cmMedia) kun kampmotorens omdømme (spillerne +9/+0xb/+0xd,
  // klubben +0x80) – spillets egen moral i sim.ts gælder dér. Med cmMediaOn (MODERN_PARITY 8) som 2001: moralen, managerens omdømme, PlayerStats
  // og kontraktens tællere (0x5ce2d0's kontraktdel læser dem)
  if (!cmMediaOn(g)) { if (cmLogic(g) && !g.draft) cmApplyPost(g, f, rep, false); return; }
  // 0x6b6cc0 (moralen +0x45, spillerens omdømme +9/+0xb/+0xd, managerens og klubbens +0x80 fra kamprapporten) kaldes kun fra MATCH_DAY 0x6b5f00
  // (0x6b60bc) – baggrundskampens kæde 0x84c339–0x84c493 kalder den ikke (bg.post = false): rapporten 0x6d1cc0 regnes i motoren, men overføres aldrig
  if (bg?.post !== false) cmApplyPost(g, f, rep);
  // baggrundskampene (fixture −2, 0x84be20 – cmReserves.ts): kategorien pr. hold rand(9) ? 2 : 3; init_match(kampen, 1, 0, 0) 0x84c3e8 giver
  // engine+0 = 1, så 0x729ff0's +0x4c = 1 og 0x7c0d70 lægger karaktererne i de «hurtige» kampes snit +0x20/+0x28 (bg.quick)
  const cat = statCategory(g, f);
  const goals = [rep.stats[0].goals, rep.stats[1].goals];
  // engine+0 (resultatposten +0x4c): gittermotoren har regnet den før kampen (adapter.ts); zonemotorens kampe (venskabskampe, Europa uden
  // menneske) af de udtagne – spillerne i rapporten og bænken
  const quick = bg?.quick ? true : rep.engine === 'original' ? !!rep.cmQuick : !(bg ? bg.avg : true) ? false : (() => {
    const pick = (s: 0 | 1) => [...rep.players.filter((l) => l.team === s).map((l) => l.id), ...(rep.bench?.[s] ?? [])].map((id) => g.players[id]).filter((p): p is Player => !!p);
    return postHooks.quick?.(g, f, [pick(0), pick(1)], false) === 1;
  })();
  const played = new Set<number>();
  // 0x4ca7bc/0x4cadb3: en venskabskamp (fixture +0x3a = 1) springer hele sidens del af 0x4ca6d0 over (begge løkker – kontrakttællerne, bonusserne
  // og 0x6d26b0 for dem, der ikke spillede), medmindre modstanderens omdømme ≥ max(1,25·eget, eget + 1500)
  const off = [0, 1].map((t) => f.comp === 'FRIENDLY' && Math.max(clubRepMem(g, t ? f.away : f.home) * 1.25, clubRepMem(g, t ? f.away : f.home) + 1500) > clubRepMem(g, t ? f.home : f.away));
  for (const line of rep.players) {
    const p = g.players[line.id]; if (!p) continue;
    played.add(p.id);
    const gf = goals[line.team], ga = goals[1 - line.team];
    // (afbrudt kamp, MATCH_DAY 0x6b6112: 0x7c0d70 kaldes ikke – bg.stats = false)
    if (bg?.stats !== false) recordPlayerMatch(g, p, bg ? bg.cats[line.team] : cat, line, gf, ga, rep.mom === p.id, bg ? !!bg.avg && (bg.avgOf?.(p) ?? true) : true, quick);
    // reservekampene (cmReserveMatches.ts): 0x4ca6d0 gør intet, når fixture +0x40/+0x41 = 0
    if (bg?.contract === false) continue;
    // 0x4ca90a: kun personer i hukommelsen (id < [0xae2364] – databasestørrelsens udvalg, cmRetire.ts cmInMemory)
    if ((inMemory && !inMemory(p)) || off[line.team]) continue;
    const club = line.team === 0 ? f.home : f.away;
    // 0x4ca9e4–0x4caa0d: bl af resultatpostens bytes (MatchLine.cmBl, adapter.ts): startere +0x30 (ud) > −1 ? den : 90, indskiftede 90 − +0x32.
    // Før: startere 90 medmindre udvist/skadet (da linjens minutter), indskiftede deres spillede minutter – exact-phase 0x6b4360 (statsAdapters.ts
    // ckShadow): 80 af 477 poster afveg på 236/31-2002/253/321-2001 (en udskiftet starter fik 90 i stedet for udskiftningsminuttet)
    const mins = line.cmBl ?? (line.sub ? Math.max(0, line.minutes) : line.red || line.injured ? line.minutes : 90);
    contractAfterMatch(g, p, { starter: !line.sub, minutes: mins, injured: line.injured, condition: line.cond ?? 100, won: gf > ga, lost: gf < ga,
      clubRep: clubRepMem(g, club), nationRep: nationRepMem(g, p.nation), seed: f.id, club });
  }
  if (bg?.contract === false) return;
  // de ubrugte udskiftere (kampens linjer k ≥ 11 med +0x32 = 0xff, 0x4caa1d → 0x4caadb): bl = 0, +0x3d uændret, resten af den første løkke
  // (tilfredsheden, sejr/nederlag) – og de nulstilles i truppens kopi (0x4cad2b), så den anden løkke (0x4cae7d) springer dem over
  rep.bench?.forEach((ids, team) => {
    const club = team === 0 ? f.home : f.away, gf = goals[team], ga = goals[1 - team];
    for (const id of ids) {
      const p = g.players[id]; if (!p || played.has(id)) continue;
      played.add(id);
      if (cmGenerated(g, p) || (inMemory && !inMemory(p)) || off[team]) continue;
      contractAfterMatch(g, p, { starter: false, minutes: 0, injured: false, condition: 100, won: gf > ga, lost: gf < ga,
        clubRep: clubRepMem(g, club), nationRep: nationRepMem(g, p.nation), seed: f.id, club });
    }
  });
  for (const [side, club] of [[0, f.home], [1, f.away]] as const) {
    if (off[side]) continue;
    for (const p of squadOf(club)) {
      if (played.has(p.id) || cmGenerated(g, p) || (inMemory && !inMemory(p)) || !notPlayedCounts(p, club, g.date)) continue;   // 0x4caea6: id < [0xae2364]
      // 0x4cafc8: 0x6d26b0 uden MATCH_PLAYER – omdømmet i spillerposten og 0x544710(staff, md, 1) (postMatchGame.ts notPlayedReport)
      const rand = cmRand(g.seed ?? 0, p.id, dayNum(g.date), f.id, 0x4cafc8);
      const r = postHooks.notPlayed?.(f, side, p, [goals[0], goals[1]], rand);
      if (r) {
        p.cmRepMem = [repMemOf(r.rep[0]), repMemOf(r.rep[1]), repMemOf(r.rep[2])];
        cmAdjustMorale(p, r.md, true, rand);
      }
      contractNotPlayed(g, p, clubRepMem(g, club), nationRepMem(g, p.nation), club, f.id);
    }
  }
}

// ---------------------------------------------------------------- dagen: 0x5ce2d0's kontraktdel og klubtabellen [0xae2d14]

/** 0x544520(staff, 0): kontrakt +0x4e & 9 – transferlistet (bit 1, 0x842320 – computerens trupplan; menneskets egen listning = Player.listed)
 *  eller transferønske (bit 8, 0x4d8610 – will.ts' anmodninger i ægte tilstand) */
export const listedOrRequest = (p: Player) => !!p.listed || !!((p.cmContract?.b4e ?? 0) & 9);

/** Comp_Stats' +0x72 for klubben i dens liga: placeringen i sæsonens udgangsrækkefølge – klubberne fra ligaen selv efter sidste sæsons placering
 *  (club.dat +0x5b/+0x5f ved spilstart, derefter den afsluttede sæsons tabel – season.ts), så de nye (op/ned) efter deres (*estimeret*: i oraklet
 *  1..20 som en permutation, men rækkefølgen for de oprykkede og ved lige placeringer er ikke målt) */
export function lastRank(g: GameState, league: string, club: number): number {
  const comp = g.comps[league];
  if (!comp) return 0;
  const cid = +(league.match(/(\d+)$/)?.[1] ?? NaN);
  const key = (id: number): [number, number] => {
    const s = g.cmClubStat?.[id];
    const lp = s && s.length > 3 ? s[3] ?? 0 : 0;
    return [s && s.length > 3 && s[2] === cid ? 0 : 1, lp > 0 ? lp : 99];
  };
  const order = comp.clubs.slice().sort((a, b) => { const ka = key(a), kb = key(b); return ka[0] - kb[0] || ka[1] - kb[1]; });
  return order.indexOf(club) + 1;
}
/** 0x684790 ligaklassens has_automatic_promotion – sat af cmContractInit.ts (leagueOf; ingen import herfra: modulernes rækkefølge) */
export const leagueClassHooks: { promotion?: (g: GameState, club: number) => boolean } = {};
/** 0x5cd61d–0x5cd75f: klubbens stemning [0xae2d14] + 6·klub + 4 (målt mod oraklet 1.648/1.648 uge-værdier af originalens input): efter mindst 9
 *  kampe (Comp_Stats +4) trunc((+0x72 − placeringen +0x73)·w), w = 22/antal hold (turneringens +0x3e); i en liga med omdømme ≥ 10 og klubomdømme over
 *  500·ligaens: w = (((omd − 500·liga) + (omd − 5000))·0,0002 + 1)·w)^1,5. Nr. 1–2 (og 3–4 i ligaer, hvis virtuelle 0x98 svarer ja – 0x684790
 *  has_automatic_promotion af ligaklassen, cmContractInit.ts leagueOf; i oraklet Division 1, ikke Premier League) får højst −1. Ellers 0. */
function clubMood(g: GameState, c: { id: number; league: string }): number {
  const lg = g.leagues[c.league];
  const comp = g.comps[c.league];
  if (!lg || lg.hidden || !comp || comp.type !== 'league') return 0;
  const rows = sortTable(comp.table);
  const i = rows.findIndex((r) => r.club === c.id);
  if (i < 0 || rows[i].p <= 8) return 0;
  const cr = g.cmCompRep?.[+(c.league.match(/(\d+)$/)?.[1] ?? NaN)] ?? 0;
  return moodValue(rows[i].p, x72(g, c.league, c.id), i + 1, comp.clubs.length, cr, clubRepMem(g, c.id), leagueClassHooks.promotion!(g, c.id));
}
/** 0x5cd638–0x5cd745 som ren funktion: kampe, +0x72, placeringen +0x73, holdene (+0x3e), ligaens og klubbens omdømme, og om ligaen svarer ja i 0x98 */
export function moodValue(played: number, x72: number, pos: number, teams: number, compRep: number, clubRep: number, floor5: boolean): number {
  if (played <= 8) return 0;
  const cr = s16(compRep), rep = s16(clubRep);
  let w = teams > 0 ? 22 / teams : 1;
  if (cr >= 10 && rep > 500 * cr) w = Math.pow(((rep - 500 * cr) + (rep - 5000)) * 0.0002 * w + w, 1.5);
  let v = s8(Math.trunc((x72 - pos) * w));
  if ((pos < 3 || (floor5 && pos < 5)) && v < -1) v = -1;
  return v;
}
/** som competitions.ts sortTable (point, målforskel, scorede mål; ens rækker efter klub-id i stedet for navnet) – uden den cirkulære import */
function sortTable(rows: { club: number; p: number; pts: number; gf: number; ga: number }[]) {
  return rows.slice().sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.club - b.club);
}

/** [0xae2d14] + 6·klub +5 – 0x5cccd0 (hver dag med dag-i-året % 7 = 0, 0x5cd776–0x5cd82e): truppens spillere med klager (+0x45 ≠ 0) og trupstatus
 *  1–3, verdensomdømme over 4750 eller +0x3d over 65, hvis kontrakt er med klubben (ikke dem med begivenhed +0x40 = 4 og Professionalism ≥ 10 –
 *  +0x40 har vi ikke). Kun klubber i et land med kontinent (+0x71), som ikke er landshold, og som enten spiller i en aktiv liga eller har omdømme
 *  ≥ 4500 (0x5cd5bd–0x5cd602). +4 = stemningen (clubMood, g.cmClubMood).
 *  Samme løkke 0x5cd832–0x5cd95e, klagen 0x10000000 ("ikke tilfreds med managerens resultater"): klubben har en manager (+0xcf) med over 100
 *  dage i jobbet (0x54cdb0 mod hans +0x3e), Comp_Stats' nederlag i træk (+0x2d) ≥ 2, spilleren uden flaget har over 30 dage i klubben, stemningen
 *  +4 ≤ −3, trupstatus 1–3, manageren har ham ikke som yndling (0x547810), Loyalty < 18, Loyalty − nederlag < 5 og Ambition + nederlag > 15 →
 *  0x867700(0x10000000). Med flaget: ingen sejre i træk (+0x19) → bestyrelsens tillid −5 (0x5cdde0: MANAGER_MANAGER-posten +6, 1..10000);
 *  ellers Loyalty + sejre > 15, sejre > 2 eller stemningen > 0 → flaget ryddes (0x8674e0), ellers rand(Loyalty) > 5 → ryddes, ellers −5.
 *  Stimerne læses kun for klubber med over 8 kampe – de andre beholder den forrige behandlede klubs værdier (sic), fra 0 hver dag. */
function clubGrievanceCounts(g: GameState, squadOf: (club: number) => Player[]): void {
  const tab: Record<number, number> = (g.cmClubUnhappy = {});
  const mood: Record<number, number> = (g.cmClubMood = {});
  const runs = leagueRuns(g);
  const day = dayNum(g.date);
  let wins = 0, losses = 0;                                                     // [esp+0x20]/[esp+0x2c] – 0x5cd57b
  for (const c of Object.values(g.clubs)) {
    const active = !!c.league && !g.leagues[c.league]?.hidden;
    if (!active && clubRepMem(g, c.id) < 4500) continue;
    mood[c.id] = clubMood(g, c);
    if (active && g.comps[c.league]?.type === 'league') {
      const row = g.comps[c.league].table.find((r) => r.club === c.id);
      if (row && row.p > 8) { const r = runs.get(c.id); wins = r?.[0] ?? 0; losses = r?.[1] ?? 0; }
    }
    // klubbens manager (+0xcf): menneskets (manager −1) eller computerens staffpost
    const mid = c.manager ?? 0;
    const mgr = mid === -1 ? { joined: g.manager?.cmJoined || g.date, rel: undefined as number[] | undefined } : mid > 0 && g.staff[mid] ? { joined: g.staff[mid].cmJoined, rel: g.staff[mid].cmRel } : null;
    const mgrDays = mgr ? (mgr.joined ? day - dayNum(mgr.joined.slice(0, 10)) : 10000) : 0;
    let n = 0;
    for (const p of squadOf(c.id)) {
      const k = p.cmContract;
      if (cmGenerated(g, p)) continue;                                           // 0x5cd794: staff-id < [0xae2364]
      if (k && k.b45 && !p.loan) {
        const st = statusCode(p);
        const wr = Math.round((p.cmRepMem ?? p.cmRep ?? [0, 0, p.rep * 2])[2] * 50);
        if (st === 1 || st === 2 || st === 3 || wr > 4750 || s8(k.b3d) > 65) n = (n + 1) & 0xff;
      }
      if (!k) continue;
      const loy = s8(Math.round(sh(p, 'loyalty'))), md = s8(mood[c.id]);
      // 0x5cd832–0x5cd8f5
      if (mgr && mgrDays > 100 && losses > 1 && !(k.b45 & 0x10000000)) {
        const j = staffJoined(p);
        const pDays = j ? day - dayNum(j.slice(0, 10)) : 10000;
        const st = statusCode(p);
        const fav = !!mgr.rel && (mgr.rel[6] === p.id || mgr.rel[7] === p.id || mgr.rel[8] === p.id);
        if (pDays > 30 && md < -2 && (st === 1 || st === 2 || st === 3) && !fav && loy < 18 && loy - losses < 5
          && s8(Math.round(sh(p, 'ambition'))) + losses > 15) {
          const rand = cmRand(g.seed, p.id, day, 0x5cd8f5);
          withFlagCtx(g, p, rand, () => cmFlagSet(k, 0x10000000));
        }
      }
      // 0x5cd8fa–0x5cd95e
      if (!(k.b45 & 0x10000000)) continue;
      let penalty = wins === 0;
      if (!penalty) {
        if (loy + wins > 15 || wins > 2 || md > 0) penalty = false;
        else penalty = cmRand(g.seed, p.id, day, 0x5cd935)(loy) <= 5;
        if (!penalty) { cmFlagClear(k, 0x10000000); continue; }
      }
      const R = g.cmBoard?.rec[c.id];
      if (R) { let v = s16(R.w6 - 5); if (v < 1) v = 1; else if (v > 10000) v = 10000; R.w6 = v; }
    }
    tab[c.id] = n;
  }
}
/** Comp_Stats +0x19/+0x2d (sejre/nederlag i træk) for hver klub i dens liga af spillets kampprogram (som engine/grid/gameTable.ts) */
function leagueRuns(g: GameState): Map<number, [number, number]> {
  const out = new Map<number, [number, number]>();
  const fx = Object.values(g.fixtures).filter((f) => f.result && g.comps[f.comp]?.type === 'league')
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id));
  for (const f of fx) {
    const r = f.result!;
    for (const [club, gf, ga] of [[f.home, r.hg, r.ag], [f.away, r.ag, r.hg]] as const) {
      if (g.clubs[club]?.league !== f.comp) continue;
      const x = out.get(club) ?? [0, 0];
      if (gf > ga) { x[0]++; x[1] = 0; } else if (gf === ga) { x[0] = 0; x[1] = 0; } else { x[0] = 0; x[1]++; }
      out.set(club, x);
    }
  }
  return out;
}

/** 0x5ce2d0 for én spiller med kontrakt (esi) i sin klub (edi) – de dele, der skriver +0x44/+0x45, og som kun læser det, vi har:
 *  R1 0x5cf8c8 (+5 for professionelle uden klager, ikke listet, i en klub uden utilfredse nøglespillere), R3 0x5d115b (skadet med +0x2c > 14 →
 *  0x10 ryddes), R4 0x5d1327 (trupstatus 7 over 21 år, rand(20) = 0 → −50 og 0x10), R5 0x5d23a6 (0x10/4 ryddes efter +0x3f kampe i træk med
 *  tilfredsstillende spilletid) og R6 0x5d28f8 (+0x49/stopper/ikke-spillerjob → 0x10 og 2 ryddes). Ikke porteret (systemer, vi ikke har): de øvrige
 *  klager (+0x45 0x1/0x2/0x8/0x20/0x40… – kontraktlængden, lønnen, forholdet til manageren, mediehistorierne 0x72c1f0, begivenhederne +0x40),
 *  stemningens +5 (0x5cf923, kræver klubtabellens +4), transferønsket 0x4d8610. */
function* contractDayPlayerGen(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, mates: (club: number) => Player[]): DayGen {
  const club = p.club;
  const age = s8(ageCm(p.dob, g.date));   // staff +0x18 ([ebp + 0x18] i 0x5ce2d0 – 0x53ab90, dagen i året)
  if (g.cmFlagDecay === 1) saleUpsetDecay_5cf6dc(g, p, c, rand);
  // R1 0x5cf8c8–0x5cf923
  if (c.b45 === 0 && !listedOrRequest(p) && (g.cmClubUnhappy?.[club] ?? 0) === 0 && s8(sh(p, 'professionalism')) > 14) c.b44 = clamp100(s8(c.b44) + 5);
  // R2 0x5cf923: ingen klager, klubbens stemning +4 over 2 og Loyalty over 10 → +5
  if (c.b45 === 0 && club && (g.cmClubMood?.[club] ?? 0) > 2 && s8(sh(p, 'loyalty')) > 10) c.b44 = clamp100(s8(c.b44) + 5);
  // 0x5cfa64: en skade med +0x2c > 30 springer til 0x5d2392
  const w2c = pctx.injuryW2c?.(p) ?? null;
  if (!(w2c !== null && s16(w2c) > 30)) {
    // 0x5cffdf–0x5d003c: "dårlig dag"-klagen 0x40000 (sat af mediehistorien 0x72c1f0 @0x72d122 og efter kampen 0x6b74a0 @0x6b7776/0x6b7955):
    // Pressure < 6 → +0x44 −5; rand(Pressure) ≥ rand(50) → klagen ryddes (0x8674e0); derefter springes historierne 0x5d0041–0x5d0e23 over.
    // Med g.cmStories oversættes stykket mekanisk i storyPre (cmStoriesGame.ts) – her kun for spil uden den kæde.
    if (g.cmStories !== 1 && (c.b45 & 0x40000)) {
      const pr = s8(sh(p, 'pressure'));
      if (pr < 6) c.b44 = clamp100(s8(c.b44) - 5);
      const r = rand(pr);
      if (!(r < rand(0x32))) cmFlagClear(c, 0x40000);
    }
    // 0x5d0601–0x5d0b3d: mediets historier (cmStoriesGame.ts – kun spil startet med dem, g.cmStories)
    else if (g.cmStories === 1) { const a = [pctx.injury?.(p) ?? (p.injury ? 2 : 0), p.club ? pctx.inSeason?.(p.club) ?? false : false] as const; if (storyHook.g) yield* storyHook.g(g, p, c, rand, a[0], a[1]); else storyHook.f?.(g, p, c, rand, a[0], a[1]); }
    // R6 0x5d1119–0x5d1155: +0x49, karrieren slutter (0x7a7eb0); ikke-spillerjob findes ikke hos os
    if (p.cmRetire || p.contract?.cmB49) { cmFlagClear(c, 0x10); cmFlagClear(c, 2); }
    // R3 0x5d115b: skadet (0x62c400 = 2) med +0x2c > 14
    else if ((pctx.injury?.(p) ?? 0) === 2 && w2c !== null && s16(w2c) > 14) cmFlagClear(c, 0x10);
    // 0x5d11a0–0x5d1322: trupstatus 0 med klubmanager, ikke i en handel (0x8c1870) og ikke listet (0x544520) → venter han på at få en
    // trupstatus: dato = managerens staff +0x3e + ftol(min(min((klub +0x80 / max(1, spillerpost +0xb))^6, 6)·50 + 10, 120) + id % 33)
    // (0x54c5b0); er datoen nået → +0x44 −20 hver dag og i menneskets klub (0x600a50) desuden nyheden 0xbc1 (0x4d9840, cm.assure – hver dag,
    // så længe datoen er nået). Nye spil: g.cmSquadSt0 (1 = kun computerklubber, v0.48.37; 2 = også menneskets klub med nyheden). Derefter
    // 0x5d2392 (ingen kontraktlængde/R4).
    else if (statusCode(p) === 0 && !!g.clubs[club]?.manager && !cmInDeal(g, p) && !listedOrRequest(p)) {
      if (g.cmSquadSt0 === 2 || (g.cmSquadSt0 === 1 && !humanClub0(g, club))) squadSt0Wait_5d11aa(g, p, c, club);
    }
    // R4 0x5d1327
    else if (!listedOrRequest(p) && statusCode(p) === 7 && !(c.b45 & 0x10) && !(c.b45 & 4) && rand(20) === 0 && age > 21
      && (p.pos[0] !== 20 || age > 24 + ((p.id % 4) | 0))) {
      c.b44 = clamp100(s8(c.b44) - 50);
      cmFlagSet(c, 0x10);
    } else contractLengthDay(g, p, c, rand, age, w2c);
  }
  // R5 0x5d23a6/0x5d23e6 ([esp+0x7c] – 0x540a50's B-holdsflag – er 0)
  const amb = s8(sh(p, 'ambition')), tmp = s8(sh(p, 'temperament')), b3f = s8(c.b3f);
  const settled = (amb > 15 && tmp < 6 && b3f > 3) || (amb > 10 && tmp < 10 && b3f > 2) || b3f > 1;
  if (c.b45 & 0x10 && settled) cmFlagClear(c, 0x10);
  if (c.b45 & 4 && settled) cmFlagClear(c, 4);
  // 0x5d24b3–0x5d24e2: hjemve (0x20000) ryddes, når klubbens land (+0x53) har hans lands kultur (nation +0x75); ellers 0x5d290f (en
  // mediehistorie 0x72c1f0 for staff +0x3d = 11 – ikke porteret)
  if (g.cmFlagDecay === 1 && c.b45 & 0x20000 && club) {
    const n75 = (n: number) => g.cmNationBoard?.[n]?.[0] ?? 0, cn = g.clubs[club]?.nation;
    if (cn !== undefined && n75(p.nation) === n75(cn)) cmFlagClear(c, 0x20000);
  }
  if (g.cmGrievDecay === 1) grievDecay_5d2d9f(p, c, rand);
  // 0x5d2fb3: klubbens sprog læres (kontraktens +0x4f lave nibble og sprogtabellen – cmLanguage.ts)
  // 0x5d304e–0x5d3362 (ingen indlæring i dag): hjemve 0x20000/tilpasning 0x20 og udeblivelsen (cmHomesick.ts – kun spil med g.cmHomesick)
  if (!languageDay(g, p, c, rand) && g.cmHomesick === 1) homesickHook.f?.(g, p, c, rand, age, mates);
  // 0x5d3786–0x5d38f4: kommer i dårlig form → 0x41add0 (nyheden 0x138f og computerklubbens bøde – cmLate.ts, kun spil med g.cmLate)
  if (g.cmLate === 1) unfitHook.f?.(g, p, rand);
}
/** 0x5ce2d0 0x5cf6dc–0x5cf8c8: holdkammerat-klagerne fra 0x758200 (cmSaleUpset.ts) aftager. Uden klub ryddes 0x40000000 og 0x20000000.
 *  Ellers på dage med (dag-i-året + id) % 7 = 0 efter klubtabellens stemning ([0xae2d14] + 6·klub + 4, s8): over 2 → ryddes ved rand(Pressure + 4) ≠ 0
 *  (0x40000000) / rand(Pressure) ≠ 0 (0x20000000); 1–2 → ryddes ved rand(Pressure [+4]) > rand(Ambition + 5); ellers ved rand(Pressure [+4]) >
 *  rand(Ambition + 25). 0x80000000: rand(Pressure) ≠ 0 og rand(15) = 0 → ryddes; ellers +0x3f > 2, dag-i-året % 10 + id = 0 (sic), +0x3d > 0 og
 *  rand(Pressure) ≠ 0 → ryddes. (0x5cf57c–0x5cf6d7 – +0x40-begivenhederne 0x10/0x1000/0x200 – er ikke porteret.) */
function saleUpsetDecay_5cf6dc(g: GameState, p: Player, c: CmContract, rand: (n: number) => number): void {
  const club = p.club;
  const pres = s8(sh(p, 'pressure')), amb = s8(sh(p, 'ambition'));
  const [doy] = doyOf(g.date);
  const tryClear = (bit: number, add: number) => {
    if (!club) { cmFlagClear(c, bit); return; }                                     // 0x5cf6e7 / 0x5cf7b1
    if ((doy + p.id) % 7 !== 0) return;                                             // 0x5cf70e / 0x5cf7d0
    const mood = s8(g.cmClubMood?.[club] ?? 0);
    if (mood > 2) { if (rand(pres + add) !== 0) cmFlagClear(c, bit); return; }
    const a = rand(s16(amb + (mood > 0 ? 5 : 0x19)));                               // 0x5cf752: movsx dx, +0x57
    const b = rand(pres + add);
    if (b > a) cmFlagClear(c, bit);
  };
  if (c.b45 & 0x40000000) tryClear(0x40000000, 4);
  if (c.b45 & 0x20000000) tryClear(0x20000000, 0);
  if (c.b45 & 0x80000000) {                                                         // 0x5cf862
    if (rand(pres) !== 0 && rand(15) === 0) { cmFlagClear(c, 0x80000000); return; }
    if (s8(c.b3f) > 2 && (doy % 10) + p.id === 0 && s8(c.b3d) > 0 && rand(pres) !== 0) cmFlagClear(c, 0x80000000);
  }
}

/** 0x5ce2d0 0x5d2d9f–0x5d2fb3: klagerne aftager (alle spillere med kontrakt i en klub, der når 0x5d2392 – efter R5; 0x5d2426's medie-
 *  historie/+0x40 og 0x5d29de–0x5d2d9b's +0x40-begivenheder og historier ligger før og rører ikke disse bit). P = Professionalism, L = Loyalty:
 *  0x200 rand(50 − P − L) = 0 → ryddes; 0x400 rand(40 − P − L); 0x80 rand(105 − P − L); 0x10000: +0x44 −5 og ryddes, når han er listet
 *  (0x544520(staff, 0)) – den anden vej `(+0x45 & 1) == 0x10000` er aldrig sand (sic); 0x800000: +0x44 −5, aftalt skifte (0x8cca10) → ryddes,
 *  ellers id % 14 = 0 og rand(Temperament + 5) = 0 → ryddes, ellers ryddes og +0x44 +15; 0x4000 rand(100 − P − L); 0x8000 ryddes, når
 *  0x8b4db0([0xde1f44], staff) = 0 (træningens poster med +7 > 50 – ikke porteret; vi sætter aldrig 0x8000). */
function grievDecay_5d2d9f(p: Player, c: CmContract, rand: (n: number) => number): void {
  const P = s8(sh(p, 'professionalism')), L = s8(sh(p, 'loyalty'));
  if (c.b45 & 0x200 && rand(50 - P - L) === 0) cmFlagClear(c, 0x200);
  if (c.b45 & 0x400 && rand(40 - P - L) === 0) cmFlagClear(c, 0x400);
  if (c.b45 & 0x80 && rand(105 - P - L) === 0) cmFlagClear(c, 0x80);
  if (c.b45 & 0x10000) {
    c.b44 = clamp100(s8(c.b44) - 5);
    if (listedOrRequest(p)) cmFlagClear(c, 0x10000);
  }
  if (c.b45 & 0x800000) {
    c.b44 = clamp100(s8(c.b44) - 5);
    if (p.contract?.futureClub) cmFlagClear(c, 0x800000);
    else if (p.id % 14 === 0 && rand(s8(sh(p, 'temperament')) + 5) === 0) cmFlagClear(c, 0x800000);
    else { cmFlagClear(c, 0x800000); c.b44 = clamp100(s8(c.b44) + 15); }
  }
  if (c.b45 & 0x4000 && rand(100 - P - L) === 0) cmFlagClear(c, 0x4000);
}

/** 0x5ce2d0 0x5d3786–0x5d38f4 (cmLate.ts registrerer sig – sim.ts importerer modulet) */
export const unfitHook: { f?: (g: GameState, p: Player, rand: (n: number) => number) => void } = {};
/** 0x5ce2d0 0x5d304e–0x5d3362 (cmHomesick.ts registrerer sig – sim.ts importerer modulet) */
export const homesickHook: { f?: (g: GameState, p: Player, c: CmContract, rand: (n: number) => number, age: number, mates: (club: number) => Player[]) => void } = {};

/** TRANSFER_MANAGER 0x8c1870/0x8c5cf0/0x8c5e40: spilleren er med i et bud/en handel – spillets åbne bud (*estimeret*) */
export function cmInDeal(g: GameState, p: Player): boolean {
  return g.offers.some((o) => o.player === p.id && (o.status === 'pending' || o.status === 'negotiating' || o.status === 'countered' || o.status === 'accepted'));
}

/** dato → [dag i året, år] (Date +0/+2) */
const doyOf = (iso: string): [number, number] => { const y = +iso.slice(0, 4); return [dayNum(iso.slice(0, 10)) - dayNum(`${y}-01-01`), y]; };
/** Date::days_between 0x54cdb0 (this − other) */
const daysBetween54cdb0 = (a: string, b: string) => dayNum(a.slice(0, 10)) - dayNum(b.slice(0, 10));

/** 0x5ce2d0's forlængelsesgren 0x5d188f–0x5d1eea (efter D): kræver CONTRACT_MANAGER's hukommelse (0x849ce0/0x866620/0x4cda70) – cmContractManager.ts
 *  registrerer køen og kører grenen for dagens spillere i dagens kontraktmanager (lige efter 0x5ce2d0, før 0x4c7ac0's tidspunkter) */
/** 0x5d0601–0x5d0b3d: mediets historier (cmStoriesGame.ts registrerer sig – sim.ts importerer modulet; kun spil med g.cmStories) */
export const storyHook: { f?: (g: GameState, p: Player, c: CmContract, rand: (n: number) => number, injury: number, inSeason: boolean) => void;
  /** (13/12) som f som en dags generator (yield i engangsopbygningerne af mediets/ønskelisternes hukommelse) */
  g?: (g: GameState, p: Player, c: CmContract, rand: (n: number) => number, injury: number, inSeason: boolean) => DayGen } = {};
export const contractExtHook: { queue?: (g: GameState, p: Player) => void } = {};
/** 0x4190d0 @0x4194d2–0x4194e0: efter 0x41a360 (for sent igen) mediets historie 0x72c1f0(staff, kontraktklub, 8, 0, 0), når den forsinkede har
 *  en kontraktklub (edi = 0x4cf5a0(staff)+4) og en spillerpost (+0x61) – cmStoriesGame.ts registrerer sig; kun spil med g.cmStories */
export const lateStoryHook: { f?: (g: GameState, p: Player, rand: (n: number) => number) => void } = {};

/** 0x5ce2d0's kontraktlængde-klager 0x5d1448–0x5d1fcf (efter R4): flag 1 (vil have ny kontrakt) og flag 2 (kontrakten er udløbet/for kort).
 *  A 0x5d1448 (uden flag 1): x = +0x44 + 10·(moral − 10) < 25 (eller landsholdsspiller: staff +0x24 – 0 hos os, som i cmSlMem) og rand(50) = 0 →
 *    flag 1 efter 0x545e90 (klubbens omdømme – ikke porteret) og videre til 0x5d2392 (alle grene).
 *  B 0x5d15b5 (med flag 1): rand(50) = 0 eller over 31 år → flag 1 ryddes efter 0x545e90 (ikke porteret) og videre til 0x5d2392.
 *  C 0x5d16e8: flag 2 og under 60 dage siden kontraktens start (+0x25) → flag 2 ryddes.
 *  D 0x5d1713: spilstarten + 2·Loyalty + 5 dage og starten + 20·Loyalty + 250 dage er passeret, intet flag 1, ikke listet, trupstatus ≠ 7,
 *    rand(50) = 0, ingen skade med +0x2c > 60, intet aftalt skifte (0x8cca10) og ingen handel (0x8c1870) → forlængelsen 0x5d188f
 *    (cmContractManager.ts contractExt_5d188f via contractExtHook) og videre til 0x5d2392.
 *  E 0x5d1eef: kontrakten er udløbet (type 1), ingen leje (0x4cf6d0), ingen bud/handel (0x8c5cf0/0x8c5e40/0x8c1870): n = (år − udløbsår)·365 −
 *    udløbsdag + dag i året; n > rand(100) → flag 2 (0x867700, hvis det ikke er sat) og +0x44 += s8(−n). Ellers 0x5d1fd4's flag 0x100
 *    (udlandet – ikke porteret). */
/** 0x545e90(klub, staff): klubbens tiltrækning for spilleren (s16). Uden division (+0x57) klubbens omdømme +0x80; divisionen ikke indlæst
 *  eller 500·divisionens omdømme (+0x69) ≤ klubbens → omdømmet ±500 for spillerens yndlings-/uvenklub (+0x65 +4..+0xc/+0x10..+0x18). Ellers
 *  (uden række i tabellen 0) f = T[(placering − 1)·20/hold] (T 0x9b59c0: 2,1 … 0,9 – point pr. kamp), under 20 kampe vægtet med sidste sæsons
 *  plads i samme division (+0x5b/+0x5f, ellers 1,3): ((20 − k)·L + k·f)·0,05; spilleren i klubben: f = (PlayerStats 0x7c1e30(6, 0x14, f) + f)·0,5
 *  og ±500; v = klem(f·14 − 18, 0, 10); trunc(((10 − v)·omdømme + v·s16(500·divisionens))·0,1) + bonus. */
export function clubPull_545e90(g: GameState, club: number, p: Player | null): number {
  const c = g.clubs[club];
  if (!c) return 0;
  const rep = s16(clubRepMem(g, club));
  const divRep = clubDivRep(g, club);
  if (divRep === null) return rep;                                              // 0x545ea4
  const rel = p?.cmRel;
  const bonus = !p || p.club !== club ? 0 : rel && (rel[0] === club || rel[1] === club || rel[2] === club) ? 500
    : rel && (rel[3] === club || rel[4] === club || rel[5] === club) ? -500 : 0;
  const comp = g.comps[c.league];
  const loaded = !!comp && comp.type === 'league' && !g.leagues[c.league]?.hidden;
  if (!loaded || 500 * s16(divRep) <= rep) return s16(rep + bonus);           // 0x546116
  const rows = sortTable(comp.table);
  const i = rows.findIndex((r) => r.club === club);
  if (i < 0) return 0;
  const teams = comp.clubs.length;
  const played = rows[i].p;
  const pos = rows.some((r) => r.p > 0) ? i + 1 : 0;                            // +0x73 = 0 før første kamp
  const idx = (k: number) => (k < 0 ? 0 : k > 19 ? 19 : k);
  let e = pos - 1;
  if (teams !== 0 && teams !== 20) e = Math.trunc((e * 20) / teams);
  let f = T9b59c0[idx(e)];
  if (played < 20) {
    const st = g.cmClubStat?.[club];
    const cid = +(c.league.match(/(\d+)$/)?.[1] ?? NaN);
    let L = 1.3;
    if (st && st.length > 3 && st[2] === cid) {
      const lp = s8(st[3] ?? 0);
      if (teams !== 0 && teams !== 20) L = T9b59c0[idx(Math.trunc((20 * lp - 20) / teams))];
      else if (lp > 0 && lp < 21) L = T9b59c0[lp - 1];
    }
    f = ((20 - played) * L + played * f) * 0.05;
  }
  if (p && p.club === club) f = (statAvg(p, 6, 0x14, Math.fround(f)) + f) * 0.5;
  let v = f * 14 - 18;
  if (!(v >= 0)) v = 0; else if (v > 10) v = 10;
  return s16(Math.trunc(((10 - v) * rep + s16(500 * s16(divRep)) * v) * 0.1) + bonus);
}
/** 0x5d11aa–0x5d12f6: spilleren uden trupstatus (0) mister +0x44 −20 pr. dag, når managerens ankomst (+0x3e) ligger mindst
 *  ftol(min(min(r^6, 6)·50 + 10, 120) + id % 33) dage tilbage; r = klubbens omdømme +0x80 / max(1, spillerens nuværende omdømme +0xb). */
export function squadSt0Wait_5d11aa(g: GameState, p: Player, c: CmContract, club: number): void {
  const mid = g.clubs[club]?.manager ?? 0;
  const joined = mid === -1 ? g.manager?.cmJoined : g.staff[mid]?.cmJoined;
  const rep = Math.max(1, s16(curRep(p)));
  let f = Math.pow(s16(clubRepMem(g, club)) / rep, 6);
  if (!(f < 6)) f = 6;
  f = f * 50 + 10;
  if (!(f < 120)) f = 120;
  const n = Math.trunc((p.id % 33) + f);
  const since = joined ? Math.round((Date.parse(g.date.slice(0, 10)) - Date.parse(joined.slice(0, 10))) / 86400000) : 0x7fff;
  if (!(since >= n)) return;
  c.b44 = clamp100(s8(c.b44) - 20);
  if (humanClub0(g, club)) assuranceNews_4d9840(g, p, c, club);
}

/** 0x4d9840 (this = kontrakterne [0xae1050]; kontrakten): NewsItem 0xbc1 til klubben (0x7861e0 – kun menneskets manager får den). Intet,
 *  når spilleren er i en handel (0x8c1870) eller forhandling (0x8c5cf0(s, 0, 0)/0x8c5e40(s, 0) – findes ikke i spillets model, som
 *  cmSquadPlanGame's deal1/deal2), eller hans kontrakt [0xae1080] +0x35 & 0x3f = 5 (ikke i spillets model). Pladserne: 0 klubben, 2 staff,
 *  3–5 navnene, 6/7 = 0 (svaret: Respond 0x8f66d0 → Set Staff Transfer Status, cmAssureAnswer i cmTransferList.ts), 8/9 kontraktens +0x4e
 *  (params f8/f9), 0xb staff +0x18.
 *  Teksten 0x4d9a90 (common.tsx; plads 6 = 0 → kun første afsnit): overskriften 0x9ad8b8 "<navn, format 5> seeks assurances", brødteksten 0x9ae604
 *  "<navn, format 1> is seeking immediate assurances regarding his future." (links 0x7d5 klubben, 0x7d7 spilleren). Ingen tilfældige tal. */
function assuranceNews_4d9840(g: GameState, p: Player, c: CmContract, club: number): void {
  if (cmInDeal(g, p)) return;
  const f = s8((c.b4e ?? (p.listed ? 1 : 0) | (p.loanListed ? 2 : 0)) & 0xff);
  asOwner(club, () => addNews({ cat: 'general', key: 'cm.assure', params: { player: `${p.first} ${p.last}`.trim(), last: p.last || p.first,
    club, f8: f, f9: f }, link: { kind: 'player', id: p.id } }));
}

/** 0x9b59c0: point pr. kamp efter tabelplads (20-holds skala) */
const T9b59c0 = [2.1, 2.025, 1.95, 1.85, 1.75, 1.65, 1.55, 1.45, 1.4, 1.35, 1.35, 1.3, 1.25, 1.2, 1.15, 1.1, 1.05, 1.0, 0.95, 0.9];

function contractLengthDay(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, age: number, w2c: number | null): void {
  const k = p.contract!;
  const loy = s8(sh(p, 'loyalty'));
  const start = k.cmStart ?? p.joined ?? p.cmJoined;
  // A / B
  const mor = s8(Math.round(p.morale ?? 10));
  if (!(c.b45 & 1)) {
    const x = s8(c.b44) + 10 * (mor - 10);
    if (x < 25 && rand(50) === 0) {                                             // 0x5d1483
      let n = start ? daysBetween54cdb0(g.date, start) : 0;
      if (n < 0) return;
      if (n > 650) n = 650;                                                     // (landsholdsbonussen 0x5d14db: staff +0x24 – 0 hos os)
      if (n < 250) return;
      let v = curRep(p) + 2 * (n - 25 * (mor + 2 * loy + 22));
      if (v > 9000) v = 9000;
      if (v <= s16(clubRepMem(g, p.club)) || v <= clubPull_545e90(g, p.club, p) || age >= 31) return;
      c.b44 = clamp100(s8(c.b44) - 50);
      cmFlagSet(c, 1);
      cmFlagClear(c, 2);
      return;
    }
  } else if (rand(50) === 0 || age > 31) {                                     // 0x5d15cd
    let n = start ? daysBetween54cdb0(g.date, start) : 0;
    if (n < 0) n = 0; else if (n > 650) n = 650;
    let v = curRep(p) + 2 * (n - 25 * (mor + 2 * loy + 22));
    if (age > 31) v += 150 * (31 - age);
    const pull = clubPull_545e90(g, p.club, p);
    if (rand(400) + v + 200 < pull) { c.b44 = clamp100(s8(c.b44) + 50); cmFlagClear(c, 1); }
    return;
  }
  // C
  if (c.b45 & 2 && start && daysBetween54cdb0(g.date, start) < 60) { cmFlagClear(c, 2); return; }
  // D
  {
    const t = dayNum(g.date);
    const d1 = dayNum((g.cmFitStart ?? g.date).slice(0, 10)) + s16(2 * loy + 5);
    const d2 = start ? dayNum(start.slice(0, 10)) + s16(20 * loy + 250) : Infinity;
    if (d1 < t && d2 < t && !(c.b45 & 1) && !listedOrRequest(p) && statusCode(p) !== 7 && rand(50) === 0 && !(w2c !== null && s16(w2c) > 60)
      && !k.futureClub && !cmInDeal(g, p)) { contractExtHook.queue?.(g, p); return; }
  }
  // E
  if ((k.cmType ?? 2) !== 1 || p.loan || cmInDeal(g, p)) { abroadOrRelations_5d1fd4(g, p, c, rand, age); return; }
  const [ed, ey] = doyOf(k.expires), [td, ty] = doyOf(g.date);
  const n = (ty - ey) * 365 - ed + td;
  if (n <= rand(100)) return;
  if (!(c.b45 & 2)) cmFlagSet(c, 2);
  c.b44 = clamp100(s8(-n) + s8(c.b44));
}

/** staff +0x65's tre pladser fra `at` (cmRelations.ts – ingen import: cmRelations importerer denne fil) */
const rel3 = (p: Player, at: number) => (p.cmRel ? p.cmRel.slice(at, at + 3) : [0, 0, 0]);
/** personen bag en forholdsnøgle (cmRelations.personKey): spiller-id eller stabens databasens id (ellers 1e9 + id) */
function relPerson(g: GameState, key: number): { club: number; main: number; b4e: number } | null {
  if (!key) return null;
  const pl = g.players[key];
  if (pl && key < 1_000_000_000) return { club: pl.club, main: pl.loan?.from ?? pl.club, b4e: pl.cmContract?.b4e ?? 0 };
  const s = Object.values(g.staff).find((x) => (x.cmId ?? 1_000_000_000 + x.id) === key);
  return s ? { club: s.club, main: s.club, b4e: 0 } : null;
}

/** 0x5ce2d0 0x5d1fd4–0x5d28f3 (kontrakten er ikke udløbet, en leje eller en handel – E's andre gren):
 *  0x5d1fd4 (vil til udlandet, flag 0x100): uden 0x100, Loyalty < 17, over 25 år (32+: ikke i sit eget land), ingen handel (0x8c1870), verdens-
 *  omdømme > 4250, rand(2000) + klubbens omdømme · 0,5 < nuværende omdømme, rand(1000) + klubbens · 0,25 < verdens og rand(50) = 0 → 0x5d20d5's
 *  beregning (abroad_5d20d5) og ved et ja +0x44 −20 og flag 0x100; grenen ender i 0x5d2392 uden forholdsblokken.
 *  Ellers 0x5d24e7 (forholdene): rand(50) = 0 og rand(Professionalism²) = 0 → klubben er yndlingsklub (0x547d60) +rand(100), uvenklub (0x547d30)
 *  +rand(−100) og flag 0x40 under −50; han kan lide manageren (0x547810) +rand(75), ikke (0x547840) +rand(−75) og flag 8 under −50; n uvenner i
 *  klubben (0x547c90) +rand(−25n), og for hver uven med kontrakt i klubben (0x4cf5a0), der er listet (0x544520: +0x4e & 9), +rand(Loyalty + 10)
 *  (over 50: ikke længere utilfreds), derefter flag 0x40 under −50; m venner i klubben (0x547ce0) +rand(25m). Intet af det utilfredse → flag 0x40
 *  og 8 ryddes (0x8674e0). */
/** 0x5ce2d0 0x5d20d5–0x5d238e (vil til udlandet): D = dage i klubben (staff +0x3e/+0x40 → i dag, 365 pr. år), eller dage på kontrakten (+0x25/+0x27),
 *  hvis de er færre end rand(150) + 250; L = dage tilbage (+0x2d/+0x2f). I udlandet (0x53d980(staff, klubbens land, 1)) med L < 300: D += L + 400,
 *  ellers L > 600: D += (600 − L)·10. Grænsen T = ftol(66·Loyalty + 2200 − nuværende omdømme · 2/15 + a² − b²), a = (id + [0xdd7120]) % 31,
 *  b = (…) % 26 (_CIpow 0x945ff0, eksponent 2,0); yndlingsklub (0x547d60): T = ftol(((id % 6)·5/9 + 1,25)·T) og med L > 300 igen med id % 7;
 *  klubtabellens stemning ([0xae2d14] + 6·klub + 4) ≥ 0: T += (Loyalty + 30)·(stemning + 1); næste sæsons Europa (+0) eller club +0x1db ≠ −1:
 *  T += 50·(Loyalty + 10); i udlandet: T = ftol((0,75 − ((id + klub) % 11)·0,05)·T). D > 700 og D ≥ T → +0x44 −20 (±100) og flag 0x100 (0x867700). */
/** 0x53d980 (cmPermit.ts cmForeignIn) og club +0x1db (cmFitnessGame.ts cmClubEuro) – registreres af modulerne (uden importcirkel) */
export function setAbroadHook(h: { foreignIn?: (g: GameState, p: Player, nation: number | undefined) => boolean; clubEuro?: (g: GameState, club: number) => number }): void {
  Object.assign(abroadHookFn, h);   // en hoistet funktion som holder: modulerne registrerer sig, før denne fil er færdigevalueret (importcirkel)
}
function abroadHookFn(): void { /* holder */ }
const abroadHook = abroadHookFn as unknown as { foreignIn: (g: GameState, p: Player, nation: number | undefined) => boolean; clubEuro: (g: GameState, club: number) => number };
function abroad_5d20d5(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, loy: number, curR: number): void {
  const club = p.club, cl = g.clubs[club];
  const doy = (iso: string): [number, number] => { const y = +iso.slice(0, 4); return [dayNum(iso.slice(0, 10)) - dayNum(`${y}-01-01`), y]; };
  const [D, Y] = doy(g.date);
  const sinceOf = (iso: string | undefined) => { const [d, y] = iso ? doy(iso) : [0, 0]; return 365 * ((Y & 0xffff) - (y & 0xffff)) - s16(d) + D; };
  let edi = sinceOf(staffJoined(p) ?? g.date);
  const esi0 = sinceOf(p.contract?.cmStart ?? p.joined ?? p.cmJoined);
  if (esi0 < rand(150) + 250) edi = esi0;
  const [ed, ey] = p.contract?.expires ? doy(p.contract.expires) : [0, 0];
  const left = 365 * ((ey & 0xffff) - (Y & 0xffff)) - D + s16(ed);
  const abroad = abroadHook.foreignIn(g, p, cl?.nation);
  if (abroad && left < 300) edi = edi + left + 400;
  else if (left > 600) edi += (600 - left) * 10;
  const id = p.id;
  const k = (id + (g.seed ?? 0)) | 0, a = k % 31, b = k % 26;
  let ebx = Math.trunc(66 * loy + 2200 - s16(curR) * 0.13333333333333333 + a * a - b * b);
  if (rel3(p, 0).includes(club) && club) {
    ebx = Math.trunc(((id % 6) * 0.5555555555555556 + 1.25) * ebx);
    if (left > 300) ebx = Math.trunc(((id % 7) * 0.5555555555555556 + 1.25) * ebx);
  }
  const mood = s8(g.cmClubMood?.[club] ?? 0);   // som 0x5d0e2x (linje ~910): ikke beregnet = 0
  if (mood >= 0) ebx += (loy + 30) * (mood + 1);
  if ((g.cmEuroQ?.[club] ?? -1) !== -1 || abroadHook.clubEuro(g, club) !== -1) ebx += 50 * (loy + 10);
  if (abroad) ebx = Math.trunc((0.75 - ((id + club) % 11) * 0.05) * ebx);
  if (edi > 700 && edi >= ebx) { c.b44 = clamp100(s8(c.b44) - 20); cmFlagSet(c, 0x100); }
}

function abroadOrRelations_5d1fd4(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, age: number): void {
  const club = p.club;
  const cl = g.clubs[club];
  const loy = s8(sh(p, 'loyalty'));
  const rep = p.cmRepMem ?? p.cmRep;
  const curR = rep ? Math.round(rep[1] * 50) : curRep(p), worldR = rep ? Math.round(rep[2] * 50) : curRep(p);
  const gates = !(c.b45 & 0x100) && loy < 17 && age > 25 && !(age >= 32 && cl?.nation === p.nation) && !cmInDeal(g, p) && s16(worldR) > 0x109a
    && rand(2000) + s16(clubRepMem(g, club)) * 0.5 < s16(curR)
    && rand(1000) + s16(clubRepMem(g, club)) * 0.25 < s16(worldR)
    && rand(50) === 0;
  if (gates) { if (g.cmGrievDecay === 1) abroad_5d20d5(g, p, c, rand, loy, curR); return; }
  // 0x5d24e7
  if (!cl) return;
  if (rand(50) !== 0) return;
  const prof = s8(sh(p, 'professionalism'));
  if (rand(prof * prof) !== 0) return;
  const add = (n: number) => { c.b44 = clamp100(s8(c.b44) + s8(rand(n))); };
  let bad = false;
  const has = (at: number, x: number) => !!x && rel3(p, at).includes(x);
  if (has(0, club)) add(100);
  else if (has(3, club)) { add(-100); if (s8(c.b44) < -50) cmFlagSet(c, 0x40); bad = true; }
  const mg = cl.manager !== undefined && cl.manager >= 0 ? g.staff[cl.manager] : undefined;
  const mk = mg ? mg.cmId ?? 1_000_000_000 + mg.id : 0;
  if (has(6, mk)) add(75);
  else if (has(9, mk)) { add(-75); if (s8(c.b44) < -50) cmFlagSet(c, 8); bad = true; }
  const dis = rel3(p, 9).map((k) => relPerson(g, k));
  const n = dis.filter((x) => x && x.club === club).length;
  if (n) {
    add(-25 * n);
    bad = true;
    for (const x of dis) if (x && x.main === club && x.b4e & 9) { add(loy + 10); if (s8(c.b44) > 50) bad = false; }
    if (s8(c.b44) < -50) cmFlagSet(c, 0x40);
  }
  const fav = rel3(p, 6).map((k) => relPerson(g, k)).filter((x) => x && x.club === club).length;
  if (fav) add(25 * fav);
  if (!bad) { cmFlagClear(c, 0x40); cmFlagClear(c, 8); }
}

/** 0x5cccd0's klubtabel (ugentlig) og 0x5ce2d0 for alle spillere med kontrakt – hver dag (sim.ts newDay). Spillere i en klub i en aktiv liga
 *  (eller med verdensomdømme ≥ 4750) hver dag, de øvrige på dag id % 365, +120 og +240 (0x5ce412–0x5ce496). Egen talrække pr. spiller og dag. */
export function cmContractDaily(g: GameState, squadOf: (club: number) => Player[]): void { drain(cmContractDailyGen(g, squadOf)); }
// Mellem to tilbud fra historierne ændrer kontraktløkken kun den behandlede spillers kontrakt
// og eventuelt holdkammeraternes (admiredOf kan oprette en kontrakt). Lejespillerens hovedkontrakt
// ligger hos moderklubben. Et nyt gennemløb får sit eget sæt, som aldrig er aktivt under et yield.
type ContractSweep = { g: GameState; touched: Set<number>; player?: Player };
let sweep: ContractSweep | undefined;
export const contractSweep = (g: GameState) => sweep?.g === g ? sweep : undefined;
/** cmContractDaily som en dags generator (dayProgress.ts): yield for hver 256. spiller – samme rækkefølge og tal */
export function* cmContractDailyGen(g: GameState, squadOf: (club: number) => Player[]): DayGen {
  if (!cmMediaOn(g)) return;
  const d = new Date(`${g.date}T00:00:00Z`), y = d.getUTCFullYear();
  const doy = Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000);
  if (doy % 7 === 0 || !g.cmClubUnhappy) { clubGrievanceCounts(g, squadOf); yield; }
  const current = { g, touched: new Set<number>() };
  yield* inScope(() => {
    const prev = sweep;
    sweep = current;
    return () => { sweep = prev; };
  }, contractPlayersGen(g, doy, current));
}

function* contractPlayersGen(g: GameState, doy: number, current: ContractSweep): DayGen {
  const day = dayNum(g.date);
  let k = 0;
  // (9/12, "ContinueStalled: contracts 2001-09-01 70s" – Android) løkken (med 0x5cf57c's historier/tilbud, cmStoriesGame → 0x842c00) er dagens
  // længste stræk uden fremdrift (~1,5–2,8 s på en Mac hver dag): bjælken rykker, og hængevagten ser liv (dayBeat rører ikke spillet)
  const all = Object.values(g.players);
  // 0x5ce311 (Bosman): [esp+0x70] = 0 ved kaldets start; 0x548da0's klubpladser +0xd7 (holdkammeraterne efter id – admiredOf filtrerer klubben igen)
  const M = { v: 0 };
  let byClub: Map<number, Player[]> | null = null;
  const mates = (club: number): Player[] => {
    if (!byClub) {
      byClub = new Map();
      for (const q of all) if (q.club && !q.loan && !q.virtual && !q.regen) { const l = byClub.get(q.club); if (l) l.push(q); else byClub.set(q.club, [q]); }
      for (const l of byClub.values()) l.sort((a, b) => a.id - b.id);
    }
    return byClub.get(club) ?? [];
  };
  for (const p of all) {
    if ((++k & 63) === 0) { dayBeat(DAY_AT.contracts, DAY_AT.staff, k, all.length); yield; }
    if (cmGenerated(g, p) || !p.club || !p.contract) continue;                       // 0x5ce306: staffposterne 0..[0xae2364]
    const c = p.cmContract; if (!c) continue;
    const cl = g.clubs[p.club];
    const active = !!cl?.league && !g.leagues[cl.league]?.hidden;
    const a = p.id % 365, b = (a + 120) % 365, e = (b + 120) % 365;
    if (!active && doy !== a && doy !== b && doy !== e && Math.round((p.cmRepMem ?? p.cmRep ?? [0, p.rep * 2, 0])[1] * 50) < 4750) continue;
    const rand = cmRand(g.seed, p.id, day, 0x5ce2d0);
    current.player = p;
    current.touched.add(p.club);
    if (p.loan) current.touched.add(p.loan.from);
    if (!STAFF_STATE_OFF) staffStateDay(g, p, c, rand, M, mates);                                // 0x5ce4b6–0x5cf481 kommer før kontraktdelen 0x5cf57c
    if (!MORALE_OFF) moraleDay(g, p, rand);                                             // 0x5cf4c8–0x5cf578
    yield* withFlagCtxGen(g, p, rand, () => contractDayPlayerGen(g, p, c, rand, mates));
  }
}

// ---------------------------------------------------------------- moralen (spillerposten +0x45) – runde 10A

/** målinger (scripts): hver moralændring af 0x544710 (cmAdjustMorale) og kamprapportens (cmApplyPost) – før/efter */
export const moraleTap: { f?: (p: Player, before: number, after: number, src: 'adj' | 'post') => void } = {};
/** MORALE_OFF: til målinger – den daglige moral (0x5cf4c8) slået fra (spillets egen glidning mod 13 bruges så heller ikke) */
export let MORALE_OFF = false;
export const setMoraleOff = (v: boolean) => { MORALE_OFF = v; };

/** staff_adjust_morale 0x544710(staff, d, flag): m = spillerposten +0x45; d > 0 og m + d > 10: rand(21) < m + d → m + rand(d + 1), ellers m + d;
 *  d < 0 og m + d < 10: rand(trunc((Influence +0x2f + Pressure + Determination)/3)) > m + d → m + rand(d − 1), ellers m + d; 1..20; flag og d > 0 med
 *  kontraktklager (+0x45 ≠ 0): aldrig over m. Returnerer, om moralen ændrede sig. */
export function cmAdjustMorale(p: Player, d: number, flag: boolean, rand: (n: number) => number): boolean {
  d = s8(d);
  if (!d) return false;
  const m = s8(Math.round(p.morale ?? 10));
  let v: number;
  if (d > 0 && m + d > 10) v = rand(0x15) < m + d ? s8(rand(d + 1) + m) : s8(m + d);
  else if (d < 0 && m + d < 10) {
    const k = Math.trunc((s8(sh(p, 'influence')) + s8(sh(p, 'pressure')) + s8(sh(p, 'determination'))) / 3);
    v = rand(k) > m + d ? s8(rand(d - 1) + m) : s8(m + d);
  } else v = s8(m + d);
  v = v < 1 ? 1 : v > 0x14 ? 0x14 : v;
  if (flag && d > 0 && (contractAtClub(p, p.club)?.b45 ?? 0) !== 0 && v >= m) v = m;   // 0x5447dc: 0x4cf5f0(staff, +0x39)
  moraleTap.f?.(p, m, v, 'adj');
  p.morale = v;
  return v !== m;
}

/** game_spread_squad_morale_by_leadership 0x5ce0b0 (dagligt efter 0x5ce2d0, 0x5cd9f6): for hver klub (ikke landshold, 0x53b900) med rand(7) = 0:
 *  over truppens pladser (+0xd7) – databasens spillere (id < [0xae2364]) i klubben med spillerpost: I = Σ Influence (+0x2f), S = Σ kontrakt
 *  +0x44·Influence (kun med kontrakt), n = antal; n < 16 → I += 10·(16 − n). I ≠ 0: for hver (kontrakt +0x44 eller 0): r = u8(rand(trunc(2S/
 *  (Influence + I))) + rand(trunc(+0x44/12))); r < 0 og rand(r) < rand(−5) → 0x544710(staff, −1, 1); r > 0 og rand(r) > rand(5) → (+1, 1). */
export function cmSquadMoraleDaily(g: GameState, squadOf: (club: number) => Player[]): void {
  if (!cmMediaOn(g) || MORALE_OFF) return;
  const day = dayNum(g.date);
  for (const cl of Object.values(g.clubs)) {
    if (!cl) continue;
    const rand = cmRand(g.seed, cl.id, day, 0x5ce0b0);
    if (rand(7) !== 0) continue;
    const ps = moraleSquadInputs(g, squadOf(cl.id), cl.id);
    let I = 0, S = 0, n = 0;
    for (const x of ps) { if (!x.con) continue; I += x.inf; S += x.b44 * x.inf; n++; }
    if (n < 16) I += 10 * (16 - n);
    if (!I) continue;
    for (const x of ps) {
      const d = squadMoraleStep(rand, S, I, x.inf, x.b44);
      if (d) cmAdjustMorale(x.p, d, true, rand);
    }
  }
}

/** 0x5ce10e–0x5ce29a for én klub (efter rand(7) = 0): truppens spillere ps (databasens, i klubben, med spillerpost) – eksporteret til
 *  exact-phase' moraleAdapters (billede → Player, oraklets rand-strøm) */
export function cmSquadMoraleClub(ps: Player[], rand: (n: number) => number): void {
  let I = 0, S = 0, n = 0;
  for (const p of ps) { const c = p.contract ? p.cmContract : undefined; if (!c) continue; const inf = s8(sh(p, 'influence')); I += inf; S += s8(c.b44) * inf; n++; }
  if (n < 16) I += 10 * (16 - n);
  if (!I) return;
  for (const p of ps) {
    const b44 = s8((p.contract ? p.cmContract?.b44 : 0) ?? 0);
    const inf = s8(sh(p, 'influence'));
    const d = squadMoraleStep(rand, S, I, inf, b44);
    if (d) cmAdjustMorale(p, d, true, rand);
  }
}

/** 0x5ce0b0's inddata pr. plads: spilleren, om kontrakten 0x4cf5f0(staff, klub) findes (con), dens +0x44 (ellers 0) og Influence (+0x2f) */
export function moraleSquadInputs(g: GameState, sq: Player[], club: number, old = false): { p: Player; con: boolean; b44: number; inf: number }[] {
  return sq.filter((p) => !cmGenerated(g, p)).slice(0, 50).map((p) => {   // 0x5ce124: id < [0xae2364]
    if (old) { const c = p.contract ? p.cmContract : undefined; return { p, con: !!c, b44: s8(c?.b44 ?? 0), inf: s8(sh(p, 'influence')) }; }
    const c = contractAtClub(p, club);
    return { p, con: c !== undefined, b44: s8(c?.b44 ?? 0), inf: s8(sh(p, 'influence')) };
  });
}

/** 0x4cf5f0(staff, klub) for moralen uden at oprette noget: hovedkontrakten (rækken +0) skal findes; i lejeklubben er det lejekontrakten (rækken +4 –
 *  Player.loan.cmK; 0x85e590 lavede den med +0x44 = +0x45 = 0, så en endnu ikke materialiseret cmK læses som nuller), ellers hovedkontrakten.
 *  Tidligere læste 0x5ce0b0 og 0x544710 hovedkontrakten også for de lejede (oraklet 14/7-01: 17 af 42 lejede med en anden +0x44). */
function contractAtClub(p: Player, club: number | undefined): { b44: number; b45: number } | undefined {
  if (!p.contract) return undefined;
  if (p.loan && club !== undefined && p.loan.from !== club) return p.loan.cmK ?? { b44: 0, b45: 0 };
  return p.cmContract ?? undefined;
}

/** 0x5ce1fd–0x5ce27b for én spiller: r = s8(rand(trunc(2S/(Influence + I))) + rand(trunc(+0x44/12))) – 0x5ce216–0x5ce22d er +0x44 · 0x2aaaaaab
 *  med sar edx, 1, altså division med 12 (ikke 6); r < 0 og rand(r) < rand(−5) → −1, r > 0 og rand(r) > rand(5) → +1, ellers 0 */
export function squadMoraleStep(rand: (n: number) => number, S: number, I: number, inf: number, b44: number): number {
  const r = s8(rand(Math.trunc((2 * S) / (inf + I))) + rand(Math.trunc(b44 / 12)));
  if (r < 0) return rand(r) < rand(-5) ? -1 : 0;
  if (r > 0) return rand(r) > rand(5) ? 1 : 0;
  return 0;
}

/** 0x5ce2d0 0x5cf4c8–0x5cf578: rand(10) = 0 → målet bl = 10, i en liga med tabel og under 10 kampe (Comp_Stats +4) 10 + rand(10 − kampe);
 *  +3 hvis klubben har spilleren blandt sine yndlingspersoner (club +0x9b/+0x9f/+0xa3, 0x547790), −3 blandt de uønskede (+0xa7/+0xab/+0xaf,
 *  0x5477d0 – Club.cmPrefs, databasens club.dat +155..+175); moralen ≠ bl → 0x544710(staff, trunc((m + bl)/2) − m, 1) */
function moraleDay(g: GameState, p: Player, rand: (n: number) => number): void {
  if (rand(0xa) !== 0) return;
  let bl = 10;
  const lg = p.club ? g.comps[g.clubs[p.club]?.league ?? ''] : undefined;
  const row = lg?.type === 'league' ? lg.table.find((r) => r.club === p.club) : undefined;
  if (row && (row.p & 0xff) < bl) bl = s8(rand(10 - (row.p & 0xff)) + 10);
  // 0x5cf52e/0x5cf541: klubbens personer club +0x9b.. (+3) / +0xa7.. (−3) – databasens club.dat +155..+175 (cmRelations.ts)
  const cp = p.club ? g.clubs[p.club]?.cmPrefs : undefined;
  if (cp && (cp[0] === p.id || cp[1] === p.id || cp[2] === p.id)) bl = s8(bl + 3);
  else if (cp && (cp[3] === p.id || cp[4] === p.id || cp[5] === p.id)) bl = s8(bl - 3);
  const m = s8(Math.round(p.morale ?? 10));
  if (m !== bl) cmAdjustMorale(p, s8(Math.trunc((m + bl) / 2) - m), true, rand);
}

// ---------------------------------------------------------------- staffposten [0xae2d0c] + 79·id + 0xa ("indkøringsbyten")
//
// Én byte pr. person (0..255, i hukommelsen u8), som sub_6ec010 trækker fra kamp-CA'en (og > 8 med Professionalism < 15 svækker 6 kampfloats).
// Skrivere (afkodet 12/11-2026, runde 9 – notes/staff-state.md):
//   0x828110 (spilstarten, 0x828548–0x8286aa)  nyankomne: 26/21 − Adaptability/2 − rand(Adaptability/2), højst CA·0,15
//   0x5ce2d0 (dagligt, 0x5ce4b6–0x5cf481)      klager, træthed, unge, roller → + rand(…); henfaldet 0x5cf41a
//   0x62c680 (0x62ca1f, konditionsmodulet)     pr. feriedag rand(Professionalism/3 + 2) = 0 → +1 (< 50) – cmFitness.ts
//   0x62d250 (0x62d705, ny skade)              pr. skadedag rand(5·Natural Fitness + 12) = 0 → +1 (< 100) – cmFitness.ts
//   0x8c9720 (klubskiftet, 0x8ca549–0x8ca618)  rand(20 − Adaptability) + rand(20 − Influence) + rand(omdømmeforskel/(20·Pressure)), ganget med
//                                              1,5 − 0,1·sprogets flydenhed 0x7c6830 (runde 10A – cmStaffStateMove, kaldt af setClub)
// Ikke porteret: 0x41a360 (AWOL, +rand(10)), 0x736c00 (mediehistorier, = 0) og disciplinen 0x5a5980 (bøder).

/** TRANSFER_MANAGER::move_player_to_club 0x8c9720 for en spiller med spillerpost (0x8ca23e) i et spil i gang (ikke spilstartens fordeling):
 *  klubbernes omdømme +0x80 (0x8ca28d–0x8ca334: ny klub + trunc(verdensomdømme +0xd/100), højst 10000; den gamle − trunc(+0xd/100)), så
 *  staffState (0x8ca3f8–0x8ca618): forskel = max(ny klubs +0x80 − gamle klubs +0x80 (uden gammel klub: postens hjemmeomdømme +0xb), 0);
 *  bl = u8(rand(20 − Adaptability) + rand(20 − Influence +0x2f) + rand(s16(forskel)/max(20·Pressure, 1))), ftol(bl·(1,5 − 0,1·0x7c6830(spiller,
 *  ny klub, klubbens sprog +0x77))) som byte, højst 100, lagt til byten (u8). */
export function cmStaffStateMove(g: GameState, p: Player, from: number, to: number): void {
  if (!cmBodyOn(g) || g.cmFitStart === undefined || !to) return;
  // 0x8ca0a4–0x8ca106 er skiftets "forlad den gamle klub": staff +0x39 er her stadig den GAMLE klub (i den almindelige vej skriver 0x8c9720 ikke
  // +0x39 – kun lejevejene 0x8c9e55/0x8c9ecc/0x8c9f28; 0x53c190(+0x39, staff, 0, 1, 0) @0x8ca106 fjerner ham fra den, før 0x53bd10(ny klub, …)
  // @0x8ca12f lægger ham i den nye): har han en klub, sættes DENS trupplan-tæller +8 = 100 (Shortlist_Manager [+0xdc] + 9·klub @0x8ca0ce),
  // medmindre 0x5444a0 (kontrakten +0x4e & 1 – den nye kontrakt er ikke transferlistet). Køberens tæller sættes af 0x843e10 mode 2 @0x84418d
  // (målet bliver pladsens indehaver – cmShortlistGame.ts cmSlMoved). Oraklet (aug–okt, Premier + First Division): hver afgang (50/50) og hver
  // ankomst (116/116) giver klubben +8 = 100. Før satte vi den nye klubs tæller her (og i cmMovedToClub) og aldrig sælgerens – sælgerne planlagde
  // derfor for sjældent igen (0x83a730 → 0x83b6e0/0x83f3a0: færre nye mål og købsbud aug–okt). En udlejet, der sælges: moderklubben (cmLeaveFrom).
  const old = LEAVE_FROM.get(p) ?? from;
  LEAVE_FROM.delete(p);
  if (old) cmPlanKick(g, old);
  // 0x8ca23e: kun spillerposten (+0x61) – en regen med PLAYER_REGEN har puljens post (0x7abac0; cmGenerated)
  if (cmGenerated(g, p)) return;
  const world = s16(Math.round((p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[2] * 50));
  const reps = g.cmClubRep;
  if (reps) {
    if (reps[to] !== undefined) reps[to] = Math.min(10000, s16(reps[to] + Math.trunc(world / 100)));
    if (from && reps[from] !== undefined) reps[from] = s16(reps[from] + Math.trunc(-world / 100));
  }
  if (STAFF_STATE_OFF) return;
  const home = s16(Math.round((p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[1] * 50));
  const newRep = s16(reps?.[to] ?? 0);
  let diff = newRep - (from ? s16(reps?.[from] ?? 0) : home);
  if (diff < 0) diff = 0;
  let ebp = 20 * shi(p, 'pressure');
  if (ebp < 1) ebp = 1;
  const rand = cmRand(g.seed, p.id, Math.round(Date.parse(g.date + 'T00:00:00Z') / 86400000), 0x8c9720);
  let bl = u8b(rand(20 - shi(p, 'adaptability')));
  bl = u8b(bl + rand(20 - s8(sh(p, 'influence'))));
  bl = u8b(bl + rand(Math.trunc(s16(diff) / ebp)));
  const L = g.nations[g.clubs[to]?.nation ?? -1]?.lang?.[0] ?? 0;
  const fl = s8(languageFluency(g, p, to, L));
  let v = Math.trunc(bl * (1.5 - fl * 0.1)) & 0xff;
  if (v > 100) v = 100;
  p.cmStaffState = u8b((p.cmStaffState ?? 0) + v) || undefined;
}

/** TRANSFER_MANAGER::move_player_to_club 0x8c9720 @0x8c9fd6–0x8ca0a0 (alle veje mødes i 0x8c9f6e): har personen en kontrakt (0x4cf5a0) med
 *  en klub, skubbes rækkens klubhistorik (+0xe..+0x26, 5 × [s32 klub, u8 år]) én plads tilbage, og sidste plads (+0x22/+0x26) får kontraktens
 *  klub (den GAMLE – den nye kontrakt skrives først bagefter; en udlejet, der sælges: moderklubben, cmLeaveFrom) og u8([0xae2c92] − staff +0x40):
 *  årstallets og ankomstårets lave byte (ankomstdatoen +0x3e/+0x40 er endnu den gamle). Lejerne går uden om 0x8c9720 (setClub: loanLeg).
 *  Oraklet 1/9-01: alle 197 spillere med en post har den gamle klub på sidste plads. Læseren er nyheden 0xfc3 (0x8e4f20 i 0x8c9390). */
export function cmClubHistPush(g: GameState, p: Player, from: number): void {
  const old = LEAVE_FROM.get(p) ?? from;
  if (!old || !cmMarketOn(g)) return;
  const j = staffJoined(p);
  const yrs = ((+g.date.slice(0, 4) & 0xff) - (j ? +j.slice(0, 4) & 0xff : 0)) & 0xff;
  const h = [...(p.cmClubHist ?? []), old, yrs];
  p.cmClubHist = h.length > 10 ? h.slice(h.length - 10) : h;
}

/** samme vej (0x8c9720 @0x8c9fd6–0x8ca0a0) for staben: stabsskifterne mellem klubber går gennem 0x8c3310 → 0x8c34e0 → 0x8c9390 → 0x8c9720
 *  (cmStaffMove.ts computerens bud, cmStaff.ts menneskets tilbud). Har personen en kontrakt med en klub (0x4cf5a0: klub og løn), skubbes
 *  rækkens historik én plads og sidste plads får den gamle klub + u8(årstal − ankomstår +0x40) – ankomstdatoen (Staff.cmJoined) er endnu
 *  den gamle. En klubløs (0x8cb6d0, ingen kontrakt) får ingen post. Oraklet 31/1-02: 59 parrede stabspersoner med en post, alle før −1. */
export function cmStaffClubHistPush(g: GameState, s: Staff, from: number, hadContract: boolean): void {
  if (!from || !hadContract || !cmStaffOn(g)) return;
  const yrs = ((+g.date.slice(0, 4) & 0xff) - (s.cmJoined ? +s.cmJoined.slice(0, 4) & 0xff : 0)) & 0xff;
  const h = [...(s.cmClubHist ?? []), from, yrs];
  s.cmClubHist = h.length > 10 ? h.slice(h.length - 10) : h;
}

/** en udlejet spiller, der sælges (transfers.ts completeTransfer – lejen ophører før skiftet): staff +0x39 er i 0x8c9720's lejevej moderklubben,
 *  når 0x8ca0a4 kører (0x8c9e55: kontraktens klub efter 0x53c190 / end_loan 0x4d07e0) – det er den, cmStaffStateMove sætter +8 = 100 for */
const LEAVE_FROM = new WeakMap<Player, number>();
export function cmLeaveFrom(p: Player, club: number): void { LEAVE_FROM.set(p, club); }

/** 0x8ca0ce / 0x84418d / 0x7a5c76: trupplanens tæller +8 = 100 for klubben (den gamle klub ved et klubskifte 0x8c9720, når et mål kommer til
 *  klubben 0x843e10 mode 2/5, en pensionering) */
/** pensioneringens ønskelistedel 0x7a5c37–0x7a5c76 (cmShortlistGame.ts cmSlRetired) – sat af cmShortlistGame, kaldt af cmRetire (ingen cirkulær import) */
/** prep (14/12, yield): dagens fælles hukommelse bygges med buildSlMemGen lige før det kald (gone/staff), der ellers ville bygge den synkront – samme
 *  sted i forløbet, så ens uddata; ~300 ms pr. pensioneringsdag på 2026/27-databasen uden yield */
export const RETIRE_SL: { gone?: (g: GameState, p: Player) => void; staff?: (g: GameState, s: Staff) => void; begin?: () => void; end?: (g: GameState) => void;
  prep?: (g: GameState, who: { p?: Player; s?: Staff }) => DayGen } = {};
export function cmPlanKick(g: GameState, cid: number): void {
  const st = g.cmPlan?.[cid];
  if (st) st.c = 100;
}

/** STAFF_STATE_OFF: til målinger (grid-stats før/efter) – slår spilstarten og den daglige del fra */
export let STAFF_STATE_OFF = false;
export const setStaffStateOff = (v: boolean) => { STAFF_STATE_OFF = v; };

const u8b = (v: number) => v & 0xff;
/** staffpostens skjulte egenskaber +0x56..+0x5d som bytes (spillets værdier er decimaltal – som gameInputs.ts staffBytes) */
const shi = (p: Player, k: string) => s8(Math.round(sh(p, k)));
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);

/** 0x828110's løkke 0x82854b–0x8286aa for én person: ankomstdatoen staff +0x3e (efter i dag → i dag), dage siden (0x54cdb0); spiller (+0x61) med klub
 *  (+0x39) og dage < 415 − 10·Adaptability → bl = ftol(Adaptability·0,5): (dage < 215 ? 26 : 21) − bl − rand(bl); 0x53d980(staff, staff +0x1a, 1)
 *  giver altid 0 (samme land – sic), så +rand(5) + 5 sker aldrig; loftet ftol(CA·0,15) (u8 mod s8). Ellers 0. */
export function staffStateInitValue(i: { player: boolean; club: boolean; days: number; adaptability: number; ca: number }, rand: (n: number) => number): number {
  const ad = s8(i.adaptability);
  if (!i.player || !i.club || !(i.days < 415 - 10 * ad)) return 0;
  const bl = s8(Math.trunc(ad * 0.5));
  let x = u8b((i.days < 215 ? 0x1a : 0x15) - bl - rand(bl));
  const lim = s8(Math.trunc(s16(i.ca) * 0.15));
  if (x > lim) x = u8b(lim);
  return x;
}
/** spilstarten (newgame → cmFitNewGame): alle spillere i databasen på DATABASENS dato (1/1 i startåret – før dagene frem til spillets start, hvor
 *  ferien 0x62c680 løfter byten; målt mod oraklet: nyankomne fra efteråret 2000 har formlens værdi + feriedagene, dvs. dagene regnes til 1/1) */
export function cmStaffStateInit(g: GameState, today = g.date): void {
  // (MODERN_PARITY 6) også 2026/27 i ægte tilstand: konditionsmodulet løfter byten (ferie-/skadedagene) og trækker sine tal efter den
  if (!cmLogic(g) || STAFF_STATE_OFF) return;
  for (const p of Object.values(g.players)) {
    if (p.regen) continue;
    let jd = staffJoined(p) ?? today;
    if (jd > today) jd = today;                                                      // 0x828594: 0x417c10(staff +0x3e, i dag)
    const v = staffStateInitValue({ player: true, club: !!p.club, days: daysBetween(jd, today), adaptability: shi(p, 'adaptability'), ca: p.ca },
      cmRand(g.seed, p.id, 0x828110));
    p.cmStaffState = v || undefined;
  }
}

/** 0x5ce80c–0x5ce88c: A = [esp+0x5c] = 0x548da0(staff, klub) (den beundrede holdkammerat, cmFutureMore.ts admiredOf) ≠ 0 → løkkevariablen
 *  M = [esp+0x70] (dagens – 0x5ce2d0 nulstiller den ikke mellem personerne; Bosmans layout-rettelse 0x5ce311 starter den på 0 pr. kald):
 *  kontrakt med klagen 0x20020 og A fra samme land (+0x1a) → M + Loyalty (uden loft), ellers M + ftol(Loyalty·0,25), mindst 1; over 23 år
 *  (+0x18) eller nuværende omdømme (spillerposten +0xb) over 4250 → M = rand(M). Returnerer det nye M (N += M); kun de lave 16 bit læses. */
export function admiredTerm(M: number, i: { b45: number | null; sameNation: boolean; loyalty: number; age: number; curRep: number },
  rand: (n: number) => number): number {
  let m: number;
  if (i.b45 !== null && (i.b45 & 0x20020) && i.sameNation) m = s16(M + s8(i.loyalty));          // 0x5ce82b
  else { m = s16(M + Math.trunc(s8(i.loyalty) * 0.25)); if (m < 1) m = 1; }                   // 0x5ce838: 0x9689e0 = 0,25
  if (s8(i.age) > 0x17 || s16(i.curRep) > 0x109a) m = s16(rand(m));                          // 0x5ce868/0x5ce872
  return m;
}
/** 0x5ce2d0's [esp+0x5c] for staffStateDay (cmHomesick.ts registrerer admiredOf – cmFutureMore importerer dette modul) */
export const admiredHook: { f?: (g: GameState, p: Player, c: CmContract, age: number, mates: (club: number) => Player[]) => Player | null } = {};

/** 0x5ce2d0 0x5ce4b6–0x5cf481 for én spiller (esi = kontrakten, [esp+0x1c] = kontraktens klub). A = 0x548da0(staff, klub) (admiredTerm;
 *  A's land i 0x20/0x20000-grenene: cmHomesick.ts). Ikke porteret:
 *  kontraktens begivenheder +0x40 (0x8676f0 = 0), 0x8cca10 (= 0),
 *  trupstatussen for > 23 år med status 5/6 (0x5ce5ad – skrives ikke af denne port) og blokken 0x5cf144–0x5cf38e (ændrer ikke byten). */
export function staffStateDaily(i: {
  x: number; fatigue: number; contract: CmContract | null; club: boolean; listed: boolean; age: number; ca: number; worldRep: number;
  gkRating: number; pos2: number; morale: number; form: number; id: number;
  hid: { determination: number; loyalty: number; pressure: number; professionalism: number; adaptability: number };
  injured: boolean; job11: boolean;
  /** 0x5ce8f0: (kontraktklubbens land +0x85·0,2 + 0,6)·klub +0x80 – null uden klub/land (og i spil fra world-filer uden +0x85: leddet springes over) */
  clubYouth?: number | null;
  /** 0x5ce80c: A (0x548da0 har ingen rand – beregnes kun, når leddet nås) – null = A = 0; curRep = spillerpostens +0xb */
  admired?: () => { sameNation: boolean } | null; curRep?: number;
  /** [esp+0x70] – dagens løkkevariabel M (læses og skrives) */
  M?: { v: number };
}, rand: (n: number) => number): number {
  let x = u8b(i.x);
  const c = i.contract, P = s8(i.hid.professionalism), L = s8(i.hid.loyalty), D = s8(i.hid.determination), Pr = s8(i.hid.pressure);
  const add = (n: number) => { x = u8b(x + rand(n)); };
  main: if (x < 0x32) {
    // 0x5ce4e7: rand(200) = 0 og trætheden under −1000 − rand(5000) → + rand(ftol(20 − træthed·0,02))
    if (rand(200) === 0) { const lim = -1000 - rand(5000); if (s16(i.fatigue) < lim) add(Math.trunc(20 - s16(i.fatigue) * 0.02)); }
    // 0x5ce567: klagen 0x100000 og rand(Pressure + 5) = 0 → + rand(5)
    if (c && (c.b45 & 0x100000) && rand(Pr + 5) === 0) add(5);
    // 0x5ce5e7: under 15, rand(20) = 0 og rand(Professionalism) = 0 → formen 0x7c1950 over rand(20) + 35 → + rand(20)
    if (x < 0xf && rand(0x14) === 0 && rand(P) === 0) { const f = s8(i.form); if (f > rand(0x14) + 0x23) add(0x14); }
    // 0x5ce659: loftet ftol(CA·0,15)
    if (x >= s8(Math.trunc(s16(i.ca) * 0.15))) break main;
    // 0x5ce68f: N [esp+0x20]
    let N: number;
    const d = s16(i.ca) - x, id20 = i.id % 20, id15 = i.id % 15;
    if (c && !i.listed && (c.b45 & 0x30321)) {
      if (d < P + 0x50) N = Math.trunc((L + 2 * P + 0xa + id20) * 2.5);
      else if (d > P + 0x7d) N = s16(L + id15 + P + 5);
      else N = Math.trunc((2 * P + L + id20 + 5) * 2);
    } else {
      if (d < P + 0x50) N = Math.trunc((D + P + id20 + Pr + 0xa) * 2.5);
      else if (d > P + 0x8c) N = s16(Pr + D + id15 + P + 5);
      else N = Math.trunc((D + P + id20 + Pr + 5) * 2);
    }
    // 0x5ce80c: den beundrede holdkammerat A ≠ 0 → N += M (admiredTerm)
    const A = i.M ? i.admired?.() ?? null : null;
    if (A && i.M) {
      i.M.v = admiredTerm(i.M.v, { b45: c ? c.b45 : null, sameNation: A.sameNation, loyalty: L, age: i.age, curRep: i.curRep ?? 0 }, rand);
      N = s16(N + i.M.v);
    }
    if (c) {
      // 0x5ce898: unge (verdensomdømme < 3750, under 19 år) med mange kampe i træk uden tilfredsstillende spilletid (+0x3f)
      if (s16(i.worldRep) < 0xea6 && i.age < 0x13) {
        let cl = s8(Math.trunc(Pr * 0.25 + 3.0));
        if (i.age < 0x11) cl = s8(cl - 3); else if (i.age === 0x11) cl = s8(cl - 1);
        // 0x5ce8e1–0x5ce94e: kontraktklubbens land +0x85: v = (+0x85·0,2 + 0,6)·klub +0x80 → over 7750 −2, over 5750 −1, under 3750 +1
        if (i.clubYouth !== null && i.clubYouth !== undefined) {
          const v = i.clubYouth;
          if (v > 7750) cl = s8(cl - 2); else if (v > 5750) cl = s8(cl - 1); else if (v < 3750) cl = s8(cl + 1);
        }
        if (cl < 0) cl = 0;
        if (s8(c.b3f) > cl) { let al = s8(7 - cl); if (al < 2) al = 2; add(al); }
      }
      // 0x5ce985: klagen 0x40000 og N > 25 − Pressure → N + Pressure − 25 (mindst 1)
      if ((c.b45 & 0x40000) && s16(N) > 0x19 - Pr) { N = N + Pr - 0x19; if (s16(N) < 1) N = 1; }
    }
    // 0x5ce9b9: keepere (+0xf > 14) 2N + 10, forsvarere (+0x11 > 14) ftol(1,25N + 5)
    if (s8(i.gkRating) > 0xe) N = 2 * N + 0xa;
    else if (s8(i.pos2) > 0xe) N = Math.trunc(s16(N) * 1.25 + 5);
    // 0x5ce9f9: klagerne – rand(moral) = 0, så pr. flag: rand(+0x44 + 200) < rand(K) → + rand(5)
    if (c && c.b45 && rand(s8(i.morale)) === 0) {
      const b44 = s8(c.b44);
      const flag = (k: number) => { if (rand(b44 + 0xc8) < rand(k)) add(5); };
      if (!i.listed && (c.b45 & 1)) flag(0x14);
      const F: [number, number][] = [[2, 0x4b], [8, 0x12c], [0x20, 0xc8], [0x40, 0x64], [0x80, 0x28], [0x100, 0x32], [0x200, 0x64], [0x400, 0x14], [0x800, 0x14],
        [0x1000, 0x14], [0x2000, 0x190], [0x4000, 0x64], [0x8000, 0x32], [0x10000, 0xa], [0x20000, 0x64], [0x40000, 0x4b], [0x80000, 0x4b], [0x200000, 0x14],
        [0x400000, 0x14]];
      for (const [bit, k] of F) if (c.b45 & bit) flag(k);
      // (begivenhederne +0x40 & 8 / & 0x20: 0x8676f0 = 0)
      if (c.b45 & 0x1000000) flag(0x14);
      if (c.b45 & 0x800000) flag(0x64);                                                 // 0x8cca10(staff, 0) = 0
    }
    // 0x5cf106: spillere (job 11): rand(N) = 0 → + rand(8)
    if (i.job11 && rand(s16(N)) === 0) add(8);
  }
  // 0x5cf41a: henfaldet – ikke skadet (0x62c400 ≠ 2): r = rand(moral + 5) over rand(40) → − min(byten, rand(r/5 + 2))
  if (x !== 0 && !i.injured) {
    const r = s8(rand(s8(i.morale) + 5));
    if (r > rand(0x28)) { let a = u8b(rand(Math.trunc(r / 5) + 2)); if (a > x) a = x; x = u8b(x - a); }
  }
  return x;
}
/** 0x5ce2d0's del for spilleren i spillet (cmContractDaily) */
function staffStateDay(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, M: { v: number }, mates: (club: number) => Player[]): void {
  const rec = (p.cmRepMem ?? p.cmRep ?? [0, p.rep * 2, p.rep * 2]);
  const fr = cmFormRatings(p);
  let fs = 0; for (const r of fr) fs += r > 0 ? 4 * Math.min(15, r) : 27;
  const v = staffStateDaily({
    x: p.cmStaffState ?? 0, fatigue: pctx.fatigue?.(p) ?? 0, contract: c, club: !!p.club, listed: listedOrRequest(p), age: s8(ageCm(p.dob, g.date)),   /* staff +0x18 (0x5ce868/0x5ce8a8) */
    ca: p.ca, worldRep: Math.round(rec[2] * 50), gkRating: p.pos[0] ?? 0, pos2: p.pos[2] ?? 0, morale: p.morale ?? 10, form: s8(Math.trunc(fs / 4)), id: p.id,
    hid: { determination: shi(p, 'determination'), loyalty: shi(p, 'loyalty'), pressure: shi(p, 'pressure'), professionalism: shi(p, 'professionalism'), adaptability: shi(p, 'adaptability') },
    injured: (pctx.injury?.(p) ?? 0) === 2, job11: true,
    clubYouth: g.cmNation85 && p.club && g.clubs[p.club] ? (s8(g.cmNation85[g.clubs[p.club].nation] ?? 0) * 0.2 + 0.6) * s16(clubRepMem(g, p.club)) : null,
    admired: () => { const A = admiredHook.f?.(g, p, c, s8(ageCm(p.dob, g.date)), mates); return A ? { sameNation: A.nation === p.nation } : null; },
    curRep: Math.round(rec[1] * 50), M,
  }, rand);
  p.cmStaffState = v || undefined;
}

/** klubskifte (setClub): statistikken arkiveres (0x7c5fe0) og en ny kontrakt starter (0x4cf720) */
export function cmOnClubChange(p: Player): void {
  archiveCmStats(p);
  p.cmContract = undefined;
}

// ---------------------------------------------------------------- spilstarten: omdømmet (sub_535a80 0x536270–0x536ec6)

const okRep = (v: number) => v >= 1 && v <= 200;
const lowByte = (v: number) => s8(v & 0xff);

export interface RepFillInput {
  /** spillerpostens +9 hjemme, +0xb nuværende, +0xd verden (databasens 0–200; uden for 1..200 = mangler) */
  rep: [number, number, number];
  ca: number;
  /** PA-flaget [esp+0x2c] (databasens PA; −1 = tilfældig 100–150) */
  pa: number;
  /** klubben (+0x39): dens rå omdømme (club +0x80) og om dens land er spillerens; null = klubløs */
  club: { rep: number; sameNation: boolean } | null;
  /** spillerens land +0x8e (rå) */
  nationRep: number;
  /** staff +0x22: landskampe */
  caps: number;
}
/** Udfylder manglende omdømme som originalen og returnerer [hjemme, nuværende, verden] (1..200; ×50 i hukommelsen). */
export function fillReputation(i: RepFillInput, rand: (n: number) => number): [number, number, number] {
  const ftol = Math.trunc;
  let [home, cur, world] = i.rep.map((v) => s16(v));
  const ca = s16(i.ca);
  let bl = lowByte(i.nationRep);
  if (bl === 0) bl = s8(rand(10) + 1);                                       // 0x5362b6
  let cr: number;                                                             // [esp+0x20]
  if (i.club) { cr = lowByte(i.club.rep); if (cr === 0) cr = s8(rand(4) + 1); } else cr = s8(rand(2) + 1);
  let di = s16(10 * ((3 * cr + bl) >> 2)); if (di > 80) di = 80;
  const shrink = (v: number) => (i.club ? v : ftol(v - v * (u8(i.caps) ? 0.25 : 0.6)));   // 0x53643d: klubløse
  const clamp = (v: number) => (v < 1 ? 1 : v > 200 ? 200 : v);
  if (!okRep(cur)) {                                                          // 0x536321: det nuværende
    let c: number;
    if (okRep(home) && i.club && i.club.sameNation) c = clamp(home - rand(10) + rand(10));
    // 0x5363ad/0x536542: [esp+0x20] efter push 0xa = [esp+0x1c] = verdensomdømmet +0xd (ikke klubbens byte [esp+0x20] fra 0x536305) – før stod cr
    else if (okRep(world)) c = world < 180 ? world - rand(10) + 20 : rand(10) + 170;
    else if (i.pa === -1 && ca > 100) c = rand(40) + 60;
    else if (ca >= 1 && ca <= 200) c = ca > 75 ? ca - rand(50) : rand(25) + 1;
    else c = Math.min(rand(di) + 1, 25);
    cur = clamp(s16(shrink(s16(c))));
  }
  if (!okRep(home)) {                                                         // 0x5364a1: hjemme
    let h: number;
    if (okRep(cur)) h = cur < 10 ? rand(5) + 1 : cur > 190 ? rand(10) + 185 : cur - rand(10) + rand(10);
    else if (okRep(world)) h = world > 180 ? rand(10) + 180 : world - rand(10) + 20;
    else if (i.pa === -1) h = rand(20) + 80;
    else if (ca >= 1 && ca <= 200) h = ca > 50 ? ca - rand(50) : rand(25) + 1;
    else h = Math.min(rand(di) + 1, 25);
    home = clamp(s16(shrink(s16(h))));
  }
  if (!okRep(world)) {                                                        // 0x53661f: verden
    let w: number;
    if (okRep(home)) w = home > 100 ? ftol(home * 0.25) : rand(3) + 1;
    else if (okRep(cur)) w = cur < 175 ? ftol(cur * 0.15) : ftol(cur * 0.25);
    else if (ca >= 1 && ca <= 200) w = rand(rand(ftol(ca * 0.25))) + 1;
    else w = Math.min(ftol(di / 3), 5);
    world = clamp(s16(shrink(s16(w))));
  }
  if (!i.club || i.club.sameNation) home = cur;                               // 0x536783: hjemme = nuværende for klubløse og landets egne
  return [home, cur, world];
}
