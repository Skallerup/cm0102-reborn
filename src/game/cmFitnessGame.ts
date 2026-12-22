// Konditionsmodulet (cmFitness.ts – originalens injury.cpp) koblet til spillet: spilstarten, dagen, kampene og aflæsningerne.
// Kun den originale database i ægte tilstand (cmActive); ellers gør intet her noget, og spillets egen model (sim.ts) gælder.

import { bumpScan } from './scanEpoch';
import { registerCarry } from './carry';
import type { Competition, Fixture, GameState, MatchReport, Player } from './types';
import { setAbroadHook, cmActive, cmBodyOn, cmGenerated, cmLogic, cmNumbersOn, cmStaffStateInit, setCmPlayerCtx } from './cmPlayerData';
import {
  applyMatchEffects, clearKnocks, clubSeason, condition, currentInjury, matchCondition, setMatchCondition, dayNum, fatigue, fitIso, fitRand, hasSeasonRow, initRecords, initSquadFitness, injuryDaily, injuryStatus,
  HURT, newFit, recordKnock, recoverFatigue, setKnockHook, syncPlayer, trainingLoad, updateFitness, type CmInjury, type FitCtx, type MatchEntry,
} from './cmFitness';
import { addNews, fixturesOn, gs, hasGame, loanPlacement, onGameSwitch, pickNumber, pushCareerLine, rebuildIndexes, squad } from './state';
import { asOwner, isHumanClub } from './humans';
import { humanClub0 } from './cmHoliday';
import { cmRand } from './cmPlayerData';
import { cmTrainPlayer, humanLevels, setTrainCtx } from './cmTraining';
import { setDevCtx } from './cmDevelop';
import { registerPrerun, runPrerun } from './cmPrerun';
import { cmInMemory, cmPlayerJob, cmRetireInjury, npStaffMap } from './cmRetire';
import { intlHooks } from './hooks';
import { CM_SETUP_INJURIES, CM_SETUP_LOANS } from './data/cmPreseason';
import { cmPermitMove } from './cmPermit';
import { addInjury } from './cmFitness';

const pname = (p: Player) => `${p.first} ${p.last}`.trim();
/** modulet gælder: en CM-database i ægte tilstand (cmBodyOn – 2001 og fra 18/11 2026/27-spil startet med modulet), ikke draft-ligaen */
export const cmFitOn = (g: GameState) => cmBodyOn(g) && !g.draft;

/** formålene for talrækken (en pr. kaldested, så rækkefølgen inden for et formål er originalens) */
const SALT = { daily: 1, recover: 2, match: 3, read: 4, init: 5, prerun: 6, setup: 7, late: 8 } as const;

// Bosman F340: fra den nærmeste turneringskamp i dag eller senere følger vi
// klubbens kampe baglæns. Et hul på over 21 dage afbryder kæden (ny sæson).
const MATCH_GAP = 21, MAX_EXTENSION = 85;
function competitiveRun(g: GameState, today: number): Map<number, number> {
  const first = new Map<number, number>();
  for (let day = today + MATCH_GAP; day >= today - MAX_EXTENSION - MATCH_GAP; day--) {
    for (const id of fixturesOn(fitIso(day))) {
      const f = g.fixtures[id];
      if (!f || f.pp || !g.comps[f.comp]) continue;
      for (const club of [f.home, f.away]) {
        const next = first.get(club);
        if (day >= today || (next !== undefined && next - day <= MATCH_GAP)) first.set(club, day);
      }
    }
  }
  return first;
}

type FitFns = Pick<FitCtx, 'squadOf' | 'human' | 'human0' | 'humanClubs' | 'news' | 'retire' | 'onDuty' | 'intl' | 'inEurope' | 'stillPlaying' | 'train'>;
/** (hastighed) kontekstens funktioner afhænger kun af (spil, dag) – bygget én gang pr. dag i stedet for pr. aflæsning (linkPlayerCtx
 *  laver en kontekst for hver spiller, kontrakten spørger om); talrækken er stadig ny for hver kontekst som før */
let FIT_FNS: { g: GameState; today: number; f: FitFns } | null = null;
onGameSwitch(() => { FIT_FNS = null; });
function fitFns(g: GameState, today: number): FitFns {
  if (FIT_FNS && FIT_FNS.g === g && FIT_FNS.today === today) return FIT_FNS.f;
  let runs: Map<number, number> | undefined;
  const f: FitFns = {
    squadOf: (club) => squad(club),
    human: (club) => isHumanClub(club),
    human0: (club) => humanClub0(g, club),
    // 0x62e010: menneskemanagernes klubber (forkørslen før spillets start har ingen – cmFitStart sættes i den første dag)
    humanClubs: () => (g.cmFitStart && today >= dayNum(g.cmFitStart) ? humanClubIds(g) : []),
    news: (kind, p, inj) => injuryNews(g, kind, p, inj),
    // 0x62da70/0x62dbc6 → PLAYER_REGEN::schedule_injury_retirement 0x7a7f20 med skadens dage (+0x2a – cmRetire.ts)
    retire: (p, days) => cmRetireInjury(g, p, days, today),
    onDuty: (p) => intlDuty?.(p) ?? false,
    intl: (p, days, type) => intlHooks.withdraw?.(p, days, type),
    inEurope: (club) => cmClubEuro(g, club) > -1,
    stillPlaying: (club, end) => today > end && today - end <= MAX_EXTENSION &&
      ((runs ??= competitiveRun(g, today)).get(club) ?? Infinity) <= end,
    train: (p) => cmTrainPlayer(g, p, 0x62d312),
  };
  FIT_FNS = { g, today, f };
  return f;
}

