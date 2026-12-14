// Computerklubbernes stabsskifter som i CM 01/02 (en CM-database i ægte tilstand med stabens modul – cmStaffOn: den originale og nye 2026/27-spil): klubberne henter assistenter, trænere,
// fysioterapeuter og spejdere – også fra andre klubber, som får kompensation. Nyheden er originalens transfernyhed (0x8dbef0 → teksten 0x8dc370):
// "Fulham sign Collier" / "Fulham have appointed Sunderland's David Collier as a scout." (ejerens billede 16/11, images/153.png). Modtagerne
// (0x8d1130): omdømmet ×0,25 for træner/spejder/fysioterapeut i reglerne, men 0x5407e0 (omdømmet set fra køberen) læser personens egne tal.
//
// Originalens vej (cm0102.exe 3.9.68):
//   1. Trupplanen 0x83cb40's hale 0x83ebfb–0x83f32b (kører, når planen kører: spilstarten 0x83a1b0, den daglige port 0x83a730 og managerskiftet):
//      klubbens stab (assistenten +0xd3, trænerne +0x19f ×5, fysioterapeuterne +0x1cf ×3, spejderne +0x1b3 ×7), der ikke allerede står på en plads,
//      fordeles på stabens 15 pladser (rolle 6 assistent, 7 reserveholdets manager, 5 × 8 træner, 10 fysioterapeut, 7 × 9 spejder – 0x83cad4).
//      Grænsen T = min(0x7bca90 / 5, 5000); pladsens +0xb = ftol(T · 2,5), +3 = T, +7 = 0. Indehaveren (første med jobbet: 6/0xd, 7/0xe, 8/0xf, 9, 0xa)
//      vurderes med 0x69d1b0(staff, klub, manageren (+0xcf), rolle); v ≥ T → han er pladsens mål (+0xf), ellers +0xf = −1 og +0xb = ftol((T − v)·2,5)
//      (første kørsel efter et managerskifte – +4 = 2 – for en computerklub: 0x690890 fyrer ham, medmindre 0x4cc9e0).
//   2. Budgettet 0x83b6e0: kun helt ledige stabspladser (+0x13 = −1) i en professionel klub (+0x64 = 1) får en andel af transferbudgettet 0x598800:
//      assistent og træner B/(10n), reserveholdets manager B/(1000n), spejder og fysioterapeut B/(20n) (n = åbne pladser, tabellen 0x83bce0). En
//      svag indehaver bliver altså ikke erstattet – han har +0x13 og intet budget.
//   3. Målet 0x83f3a0 med stabsgrenen 0x83fa7c–0x840058 (cmShortlistGame.ts staffSlot): personer med ikke-spillerpost, ikke kandidat til et
//      managerjob (0x69fc60), restkontrakten (dage til udløb 0x85fa00 · ugeløn / 7) under pladsens +7 og højst (klubbens omdømme + 500) · 10, ikke
//      klubbens egen, landet/verdensdelen (omdømme < 2750 → kun egen verdensdel; < 4250 og nation +0x85 < 12 → kun personer fra samme verdensdel
//      som deres klub), omdømmet set af manageren 0x5407e0 ≥ rand(2000) + 3250 (samme land, landskampe eller klub i landet springer prøven over);
//      vurderet med 0x69d1b0 (cmBoard.ts scoreStaffForJob med jobblokkene 0x69db39/0x69deb6/0x69e22d/0x69e4e7). Vurderingen 0x840112–0x84094e:
//      v ≥ T og ≥ bedste − 10.000, v' = ftol((rand(17) + 92) · 0,01 · v) > bedste (begynder ved T), og personens vilje med kontraktdelen
//      0x844780(staff, klub, 1, job, NULL) ≥ 3,15 (cmContractGame.ts cmStaffWill) – de uvillige bliver aldrig mål.
//   4. Buddet 0x84a020 → build_bid 0x8e5d60 (computerkøber, 0x8e6346): for en ikke-spillerplads giver 0x84b6f0 kompensationen 0x8d0780 (+0x1b) og
//      0 (kompensationen < personens værdi +0x52 holder aldrig for stab), så 0x8e638b–0x8e6444 springer buddet til klubben over og giver personen
//      et kontrakttilbud direkte: offer_contract 0x4cda70(staff, køber, kontrakt, −1, 1,0, 2) og buddets +0x2f = 1. 0x8d0780: kontrakt med
//      +0x35 = 2 → ftol(dage til udløb · ugeløn / 7), mindst £1.000, højst £1.000.000; uden kontrakt 0.
//   5. add_offer 0x8be300 med +0x2f = 1: tilstanden +0x2c = 7 (0x8be857, "tilbudt kontrakt" – 0x8c63a0 gør intet med den) og ingen svarfrist
//      for en computerkøber (de 28 dage 0x8be85d gælder kun, når KØBEREN er et menneske; 0x8be884 er spillerbuddenes gren, hvor sælgeren er
//      menneske). Den gamle klub bliver aldrig spurgt – heller ikke et menneske: buddet når aldrig tilstand 0 (0x8c644d → 4 = venter på
//      mennesket), så der er intet Respond/Accept/Reject. Nyheden 0x8d3090 (type 0x3e, modtagerne 0x8d1130 med flagene 0x3e – sælgeren
//      (flag 2) er med) med teksten 0x8d3520: overskriften "{Club} transfer bid for {Name}" (0xa8f578) og brødteksten (+0x2f ≠ 0)
//      "{Club 1} have offered {Club 2's} {Name} a job as {job}." (0xa91afc; uden klub 0xa91a80) + "{Club} will be due £X in compensation
//      if the deal goes ahead" (0xa8f6ec, når +0x1b ≠ 0 – klubben er her sælgeren).
//   6. Personen svarer på kontrakttilbuddene (CONTRACT_MANAGER): én beslutningspost pr. person 0x4cd230 (decisionDay, 4–5 dage frem; et nyt bud
//      på en senere dag flytter posten for alle hans tilbud), og 0x4ce4e0 tager det bedste af ALLE hans tilbud (også menneskets) over 2,75. Svaret
//      resolve_contract_offers 0x4ce4e0 på 0x4cda70's tilbud (cmContractGame.ts cmStaffContractAnswer; intet tilbud → nej). Ja → try_complete_offer 0x8c34e0 (ingen prøve af
//      sælgerens vilje): nyheden 0x8dbef0 → teksten 0x8dc370: overskriften efter (id) mod 4 – get / moves to / seal … deal / sign – og
//      brødteksten "{Club} have appointed {Club's} {Name} as {an} {job}." (0xa98b58/0xa98bcc; jobbet 0x53ad00 med små bogstaver); flytningen
//      0x8c9390 med betalingen 0x8ca8a0 (kompensationen til den gamle klub – også menneskets). Ingen særskilt nyhed om kompensationen.
// 7. Managerskiftet 0x694c80 sætter trupplanens +4 = 2 (0x694cd2) og kalder 0x84abe0 → 0x83cb40(entry, klub, 0, 1): +4 = 2 i en computerklub giver
//    [esp+0x60] = 1 (0x83cc44), og halen fyrer indehavere, den nye manager vurderer under T (0x83ee36 → 0x690890 remove_staff_from_club).
// 8. Kontrakten: 0x4cda70 offer_contract(staff, klub, NULL, −1, 1,0, 2) → 0x85fc50 med 0x849f00's job/status (pladsen i køberens plan) og
//    lønloftet 0x597db0 (cmContractGame.ts cmStaffTerms); uden tilbud personens krav 0x85fc50.
//
// Halen, budgettet og målet (19/11): staffTail (0x83ebfb–0x83f32b: +3/+0xb/+0xf/+0x13 og fyringen), med ønskelisterne budgettet +7 fra den
// oversatte 0x83b6e0 og målet i TS (findStaffTarget – 0x83fa7c–0x84094e med rækkens tæller ≥ 10, UK/EU-reglen, spejdervidenen (id + klub) % k og
// gruppe 0xa's grænse rand(2000) + 2750), genudfyldningen 0x843e10 → 0x83f3a0 ved et afslag (staffBidDone) og trupplanens tæller +8 = 100 ved
// skiftet (0x8ca0ce, cmPlanKick). *Estimeret* (koden er ikke fulgt hele vejen): uden ønskelisterne (CM_SL=0/vitest) 0x83b6e0's første andel
// B/(k·n) og at buddet afgives straks ved planen (med ønskelisterne på klubbens budtidspunkt 0x84a020 – staffBids), 0x8cc5b0's svartid i
// 0x4cd230 og resten af 0x84a020's stabsgren efter 0x84a2e8, overskriftens
// variant (personens id mod 4), at budnyheden kun går til den menneskelige sælger (0x8d1130's omdømmeflag for andre mennesker er ikke porteret)
// og uden ønskelisterne at kun klubber i de valgte lande henter stab. Ikke porteret: reserveholdets manager (rolle 7 – findes ikke i spillet),
// 0x690890 for spillets genererede stab (ingen ikke-spillerpost), trupplanen for menneskets klub ved hans egen ansættelse (0x84abe0 – fyrer ikke),
// arbejdstilladelsens 0x8c7950 for stab med landskampe/landshold (de slipper igennem).
import { bumpScan } from './scanEpoch';
import { FNP } from './fnProbe';
import type { Club, GameState, Player, Staff, StaffRole } from './types';
import { npStaffMap, playingStaffPlayer } from './cmRetire';
import { cmGbp } from './cmMoney';
import { addNews } from './state';
import { cmStaffOn, cmRand, clubRepMem, cmPlanKick, cmStaffClubHistPush } from './cmPlayerData';
import { boardEnv, job3d, memStaffPerson, sharedScope, staffJobInterest } from './cmBoardGame';
import { isoToCm, repFor, scoreStaffForJob, type BoardEnv, type Person } from './cmBoard';
import { bookBlockEur, K as CMK } from './cmFinance';
import { cmFundsAfterDeal } from './cmBudget';
import { cmStaffDemand, cmStaffRestGbp, cmStaffCompensation, registerStaffRivals, registerStaffMoveNews, registerStaffLeft } from './cmStaff';
import { asOwner, forEachHuman, isHumanClub } from './humans';
import { holidayClub, holidayOpt, humanClub0 } from './cmHoliday';
import { careerEnd } from './careers';
import { cmStaffTerms, cmStaffWill, cmStaffContractAnswer } from './cmContractGame';
import { rebalanceStaffNp } from './cmStaffInit';
import { transferNewsToMe } from './cmNewsScope';
import { entryOf, storeEntry, staffTailed } from './cmSquadPlanGame';
import { afterPlanHooks, afterBudgetHooks, staffBidHooks, type StaffBidCtx } from './cmPlanHooks';
import { cmShortlistOn, b6StaffSlots } from './cmShortlistGame';
import { NAT7F } from './cmWageGame';
import { addDays, ageOn } from './dates';
import { recordStaffMove } from './staffMoves';
import { coachSlots } from './cmCoachSlots';
import { drain, type DayGen } from './dayProgress';

