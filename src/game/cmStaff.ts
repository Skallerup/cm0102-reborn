// Stab og spejdere som i CM 01/02 (en CM-database i ægte tilstand med stabens modul – cmStaffOn; spejderne cmActive): stabssøgningens Rep./Job/Inf, stabsprofilen
// (egenskaberne, Coaching Style, Preferred Formation/Style, Other), "Set Role At Club" og kontrakttilbuddet til en stabsperson med svaret
// som nyhed ("Protasof rejects Man Utd" med knappen Negotiate). Læst i cm0102.exe 3.9.68 (13/11-2026); *estimeret* hvor det står.
//
//   0x80e787 (search_screens.cpp, fn 0x808690) Rep.-ordet i Staff Search: ≥ 9500 Superb, ≥ 8000 Very Good, ≥ 6000 Good, ≥ 3750 Ok,
//            under 35 år Unproven, ≥ 500 Poor, ellers Very Poor.
//   0x53ad00 jobbets korte navn (Unemployed, Chairman, Mng/Director, Gen/Manager, Dir/Football, Manager, Ast/Manager, Res/Manager,
//            Coach, Scout, Physio, Player, Pl/Manager, Pl/Ast Manager, …) efter personpostens jobkode +0x3d.
//   0x87ad61 (fn 0x87a510) stabsprofilens egenskaber: id 1..12 med navn 0x543b10 og værdi 0x543fd0 – Physiotherapy (id 10) kun for en
//            fysioterapeut (+0x3d = 10 eller landsholdsjob +0x28 = 10) eller når værdien er mindst 10; sorteret alfabetisk (qsort 0x88bc50),
//            derefter Coaching Style (0x87af13: ikke-spillerpost +0x12 ≤ 5 Fitness-based, ≥ 15 Technique-based, ellers General).
//   0x543fd0 værdierne: 1 Adaptability (staff +0x56), 2 Coaching Goalkeepers (vist +0x11), 3 Coaching Outfield Players (vist +0x10),
//            4 Determination (staff +0x58), 5 Judging Player Ability (vist +0x17), 6 Judging Player Potential (vist +0x18),
//            7 Level of Discipline (+0x14 rå), 8 Man Management (vist +0x19), 9 Motivating (vist +0x1b), 10 Physiotherapy (vist +0x1e),
//            11 Tactical Knowledge (vist +0x21), 12 Working With Youngsters (+0x22 rå). "Vist" = 0x544410 (staffShown, CA + 2·intern).
//   0x87b90a Preferred Formation (+0x43: 1 5-3-2 Sweeper … 9 3-4-3), 0x87ba88 Preferred Style (Attacking +0xe / Directness +0x13 mod
//            15 og 5), 0x87bb86 Other (Pressing +0x1f, Offside +0x1c, Marking +0x1a ≥ 15).
//   0x874e6a fødselslinjens landskampe: "(1 cap)", "(N caps)", "(N caps/1 goal)", "(N caps/G goals)" (person +0x22/+0x23).
//   0x4cb990 hvilke job en person kan tilbydes (Set Role At Club 0x4dd0f0): Assistant Manager (6) fra 30 år, ellers kun for en manager/
//            assistent/træner; Coach (8) fra 30 år undtagen fysioterapeuter, ellers kun manager/assistent/træner; Scout (9) kun for en
//            spejder; Physio (10) kun for en fysioterapeut. Ledige har jobkoden 0 (Unemployed).
import { bumpScan } from './scanEpoch';
import { addDays, ageOn, daysBetween } from './dates';
import { econ } from './econ';
import { addNews } from './state';
import { asOwner } from './humans';
import { regionOf } from './leagues';
import { hash01 } from './rng';
import { cmActive, cmStaffOn, cmStaffClubHistPush } from './cmPlayerData';
import { cmGbp } from './cmMoney';
import { staffShown, judgeAbility, recPositions } from './engine/grid/roleScore';
import { combineScore, positionFactor } from './engine/grid/subs';
import { playerRecord } from './engine/grid/aiTeam';
import { clubRepMem } from './cmPlayerData';
import { cmForeignIn } from './cmPermit';
import { STAFF_LIMITS } from './staff';
import { bookBlockEur, K as CMK } from './cmFinance';
import type { GameState, Player, Staff, StaffRole } from './types';
import { recordStaffMove } from './staffMoves';
import { underOffer } from './cmRetire';
import { NO_CARRY, registerCarry } from './carry';

export { cmActive, cmStaffOn };

/** personpostens jobkode +0x3d (ledige = 0) */
export const JOB_CODE: Record<StaffRole, number> = { manager: 5, assistant: 6, coach: 8, scout: 9, physio: 10 };
export const cmJobCode = (s: Staff): number => s.cmJob ?? (s.club ? JOB_CODE[s.role] : 0);
/** klubben, personen står ved i originalen: spillets klub, eller (cmExtra) databasens klub uden for spillets stab – id i g.clubs eller navnet */
export function cmStaffClub(g: GameState, s: Staff): { id: number; name: string; nation: number } | null {
  const id = s.club || (s.cmExtra ? s.cmClub ?? 0 : 0);
  const c = id ? g.clubs[id] : undefined;
  if (c) return { id: c.id, name: c.short || c.name, nation: c.nation };
  const x = s.cmExtra && s.cmClub !== undefined ? g.cmClubNames?.[s.cmClub] : undefined;
  return x ? { id: 0, name: x[0], nation: x[1] } : null;
}
/** 0x53ad00: nøglen til jobbets korte navn (i18n `cm.job.<kode>`) */
export const cmJobKey = (s: Staff): string => `cm.job.${cmJobCode(s)}`;

/** stabspersonens omdømme i hukommelsens skala 0..10000 (ikke-spillerpost +0xa, den aktuelle – Wenger 9500 = Superb, Hitzfeld 8947 =
 *  Very Good, Aitken 6000 = Good som i originalen); uden den (ældre spil) Staff.rep × 100 */
export const cmStaffRep = (s: Staff): number => s.cmRep?.[1] ?? s.rep * 100;

export type CmRepWord = 'superb' | 'veryGood' | 'good' | 'ok' | 'unproven' | 'poor' | 'veryPoor';
/** 0x80e787: Rep.-ordet i Staff Search */
export function cmStaffRepWord(s: Staff, date: string): CmRepWord {
  const r = cmStaffRep(s);
  if (r >= 9500) return 'superb';
  if (r >= 8000) return 'veryGood';
  if (r >= 6000) return 'good';
  if (r >= 3750) return 'ok';
  if (ageOn(s.dob, date) < 35) return 'unproven';
  return r >= 500 ? 'poor' : 'veryPoor';
}
/** sorteringsværdien: ordene i originalens rækkefølge (Unproven mellem Ok og Poor) */
export const cmStaffRepRank = (s: Staff, date: string): number => ['veryPoor', 'poor', 'unproven', 'ok', 'good', 'veryGood', 'superb'].indexOf(cmStaffRepWord(s, date));

// ---------------------------------------------------------------- profilen

/** 0x543fd0's id → nøglen (i18n `cm.sa.<nøgle>`, engelske navne i originalens alfabetiske rækkefølge) */
export const CM_STAFF_ATTRS = ['adaptability', 'coachingGk', 'coachingOutfield', 'determination', 'judgingAbility', 'judgingPotential',
  'discipline', 'manManagement', 'motivating', 'physiotherapy', 'tactics', 'youngsters'] as const;
export type CmStaffAttr = (typeof CM_STAFF_ATTRS)[number];
/** de "viste" (0x544410) og de rå bytes i ikke-spillerposten pr. id */
const SHOWN_OFF: Partial<Record<CmStaffAttr, number>> = { coachingGk: 0x11, coachingOutfield: 0x10, judgingAbility: 0x17, judgingPotential: 0x18,
  manManagement: 0x19, motivating: 0x1b, physiotherapy: 0x1e, tactics: 0x21 };
const RAW_OFF: Partial<Record<CmStaffAttr, number>> = { discipline: 0x14, youngsters: 0x22 };
/** uden ikke-spillerposten (ældre spil): spillets egne stabsegenskaber */
const FALLBACK: Partial<Record<CmStaffAttr, keyof Staff['attrs']>> = { coachingGk: 'coaching', coachingOutfield: 'coaching', judgingAbility: 'judgingAbility',
  judgingPotential: 'judgingPotential', discipline: 'discipline', manManagement: 'motivating', motivating: 'motivating', physiotherapy: 'physio', tactics: 'tactics', youngsters: 'coaching' };

