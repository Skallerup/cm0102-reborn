// Europas turneringer i originalens 2001/02-format (kalender runde 10C, 13/11-2026) – originalens kalender (cmCalendarOn: den originale database og fra 20/11 nye spil med en CM-database i ægte tilstand, g.cmCal).
//
//   Rundetabellerne er originalens (data/cmEuroTables.ts, kørt i unicorn med året som eneste inddata – ~/cm0102-engine/tools/sched/gen_euro.py):
//     Champions League EuropeanCup::create_round_table 0x583c50: stage −1 = de tre kvalifikationsrunder (id 250/260/270), 0–7 = 1. gruppespil
//     (skema à 0x41 bytes, 6 spilledage, stage-id 0x43d + gruppe = fixture +0x32 1085–1092; gruppe 0–3 tirsdag først, 4–7 onsdag), 8–11 =
//     2. gruppespil (1093–1096), 12 = knockout (kvartfinale 120, semifinale 130, finale 150 på neutral bane).
//     UEFA Cup UefaCup::create_round_table 0x9025c0 (+0xb2 = 0): kvalifikationsrunde 220 (82 hold), 1.–4. runde (10/20/30/40), kvartfinale,
//     semifinale og finale (én kamp, neutral bane). Super Cup EurSuperCup::create_round_table 0x57a3c0 (én kamp, neutral bane).
//   Rundeposten (0x68 bytes, cup-round-record): +0/+3 lodtrækning/kampdato, +6 tidspunkt, +7 runde-id (→ fixture +0x30, +3/+4 for 1./2. ben),
//     +9 indeks (→ +0x34), +0xb lodtrækningsregler (→ +0x36; bit 4: lande holdes adskilt), +0xd kampflag (→ +0x38; 0x400 seedet lodtrækning,
//     0x200 fast parring), +0xf flag for den afgørende kamp (OR'es ind i andet ben), +0x13 spillested (4/0x8000 neutral → +0x3c = 1), +0x17
//     kamptype (→ +0x3a: 8, UEFA Cup 7 før 3. runde), +0x18/+0x1a/+0x1c/+0x1e hold/kampe/nye hold/første nye, +0x21 ben, +0x22 dage til andet ben.
//     Kontrolleret mod oraklets fixtures_2001/2002.tmp (crowd1): alle datoer og koderne +0x30/+0x32/+0x34/+0x36/+0x38/+0x3a/+0x3c for alle runder.
//   Lodtrækningen Cup::draw_round 0x51c410 (læst): på lodtrækningsdatoen; er et hold ukendt (forrige runde ikke afgjort), udskydes den dag for dag
//     (og de senere runders datoer med), ellers 0x400 → sort_round_teams 0x51d2d0 (seedet), +0xb & 4 → 0x51d9f0 (lande adskilt), ellers uden
//     0x200 → 0x51e220 (tilfældig); så hjemmeholdene 0x51e870. Gruppespillene: draw_phase1_groups 0x585290 (4 seedningslag, lande adskilt),
//     draw_phase2_groups 0x585ab0 (vindere og toere, ikke samme gruppe/land), draw_quarter_finals 0x586330 (vinder mod toer fra en anden gruppe).
//     CL's Q3-tabere går til UEFA Cup'ens 1. runde (0x585920), 1. gruppespils treere til 3. runde (0x586286).
//   Pladserne pr. land efter koefficientrang (UefaSeeding 0x903cc0/0x904210/0x904580 – tabellerne efter Bosman-projektets læsning, sweep-europe §3.2;
//     UEFA Cup'en 0x904580 + UefaCup::build_entrants 0x902b90 læst 20/11: fair play, loftet 118, opfyldningen og delingen kval./1. runde),
//     koefficienterne fra nation.dat +0xe0..+0x108 (roll_coefficients 0x903b50, læst: summen af de fem første; i 2001 ingen forskydning), euro.cfg
//     i første sæson (apply_euro_cfg_order 0x9059e0), point 2/1 pr. sejr/uafgjort + 1 pr. gruppespil (0x9058b0).
//
//   Intertoto (runde 10D): IntertotoCup::create_round_table 0x633300 (5 runder, juni–august: 40/12/8 nye hold), assign_intertoto_places 0x904e30
//     (læst: landene i rangfølge igen og igen til 60 klubber, kode +0x1df = 1 for indeks 0–7, 2 for 8–11, ellers 3, landets k-te klub +k; pladserne +0xe
//     0x903cc0 læst – England har 2 i 2001 via tælleren, 1 senere; Englands klubber 0x903890 (frivillige, 2001 ingen) eller 0x9050d0 uden menneske),
//     sorteret efter koden faldende (cup_compare_entries_by_level_desc 0x522190), finalens 3 vindere til UEFA Cup'ens 1. runde (0x633d40).
//     Fra 2. sæson ligger 1.–2. runde før sæsonskiftet 1/7 – de spilles som forkørslen ved sæsonskiftet (*afvigelse*).
// IKKE porteret (se ENGINE_PORT_PLAN.md "Kalender og turneringer"): sort_round_teams/0x51d9f0/0x51e220/0x51e870 er porteret efter deres regler, ikke
// instruktion for instruktion (gruppespillene 0x585290/0x585ab0 og kvartfinalerne 0x586330 er instruktion for instruktion – cmEuroDraw.ts, exact-cl/exact-cl3 14/12;
// kvartfinalens træ 0x5241e0 (rand(2)/rand(1): kvartfinale → semifinaleplads) mangler – semifinalen trækkes)
// (seedningen bruger klubbens omdømme i stedet for postens seed-byte, og originalens tilfældige tal er spillets), kamppræmierne er spillets egne
// (sim.ts), gruppekampenes parring er League::create_fixtures 0x6835c0 (cmLeaguePairs; tv-flytningen 0x685640 ved oprettelsen mangler), Intertoto-pladser fra lande
// uden klubber i world-filen fyldes nedefra (se nedenfor; CL og UEFA Cup taber pladsen som originalen – 0x904210/0x904580 porteret 4/12: k-te
// klub inkl. placerede, pokalvinder → finalist → semifinalister, ligacupvinderen, og semifinalisternes playoff om en udskudt UEFA-plads (kode
// 10·k + 3, +0xb2 → runde 160 – porteret 4/12)), collect_european_clubs' sortering bruger sidste sæsons
// tabel/omdømmet (databasens sidste placering findes ikke i world-filen).
import { cmDiscResetBookings, rbOfComp } from './cmDiscipline';
import type { Competition, Fixture, GameState, Tie } from './types';
import { addDays } from './dates';
import { compHooks } from './hooks';
import { rng } from './rng';
import { addNews, gs, indexFixture, unindexFixture } from './state';
import { asOwner, isHumanClub } from './humans';
import { cmCupDrawNews, cmCupDrawTodayNews } from './cmCupNews';
import { cmCalendarOn, cmPlaceFixture } from './cmCalendar';
import { leagueCupId } from './cmLeagueCupId';
import { CM_EURO_DATES, CM_EURO_ROUNDS } from './data/cmEuroTables';
import { cmEuroRows } from './cmEuroRows';
import { CM_EURO_CFG, CM_NATION_COEF } from './data/cmEuroData';
import { emptyRow, finalOrder, newFixture, sortTable } from './competitions';
import { cmVirtualOn } from './cmVirtual';
import { clubRepMem, nationRepMem } from './cmPlayerData';
import { msvcQsort } from './engine/grid/subs';
import { cmCupTree, cmDrawPhase1Groups, cmDrawPhase2Groups, cmDrawQuarterFinals, type CmPhase2Entry, type CmTreeLink } from './cmEuroDraw';
import { cmRandomizeRound } from './cmCups';
import { cmLeaguePairs } from './cmFixtures';

export const cmEuroOn = (g: GameState): boolean => cmCalendarOn(g);

interface Rnd { slot: number; id: number; idx: number; b0b: number; f0d: number; f0f: number; venue: number; b17: number; teams: number; ties: number; nw: number; first: number; legs: number; gap: number }
const rnd = (key: string, i: number): Rnd => {
  const r = CM_EURO_ROUNDS[key][i];
  // slot, id, idx, b0b, f0d, f0f, f11, venue, b17, teams, ties, new, first, replays, legs, gap, pay, prizeW, prizeL
  return { slot: r[0], id: r[1], idx: r[2], b0b: r[3], f0d: r[4], f0f: r[5], venue: r[7], b17: r[8], teams: r[9], ties: r[10], nw: r[11], first: r[12], legs: r[14], gap: r[15] };
};
/** tabellerne dækker 2001–2040; senere år: samme kalender 28 år før */
const tblYear = (y: number) => { while (y > 2040) y -= 28; return Math.max(2001, y); };
/** datoerne efter 2040: samme ugedage som 28 år før (kalenderen gentager sig hvert 28. år inden for 1901–2099) */
const dates = (year: number, key: string): number[][] => CM_EURO_DATES[tblYear(year)][key];
const iso = (year: number, doy: number) => addDays(`${year}-01-01`, doy);

/** trinene: [nøgle, rundetabel, indeks] – 'G1'/'G2' = gruppespillene */
const STEPS: Record<string, [string, string, number][]> = {
  CL: [['Q1', 'CLQ', 0], ['Q2', 'CLQ', 1], ['Q3', 'CLQ', 2], ['G1', 'CLG1', 0], ['G2', 'CLG2', 0], ['QF', 'CLKO', 0], ['SF', 'CLKO', 1], ['F', 'CLKO', 2]],
  UEFA: [['Q', 'UEFA', 0], ['R1', 'UEFA', 1], ['R2', 'UEFA', 2], ['R3', 'UEFA', 3], ['R4', 'UEFA', 4], ['QF', 'UEFA', 5], ['SF', 'UEFA', 6], ['F', 'UEFA', 7]],
  ESC: [['F', 'ESC', 0]],
  UIC: [['R1', 'UIC', 0], ['R2', 'UIC', 1], ['R3', 'UIC', 2], ['SF', 'UIC', 3], ['F', 'UIC', 4]],
};