const s16 = (v: number) => (v << 16) >> 16;
const ftol = (x: number) => (Number.isFinite(x) ? Math.trunc(x) : 0) | 0;
const dayNum = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);

/** stabens pladser 25–39 (0x83cad4) uden reserveholdets manager: rolle → antal pladser */
const SLOTS: Record<number, number> = { 6: 1, 8: 5, 10: 1, 9: 7 };
const ROLE_OF: Record<number, StaffRole> = { 6: 'assistant', 8: 'coach', 9: 'scout', 10: 'physio' };
const JOB_OF: Partial<Record<StaffRole, number>> = { assistant: 6, coach: 8, scout: 9, physio: 10 };
/** 0x83bce0: budgettets nævner pr. rolle (· n) */
const SHARE: Record<number, number> = { 6: 10, 8: 10, 9: 20, 10: 20 };

export interface CmStaffMove { s: number; c: number; job: number; from: number; fee: number; due: string;
  /** ældre gemte spil (v0.27): buddet ventede på menneskets Respond – behandles nu som de andre (originalen spørger ikke sælgeren) */
  h?: 1;
  id?: number;
  /** dagen, buddet blev afgivet (0x4cd230: en post fra i dag genbruges) */
  at?: string;
  /** kontrakttilbuddet 0x4cda70, lavet ved buddet (build_bid 0x8e63c4–0x8e6444, gemt på personens tilbudsliste via 0x4cc490 @0x84a75c) – svaret
   *  0x4ce4e0 vurderer DETTE tilbud; ældre gemte spil uden feltet regner det på beslutningsdagen */
  k?: { wage: number; signOn: number; expires: string;
    /** hele tilbuddet (0x50 bytes som hex) – 0x4ce4e0 vurderer det med dets +0x4f-status; ældre bud uden: regnet ud fra kravet med status 0xf */
    b?: string } }

/** 0x83f3a0's spejderviden [esp+0x28] (0x83f3f6–0x83f5d8): 100 (omdømme < 3500: 4·(6025 − omdømme); Belgien/Holland/Sverige/Danmark/Norge 50),
 *  pr. spejderplads (+0x1b3 ×7) med ikke-spillerpost 30 − 2·0x544410(np, 6) − 0x544410(np, 5) – sic: 6 og 5 er værdierne, ikke felterne, så kun
 *  spejderens CA tæller –, tom plads +10 (ligaen kører) / +5; /10, mindst 2. (id + klub) % k = 0 springer landets og spejdernes prøve over. */
const KK50 = new Set(['Belgium', 'Holland', 'Sweden', 'Denmark', 'Norway']);
function scoutKnow(g: GameState, club: Club): number {
  const rep = s16(clubRepMem(g, club.id));
  let k = rep < 0xdac ? (0x1789 - rep) * 4 : KK50.has(g.nations[club.nation]?.name ?? '') ? 0x32 : 0x64;
  const scouts = scoutsOf(g, club.id);
  const shown = (ca: number, b: number) => { const x = (s16(ca) + 2 * b) * 0.05 + 10.0, y = (x * x * 0.1 + x) * 0.3333333333333333 + 0.5; return ftol(y > 1.0 ? (y < 20.0 ? y : 20.0) : 1.0); };
  for (let i = 0; i < 7; i++) {
    const s = scouts[i];
    if (s) { if (s.cmNp) k += 0x1e - 2 * ((shown(s.ca ?? (s.rep ?? 0) * 2, 6) << 24) >> 24) - ((shown(s.ca ?? (s.rep ?? 0) * 2, 5) << 24) >> 24); }
    else k += club.league && !g.leagues[club.league]?.hidden ? 10 : 5;
  }
  k = Math.trunc(s16(k) / 10);
  return s16(k) < 2 ? 2 : k;
}

/** klubbens første 7 spejdere (stabens rækkefølge); i en fælles løkke (withSharedPersons – staben flytter sig ikke undervejs) én gang for alle klubber */
function scoutsOf(g: GameState, cid: number): Staff[] {
  const sc = sharedScope(g);
  if (!sc) return Object.values(g.staff).filter((s) => s.club === cid && s.role === 'scout').slice(0, 7);
  let m = sc.memo.scouts as Map<number, Staff[]> | undefined;
  if (!m) {
    m = new Map();
    for (const s of Object.values(g.staff)) if (s.role === 'scout' && s.club) { const l = m.get(s.club); if (!l) m.set(s.club, [s]); else if (l.length < 7) l.push(s); }
    sc.memo.scouts = m;
  }
  return m.get(cid) ?? [];
}

/** findStaffTarget's personer efter de faste prøver (ikke-spillerpost, ikke klubbens manager, personposten, ikke manager-jobkode 5) med restkontrakten –
 *  i stabens rækkefølge; i en fælles løkke én gang for alle klubbens pladser (dato, kontrakter og jobs ændres ikke undervejs) */
interface StaffCand { s: Staff; p: Person; w: number; c39: number }
/** 0x83fc56: kontrakten (0x4cf5a0) med +0x35 & 0x3f = 2 → ftol(0x85fa00 (dage til udløbet) · ugeløn / 7) – her spillerkontrakten */
function playerRestGbp(g: GameState, p: Player): number {
  const k = p.contract;
  if (!k?.expires || !(k.wage > 0)) return 0;
  const days = (dayNum(k.expires) - dayNum(g.date)) << 16 >> 16;
  return Math.trunc((days * Math.round(k.wage * cmGbp(g, p.club))) / 7) | 0;
}
function staffCands(g: GameState, env: BoardEnv): StaffCand[] {
  const sc = sharedScope(g);
  const cached = sc?.memo.staffCands as StaffCand[] | undefined;
  if (cached) return cached;
  const out: StaffCand[] = [];
  const npM = npStaffMap(g);                                                        // én optælling af staben for hele løkken
  for (const s of Object.values(g.staff)) {
    if (!s.cmNp) continue;                                                          // 0x83fbdf: uden ikke-spillerpost
    // (runde 12) 0x83fa7c–0x83fbe4 tager alle personer i hukommelsen med ikke-spillerpost +0x69 – også de ledige, der hos os kun er Staff
    // Search-personer (cmExtra uden klub, fx Alan McLeary: oraklets klubløse mål 2,9/uge mod vores ~0,2). Personposten som i menneskets tilbud
    // (memStaffPerson: databasens job +0x3d). (runde 24) cmExtra ved en klub uden for spillets stab (cmClub): den spillende træner/assistent
    // (+0x3d 13/15, fx Steve Davis/Northwich, David Leworthy/Havant) er spillerposten med ikke-spillerpost – kontrakten 0x4cf5a0 er hans
    // spillerkontrakt (restkontrakten nedenfor) og +0x39 hans klub. *Ikke porteret*: cmExtra ved en sådan klub uden spillerpost i spillet.
    const mem = !!s.cmExtra;
    const pl = mem ? playingStaffPlayer(g, s, npM) : undefined;
    if (mem && (s.club || (s.cmClub !== undefined && !pl) || s.cmMem === false)) continue;
    // (dq-04 art 5, 9/12) 0x83fa7c–0x83fbe4 løber kun over personerne i hukommelsen: databasens stab, som 0x524d70 ikke har beholdt (Staff.cmMem
    // falsk – udenlandske og klubløse uden for de valgte lande), findes ikke i originalen. Før kun for cmExtra; samme mønster som physio
    // (v0.48.71) og managerens +0xcf (v0.48.72). Frø 1 (world-dbs2-keep): 305 udenlandske spejdere/584 trænere og 90/214 klubløse var
    // kandidater kun hos os. Ingen målbar effekt på art 5 (vilje-/scorefiltret lod dem aldrig blive mål) og 2001-fingeraftrykket er uændret.
    if (!mem && g.cmStaffMem && !s.cmMem) continue;
    if (s.role === 'manager' && s.club) continue;                                   // (klubbens manager – managerjobbet er MANAGER_MANAGER's)
    const p0 = mem ? memStaffPerson(g, s) : env.person(s.id);
    if (!p0 || !p0.np) continue;
    // (runde 27, 4/12) den spillende stab: i originalen er +0x39 (klubben, H i 0x844780), +0x3e (dato) og +0x61 (spillerposten) spillerens –
    // oraklets 15/7 (Steve Davis 1321: Northwich, 1.8.2000) – så viljen 0x844780 for job 9/10 får ×0,25 (s->player) og H-siden Northwich.
    // Før: klubløs (H = NULL, ×2,5) og uden ×0,25 → Davis/Leworthy spejdermål 3,7–6,3 pr. uge mod oraklets 0 (viljen 2,1 mod 0,44 hos Wigan)
    const p: Person = pl ? playingPerson(g, p0, pl, s) : p0;
    if (p.job === 5 || p.natJob === 5) continue;                                    // 0x83fa68/0x83fa72: +0x3d = 5 eller +0x28 = 5 (managere)
    out.push({ s, p, w: pl ? playerRestGbp(g, pl) : cmStaffRestGbp(g, s, false), c39: pl ? pl.club : s.club });
  }
  if (sc) sc.memo.staffCands = out;
  return out;
}

