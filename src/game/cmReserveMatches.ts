// Originalens reservekampe – turneringen "Reserve" (club_comp.dat 87 = [0x9cf684], reservemanageren [0xb74434]) i cm0102.exe 3.9.68.
// Afkodet 20/11-2026 (~/cm0102-engine/notes/reserve-matches.md, afsnittet "Reservekampene for de spilbare klubber"). Alle databaser: nye
// spil får kontakten g.cmRsv ved spilstarten (newgame.ts) – aldrig gated på databasen eller tilstanden.
//
//   0x5aaf00  FIXTURE_MANAGER (hvert tidspunkt): onsdag (ugedag 2, 0 = mandag) → 0x7e6380(i dag + 3); torsdag (3) → 0x7e6380(i dag + 3) og
//             0x7e6380(i dag + 1). Lørdag/søndag: gårsdagens reservekampe uden et menneske (0x600a50(klub, 1, 1, 0, 0)) fjernes fra listen.
//   0x7e6380  reservekampene for førsteholdenes kampe på dato D: reservedatoen R = D + 2, når D er en fredag, ellers D − 2 (lørdag → torsdag,
//             søndag → fredag, fredag → søndag). Pr. række i nøglelandstabellen 0xb63d60 med landet indlæst (+0x11c) – ikke Frankrig
//             [0x9cf300] – og pr. tidspunkt 0..2: hver kamp på D i landet, hvis turnering er en kørende liga (0x4b0700) og som 0x7e6ba0
//             godkender, kopieres: turneringen = Reserve, +0x3a = 1, +0x40 = +0x41 = 0 (reservesiderne), dato R, hjemme- og udeholdet BYTTET
//             (undtagen i Tyrkiet [0x9cf4dc]), stadion = den nye hjemmeklubs +0x6e (aldrig sat i databasen) ellers +0x69 – er det optaget den
//             dag (0x5ae870), oprettes kampen ikke. add_fixture 0x5aa680(kopien, 1): et sammenstød (0x5ad780: en anden kamp for et af holdene
//             samme dag – 0x5adba0 springer dag ±1/±2 over for +0x3a = 1) med type ≥ 1 → en 0x7e6f20-turnering (Reserve) droppes (0x5aa951).
//   0x7e6ba0  (kamp, 1): runde-/navnekoderne +0x30 ≠ 0 / +0x32 ∈ {0x418, 0x419, 0xa0} → nej (ligakampe har 0); hjemmeklubben i Tyrkiet kun
//             i divisionen [0x9cf8d4] (−1 i databasen → aldrig); 26/12 → nej; hjemmeklubben i Scottish Premier [0x9cf5dc] eller Tyrkiet: hvert
//             hold skal have mindst 15 spillere ≤ 21 år; begge klubber reservehold (0x542740); pr. klub over truppens 50 pladser: tom plads → t,
//             spiller i klubben (+0x39) uden skade (0x62c400 = 0): id < [0xae2364] → r, ikke førsteholdet (+0x5e & 1 = 0) → n (rigtig → nr);
//             n < 11 kræver r ≤ 36 og t ≥ 14 − n (fyldspillerne 0x90d2f0 har plads); menneskets klub kræver n ≥ 11 og nr ≥ 1.
//   kampen    MATCH_DAY som alle kampe (hele motoren): udtagelsen 0x6db500 sætter hold+0x19 = 1, +0x1a = 0 for reservesiden – pick_team 0x6dbc50
//             (aiTeam.ts reserveExclusion/aiTeamSetup): computerens 14 bedste "førsteholdsspillere" (0x6e2000 med 14 masker, flag 0x8520c2) er
//             udelukket, flagene 0x20100 ^ 0x80000 uden tilfældige tal; menneskets reserver vælges af assistenten (0x600e90) blandt spillerne
//             uden for førsteholdet (seniorer kun når de står i reserveudtagelsen 0x8972c0 – den findes ikke i spillet). Ingen tilskuere
//             (init_match 0x6b86c9). Efter kampen 0x6b5f00: 0x6b6cc0 (omdømme/moral – 0x6d3610/0x6d3de0 med reserveturneringens +0x69, b40 = 0),
//             0x4ca6d0 intet (+0x40 = 0), Discipline 0x55ca00 som en venskabskamp (ligaorganerne, uden afsoning) + RulingBody 0x7e8278 (lige
//             rødt kort med kode ≥ 10 dømmes), 0x62c080 halv træthed (+0x40 = 0), 0x7c0d70 kategori 1, FinanceTable 0x59a5d0 (0 tilskuere:
//             omkostningerne delt), spejderne 0x7b5be0. Intet: tilladelsen 0x8c39f0, bestyrelsen 0x6951e0, priserne 0x4134c0, Staff_Records
//             0x868830 (+0x3a = 1), Club_Records 0x444930 (0x7e6f20), 0x7f8c00's første del, tabellen.
//
// "Control Reserve Team" (+0x9a05, rsvControlled – 3/12): setupTeam 0x6db80a–0x6db996 kopierer menneskets taktik for reservesiden (0x5fbe20 sætter
// HUMAN_MANAGER +0x9a69 = 1, 0x5fbd00 → g.resTactic) og bruger, når han styrer reserverne (0x5fd480 ≠ 0), sin egen udtagelse 0x6dbb80: hver plads
// 0..10+bænk fra reserveudtagelsen 0x8968f0(klub, plads, 1) – en skadet (0x62c400 = 2), udelukket (0x55d270) eller landsholdsudtaget (0x7757d0)
// spiller lades tom, intet fyldes op; ellers assistenten 0x600e90 → pick_team. Nyheden 0x25 (0x7e6f70) kun uden kontrol.
// Efter kampen tømmes reserveudtagelsen for et menneske, der ikke styrer reserverne (run_match_steps 0x6b992e → 0x896fe0(klub, 1, 0, 0),
// rsvClearSelection); på ferie styrer assistenten (rsvControlled). MATCH_DAY 0x6b4546–0x6b45f8 (4/12, sim.ts playReserveDay): 0x600a50(klub, 0,
// fixture+0x44/+0x45, mgr, 0) er sand for reservesiden kun med 0x5fd480 ≠ 0 og uden ferie → 0x765480(mgr)+0xe2 = kampen, 0x4542f0(mgr,
// reserve = 1): dagsløkken stopper, og mennesket spiller selv kampen (udskiftningerne hans). Ikke porteret: Belgiens bænk (0x7e6631–0x7e6648:
// hjemmeklubbens land = Belgien [0x9cf244] → kopiens +0x4d = (+0x4d & 0xff44) | 0x44 – Belgien er ikke spilbart i 2001; +0x4d's bit 0x40 og
// bænkens nibble i motoren ikke afkodet). (0x5ad780's landsholdsudtagelser 0x776fc0 er med i clash.)
import type { GameState, MatchReport, MiniReport, Player, Tactic } from './types';
import { autoSelect, newTactic } from './tactics';
import { packReport } from './miniReport';
import { addDays, ageOn } from './dates';
import { fixturesOn, squad } from './state';
import { callupOk, cmWeekday } from './cmCalendar';
import { hasReserveTeam, linkedClub } from './cmBTeam';
import { asOwner, isHumanClub, ownerOf, withHuman } from './humans';
import { addNews } from './state';
import { cmFitOn, cmFitRead } from './cmFitnessGame';
import { cmGeneratedNow } from './cmPlayerData';
import { onHoliday } from './cmHoliday';