interface EuroMeta { cmEuro: string; year: number; step: number; entry: Record<string, number[]>; drawn: Record<string, string>; cmPO?: number; [k: string]: unknown }
const metaOf = (c: Competition) => c.meta as unknown as EuroMeta;
/** UEFA Cup'en med semifinalisternes playoff (+0xb2 > 0): runde 160 (rundetabellen UEFAP) før kvalifikationsrunden */
const UEFA_PO_STEPS: [string, string, number][] = [['P', 'UEFAP', 0], ...STEPS.UEFA];
const stepsOf = (m: EuroMeta): [string, string, number][] => (m.cmEuro === 'UEFA' && m.cmPO ? UEFA_PO_STEPS : STEPS[m.cmEuro]);

// ---------------------------------------------------------------- pladserne (UefaSeeding)

/** CL-pladser pr. rang (gruppespil, Q3, Q2, Q1) og UEFA Cup (1. runde, kvalifikation) – 0x904210/0x904580 */
function clBand(r: number): number[] {
  return r <= 2 ? [2, 2, 0, 0] : r <= 5 ? [2, 1, 0, 0] : r <= 8 ? [1, 1, 0, 0] : r === 9 ? [1, 0, 1, 0] : r <= 14 ? [0, 1, 1, 0] : r === 15 ? [0, 1, 0, 0] : r <= 28 ? [0, 0, 1, 0] : [0, 0, 0, 1];
}
function uefaBand(r: number): number[] {
  return r <= 5 ? [3, 0] : r <= 7 ? [4, 0] : r <= 14 ? [1, 1] : r <= 16 ? [1, 2] : r <= 20 ? [0, 3] : r <= 47 ? [0, 2] : [0, 1];
}

/** spillets lagrede seedingtilstand: koefficienterne pr. land (seks sæsoner) og sæsonens point/deltagere */
export interface CmUefaState { year: number; coef: Record<string, number[]>; pts: Record<string, number>; entered: Record<string, number>; holders?: { cl?: number; uefa?: number } }

function uefaState(g: GameState, season: number): CmUefaState {
  let s = g.cmUefa;
  // (20/11) databasens koefficienter (nation.dat +0xe0..+0x108): den originale database = CM_NATION_COEF, ellers world-cm.json (g.cmEuroDb)
  if (!s) s = g.cmUefa = { year: season, coef: JSON.parse(JSON.stringify(g.cmEuroDb?.coef ?? CM_NATION_COEF)), pts: {}, entered: {} };
  if (s.year !== season) {
    // roll_coefficients 0x903b50: +0xe0..+0x100 ← +0xe8..+0x108, +0x108 ← sæsonens point / deltagere
    for (const [n, v] of Object.entries(s.coef)) {
      const e = s.entered[n] ?? 0;
      s.coef[n] = [...v.slice(1), e ? (s.pts[n] ?? 0) / e : 0];
    }
    for (const n of Object.keys(s.pts)) if (!s.coef[n]) s.coef[n] = [0, 0, 0, 0, 0, s.entered[n] ? s.pts[n] / s.entered[n] : 0];
    s.pts = {}; s.entered = {}; s.year = season;
  }
  // UefaSeeding::UefaSeeding 0x903360 (0x9034a4..0x90353f): én post for HVERT land med verdensdelen Europa (nation +0x71 = [0x9cfa10]) – også dem
  // uden koefficienter i nation.dat (3.9.60: Andorra og San Marino, oraklet 14/7-01 rang 49/50; 2026/27: Rusland og Jugoslavien), sidst med 0
  if (g.cmNationCont && g.cmEurope !== undefined && g.cmEurope >= 0) {
    g.cmNationCont.forEach((c, i) => { const n = g.nations[i]?.name; if (c === g.cmEurope && n && !s!.coef[n]) s!.coef[n] = [0, 0, 0, 0, 0, 0]; });
  }
  return s;
}
const total = (v: number[]) => Math.fround(v[0] + v[1] + v[2] + v[3] + v[4]);

/** add_nation_points 0x9058b0 */
export function cmEuroAddPoints(g: GameState, club: number, points: number): void {
  const n = g.nations[g.clubs[club]?.nation ?? -1]?.name;
  if (!n || !g.cmUefa) return;
  g.cmUefa.pts[n] = (g.cmUefa.pts[n] ?? 0) + points;
}

/** brugbare klubber: uefa_find_nth_unplaced_club_of_nation 0x9050d0 ser ikke på truppen – originalens fyldspillere (0x90d2f0 før kampen, cmVirtual.ts)
 *  stiller holdet (oraklet 14/7-01: Albaniens, Liechtensteins … klubber i UEFA Cup'en uden spillere). Uden fyldspillerne (fx kladdespil): en trup
 *  med målmand og mindst 11 spillere. */
function playable(g: GameState, counts: Map<number, [number, number]>, cid: number): boolean {
  if (!g.clubs[cid]) return false;
  if (cmVirtualOn(g)) return true;
  const c = counts.get(cid);
  return !!c && c[0] >= 11 && c[1] >= 1;
}

/** collect_european_clubs 0x904040: alle klubber (klubtabellens rækkefølge, ikke landshold 0x53b900) fra lande med verdensdelen Europa
 *  (nation +0x71 = [0x9cfa10]) som 12-byte-poster: +4 landet, +8 omdømme +0x80 / 1000 (byte), +9 den sidste divisions club_comp +0x69 (word;
 *  ingen sidste division +0x5b: −1) og +0xb placeringen +0x5f (byte; ingen: 0x7f). Derefter nulstilles +0x5b/+0x5f, hvis den sidste divisions
 *  land (+0x5d) ikke er indlæst (+0x11c) – FØR det er de læst (oraklet 14/7-01: 1.FC Synot B, sidst i "Czech Third Division MSFL", i CL).
 *  qsort 0x945333 (msvcQsort) med 0x905ce0: land stigende; divisionens +0x69 faldende; placering stigende; omdømmebyten faldende.
 *  Sidste division/placering: sæsonens færdige liga (prevTables, ligaens slutning skriver +0x5b/+0x5f), ellers cmClubStat (club.dat +0x5b/+0x5f). */
function collectEuroClubs(g: GameState, prevTables: Record<string, number[]>, inEurope: (nation: number) => boolean): Map<number, number[]> {
  const last = new Map<number, [number, number]>();
  for (const [lid, order] of Object.entries(prevTables)) {
    const m = /^H?CM(\d+)$/.exec(lid);
    if (m) order.forEach((c, i) => last.set(c, [+m[1], i + 1]));
  }
  const compNation = (id: number, club: number) => g.leagues[`CM${id}`]?.nation ?? g.leagues[`HCM${id}`]?.nation ?? g.clubs[club]?.nation ?? -1;
  const loaded = (n: number) => n >= 0 && (g.activeNations?.length ? g.activeNations.includes(n) : true);
  type E = { c: number; n: number; r: number; d: number; p: number };
  const E: E[] = [];
  for (const c of Object.values(g.clubs).sort((a, b) => a.id - b.id)) {
    if (c.nation === undefined || c.nation < 0 || !g.nations[c.nation] || !inEurope(c.nation)) continue;
    const st = g.cmClubStat?.[c.id];
    const lp = last.get(c.id) ?? (st && st.length > 3 ? [st[2]!, st[3]!] as [number, number] : undefined);
    const r = Math.trunc(clubRepMem(g, c.id) / 1000) << 24 >> 24;
    if (lp && lp[0] >= 0) {
      E.push({ c: c.id, n: c.nation, r, d: (g.cmCompRep?.[lp[0]] ?? 0) << 16 >> 16, p: lp[1] << 24 >> 24 });
      if (!loaded(compNation(lp[0], c.id)) && st && st.length > 3) g.cmClubStat![c.id] = [st[0], st[1], -1, 0];
    } else E.push({ c: c.id, n: c.nation, r, d: -1, p: 0x7f });
  }
  msvcQsort(E, (a, b) => a.n - b.n || (a.r === -1 || b.r === -1 ? 0 : b.d - a.d || a.p - b.p || b.r - a.r));
  const out = new Map<number, number[]>();
  for (const e of E) { let l = out.get(e.n); if (!l) out.set(e.n, (l = [])); l.push(e.c); }
  return out;
}

/** Klubberne pr. land i seedingens rækkefølge (collect_european_clubs 0x904040 – collectEuroClubs; første sæson euro.cfg først) */
function nationOrder(g: GameState, nationName: string, all: Map<number, number[]>, first: boolean, ok: (c: number) => boolean): number[] {
  const nation = g.nations.findIndex((x) => x.name === nationName);
  if (nation < 0) return [];
  const ids = (all.get(nation) ?? []).slice();
  if (first) {
    const cfg = (g.cmEuroDb?.cfg ?? CM_EURO_CFG)[nationName] ?? [];
    // apply_euro_cfg_order 0x9059e0 søger kun i landets egen blok (0x905bbe: næste posts klub +0x53 = landet) – en klub, databasen har under et
    // andet land (2026/27: FC Vaduz for Liechtenstein, i databasen schweizisk), flyttes ikke. For hvert navn søges fra markøren og frem; fundet
    // byttes posten med markørens (0x905bc9), og markøren rykker én frem – et navn, der står to gange (Tjekkiet), findes ikke igen.
    // Sammenligningen er strstr 0x945a60(euro.cfg-linjen, klubbens navn 0x545880 = club +4): klubnavnet skal blot stå I linjen
    // ("Cwmbran Town FC" finder Cwmbran Town, "HIT Gorica" Gorica – oraklet 14/7-01)
    let cur = 0;
    for (const nm of cfg) {
      const j = ids.findIndex((c, i) => i >= cur && nm.includes(g.clubs[c].name));
      if (j < 0) continue;
      [ids[cur], ids[j]] = [ids[j], ids[cur]];
      cur++;
    }
  }
  return ids.filter((c) => ok(c));
}

interface Entrants { cl: number[][]; uefa: number[][]; uic: number[][] }