/** den spillende stabsperson (cmExtra med spillerpost): ikke-spillerposten med spillerens +0x39 (klubben), +0x3e (dato) og +0x61 (spillerposten) */
const playingPerson = (g: GameState, p0: Person, pl: Player, s?: Staff): Person => Object.create(p0, { club: { value: pl.club }, job: { value: s && s.cmClub === undefined ? 11 : p0.job },
  joined: { value: isoToCm(pl.cmJoined || g.date) }, player: { value: { fut: !!pl.contract?.futureClub } } });

/** EU-borger 0x53d740(staff, 0): landets +0x7f = 2 eller Schweiz ([0x9cf4ac]) – (anden nationalitet +0x1e findes ikke i spillet) */
const euStaff = (g: GameState, s: Staff) => { const n = g.nations[s.nation]?.name ?? ''; return NAT7F.get(n) === 2 || n === 'Switzerland'; };

/** parrene (staff, klub) på ønskelisten [esp+0x10] (Shortlist_Manager): 0x83f3a0 lægger målet på listen, når det er valgt (0x840ad0: +0xf = målet,
 *  0x8423f0(målet, klub) – parret og rækkens tæller ROWS +0xb), og 0x843e10 tager det af igen, når pladsens mål slippes (buddet afgjort, halen,
 *  genudfyldningen). Listen er derfor computerklubbernes stabspladsers mål (+0xf, ikke indehaveren) og deres ventende bud. `lists`: rækkens tæller
 *  (antal klubber), `mine`: klubbens egne par (0x83fd67: bsearch 0x946464 med 0x757ea0 → afvis). Før (1/12) talte kun buddene, så en klub kunne
 *  vælge samme person som mål for flere ledige pladser (oraklet: 0 dobbeltbud; vores 222 bud gav 489 vurderinger). */
interface StaffPairs { lists: { get(s: number): number | undefined; set(s: number, v: number): void }; mine: { has(s: number): boolean; add(s: number): void } }
/** (hastighed) parrene fra trupplanen vedligeholdes mellem kaldene: pr. klub kun de personer, der er mål (+0xf ≠ +0x13) på en stabsplads, og antallet af
 *  ikke-menneskelige klubber pr. person; en klubs bidrag regnes kun om, når dens planpost er en anden (storeEntry lægger altid en ny post) eller
 *  klubben har skiftet menneske-status – ellers er det samme tal som en gennemgang af hele planen. Samme tal som den gamle gennemgang (CM_PAIRS_CHECK=1). */
interface PairContrib { st: unknown; human: boolean; ss: Set<number>; gen: number }
interface PairCache { plan: unknown; contrib: Map<number, PairContrib>; cnt: Map<number, number>; gen: number }
const PAIR_CACHE = new WeakMap<GameState, PairCache>();
function planContrib(st: { s: number[][] }): Set<number> {
  const ss = new Set<number>();
  for (const r of st.s) if (isStaffSlot(r[0]) && r[3] > -1 && r[3] !== r[4]) ss.add(r[3]);
  return ss;
}
function pairCache(g: GameState): PairCache {
  const plan = g.cmPlan ?? {};
  let C = PAIR_CACHE.get(g);
  if (!C || C.plan !== plan) { C = { plan, contrib: new Map(), cnt: new Map(), gen: 0 }; PAIR_CACHE.set(g, C); }
  const gen = ++C.gen, { cnt, contrib } = C;
  const bump = (ss: Set<number>, d: number) => { for (const x of ss) { const v = (cnt.get(x) ?? 0) + d; if (v) cnt.set(x, v); else cnt.delete(x); } };
  let seen = 0;
  for (const k in plan) {
    const c = +k, st = plan[k as unknown as number], human = isHumanClub(c);
    let e = contrib.get(c);
    seen++;
    if (e && e.st === st && e.human === human) { e.gen = gen; continue; }
    if (e && !e.human) bump(e.ss, -1);
    const ss = planContrib(st);
    if (!human) bump(ss, 1);
    if (e) { e.st = st; e.human = human; e.ss = ss; e.gen = gen; } else contrib.set(c, { st, human, ss, gen });
  }
  if (contrib.size > seen) for (const [c, e] of contrib) if (e.gen !== gen) { if (!e.human) bump(e.ss, -1); contrib.delete(c); }
  return C;
}
function staffPairs(g: GameState, cid: number): StaffPairs {
  const C = pairCache(g);
  // aftalerne (cmStaffMoves) uden et par i planen: tælles som før (ét par én gang, ikke-menneskelige klubber i rækkens tæller)
  const extra = new Map<number, number>(), mineMoves = new Set<number>(), seenMv = new Set<number>();
  for (const m of g.cmStaffMoves ?? []) {
    const k = m.s * 65536 + m.c;
    if (seenMv.has(k)) continue;
    seenMv.add(k);
    if (C.contrib.get(m.c)?.ss.has(m.s)) continue;                                  // parret står allerede i planen
    if (!isHumanClub(m.c)) extra.set(m.s, (extra.get(m.s) ?? 0) + 1);
    if (m.c === cid) mineMoves.add(m.s);
  }
  const own = C.contrib.get(cid)?.ss;
  const delta = new Map<number, number>(), added = new Set<number>();
  const lists = {
    get: (s: number) => { const v = (C.cnt.get(s) ?? 0) + (extra.get(s) ?? 0) + (delta.get(s) ?? 0); return v ? v : undefined; },
    set: (s: number, v: number) => { delta.set(s, v - (C.cnt.get(s) ?? 0) - (extra.get(s) ?? 0)); },
  };
  const mine = { has: (s: number) => !!own?.has(s) || mineMoves.has(s) || added.has(s), add: (s: number) => { added.add(s); } };
  if (PAIRS_CHECK) {
    const o = staffPairsOld(g, cid);
    for (const [s, v] of o.lists) if ((lists.get(s) ?? 0) !== v) console.log(`staffPairs lists afviger: ${s} ${lists.get(s)} mod ${v}`);
    for (const s of o.mine) if (!mine.has(s)) console.log(`staffPairs mine afviger: ${s}`);
    for (const s of mineMoves) if (!o.mine.has(s)) console.log(`staffPairs mine ekstra: ${s}`);
  }
  return { lists, mine };
}
const PAIRS_CHECK = typeof process !== 'undefined' && process.env?.CM_PAIRS_CHECK === '1';
function staffPairsOld(g: GameState, cid: number): { lists: Map<number, number>; mine: Set<number> } {
  const seen = new Set<number>(), lists = new Map<number, number>(), mine = new Set<number>();
  const add = (s: number, c: number) => {
    const k = s * 65536 + c;
    if (seen.has(k)) return;
    seen.add(k);
    if (!isHumanClub(c)) lists.set(s, (lists.get(s) ?? 0) + 1);
    if (c === cid) mine.add(s);
  };
  for (const m of g.cmStaffMoves ?? []) add(m.s, m.c);
  for (const [c, st] of Object.entries(g.cmPlan ?? {})) {
    for (const r of st.s) if (isStaffSlot(r[0]) && r[3] > -1 && r[3] !== r[4]) add(r[3], +c);
  }
  return { lists, mine };
}