/** spillets turnerings-id for reservekampene (ikke i g.comps – som venskabskampene en "turnering uden tabel") */
export const RSV_COMP = 'RSV';
/** club_comp.dat's "Reserve" ([0x9cf684] = 87 i 3.9.60/3.9.68 og 2026/27-opdateringen; omdømmet +0x69 = 1) */
export const RSV_CM_ID = 87;

export interface CmRsvFixture { id: number; date: string; home: number; away: number }
export interface CmRsvState {
  /** de oprettede, endnu ikke spillede reservekampe */
  fx: CmRsvFixture[];
  /** næste kamp-id (negativt i spillet: −(1e9 + n)) */
  next: number;
  /** spillede reservekampe i alt (måling) */
  played?: number;
  /** menneskeklubbernes seneste reserveresultater (reservevisningens kampprogram) */
  hist?: { d: string; h: number; a: number; hg: number; ag: number }[];
  /** den seneste spillede dags reservekampe for alle klubber ("Reserves Latest", 0x723dd2): mål som [minut, hold, spiller, selvmål] */
  day?: { d: string; r: CmRsvResult[] };
  /** hver menneskeklubs seneste reservekamp (reservevisningens Last Match, 0x4671e0) med den kompakte kamprapport */
  last?: Record<number, CmRsvResult & { d: string; mini?: MiniReport }>;
}
export interface CmRsvResult { id: number; h: number; a: number; hg: number; ag: number; s: [number, number, number, number][] }