export function fitCtx(g: GameState, salt: number, today = dayNum(g.date)): FitCtx {
  const f = fitFns(g, today);
  // npStaffMap tæller staben (O(stab)) pr. kald: opslaget hentes én gang pr. kontekst (træningsskadernes træk 0x62b8f2 – én løkke pr. dag;
  // personer bliver ikke ikke-spillerstab i løkken). Pr. kald gjorde det spilstarten 2½ gang langsommere (v0.48.101).
  let npM: ReturnType<typeof npStaffMap> | undefined;
  return { g, today, rand: fitRand(g, today, salt), ...f, job: (p) => cmPlayerJob(g, p, npM ??= npStaffMap(g)) };
}

/** landsholdsopholdet (staff +0x24 og datoen 0x76e040) – international.ts sætter den (undgår en cirkulær import) */
let intlDuty: ((p: Player) => boolean) | null = null;
export function setIntlDuty(f: (p: Player) => boolean): void { intlDuty = f; }
/** spilleren er på landsholdsophold lige nu (staff +0x24 ≠ 0) – cmKnow.ts */
export const intlOnDuty = (p: Player): boolean => intlDuty?.(p) ?? false;

/** club +0x1db: den europæiske turnering, klubben er med i lige nu (−1 = ingen). Skrives af de europæiske turneringers kode
 *  (0x4c6430 ved tildelingen af pladserne, 0x585ab0/0x586330 videre til næste turnering eller −1 ved udslagning); oraklets værdier
 *  326/328/330 = turneringernes id'er (Champions League, UEFA Cup og den tredje – rækkefølgen 326 → 328 ses, når et CL-hold ryger ned).
 *  Hos os: en ufærdig kontinental turnering, klubben er med i og ikke slået ud af (seneste dobbeltkamp ikke tabt; i ligafasen alle;
 *  efter ligafasen uden dobbeltkamp: de 8 bedste i tabellen) → CL 326, UEFA 328, andre 330. Læses af 0x62ce30 og 0x83cb40. */
export function cmClubEuro(g: GameState, club: number): number {
  const c = cmClubEuroComp(g, club);
  return !c ? -1 : c.id === 'CL' ? 326 : c.id === 'UEFA' ? 328 : 330;
}

const inGroups = (c: Competition, keys: string[], club: number) => keys.some((k) => c.groups?.[k]?.some((r) => r.club === club));
const CL_G1 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], CL_G2 = ['A2', 'B2', 'C2', 'D2'];
const KO = new Set(['QF', 'SF', 'F']);

/** turneringen bag club +0x1db (cmClubEuro) – null = −1. (25/11) Som originalen også efter kvalifikationen: draw_phase1_groups 0x585290
 *  (0x585920–0x585a6a) sætter CL's Q3-tabere til UEFA Cup'en ([0x9cf6f0]), draw_phase2_groups 0x585ab0 (0x586282–0x586301) 1. gruppespils
 *  treere til UEFA Cup'en og firere til −1, draw_quarter_finals 0x586330 (0x586605/0x586625) 2. gruppespils treere og firere til −1 og
 *  IntertotoCup 0x633d40 (0x633e20–0x633e56) finalens vindere til UEFA Cup'en – de tilføjede står i UEFA Cup'ens meta.cmAdd (cmEurope.ts). */
export function cmClubEuroComp(g: GameState, club: number): Competition | null {
  // (hastighed 24/11) for…in i stedet for Object.values: samme rækkefølge, men intet nyt array pr. kald – kaldes for hver spiller hver dag i
  // forkørslen (closeSeason); med Maximum og alle ligaer var det forhåndsvisningens tungeste del af fitness-trinnet
  for (const k in g.comps) {
    const c = g.comps[k];
    if (c.type !== 'continental' || c.finished) continue;
    const add = (c.meta as { cmAdd?: number[] } | undefined)?.cmAdd;
    if (!c.clubs.includes(club) && !add?.includes(club)) continue;
    const mine = c.ties.filter((t) => t.a === club || t.b === club);
    const last = mine.length ? mine[mine.length - 1] : undefined;
    let alive: boolean;
    if (c.id === 'CL' && c.meta?.cmEuro && c.groups && inGroups(c, CL_G1, club)) {
      // gruppespillene: efter kvartfinalernes lodtrækning kun knockout-holdene, efter 2. gruppespils lodtrækning dets hold, ellers 1. gruppespils
      if (c.ties.some((t) => KO.has(t.stage))) alive = !!last && KO.has(last.stage) && (last.winner === undefined || last.winner === club);
      else if (CL_G2.some((k) => c.groups![k])) alive = inGroups(c, CL_G2, club);
      else alive = true;
    } else if (!c.ties.length) alive = true;
    else if (last) alive = last.winner === undefined || last.winner === club;
    // uden egne dobbeltkampe og før tabellen findes: klubben går først ind i en senere runde (Man Utd i CL's gruppespil – oraklets spilstart:
    // +0x1db = 326 allerede 14/7, så 0x598800 giver transferbudgettets europæiske tillæg)
    else {
      const entry = (c.meta as { entry?: Record<string, number[]> } | undefined)?.entry;
      const later = !c.table.length && (!!add?.includes(club) || (!!entry && Object.values(entry).some((ids) => ids.includes(club))));
      alive = later || c.table.slice(0, 8).some((r) => r.club === club);
    }
    if (alive) return c;
  }
  return null;
}