/** 0x83f3a0's stabsgren (0x83fa7c–0x840058, som cmShortlistGame.ts staffSlot) og vurderingen 0x840112–0x84094e for én stabsplads: målet eller null */
function findStaffTarget(g: GameState, env: BoardEnv, club: Club, job: number, budget: number, T: number, youth: boolean, rand: (n: number) => number,
  pairs: StaffPairs, excl = 0, vMemo?: Map<number, number>): Staff | null {
  const cid = club.id, crep = s16(clubRepMem(g, cid)), mgr = env.manager(cid);
  const vac = new Set(((g.cmBoard as { vac?: { cand?: number }[] } | undefined)?.vac ?? []).map((v) => v.cand));
  const { lists, mine } = pairs;
  const uk = (g.cmNation76?.[club.nation] ?? 0) === 0xe;
  const kk = scoutKnow(g, club);
  let best: Staff | null = null, bestV = T;                                        // 0x83f8b3: [esp+0x58] (bedste hidtil) = pladsens grænse T
  // (de faste prøver og restkontrakten: staffCands – samme rækkefølge, rene prøver uden talrække, så udfaldet er det samme)
  const wMax = (crep + 500) * 10;
  for (const { s, p, w, c39 } of staffCands(g, env)) {
    if (excl && s.id === excl) continue;                                            // 0x83fa4a: 0x83f3a0's 3. argument (genudfyldningens person)
    if (w >= budget || w > wMax || c39 === cid) continue;                           // 0x83fc56–0x83fcbb
    // 0x84b180 (permitFails, 0x83fc1c): britisk klub (+0x76 = 0xe) og hverken landets eller EU-borger og uden landshold +0x24/landskampe +0x22
    if (uk && s.nation !== club.nation && !euStaff(g, s) && !p.nat && !(p.b22 & 0xff)) continue;
    if (vac.has(s.id)) continue;                                                    // 0x69fc60: kandidat til et managerjob
    if ((lists.get(s.id) ?? 0) >= 0xa || mine.has(s.id)) continue;                  // rækkens tæller ≥ 10 / allerede på klubbens liste
    // 0x83fd2x: britisk klub og ikke EU-borger – stabens pladser (gruppe 5) er ikke blandt 2/4/6
    if (uk && !euStaff(g, s)) continue;
    if (!((s.id + cid) % kk === 0) && !passesScouting(g, env, p, c39, club, mgr, youth, rand)) continue;
    // 0x840112–0x840153: v = 0x69d1b0 ≥ T ([esp+0x68]) og ≥ bedste − 10.000
    // (hastighed, 4/12) samme (person, job) for klubbens næste plads med samme job: samme svar (env, klubben og manageren er de samme i staffSearch)
    const vk = s.id * 32 + job;
    let v = vMemo?.get(vk);
    if (v === undefined) { v = scoreStaffForJob(env, p, cid, job, mgr); vMemo?.set(vk, v); }
    if (FNP.on) FNP.on(0x69d1b0, { club: cid, staff: s.id, job, v });
    if (v < T || v < bestV - 10000) continue;
    // 0x84060e–0x84063c: v' = ftol((rand(17) + 92) · 0,01 · v) skal slå den bedste
    const v2 = ftol((rand(17) + 0x5c) * 0.01 * v);
    if (v2 <= bestV) continue;
    // 0x840682/0x8407a2: viljen 0x844780(staff, klub, 1, job, NULL) ≥ 3,15 – ellers er han ikke mål
    const will = cmStaffWill(g, s, cid, job, staffJobInterest(g, env, p, cid, job));
    if (FNP.on) FNP.on(0x844780, { club: cid, staff: s.id, job, will });
    if (will < 3.15) continue;
    bestV = v2; best = s;                                                           // 0x84093f
  }
  return best;
}

const contOf = (g: GameState, n: number) => (n >= 0 ? g.cmNationCont?.[n] ?? -1 : -1);
const SEER = { club: 0, nation: 0 };
/** 0x5407e0(staff, seer, 1) ≥ rand(2000) + 3250 (stabens pladser, gruppe 5 = 0xa: + 2750) og landets/verdensdelens spærrer (0x83ff8x–0x840058) */
function passesScouting(g: GameState, env: BoardEnv, p: Person, c39: number, club: Club, mgr: Person | null, youth: boolean, rand: (n: number) => number): boolean {
  const cn = club.nation, crep = s16(clubRepMem(g, club.id));
  const sc = c39 ? g.clubs[c39] : undefined;                                        // personens +0x39
  if (p.nation === cn || (p.b22 & 0xff) > 0 || (sc && sc.nation === cn)) return true;          // 0x840060 → vurdering
  if (p.nation >= 0 && contOf(g, p.nation) !== contOf(g, cn)) {
    if (crep < 0xabe) return false;
    const same = !sc || contOf(g, sc.nation) === contOf(g, cn);
    if (!same && crep < 0x109a && ((env.nat85(cn) << 24) >> 24) < 12) return false;
  }
  // (hukommelse, 22/11) seeren i et genbrugt objekt (repFor læser kun felterne) – passesScouting kaldes ~30 mio. gange ved spilstarten
  SEER.club = club.id; SEER.nation = mgr ? mgr.nation : cn;
  const seen = s16(repFor(env, p, SEER));
  return seen >= rand(2000) + (youth ? 0xabe : 0xcb2);
}

/** 0x600e90(klub): assistenten +0xd3; uden ham den af trænerne +0x19f ×5 (pladsernes rækkefølge) med ikke-spillerpost +0x69, hvis omdømme
 *  np+0xa er størst (den første ved lighed – 0x600ed1 jle) */
function assistant_600e90(g: GameState, env: BoardEnv, cid: number, own: Staff[]): Person | null {
  const slots = g.cmCoachSlot ? coachSlots(g, cid, false, own) : null;
  const asst = slots ? slots[0] : own.find((s) => s.role === 'assistant') ?? null;
  if (asst) return env.person(asst.id);
  const coaches = slots ? slots.slice(1) : own.filter((s) => s.role === 'coach').slice(0, 5);
  let best: Person | null = null;
  for (const c of coaches) {
    if (!c || !c.cmNp || c.cmExtra) continue;
    const p = env.person(c.id);
    if (!p || !p.np) continue;
    if (!best || s16(p.rep[1]) > s16(best.rep[1])) best = p;
  }
  return best;
}

/** pladsens job → spillets rolle; 7 (reserveholdets manager) findes ikke i spillet */
const isStaffSlot = (r: number) => r === 6 || r === 8 || r === 9 || r === 10;

/** 0x8cb6d0's jobkort (tabellerne 0x8cb7f8/0x8cb7e8): 6/8/9/10 som de er, spillende assistent 0xd → 6, spillende træner 0xf → 8, andre intet */
const HIRE_JOB: Record<number, number> = { 6: 6, 8: 8, 9: 9, 10: 10, 13: 6, 15: 8 };
/** 0x53bd10's pladser pr. job: assistenten +0xd3 (1), trænerne +0x19f (5), spejderne +0x1b3 (7), fysioterapeuterne +0x1cf (3) */
const HIRE_CAP: Record<number, number> = { 6: 1, 8: 5, 9: 7, 10: 3 };

/** TRANSFER_MANAGER::move_player_to_club 0x8c9720 @0x8ca160–0x8ca1d8: når en person med jobkode +0x3d ≠ 0xb (stab) forlader sin kontraktklub
 *  ([esp+0x24] = 0x4cf5a0(person) → kontraktens klub; ingen kontrakt → intet), og klubben ikke er et menneskes (0x600a50(klub, 1, 1, 0, 0) = 0 –
 *  menneskets klub får 0x7f7270/0x8b2880 i stedet), kaldes 0x8cb6d0(klub, job): den FØRSTE person i staff-tabellen (hukommelsens orden) med
 *  +0x39 = 0 (klubløs), +0x3d = jobbet (efter HIRE_JOB), ikke-spillerpost +0x69 og nationalitet +0x1a = klubbens land +0x53 ansættes med
 *  0x53bd10(klub, person, job, i dag, 1, 0): første tomme plads i klubposten (ingen plads → intet, og der prøves ikke videre), +0x39 = klubben,
 *  +0x3d = jobbet, +0x3e = i dag. Ingen kontraktrække, ingen historikpost, intet bud og ingen nyhed – oraklet (frø 1, 23/7-01): Warwick Rimmer
 *  (træner) forlader Tranmere, og person 154 (første klubløse engelske træner) står ved Tranmere samme dag uden kontrakt. Uden kontrakt er
 *  hans løn 0 (ingen række i hukommelsesbillederne) og en senere afgang giver ingen ny ansættelse. */
export function hireClubless_8cb6d0(g: GameState, cid: number, job0: number): Staff | null {
  const job = HIRE_JOB[job0];
  const club = g.clubs[cid];
  if (job === undefined || !club) return null;
  let best: Staff | null = null, bestK = Infinity, npM: Map<number, Staff> | undefined;
  for (const s of Object.values(g.staff)) {
    if (s.club || !s.cmNp || s.nation !== club.nation) continue;                   // +0x39 = 0, +0x69 ≠ 0, +0x1a = klubbens +0x53
    if (s.cmExtra ? s.cmClub !== undefined || s.cmMem === false : g.cmStaffMem && !s.cmMem) continue;   // kun personerne i hukommelsen
    if ((job3d(s) & 0xff) !== job) continue;                                       // +0x3d
    // +0x39 er personens: med spillerpost er ikke-spillerposten og spillerposten ÉN person – har spilleren fået en klub (fx Peter Guthrie,
    // klubløs spiller + spejder, skrev under for Nuneaton 19/7), er personen ikke klubløs (oraklet 264-2001: én person 2362, ét job)
    if (s.cmId !== undefined) { const pl = g.players[s.cmId]; if (pl && pl.club && pl.last === s.last && (npM ??= npStaffMap(g)).get(pl.id) === s) continue; }
    const k = s.cmMemId ?? s.id;                                                  // staff-tabellens orden (staff +0)
    if (k < bestK) { best = s; bestK = k; }
  }
  if (!best) return null;
  // 0x53bd10: første tomme plads – ingen plads → 0 (personen forbliver klubløs)
  const used = (job === 6 || job === 8) && g.cmCoachSlot
    ? coachSlots(g, cid).slice(job === 6 ? 0 : 1, job === 6 ? 1 : 6).filter(Boolean).length
    : staffCount(g, cid, ROLE_OF[job]);
  if (used >= HIRE_CAP[job]) return null;
  const s = best;
  if (s.cmExtra) { s.cmExtra = undefined; s.cmClub = undefined; s.cmJob = undefined; }
  s.cmDbJob = job;
  bumpScan(); s.club = cid;
  s.role = ROLE_OF[job];
  s.assignment = null;
  s.coachAreas = undefined;
  s.cmJoined = g.date;                                                             // +0x3e (0x417c10 med i dag 0xae2c90)
  s.wage = 0; s.expires = '';                                                      // ingen kontraktrække (0x4cf5a0 = 0)
  (s.career ??= []).push({ club: cid, from: g.date });
  return s;
}
/** 0x8c9720's kald: personen forlader kontraktklubben `from` med jobkoden job (+0x3d før skiftet). Kun computerens klubber. */
export function staffLeftClub(g: GameState, from: number, job: number, hadContract: boolean): void {
  if (!from || !hadContract || job === 0xb || !g.clubs[from] || g.clubs[from].manager === -1) return;
  hireClubless_8cb6d0(g, from, job);
}