export const cmRsvOn = (g: GameState) => !!g.cmRsv && !g.draft;
export function cmRsvNewGame(g: GameState): void { if (!g.draft) g.cmRsv = { fx: [], next: 1 }; }
export const rsvFixtureId = (n: number) => -(1e9 + n);
export const isRsvFixture = (f: { comp: string } | undefined) => f?.comp === RSV_COMP;

const nationName = (g: GameState, n: number | undefined) => g.nations[n ?? -1]?.name ?? '';
/** club_comp.dat-id'et for en af spillets turneringer ("CM<n>") */
const cmId = (comp: string | undefined) => { const m = /^CM(\d+)$/.exec(comp ?? ''); return m ? +m[1] : -1; };
/** [0x9cf5dc] Scottish Premier Division */
const SCO_PREMIER = 34;

/** 0x4b0700: turneringen er en kørende liga (ligatype, spillet, med klubber) */
function runningLeague(g: GameState, comp: string): boolean {
  const c = g.comps[comp];
  return !!c && c.type === 'league' && !g.leagues[comp]?.hidden && c.clubs.length > 0;
}

/** 0x62c400 ≠ 0: skadet eller genoptræner */
function hurt(g: GameState, p: Player): boolean {
  if (cmFitOn(g)) return cmFitRead(g).status(p) !== 0;
  return !!p.injury;
}
/** +0x5e & 1: førsteholdet (spillets Player.reserves / cmPlace 1 = reserverne) */
export const rsvSenior = (p: Player) => !(p.cmPlace === 1 || (p.cmPlace === undefined && p.reserves));
// id < [0xae2364] (0x7e6d5e m.fl.): cmGenerated – regens med PLAYER_REGEN har den pensioneredes staffpost (0x7abac0)
const real = (p: Player) => !cmGeneratedNow(p);

/** 0x7e6ba0's optælling for én klub; null = afvist */
function clubOk(g: GameState, cid: number, date: string, young: number): boolean {
  let empty = 0, reals = 0, ns = 0, nsReal = 0, yng = 0;
  const ps = squad(cid);
  empty = Math.max(0, 50 - ps.length);
  for (const p of ps) {
    if (p.club !== cid || hurt(g, p)) continue;
    if (real(p)) reals++;
    if (young >= 0 && ageOn(p.dob, date) <= 21) yng++;
    if (rsvSenior(p)) continue;
    if (real(p)) nsReal++;
    ns++;
  }
  if (ns < 11 && (reals > 36 || empty < 14 - ns)) return false;
  if (isHumanClub(cid) && (ns < 11 || nsReal < 1)) return false;
  return yng >= young;
}

/** 0x7e6ba0(kamp, 1) for en ligakamp */
function fixtureOk(g: GameState, f: { date: string; home: number; away: number; comp: string }): boolean {
  const H = g.clubs[f.home], A = g.clubs[f.away];
  if (!H || !A) return false;
  // hjemmeklubben i Tyrkiet: kun divisionen [0x9cf8d4] (−1 i databasen)
  if (nationName(g, H.nation) === 'Turkey') return false;
  // Boxing Day
  if (f.date.slice(5) === '12-26') return false;
  const young = cmId(H.league) === SCO_PREMIER ? 15 : -1;
  if (!hasReserveTeam(g, f.home) || !hasReserveTeam(g, f.away)) return false;
  return clubOk(g, f.home, f.date, young) && clubOk(g, f.away, f.date, young);
}