function seedEuro(g: GameState, season: number, prevTables: Record<string, number[]>, cupWinners: Record<number, number>): Entrants {
  const s = uefaState(g, season);
  // første sæson (euro.cfg): spillets startsæson – ikke næste sæson, der oprettes i juni før det første sæsonskifte
  const first = !g.seasonHistory?.length && season === g.season;
  const counts = new Map<number, [number, number]>();
  for (const p of Object.values(g.players)) {
    if (!p.club) continue;
    const c = counts.get(p.club) ?? [0, 0];
    c[0]++; if ((p.pos?.[0] ?? 0) >= 15) c[1]++;
    counts.set(p.club, c);
  }
  const ok = (cid: number) => playable(g, counts, cid);
  const ranked = Object.entries(s.coef).sort((a, b) => total(b[1]) - total(a[1])).map(([n]) => n);
  const placed = new Set<number>();
  const cl: number[][] = [[], [], [], []];
  const CL_CAP = [16, 18, 19, 18];
  const orders = new Map<string, number[]>();
  // collect_european_clubs 0x904040 én gang pr. sæson (alle Europas klubber sorteres samlet – qsort'en er ikke stabil)
  const inEurope = (n: number) => g.cmNationCont && g.cmEurope !== undefined && g.cmEurope >= 0 ? g.cmNationCont[n] === g.cmEurope : !!s.coef[g.nations[n]?.name ?? ''];
  const all = collectEuroClubs(g, prevTables, inEurope);
  // 0x904040 (0x904135/0x904143): Europas klubber +0x1db = −1 og [0xae2d14] + 6·klub = −1 (cmEuroQual.ts – kun Europas klubber har en plads)
  g.cmEuroQ = undefined;
  const order = (n: string) => { let o = orders.get(n); if (!o) { o = nationOrder(g, n, all, first, ok); orders.set(n, o); } return o; };
  const next = (n: string) => order(n).find((c) => !placed.has(c));
  const enter = (n: string) => { s.entered[n] = (s.entered[n] ?? 0) + 1; };
  // CL: titelforsvareren i gruppespillet (lofterne 15 + 1)
  const holderCl = s.holders?.cl;
  if (holderCl !== undefined && ok(holderCl)) { cl[0].push(holderCl); placed.add(holderCl); enter(g.nations[g.clubs[holderCl].nation].name); }
  // assign_champions_league_places 0x904210 (0x904465..0x904553): for k = 1..7 landets k-te klub i rækkefølgen MED de placerede (0x9050d0 med
  // n = k, uden at springe placerede over); første runde med pladser tilbage: er runden fuld, flyttes pladsen en runde ned (0x9044a7, ikke fra
  // 1. kvalifikationsrunde), ellers får klubben pladsen, hvis den findes og ikke er placeret – ellers er pladsen tabt (0x90453e: titelforsvareren
  // som landets k-te klub, oraklet 14/7-01: Tyskland 3 + Bayern München). Ingen opfyldning af tabte pladser.
  ranked.forEach((n, r) => {
    const band = clBand(r).slice();
    const o = order(n);
    for (let k = 1; k <= 7; k++) {
      const c = o[k - 1];
      for (let rr = 0; rr < 4; rr++) {
        if (!band[rr]) continue;
        if (cl[rr].length >= CL_CAP[rr]) { band[rr]--; if (rr + 1 < 4) band[rr + 1]++; continue; }
        if (c !== undefined && ok(c) && !placed.has(c)) { cl[rr].push(c); placed.add(c); enter(n); }
        band[rr]--;
        break;
      }
    }
  });
  // UEFA Cup – assign_uefa_cup_places 0x904580: [klub, kode] med kode 1 = 1. runde, 2 = kvalifikation (+0x1df); højst 118 (0x904b8c)
  const UEFA_SEEDED = 0x76;
  const uefaE: [number, number][] = [];
  const holderU = s.holders?.uefa;
  // 0x90460f: titelforsvarerens land ([esp+0x54]) sættes kun, når forsvareren selv får UEFA-pladsen – kun da mister landet en 1.-rundeplads (0x904796)
  let holderNation: string | undefined;
  if (holderU !== undefined && ok(holderU) && !placed.has(holderU)) { holderNation = g.nations[g.clubs[holderU].nation].name; uefaE.push([holderU, 1]); placed.add(holderU); enter(holderNation); }
  // 0x904670..0x9046db: fair play – tre forskellige tilfældige rang (0x90cfc0 med antallet af lande; de to sidste trækkes om, til alle tre er
  // forskellige) får én kvalifikationsplads mere (0x9047ac). Ikke 0x903cc0's +0xd (2001: Finland, Slovakiet, Hviderusland – kun ligatabellernes
  // markering); oraklet 14/7-01 (frø 1): Georgien, Færøerne og Aserbajdsjan har 3
  const nr = ranked.length;
  const fp = [rng.rand90(nr), rng.rand90(nr), rng.rand90(nr)];
  while (fp[0] === fp[1] || fp[0] === fp[2] || fp[1] === fp[2]) { fp[1] = rng.rand90(nr); fp[2] = rng.rand90(nr); }
  // landenes pokaler (kun lande, der spilles – nation +0x11c): nøglelandstabellen 0xb63d60 +0x1e (pokalen) / +0x22 (ligacuppen: England 352,
  // Frankrig 336), 0x4afd80 = pokalhistorikkens seneste vinder (0)/finalist (1); semifinalisterne = UefaSeeding +0x440 (0x905790 fra 0x519fc0:
  // semifinalens (runde 130) hold, der ikke er i finalen (150)). Ved spilstart: `cupWinners` (kun vinderen).
  const newSeason = season !== g.season;
  const cupOf = (nation: number, id: string): { w?: number; r?: number; sf?: number[] } | undefined => {
    const c = g.comps[id === 'LC' ? leagueCupId(g, nation) : `${id}-${nation}`];
    if (c?.type === 'cup' && c.nation === nation && c.finished && c.winner !== undefined) {
      const fin = new Set(c.ties.filter((t) => t.stage === 'F').flatMap((t) => [t.a, t.b]));
      const sf = c.ties.filter((t) => t.stage === 'SF').map((t) => (fin.has(t.a) ? t.b : t.a)).filter((x) => !fin.has(x));
      return { w: c.winner, r: c.meta?.runnerUp as number | undefined, sf };
    }
    return id === 'CUP' && cupWinners[nation] !== undefined ? { w: cupWinners[nation] } : undefined;
  };
  const real = (c: number | undefined): c is number => c !== undefined && !!g.clubs[c];
  let poK = 0;
  ranked.every((n, r) => {
    const band = uefaBand(r).slice();
    if (fp.includes(r)) band[1]++;
    if (holderNation === n) band[0]--;
    const nation = g.nations.findIndex((x) => x.name === n);
    const active = g.activeNations.includes(nation);
    let taken = 0, sf: number[] | undefined, lastRound = 1;
    // 0x9047c6..0x904bc0: landets pladser i rækkefølge; [esp+0x16] = pladser behandlet (også tabte)
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < band[round]; i++) {
        lastRound = round + 1;
        let c: number | undefined;
        if (taken === 0 && active) {
          // 1. plads (0x9047ea): pokalvinderen; er han placeret, finalisten (0x9048ce – ikke Belgien 0x9cf244); er også han placeret, de to tabende
          // semifinalister (0x904921 – ikke Spanien 0x9cf488/Belgien, og kun når pokalens år +0x40 ≠ landets sæson +0x1b: seedingen af næste
          // sæson i juni, ikke spilstarten): to semifinalister → pladsen udskydes (0x904a27), én (semi1) → finalisten (placeret: pladsen tabt)
          const cup = cupOf(nation, 'CUP');
          if (!cup || !real(cup.w)) c = next(n);
          else if (!placed.has(cup.w)) c = cup.w;
          else if (!real(cup.r) || n === 'Belgium') c = next(n);
          else if (!placed.has(cup.r)) c = cup.r;
          else if (!newSeason || n === 'Spain' || n === 'Belgium' || !real(cup.sf?.[0])) c = next(n);
          else if (real(cup.sf?.[1])) sf = cup.sf;
          else c = cup.r;
        } else if (taken === 1 && active) {
          // 2. plads (0x904ad8): ligacupvinderen, hvis han ikke er placeret – ellers efter tabellen
          const lc = cupOf(nation, 'LC');
          c = lc && real(lc.w) && !placed.has(lc.w) ? lc.w : next(n);
        } else c = next(n);
        taken++;
        // 0x904a3c/0x904a42: ingen klub, eller klubben er placeret → pladsen er tabt (ingen opfyldning)
        if (c === undefined || placed.has(c) || !ok(c)) continue;
        uefaE.push([c, round + 1]); placed.add(c); enter(n);
        if (uefaE.length >= UEFA_SEEDED) return false;
      }
    }
    // 0x904bc6: den udskudte plads til semifinalisterne ([esp+0x17] = k tælles op for hvert land med udskudt plads) – er den ene placeret, får
    // den anden pladsen; er begge placeret, går den efter tabellen (runden = landets sidste plads, [esp+0x1a]). Er ingen af dem placeret (0x904cb0),
    // får begge koden 10·k + 3 (runden efter løkken = 3) og spiller om pladsen i UEFA Cup'ens playoff (+0xb2 i 0x902b90, runde 160 i 0x9025c0)
    if (sf) {
      const [a, b] = sf;
      poK++;
      if (!placed.has(a) && !placed.has(b)) {
        for (const c of [a, b]) if (ok(c)) { uefaE.push([c, 10 * poK + 3]); placed.add(c); enter(n); }
      } else {
        const c = placed.has(a) && placed.has(b) ? next(n) : placed.has(a) ? b : a;
        if (c !== undefined && !placed.has(c) && ok(c)) { uefaE.push([c, lastRound]); placed.add(c); enter(n); }
      }
    }
    return true;
  });
  // Intertoto-pladserne +0xe (0x903cc0): faste – Liechtenstein, San Marino, Moldova, Andorra, Bosnien 0, Skotland 1, England 1 efter 2001
  // (i 2001 går England til tælleren – 0x903e73); 2001: Frankrig 4, Tyskland 3, Portugal/Norge/Spanien/Rusland 0, Italien 1. Resten efter
  // tælleren over de ikke-faste lande: de 16 første 2, de næste 27 1, ellers 0 (Belgien 2 i 2000).
  const FIX: Record<string, number> = { Liechtenstein: 0, 'San Marino': 0, Moldova: 0, Andorra: 0, 'Bosnia-Herzegovina': 0, Bosnia: 0, Scotland: 1,
    ...(season === 2001 ? { France: 4, Germany: 3, Portugal: 0, Norway: 0, Spain: 0, Russia: 0, Italy: 1 } : { England: 1 }) };
  let free = 0;
  const uicPlaces = ranked.map((n) => (n in FIX ? FIX[n] : free++ < 16 || (n === 'Belgium' && season === 2000) ? 2 : free <= 43 ? 1 : 0));
  // assign_intertoto_places 0x904e30: landene i rangfølge igen og igen, til 60 klubber har en plads (0x905003/0x9050b3); koden 1 (indeks < 8),
  // 2 (< 12), ellers 3 regnes af tælleren FØR omløbet (indeks 0 i 2. gennemløb får 3) + landets k-te klub
  // [klub, kode]; klub −1 = en plads, originalen fylder med en klub, world-filen ikke har (landet uden flere klubber her – *afvigelse*, se nedenfor)
  const uicE: [number, number][] = [];
  const place = (c: number | undefined, n: string, code: number) => {
    if (c === undefined) { uicE.push([-1, code]); return; }
    if (placed.has(c)) return;
    uicE.push([c, code]); placed.add(c); enter(n);
  };
  const plId = Object.keys(g.leagues).find((id) => g.leagues[id].nation === g.nations.findIndex((x) => x.name === 'England') && g.leagues[id].tier === 1 && !g.leagues[id].hidden);
  // 0x903890 pick_english_intertoto_club: 2001 → ingen; ellers op til 6 frivillige (80 forsøg: tilfældig PL-klub uden menneske og plads), den med
  // den bedste placering (+0x5f, +30 uden for PL; under 100); ingen → tilfældige PL-klubber, til en uden plads findes
  const pickEnglish = (): number | undefined => {
    if (season === 2001 || !plId) return undefined;
    const team = g.comps[plId]?.clubs ?? [];
    if (!team.length) return undefined;
    const vol: number[] = [];
    for (let tries = 0; vol.length < 6 && tries < 0x50; tries++) {
      const c = team[rng.rand90(team.length)];
      if (!isHumanClub(c) && !placed.has(c)) vol.push(c);
    }
    let best: number | undefined, key = 100;
    for (const c of vol) {
      if (placed.has(c)) continue;
      const lg = g.clubs[c]?.league, t = lg ? prevTables[lg] : undefined, i = t ? t.indexOf(c) : -1;
      const k = (i < 0 ? 99 : i + 1) + (lg === plId ? 0 : 30);
      if (k < key) { key = k; best = c; }
    }
    if (best !== undefined) return best;
    if (!team.some((c) => !placed.has(c))) return undefined;
    for (;;) { const c = team[rng.rand90(team.length)]; if (!placed.has(c)) return c; }
  };
  const nextNonHuman = (n: string) => order(n).find((c) => !placed.has(c) && !isHumanClub(c));
  const pick = (n: string) => (n === 'England' ? pickEnglish() ?? nextNonHuman(n) : next(n));
  for (let cl = 0, idx = 0, pass = 0; uicE.length < 60; ) {
    const code = cl < 8 ? 1 : cl < 12 ? 2 : 3;
    if (cl === ranked.length) { idx = 0; cl = 0; if (++pass > 60) break; }
    const n = ranked[idx], k = uicPlaces[idx];
    if (n === 'England') {
      place(pick(n), n, code);
      if (k === 2) place(pick(n), n, code + 1);
    } else {
      for (let i = 0; i < k && uicE.length < 60; i++) place(pick(n), n, code + i);
    }
    cl++; idx = cl;
  }
  // *afvigelse*: originalen har alle landes klubber (også lande uden liga – Albanien, Færøerne, Irland …), world-filen ikke. Med alle klubber når
  // originalen 60 i første gennemløb (2001: 63 pladser); de manglende klubbers pladser beholder her koden (og dermed runden) og fyldes med de
  // nærmeste lande nedefra i rangfølgen med pladser (+0xe > 0, ikke England), én klub pr. land pr. omgang – til world-filen har klubberne
  const holes = uicE.filter((x) => x[0] < 0);
  for (let pass = 0; holes.length && pass < 60; pass++) {
    let got = false;
    for (let idx = ranked.length - 1; idx >= 0 && holes.length; idx--) {
      const n = ranked[idx];
      if (n === 'England' || uicPlaces[idx] <= 0) continue;
      const c = next(n);
      if (c === undefined) continue;
      holes.shift()![0] = c; placed.add(c); enter(n); got = true;
    }
    if (!got) break;
  }
  for (let i = uicE.length - 1; i >= 0; i--) if (uicE[i][0] < 0) uicE.splice(i, 1);
  // 0x522190: koden faldende, så omdømmet stigende
  uicE.sort((a, b) => b[1] - a[1] || (g.clubs[a[0]].rep - g.clubs[b[0]].rep));
  const u = rnd('UIC', 0).nw, u2 = rnd('UIC', 1).nw;
  const uic = [uicE.slice(0, u).map((x) => x[0]), uicE.slice(u, u + u2).map((x) => x[0]), uicE.slice(u + u2).map((x) => x[0])];
  // UefaCup::build_entrants 0x902b90 (efter Intertoto – 0x902fac/0x902fb3): under 118, så klubberne i klubtabellens rækkefølge (uden landsholdene)
  // fra lande, der ikke spilles (nation +0x11c = 0), med landets omdømme +0x8e under 2000 og uden Europa-plads (+0x1db = −1), kode 3; ingen
  // +0x11 (landets deltagere tælles kun i 0x904580)
  // 0x902c29..0x902c9d: +0xb2 = klubberne med kode ≥ 10 (playoff); grænsen er antallet − +0xb2/2 (0x902ca9/0x902ce2, 0x902d83: for mange → de sidste ud)
  const po = uefaE.filter((x) => x[1] >= 10).length;
  const over = () => uefaE.length - (po >> 1);
  if (over() < UEFA_SEEDED) {
    const active = new Set(g.activeNations);
    for (const c of Object.values(g.clubs)) {
      if (over() >= UEFA_SEEDED) break;
      if (placed.has(c.id) || active.has(c.nation) || !g.nations[c.nation] || !g.leagues[c.league] || !ok(c.id)) continue;
      if ((nationRepMem(g, c.nation) << 16 >> 16) >= 2000) continue;
      uefaE.push([c.id, 3]); placed.add(c.id);
    }
  }
  // 0x902dbf qsort 0x522190: koden faldende, så omdømmet (+0x80) stigende – kvalifikationsrunden tager de 82 første (rundetabellens +0x1c/+0x1e),
  // 1. runde resten: den 36. plads i 1. runde går til kvalifikationsklubben med det højeste omdømme (oraklet 14/7-01: Trabzonspor)
  while (over() > UEFA_SEEDED) uefaE.pop();
  const repOf = new Map(uefaE.map(([c]) => [c, clubRepMem(g, c)]));
  uefaE.sort((a, b) => b[1] - a[1] || repOf.get(a[0])! - repOf.get(b[0])!);
  // playoff-klubberne (kode ≥ 10) på pladserne 0..po−1 (runde 160: nye = po fra plads 0), kvalifikationsrunden de næste 82 − po/2
  const nq = rnd('UEFA', 0).nw - (po >> 1);
  const ids = uefaE.map((x) => x[0]);
  const uefa = [ids.slice(po + nq), ids.slice(po, po + nq), ids.slice(0, po)];
  return { cl, uefa, uic };
}