/** 0x7e5780(dage, buf, 0x32, 1): periodens ord i den omtrentlige form (arg 4 ≠ 0) – heltalsdivision som exe'en (trunc).
 *  < 1 tom, 1 "one day", < 6 "a few days", < 9 "about a week", < 14 "about ten days", < 28 "about <d/7> weeks", < 40 "about a month",
 *  < 365 "about <d/30+1> months", < 450 "about a year", < 630 "about 18 months", < 910 "about 2 years", ellers "about <d/365> years". */
export function cmPeriodApprox(days: number): { range: string; rn?: number } {
  const d = days | 0;
  if (d < 1) return { range: '' };
  if (d === 1) return { range: 'injury.r.day' };
  if (d < 6) return { range: 'injury.r.few' };
  if (d < 9) return { range: 'injury.r.week' };
  if (d < 14) return { range: 'injury.r.ten' };
  if (d < 28) return { range: 'injury.r.weeksN', rn: Math.trunc(d / 7) };
  if (d < 40) return { range: 'injury.r.month' };
  if (d < 365) return { range: 'injury.r.monthsN', rn: Math.trunc(d / 30) + 1 };
  if (d < 450) return { range: 'injury.r.year' };
  if (d < 630) return { range: 'injury.r.m18' };
  if (d < 910) return { range: 'injury.r.years2' };
  return { range: 'injury.r.yearsN', rn: Math.trunc(d / 365) };
}

/** menneskemanagernes klubber (singleplayer: g.userClub; flere mennesker: hver deres) */
function humanClubIds(g: GameState): number[] {
  return g.humans?.length ? g.humans.map((h) => (h.pid === g.active ? g.userClub : h.userClub) ?? 0) : [g.userClub ?? 0];
}

function injuryNews(g: GameState, kind: 'injury' | 'recovered' | 'light', p: Player, inj: CmInjury): void {
  if (!p.club) return;
  const key = `cm${inj.t}`;
  // 0x630ee0(staff, 0, type, 0, +0x28 − +0x2a) fra 0x62e010: "<spiller> resumes light training" / "… has resumed light training following his <skade>."
  if (kind === 'light') { asOwner(p.club, () => addNews({ cat: 'injury', key: 'injury.cmLight', params: { player: pname(p), injury: key, days: ((inj.w28 - inj.w2a) << 16) >> 16 }, link: { kind: 'player', id: p.id } })); return; }
  if (kind === 'recovered') asOwner(p.club, () => addNews({ cat: 'injury', key: 'news.recovered', params: { player: pname(p), last: p.last, injury: key }, link: { kind: 'player', id: p.id } }));
  // CM 01/02 (strengene i cm0102.exe): overskriften "Keane injured" / "suffers injury" / "injury shocker" / "Injury blow for …" / "out for …",
  // brødteksten "X will be out of action for <periode> after he suffered <skade>." Overskriften (0x77bc80, nyhed 0x7d0 fra 0x62dca0 –
  // 0x780615/0x78068c): r = (plads 4 = skadetypen (byte) + plads 0 = staff) % 3; plads 7 = skadens +0x28 > 100 → shocker/blow/out for,
  // ellers injured/suffers/out for. Staff = spillerens id i spillet. Ikke porteret: kategori 0 (sygdom, 0x62ec00 → "struck down with",
  // 0xa66740) og 0xc (typerne 0x4d–0x51, 0x78049d) – de får her de almindelige. Periodens ord: 0x7e5780(+0x28, buf, 0x32, 1) i overskrift (0x780642) og brødtekst (0x780782).
  else asOwner(p.club, () => addNews({ cat: 'injury', key: `injury.o.h${[[0, 1, 4], [2, 3, 4]][inj.w28 > 100 ? 1 : 0][(inj.t + Math.max(0, p.id)) % 3]}`, params: { player: pname(p), last: p.last || pname(p), injury: key, ...cmPeriodApprox(inj.w28), days: inj.w2a }, link: { kind: 'player', id: p.id } }));
  void g;
}