/** 0x543fd0(staff, np, id) */
export function cmStaffAttr(s: Staff, k: CmStaffAttr): number {
  if (k === 'adaptability') return s.cmHid?.[0] ?? 10;
  if (k === 'determination') return s.cmHid?.[2] ?? 10;
  const np = s.cmNp;
  if (np && s.ca) {
    const sh = SHOWN_OFF[k];
    if (sh !== undefined) return staffShown(s.ca, np[sh - 0x0e]);
    const raw = RAW_OFF[k];
    if (raw !== undefined) return np[raw - 0x0e];
  }
  const f = FALLBACK[k];
  return f ? s.attrs[f] : 10;
}

/** 0x87ad61: profilens rækker (Physiotherapy kun for fysioterapeuter eller fra 10) */
export function cmStaffAttrList(s: Staff): { k: CmStaffAttr; v: number }[] {
  return CM_STAFF_ATTRS.map((k) => ({ k, v: cmStaffAttr(s, k) }))
    .filter((x) => x.k !== 'physiotherapy' || cmJobCode(s) === 10 || s.cmNat?.[1] === 10 || x.v >= 10);
}

/** 0x87af13: Coaching Style af Coaching Technique (+0x12, rå) */
export function cmCoachingStyle(s: Staff): 'general' | 'technique' | 'fitness' {
  const v = s.cmNp?.[0x12 - 0x0e] ?? 10;
  return v <= 5 ? 'fitness' : v >= 15 ? 'technique' : 'general';
}

/** 0x87b90a: +0x43 → formationen (1..9), ellers null ("-") */
const FORMATIONS = ['5-3-2 Sweeper', '5-3-2', '4-4-2', '4-3-3', '4-2-4', '3-5-2', '4-1-2-1-2', '4-5-1', '3-4-3'];
export function cmPrefFormation(s: Staff): string | null {
  const f = s.cmNp?.[21] ?? s.tac?.[7] ?? 0;
  return FORMATIONS[f - 1] ?? null;
}

/** taktikbytes: Attacking +0xe, Directness +0x13, Marking +0x1a, Offside +0x1c, Pressing +0x1f (rå) */
export const tacByte = (s: Staff, off: number): number => {
  if (s.cmNp) return s.cmNp[off - 0x0e];
  const i = [0x0e, 0x13, 0x15, 0x1a, 0x1c, 0x1f].indexOf(off);
  return i >= 0 ? s.tac?.[i] ?? 10 : 10;
};
/** 0x87ba88: Preferred Style (i18n `cm.style.<nøgle>`) */
export function cmPrefStyle(s: Staff): string {
  const a = tacByte(s, 0x0e), d = tacByte(s, 0x13);
  if (a >= 15 && d >= 15) return 'directAttacking';
  if (a >= 15 && d <= 5) return 'attractive';
  if (a <= 5 && d >= 15) return 'cautiousDirect';
  if (a <= 5 && d <= 5) return 'patientDefensive';
  if (a >= 15) return 'attacking';
  if (a <= 5) return 'defensive';
  if (d >= 15) return 'direct';
  if (d <= 5) return 'patient';
  return 'none';
}
/** 0x87bb86: Other – én linje pr. stil (i18n `cm.other.<nøgle>`), tom = "-" */
export function cmOtherStyles(s: Staff): string[] {
  const out: string[] = [];
  if (tacByte(s, 0x1f) >= 15) out.push('pressing');
  if (tacByte(s, 0x1c) >= 15) out.push('offside');
  if (tacByte(s, 0x1a) >= 15) out.push('marking');
  return out;
}

/** 0x874d10–0x874e2d: fødselslinjens anden nationalitet – "Brazilian/Italian." vises, når personpostens +0x1e er sat og ≠ +0x1a, han ingen
 *  landskampe har (+0x22 = 0; dyn +0xc bit 2 sættes kun af landskampe 0x76b600 – aldrig for stab) og den anden ikke er Portugal ([0x9cf434]).
 *  Giver den anden nations indeks, ellers null (kun nationen + landskampene, 0x874e2f) */
export function cmDualNation(s: Pick<Staff, 'nation' | 'cmNation2' | 'cmHid'>, nations: readonly { name: string }[]): number | null {
  const n2 = s.cmNation2;
  if (n2 === undefined || n2 < 0 || n2 === s.nation || (s.cmHid?.[8] ?? 0) !== 0) return null;
  return nations[n2] && nations[n2].name !== 'Portugal' ? n2 : null;
}

/** 0x874e6a: landskampene i fødselslinjen – i18n-nøgle og parametre (null = ingen landskampe). Målene (+0x23) findes ikke i world-
 *  filerne endnu; uden dem vises kun kampene. */
export function cmCapsLine(caps: number, goals: number | undefined): { key: string; caps: number; goals: number } | null {
  if (caps < 1) return null;
  const g = goals ?? 0;
  if (caps === 1) return { key: goals === undefined || g === 0 ? 'cm.caps.one' : g === 1 ? 'cm.caps.oneGoal' : 'cm.caps.oneGoals', caps, goals: g };
  return { key: goals === undefined || g === 0 ? 'cm.caps.n' : g === 1 ? 'cm.caps.nGoal' : 'cm.caps.nGoals', caps, goals: g };
}

// ---------------------------------------------------------------- Set Role At Club

/** personpostens jobkode +0x3d, som 0x4cb990 læser: databasens job – også for en ledig (Augusto Terzi: staff.dat-jobbet 10 uden klub; Staff
 *  Search viser "Unemployed", men posten er stadig fysioterapeutens). Ældre spil uden `cmDbJob`: ledige fra databasens ekstra personer efter
 *  rollen (fysioterapeut/spejder kun fra job 10/9); spillets øvrige ledige har world-filens job 0. */
export function cmDbJob(s: Staff): number {
  if (s.cmDbJob !== undefined) return s.cmDbJob;
  if (s.cmExtra) return s.cmJob || (s.role === 'physio' ? 10 : s.role === 'scout' ? 9 : 0);
  return cmJobCode(s);
}

/** 0x4cb990(job, staff) for de fire job, en stabsperson uden spillerpost kan få */
export function cmRolesFor(s: Staff, date: string): StaffRole[] {
  const age = ageOn(s.dob, date), job = cmDbJob(s);
  const out: StaffRole[] = [];
  if (age >= 30 || [5, 6, 8].includes(job)) out.push('assistant');
  if ((age >= 30 && job !== 10) || [5, 6, 8].includes(job)) out.push('coach');
  if (job === 9) out.push('scout');
  if (job === 10 || s.cmNat?.[1] === 10) out.push('physio');
  return out;
}

const ROLE_OF_JOB: Record<number, StaffRole> = { 6: 'assistant', 8: 'coach', 9: 'scout', 10: 'physio' };
/** Set Role At Club's forvalgte job (0x4dd0f0 → skærmparameter 4 = 0x4d44e0(staff), markeret i listen 0x4ddc47): for en ikke-spiller
 *  (+0x61 = NULL; vores stab har ingen spillerpost – 0xb/0xf er spillernes): manager (+0x3d eller landsholdsjobbet
 *  +0x28 = 5/12) → 6; ansat i en klub og jobbet +0x3d kan tilbydes (0x4cb990) → +0x3d; landsholdsjobbet +0x28, hvis det kan; ellers +0x3d, hvis
 *  det kan; ellers træner (8), når Coaching Outfield/Goalkeepers vist (0x544410 af +0x10/+0x11) ≥ 15, ellers spejder (9). Null = intet markeret
 *  (jobbet er ikke blandt dem, han kan få). Fx Augusto Terzi (ledig, +0x3d = 10) → Physio. */
export function cmExpectedRole(s: Staff, date: string): StaffRole | null {
  const roles = cmRolesFor(s, date);
  const can = (j: number) => !!ROLE_OF_JOB[j] && roles.includes(ROLE_OF_JOB[j]);
  // spillets genererede stab (uden databasens post): i originalen har de 0x527240's ikke-spillerpost med jobbet som +0x3d
  const job = s.cmNp ? cmDbJob(s) : s.club ? JOB_CODE[s.role] : cmDbJob(s), nj = s.cmNat?.[1] ?? 0;
  let e: number;
  if (!s.cmNp) e = can(job) ? job : 9;
  else if (job === 5 || job === 12 || nj === 5 || nj === 12) e = 6;
  else if (s.club && can(job)) e = job;
  else if (s.cmNat && s.cmNat[0] >= 0 && can(s.cmNat[1])) e = s.cmNat[1];
  else if (can(job)) e = job;
  else e = staffShown(s.ca ?? 0, s.cmNp[2] ?? 0) >= 15 || staffShown(s.ca ?? 0, s.cmNp[3] ?? 0) >= 15 ? 8 : 9;
  const r = ROLE_OF_JOB[e];
  return r && roles.includes(r) ? r : null;
}

// ---------------------------------------------------------------- Staff Search