// ---------------------------------------------------------------- opsætningen

/** setupSeasonComps (newgame.ts) i ægte tilstand med den originale database: CL, UEFA Cup og Super Cup i originalens format */
export function cmSetupEurope(season: number, prevTables: Record<string, number[]>, cupWinners: Record<number, number>, from?: string): void {
  const g = gs();
  const s = uefaState(g, season);
  // forrige sæsons vindere (Super Cup og titelforsvarerne); første sæson: databasens sidste vindere (club_comp_history.dat, turnering 326/328:
  // 2000/01 = Bayern München og Liverpool; andre databaser fra world-cm.json – g.cmEuroDb.last)
  const byName = (nm: string) => Object.values(g.clubs).find((c) => c.name === nm)?.id;
  const last = g.cmEuroDb?.last;
  const lastW = (comp: number) => { const c = last?.[comp]?.[1]; return c !== undefined && g.clubs[c] ? c : undefined; };
  const clW = g.comps.CL?.meta?.cmEuro ? g.comps.CL.winner : last ? (season === g.season ? lastW(326) : undefined) : season === 2001 ? byName('FC Bayern München') : undefined;
  const uW = g.comps.UEFA?.meta?.cmEuro ? g.comps.UEFA.winner : last ? (season === g.season ? lastW(328) : undefined) : season === 2001 ? byName('Liverpool') : undefined;
  s.holders = { cl: clW, uefa: uW };
  for (const id of ['CL', 'UEFA', 'UECL', 'ESC', 'UIC']) delete g.comps[id];
  const ent = seedEuro(g, season, prevTables, cupWinners);
  const mk = (id: string, name: string, clubs: number[], entry: Record<string, number[]>, po = 0) => {
    const comp: Competition = { id, name, type: 'continental', nation: -1, tier: 0, clubs, table: [], ties: [], stage: '', finished: false, pending: 0,
      meta: { cmEuro: id, year: season, step: 0, entry, drawn: {}, roundsTotal: STEPS[id].length + (po ? 1 : 0), ...(po ? { cmPO: po } : {}), ...(from ? { cmFrom: from } : {}) } };
    g.comps[id] = comp;
    return comp;
  };
  const [grp, q3, q2, q1] = ent.cl;
  mk('CL', 'Champions League', [...grp, ...q3, ...q2, ...q1], { Q1: q1, Q2: q2, Q3: q3, G1: grp });
  // semifinalisternes playoff (UefaCup +0xb2): runde 160 før kvalifikationsrunden (meta.cmPO = +0xb2, entry.P)
  const po = ent.uefa[2].length;
  mk('UEFA', 'UEFA Cup', [...ent.uefa[2], ...ent.uefa[0], ...ent.uefa[1]], { ...(po ? { P: ent.uefa[2] } : {}), Q: ent.uefa[1], R1: ent.uefa[0] }, po);
  if (ent.uic[0].length) mk('UIC', 'Inter-Toto Cup', ent.uic.flat(), { R1: ent.uic[0], R2: ent.uic[1], R3: ent.uic[2] });
  if (clW !== undefined && uW !== undefined && clW !== uW) mk('ESC', 'European Super Cup', [clW, uW], { F: [clW, uW] });
  // ingen "qualify for"-nyhed ved opsætningen: originalen sender ingen (gruppernes status 6 → cmEuroGroupsDaily)
  g.cmEuroCatchUp = true;
}