/** Halen 0x83ebfb–0x83f32b (efter trupplanens kørsel for alle klubber – også menneskets): listen over klubbens stab
 *  (assistenten +0xd3, trænerne +0x19f ×5, fysioterapeuterne +0x1cf ×3, spejderne +0x1b3 ×7), der ikke er mål for en af klubbens stabspladser
 *  (0x849ce0(klub, staff, 1, 0)); T = min(0x7bca90/5, 5000). For hver stabsplads i planens rækkefølge: +0x24 &= ~1, +7 = 0, +0xb = ftol(T·2,5);
 *  med budmærke (+0x17 ≠ −1) intet mere; ellers +3 = T og den første på listen med pladsens job (6/0xd, 7/0xe, 8/0xf, 9, 0xa) bliver
 *  indehaver (+0x13): v = 0x69d1b0(staff, klub, manager, rolle) ≥ T → mål (+0xf = ham) og +0xb = 0; ellers første kørsel efter et managerskifte
 *  ([esp+0x60]) → 0x690890 fyrer ham (+0xf = +0x13 = −1); ellers +0xf = −1 og +0xb = ftol((T − v)·2,5). Han tages af listen (den sidste flyttes
 *  ind på hans plads). *Estimeret*: spillets genererede stab (uden ikke-spillerpost) vurderes ikke (som v ≥ T); 0x4cc9e0 (et kontrakttilbud fra
 *  klubben) før fyringen: offerFrom_4cc9e0. Menneskets klub (kørslens 0x600a50(klub, 1, 1, 0, 0) ≠ 0 – grenene 0x83ede7/0x83eef7/0x83f22a):
 *  vurderingen 0x69d1b0 ser med [esp+0x2c] = 0x600e90(klub) (assistenten) i stedet for klubbens manager +0xcf; fyringen kræver [esp+0x60] =
 *  0x600a50(klub, 1, 1, 0, 0) = 0 (0x83cc4b), så menneskets klub fyrer aldrig her (cmSquadPlanGame.ts: fire = tilstand 2 og ikke menneske). */
function staffTail(g: GameState, cid: number, clubT: number, fire: boolean, hum = false): void {
  const e = entryOf(g, cid);
  const T = Math.min(Math.trunc(clubT / 5), 5000);
  const list: Staff[] = [];
  /** listens job (0x3d): pladsens job for assistent-/trænerpladserne (spillende 0xd/0xf tæller som 6/8), ellers rollens */
  const jobOf = new Map<number, number>();
  // (hukommelse, 22/11) klubbens stab i stabens rækkefølge én gang – før en kopi af hele staben (Object.values) pr. rolle pr. klub (~7 GB affald ved spilstarten)
  const own: Staff[] = [];
  for (const s of Object.values(g.staff)) if (s.club === cid) own.push(s);
  const notTarget = (s: Staff) => !e.slots.some((sl) => sl.role !== 0xb && sl.f === s.id);
  // (30/11) nye spil: assistenten +0xd3 og trænerne +0x19f ×5 i pladsernes rækkefølge, tomme pladser springes over (0x83ebfb–0x83ec73;
  // cmCoachSlots.ts – også de spillende trænere/assistenter)
  const slots = g.cmCoachSlot ? coachSlots(g, cid, false, own) : null;
  if (slots) slots.forEach((s, i) => { if (s && notTarget(s)) { list.push(s); jobOf.set(s.id, i === 0 ? 6 : 8); } });
  for (const [role, n] of [['assistant', 1], ['coach', 5], ['physio', 3], ['scout', 7]] as [StaffRole, number][]) {
    if (slots && (role === 'assistant' || role === 'coach')) continue;
    let k = 0;
    for (const s of own) {
      if (s.role !== role || k >= n) continue;
      k++;
      if (notTarget(s)) list.push(s);
    }
  }
  let env: BoardEnv | null = null;
  for (const sl of e.slots) {
    if (sl.role === 0xb) continue;
    sl.b24 &= 0xfe; sl.b7 = 0; sl.bb = ftol(T * 2.5);
    if (sl.s17 !== -1) continue;
    sl.b3 = T;
    const k = list.findIndex((s) => (jobOf.get(s.id) ?? JOB_OF[s.role]) === sl.role);
    if (k < 0) continue;
    const s = list[k];
    sl.s13 = s.id;
    let v = T;
    // (dq-04 art 5, 9/12) også den spillende stab (cmExtra – spillerposten med ikke-spillerpost, fx Brian Tinnion/Bristol City, +0x3d 15): han er i
    // originalens hukommelse og vurderes af 0x69d1b0 som alle andre. Før blev han sprunget over (v = T → indehaveren er mål): oraklet 14/7 frø 1 har
    // 6 af 24 spillende indehavere som mål, vi 24 – de 18 tog ikke de første pladser i 0x83b6e0, så ~20 flere tomme stabspladser fik budget
    if (s.cmNp && (!s.cmExtra || s.cmMem !== false)) {
      env ??= boardEnv(g, g.date, undefined, true);
      const pl = s.cmExtra ? playingStaffPlayer(g, s) : undefined;
      const p0 = s.cmExtra ? memStaffPerson(g, s) : env.person(s.id);
      const p = p0 && pl ? playingPerson(g, p0, pl, s) : p0;
      if (p && p.np) v = scoreStaffForJob(env, p, cid, sl.role, hum ? assistant_600e90(g, env, cid, own) : env.manager(cid));
      if (FNP.on) FNP.on(0x69d1b0, { club: cid, staff: s.id, job: sl.role, v, tail: 1 });
    }
    if (v >= T) { sl.f = s.id; sl.bb = 0; }
    else if (fire && !offerFrom_4cc9e0(g, s.id, cid)) { sl.f = sl.s13 = -1; fireStaff(g, s, cid, sl.role); }   // @0x83ee4b/@0x83f28a
    else { sl.f = -1; sl.bb = ftol((T - v) * 2.5); }
    list[k] = list[list.length - 1]; list.pop();
  }
  storeEntry(g, cid, e);
}

/** 0x4cc9e0(staff, klub): et kontrakttilbud fra klubben i CONTRACT_MANAGER's liste +0x34 – stabsbuddenes tilbud (0x4cd230, g.cmStaffMoves) og
 *  menneskets tilbud (type 5, g.cmStaffOffers). Halen fyrer ikke en indehaver, klubben har et tilbud til (0x83ee52/0x83f291 → else-grenen). */
const offerFrom_4cc9e0 = (g: GameState, sid: number, cid: number) =>
  (g.cmStaffMoves ?? []).some((m) => m.s === sid && m.c === cid) || (g.cmStaffOffers ?? []).some((o) => o.staff === sid && o.club === cid);

/** 0x690890 remove_staff_from_club (fyringen i halen): kontrakten fjernes, personen er klubløs og beholder jobkoden +0x3d */
function fireStaff(g: GameState, s: Staff, cid: number, job: number): void {
  const cur = s.career?.[s.career.length - 1];
  if (cur && !cur.to && cur.club === cid) careerEnd(s, 'sacked');
  else (s.career ??= []).push({ club: cid, from: s.cmJoined || g.date, to: g.date, why: 'sacked' });
  if (s.cmNp && !s.cmExtra) s.cmDbJob = job;
  // ingen historikpost: 0x690890 kalder ikke add_past_transfer 0x8cb810 (dens eneste kaldere er 0x68f9c0, 0x8c2180 og 0x8c9720)
  bumpScan(); s.club = 0;
  s.assignment = null;
  s.coachAreas = undefined;
  // (fælles løkke) restkontrakten og klubbens spejdere er ændret – kandidaterne og spejderne regnes forfra (personerne er levende)
  const sc = sharedScope(g);
  if (sc) { delete sc.memo.staffCands; delete sc.memo.scouts; }
  g.cmStaffMoves = (g.cmStaffMoves ?? []).filter((m) => m.c !== cid || m.s !== s.id);
}

/** 0x83f3a0 for klubbens åbne stabspladser (+0xf = +0x13 = +0x17 = −1) med pladsens budget +7 – med ønskelisterne (SL) det, 0x83b6e0 har givet
 *  pladsen (cmShortlistGame.ts afterPlan → afterBudgetHooks); uden dem (se filhovedet) 0x83b6e0's første andel B/(k·n) (tabellen 0x83bce0: assistent
 *  og træner 10, spejder og fysioterapeut 20; n = åbne pladser + højst 4 åbne spillerpladser). `only`: kun den ene plads (0x843e10's genudfyldning). */