/** "Famous staff and all staff in your region" (0x80af8d) er kun overskriften: søgningen 0x7afa70 (Staff Search, type 3) tager ALLE personer
 *  i hukommelsen med en ikke-spillerpost (+0x69) undtagen ens egen klubs (+0x39 = klubben) og dem, der allerede står i listen (0x7af600).
 *  Hukommelsen = databasens personer, som 0x524d70 beholder med de valgte lande (database_trim_staff_tables, databasestørrelse Maximum),
 *  plus 0x527240's genererede stab i de valgte landes klubber (Staff.cmMem, sat i newgame.ts). Ældre spil uden den oplysning: *estimeret* =
 *  databasens stab med omdømmet Good eller bedre eller i samme verdensdel. */
const ID_KNOWN = new WeakMap<GameState, boolean>();
/** kender spillet databasens person-id'er (Staff.cmId)? */
function staffIdsKnown(g: GameState): boolean {
  let v = ID_KNOWN.get(g);
  if (v === undefined) { v = Object.values(g.staff).some((x) => x.cmId !== undefined); ID_KNOWN.set(g, v); }
  return v;
}
export function cmStaffInSearch(g: GameState, s: Staff, myRegion: string): boolean {
  if (s.club && s.club === g.userClub) return false;
  if (g.cmStaffMem) return !!s.cmMem;
  // (#37) spil fra før databasens person-id'er (13/11 – ingen Staff.cmId): regionsreglen for hele staben, ellers var listen tom ("0 staff found")
  if (s.cmId === undefined && staffIdsKnown(g)) return false;
  if (cmStaffRep(s) >= 6000) return true;
  const nation = s.club ? g.clubs[s.club]?.nation ?? s.nation : s.nation;
  return regionOf(g.nations[nation]?.name) === myRegion;
}

/** Interested-listen for en stabsperson – Shortlist_Manager::collect_interested_clubs 0x842180(staff, liste, 1, arg4, 0), som Staff Search's
 *  Inf-mærke (0x808690 → 0x4849f0 → 0x484afa, arg4 = 2) og profilens Transfer-fane (0x87dd80 → 0x87ed60, arg4 = 1) kalder. Computerdelen
 *  (0x842226–0x842311): parrene (personen, klub) i Shortlist_Manager – for stab de mål, 0x83f3a0 har lagt på listen (0x840ad3 → 0x8423f0: en
 *  stabsplads' +0xf ≠ indehaveren +0x13) og de ventende bud (cmStaffMove.ts staffPairs) – hvor klubbens plads med ham som mål (+0xf; ellers
 *  plads 0 – sic, 0x8422bf) har budgettet +7 over personens værdi +0x52, og klubben ikke er hans egen (+0x39). arg3 = 1 springer
 *  tællerens +8 ≥ 100-spærre over (0x8422c6). Menneskedelen (0x7f7490: de andre menneskers ønskelister) har kun spillere hos os. Kun personer
 *  under [0xae2364] (0x4851f1) – dem i originalens hukommelse; spillets genererede stab står aldrig i parrene. */
export function cmStaffInterested(g: GameState, s: Staff): number[] {
  const plan = g.cmPlan;
  if (!plan) return [];
  const pl = s.exPlayer ? g.players[s.exPlayer.pid] : undefined;
  const value = pl && pl.club === s.club ? Math.round((pl.value ?? 0) * cmGbp(g, pl.club)) : 0;   // +0x52 (ikke-spillere: 0)
  const clubs = new Set<number>();
  for (const k in plan) {
    for (const r of plan[k as unknown as number].s) if ((r[0] === 6 || r[0] === 8 || r[0] === 9 || r[0] === 10) && r[3] === s.id && r[3] !== r[4]) { clubs.add(+k); break; }
  }
  for (const m of g.cmStaffMoves ?? []) if (m.s === s.id) clubs.add(m.c);
  const out: number[] = [];
  for (const cid of [...clubs].sort((a, b) => a - b)) {                        // parrene efter (person, klub) – bsearch 0x946464 + løkken
    if (cid === s.club || !g.clubs[cid] || g.clubs[cid].manager === -1) continue;   // +0x39; (menneskets klubber: deres egen ønskeliste)
    const st = plan[cid];
    if (!st?.s.length) continue;
    const row = st.s.find((r) => r[3] === s.id) ?? st.s[0];
    if ((row[10] ?? 0) > value) out.push(cid);                                 // +7 > +0x52
  }
  return out;
}

/** Trn for en stabsperson: get_future_transfer 0x8cca10(staff, 0) – personens +0x86e-byte bit 0x10 og et TRANSFER_MANAGER-bud med tilstand
 *  +0x2c = 0x13 (add_future_transfer 0x8cb9a0). For en spillende stabsperson er det spillerens bud (cmStatusCode.ts arrangedMove). En
 *  ikke-spillers bud har tidsnibblen 0 (computerkøberne build_bid 0x8e6444, menneskets Offer Contract 0x8e56a0(staff, klub, 0, −1, 1)), så
 *  0x8cee70 giver i dag, 0x8c3310 gennemfører straks og kalder aldrig 0x8cb9a0 – bit 0x10 bliver aldrig sat. */
export function cmStaffFuture(g: GameState, s: Staff): boolean {
  if (s.cmId === undefined) return false;
  const pl = s.exPlayer ? g.players[s.exPlayer.pid] : undefined;
  return !!(pl && pl.club === s.club && (pl.contract?.futureClub || g.offers.some((o) => o.player === pl.id && o.status === 'accepted' && o.cmFut)));
}
/** Bid for en stabsperson: is_player_under_offer 0x8cde70(staff, 1) (0x8cdeec–0x8ce0b3). Kun databasens personer (id < [0xae2364]). Med
 *  den seende manager ([0xb74c26 + 0x300·[0xb77c7a]] ≠ 0): personens bud (0x8c5cf0) tæller, når buddet er offentligt (+0x2d), køberen +8 eller
 *  personens kontraktklub (0x4cf5a0, ikke type 5) er managerens klub (0x600c90(klub, 0, 1)), eller personen er på managerens shortliste
 *  (0x7f7490 – stab kan ikke shortlistes); bagefter managerklubbens kontrakttilbud 0x4cc9e0(staff, klub) af type 5. For en ikke-spiller er +0x2d
 *  altid 0 (build_bid 0x8e5daf/0x8e6029), og menneskets kontrakttilbud er selv et bud med køberen = hans klub – altså cmStaffOpenOffers ikke tom.
 *  En spillende stabsperson: spillerens bud (cmStatusCode.ts underOffer). */
export function cmStaffUnderOffer(g: GameState, s: Staff): boolean {
  if (s.cmId === undefined) return false;
  const pl = s.exPlayer ? g.players[s.exPlayer.pid] : undefined;
  if (pl && pl.club === s.club && underOffer(g, pl)) return true;
  return cmStaffOpenOffers(g, s).length > 0;
}

/** Inf-mærket i Staff Search: 0x4849f0(staff, 0, 0) uden klub (0x485161–0x485466) i originalens rækkefølge – Trn (cmStaffFuture), Bid
 *  (cmStaffUnderOffer), Wnt (0x842180-listen ikke tom, se cmStaffInterested) … Inj sidst (spillerposten +0x61 skadet: 0x62c400 – vores stab har
 *  ingen spillerpost, så kun tidligere spillere med en skade) */
export function cmStaffInf(g: GameState, s: Staff): 'Trn' | 'Bid' | 'Inj' | 'Wnt' | null {
  if (cmStaffFuture(g, s)) return 'Trn';
  if (cmStaffUnderOffer(g, s)) return 'Bid';
  if (cmStaffInterested(g, s).length) return 'Wnt';
  const p = s.exPlayer ? g.players[s.exPlayer.pid] : undefined;
  return p?.injury && p.club === s.club ? 'Inj' : null;
}

// ---------------------------------------------------------------- kontrakttilbuddet (Approach To Sign → Set Role → Offer Contract)

/** "X has no interest in negotiating terms for this position." (0x9b0450): originalens afgørelse i Offer Contract 0x4e06e0 – kravet og viljen
 *  0x85fc50/0x844780 mod bestyrelsens loft 0x597db0 (cmContractGame.ts cmStaffOfferCheck). Jobbet skal være et, han kan tilbydes (0x4cb990 –
 *  Set Role At Club viser kun dem). */