/** konditionsmodulets aflæsninger til kontraktens opdatering 0x4cb250 (cmPlayerData.ts): 0x62c400 og sæsontabellen for klubbens land
 *  (0x669340 → 0xb63d60 +0x2a/+0x39: i dag efter starten og før slutningen – tabellens år følger clubSeason, *estimeret*) */
function unlinkPlayerCtx(): void { linked = false; setTrainCtx(null); setDevCtx(null); setCmPlayerCtx({}); }
function linkPlayerCtx(g0: GameState): void {
  linked = true;
  // spillet læses ved kaldet, ikke ved koblingen: newDay's landskampe (intlDaily) kører før dagens cmFitDay og brugte ellers gårsdagens
  // GameState-objekt – efter en indlæsning (eller dagens Web Worker, ui/dayRunner.ts) et andet objekt end det aktuelle
  const cur = () => (hasGame() ? gs() : g0);
  // træningen 0x8b1750 (0x8b39f0: skadestatus 2 → skemaet "No Training") og udviklingen 0x5ce2d0 (trætheden 0x62c3d0, skadens +0x2c 0x62ed70)
  setTrainCtx({
    injured: (p) => injuryStatus(fitCtx(cur(), SALT.read), p) === 2,
    human: (club) => isHumanClub(club),
    rand: (p, salt) => cmRand(cur().seed ?? 0, p.id, dayNum(cur().date), 0x8b1750, salt),
  });
  setDevCtx({
    fatigue: (p) => fatigue(p),
    injuryW2c: (p) => { const e = currentInjury(fitCtx(cur(), SALT.read), p); return e ? e.w2c : null; },
  });
  setCmPlayerCtx({
    fatigue: (p) => fatigue(p),
    injury: (p) => injuryStatus(fitCtx(cur(), SALT.read), p),
    injuryW2c: (p) => { const e = currentInjury(fitCtx(cur(), SALT.read), p); return e ? e.w2c : null; },
    inSeason: (club) => {
      const g = cur(), n = g.clubs[club]?.nation, today = dayNum(g.date);
      if (!hasSeasonRow(n)) return false;
      const [inS, start, end] = clubSeason(n, today);
      return inS && today > start && today < end;
    },
  });
}

/** de rigtige spillere i "staff-tabellens" rækkefølge (id – heltalsnøgler kommer i stigende orden) */
function realPlayers(g: GameState): Player[] {
  // regens med PLAYER_REGEN har den pensioneredes staffpost (0x7abac0) – under [0xae2364] som de andre (0x62c2f0/0x62c3d0; cmGenerated)
  return Object.values(g.players).filter((p) => !p.regen || !cmGenerated(g, p));
}
/** 0x62b7b0's træk: rand([0xae2364]) over staff-tabellen = kun personerne i originalens hukommelse (0x524d70) – spillerne (cmInMemory) og
 *  ikke-spillerne (Staff.cmMem; world-filer uden oplysningen: hele staben). Før trak vi n = max(10, alle 23.931/150) blandt alle 8.236 spillere
 *  (oraklet, størrelse 2: 8.904 poster, 6.781 spillere → 59 pr. dag) – 2,4 × træningsskaderne i England.
 *  Spil med hukommelsens nummerering (cmMemNumber: GameState.cmMemN = [0xae2364], Player.cmMemId = staff-id'et): trækket peger direkte ind i
 *  tabellen (0x62b8bf–0x62b8e1: [0xae23bc] + 0x6e · rand) – spillere og ikke-spillere blandet i id-rækkefølgen, en post uden spillerpost (+0x61 = 0:
 *  stab, menneskets 16 pladser, en pensioneret uden regen endnu) er et hul og trækkes om (0x62b8e9). Uden nummereringen: spillerne først. */
export function injuryPool(g: GameState, ps: Player[]): { ps: (Player | undefined)[]; staff: number; all: Player[] } {
  const n = g.cmMemN;
  if (n) {
    // gemte spil fra før pladsen fulgte med regen'en (CmRegenQ.mem): de originale regens uden plads får én gang en fast plads bag tabellen
    // (Player.cmSlot, i id-rækkefølge) – ellers kunne de aldrig trækkes. Nye regens har den pensioneredes cmMemId.
    let top = n;
    for (const p of ps) if (p.cmSlot !== undefined && p.cmSlot >= top) top = p.cmSlot + 1;
    const late = ps.filter((p) => p.cmMemId === undefined && p.cmSlot === undefined && p.regen && p.regenOf !== undefined).sort((a, b) => a.id - b.id);
    for (const p of late) p.cmSlot = top++;
    const tab: (Player | undefined)[] = new Array(top).fill(undefined);
    for (const p of ps) { const k = p.cmMemId ?? p.cmSlot; if (k !== undefined && k >= 0 && k < top) tab[k] = p; }
    return { ps: tab, staff: 0, all: ps };
  }
  const mem = ps.filter((p) => cmInMemory(g, p));
  let staff = 0;
  if (g.cmStaffMem) { for (const s of Object.values(g.staff)) if (s.cmMem) staff++; } else staff = Object.keys(g.staff).length;
  return { ps: mem, staff, all: ps };
}