// ---------------------------------------------------------------- næste sæson i juni

const EURO_IDS = ['CL', 'UEFA', 'UECL', 'ESC', 'UIC'];

/** Næste sæsons første lodtrækning: CL's 1./2. kvalifikationsrunde (EuropeanCup 0x583c50 stage −1: 26/6-2002, 25/6-2003) eller Intertoto's 1. runde
 *  (0x633300: 28/6-2002) – før sæsonskiftet 1/7 */
export function cmEuroFirstDraw(year: number): string {
  return [iso(year, dates(year, 'CLQ')[0][0]), iso(year, dates(year, 'UIC')[0][0])].sort()[0];
}

/** (16/11, ejerens fund B12) Originalen trækker næste sæsons CL-kvalifikation 26/6 – den nye sæsons turneringer findes altså før sæsonskiftet 1/7
 *  (CL-skærmen viste 27/6-02 "Second Qualifying Phase" for 2002/03). Her oprettes de på dagen for den første lodtrækning (*estimeret*: hvornår
 *  originalen opretter dem – tidligst landenes sæsonopdatering 20/6, senest lodtrækningen), med seedingen af de afsluttede ligaer og pokalvindere
 *  som ved sæsonskiftet. Den gamle sæsons turneringer gemmes i `g.cmEuroPrev` til sæsonskiftet (cmEuroRolloverStart). Kaldes af newDay før cmEuroDay. */
export function cmEuroNextSeason(g: GameState): void {
  if (!cmEuroOn(g) || g.cmEuroPrev || g.cmEuroNext) return;
  const cl = g.comps.CL;
  if (!cl?.meta?.cmEuro || metaOf(cl).year !== g.season) return;
  const year = g.season + 1;
  if (g.date < cmEuroFirstDraw(year) || g.date >= `${year}-07-01`) return;
  cmEuroPrepareNext(g, g.cmLastTables ?? {}, g.cmLastCupWin ?? {});
}

/** (16/11) Næste sæsons turneringer oprettes – ved hovedskiftet 20/6 (season.ts, sæsonskiftet pr. land i cmSeason.ts) eller ved den første
 *  lodtrækning. `tables`/`cups`: de lande med egen sæsondag (Norge, Sverige, Rusland, Finland …) har allerede skiftet sæson – deres afsluttede
 *  tabeller og pokalvindere gemmes ved deres skifte (g.cmLastTables/g.cmLastCupWin). */
export function cmEuroPrepareNext(g: GameState, tables: Record<string, number[]>, cups: Record<number, number>): void {
  if (!cmEuroOn(g) || g.cmEuroPrev || g.cmEuroNext) return;
  const cl = g.comps.CL;
  if (!cl?.meta?.cmEuro || metaOf(cl).year !== g.season) return;
  const year = g.season + 1;
  // de afsluttede ligaer og pokalvinderne (som seasonRollover – op-/nedrykningen er ikke sket endnu, men kun de bedste i de øverste rækker får pladser)
  const prevTables: Record<string, number[]> = { ...tables };
  for (const c of Object.values(g.comps)) if (c.type === 'league' && c.finished) prevTables[c.id] = finalOrder(c);
  const cupWinners: Record<number, number> = { ...cups };
  for (const c of Object.values(g.comps)) if (c.type === 'cup' && c.winner && c.nation >= 0 && !c.id.startsWith('SC-')) cupWinners[c.nation] = c.winner;
  const prev: Record<string, Competition> = {};
  for (const id of EURO_IDS) if (g.comps[id]) prev[id] = g.comps[id];
  cmSetupEurope(year, prevTables, cupWinners, g.date);
  g.cmEuroPrev = prev;
  // intet at spille før i dag (lodtrækningerne sker i cmEuroDay samme dag)
  g.cmEuroCatchUp = false;
}

const fromOf = (c: Competition) => (c.meta?.cmFrom as string | undefined) ?? '';
/** kampen hører til turneringens sæson (de nye turneringer oprettet i juni deler id med den afsluttede sæsons kampe – CupClassic m.fl.) */
export const cmInCompSeason = (c: Competition, f: Fixture): boolean => !c.meta?.cmFrom || f.date >= (c.meta.cmFrom as string);

/** seasonRollover's start: den afsluttede sæsons turneringer tilbage i g.comps (priser, omdømme, historik, trofæer regnes af dem), de nye og deres
 *  kampe til side, til setupSeasonComps (cmEuroRestoreNext) – sæsonskiftet rydder kampprogrammet */
export function cmEuroRolloverStart(g: GameState): void {
  const prev = g.cmEuroPrev;
  if (!prev) return;
  delete g.cmEuroPrev;
  const comps: Record<string, Competition> = {};
  for (const id of EURO_IDS) if (g.comps[id]) { comps[id] = g.comps[id]; delete g.comps[id]; }
  Object.assign(g.comps, prev);
  const fixtures: Fixture[] = [];
  const mini: Record<number, import('./types').MiniReport> = {};
  for (const f of Object.values(g.fixtures)) {
    const c = comps[f.comp];
    if (!c || f.date < fromOf(c)) continue;
    fixtures.push(f);
    delete g.fixtures[f.id];
    unindexFixture(f.id, f.date);
    const m = g.miniReports?.[f.id];
    if (m) { mini[f.id] = m; delete g.miniReports![f.id]; }
  }
  g.cmEuroNext = { comps, fixtures, mini };
}

/** setupSeasonComps: de nye turneringer fra juni tilbage (i stedet for cmSetupEurope). false = ingen (opret dem som før) */
export function cmEuroRestoreNext(g: GameState, season: number): boolean {
  const n = g.cmEuroNext;
  if (!n) return false;
  delete g.cmEuroNext;
  const any = n.comps.CL ?? Object.values(n.comps)[0];
  if (!any || metaOf(any).year !== season) return false;
  Object.assign(g.comps, n.comps);
  for (const f of n.fixtures) { g.fixtures[f.id] = f; indexFixture(f.id, f.date); }
  if (Object.keys(n.mini).length) Object.assign((g.miniReports ??= {}), n.mini);
  return true;
}

// ---------------------------------------------------------------- set_predicted_positions (Comp_Stats +0x72)

/** vt+0x5c set_predicted_positions → Comp_Stats +0x72 (0x4a2540) for turneringens klubber, sorteret med 0x4c08f0 (nøglen 0x4c0720, faldende).
 *  Champions League EuropeanCup 0x586900: knockout-rundetabellen (vt+0x3c stage 0xc: kvartfinale, semifinale, finale) bagfra – den sidste rundes
 *  kampe (+0x1a) to gange (først med pladsen 1, så med tælleren), de andre én gang – så 2 × 4 og 2 × 8 (gruppespillene), så kvalifikations-
 *  runderne (+0xa3/+0x3c) bagfra: 1, 2, 3, 3, 5×4, 9×4, 13×4, 17×8, 25×8, 33×16 … UEFA Cup og Intertoto Cup::0x5223a0: rundetabellen
 *  (+0xa3/+0x3c) fra næstsidste runde bagfra, den første to gange (UEFA Cup: 1, 1, 3, 3, 5×4, 9×8, 17×16 …), indtil klubberne slipper op.
 *  Kaldes ved turneringens opsætning (EuropeanCup 0x584f87, UefaCup::build_entrants 0x9030a0, IntertotoCup 0x6336c0) og for UEFA Cup'en igen,
 *  når den får nye hold (0x585a86 CL's Q3-tabere, 0x586311 1. gruppespils treere, 0x633e63/0x633e7c Intertoto-vinderne). meta.cmPP: klub → plads. */
export function cmEuroPredict(g: GameState, c: Competition): void {
  const m = metaOf(c);
  const order = compHooks.euroPredictOrder?.(g, [...c.clubs, ...((m.cmAdd as number[] | undefined) ?? [])]);
  if (!order) return;
  const pp = ((m.cmPP as Record<number, number> | undefined) ??= {});
  m.cmPP = pp;
  let k = 0, P = 1;
  const put = (pos: number) => { if (k < order.length) pp[order[k]] = pos & 0xff; k++; };
  if (m.cmEuro === 'CL') {
    const ko = CM_EURO_ROUNDS.CLKO, q = CM_EURO_ROUNDS.CLQ;
    for (let i = ko.length - 1; i >= 0; i--) {
      if (i === ko.length - 1) for (let j = 0; j < ko[i][10]; j++) { put(1); P++; }
      const A = P;
      for (let j = 0; j < ko[i][10]; j++) { put(A); P++; }
    }
    for (const n of [4, 4, 8, 8]) { const A = P; P += n; for (let j = 0; j < n; j++) put(A); }
    for (let i = q.length - 1; i >= 0; i--) { const A = P; for (let j = 0; j < q[i][10]; j++) { put(A); P++; } }
    return;
  }
  const R = cmEuroRows(m.cmEuro, m.cmPO);
  if (!R) return;
  for (let i = R.length - 2; i >= 0 && k < order.length; i--) {
    if (i === R.length - 2) for (let j = 0; j < R[i][10]; j++) { put(1); P++; }
    const A = P;
    for (let j = 0; j < R[i][10]; j++) { put(A); P++; }
  }
}

/** UEFA Cup'ens nye hold fra andre turneringer (0x585920, 0x586286, 0x633d40): club +0x1db = UEFA Cup'en (meta.cmAdd – cmClubEuroComp) og
 *  forudsigelsen igen */
function uefaAdd(g: GameState, clubs: number[]): void {
  const u = g.comps.UEFA;
  if (!u?.meta?.cmEuro || u.finished || !clubs.length) return;
  const m = metaOf(u);
  const add = ((m.cmAdd as number[] | undefined) ?? []).slice();
  for (const x of clubs) if (x !== undefined && !add.includes(x) && !u.clubs.includes(x)) add.push(x);
  m.cmAdd = add;
  cmEuroPredict(g, u);
}