export function cmStaffInterestedIn(g: GameState, s: Staff, role: StaffRole): boolean {
  if (!cmRolesFor(s, g.date).includes(role)) return false;
  return offerCheck?.(g, s, g.userClub, JOB_CODE[role])?.interested ?? false;
}
/** cmContractGame.ts registrerer cmStaffOfferCheck (en direkte import gav en importcyklus scouting → cmStaff → cmContractGame → transfers) */
let offerCheck: ((g: GameState, s: Staff, clubId: number, job: number) => { interested: boolean } | null) | null = null;
export function registerStaffOfferCheck(f: typeof offerCheck): void { offerCheck = f; }
/** cmContractGame.ts registrerer cmStaffContractAnswer (svaret 0x4ce4e0 på menneskets tilbud) */
let contractAnswer: ((g: GameState, s: Staff, clubId: number, job: number, o: { wage: number; signOn: number; expires: string }) => StaffAnswer | null) | null = null;
/** svaret 0x4ce4e0 + nyhedens inddata (0x4d49a0: 0x846920's grunde, managerposten, rand(3)) */
export interface StaffAnswer { accept: boolean; /** 0x4ce4e0's point (f · point) */ t?: number; reasons?: number; mgr?: boolean; variant?: number }
export function registerStaffContractAnswer(f: typeof contractAnswer): void { contractAnswer = f; }
/** cmStaffMove.ts registrerer computerklubbernes bedste point for personen (deres tilbud afgøres samme dag som menneskets – 0x4ce4e0) */
let rivals: ((g: GameState, sid: number) => number) | null = null;
export function registerStaffRivals(f: typeof rivals): void { rivals = f; }

/** lønkravet *estimeret* (som spillets staffDemand: lønnen, +10 % for at forlade en klub). En person uden løn i spillet (databasens ekstra
 *  personer og ledige, cmExtra – løn 0) kræver jobbets løn efter spillets stabsformel (data/generate.ts makeStaff: grundløn for jobbet ·
 *  1,05^niveau + 300, i klubbens prisniveau) – før stod kravet på £0 (originalens 0x85fc50 ikke-spiller-gren 0x864550 er ikke koblet ind). */
export function cmStaffDemand(s: Staff, role: StaffRole = s.role): number {
  if (s.wage > 0) return Math.round((s.wage * (s.club > 0 ? 1.1 : 1)) / 50) * 50;
  const level = Math.max(0, Math.round((s.ca ?? (s.rep ?? 0) * 2) / 2));
  const base = role === 'manager' ? 800 : role === 'assistant' ? 330 : 250;
  return Math.round((base * econ() * Math.pow(1.05, level)) / 50) * 50 + Math.round(300 * econ());
}

export interface CmStaffOffer { staff: number; club: number; role: StaffRole; wage: number; years: number; signOn: number; date: string;
  /** udløbet fra kontraktskærmen (0x4e0180: dag min(startdagen, 28), skærmens måned/år) – ældre tilbud: 30/6 om `years` år */ expires?: string; /** venter på svar på "Delay Transfer Offer" (nyhedens id) */ hold?: number;
  /** personen har sagt ja (nyheden "accepts" er sendt) – venter kun på plads */ agreed?: boolean;
  /** Confirm Transfer Offer (0x8f2ec0): `hold` er nyheden "accepts {Club} offer", der venter på menneskets Yes/No/Delay */ confirm?: boolean;
  /** Yes (0x8c3310): skiftet gennemføres i næste dagsbehandling (0x8c34e0) */ confirmed?: boolean;
  /** Delay (0x8c36b0): bekræftelsen åbner igen denne dag */ delayUntil?: string;
  /** nyheden "accepts {Club} offer" (før Delay Transfer Offer) */ agreedNews?: number;
  /** personens klub, da han sagde ja – skifter han klub i mellemtiden, falder tilbuddet */ from?: number }

/** Offer → "Offer contract to X ?" Yes: tilbuddet sendes, svaret kommer som nyhed næste dag (som originalens kontrakttilbud) */
export function cmOfferStaff(g: GameState, o: Omit<CmStaffOffer, 'club' | 'date'>): string {
  const s = g.staff[o.staff];
  // egen stab: Offer New Contract (0x870650 kommando 6 → 0x4dd0f0) – samme tilbud og svar 0x4ce4e0 som til andres stab
  if (!s || !g.userClub) return 'error';
  if (!cmRolesFor(s, g.date).includes(o.role)) return 'error';
  g.cmStaffOffers = (g.cmStaffOffers ?? []).filter((x) => !(x.staff === o.staff && x.club === g.userClub));
  g.cmStaffOffers.push({ ...o, club: g.userClub, date: g.date });
  return 'ok';
}

/** 0x8d0780 (ikke-spiller): restkontrakten ftol(dage til udløb · ugeløn / 7) i £ (ugelønnen med klubbens €→£-faktor, cmMoney.ts) – `clamp` = £1.000..£1.000.000 (kompensationen); uden klub 0 */
export function cmStaffRestGbp(g: GameState, s: Staff, clamp = true): number {
  if (!s.club || !(s.wage > 0) || !s.expires) return 0;
  const days = Math.round((Date.parse(s.expires.slice(0, 10) + 'T00:00:00Z') - Date.parse(g.date.slice(0, 10) + 'T00:00:00Z')) / 86400000);
  const v = Math.trunc((days * Math.round(s.wage * cmGbp(g, s.club))) / 7) | 0;
  return clamp ? Math.min(1_000_000, Math.max(1000, v)) : v;
}
/** kompensationen i spillets valuta (€) */
export const cmStaffCompensation = (g: GameState, s: Staff): number => Math.round(cmStaffRestGbp(g, s) / cmGbp(g, s.club));

/** dagligt: svarene på kontrakttilbuddene (afsendt i går eller før) */
export function cmStaffOffersDaily(g: GameState): void {
  if (!g.cmStaffOffers?.length) return;
  // Yes på Confirm Transfer Offer (0x8c3310): handlen gennemføres i dagsbehandlingen efter Continue (try_complete_offer 0x8c34e0)
  for (const o of g.cmStaffOffers.filter((x) => x.confirmed)) {
    g.cmStaffOffers = g.cmStaffOffers.filter((x) => x !== o);
    const s = g.staff[o.staff], club = g.clubs[o.club];
    if (s && club && s.club === (o.from ?? s.club)) completeStaffOffer(g, s, club, o);
  }
  // bekræftelsen er forældet (personen er skiftet til en anden klub): tilbuddet falder
  g.cmStaffOffers = g.cmStaffOffers.filter((x) => !(x.confirm && x.from !== undefined && g.staff[x.staff]?.club !== x.from));
  const due = g.cmStaffOffers.filter((o) => o.date < g.date && o.hold === undefined);
  if (!due.length) return;
  g.cmStaffOffers = g.cmStaffOffers.filter((o) => o.date >= g.date || o.hold !== undefined);
  // Køen er fælles, men svaret og dets nyheds-id tilhører kun den manager, der afgav tilbuddet.
  for (const o of due) asOwner(o.club, () => {
    const s = g.staff[o.staff];
    const club = g.clubs[o.club];
    if (!s || !club) return;
    if (s.club === o.club) { ownStaffAnswer(g, s, club, o); return; }
    const name = `${s.first} ${s.last}`.trim();
    const from = s.club ? g.clubs[s.club] : undefined;
    // svaret = resolve_contract_offers 0x4ce4e0 (cmContractGame.ts cmStaffContractAnswer) – også fra en, der "has no interest in negotiating
    // terms" (0x4e06e0 er kun tekst): et tilbud over hans krav kan vende det. Penge til kompensationen 0x8d0780 (som originalens "X will be
    // due £Y in compensation." 0x4e4bf2)
    const fee = s.club ? cmStaffCompensation(g, s) : 0;
    const roomOk = staffCountFor(g, o.club, o.role) < STAFF_LIMITS[o.role];
    const ans = cmRolesFor(s, g.date).includes(o.role)
      ? contractAnswer?.(g, s, o.club, JOB_CODE[o.role], { wage: o.wage, signOn: o.signOn, expires: (o.expires ?? `${Number(g.date.slice(0, 4)) + o.years}-06-30`) }) ?? null
      : null;
    // 0x4ce4e0 afgør alle personens tilbud samlet: har computerklubber også budt på ham, vinder det bedste (deres bud stod først på listen
    // +0x34 og vinder ved lighed) – taber menneskets, er svaret et nej (0x4d49a0), og computerens afgøres i dag (cmStaffMove.ts)
    const rival = rivals?.(g, s.id) ?? 0;
    const won = !!ans?.accept && !(rival >= (ans.t ?? 0));
    const willing = won && club.balance >= fee;
    // CM 01/02 (0x…, strengen "… do not currently have enough spaces at their club for this transfer to go through. Delay the transfer for a
    // week ?"): han vil gerne, men staben er fuld – mennesket svarer med Back · Cancel · Delay
    // Først "X accepts {Club} offer" (strengen "<Staff Name> accepts {Club} offer"), så Delay-spørgsmålet – før kom Delay alene, og det lignede et
    // svar på en anden persons afslag samme dag (ejerens fund 16/11: "Trapattoni rejects Vejle" + "Delay Transfer Offer")
    if (willing && !roomOk) {
      let agreedNews = o.agreedNews;
      if (!o.agreed) { addNews({ cat: 'contract', key: 'cm.staffAgrees', params: { last: s.last, name, club: club.short || club.name, sid: s.id } }); agreedNews = g.news[0]?.id; }
      addNews({ cat: 'contract', key: 'cm.staffNoRoom', params: { club: club.name, name, sid: s.id } });
      g.cmStaffOffers!.push({ ...o, agreed: true, agreedNews, hold: g.news[0]?.id ?? 0 });
      return;
    }
    const yes = willing && roomOk;
    if (!yes) {
      // 0xa964d8: "{}<Selling Club>{s} <Player> has rejected the contract offer from {}<Buying Club>{}." – {s} = genitiv
      const fn = from?.short || from?.name || '';
      const sEnd = /[sxz]$/i.test(fn);
      addNews({ cat: 'contract', key: from ? 'cm.staffRejects' : 'cm.staffRejectsFree', params: { last: s.last, name, club: club.short || club.name, from: fn,
        fromEn: fn ? `${fn}${sEnd ? "'" : "'s"}` : '', fromDa: fn ? `${fn}${sEnd ? "'" : 's'}` : '', sid: s.id, role: o.role } });
      return;
    }
    // Offer Contract 0x4e4820 lægger et transferbud (0x8e56a0 → add_offer 0x8be300) ved siden af tilbuddet, så 0x4ce4e0's ja går gennem
    // 0x8c2180 (nyheden 0x8d8e90 "<X> accepts {Club} offer" – "<X> has agreed terms with {Club}.") → 0x8c2f50 → menneskets køber bekræfter
    // (Confirm Transfer Offer 0x8f2ec0: "Sign X?" / "Sign X from Y?" / "… for £Z?" – Back · No · Delay · Yes). Før gennemførtes skiftet straks
    // med nyheden "X joins {Club}" (ikke en exe-streng) – ejerens fund 30/11 (Pomaski, FCK 9/7-01)
    // (efter "Delay Transfer Offer" bekræftes på den første "accepts"-nyhed)
    const prev = o.agreed && o.agreedNews !== undefined && g.news.some((n) => n.id === o.agreedNews) ? o.agreedNews : undefined;
    if (prev === undefined) addNews({ cat: 'contract', key: 'cm.staffAgrees', params: { last: s.last, name, club: club.short || club.name, sid: s.id } });
    g.cmStaffOffers!.push({ ...o, agreed: true, confirm: true, hold: prev ?? g.news[0]?.id ?? 0, from: s.club, delayUntil: undefined });
  });
}