/** Nyt spil: Injury::Injury (0x62cf70) på databasens dato (1/1) og dagene frem til spillets start (0x5cc850 kører 0x62b7b0 hver dag – uden
 *  kampe og uden 0x5ce2d0). Efter løkken (0x5ccc91–0x5cccaa) kommer trupplanen 0x83a1b0 (newgame.ts cmSquadPlanStart … cmShortlistStart – den
 *  læser konditionen og bringer posterne op til startdagen 0x62c680, så skader, der er helet, slutter), player_setup.cfg 0x7a30c0 (cmSetupLoans
 *  og skaderne) og 0x62a920 – de to sidste i cmFitSetupDay. */
/** `noPrerun` (newgame.ts – nyt-spil-forløbets midlertidige verden til Select Team): kun posterne på databasens dato, uden forkørslen */
export function cmFitNewGame(g: GameState, noPrerun = false): void {
  // (MODERN_PARITY 6) en CM-database i ægte tilstand – 2026/27 med: g.cmFitStart nedenfor slår modulet til (cmBodyOn)
  if (!cmLogic(g) || g.draft) return;
  linkPlayerCtx(g);
  g.cmFitStart = g.date;
  const ps = realPlayers(g);
  const start = dayNum(g.date);
  const db = dayNum(`${g.date.slice(0, 4)}-01-01`);
  setKnockHook(true);
  initRecords(fitCtx(g, SALT.init, db), ps);
  cmStaffStateInit(g, `${g.date.slice(0, 4)}-01-01`);                                 // 0x828110: staffpostens +0xa (indkøringsbyten) på databasens dato
  if (noPrerun) return;
  // forkørslen 0x5cc850 (cmPrerun.ts): trinet Injury 0x62b7b0 hver dag fra dagen efter databasens dato til dagen før start
  prerunInjury = injuryPool(g, ps);
  try { runPrerun(g, db + 1, start); } finally { prerunInjury = null; }
}

/** Nyt spil efter trupplanen 0x83a1b0: player_setup.cfg 0x7a30c0's skader (lejeaftalerne er cmSetupLoans lige før) og
 *  Injury::init_squad_fitness 0x62a920 (0x5cccaa) for alle klubbers spillere – også de lejede i lejeklubben. */
export function cmFitSetupDay(g: GameState): void {
  if (!cmLogic(g) || g.draft || g.cmFitStart === undefined) return;
  const ps = realPlayers(g);
  const start = dayNum(g.date);
  setKnockHook(true);
  cmSetupInjuries(g, start);
  const c = fitCtx(g, SALT.init, start);
  initSquadFitness(c, ps);
  for (const p of ps) { if (p.cmFit) { const h = !!p.club && isHumanClub(p.club); p.cmFit.load = trainingLoad(p, h, h ? humanLevels(g, p) : null); } syncPlayer(c, p); }
}

/** Konvertering af et gammelt gemt spil (cmConvert.ts): posterne og startens Fitness som cmFitNewGame, men på spillets dato og uden
 *  forkørslen og databasens startskader (de hører til 2001-starten) – spillets gamle skader er ryddet af konverteringen */
export function cmFitConvert(g: GameState): void {
  if (!cmFitOn(g)) return;
  linkPlayerCtx(g);
  g.cmFitStart = g.date;
  const ps = realPlayers(g);
  const start = dayNum(g.date);
  setKnockHook(true);
  initRecords(fitCtx(g, SALT.init, start), ps);
  cmStaffStateInit(g, g.date);
  const c = fitCtx(g, SALT.init, start);
  initSquadFitness(c, ps);
  for (const p of ps) { if (p.cmFit) { const h = !!p.club && isHumanClub(p.club); p.cmFit.load = trainingLoad(p, h, h ? humanLevels(g, p) : null); } syncPlayer(c, p); }
}

/** player_setup.cfg 0x7a30c0(0x203b) efter forkørslen (0x5cc850, før 0x62a920): INJURY-linjerne → add_injury(type, 0, staff, 0, 1, −1, niveau,
 *  future) på startdagen (0x7a44c4/0x7a44fa). Linjerne er fundet i databasen af scripts/build-preseason.mts (0x7a50f0 – data/cmPreseason.ts).
 *  Nyheden 0x62dca0 når ikke mennesket (c.news = undefined): målt i oraklet (daysnap s1-3.9.60-e1 14/7-01, mennesket i Arsenal, der har 5 af
 *  filens skader – Ljungberg, Pires, Kanu, Jeffers, Van Bronckhorst): kun udnævnelsen #1 (0x1787), 0x1771 og 0xd i hans nyheder, ingen 0x7d0 –
 *  heller ikke 0x786780's udsendelse til alle (> 100 dage og verdensomdømme > 8000). LOAN/INT_RETIREMENT/MISCONDUCT er ikke porteret. */