function staffSearch(g: GameState, cid: number, opts: { share?: { budget: number; n: number }; only?: number; excl?: number; at?: Set<number> }): void {
  const club = g.clubs[cid];
  // 0x83f5e9: 0x600a50(klub, 0, 1, 0, 0) – kun et menneske, der ikke er på ferie, springes over
  if (!club || humanClub0(g, cid)) return;
  const e = entryOf(g, cid);
  const env = boardEnv(g, g.date, undefined, true);
  const rand = cmRand(g.seed ?? 0, cid, dayNum(g.date), 0x83fa7c);
  let changed = false;
  const pairs = staffPairs(g, cid);
  const vMemo = new Map<number, number>();
  e.slots.forEach((sl, i) => {
    if (!isStaffSlot(sl.role) || sl.f !== -1 || sl.s13 !== -1 || sl.s17 !== -1) return;
    if (opts.only !== undefined && opts.only !== i) return;
    if (opts.at && !opts.at.has(i)) return;
    const budget = opts.share ? Math.trunc(opts.share.budget / (SHARE[sl.role] * opts.share.n)) : sl.b7 ?? 0;
    const g2 = sl.b24 & 0x1e;
    const best = findStaffTarget(g, env, club, sl.role, budget, sl.b3 ?? 0, g2 === 0xa || g2 === 0xc, rand, pairs, opts.excl, vMemo);
    if (FNP.on) FNP.on(0x83f3a0, { club: cid, job: sl.role, slot: i, budget, T: sl.b3 ?? 0, target: best ? best.id : -1 });
    if (!best) return;
    sl.f = best.id; changed = true;                                                 // målet (+0xf)
    // 0x840ad3: 0x8423f0(målet, klub) – parret på listen, så klubbens næste plads ikke vælger ham (0x83fd67)
    if (!pairs.mine.has(best.id)) { pairs.mine.add(best.id); pairs.lists.set(best.id, (pairs.lists.get(best.id) ?? 0) + 1); }
    // med ønskelisterne afgives buddet på klubbens budtidspunkt (0x84a020 – staffBids); uden dem straks (se filhovedet)
    if (!cmShortlistOn(g)) placeStaffBid(g, cid, club, sl, best);
  });
  if (changed) storeEntry(g, cid, e);
}

/** buddet 0x8e5d60 → kontrakttilbuddet 0x4cda70 (+0x2f = 1) og pladsens budmærke +0x17; nyheden til en menneskelig sælger; personens beslutningspost */
function placeStaffBid(g: GameState, cid: number, club: Club, sl: { role: number; s17: number }, best: Staff, k?: CmStaffMove['k']): void {
  sl.s17 = 0;                                                                      // (spillets) budmærke: buddet venter på svaret
  const fee = best.club ? cmStaffCompensation(g, best) : 0;
  // 0x8d3090: nyheden "{klub} transfer bid for {navn}" til den menneskelige sælger (flag 2) – kun en besked; personen svarer selv (punkt 5)
  if (best.club && isHumanClub(best.club)) {
    const seller = g.clubs[best.club], who = best, job = sl.role;
    asOwner(best.club, () => addNews({ cat: 'transfer', key: 'cm.stBid', params: { club: club.name, name: `${who.first} ${who.last}`.trim(), last: who.last, from: seller?.name ?? '', fee, job },
      link: { kind: 'club', id: cid } }));
  }
  // 0x4cd230: én beslutningspost pr. person (art 3). En post fra i dag (listens usorterede hale) genbruges – dens dag er 4–5 dage frem, så
  // +0x2f-reglen ændrer den ikke; en ældre (sorteret) post ugyldiggøres og en ny lægges (rand(5) + 1, +0x2f-reglen) – alle hans tilbud afgøres
  // samme dag (0x4ce4e0 gennemgår hele tilbudslisten +0x34)
  const mine = (g.cmStaffMoves ??= []).filter((m) => m.s === best.id);
  const today = mine.find((m) => m.at === g.date);
  const due = today ? today.due : decisionDay(g, best.id, cid);
  for (const m of mine) m.due = due;
  g.cmStaffMoves.push({ s: best.id, c: cid, job: sl.role, from: best.club, fee, due, at: g.date, ...(k ? { k } : {}) });
}

/** 0x84a020 make_club_bids' gren for stabspladserne (0x84a155–0x84a2e8), på klubbens budtidspunkt (cmShortlistGame.ts makeBids: omdømme > 6250
 *  eller (dag + klub) % 7 = 0): kun med planens tilstand +4 = 1 og tælleren +8 < 100 (0x84a100/0x84a10a); pr. plads et mål (+0xf > −1) uden
 *  budmærke (+0x17 = −1), som ikke er klubbens egen (0x84a1df), og en ledig post af jobbets slags i klubben (0x84a1fc–0x84a288: trænerne
 *  +0x19f ×5, spejderne +0x1b3 ×7, fysioterapeuterne +0x1cf ×3, assistenten +0xd3 – kun personer i originalens hukommelse). Derefter
 *  (0x84a2ac–0x84a6bc): 0x8cca10/0x8c5450/0x8c5e40 kræver spillerdata eller et accepteret tilbud (flag 0x40) og er 0 for stab her, 0x8cdc90
 *  (klubbens eget bud på ham) er budmærket; uden spillerdata springer 0x84a559 til buddets LODTRÆKNING 0x84a697: X = pladsens +0xb
 *  (+0x24 & 0x20 → max(2X, 20.000)), med gyldig division ×3 (omdømme > 4750 og [esp+0xf] < 25) / ×2 (> 4750 og < 35, eller ≤ 4750 og < 25);
 *  rand(2·omdømme + 1000) først, så rand(X) – buddet kun når det andet er størst; derefter +0x24 &= ~0x20 (0x84a6d8). Ikke fulgt (ikke porteret
 *  hele vejen): 0x8ce990 (grundene 0xa–0xe/0x13 – stabens tilbud har tilstand 7) antages at sige ja. */
function staffBids(g: GameState, cid: number, at: StaffBidCtx): void {
  // 0x84a094: 0x600a50(klub, 0, 1, 0, 0) springer kun et menneske uden ferie over; på ferie 0x84a0ab–0x84a0e9: ferievalg 4 = 1 ("Do not buy any
  // players") → ud
  if (!cmStaffOn(g) || humanClub0(g, cid) || !g.cmPlan?.[cid]) return;
  if (holidayClub(g, cid) && holidayOpt(g.manager?.holiday, 4) === 1) return;
  const club = g.clubs[cid];
  const e = entryOf(g, cid);
  if (!club || e.state !== 1 || e.counter >= 100) return;
  let changed = false;
  const refill: [number, number][] = [];
  for (const [i, sl] of e.slots.entries()) {
    if (!isStaffSlot(sl.role) || sl.f < 0 || sl.f === sl.s13 || sl.s17 !== -1) continue;
    const s = g.staff[sl.f];
    if (!s || s.club === cid) continue;
    if (staffCount(g, cid, ROLE_OF[sl.role]) >= SLOTS[sl.role]) continue;
    // 0x84a35e–0x84a3dd: lodtrækningens grænse X
    let x = sl.bb ?? 0;
    if (sl.b24 & 0x20) { x = (x * 2) | 0; if (x <= 20000) x = 20000; }
    if (at.div) {
      if (at.rep > 0x128e) { if (at.cnt < 0x19) x = (x * 3) | 0; else if (at.cnt < 0x23) x = (x * 2) | 0; }
      else if (at.cnt < 0x19) x = (x * 2) | 0;
    }
    // 0x84a697–0x84a6bc: rand(2·omdømme + 1000) mod rand(X)
    const rand = cmRand(g.seed ?? 0, cid, sl.f, dayNum(g.date), 0x84a697);
    const a = rand(2 * at.rep + 1000);
    if (rand(x) <= a) continue;
    sl.b24 &= ~0x20;                                                                // 0x84a6d8
    changed = true;
    // build_bid 0x8e5d60 for en ikke-spillerplads (0x8e63c4–0x8e6444): kontrakttilbuddet 0x4cda70(staff, køber, kontrakt, −1, 1,0, 2) laves NU;
    // fejler det, frigives kontrakten og build_bid giver 0 (0x8e77bd) → intet bud, og 0x84a9d4 kalder 0x843e10(staff, klub, 1, 1) – pladsen
    // genudfyldes (som ved et afslag, staffBidDone)
    const terms = cmStaffTerms(g, s, cid, sl.role);
    if (terms && !terms.offered) { sl.f = -1; refill.push([i, s.id]); continue; }
    placeStaffBid(g, cid, club, sl, s, terms ? { wage: terms.wage, signOn: terms.signOn, expires: terms.expires, ...(terms.b ? { b: terms.b } : {}) } : undefined);
  }
  if (changed) storeEntry(g, cid, e);
  // 0x843e10 → 0x83f3a0(plads, klub, staff): personen selv springes over i genudfyldningen (0x83fa4a)
  for (const [i, sid] of refill) staffSearch(g, cid, { only: i, excl: sid });
}
/** klubbens stab med jobbet – kun personer i originalens hukommelse (g.cmStaffMem: de andre findes ikke i originalen, så pladsen var åben dér) */
const staffCount = (g: GameState, cid: number, role: StaffRole) =>
  Object.values(g.staff).filter((x) => x.club === cid && x.role === role && (!g.cmStaffMem || x.cmMem)).length;

/** 0x4cd230 schedule_offer_decision for buddets kontrakttilbud (+0x2f = 1): personens beslutningspost i dag + rand(5) + 1 (tidspunkt 2), trukket
 *  frem til sælgerens svartid 0x8cc5b0 og mindst 1; med +0x2f under 4 dage frem → i dag + rand(2) + 4. Han har ingen tidligere post her (stabens
 *  tilbud går kun gennem denne vej), så dagen er 4–5 dage frem (rand(5) + 1 = 4/5 står, ellers rand(2) + 4) – svartiden 0x8cc5b0 for et
 *  stabsbud er ikke regnet (den kan kun trække en 5'er ned til 4). */