/** 0x8c3310 → 0x8c34e0: handlen – kompensationen (buddets beløb), kontrakten, signing-on og transfernyheden 0x8dbef0 (cmStaffMove.ts) */
function completeStaffOffer(g: GameState, s: Staff, club: import('./types').Club, o: CmStaffOffer): void {
  const from = s.club ? g.clubs[s.club] : undefined;
  const fee = s.club ? cmStaffCompensation(g, s) : 0;
  // nyheden FØR skiftet (0x8dbef0 kaldes fra try_complete_offer før flytningen 0x8c9390)
  moveNews?.(g, s, club, from, JOB_CODE[o.role]);
  if (from && fee > 0) {
    // bogført som en transfer (Finance::add_bought 0x599890 / add_sold 0x599800) – kompensationen er buddets beløb (+0x1b, 0x8e7602)
    club.balance -= fee; club.finance.transfersOut += fee; bookBlockEur(g, club, CMK.bought, fee);
    from.balance += fee; from.finance.transfersIn += fee; bookBlockEur(g, from, CMK.sold, fee);
  }
  recordStaffMove(s, o.club, fee);
  // 0x8c9720 @0x8ca1d8: jobkoden og kontraktklubben før skiftet – den gamle computerklub ansætter en klubløs (cmStaffMove.ts hireClubless_8cb6d0)
  const left = s.club, leftK = !!s.club && s.wage !== 0, leftJob = cmJobCode(s);
  cmStaffClubHistPush(g, s, left, leftK);   // 0x8c9720 @0x8ca00d: klubhistorikken (rækken +0xe..+0x26)
  bumpScan(); s.club = o.club;
  s.role = o.role;
  // en cmExtra-person bliver almindelig stab i klubben
  if (s.cmExtra) { delete s.cmExtra; delete s.cmJob; delete s.cmClub; }
  s.assignment = null;
  s.wage = o.wage;
  s.expires = (o.expires ?? `${Number(g.date.slice(0, 4)) + o.years}-06-30`);
  // stabens kontrakt underskrives også gennem 0x8c38b0 → Finance::add_signing_on 0x5998e0 (blokken)
  if (o.signOn) { club.balance -= o.signOn; club.finance.signOn = (club.finance.signOn ?? 0) + o.signOn; bookBlockEur(g, club, CMK.signOn, o.signOn); }
  leftHook?.(g, left, leftJob, leftK);
}
let leftHook: ((g: GameState, from: number, job: number, hadContract: boolean) => void) | null = null;
/** cmStaffMove.ts registrerer 0x8c9720's ansættelse af en klubløs i den gamle klub (importcyklus) */
export function registerStaffLeft(f: typeof leftHook): void { leftHook = f; }
/** cmStaffMove.ts registrerer transfernyheden 0x8dbef0 (cm.stm.*) til menneskerne (en direkte import gav en importcyklus) */
let moveNews: ((g: GameState, s: Staff, buyer: import('./types').Club, seller: import('./types').Club | undefined, job: number) => void) | null = null;
export function registerStaffMoveNews(f: typeof moveNews): void { moveNews = f; }
const staffCountFor = (g: GameState, club: number, role: StaffRole) => Object.values(g.staff).filter((x) => x.club === club && x.role === role).length;

/** Svaret på Offer New Contract til egen stab: 0x4ce4e0 (cmStaffContractAnswer, isOwn) og nyheden 0xbb8 (0x4d49a0 → teksten 0x4d4fb0). Ja →
 *  0x8c38b0 underskriver (jobbet, lønnen, udløbet, signing-on via Finance::add_signing_on 0x5998e0). Nyt job uden plads → Delay-spørgsmålet som
 *  for andres stab. */
function ownStaffAnswer(g: GameState, s: Staff, club: import('./types').Club, o: CmStaffOffer): void {
  const name = `${s.first} ${s.last}`.trim();
  const expires = (o.expires ?? `${Number(g.date.slice(0, 4)) + o.years}-06-30`);
  const ans = cmRolesFor(s, g.date).includes(o.role) ? contractAnswer?.(g, s, o.club, JOB_CODE[o.role], { wage: o.wage, signOn: o.signOn, expires }) ?? null : null;
  const roomOk = o.role === s.role || staffCountFor(g, o.club, o.role) < STAFF_LIMITS[o.role];
  if (ans?.accept && !roomOk) {
    addNews({ cat: 'contract', key: 'cm.staffNoRoom', params: { club: club.name, name, sid: s.id } });
    g.cmStaffOffers = [...(g.cmStaffOffers ?? []), { ...o, agreed: true, hold: g.news[0]?.id ?? 0 }];
    return;
  }
  const news = cmRenewNews(g, s, club, ans, { wage: o.wage, signOn: o.signOn, expires });
  if (ans?.accept) {
    s.role = o.role;
    s.wage = o.wage;
    s.expires = expires;
    if (o.signOn) { club.balance -= o.signOn; club.finance.signOn = (club.finance.signOn ?? 0) + o.signOn; bookBlockEur(g, club, CMK.signOn, o.signOn); }
  }
  addNews({ cat: 'contract', key: ans?.accept ? 'cm.staffRenewOk' : 'cm.staffRenewNo', params: news });
}

/** Brødteksten 0x4d4fb0 for menneskets egen klub (edi = 1), en ikke-spiller (slot 0x1a = 0, "contract rebel" +0xb bit 7 = 0) og en fornyelse
 *  (slot 0x14 = 1: kontrakten er med klubben og svaret ja). Grundene (0x4d56ca): ud-flag & 8 "stated his love for the club"; & 0x40 med manager
 *  "revealed his admiration for manager X" (efter kærligheden) eller, uden & 8 og under 24 år, "revealed his belief that X will help his career
 *  flourish". Værdien ebp = ⌊dage/7⌋ · ugeløn + signing-on (£; ≥ 3 mio. ned til hele mio., > 1 mio. ned til halve), årene ⌊dage/365 + 0,5⌋,
 *  r = rand(3), id = staff-id:
 *  - ingen grunde: ebp > 1 mio.·(r+1) → r ≥ id % 3 "pledged his future", ellers "put pen to paper on a lucrative … deal"; ellers "has signed a new
 *    contract … until {dato}".
 *  - kun kærligheden: r = 0 "is delighted to have signed …"; r = 1 ebp > 1 mio. "lucrative … love", ellers "put pen to paper on a new N year
 *    contract … love"; r = 2 "have sealed a new deal … for a further (N years | year)".
 *  - ellers "has signed a new contract with {Club}.\n\nHe {grunde}."
 *  Afslag (0x4d6314): "has rejected {Club}'s offer of a new contract." (+ "He {grunde}." – & 0x100 med manager "unhappy with his boss", & 4 "wishes
 *  to get away …"). */