export function cmSetupInjuries(g: GameState, start: number): void {
  // 2026/27 (dbVersion findes kun for 2001-databaserne): opdateringens egen player_setup.cfg under databasens år (scripts/build-preseason.mts)
  const list = CM_SETUP_INJURIES[g.dbVersion ?? ((g.dbYear ?? 0) >= 2020 ? String(g.dbYear) : '3.9.60')] ?? [];
  const c = { ...fitCtx(g, SALT.setup, start), news: undefined };
  for (const [id, t, perm, future] of list) {
    const p = g.players[id];
    if (p) addInjury(c, t, false, p, 0, true, -1, perm, future === 1);
  }
}

function* setupLoanCandidates(g: GameState) {
  if (!(cmActive(g) || (cmLogic(g) && g.cmCal === 1)) || g.draft) return;
  const list = CM_SETUP_LOANS[g.dbVersion ?? ((g.dbYear ?? 0) >= 2020 ? String(g.dbYear) : '3.9.60')] ?? [];
  for (const [id, to, start, end] of list) {
    const p = g.players[id];
    if (!p?.club || !g.clubs[to] || p.club === to || p.loan || !p.contract || start > g.date || end < g.date) continue;
    yield { p, to, end, contract: p.contract };
  }
}

/** Giv aftalte lån plads før nye fyldspillere. Selve skiftene sker først
 * efter trupplanen og afprøves igen på den daværende trup. */
export function cmSetupLoanPlaces(g: GameState): Map<number, number> {
  const incoming = new Map<number, number>(), seen = new Set<number>();
  for (const { p, to } of setupLoanCandidates(g)) {
    if (p.virtual || seen.has(p.id)) continue;
    seen.add(p.id);
    incoming.set(to, (incoming.get(to) ?? 0) + 1);
  }
  return incoming;
}

/** player_setup.cfg's LOAN-linjer (0x7a4d24 → TRANSFER_MANAGER 0x8bf400(staff, klub, &start, &slut), samme kald 0x7a30c0 efter trupplanen
 *  0x83a1b0 og før 0x62a920 – newgame.ts kalder den lige efter cmWageFillNewGame). Linjerne er fundet i databasen af scripts/build-preseason.mts.
 *  0x8bf400 (læst 17/11-2026): 0x540a50(klub, &ud, 1) – et reservehold som lejeklub giver moderklubben (ingen af filens linjer har et);
 *  ingen leje, når lejeklubben har 50 i truppen (0x53c590), spilleren allerede er lejet (0x4cf6d0), startdatoen er efter i dag, slutdatoen før
 *  i dag eller han ingen kontrakt har (0x4cf5a0). Kontraktens udløb (staff +0x46, kontrakt +0x2d) før lejens slut → rykkes til slutdatoen.
 *  Lejekontrakten 0x85e590(staff, klub, slut, 0 %, 1, 1): lønnen 0 % hos lejeklubben (Player.loan.share 0), +0x25 = startdatoen, 0x4d01e0
 *  (staff +0x39 = lejeklubben); trøjenummeret 0x85a470 (her pickNumber); arbejdstilladelsen 0x8c7560 → 0x8c7070 (cmPermitMove).
 *  Ingen klubskifte-følger (0x8c9720 kaldes ikke: indkøringsbyten og klubbernes omdømme uændrede). Bagefter 0x62a920 (cmFitSetupDay) – også for
 *  de lejede (lejeklubbens sæson). Ikke porteret: 0x5563f0 (Discipline), staff +0x6d 2 → 0x10. */
export function cmSetupLoans(g: GameState): number {
  // Indekset genbygges først efter alle startlån. squad() filtrerer dem,
  // der allerede er rejst, fra, men har endnu ikke de ankomne i sit indeks.
  const arrivals = new Map<number, number>();
  let moved = 0;
  for (const { p, to, end, contract } of setupLoanCandidates(g)) {
    const added = arrivals.get(to) ?? 0;
    if (squad(to).filter((x) => !x.virtual).length + added >= 50) continue;       // 0x8bf466: 0x53c590 < 0x32
    if (contract.expires.slice(0, 10) < end) contract.expires = end;               // 0x8bf527–0x8bf560
    const from = p.club;
    bumpScan(); p.loan = { from, until: end, share: 0 };
    // 0x4d01e0 @0x4d02dd: 0x7c5fe0(staff, −1, 0, 1, lejeklubben, 0) ved moderklubben – Playing Career-posten (art 1, også uden kampe);
    // 0x4d0380 (+0x35 bit 0x40) og 0x8bf5c8 0x540980(staff, 1): lejeklubbens førstehold (state.ts loanPlacement)
    if (hasGame() && p.stats) pushCareerLine(p, from, false, { kind: 1 });
    loanPlacement(g, p, true);
    p.club = to;
    if (!cmNumbersOn(g)) p.number = pickNumber(p, to, p.number);
    cmPermitMove(g, p, to);
    if (!p.virtual) arrivals.set(to, added + 1);
    moved++;
  }
  if (moved) rebuildIndexes();
  return moved;
}