/** klubbens stadion (club +0x69 → cmCrowd[3]) */
const stadiumOf = (g: GameState, cid: number) => g.cmCrowd?.[cid]?.[3] ?? -1;

/** 0x5ae870: en anden kamp på stadionet den dag (spillets kampe og de oprettede reservekampe) */
function stadiumBusy(g: GameState, st: CmRsvState, home: number, date: string): boolean {
  const s = stadiumOf(g, home);
  if (s < 0) return false;
  for (const id of fixturesOn(date)) { const f = g.fixtures[id]; if (f && stadiumOf(g, f.home) === s) return true; }
  return st.fx.some((r) => r.date === date && stadiumOf(g, r.home) === s);
}

/** 0x5ad780: en anden kamp for et af holdene samme dag. 0x5ad780 kalder 0x5adba0 for dagene −1, 0, +1 (og ±2), men 0x5adba0 returnerer
 *  straks for en kamp med +0x3a = 1 (reservekampen) og en forskydning ≠ 0 (0x5adc3b–0x5adc41) – kun dagen selv tæller. Intet sammenstød →
 *  0x776fc0 (0x5adb5b, uden hensyn til +0x3a): mere end 2 landsholdsudtagne spillere i en af klubberne dagen før/samme dag/dagen efter → kode
 *  0x15 → droppet (fx torsdagen efter landskampene 14/11 og 24/4) */
function clash(g: GameState, st: CmRsvState, home: number, away: number, date: string): boolean {
  const hit = (h: number, a: number) => h === home || h === away || a === home || a === away;
  for (const id of fixturesOn(date)) { const f = g.fixtures[id]; if (f && hit(f.home, f.away)) return true; }
  if (st.fx.some((r) => r.date === date && hit(r.home, r.away))) return true;
  return !callupOk(g, { home, away, comp: RSV_COMP }, date);
}

/** 0x7e6380(D): reservekampene for førsteholdenes ligakampe på D */
export function cmRsvCreate(g: GameState, D: string): number {
  const st = g.cmRsv;
  if (!st) return 0;
  const R = cmWeekday(D) === 4 ? addDays(D, 2) : addDays(D, -2);
  let n = 0;
  for (const nat of g.activeNations) {
    const nn = nationName(g, nat);
    if (nn === 'France') continue;
    for (const id of fixturesOn(D)) {
      const f = g.fixtures[id];
      if (!f || f.result || g.comps[f.comp]?.nation !== nat || !runningLeague(g, f.comp)) continue;
      if (!fixtureOk(g, f)) continue;
      const [home, away] = nn === 'Turkey' ? [f.home, f.away] : [f.away, f.home];
      if (stadiumBusy(g, st, home, R) || clash(g, st, home, away, R)) continue;
      st.fx.push({ id: rsvFixtureId(st.next++), date: R, home, away });
      n++;
    }
  }
  return n;
}

/** 0x5aaf00's del for reservekampene: dagligt ved dagens start */
export function cmRsvDaily(g: GameState): void {
  if (!cmRsvOn(g)) return;
  const wd = cmWeekday(g.date);
  if (wd === 2 || wd === 3) cmRsvCreate(g, addDays(g.date, 3));
  if (wd === 3) cmRsvCreate(g, addDays(g.date, 1));
}

/** dagens reservekampe (fjernes fra listen – de spilles nu) */
export function cmRsvTake(g: GameState): CmRsvFixture[] {
  const st = g.cmRsv;
  if (!st || !st.fx.length) return [];
  const today = st.fx.filter((r) => r.date <= g.date);
  if (today.length) st.fx = st.fx.filter((r) => r.date > g.date);
  return today.filter((r) => r.date === g.date);
}