function decisionDay(g: GameState, sid: number, cid: number): string {
  const r = cmRand(g.seed ?? 0, sid, cid, dayNum(g.date), 0x4cd230);
  const d = r(5) + 1;
  return addDays(g.date, d < 4 ? r(2) + 4 : d);
}

/** trupplanens hale (efter hver kørsel) og – uden ønskelisterne – målene med det anslåede budget; med ønskelisterne søges efter 0x83b6e0 */
export function cmStaffPlan(g: GameState, cid: number, clubT: number, openPlayerSlots: number, fire = false, hum = false): void {
  if (!cmStaffOn(g)) return;
  const club = g.clubs[cid];
  if (!club || !g.cmPlan?.[cid]) return;
  staffTail(g, cid, clubT, fire, hum);
  if (cmShortlistOn(g) || humanClub0(g, cid)) return;                              // 0x83b70c: kun et menneske uden ferie springes over
  // 0x83b86d: kun professionelle klubber (+0x64 = 1) får den første andel; kun de valgte lande (som ovenfor)
  if ((g.cmClubStat?.[cid]?.[0] ?? 1) !== 1 || !g.activeNations.includes(club.nation)) return;
  const e = entryOf(g, cid);
  const open = e.slots.filter((s) => isStaffSlot(s.role) && s.f === -1 && s.s13 === -1 && s.s17 === -1).length;
  if (!open) return;
  const env = boardEnv(g, g.date, undefined, true);
  staffSearch(g, cid, { share: { budget: Math.max(0, env.transferBudget(cid)), n: Math.max(1, open + Math.min(openPlayerSlots, 4)) } });
}

/** (ønskelisterne) 0x83b6e0 har kørt for klubben: dens 0x83f3a0-kald for stabspladserne – kun når 0x83b6e0 kom forbi sine porte (tilstand +4 = 1) */
function afterBudget(g: GameState, cid: number): void {
  if (!cmStaffOn(g) || humanClub0(g, cid) || g.cmPlan?.[cid]?.st !== 1) return;   // 0x83b70c: 0x600a50(klub, 0, 1, 0, 0)
  if (!staffTailed(entryOf(g, cid).slots)) return;
  // kun de pladser, 0x83b6e0 selv kaldte 0x83f3a0 for (0x83babc) – i dens rækkefølge efter sorteringen
  const at = b6StaffSlots();
  if (at && !at.size) return;
  staffSearch(g, cid, at ? { at } : {});
}

/** buddet er afgjort: pladsens mål og budmærke væk; et afslag genudfylder pladsen (0x8bf680 → 0x843e10(staff, køber, 1, 1) → 0x83f3a0) */
function staffBidDone(g: GameState, m: CmStaffMove, refill: boolean): void {
  const e = g.cmPlan?.[m.c] ? entryOf(g, m.c) : null;
  if (!e) return;
  const i = e.slots.findIndex((sl) => sl.role === m.job && sl.f === m.s && sl.s17 !== -1);
  if (i < 0) return;
  e.slots[i].f = -1; e.slots[i].s17 = -1;
  storeEntry(g, m.c, e);
  if (refill && !humanClub0(g, m.c)) {                                             // 0x83f3a0 springer kun et menneske uden ferie over
    const open = e.slots.filter((s) => isStaffSlot(s.role) && s.f === -1 && s.s13 === -1 && s.s17 === -1).length;
    const share = cmShortlistOn(g) ? undefined : { budget: Math.max(0, boardEnv(g, g.date, undefined, true).transferBudget(m.c)), n: Math.max(1, open) };
    staffSearch(g, m.c, { only: i, share, excl: m.s });                            // 0x843e10 → 0x83f3a0(plads, klub, staff): ikke ham igen (0x83fa4a)
  }
}

/** 0x5ce2d0's gren for ikke-spillerne (0x5d3367–0x5d352d, dagligt for alle personer med ikke-spillerpost): for stab med klub (kontraktens klub) og
 *  job ≠ 5 (managerne har deres egen – 0x6a3770): omdømmet np+0xa = ftol(s16((klubbens +0x80 + 50·CA)/2)·0,05 + np+0xa·0,95) (0x5d341b–0x5d346f),
 *  CA'ens gang (0x5d3473–0x5d3520: under 40 år rand(4) ≠ 0 → CA += rand(6) − rand(3), ellers CA += rand(6) − rand(6); fra 40 år kun når rand(20) = 0:
 *  CA += rand(6) − rand(6); højst PA) og afbalanceringen 0x539490. Oraklet: Keith Creamer/Norwich omdømme 1 → 225 → 438 … → 4.440 (21/11-01) – uden
 *  den stod stabens omdømme stille (mange på 1), så den nye managers vurdering 0x69d1b0 fyrede for mange (punkt 14b). Kontraktdelen (+0x4f/sproget
 *  0x5d3378) springes over i originalen (kontrakten er nulstillet før grenen). */
export function cmStaffNpDaily(g: GameState): void { drain(cmStaffNpDailyGen(g)); }
/** cmStaffNpDaily som generator (telefonernes hovedtråd, dayProgress.ts): yield pr. 64 personer – samme rækkefølge og tal */
export function* cmStaffNpDailyGen(g: GameState): DayGen {
  if (!cmStaffOn(g)) return;
  const day = dayNum(g.date);
  let k = 0;
  for (const s of Object.values(g.staff)) {
    if ((++k & 63) === 0) yield;
    if (!s.club || s.cmExtra || !s.cmNp || s.role === 'manager') continue;
    const club = g.clubs[s.club];
    if (!club || club.nation === undefined || club.nation < 0) continue;
    const ca = s16(s.ca ?? 0);
    const r = (s.cmRep ??= [1, 1, 1]);
    const tgt = s16(Math.trunc((s16(clubRepMem(g, s.club)) + 50 * ca) / 2));
    r[1] = s16(ftol(tgt * 0.05 + s16(r[1]) * 0.95));
    const rand = cmRand(g.seed ?? 0, s.id, day, 0x5d3473);
    const age = s.dob ? ageOn(s.dob, g.date) : 40;
    let c = ca;
    if (age < 40) {
      if (rand(4) !== 0) { const a = rand(3); c = s16(c - a + rand(6)); }
      else { const a = rand(6); c = s16(c - a + rand(6)); }
    } else {
      if (rand(20) !== 0) continue;
      const a = rand(6); c = s16(c - a + rand(6));
    }
    const pa = s16(s.cmPa ?? ca);
    if (c > pa) c = pa;
    s.ca = c;
    s.cmNp = rebalanceStaffNp(c, pa, s.cmNp, JOB_OF[s.role] ?? 0);
  }
}

/** 0x4ce4e0's point for et af computerens tilbud: t = f · point (cmStaffContractAnswer på 0x4cda70's tilbud; et nej – også kandidaten til et
 *  managerjob – giver 0); null, når buddet ikke kan gennemføres (personen er skiftet, eller der er ikke plads). Køberen kan være menneskets klub:
 *  buddet er da lagt af stabens AI, mens manageren var på ferie (0x84a094) – personen afgør det som alle andre. */
/** (måling, scripts/k7-staffunnel.ts) hver vurdering af et computerbud: ja/nej */
let ansHook: ((m: CmStaffMove, yes: boolean, ans?: ReturnType<typeof cmStaffContractAnswer>) => void) | undefined;
export function setStaffAnswerHook(f: typeof ansHook): void { ansHook = f; }
function staffOfferScore(g: GameState, m: CmStaffMove): { t: number; terms: ReturnType<typeof cmStaffTerms> } | null {
  const s = g.staff[m.s], buyer = g.clubs[m.c];
  if (!s || !buyer || s.club !== m.from || s.club === m.c) return null;
  // (spillets model) pladsen: før talte personer uden for hukommelsen med, og en klub med en assistent uden for hukommelsen bød på den samme igen og igen
  if (staffCount(g, m.c, ROLE_OF[m.job]) >= SLOTS[m.job]) return null;
  // kontrakten: originalens tilbud 0x4cda70 → 0x85fc50 (løn, signing-on og udløb) – før handlen (personens nuværende kontrakt indgår)
  // buddets gemte tilbud (0x4cda70 ved buddet) – 0x4ce4e0 vurderer det; ældre bud uden tilbud: regnet nu
  if (m.k) {
    const ans = cmStaffContractAnswer(g, s, m.c, m.job, m.k);
    ansHook?.(m, !!ans?.accept, ans);
    return { t: ans?.accept ? ans.t : 0, terms: { wage: m.k.wage, signOn: m.k.signOn, expires: m.k.expires, offered: true } };
  }
  const terms = cmStaffTerms(g, s, m.c, m.job);
  if (terms) {
    // intet tilbud (0x4cda70 = 0) → intet at sige ja til
    const ans = terms.offered ? cmStaffContractAnswer(g, s, m.c, m.job, terms) : null;
    if (terms.offered) ansHook?.(m, !!ans?.accept, ans);
    return { t: ans?.accept ? ans.t : 0, terms };
  }
  const env = boardEnv(g, g.date, undefined, true);
  const p = env.person(s.id);
  // (uden originalens kontrakt: spillets vilje – en ja tæller lige over grænsen)
  return { t: p && staffJobInterest(g, env, p, m.c, m.job) >= 0.75 ? 2.75 + 1e-9 : 0, terms: null };
}