export function cmRenewNews(g: GameState, s: Staff, club: import('./types').Club, ans: StaffAnswer | null, o: { wage: number; signOn: number; expires: string }): Record<string, string | number> {
  const name = `${s.first} ${s.last}`.trim();
  const base: Record<string, string | number> = { last: s.last, name, club: club.short || club.name, clubFull: club.name, sid: s.id };
  const fl = ans?.reasons ?? 0, mgr = ans?.mgr ? (g.manager?.name ?? '') : '';
  const age = ageOn(s.dob, g.date);
  const rs: string[] = [];
  if (!ans?.accept) {
    if (fl & 0x100 && mgr) rs.push('boss');
    if (fl & 4) rs.push('away');
    return { ...base, body: rs.length ? 'rejR' : 'rej', r1: rs[0] ?? '', r2: rs[1] ?? '', mgr };
  }
  const love = !!(fl & 8);
  if (love) { rs.push('love'); if (fl & 0x40 && mgr) rs.push('admire'); }
  else if (fl & 0x40 && age < 24 && mgr) rs.push('belief');
  const gbp = cmGbp(g, club.id);
  const days = daysBetween(g.date, o.expires);
  const years = Math.trunc(days * 0.0027397260273972603 + 0.5);
  let ebp = Math.trunc(days / 7) * Math.round(o.wage * gbp) + Math.round(o.signOn * gbp);
  if (ebp >= 3_000_000) ebp = Math.trunc(ebp / 1_000_000) * 1_000_000;
  else if (ebp > 1_000_000) ebp = Math.trunc(ebp / 500_000) * 500_000;
  const r = ans.variant ?? 0;
  let body: string;
  if (!rs.length) body = ebp > 1_000_000 * (r + 1) ? (r >= s.id % 3 ? 'pledged' : 'putPen') : 'signed';
  else if (love && rs.length === 1) body = r === 0 ? 'delighted' : r === 1 ? (ebp > 1_000_000 ? 'lucLove' : 'penLove') : years === 1 ? 'sealed1' : 'sealedN';
  else body = 'reasons';
  return { ...base, body, years, worth: Math.round(ebp / gbp), date: o.expires, r1: rs[0] ?? '', r2: rs[1] ?? '', mgr };
}

/** CONTRACT_MANAGER::daily_update 0x4c7ac0 for menneskets ikke-spillende stab (job 6/8/9/10 – 0x53b620 er falsk): påmindelserne kun i båndene
 *  1, 7 og 13 (0x867d30: 182, 91 og 7 dage før – 0x4d6790 type 5/1/4 = "six months"/"three months"/"next week", bånd 3/5/9/11 og 365/550 dage er
 *  kun for spillere). Udløbsdagen (0x4c9819): kontrakten får type 1 og nyheden 0xbb9 type 2 (0x4da590(staff, 2, 0) → 0x4daa00 "X's contract
 *  expires" / "X is now out of contract. He is now free to discuss terms with any other club."); han bliver i klubben – 31 dage efter går kun
 *  den, der vil væk (0x866f60 – kræver kontraktens flag +0x45, som stabens kontrakter ikke har) eller er sat fri (+0x49), 0x4c8603. */
export function cmOwnStaffContractsDaily(g: GameState): void {
  if (!g.userClub) return;
  for (const s of Object.values(g.staff)) {
    if (s.club !== g.userClub || s.role === 'manager' || !s.expires) continue;
    const left = daysBetween(g.date, s.expires);
    const name = `${s.first} ${s.last}`.trim();
    if (left === 182 || left === 91 || left === 7) addNews({ cat: 'contract', key: 'scout.contractReminder', params: { scout: name, date: s.expires, days: left }, link: { kind: 'staff', id: s.id } });
    else if (left === 0) addNews({ cat: 'contract', key: 'cm.staffExpires', params: { name, sid: s.id }, link: { kind: 'staff', id: s.id } });
  }
}

/** Nyheden "X rejects Y" har knappen Negotiate (originalens nyhedsknap 0xa6943c) – den åbner kontrakttilbuddet igen */
export const cmRejectStaff = (g: GameState, n: { key: string; params: Record<string, string | number> }): Staff | null =>
  (n.key === 'cm.staffRejects' || n.key === 'cm.staffRejectsFree') && g.staff[Number(n.params.sid)] && g.staff[Number(n.params.sid)].club !== g.userClub ? g.staff[Number(n.params.sid)] : null;


// ---------------------------------------------------------------- spejderens anbefaling (Rec)

/** 0x7bca90(klub, 0, 0): klubbens niveau i spejderens skala (L) – klub +0x80 omdømmet (r), +0x77 (cmClubStat[1]), divisionens +0x69, +0x64
 *  (cmClubStat[0], ≠ 1 halverer), truppens størrelse 0x53c590 og økonomiens status 0x5986b0. +0x1db (en anden turnering) er −1 ved spilstart. */
export interface ClubLevelIn { rep: number; b77: number; divRep: number | null; pro: boolean; squad: number; hasComp: boolean; finStatus: number }
const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
export function cmClubLevel(c: ClubLevelIn): number {
  const ftol = Math.trunc;
  const rep = s16(c.rep);
  let esi = rep, edi = rep;
  const ax = s16(ftol(c.b77 * 0.43 - 430));
  const ebx = s16(rep > ax ? rep : ax > 10000 ? 10000 : ax);
  if (c.divRep !== null && s16(c.divRep) > Math.trunc(rep / 500)) { esi = s16(c.divRep) * 500; edi = esi; }
  const ebp = rep;
  const sum = esi < 8000 ? 3 * esi + ebx + 4 * edi + 8 * ebp : ebx + 7 * ebp + 4 * (esi + edi);
  let v = Math.trunc(sum / 16);
  if (!c.pro) v = Math.trunc(v / 2);
  let L = v > 9000 ? 3 * v + 7500 : v > 7000 ? ftol(v * 4.75 - 8250) : v > 5000 ? ftol(v * 2.5 + 7500) : v > 3000 ? 5 * v - 5000 : ftol(v * 1.6 + 5000);
  const sq = s8(c.squad);
  if (sq < 16 && c.hasComp) L = Math.trunc(L / 2);                           // 0x7bcc4b
  else if (sq < 20 && c.hasComp) {                                            // 0x7bcc6e
    if (c.finStatus === -2) L = Math.trunc(L / 2); else if (c.finStatus === -1) L = ftol(L * (2 / 3));
  } else {
    if (c.hasComp && c.divRep !== null) {                                     // 0x7bccc6: for få spillere i forhold til divisionen
      let d = s8(sq - ftol(s16(c.divRep) * 1.35 + 20));
      if (d < 0) { if (d < -10) d = -10; L = ftol((d * 0.05 + 1) * L); }
    }
    const f = c.finStatus;                                                    // 0x7bcd4a (springtabellen 0x7bce38)
    if (f === 2) L = ftol(Math.max(L * 1.025, L + 250));
    else if (f === 1) L = ftol(Math.max(L * 1.0125, L + 125));
    else if (f === -1) L = ftol(Math.min(L * 0.9523809523809523, L - 500));
    else if (f === -2) L = ftol(Math.min(L * 0.9090909090909091, L - 1000));
  }
  return L < 500 ? 500 : L;
}

/** 0x5986b0: økonomiens status af saldoen (£) og omdømmet r: 2 over 2500r + 5 mio., 1 over 1000r + 3,5 mio., −2 under −2,5 mio. − 1500r,
 *  −1 under −250r (r < 5000) eller 1000·(3750 − r), ellers 0 */
export function cmFinanceStatus(balanceGbp: number, rep: number): number {
  if (balanceGbp > 2500 * rep + 5_000_000) return 2;
  if (balanceGbp > 1000 * rep + 3_500_000) return 1;
  if (balanceGbp < -2_500_000 - 1500 * rep) return -2;
  if (balanceGbp < (rep < 5000 ? -250 * rep : 1000 * (3750 - rep))) return -1;
  return 0;
}