/** nyheden 0x25 (0x7e6f70) – "X Reserves win/draw/lose"; titlen og brødteksten er exe'ens (31862-31870, med stadion når hjemmeklubben har
 *  et), set fra sidens klub. Hjemmeklubben et landshold (0x53b900 @0x7e6faa) → intet (reservekampene her er altid klubbernes). Reservesiden
 *  (+0x40/+0x41 ≠ 0 ved kaldet – alle målte kald, exact-phase 253/321-2001) giver kun en nyhed, når klubben er et B-hold: 0x540a50(klub, &ud, 1)
 *  ≠ 0 og ud = 0 (0x7e6fd3–0x7e6fe7); ellers (fx Arsenals reserver, 253-2001: oraklet 0 nyheder) intet. Modtageren er klubbens menneske eller
 *  moderklubbens (0x7875e0(klub), ellers 0x7875e0(0x540a50(klub, 0, 1)) @0x7e6ff7/0x7e7020), og intet, når han styrer reserverne (0x5fd480 @0x7e704a) */
function rsvNews(g: GameState, r: CmRsvFixture, hg: number, ag: number): void {
  for (const mine of [r.home, r.away]) {
    const l = linkedClub(g, mine);
    if (!l || l.first) continue;                                                    // 0x7e6fdd/0x7e6fe7
    const owner = isHumanClub(mine) ? mine : isHumanClub(l.other) ? l.other : 0;
    if (!owner || rsvCtrlFlag(g, owner)) continue;                                  // 0x7e704a: 0x5fd480 uden ferietjek
    const home = mine === r.home, opp = home ? r.away : r.home, a = home ? hg : ag, b = home ? ag : hg;
    const key = a > b ? 'res.win' : a === b ? 'res.draw' : 'res.loss';
    const venue = g.clubs[r.home]?.stadium ?? '';
    asOwner(owner, () => addNews({ cat: 'match', key, params: { team: g.clubs[mine]?.name ?? '', opp: g.clubs[opp]?.name ?? '', a, b, ...(venue ? { venue } : {}) }, link: { kind: 'club', id: mine } }));
  }
}

/** HUMAN_MANAGER +0x9a05 (0x5fd480) for klubbens menneske: "Control Reserve Team" valgt (managermenuen 0x75ebd5 → 0x5fd590). Kun en klub med
 *  reservehold (menuvalget findes kun når 0x542740). Læses rå (uden ferietjek) af nyheden 0x7e6f70 og run_match_steps' nulstilling 0x6b992e. */
export function rsvCtrlFlag(g: GameState, club: number): boolean {
  if (!isHumanClub(club) || !hasReserveTeam(g, club)) return false;
  const o = ownerOf(club);
  return o ? withHuman(o, () => !!g.manager?.ctrlRes) : club === g.userClub && !!g.manager?.ctrlRes;
}

/** 0x600a50(klub, 0, 1, 0, 0) ≠ 0 og 0x5fd480 ≠ 0 for reservesiden: mennesket styrer selv klubbens reservehold og er ikke på ferie (b = 0 →
 *  +0x9a01 / 0x5fe040 gør klubben til computerens). Bruges af udtagelsen 0x6db82a/0x6db8cc (setupTeam: menneskets egen reserveudtagelse
 *  0x6dbb80 i stedet for assistentens 0x600e90 → pick_team) og af udskiftningerne: genvalget 0x6c57b1–0x6c581d (og samme formel i 0x6d0b60)
 *  lader computeren skifte for et menneskes hold, når holdet er en reserveside (engine+0x904b = hold +0x19), klubben ikke er et landshold
 *  (0x53b900) og han ikke styrer reserverne (0x5fd480 = 0) – eller når han er på ferie (0x5fd210); styrer han dem, skifter computeren ikke. */
export function rsvControlled(g: GameState, club: number): boolean {
  if (!rsvCtrlFlag(g, club)) return false;
  const o = ownerOf(club);
  return !(o ? withHuman(o, () => onHoliday(g)) : onHoliday(g));
}