// ---------------------------------------------------------------- dagen (Cup::update_for_date 0x51f890)

const drawDate = (m: EuroMeta, idx: number, table: string) => (table === 'CLG1' || table === 'CLG2' ? null : iso(m.year, dates(m.year, table)[idx][0]));

function stageTies(c: Competition, stage: string): Tie[] { return c.ties.filter((t) => t.stage === stage); }
const decided = (c: Competition, stage: string) => { const t = stageTies(c, stage); return t.length > 0 && t.every((x) => x.winner !== undefined); };
/** gruppespil 1 eller 2 er trukket og alle dets kampe spillet */
const groupsDone = (c: Competition, phase: '1' | '2') => {
  const keys = Object.keys(c.groups ?? {}).filter((k) => (phase === '2') === k.endsWith('2'));
  return keys.length > 0 && !Object.values(gs().fixtures).some((f) => f.comp === c.id && !f.result && f.stage?.startsWith('G') && (phase === '2') === f.stage.endsWith('2'));
};
const loserOf = (t: Tie) => (t.winner === t.a ? t.b : t.a);
function groupOrder(c: Competition, key: string): number[] { return sortTable((c.groups?.[key] ?? []).slice()).map((r) => r.club); }

/** holdene til et trin, eller null når et af dem endnu er ukendt (lodtrækningen udskydes – 0x51c4e9) */
function teamsFor(g: GameState, c: Competition, step: number): number[] | null {
  const m = metaOf(c);
  const [key] = stepsOf(m)[step];
  const prev = step > 0 ? stepsOf(m)[step - 1][0] : null;
  const entry = m.entry[key] ?? [];
  if (m.cmEuro === 'CL') {
    if (key === 'Q1') return entry;
    if (key === 'G1') return decided(c, 'Q3') ? [...entry, ...stageTies(c, 'Q3').map((t) => t.winner!)] : null;
    // (exact-cl3) de videre hold: 1. gruppespils vinder og toer pr. gruppe (0x585ab0's L), 2. gruppespils (0x586330) – til lodtrækningen og
    // advarselsnulstillingen 0x7e9180
    if (key === 'G2') return groupsDone(c, '1') ? G1.flatMap((k) => groupOrder(c, k).slice(0, 2)) : null;
    if (key === 'QF') return groupsDone(c, '2') ? G2.flatMap((k) => groupOrder(c, k).slice(0, 2)) : null;
    if (!prev || !decided(c, prev)) return null;
    // kamptræet 0x5241e0 (exact-cltree): vinderen af forrige rundes kamp t på side a/b af den kamp, træet peger på (0x51b097) – rundens liste
    // 0x51d2d0 = [kamp 0 a, kamp 0 b, kamp 1 a, …] (spil fra før træet: kampenes rækkefølge)
    const tree = (m.cmTree as Record<string, CmTreeLink[]> | undefined)?.[prev];
    const won = stageTies(c, prev).map((t) => t.winner!);
    if (!tree) return [...entry, ...won];
    const slots: number[] = [];
    won.forEach((w, t) => { const l = tree[t]; slots[2 * l.tie + (l.a ? 0 : 1)] = w; });
    return slots;
  }
  if (m.cmEuro === 'UEFA') {
    if (key === 'P') return entry;
    if (!prev || !decided(c, prev)) return key === 'Q' && !prev ? entry : null;
    if (key === 'Q') return [...entry, ...stageTies(c, prev).map((t) => t.winner!)];
    const winners = stageTies(c, prev).map((t) => t.winner!);
    const cl = g.comps.CL;
    if (key === 'R1') {
      // CL's Q3-tabere (0x585920) og Intertoto-finalens vindere (IntertotoCup::update_for_date 0x633d40)
      const uic = g.comps.UIC;
      if ((cl && !decided(cl, 'Q3')) || (uic && !decided(uic, 'F'))) return null;
      return [...entry, ...(cl ? stageTies(cl, 'Q3').map(loserOf) : []), ...(uic ? stageTies(uic, 'F').map((t) => t.winner!) : []), ...winners];
    }
    if (key === 'R3') { if (!cl || !groupsDone(cl, '1')) return cl ? null : winners; return [...winners, ...['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((k) => groupOrder(cl, k)[2]).filter((x) => x !== undefined)]; }
    return winners;
  }
  if (m.cmEuro === 'UIC' && key !== 'R1') return prev && decided(c, prev) ? [...entry, ...stageTies(c, prev).map((t) => t.winner!)] : null;
  return entry;
}

/** sim.ts newDay: lodtrækningerne på deres dato (eller dagen efter, at holdene kendes); `end` = efter dagens kampe (CL's faseskift 0x5851d0) */
export function cmEuroDay(g: GameState, end = false): void {
  if (!cmEuroOn(g)) return;
  if (end) {
    const c = g.comps.CL;
    if (!c?.meta?.cmEuro || c.finished) return;
  }
  // set_predicted_positions ved opsætningen: første dag med turneringerne efter forkørslen/indhentningen før spilstarten (0x4c0720 læser
  // konditionen 0x62c400, der opdaterer posterne – i forkørslen ville det flytte dens kampdage, oraklet 2001: Intertoto 1/8); også gamle spil
  if (!end && !g.cmEuroCatchUp) for (const id of ['CL', 'UEFA', 'UIC']) { const c = g.comps[id]; if (c?.meta?.cmEuro && !c.finished && !c.meta.cmPP) cmEuroPredict(g, c); }
  // IntertotoCup 0x633d40: finalens vindere til UEFA Cup'en
  const uic = g.comps.UIC, uefa = g.comps.UEFA;
  if (!end && uic?.meta?.cmEuro && uefa?.meta?.cmEuro && !uefa.meta.cmUic && decided(uic, 'F')) { uefa.meta.cmUic = 1; uefaAdd(g, stageTies(uic, 'F').map((t) => t.winner!)); }
  for (const id of end ? ['CL'] : ['UIC', 'CL', 'UEFA', 'ESC']) {
    const c = g.comps[id];
    if (!c?.meta?.cmEuro || c.finished) continue;
    for (let guard = 0; guard < 3; guard++) {
      const m = metaOf(c);
      if (m.step >= stepsOf(m).length) break;
      const [key, table, idx] = stepsOf(m)[m.step];
      // (5/12) Champions League's næste fase (gruppespil 1/2, kvartfinalen) trækkes ikke på en dato: Cup::update_for_date 0x51f890 (0x51f8cb–
      // 0x51f904) kalder vt+0x28 = 0x5851d0, når alle under-turneringer er færdige – stage + 1 → 0: draw_phase1_groups 0x585290, 8:
      // draw_phase2_groups 0x585ab0, 12: draw_quarter_finals 0x586330 (+ set_up_round 0x51c800 → nyheden 0x14) – samme dag som de sidste
      // kampe, efter dem (oraklet frø 1: CL QF-nyheden 13/3 tidspunkt 2, rundetabellens lodtrækningsdato er 14/3). Her: `end` (sim.ts newDay
      // før datoskiftet, efter dagens kampe).
      const adv = id === 'CL' && (key === 'G1' || key === 'G2' || key === 'QF');
      if (adv !== end) break;
      const dd = drawDate(m, idx, table);
      if (!adv && dd && g.date < dd) break;
      const teams = teamsFor(g, c, m.step);
      if (!teams) break;
      // 0x585ab0 @0x585bef / 0x586330 @0x5864e8: organets (comp +0x50) advarselstal nulstilles for de videre klubber (0x7e9180)
      if (adv && key !== 'G1') cmDiscResetBookings(g, rbOfComp(g, id), teams);
      drawStep(g, c, key, table, idx, teams);
      m.drawn[key] = g.date;
      m.step++;
    }
  }
}

// ---------------------------------------------------------------- lodtrækningerne

const nationOf = (g: GameState, c: number) => g.clubs[c]?.nation ?? -1;
const seedOf = (g: GameState, c: number) => g.cmClubRep?.[c] ?? (g.clubs[c]?.rep ?? 0) * 100;

/** parrer holdene: 0x400 seedet (bedste halvdel mod den anden), +0xb & 4 lande adskilt, ellers tilfældigt; hjemmeholdet tilfældigt */
function pairTeams(g: GameState, teams: number[], r: Rnd): [number, number][] {
  const list = rng.shuffle(teams.slice());
  const sep = (r.b0b & 4) !== 0;
  let pairs: [number, number][] = [];
  if (r.f0d & 0x400) {
    list.sort((a, b) => seedOf(g, b) - seedOf(g, a));
    const half = Math.floor(list.length / 2);
    const top = list.slice(0, half), bot = rng.shuffle(list.slice(half));
    pairs = top.map((t, i) => [t, bot[i]] as [number, number]);
    if (bot.length > half) pairs.push([bot[half], -1]);
  } else {
    for (let i = 0; i < list.length; i += 2) pairs.push([list[i], list[i + 1] ?? -1]);
  }
  if (sep) {
    for (const p of pairs) {
      if (p[1] < 0 || nationOf(g, p[0]) !== nationOf(g, p[1])) continue;
      const q = pairs.find((o) => o !== p && o[1] >= 0 && nationOf(g, o[1]) !== nationOf(g, p[0]) && nationOf(g, o[0]) !== nationOf(g, p[1]));
      if (q) [p[1], q[1]] = [q[1], p[1]];
    }
  }
  return pairs.map(([a, b]) => (b >= 0 && rng.chance(0.5) ? [b, a] : [a, b]) as [number, number]);
}

function codes(r: Rnd, leg: number): Fixture['cm'] {
  const two = r.legs === 2;
  return { w30: two ? r.id + (leg === 1 ? 3 : 4) : r.id, b34: r.idx, b3a: r.b17, b3c: r.venue & 0x8004 ? 1 : 0, f38: r.f0d, f38dec: two && leg === 2 ? r.f0f : undefined };
}

/** Cup::draw_round 0x51c410 → 0x522610 (dobbeltkampe, spil med g.cmClash): for hver kamp i rundens tabel den første senere kamp, hvis hjemmehold i
 *  første ben (side a – eller side b, andet ben) har samme stadion (club +0x69): den senere kamps sider byttes, så de to klubber ikke har hjemmekamp
 *  samme dag (Lazio/Roma, Milan/Inter …) */
function sharedStadiumSwap(g: GameState, pairs: [number, number][]): void {
  const st = (c: number) => (c < 0 ? undefined : g.cmCrowd?.[c]?.[3]);
  const same = (x: number, y: number) => { const a = st(x), b = st(y); return a !== undefined && a >= 0 && a === b; };
  for (let i = 0; i < pairs.length; i++) {
    for (let j = i + 1; j < pairs.length; j++) {
      if (pairs[i][1] < 0 || pairs[j][1] < 0) continue;
      if (same(pairs[i][0], pairs[j][0]) || same(pairs[i][1], pairs[j][1])) {
        pairs[j] = [pairs[j][1], pairs[j][0]];
        break;
      }
    }
  }
}

function createTies(g: GameState, c: Competition, stage: string, r: Rnd, date: string, pairs: [number, number][]): void {
  c.stage = stage;
  if (r.legs === 2 && g.cmClash === 1) sharedStadiumSwap(g, pairs);
  for (const [a, b] of pairs) {
    if (b < 0) {
      // et hold uden modstander (for få deltagere i world-filen): videre uden kamp
      c.ties.push({ id: g.nextId.tie++, a, b: a, legs: 1, stage, fx: [], winner: a });
      continue;
    }
    const tie: Tie = { id: g.nextId.tie++, a, b, legs: r.legs === 2 ? 2 : 1, stage, fx: [] };
    c.ties.push(tie);
    const f1 = newFixture(c.id, date, a, b, 1, { stage, tieId: tie.id, leg: 1, slot: r.slot, cm: codes(r, 1) });
    cmPlaceFixture(g, f1);
    if (tie.legs === 2) cmPlaceFixture(g, newFixture(c.id, addDays(date, r.gap), b, a, 2, { stage, tieId: tie.id, leg: 2, slot: r.slot, cm: codes(r, 2) }));
    // Cup::set_up_round 0x51cb90: lodtrækningens nyhed (type 0x14, cmCupNews.ts) – rundens +0x0d & 0x100 → først ved dateringen 0x51ebe0 (ikke porteret)
    if (!(r.f0d & 0x100)) cmCupDrawNews(g, c, f1, date, tie.legs);
  }
}

const G1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const G2 = ['A2', 'B2', 'C2', 'D2'];

// ---------------------------------------------------------------- gruppernes status (0x684cd0 → 0x686670 type 0xc)
/** Gruppen er en League (0x68b100 fra draw 0x585290 / 0x585ab0): 4 hold, dobbeltturnering (+0x3c = 2), zonerne +0xbe..+0xc1 = [2, 0, 0, 0],
 *  +0xd9 = 8, +0x44 = gruppens indeks (0–7, 2. gruppespil 8–11), +0x3a = etapen (1085 + gi / 1093 + gi), +4 = Champions League. League::update_table_
 *  positions 0x684cd0 (vt+0x94, efter dagens gruppekampe – vt+0x14 0x6847c0) med d9 = 8: bedst/dårligst mulige plads (uden målforskel; afgjorte
 *  rækker står), og ligger den dårligst mulige plads i zone 0 (top 2) med status 0xff/1 → status 6. d9 har hverken 1 (mester), 0x20 (0xfe) eller
 *  nedrykningszoner: grupperne giver kun status 6 – "failed to qualify"-teksterne i 0x584550 nås ikke. Den nye status → vt+0x40 0x686670: CL's
 *  vt+0x44 0x584ae0 (historikken 0x86bdd0, returnerer 0) og nyheden type 0xc (pladser klub, CL, +0x44, 6, +0x3a, 0) til klubbens manager 0x7861e0.
 *  Visningen 0x77de82 → CL's vt+0x48 0x584550 → 0x4b4590: 0x9a3e74 (flag 0) / 0x9a3ed4 (flag 1). */
export function cmEuroGroupsDaily(g: GameState): void {
  if (!cmEuroOn(g)) return;
  const c = g.comps.CL;
  if (!c?.meta?.cmEuro || !c.groups) return;
  const m = c.meta as Record<string, unknown>;
  const gp = ((m.gp ??= {}) as Record<string, number>);
  const gst = ((m.gst ??= {}) as Record<string, Record<number, number[]>>);
  for (const [list, base] of [[G1, 1085], [G2, 1093]] as const) {
    list.forEach((key, gi) => {
      const grp = c.groups?.[key];
      if (!grp?.length) return;
      // +0xc9: gruppen har fået resultater siden sidst
      const played = grp.reduce((a, r) => a + r.p, 0);
      if ((gp[key] ?? 0) === played) return;
      gp[key] = played;
      const rows = sortTable(grp.slice()), n = rows.length;
      const st = (gst[key] ??= {});
      const R = rows.map((r) => (st[r.club] ??= [1, n, 0xff]));
      const a7 = (n - 1) * 2, c2 = 3;
      // zone 0 (top 2) fra toppen – rækker med status 0xfe/0xfc/3 springes over
      const A: number[] = new Array(n).fill(0xff);
      let cnt = 2;
      for (let di = 0; di < n && cnt > 0; di++) { const s = R[di][2]; if (s !== 0xfe && s !== 0xfc && s !== 3) { A[di] = 0; cnt--; } }
      for (let i = 0; i < n; i++) {
        const r = R[i];
        if (r[0] === r[1]) continue;
        const gi2 = rows[i].p, mi = (a7 - gi2) * c2 + rows[i].pts;
        let b = i + 1;
        for (let j = 0; j < i; j++) {
          const gj = rows[j].p, pj = rows[j].pts;
          if (gi2 < a7 && gj < a7) { if (mi >= pj) b--; }
          else if (gj < a7) { if (mi === pj) b--; }
          else if (gi2 < a7) { if (mi >= pj) b--; }
        }
        let w = i + 1;
        for (let k = i + 1; k < n; k++) {
          const gk = rows[k].p, mk = (a7 - gk) * c2 + rows[k].pts;
          if (gi2 < a7 && gk < a7) { if (mk >= rows[i].pts) w++; }
          else if (gk < a7) { if (mk >= rows[i].pts) w++; }
          else if (gi2 < a7) { if (mk === rows[i].pts) w++; }
        }
        r[0] = b & 0xff; r[1] = w & 0xff;
      }
      for (let i = 0; i < n; i++) {
        const r = R[i];
        if (A[r[1] - 1] !== 0 || (r[2] !== 0xff && r[2] !== 1)) continue;
        r[2] = 6;
        const club = rows[i].club;
        asOwner(club, () => addNews({ cat: 'match', key: 'cmcup.g6', params: { club: g.clubs[club]?.short ?? g.clubs[club]?.name ?? '', fc: c.name, fs: base + gi, body: 'cmcup.b.9a3ed4' }, link: { kind: 'comp', id: c.id } }));
      }
    });
  }
}

function createGroup(g: GameState, c: Competition, key: string, gi: number, clubs: number[], days: number[], stageBase: number, b44: number): void {
  c.groups ??= {};
  c.groups[key] = clubs.map(emptyRow);
  // gruppen er en League (0x68b100): klubrækkerne efter klub-id, League::create_fixtures 0x6835c0 (cmFixtures.cmLeaguePairs) med CL's
  // parametre (exact-cl 14/12, oraklets 22/8-01: turnering 326, +0x3c = 2 ben, +0xa9 = 6 rækker, +0xd9 = 8, +0x40 = året, +0x44 = b44) –
  // 0x686a70 trækker rand(30000) pr. gruppe; skemarækken (0x68a030, 326: 0 1 2 4 5 3) = spilledagen
  const pairs = cmLeaguePairs({
    comp: 326, clubs: clubs.slice().sort((a, b) => a - b), year: metaOf(c).year, legs: 2, rows: 6, flags: 8, b44, seed: g.seed ?? 0,
    stadium: (x) => { const s = g.cmCrowd?.[x]?.[3]; return s !== undefined && s >= 0 ? s : undefined; },
    near: (s) => g.cmStadNear?.[s], rand: (n) => rng.rand90(n),
  });
  for (const p of pairs) {
    const f = newFixture(c.id, iso(metaOf(c).year, days[p.row]), p.home, p.away, p.row + 1, { stage: `G${key}`, slot: 2, cm: { w30: 0, w32: stageBase + gi, b34: p.row, b3a: 8, f38: 0 } });
    cmPlaceFixture(g, f);
  }
}

/** fordel holdene i grupper á 4: én fra hvert seedningslag, lande (og 1. gruppespils grupper) adskilt når det kan lade sig gøre */
function drawGroups(pots: number[][], n: number, avoid: (c: number, grp: number[]) => boolean): number[][] {
  const groups: number[][] = Array.from({ length: n }, () => []);
  pots.forEach((pot, p) => {
    const order = rng.shuffle([...Array(n).keys()]);
    for (const c of rng.shuffle(pot.slice())) {
      const free = order.filter((i) => groups[i].length === p);
      const gi = free.find((i) => !avoid(c, groups[i])) ?? free[0] ?? order.find((i) => groups[i].length < 4)!;
      groups[gi].push(c);
    }
  });
  return groups;
}

function drawStep(g: GameState, c: Competition, key: string, table: string, idx: number, teams: number[]): void {
  const m = metaOf(c);
  if (table === 'CLG1') {
    // draw_phase1_groups 0x585290: 32 hold i 4 seedningslag à 8
    // (exact-cl 14/12) instruktion for instruktion (cmEuroDraw.ts, skygget mod oraklets 22/8-01: 109/109 rand, grupperne ens): holdene i
    // spillets rækkefølge (de 16 direkte, så Q3-vinderne), +0x1df = indgangsrunden (G1 1, Q3 2, Q2 3, Q1 4), +0x80 omdømmet, +0x53 landet
    const codeOf = (x: number) => (m.entry.G1?.includes(x) ? 1 : m.entry.Q3?.includes(x) ? 2 : m.entry.Q2?.includes(x) ? 3 : 4);
    const drawn = cmDrawPhase1Groups(teams.map((x) => ({ club: x, code: codeOf(x), rep: clubRepMem(g, x), nation: nationOf(g, x) })), (n) => rng.rand90(n));
    // under 32 hold: originalen viser en fejlboks og laver ingen grupper (0x5853ba) – spillet fordeler dem som før
    const groups = drawn ? drawn.map((grp) => grp.filter((x) => x >= 0))
      : drawGroups([0, 1, 2, 3].map((p) => teams.slice().sort((a, b) => seedOf(g, b) - seedOf(g, a)).slice(p * 8, p * 8 + 8)), 8, (cl, grp) => grp.some((o) => nationOf(g, o) === nationOf(g, cl)));
    const days = dates(m.year, 'CLG1');
    // 0x585290 (0x5857f8–0x585810): hvert hold i 1. gruppespil får 1.800.000 (Prize) og et koefficientpoint
    groups.forEach((grp, gi) => { for (const x of grp) { cmEuroAddPoints(g, x, 1); compHooks.prize?.(x, 1_800_000); } createGroup(g, c, G1[gi], gi, grp, days[gi], 1085, gi); });
    c.stage = 'G';
    // 0x585920–0x585a86: Q3-taberne til UEFA Cup'en (+0x1db = [0x9cf6f0]) og UEFA Cup'ens set_predicted_positions
    uefaAdd(g, stageTies(c, 'Q3').map(loserOf));
    return;
  }
  if (table === 'CLG2') {
    // draw_phase2_groups 0x585ab0 (exact-cl3 14/12, instruktion for instruktion – cmEuroDraw.ts, skygget mod oraklets 7/11-01): pr. gruppe i
    // 1. gruppespil vinderen og toeren, landet og landets omdømme (+0x8e); 5 byt med rand(4) pr. hold, op til 20 nye forsøg
    const list: CmPhase2Entry[] = [];
    G1.forEach((k, gi) => groupOrder(c, k).slice(0, 2).forEach((x, place) => { const n = nationOf(g, x); list.push({ club: x, group: gi, place, nation: n, nationRep: nationRepMem(g, n) }); }));
    const groups = cmDrawPhase2Groups(list, (n) => rng.rand90(n)).map((grp) => grp.filter((x) => x >= 0));
    const days = dates(m.year, 'CLG2');
    // 0x585ab0 (0x58605a–0x586072): 2. gruppespil 1.200.000 pr. hold
    groups.forEach((grp, gi) => { for (const x of grp) { cmEuroAddPoints(g, x, 1); compHooks.prize?.(x, 1_200_000); } createGroup(g, c, G2[gi], gi, grp, days[gi], 1093, 8 + gi); });
    c.stage = 'G2';
    // 0x586282–0x586311: 1. gruppespils treere til UEFA Cup'en (firerne −1 – cmClubEuroComp) og UEFA Cup'ens set_predicted_positions
    uefaAdd(g, G1.map((k) => groupOrder(c, k)[2]).filter((x) => x !== undefined));
    return;
  }
  // med playoff (+0xb2) har UEFA Cup'ens øvrige runder idx + 1 (0x9025c0 – fixture +0x34)
  const r0 = rnd(table, idx);
  const r = table === 'UEFA' && m.cmPO ? { ...r0, idx: r0.idx + 1 } : r0;
  const date = iso(m.year, dates(m.year, table)[idx][1]);
  let pairs: [number, number][];
  if (m.cmEuro === 'CL' && key === 'QF') {
    // draw_quarter_finals 0x586330 (exact-cl3 14/12, cmEuroDraw.ts): fire grupper i lodtrukken rækkefølge a, b, c, d – listen [a.1, b.2, a.2, b.1,
    // c.1, d.2, c.2, d.1], kampene parvis med listens første hjemme i 1. kamp (oraklet 13/3-02: kamprækkerne 0-1 2-3 4-5, 7-6 efter stadiondelingen)
    const L = cmDrawQuarterFinals(G2.map((k) => groupOrder(c, k)), (n) => rng.rand90(n));
    pairs = [];
    for (let i = 0; i < 8; i += 2) pairs.push([L[i], L[i + 1]]);
    // Cup_Stage 0x522e00 (arg 11 = 1) → kamptræet 0x5241e0: kvartfinale → semifinale (rand(2) × 4) → finale (rand(1) × 2)
    const ko = CM_EURO_ROUNDS.CLKO.map((_, i) => rnd('CLKO', i));
    const tree = cmCupTree(ko.map((x) => x.ties), ko.map((x) => (x.f0d & 0x200) !== 0), (n) => rng.rand90(n));
    m.cmTree = { QF: tree[0], SF: tree[1] };
  } else if (m.cmEuro === 'CL' && m.cmTree && (key === 'SF' || key === 'F')) {
    // draw_round 0x51c410: semifinalen (+0x0d 0, +0x0b 0) og finalen (+0x0d 0x83) blandes af randomize_round_teams 0x51e220 fra træets liste
    // (0x51d2d0); set_home_teams_for_round 0x51e870 (+0x0b 0) bytter ikke – side a hjemme i 1. kamp
    pairs = cmRandomizeRound(teams, r.ties, (n) => rng.rand90(n));
  } else if (key === 'F' && teams.length === 2 && m.cmEuro !== 'ESC') {
    pairs = [[teams[0], teams[1]]];
    if (rng.chance(0.5)) pairs = [[teams[1], teams[0]]];
  } else if (r.f0d & 0x200) {
    // 0x51c5e4: 0x200 → ingen blanding (0x51e220 springes over); 0x51e870 (b0b 0, turneringens +0x24 = −1) bytter ikke – pladsernes rækkefølge,
    // den første hjemme i 1. kamp (playoff-runden 160: koden faldende, så omdømmet stigende)
    pairs = [];
    for (let i = 0; i < teams.length; i += 2) pairs.push([teams[i], teams[i + 1] ?? -1]);
  } else {
    pairs = pairTeams(g, teams, r);
  }
  // draw_round 0x51c647: nyheden 0x27 ("draw today") til de menneskelige hold i lodtrækningen – ikke ved fast parring (0x200), finaler (+0x1a < 2)
  // og draw_quarter_finals 0x586330 (kalder ikke 0x51c410)
  if (r.ties >= 2 && !(r.f0d & 0x200) && !(m.cmEuro === 'CL' && key === 'QF')) cmCupDrawTodayNews(g, c, teams, r.id, 0, false);
  createTies(g, c, key, r, date, pairs!);
}

// ---------------------------------------------------------------- resultaterne

/** recordResult (competitions.ts) for en europæisk kamp efter originalens format: point til landet (0x583b10/0x633290: 2 for sejr, 1 hver for uafgjort) */
export function cmEuroResult(f: Fixture): void {
  const g = gs();
  const res = f.result;
  if (!res) return;
  if (res.hg > res.ag) cmEuroAddPoints(g, f.home, 2);
  else if (res.ag > res.hg) cmEuroAddPoints(g, f.away, 2);
  else { cmEuroAddPoints(g, f.home, 1); cmEuroAddPoints(g, f.away, 1); }
  // 0x583b8d–0x583bfe: gruppekampene (fixture +0x42 = gruppen 0–11) i Champions League – sejr 200.000 til vinderen, uafgjort 100.000 til hver
  if (f.comp === 'CL' && f.stage?.startsWith('G')) {
    if (res.hg === res.ag) { compHooks.prize?.(f.home, 100_000); compHooks.prize?.(f.away, 100_000); }
    else compHooks.prize?.(res.hg > res.ag ? f.home : f.away, 200_000);
  }
}

/** finalen er spillet: titelforsvarerne til næste sæson */
export function cmEuroFinished(c: Competition): void {
  const g = gs();
  if (!g.cmUefa || !c.winner) return;
  g.cmUefa.holders = { ...(g.cmUefa.holders ?? {}), ...(c.id === 'CL' ? { cl: c.winner } : c.id === 'UEFA' ? { uefa: c.winner } : {}) };
}

/** Forkørslen 0x5cc850, trinnet 'matches': dagens europæiske kampe (Intertoto, CL's kvalifikation) på dagen `d` (g.date er sat til den) – lodtrækningerne
 *  først (Cup::update_for_date 0x51f890), så dagens kampe. `play` = sim.ts simulateFixture. */
export function cmEuroPlayDay(g: GameState, d: string, play: (f: Fixture) => void): void {
  if (!g.cmEuroCatchUp) return;
  const ids = new Set(['UIC', 'CL', 'UEFA', 'ESC']);
  const userClub = g.userClub;
  try {
    cmEuroDay(g);
    for (const f of Object.values(g.fixtures).filter((x) => ids.has(x.comp) && !x.result && x.date === d)) play(f);
    cmEuroDay(g, true);
  } finally {
    g.userClub = userClub;
  }
}

/** Forkørslen 0x5cc850: de europæiske kampe før spillets startdato (CL's 1. kvalifikationsrunde 11/7-2001) spilles som computerkampe, dag for dag
 *  med lodtrækningerne imellem. `play` = sim.ts simulateFixture. */
export function cmEuroCatchUp(g: GameState, play: (f: Fixture) => void): void {
  if (!g.cmEuroCatchUp) return;
  g.cmEuroCatchUp = false;
  const today = g.date;
  const ids = new Set(['UIC', 'CL', 'UEFA', 'ESC']);
  let d = Object.values(g.fixtures).filter((f) => ids.has(f.comp) && !f.result).map((f) => f.date).sort()[0];
  const first = Object.values(g.comps).filter((c) => c.meta?.cmEuro).map((c) => drawDate(metaOf(c), 0, stepsOf(metaOf(c))[0][1])).filter(Boolean).sort()[0];
  if (first && (!d || first < d)) d = first;
  if (!d || d >= today) return;
  const userClub = g.userClub;
  try {
    for (; d < today; d = addDays(d, 1)) {
      g.date = d;
      cmEuroDay(g);
      const todays = Object.values(g.fixtures).filter((f) => ids.has(f.comp) && !f.result && f.date === d);
      for (const f of todays) play(f);
      cmEuroDay(g, true);
    }
  } finally {
    g.date = today;
    g.userClub = userClub;
  }
  cmEuroDay(g);
}