/** Inddata til 0x7b62a0 for én spiller set af én spejder (dommer) */
export interface ScoutRecIn {
  /** spillerposten (0x46 bytes, playerRecord) og alderen (staff +0x18) */
  rec: ArrayLike<number>; age: number; playerId: number; ca: number; pa: number;
  /** staff +0x39 = 0 (fri) – 0x6e2f20 med klub 0 giver ×1,05 */
  free: boolean;
  /** 0x5407e0(spiller, spejder, 0) */
  repSeen: number;
  /** spejderen: id og viste Judging Ability/Potential; hans klubs omdømme (+0x80) og niveau (0x7bca90, før loftet) */
  judge: { id: number; ja: number; jp: number }; clubRep: number; level: number;
  gameSeed: number;
  /** arg3 (−1000 fra 0x7f8750, ellers spejderopgavens led) og de fire rand(500) (0x90cfc0) */
  bias?: number; rand: [number, number, number, number];
}
/** 0x7b62a0: spejderens vurdering → [evne-stjerner +0x29, potentiale-stjerner +0x2a] (0..5). Skønnet = arg3 − rand(500) + 0x6e2f20(spiller, …,
 *  flag 0x1e80 (evnen, 0x6e86d0 kind 2) / 0x1f00 (potentialet, kind 1), klub 0, spejderen som dommer) + rand(500); derefter de fysiske
 *  egenskaber s = Pace + Acceleration (+0x36 + +0x1b) og m = Jumping + Stamina + Strength + Teamwork + Work Rate (+0x2e, +0x3c, +0x3d, +0x3f,
 *  +0x44): ×1,2/1,1/1,05 (m > 75/65/50 og s > 30/24/24), ×0,75/0,95 (s < 15/20), ×0,85/0,95 (m < 25/40), over 34 år ×0,85; potentialet kun
 *  under 25 år (evnen < 5250 → ×0,85, < 7000 og over 19 år → ×0,9; s < 15/24 → ×0,75/0,95; m < 30/45 → ×0,75/0,9; samme bonusser). Stjernerne
 *  (0x7b687b): over 1,2·L og over 2·omdømmet + 12750 → 5, over L og over 2·omdømmet + 10750 (potentialet + 10500) → 4, over 0,8·L 3, over
 *  0,7·L 2, over 0,6·L 1, ellers 0; L = 0x7bca90 holdt i 1750..35000. */
/** `raw` får skønnene (+0x21 evnen, +0x25 potentialet) */
export function scoutJudgement(i: ScoutRecIn, raw?: { est: number; pot: number }): [number, number] {
  const ftol = Math.trunc;
  const rec = i.rec;
  const u = (o: number) => s8(rec[o]);
  const flagsA = 0x1e80, flagsP = 0x1f00;
  const P = positionFactor(recPositions(rec), 0, 0, flagsA);              // 0x400 | 0x200: 100 + 100 (− 100 uden naturlig plads)
  const judged = (kind: 1 | 2) => s16(judgeAbility({ playerId: i.playerId, ca: i.ca, pa: i.pa, age: i.age, gk: u(0xf), gameSeed: i.gameSeed, judge: i.judge, kind, hint: i.repSeen }));
  const score = (kind: 1 | 2, flags: number) => {
    let q = judged(kind);
    if (kind === 1) {                                                         // 0x6e3af3: acceleration og fart
      if (rec[0x1b] < 6) q -= 10; else if (rec[0x1b] < 10) q -= 5;
      if (rec[0x36] < 6) q -= 15; else if (rec[0x36] < 10) q -= 10;
      q = s16(q);
    }
    if (q > 150) q = ftol((q - 150) * 1.5 + 150);                           // 0x6e42a1
    if (i.free) q = ftol(Math.max(q + 5, q * 1.05));                        // 0x6e60d2 (staff +0x39 = klubben = 0)
    return combineScore(P, q, flags);
  };
  const s = s8(u(0x36) + u(0x1b));
  const m = s8(u(0x44) + u(0x3f) + u(0x3d) + u(0x3c) + u(0x2e));
  const bias = i.bias ?? -1000;
  const [r1, r2, r3, r4] = i.rand;
  const mul = (x: number, k: number) => ftol(x * k);
  let est = bias - r1 + score(2, flagsA) + r2;
  if (m > 75 && s > 30) est = mul(est, 1.2); else if (m > 65 && s > 24) est = mul(est, 1.1); else if (m > 50 && s > 24) est = mul(est, 1.05);
  if (s < 15) est = mul(est, 0.75); else if (s < 20) est = mul(est, 0.95);
  if (m < 25) est = mul(est, 0.85); else if (m < 40) est = mul(est, 0.95);
  if (i.age > 34) est = mul(est, 0.85);
  let pot = 0;
  if (i.age < 25) {
    pot = bias - r3 + score(1, flagsP) + r4;
    if (est < 5250) pot = mul(pot, 0.85); else if (est < 7000 && i.age > 19) pot = mul(pot, 0.9);
    if (s < 15) pot = mul(pot, 0.75); else if (s < 24) pot = mul(pot, 0.95);
    if (m < 30) pot = mul(pot, 0.75); else if (m < 45) pot = mul(pot, 0.9);
    if (m > 75 && s > 30) pot = mul(pot, 1.2); else if (m > 65 && s > 24) pot = mul(pot, 1.1); else if (m > 50 && s > 24) pot = mul(pot, 1.05);
  }
  const L = Math.min(35000, Math.max(1750, i.level));
  const rep2 = 2 * s16(i.clubRep);
  if (raw) { raw.est = est; raw.pot = pot; }
  const stars = (x: number, four: number) => (x > 1.2 * L && x > rep2 + 12750 ? 5 : x > L && x > rep2 + four ? 4 : x > 0.8 * L ? 3 : x > 0.7 * L ? 2 : x > 0.6 * L ? 1 : 0);
  return [stars(est, 10750), stars(pot, 10500)];
}

/** 0x5407e0(spiller, spejder, 0) – 0x6e2f20 (0x6e303c) får spejderen som seer (arg7 = 0x7b62a0's [esp+0x34], spejderens stabspost
 *  [edi+0x180]). Koden 0x5408c0(spiller, seer): ingen seer → 4; spillerens klub +0x39 = seerens, eller begge klubber i samme land (+0x53) → 0;
 *  samme nation (+0x1a), eller 0x53d980(seer, spillerens nation, 1) = 0 → 2; spillerens klubs land ikke udenlandsk for seeren → 3; en menneskelig
 *  seer (spejderen er aldrig det), ingen spillerpost eller seer uden klub → 4; ellers hjemme +9 + seerklubbens +0x80 ≥ 14000 → 3, ellers 4.
 *  Omdømmet af spillerposten: 0 → +0xb, 2 → +9, 4 → +0xd, 3 → trunc(+0xd/2) + trunc(+9/2) (16 bit). */
export function cmRepSeenByScout(g: GameState, p: Player, rec: ArrayLike<number>, scout: Staff | null): number {
  const w = (o: number) => s16(rec[o] | (rec[o + 1] << 8));
  const H = w(9), C = w(0xb), W = w(0xd);
  const pc = p.club ? g.clubs[p.club] : undefined;
  const vc = scout?.club ? g.clubs[scout.club] : undefined;
  // seeren som 0x53d980's person: nation +0x1a, kontrakt og startdato (Portugal-leddet 0x53daae) og anden nation +0x1e
  const viewer = scout ? ({ nation: scout.nation, cmNation2: scout.cmNation2, contract: vc ? 1 : 0, cmJoined: scout.cmJoined } as unknown as Player) : null;
  let code: number;
  if (!scout || !viewer) code = 4;
  else if (pc && vc && (pc.id === vc.id || pc.nation === vc.nation)) code = 0;
  else if (p.nation === scout.nation || !cmForeignIn(g, viewer, p.nation)) code = 2;
  else if (pc && !cmForeignIn(g, viewer, pc.nation)) code = 3;
  else if (!vc) code = 4;
  else code = H + s16(clubRepMem(g, vc.id)) >= 14000 ? 3 : 4;
  const half = (v: number) => Math.trunc(v / 2);
  return s16(code === 4 ? W : code === 2 ? H : code === 0 ? C : half(W) + half(H));
}

/** Rec i Player Search (0x80d164/0x80d199): den største af spejderens to stjernetal (0x7b62a0). Spejderen = klubbens spejder med den bedste viste
 *  Judging Ability (*estimeret* – originalen bruger den, der lavede rapporten; uden spejder assistenten). arg3 = −1000 (0x7f8750's kald); de fire
 *  rand(500) er en fast hash pr. spiller/spejder/sæson (*estimeret* – originalen trækker dem, når rapporten laves). Omdømmet = cmRepSeenByScout. */