/** run_match_steps 0x6b98f2–0x6b9947 / 0x6b9947–0x6b99a3 → 0x6baad3 (og de andre udgange 0x6ba7c2/0x6ba81f …): for hver reserveside (+0x40/
 *  +0x41 = 0), hvis et menneske har klubben (0x600a50(klub, 1, 1, 0, 0) – også på ferie) og IKKE styrer reserverne (0x5fd480 = 0):
 *  0x896fe0(klub, 1, 0, 0) – reserveudtagelsen (0x8982b0(klub, 1)) tømmes, alle 20 pladser = −1 (0x897114). */
export function rsvClearSelection(g: GameState, club: number): void {
  if (!isHumanClub(club) || rsvCtrlFlag(g, club)) return;
  const o = ownerOf(club);
  if (o) withHuman(o, () => { g.resTactic = undefined; });
  else if (club === g.userClub) g.resTactic = undefined;
}

/** reserveskærmens udtagelse første gang (og menneskets reserveudtagelse, før han har gemt en): reservespillerne i 4-4-2 – `available`
 *  regner reserverne som ikke ledige til førsteholdet, så de tælles med her */
export function rsvDefaultTactic(_g: GameState, club: number): Tactic {
  return autoSelect(newTactic('4-4-2'), squad(club).filter((p) => p.reserves).map((p) => ({ ...p, reserves: undefined })));
}

/** kampens resultat gemmes: dagens liste ("Reserves Latest"), menneskeklubbernes program og seneste kamp (Fixtures/Last Match i reservevisningen) og nyheden */
export function cmRsvRecord(g: GameState, r: CmRsvFixture, hg: number, ag: number, rep?: MatchReport): void {
  const st = g.cmRsv;
  if (!st) return;
  st.played = (st.played ?? 0) + 1;
  const res: CmRsvResult = { id: r.id, h: r.home, a: r.away, hg, ag, s: (rep?.events ?? []).filter((e) => e.k === 'goal').map((e) => [e.m, e.t, e.og ? 0 : e.p ?? 0, e.og ? 1 : 0]) };
  if (st.day?.d !== r.date) st.day = { d: r.date, r: [] };
  st.day.r.push(res);
  if (isHumanClub(r.home) || isHumanClub(r.away)) {
    (st.hist ??= []).push({ d: r.date, h: r.home, a: r.away, hg, ag });
    if (st.hist.length > 40) st.hist.splice(0, st.hist.length - 40);
    const mini = rep ? packReport(rep, (id) => g.players[id]?.number) : undefined;
    for (const c of [r.home, r.away]) if (isHumanClub(c)) (st.last ??= {})[c] = { ...res, d: r.date, ...(mini ? { mini } : {}) };
    rsvNews(g, r, hg, ag);
  }
}

/** reservevisningens kampprogram for en menneskeklub (0x45ccf0): kommende og spillede reservekampe i sæsonen, efter dato */
export function cmRsvRows(g: GameState, club: number): { d: string; opp: number; home: boolean; res?: [number, number] }[] {
  const st = g.cmRsv;
  if (!st) return [];
  const from = `${g.season}-07-01`, to = `${g.season + 1}-07-01`;
  const mine = (a: number, b: number) => a === club || b === club;
  const rows = [
    ...(st.hist ?? []).filter((x) => mine(x.h, x.a) && x.d >= from && x.d < to).map((x) => ({ d: x.d, opp: x.h === club ? x.a : x.h, home: x.h === club, res: (x.h === club ? [x.hg, x.ag] : [x.ag, x.hg]) as [number, number] })),
    ...st.fx.filter((x) => mine(x.home, x.away)).map((x) => ({ d: x.date, opp: x.home === club ? x.away : x.home, home: x.home === club })),
  ];
  return rows.sort((a, b) => a.d.localeCompare(b.d));
}

/** kun til tests/målinger */
export const _test = { fixtureOk, clubOk, stadiumBusy, clash };