/** forkørslens Injury-trin (0x5cc850 → 0x62b7b0 ved tidspunkt 2) – spillerlisten og stabens antal fra cmFitNewGame */
let prerunInjury: { ps: (Player | undefined)[]; staff: number; all: Player[] } | null = null;
registerPrerun('injury', (g, d) => { if (prerunInjury) injuryDaily(fitCtx(g, SALT.prerun, d), prerunInjury.all, prerunInjury.staff, prerunInjury.ps); });

/** Dagen (sim.ts newDay): 0x62b7b0, så 0x5ce2d0's del – trætheden falder for alle (0x62c2f0) – og aflæsningerne: menneskets spillere
 *  (0x5cf226) og de skadede (deres status, så spillets udtagelse og skærme ser skaden). */
export function cmFitDay(g: GameState): void {
  if (!cmFitOn(g)) { setKnockHook(false); return; }
  setKnockHook(true);
  linkPlayerCtx(g);
  g.cmFitStart ??= g.date;
  const ps = realPlayers(g);
  const today = dayNum(g.date);
  for (const p of ps) p.cmFit ??= newFit(today);
  const pool = injuryPool(g, ps);
  injuryDaily(fitCtx(g, SALT.daily), ps, pool.staff, pool.ps);
  const rc = fitCtx(g, SALT.recover), rd = fitCtx(g, SALT.read);
  for (const p of ps) {
    recoverFatigue(rc, p);
    const human = !!p.club && isHumanClub(p.club);
    // +0x1e: 0x8b1750 – et menneskes spillere på standardskemaet, de andre 50 (sættes, når spilleren forlader menneskets klub)
    const load = trainingLoad(p, human, human ? humanLevels(g, p) : null);
    if (p.cmFit && p.cmFit.load !== load) p.cmFit.load = load;
    if (human || p.cmFit?.inj || p.injury) syncPlayer(rd, p);
  }
}

/** før kampen: holdenes spillere læses (0x62c590 i 0x6e2f20 og MATCH_PLAYER::setup 0x6eb026) – kondition og skade til begge motorer */
export function cmFitPreMatch(g: GameState, clubs: number[]): void {
  if (!cmFitOn(g)) return;
  setKnockHook(true);
  linkPlayerCtx(g);
  const c = fitCtx(g, SALT.read);
  for (const club of clubs) for (const p of squad(club)) syncPlayer(c, p);
}

/** aflæsningen (0x62c590/0x62c400) for bestemte spillere – fx et landsholds trup før kampen */
export function cmFitSync(g: GameState, ps: Player[]): void {
  if (!cmFitOn(g)) return;
  const c = fitCtx(g, SALT.read);
  for (const p of ps) syncPlayer(c, p);
}

/** skærmene opdaterer de viste spilleres træning (sic: at se en spiller opdaterer ham): 0x8b1750(staff, 0) fra profilen 0x870650 (0x879a6a)
 *  og stabsprofilen 0x87a510 (0x87a720), trupskærmen 0x456900 (0x45ae98: hver spiller i listen med spillerpost) – cmTraining.ts cmTrainPlayer.
 *  Før besøget viser fx Player Search egenskaberne uden de uger, der er gået (Youssef 28/10-01: Acc 12 → 11 efter profilen). */
export function cmTrainOnView(g: GameState, ps: Player[], site: number): void {
  if (!cmFitOn(g)) return;
  linkPlayerCtx(g);
  for (const p of ps) cmTrainPlayer(g, p, site);
}

/** kamptrupperne (de 11 + bænken) pr. klub – sat før kampen (sim.ts prepareMatch og computerens udtagelse aiTeam.ts) */
const matchSquads = new Map<number, number[]>();
export function setMatchSquad(club: number, ids: number[]): void { matchSquads.set(club, ids); }
// carry.ts: kamptrupperne (landskampe sletter dem ikke) og om kontekstkrogene er koblet (linkPlayerCtx – ellers først ved dagens cmFitDay,
// efter at newDay's første trin har kørt uden dem) følger med en kopi/et gemt spil
let linked = false;
registerCarry('cmFitnessGame', () => ({ sq: [...matchSquads], linked }),
  (v: { sq: [number, number[]][]; linked: boolean }) => { matchSquads.clear(); for (const [k, x] of v.sq) matchSquads.set(k, x); if (v.linked) linkPlayerCtx(gs()); else unlinkPlayerCtx(); },
  () => { matchSquads.clear(); unlinkPlayerCtx(); });

/** efter kampen (sim.ts applyMatchResult): 0x62c080 for begge hold – kampkonditionen, trætheden og skaderne af kampens knocks.
 *  Zonemotorens kampe har ingen knockliste: en skadet spiller får en knock med gittermotorens kategori/sværhed (*estimeret*). */