export function cmScoutRec(g: GameState, p: import('./types').Player, scout?: Staff | null): number {
  const club = g.clubs[g.userClub];
  if (!club) return 0;
  const sc = scout === undefined ? cmRecScout(g) : scout;
  const rec = playerRecord(p);
  const repSeen = cmRepSeenByScout(g, p, rec, sc);
  const ja = sc ? cmStaffAttr(sc, 'judgingAbility') : 10, jp = sc ? cmStaffAttr(sc, 'judgingPotential') : 10;
  const jid = sc ? sc.cmId ?? sc.id : 0;
  const yr = Number(g.date.slice(0, 4)) || 0;
  const h = (k: number) => Math.floor(hash01(g.seed, p.id, jid, k, yr) * 500);
  const [ab, pot] = scoutJudgement({ rec, age: ageOn(p.dob, g.date), playerId: p.id, ca: p.ca, pa: p.pa, free: !p.club, repSeen,
    judge: { id: jid, ja, jp }, clubRep: clubRepMem(g, club.id), level: levelCached(g, club.id), gameSeed: g.seed, rand: [h(1), h(2), h(3), h(4)] });
  return Math.max(ab, pot);
}
let lvCache: { key: string; v: number } | null = null;
// (19/11) nulstilles ved et nyt spil (carry.ts) – ellers lækker den fra spillet før i samme fane/proces
registerCarry('cmStaff.caches', () => NO_CARRY, () => {}, () => { lvCache = null; });
const levelCached = (g: GameState, cid: number) => {
  const key = `${g.seed}:${g.date}:${cid}:${g.clubs[cid]?.balance}`;
  if (lvCache?.key !== key) lvCache = { key, v: cmClubLevelOf(g, cid) };
  return lvCache.v;
};
/** klubbens spejder med den bedste viste Judging Ability (ellers assistenten) */
export function cmRecScout(g: GameState): Staff | null {
  if (!g.userClub) return null;
  const mine = Object.values(g.staff).filter((s) => s.club === g.userClub);
  const pick = (xs: Staff[]) => xs.sort((a, b) => cmStaffAttr(b, 'judgingAbility') - cmStaffAttr(a, 'judgingAbility') || a.id - b.id)[0] ?? null;
  return pick(mine.filter((s) => s.role === 'scout')) ?? pick(mine.filter((s) => s.role === 'assistant'));
}
/** 0x7bca90 af spiltilstanden */
export function cmClubLevelOf(g: GameState, cid: number): number {
  const c = g.clubs[cid];
  if (!c) return 500;
  const st = g.cmClubStat?.[cid];
  const m = /^CM(\d+)$/.exec(c.league ?? '');
  const lg = g.leagues[c.league];
  const rep = clubRepMem(g, cid);
  let squad = 0;
  for (const x of Object.values(g.players)) if (x.club === cid) squad++;
  return cmClubLevel({ rep, b77: st?.[1] ?? 0, divRep: m ? g.cmCompRep?.[+m[1]] ?? 0 : null, pro: (st?.[0] ?? 1) === 1,
    squad: Math.min(50, squad), hasComp: !!lg && !lg.hidden && g.activeNations.includes(c.nation), finStatus: cmFinanceStatus(Math.round(c.balance * cmGbp(g, cid)), rep) });   // saldoen i £ (cmMoney.ts – 2001: · 0,86)
}

const delayOf = (g: GameState, newsId: number) => g.cmStaffOffers?.find((x) => x.club === g.userClub && x.hold === newsId && !x.confirm);
/** svaret på "Delay Transfer Offer": Delay = prøv igen om en uge, Cancel = tilbuddet bortfalder */
export function cmStaffDelayAnswer(g: GameState, newsId: number, delay: boolean): void {
  const o = delayOf(g, newsId);
  const n = g.news.find((x) => x.id === newsId);
  if (!o || n?.key !== 'cm.staffNoRoom') return;
  if (delay) { o.hold = undefined; o.date = addDays(g.date, 6); }
  else g.cmStaffOffers = (g.cmStaffOffers ?? []).filter((x) => x !== o);
  n.params = { ...n.params, ans: delay ? 1 : 2 };
}
export const cmStaffDelayOpen = (g: GameState, n: { id: number; key: string }) => n.key === 'cm.staffNoRoom' && !!delayOf(g, n.id);

// ---------------------------------------------------------------- Confirm Transfer Offer for stab (0x8f2ec0)

const confirmOf = (g: GameState, newsId: number) => (g.cmStaffOffers ?? []).find((x) => x.confirm && x.hold === newsId && !x.confirmed && x.club === g.userClub);
/** Knappen Respond i "<X> accepts {Club} offer": bekræftelsen venter (ikke bekræftet, ikke udsat) */
export function cmStaffConfirmOpen(g: GameState, n: { id: number; key: string }): boolean {
  if (n.key !== 'cm.staffAgrees') return false;
  const o = confirmOf(g, n.id);
  return !!o && !(o.delayUntil && g.date < o.delayUntil) && !!g.staff[o.staff] && g.staff[o.staff].club === (o.from ?? g.staff[o.staff].club);
}
/** Skærmen: kontrollen 0x8cfc90 – 0 = Confirm Transfer Offer ("Sign X?" 0xaa0390 uden kontraktklub, "Sign X from Y?" 0xaa03bc, "Sign X from Y for £Z?"
 *  0xaa047c med kompensationen som buddets beløb), 1 = Delay Transfer Offer (ingen plads i staben – Back · Cancel · Delay) */
export function cmStaffConfirmScreen(g: GameState, newsId: number): { code: 0 | 1; key: string; params: Record<string, string | number>; fee: number } | null {
  const o = confirmOf(g, newsId);
  const s = o && g.staff[o.staff];
  const club = o && g.clubs[o.club];
  if (!o || !s || !club) return null;
  const from = s.club ? g.clubs[s.club] : undefined;
  const name = `${s.first} ${s.last}`.trim();
  const roomOk = staffCountFor(g, o.club, o.role) < STAFF_LIMITS[o.role];
  if (!roomOk) return { code: 1, key: 'cm.staffNoRoom.body', params: { club: club.name, name }, fee: 0 };
  const fee = from ? cmStaffCompensation(g, s) : 0;
  const key = !from ? 'cm.confirm.noClub' : fee > 0 ? 'cm.confirm.fee' : 'cm.confirm.free';
  return { code: 0, key, params: { player: name, club: from?.short || from?.name || '', buyer: club.short || club.name }, fee };
}
/** Svaret: Yes (0x8c3310 – skiftet i næste dagsbehandling), No/Cancel (tilbuddet trækkes tilbage), Delay (0x8c36b0 – en uge). Back lukker kun. */
export function cmStaffConfirmAnswer(g: GameState, newsId: number, answer: 'yes' | 'no' | 'delay'): 'ok' | 'refused' {
  const n = g.news.find((x) => x.id === newsId);
  if (!n || !cmStaffConfirmOpen(g, n)) return 'refused';
  const o = confirmOf(g, newsId)!;
  const sc = cmStaffConfirmScreen(g, newsId);
  if (answer === 'yes') { if (sc?.code !== 0) return 'refused'; o.confirmed = true; return 'ok'; }
  if (answer === 'delay') { o.delayUntil = addDays(g.date, 7); return 'ok'; }
  g.cmStaffOffers = (g.cmStaffOffers ?? []).filter((x) => x !== o);
  return 'ok';
}
/** Action-menuen: tilbuddet til personen står åbent og er ikke bekræftet (Withdraw Transfer Bid; efter Yes kan det ikke trækkes tilbage) */
export function cmStaffOfferWithdrawable(g: GameState, sid: number): boolean {
  return (g.cmStaffOffers ?? []).some((o) => o.staff === sid && o.club === g.userClub && !o.confirmed);
}

/** Transfer-fanens "Offers" (0x87dd80 @0x87e599–0x87ec43) for en ikke-spillende stabsperson: TRANSFER_MANAGER's åbne bud på personen
 *  (0x8cde70/0x68d1b0) – computerklubbernes stabsbud (build_bid 0x8e6444: +0x2f = 1, cmStaffMoves) og menneskets Offer Contract (0x4e4820 →
 *  0x8e56a0(staff, klub, 0, −1, 1) → build_bid med +0x2f = 1, cmStaffOffers), i budrækkefølgen. Et bud vises (0x87e8c7–0x87e921), når personens
 *  kontraktklub eller køberen er den seende managers klub (0x600c90(klub, 0, 1)), buddet er offentligt (+0x2d – aldrig for en ikke-spiller:
 *  build_bid 0x8e5daf/0x8e6029 kræver spillerdata +0x61, ellers +0x2d = 0) eller personen er på managerens shortliste (0x7f7490 – stab kan ikke
 *  shortlistes i spillet). Teksten (0x87ea58–0x87eb21): med +0x2f = 1, uden byttespiller og uden leje "{Club} - free transfer" (0xa8abb4). */
export function cmStaffOpenOffers(g: GameState, s: Staff): number[] {
  const me = g.userClub;
  if (!me) return [];
  const all: { c: number; d: string }[] = [
    ...(g.cmStaffMoves ?? []).filter((m) => m.s === s.id).map((m) => ({ c: m.c, d: m.at ?? '' })),
    ...(g.cmStaffOffers ?? []).filter((o) => o.staff === s.id).map((o) => ({ c: o.club, d: o.date })),
  ];
  return all.filter((x) => g.clubs[x.c] && (s.club === me || x.c === me)).sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0)).map((x) => x.c);
}