/** menneskets kontrakttilbud til en person, som computerklubber også har budt på (cmStaff.ts cmStaffOffersDaily, 0x4ce4e0 afgør dem samlet):
 *  det bedste af computerens point, og deres beslutningsdag flyttes til i dag (de afgøres efter menneskets, samme dag) */
function staffRivals(g: GameState, sid: number): number {
  let best = 0;
  for (const m of g.cmStaffMoves ?? []) {
    if (m.s !== sid) continue;
    if (m.due > g.date) m.due = g.date;
    const r = staffOfferScore(g, m);
    if (r && r.t > best) best = r.t;
  }
  return best;
}

/** dagligt: buddene, hvis tid er kommet – sælgeren har sagt ja (0x8c8160), personen svarer (se filhovedet), handlen og nyheden (0x8c34e0/0x8dbef0) */
export function cmStaffMovesDaily(g: GameState): void { drain(cmStaffMovesDailyGen(g)); }
/** cmStaffMovesDaily som generator (telefonernes hovedtråd, dayProgress.ts): yield før hver person og mellem hans bud – samme rækkefølge og tal */
export function* cmStaffMovesDailyGen(g: GameState): DayGen {
  if (!cmStaffOn(g) || !g.cmStaffMoves?.length) return;
  // ældre gemte spil: bud, der ventede på menneskets Respond, får personens svar som alle andre (1–5 dage)
  for (const m of g.cmStaffMoves) if (m.h) {
    delete m.h; delete m.id;
    m.due = decisionDay(g, m.s, m.c);
  }
  const due = g.cmStaffMoves.filter((m) => m.due <= g.date);
  if (!due.length) return;
  g.cmStaffMoves = g.cmStaffMoves.filter((m) => m.due > g.date);
  // 0x4ce4e0 pr. person: alle hans tilbud på beslutningsdagen (listen +0x34, i budrækkefølgen) – det bedste over 2,75 vinder (t > bedste, det
  // første ved lighed), de andre afvises (+0x50 = 1 → 0x8c28c0 → 0x8bf680 → genudfyldningen 0x843e10)
  const bySid = new Map<number, CmStaffMove[]>();
  for (const m of due) { const l = bySid.get(m.s); if (l) l.push(m); else bySid.set(m.s, [m]); }
  for (const [, ms] of bySid) {
    yield;
    let best = 2.75, win: { m: CmStaffMove; terms: ReturnType<typeof cmStaffTerms> } | null = null;
    // (13/12) yield også mellem buddene: en person med 10 bud tog 150–225 ms i ét stræk (pointene og genudfyldningen 0x843e10 pr. afvist bud)
    for (const m of ms) {
      const r = staffOfferScore(g, m);
      if (r && r.t > best) { best = r.t; win = { m, terms: r.terms }; }
      if (ms.length > 1) yield;
    }
    for (const m of ms) if (m !== win?.m) { staffBidDone(g, m, true); yield; }
    if (!win) continue;
    const { m, terms } = win;
    const s = g.staff[m.s], buyer = g.clubs[m.c], role = ROLE_OF[m.job];
    staffBidDone(g, m, false);
    // menneskets klub som køber (buddet fra ferien): 0x4ce4e0's ja → 0x8c2180 (0x8d8e90: 0xfa4 type 1 "<X> accepts {Club} offer" til køberen) →
    // 0x8c2f50: tilstand 0xb, køberen er et menneske (0x7875e0) → 0x8da5e0 (0xfa5, Confirm Transfer Offer); er han ikke "et menneske uden ferie"
    // (0x8c3224: 0x600a50(køber, 0, 1, 0, 0) = 0), bekræfter assistenten straks (0x8c327f: 0x8c3310) og handlen gennemføres som computerens
    // (0xfa8 til alle, 0x8dbef0). Hjemme igen: bekræftelsen venter på menneskets Respond (cmStaff.ts, som hans eget tilbud). 0x8cfc90's kontrol
    // (Delay/Cancel ved for lidt plads/penge) er ikke fulgt her – pladsen er prøvet i staffOfferScore.
    if (isHumanClub(m.c)) {
      const name = `${s.first} ${s.last}`.trim();
      const params = { last: s.last, name, club: buyer.short || buyer.name, sid: s.id };
      let hold = 0;
      asOwner(m.c, () => {
        addNews({ cat: 'contract', key: 'cm.staffAgrees', params });                // 0xfa4/1
        addNews({ cat: 'contract', key: 'cm.staffAgrees', params });                // 0xfa5
        hold = gsNews(g);
      });
      if (humanClub0(g, m.c)) {
        const expires = terms?.expires ?? `${Number(g.date.slice(0, 4)) + 2}-06-30`;
        (g.cmStaffOffers ??= []).push({ staff: s.id, club: m.c, role, wage: terms?.wage ?? cmStaffDemand(s, role), signOn: terms?.signOn ?? 0, expires,
          years: Math.max(1, Number(expires.slice(0, 4)) - Number(g.date.slice(0, 4))), date: g.date, agreed: true, confirm: true, hold, from: s.club });
        continue;
      }
    }
    const seller = m.from ? g.clubs[m.from] : undefined;
    // nyheden FØR kontrakten flyttes (0x8dbef0 kaldes fra try_complete_offer før skiftet)
    forEachHuman(() => staffMoveNews(g, s, buyer, seller, m.job));
    if (seller && m.fee > 0) {
      buyer.balance -= m.fee; buyer.finance.transfersOut += m.fee; bookBlockEur(g, buyer, CMK.bought, m.fee);
      seller.balance += m.fee; seller.finance.transfersIn += m.fee; bookBlockEur(g, seller, CMK.sold, m.fee);
      // Funds = 0x598800 på den nye saldo (originalen gemmer intet budget); uden originalens økonomi trækkes summen
      if (!cmFundsAfterDeal(g, [buyer.id, seller.id])) buyer.transferBudget = Math.max(0, buyer.transferBudget - m.fee);
    }
    // 0x8c9720's start: jobkoden +0x3d ([esp+0x34] @0x8c97b3) og kontraktens klub 0x4cf5a0 ([esp+0x24]) før skiftet
    const left = s.club, leftJob = job3d(s) & 0xff, leftK = !!s.club && s.wage !== 0;
    cmStaffClubHistPush(g, s, left, leftK);                                     // 0x8c9720 @0x8ca00d: klubhistorikken (rækken +0xe..+0x26)
    const last = s.career?.[s.career.length - 1];
    if (last && !last.to && s.club) { last.to = g.date; last.why = 'poached'; }
    (s.career ??= []).push({ club: m.c, from: g.date });
    s.wage = terms?.wage ?? cmStaffDemand(s, role);
    recordStaffMove(s, m.c, m.fee);
    if (s.club) cmPlanKick(g, s.club);                                           // 0x8c9720 @0x8ca0ce: den gamle klubs (+0x39) tæller +8 = 100
    cmPlanKick(g, m.c);                                                          // køberens: 0x843e10 mode 2 @0x84418d (pladsens mål bliver indehaver)
    // en ledig fra hukommelsen (cmExtra) bliver en del af klubbens stab (samme person-id; jobbet følger pladsen)
    if (s.cmExtra) { s.cmExtra = undefined; s.cmClub = undefined; s.cmJob = undefined; s.cmDbJob = m.job; }
    bumpScan(); s.club = m.c;
    s.role = role;
    s.assignment = null;
    s.coachAreas = undefined;
    s.cmJoined = g.date;
    s.expires = terms?.expires ?? `${Number(g.date.slice(0, 4)) + 2}-06-30`;
    staffLeftClub(g, left, leftJob, leftK);                                      // @0x8ca1d8: den gamle klub ansætter en klubløs (0x8cb6d0)
  }
}

/** id'et på den nyeste nyhed (asOwner skriver i den aktive managers liste) */
const gsNews = (g: GameState) => g.news[0]?.id ?? 0;

function staffMoveNews(g: GameState, s: Staff, buyer: Club, seller: Club | undefined, job: number): void {
  const r = s.cmRep ?? [1, 1, 1];
  const q = job === 8 || job === 9 || job === 10 ? (v: number) => ftol(v * 0.25) : (v: number) => v;   // 0x8d169e
  const fake = { id: s.id, nation: s.nation, cmRepMem: [q(r[0]) / 50, q(r[1]) / 50, q(r[2]) / 50] } as unknown as Parameters<typeof transferNewsToMe>[1];
  if (!transferNewsToMe(g, fake, buyer, { seller, fee: seller ? cmStaffCompensation(g, s) : 0, staff: true, seen: [r[0], r[1], r[2]] })) return;
  const fn = seller?.short || seller?.name || '';
  addNews({ cat: 'transfer', key: `cm.stm.${s.id % 4}`, params: { to: buyer.short || buyer.name, last: s.last, name: `${s.first} ${s.last}`.trim(), from: fn, job },
  link: { kind: 'club', id: buyer.id } });
}

// trupplanen kalder halen efter hver kørsel (cmSquadPlanGame.ts – ingen cirkulær import)
afterPlanHooks.push(cmStaffPlan);
afterBudgetHooks.push(afterBudget);
staffBidHooks.push(staffBids);
registerStaffRivals(staffRivals);
// menneskets bekræftede køb (cmStaff.ts completeStaffOffer): samme transfernyhed 0x8dbef0
registerStaffMoveNews((g, s, buyer, seller, job) => forEachHuman(() => staffMoveNews(g, s, buyer, seller, job)));
// menneskets køb fra en computerklub (cmStaff.ts completeStaffOffer): samme 0x8c9720 → 0x8cb6d0 i den gamle klub
registerStaffLeft(staffLeftClub);