export function cmFitAfterMatch(g: GameState, f: Fixture, rep: MatchReport): boolean {
  if (!cmFitOn(g)) return false;
  // 0x62c14b: halv træthed kun når fixture +0x40 (hjemmesidens førsteholdsflag) = 0 – reservesidens kampe, som 2001/02 ikke har for klubberne;
  // venskabskampe (Friendly 72) har +0x40 ≠ 0: målt i oraklet (daysnap s1-3.9.60-e1, 17–22/7-2001) stiger trætheden med den fulde
  // (10000 − MC)/100 + minutter (·2 for de unge), ikke det halve
  cmFitMatch(g, rep, true, f.id, [f.home, f.away]);
  return true;
}

/** 0x62c080 for en kamp uden for klubkampene (landskampe international.ts, venskabskampe friendlies.ts): ingen ubrugte udskiftere kendt
 *  (`clubs` udelades), venskabskampe tæller halvt. Spillets egen træthed/skade for de kampe springes over i ægte tilstand. */
export function cmFitMatch(g: GameState, rep: MatchReport, competitive: boolean, fixture: number, clubs?: [number, number]): void {
  if (!cmFitOn(g)) return;
  const c = fitCtx(g, SALT.match);
  if (rep.engine !== 'original') {
    for (const line of rep.players) if (line.injured) {
      let sev = c.rand(c.rand(102)); if (sev > 50 && c.rand(3) !== 0) sev = c.rand(c.rand(76));
      recordKnock(line.id, 1 + c.rand(9), sev, HURT);
    }
  }
  const entries: MatchEntry[] = [];
  for (const team of [0, 1]) {
    const lines = rep.players.filter((l) => l.team === team);
    const seen = new Set(lines.map((l) => l.id));
    for (const l of lines) {
      const p = g.players[l.id]; if (!p) continue;
      // 0x62c0df–0x62c125: minutterne af resultatpostens bytes (0x729ff0 0x72a922–0x72a949: +0x32 ind ← MP+0x1f, +0x30 ud ← +0x20,
      // +0x34 rød ← +0x21; skademinuttet +0x33 bruges ikke): starter = +0x4c (hurtig) ? 90 : +0x34 > −1 ? +0x34 : +0x30 > −1 ? +0x30 :
      // +0x4d (trunc(ur/11), med tillægstid); indskiftet = +0x32 = −1 ? 0 : samme slut − +0x32 – samme formel som 0x7c0d70 (adapter.ts
      // cmMin), kun hurtigkampens startere får 90 her. Kampe uden cmMin (zonemotoren, afbrudte) beholder linjens minutter.
      const min = l.cmMin === undefined ? l.minutes : rep.cmQuick && !l.sub ? 90 : l.cmMin;
      entries.push({ p, starter: !l.sub, minutes: Math.max(0, min), cond: l.cmc ?? Math.round(l.cond * 100), hurt: l.injured });
    }
    // ubrugte udskiftere (k ≥ 11, +0x32 = 0xff): 0 minutter, konditionen som ved kampstart
    const club = clubs?.[team];
    if (club === undefined) continue;
    for (const id of matchSquads.get(club) ?? []) {
      const p = g.players[id];
      if (!p || seen.has(id)) continue;
      entries.push({ p, starter: false, minutes: 0, cond: condition(c, p), hurt: false });
    }
    matchSquads.delete(club);
  }
  applyMatchEffects(c, entries, competitive, fixture);
  clearKnocks();
  const rd = fitCtx(g, SALT.read);
  for (const e of entries) syncPlayer(rd, e.p);
}

/** AI-bøderne (cmLate.ts): staff-tabellen (som 0x62b7b0's træk – spillerne i hukommelsen, så ikke-spillerne) og konditionens 0x62c590/0x62c510/
 *  0x62c400/0x62ed70/0x62bd10 */
export function cmFitLateOps(g: GameState) {
  const c = fitCtx(g, SALT.late), rd = fitCtx(g, SALT.read);
  const pool = injuryPool(g, realPlayers(g));
  return {
    table: pool.ps, nonPlayers: pool.staff,
    condition: (p: Player) => condition(c, p),
    matchCondition: (p: Player) => matchCondition(c, p),
    status: (p: Player) => injuryStatus(c, p),
    injured: (p: Player) => !!currentInjury(c, p),
    /** 0x62bd10(staff, v, 0) */
    setCondition: (p: Player, v: number) => { setMatchCondition(c, p, v, 0); syncPlayer(rd, p); },
  };
}

/** 0x62c590/0x62c3d0/0x62ed70 til computerens udtagelse (aiTeam.ts roleDataOf) */
export function cmFitRead(g: GameState) {
  const c = fitCtx(g, SALT.read);
  return {
    condition: (p: Player) => condition(c, p),
    fatigue: (p: Player) => fatigue(p),
    injury: (p: Player) => { const e = currentInjury(c, p); return e ? { w28: e.w28, w2c: e.w2c } : null; },
    /** 0x62c400: 2 = skadet, 1 = genoptræner, 0 = klar */
    status: (p: Player) => injuryStatus(c, p),
    update: (p: Player) => updateFitness(c, p),
  };
}
export { fitIso };
setAbroadHook({ clubEuro: cmClubEuro });   // 0x5ce2d0 0x5d20d5 (cmPlayerData.ts abroad_5d20d5)
