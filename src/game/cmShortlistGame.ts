// Computerklubbernes ønskelister (Shortlist_Manager, [[0xde1f54] + 0x856]) på spillets data – kun den originale database i ægte tilstand
// (cmActive). 14/11-2026. De mekanisk oversatte funktioner (cmGen/, ~/cm0102-engine/tools/x86ts.py) kører uændret på originalens hukommelse,
// bygget af spiltilstanden (cmContractGame.ts buildWantMem med `full`: alle klubber, de klubløse, værdien +0x52, staben på deres pladser):
//
//   0x83b6e0 allocate_transfer_budget   transferbudgettet 0x598800 fordelt på klubbens åbne pladser (+7), og 0x83f3a0 fill_shortlist_slot finder
//                                       pladsens mål (+0xf) i positionslisterne – 0x840d80 value_player_for_club, asking price 0x4d1600,
//                                       viljen 0x846920, arbejdstilladelsen 0x84b180 …
//   0x84a020 make_club_bids             (ugentligt; dagligt for omdømme > 6250) buddene på pladsernes mål: build_bid 0x8e5d60 (beløb og klausuler),
//                                       0x8be300 add_transfer_offer → spillets bud (cmShortlistApply i transfers.ts), lejebud 0x842740/0x8bed60,
//                                       frie spillere 0x85fc50/0x4cda70
//   0x844540 count_slots_with_bids      0x5cccd0's port (dailyGate) og de forældede budmærker (20 dage)
//   0x842180 collect_interested_clubs   Interested-rækken på spillerens Transfer-fane (her i TS: parrene + pladsens +7 mod værdien +0x52)
//   0x4d1600 calc_asking_price          udbudsprisen (cmAskingPrice) – computerens svar på bud 0x8c8090 (transfers.ts cmAiAnswer)
//
// Trupplanen 0x83cb40 er håndporteret (cmSquadPlan.ts, nu med halen 0x83e9bd–0x83ebe9: +3/+7/+0xb); dens pladser gemmes i GameState.cmPlan
// (12 tal pr. plads), parrene (spiller, klub) i GameState.cmSlPairs. Positionslisterne 0x839e60 bygges af hukommelsen ved hver kørsel og
// sorteres som 0x83a780 (begge håndporteret her – de kører på ~60.000 poster).
//
// *Estimeret* (spillet har ikke tilstanden): positionslisterne bygges hver dag i stedet for hver 30. dag, og deres rækkefølge før sorteringen er
// id-rækkefølgen (lige nøgler kan derfor stå anderledes end i originalen, der sorterer gårsdagens liste); stabens pladser (rolle 6–10) får klubbens
// nuværende stab som indehaver (0x69d1b0's vurdering af stabsfolk er ikke porteret – stabsansættelser går ikke gennem ønskelisten hos os – de har deres egen port af halen, budgettet og stabsgrenen i cmStaffMove.ts);
// TRANSFER_MANAGER's tilbud er spillets åbne bud (uden rival- og forhandlingslister); skaderne 0x62ed70 fra konditionsmodulet; arbejdstilladelsen
// 0x8c7950 = rules2001.ts workPermitGranted (spil startet med porten: cmPermit.ts cmWorkPermit – originalens 0x8c7950); lejeregler 0x8d0040 = rules2001.ts loanBlocked; spillerens svar på et kontrakttilbud til en fri spiller
// kommer straks (originalen venter på hans beslutningsdato 0x4cd230).
import { slOfferHooks } from './cmTableHooks';
import { SCOUT_RUMOUR } from './cmRumQueue';
import type { Club, GameState, Player, Staff, TransferOffer } from './types';
import { type CmCtx, type CmMem, G, getContract, clubAt, SparseMem } from './cmMem';
import { holidayOpt_5fea50, humanClub0, SL_START } from './cmHoliday';
import { buildSlWantMem, buildSlWantMemGen, resetSlBase, slMemPages, SLMEM_DEFER, type SlWantState } from './cmSlMem';
import { buildWantMem, type WantMem } from './cmContractGame';
import { cmGenerated, cmMarketOn, cmPlanKick, RETIRE_SL, cmRand, clubRepMem, nationRepMem, staffJoined, contractSweep } from './cmPlayerData';
import { FIT_HOOKS } from './cmFitness';
import { cmGbp, payClub } from './cmMoney';
import { slCall } from './cmShortlist';
import { swapOption_8c8860, type SwapOpt } from './cmSwapOption';
import { playerValue_4d0c60, knowsNation_53d980, seenRep_5407e0, knowledge_5408c0, judge_6e86d0, JUDGE_HI, euCitizen_53d740, keyMemForget, shownAttr_544410 } from './cmValue';
import { contractForClub_4cf5f0, expiryBand_867d30, setToDesiredContract_85fc50, hasActiveReleaseClause_867b50, constructContract_85e410, calcContractValue_866830 } from './cmContractWant';
import { getMaxWage_5968d0 } from './cmMaxWage';
import { addDays_54c5b0, subDays_54c8e0, listRemove_68d1f0, offerContract_4cda70, daysSince_54cdb0 } from './cmContract';
import { entryOf, storeEntry, fromRow, staffTailed, afterBudgetHooks, staffBidHooks, clubDivRep, managerNp, planManager } from './cmSquadPlanGame';
import { newPlanEntry, type PlanEntry } from './cmSquadPlan';
import { registerImpl, enter, QSORT_CMP, QSORT_CMP8, SHARED, PC_HOOK, FASTHOST, stackBelow, FAKE_RET, HEAP0, HEAP_PTR, TRACE, type X86, type Impl } from './cmGen/x86';
import { FNP } from './fnProbe';
import { msvcQsort, naturalPositions, type PositionRecord } from './engine/grid/subs';
import { getClubFinance_5a0590 } from './cmWage';
import { leagueClash } from './cmBoardInterest';
import { GEN } from './cmGen/index';
import { f_6e6340 } from './cmGen/f_6e6340';
import { humanClub_600a50, withMemScope, withMemScopeGen } from './cmWageGame';
import { DAY_AT, DAY_PROGRESS, drain, SLICE_STATS, dayBeat, dayStep, dayTick, type DayGen } from './dayProgress';
import { contractFlag_5445x0, value_840d80_impl, value_840d80_any, PV_DIRECT } from './cmSlEval';
import { registerAskingPrice, askingForget } from './cmAskingPrice';
import { cmStaffBudget } from './cmBudget';
import { registerPlayerWill } from './cmPlayerWill';
import { ensureImpls } from './cmGen/impls';
import { fast_8c5cf0 } from './cmGen/fast_8c5cf0';
import { fast_84b6f0, EP842C00, host_456740, host_4a7f20, host_544670, host_867d30 } from './cmGen/fast_84b6f0';
import { skip842e10Slots, fast_842e10, loop842c00 } from './cmGen/fast_842e10';
import { isHumanClub } from './humans';
import { onGameSwitch } from './state';
import { ageOn } from './dates';
import { ATTRS } from './attributes';
import { workPermitGranted, cmLoanRules, cmLoanSellerOk, cmNatAdj, needsWorkPermit, type LoanMsg } from './rules2001';
import { cmCanSign } from './cmOfferCheck';
import { cmLoanPeriod } from './cmLoan';
import { cmFitRead } from './cmFitnessGame';
import { clubInSeason_669bd0 } from './cmClubLinks';
import { aiPickCtx, roleDataOf, playerRecord } from './engine/grid/aiTeam';
import { planScore, type ManagerBlockIn } from './engine/grid/planScore';
import { recPositions, type Day } from './engine/grid/roleScore';
import { nationLanguage, playerLanguages } from './languages';
import { planLanguage } from './cmLanguage';
import { dislikesClub, dislikesPerson, favoursClub, favoursPerson, managerStaff, relHas, DIS_CLUB, FAV_CLUB } from './cmRelations';
import { withSharedPersons, withSharedPersonsGen } from './cmBoardGame';
import { beat } from './beat';

const SLOTS0 = 0x5f100000, OFFERS0 = 0x5e800000, OREC0 = 0x5e900000, RIV0 = 0x5eb00000, T86E0 = 0x5ec00000, INJ0 = 0x5e780000, LISTS0 = 0x61000000;
const SLOT = 0x25, NSLOT = 40;
const BRITISH = new Set(['ENG', 'SCO', 'WAL', 'NIR', 'IRL']);
const dayOf = (iso: string): Day => { const d = new Date(iso.slice(0, 10) + 'T00:00:00Z'), y = d.getUTCFullYear(); return { day: Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000), year: y }; };
const dayNum = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);
const isoOf = (day: number, year: number) => new Date(Date.UTC(year, 0, 1) + day * 86400000).toISOString().slice(0, 10);
const leapY = (y: number) => (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
const sh = (p: Player, k: string) => p.attrs[ATTRS.indexOf(k as never)] || 10;
const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;

/** ønskelisterne kører (den originale database i ægte tilstand, ikke draft) */
const ENV = typeof process !== 'undefined' ? process.env ?? {} : {};
/** Ønskelisterne er SLÅET TIL i spillet (ejerens beslutning 16/11-2026) for den originale database i ægte tilstand: computerens køb, lejeaftaler,
 *  klubløse og bud på menneskets spillere kommer herfra (0x83b6e0/0x84a020/0x8e5d60), og spillets egne skøn (aiClubTurn, aiPursuits,
 *  weeklyRumours, aiBosman, aiReleaseClauses, aiFillSquads, freeAgentDrift, cmBidsForListed) er slået fra. Dagen koster ~1,5–2,5 s med
 *  databasestørrelsen Maximum (docs/ENGINE_PORT_PLAN.md "Ønskelisterne", runde 14) – i browseren kører Continue Game/ferien derfor i en Web Worker
 *  (ui/dayRunner.ts), så siden ikke fryser. Til i alle miljøer (browser, tsx, vitest); CM_SL=0 slår dem fra (CM_SL sat til andet end 1 = fra). Spillet må aldrig afhænge af,
 *  hvilket værktøj det kører i (27/11: før var de fra, når VITEST var sat – samme spil gav andre resultater under vitest end under tsx); vitest
 *  sætter selv CM_SL=0 som standard (vite.config.ts test.env – testene ville ellers tage minutter), så en test svarer til `CM_SL=0 npx tsx …`. */
export const SL_ON = { on: ENV.CM_SL ? ENV.CM_SL === '1' : true };
/** ønskelisterne kører (den originale database i ægte tilstand, ikke draft, og SL_ON) */
export const cmShortlistOn = (g: GameState) => SL_ON.on && cmMarketOn(g) && !g.draft;

// ---------------------------------------------------------------- begivenhederne, transfers.ts udfører

export interface SlBid {
  kind: 'bid';
  /** spillets bud-id (det, pladsens +0x17 peger på) */
  id: number; buyer: number; player: number;
  /** £ */
  fee: number; loan: boolean;
  months: number; sellOn: number; lgFee: number; lgApps: number; intFee: number; intApps: number; pub: number;
  /** 0x840d80's værdisætning (£) – det, køberen højst vil give (0x8c0810) */
  max: number;
  /** svartiden 0x8cc5b0 → schedule_offer 0x8c6220: dage til sælgerens svar (0 = samme dag) */
  days: number;
  /** lejebud (make_loan_offer 0x8bed60 fra 0x842740): lejekontraktens udløb og lønprocent (lejeklubbens andel, 0/50/100) */
  loanUntil?: string; loanShare?: number;
  /** build_bid 0x8e5d60 til en klubløs (+0x2f = 1 → add_transfer_offer 0x8be857: tilstand 7): kontrakten tilbydes straks (0x84a75c
   *  add_contract_offer 0x4cc490 – `k` = kontraktens 0x50 bytes), og beslutningen planlægges (0x4cd230): `dd` = rand(5) + 1 (personens nye
   *  beslutningspost), `bl` = 0x8cc5b0's svartid (dage), `r4` = rand(2) + 4 (+0x2f-reglen 0x4cd4xx: under 4 dage frem → i dag + 4–5) */
  free7?: boolean; k?: number[]; dd?: number; bl?: number; r4?: number;
  /** (free7, spiller med kontrakt) nyheden 0x8d3090's pladser: kontrakttypen +0x35 (6 bit, plads 0xf) og udløbet +0x2d/+0x2f (plads 0xc/0xd) */
  ct?: number; exp?: string;
  /** build_bid's tidsnibble +0x30 & 0xf (0x8e75bd/0x8e76c5: kontrakttilbud til en spiller MED kontrakt (forkontrakt/Bosman) 3 → 4, ellers 0 → 1;
   *  5 = med kompensation 0x8d0780) og kontraktens udløb +0x2d (nibble 3/4: get_offer_completion_date 0x8cee70 → det fremtidige skifte) */
  tm?: number; until?: string;
  /** build_bid's forhandlingsnibble +0x31 & 0xf (1 ikke til forhandling – 0x8e658c, 2 endeligt): nyheden 0x8d3090's plads 0xe */
  neg?: number;
}
export interface SlFree { kind: 'free'; buyer: number; player: number }
/** add_rumour 0x754740(staff, klub, beløb £, vilje) fra 0x83f3a0 (0x84079d/0x840c4b): mediernes kø (cmRumours.ts) */
export interface SlRumour { kind: 'rumour'; club: number; player: number; amt: number; will: number }
/** 0x587220 nyheden 0xfbd "<spiller> watched" (fra 0x83f3a0 @0x840a79) til spillerens (menneskets) klub; `v` = rand(3), teksten 0x587370 */
export interface SlSpotted { kind: 'spotted'; club: number; player: number; v: number }
export type SlEvent = SlBid | SlRumour | SlSpotted;

// ---------------------------------------------------------------- hukommelsen

export interface SlMem {
  M: WantMem; m: CmMem; c: CmCtx; g: GameState;
  slm: number;
  /** spillets id → hukommelsens id og omvendt */
  memOf: { get(pid: number): number | undefined }; byMem: { get(id: number): Player | undefined };
  clubAdr: (cid: number) => number;
  events: SlEvent[];
  /** klubberne, hvis pladser er skrevet i hukommelsen */
  slotted: Set<number>;
  /** planValue's svar pr. (staff, maske, flag, klub, tærskel, kontraktens bytes) for dagens hukommelse (ikke brugt siden runde 11) */
  pv?: Map<string, number>;
  /** planValue: spillernes og klubbernes faste dele for hukommelsens levetid (runde 11) */
  pbase?: (PlBase | undefined)[]; cbase?: (ClBase | undefined)[];
  /** planValue: aiPickCtx pr. klub og playerRecord pr. spiller (uændrede, mens hukommelsen lever) */
  cache?: { ctx: Map<number, ReturnType<typeof aiPickCtx> | object>; rec: Map<number, number[]>; day: { today: Day; yearAgo: Day } | null;
    pl: Map<number, { joined: Day; age: number; pLang: ReturnType<typeof nationLanguage>; langs: ReturnType<typeof playerLanguages> }>;
    cl: Map<number, { lang: ReturnType<typeof nationLanguage> | null; mg: ReturnType<typeof managerStaff> | null; np: number[] | null }>;
    rd: Map<string, ReturnType<typeof roleDataOf>> };
  /** spillerne pr. klub (refreshClub) */
  byClub?: Map<number, [Player, number][]>;
  /** refreshClub's sidst skrevne tal pr. klub (8 pr. spiller i byClub-rækkefølgen: værdi, kontrakt, b3d, b3e, b3f, b4e, b4f) */
  rc?: Map<number, Float64Array>;
  /** offersSig ved sidste writeOfferRecs i dagens tilbudskørsler */
  offSig?: string;
  /** writeFutFlags: spillerne og deres +0x86e-adresse (bygget, når W.players har en anden størrelse) */
  fut?: { n: number; ps: Player[]; f: Int32Array; p0: number; p1: number; pg: Int32Array };
  /** (hastighed, 9/12) lazyValues: klubberne, hvis byClub-liste er gennemgået med denne VALUES-post – posten får aldrig nye udskudte spillere
   *  (lazy skrumper, dp er fast, v vokser), så en ny gennemgang finder intet */
  lvDone?: { e: object; s: Set<number> };
  /** (hastighed, 9/12) refreshClub: kontraktens adresse (W.contractOf – fast pr. hukommelse) pr. spiller i byClub-rækkefølgen */
  rk?: Map<number, number[]>;
  /** Kun efter en fuld opfriskning i samme kontraktløkke (historiernes tilbud). */
  refreshed?: Set<number>;
  /** planValue: dommerens (0x6e6340's J) og arg6's dele pr. personpost; hukommelsens id → stabens person */
  jinf?: Map<number, JInf>; a6inf?: Map<number, A6Inf | null>; memStaff?: Map<number, Staff>;
  /** (runde 13) frasorteringens faste dele pr. person og liste for dagens hukommelse (frBits, skipRun) */
  frDay?: FrDay;
  /** (spilstartens portioner) skadeposternes tæller (0x62ed70) og den aktuelle talrække (slRand: frøet og antal træk; null = sat uden for slRand) */
  inj?: { n: number }; rnd?: { args: number[]; n: number } | null;
}

/** (hukommelse, 22/11) spilstartens klubløkke (cmShortlistStart) i portioner – hver i sin egen Web Worker: alt, hvad der lever fra klub til klub
 *  uden for spillet (hukommelserne, buddene/rygterne, de skrevne klubber, værdierne +0x52, skadetælleren, talrækken). De afledte mellemlagre
 *  (pbase/cbase/cache/frDay/byClub, stabens fælles personliste) regnes igen af de samme data – spillets data står stille i løkken, og de læser
 *  ikke hukommelsen, løkken skriver. Typede tabeller, så de kan sendes som Transferable. */
export interface SlResume {
  /** næste klubs indeks i Object.values(g.clubs) */
  next: number;
  want: SlWantState; inj: number; events: SlEvent[]; slotted: number[]; rnd: { args: number[]; n: number };
  values: { date: string; v: Int32Array; skipped: Int32Array; lazy: Int32Array };
}
/** M.setRand med en talrække, hvis tilstand kan gives videre (frøet + antal træk) */
function slRand(S: SlMem, set: (f: (n: number) => number) => void, ...args: number[]): void {
  const f = cmRand(...args), r = { args, n: 0 };
  set((k) => { r.n++; return f(k); });
  S.rnd = r;
}

/** 0x844300 shortlist_staff_fits_slot_position: spillerposten (+0x61) har ≥ 15 på positionen/siden; 15 = en ikke-spiller med post */
function fitsSlot(m: CmMem, st: number, pos: number, count: number, humanClub: (club: number) => boolean): boolean {
  const r = m.u32(st + 0x61);
  if (!r && pos !== 15) return false;
  const b = (o: number) => s8(m.u8(r + o)) >= 15;
  switch (pos) {
    case 0: return b(0xf);
    case 1: return b(0x10) && b(0x19);
    case 2: return b(0x11) && b(0x18);
    case 3: return b(0x11) && b(0x17);
    case 4: return b(0x11) && b(0x19);
    case 5: return b(0x16) && b(0x18);
    case 6: return b(0x12) && b(0x19);
    case 7: return b(0x16) && b(0x17);
    case 8: return b(0x13) && b(0x18);
    case 9: return b(0x13) && b(0x19);
    case 10: return b(0x13) && b(0x17);
    case 11: return b(0x14) && b(0x18);
    case 12: return b(0x14) && b(0x19);
    case 13: return b(0x14) && b(0x17);
    case 14: return b(0x15);
    case 15: {
      const club = m.u32(st + 0x39), job = m.u8(st + 0x3d);
      if (club && (job === 0xb || job === 0xf || job === 0xd) && humanClub(club)) return false;
      return !!m.u32(st + 0x69) && m.s32(st) < count - 16;
    }
  }
  return false;
}

/** 0x839e60 build_position_lists (de to lister à 12 bytes pr. position: id, landets id, værdien +0x52 / kontraktens +0x3d) og 0x83a780
 *  sort_position_lists (nøglerne af dagens data, qsort 0x945333 med 0x83b670) – i TS på hukommelsen. Som originalen bygges listerne kun ved
 *  spilstarten (0x839a80) og når dagen i året % 30 = 0 (0x5cda25: [0xae2c90] % 0x1e); de andre dage sorterer 0x83a780 gårsdagens lister (samme
 *  personer, landet fra byggedagen, pos 15's B-værdi fra byggedagen) med dagens værdier – GameState.cmPosLists bærer dem fra dag til dag.
 *  `keep` = dagens kørsel (gemmer i GameState); de andre (noStale: cmAiBid/cmSearchInterest) læser kun. */
/** (tests/cmPosLists.test.ts) listerne før 0x83a780 (gårsdagens rækkefølge og værdier, i hukommelsens id'er) – kontrol mod den oversatte 0x83a780 */
export const POSLIST_PRE: { on: boolean; a?: { I: number[]; N: number[]; V: number[] }[]; b?: { I: number[]; N: number[]; V: number[] }[]; built?: boolean } = { on: false };
function buildPositionLists(S: SlMem, keep = true): void {
  const { m, slm, c, g } = S;
  const count = m.s32(G.STAFF_COUNT), base = m.u32(G.STAFF);
  // (0x600a50 er uden sidevirkninger her – svaret gemmes pr. klub, mens listerne bygges)
  const PH = posHelpers_83a780(c), human = PH.human;
  const staffMemId = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
  const carry = ENV.CM_SL_POSKEEP !== '0' && !!staffMemId;
  const loaded = loadedFilter(g);
  const prev = carry ? g.cmPosLists : undefined;
  const ok = (id: number | undefined): id is number => {
    if (id === undefined || id < 0 || id >= count - 16) return false;
    if (m.s32((base + 0x6e * id) >>> 0) !== id) return false;                // ingen post (ikke bygget)
    const p = S.byMem.get(id);
    return !p || loaded(p);                                                  // (en spiller, der har forladt hukommelsen: ude – se loadedFilter)
  };
  const memOfKey = (k: number) => (k >= 0 ? S.memOf.get(k) : staffMemId!(-1 - k));
  // listerne som (id, land, værdi) i hukommelsens id'er
  type L = { I: number[]; N: number[]; V: number[] };
  const fromStore = (flat: number[]): L => {
    const r: L = { I: [], N: [], V: [] };
    for (let i = 0; i + 2 < flat.length; i += 3) { const id = memOfKey(flat[i]); if (ok(id)) { r.I.push(id); r.N.push(flat[i + 1]); r.V.push(flat[i + 2]); } }
    return r;
  };
  const sameDay = !!prev && prev.d === g.date;
  let A: L[], B: L[], cap: number;
  if (prev && (sameDay || m.s16(G.TODAY) % 30 !== 0)) {
    A = prev.a.map(fromStore); B = prev.b.map(fromStore); cap = prev.cap;
    for (let pos = 0; pos < 16; pos++) cap = Math.max(cap, A[pos].I.length, B[pos].I.length);
  } else {
    ({ A, B, cap } = buildLists_839e60(c, count, base, human, (id) => { const p = S.byMem.get(id); return !p || loaded(p); }));
  }
  m.w32(slm + 0xd8, cap);
  if (POSLIST_PRE.on) { const cp = (l: L) => ({ I: [...l.I], N: [...l.N], V: [...l.V] }); POSLIST_PRE.a = A.map(cp); POSLIST_PRE.b = B.map(cp); POSLIST_PRE.built = !(prev && (sameDay || m.s16(G.TODAY) % 30 !== 0)); }
  let adr = LISTS0;
  const out = keep && carry ? { d: g.date, cap, a: [] as number[][], b: [] as number[][] } : null;
  let keyOf: ((id: number) => number | undefined) | null = null;
  if (out) {
    let rev: Map<number, number> | null = null;
    keyOf = (id) => {
      const p = S.byMem.get(id);
      if (p) return p.id;
      if (!rev) {
        rev = new Map(); for (const s of Object.values(g.staff)) { const x = staffMemId!(s.id); if (x !== undefined) rev.set(x, -1 - s.id); }
        // de pensionerede i regen-køen (CmRegenQ.p): spillerens id, til regen'en tager pladsen
        for (const q of g.cmRegenQ ?? []) if (q.p && !q.st && !g.players[q.p.id]) { const x = S.memOf.get(q.p.id); if (x !== undefined) rev.set(x, q.p.id); }
      }
      return rev.get(id);
    };
  }
  for (let pos = 0; pos < 16; pos++) {
    const LA = adr, LB = LA + 12 * cap; adr = LB + 12 * cap;
    const a = A[pos], b = B[pos];
    m.w32(slm + 0x18 + 4 * pos, LA); m.w32(slm + 0x58 + 4 * pos, LB); m.w32(slm + 0x98 + 4 * pos, a.I.length);
    const kaI = Int32Array.from(a.I), kaN = Int32Array.from(a.N), kaV = Int32Array.from(a.V);
    const kbI = Int32Array.from(b.I), kbN = Int32Array.from(b.N), kbV = Int32Array.from(b.V);
    if (!sameDay) {
      sortPosLists_83a780(m, base, pos, LA, LB, kaI, kaN, kaV, kbI, kbN, kbV, PH, sortMemo(g, 2 * pos), sortMemo(g, 2 * pos + 1));
    } else {
      // (samme dag igen: 0x83a780 har kørt – listerne som i morges)
      for (let j = 0; j < kaI.length; j++) { const o = LA + 12 * j; m.w32(o, kaI[j]); m.w32(o + 4, kaN[j]); m.w32(o + 8, kaV[j]); }
      for (let j = 0; j < kbI.length; j++) { const o = LB + 12 * j; m.w32(o, kbI[j]); m.w32(o + 4, kbN[j]); m.w32(o + 8, kbV[j]); }
    }
    if (out && keyOf) {
      for (const [L, n, dst] of [[LA, kaI.length, out.a], [LB, kbI.length, out.b]] as const) {
        const flat: number[] = [];
        for (let j = 0; j < n; j++) { const o = L + 12 * j, key = keyOf(m.s32(o)); if (key !== undefined) flat.push(key, m.s32(o + 4), m.s32(o + 8)); }
        dst.push(flat);
      }
    }
  }
  if (out && !sameDay) g.cmPosLists = out;
}
/** 0x839e60 build_position_lists: pr. position personerne i id-orden, landet og byggeværdierne (liste A +0x52, liste B pos 15: kontraktens +0x3d)
 *  – udtrukket, så scripts/pos-shadow.ts (BUILD=1) kan køre spillets kode på oraklets billede mod den oversatte 0x839e60 (exact-pos 13/12).
 *  `inMem`: personen er i originalens hukommelse (spillet: loadedFilter; oraklets billede: alle) */
export function buildLists_839e60(c: CmCtx, count: number, base: number, human: (club: number) => boolean, inMem: (id: number) => boolean): {
  A: { I: number[]; N: number[]; V: number[] }[]; B: { I: number[]; N: number[]; V: number[] }[]; cap: number } {
  const m = c.m;
  type L = { I: number[]; N: number[]; V: number[] };
  let A: L[], B: L[], cap: number;
  // 0x839e60: pr. position personerne i id-orden (0x844300), landet +0x1a og byggeværdierne
  const ids: number[][] = Array.from({ length: 16 }, () => []);
  for (let id = 0; id < count - 16; id++) {
    const st = (base + 0x6e * id) >>> 0;
    // (hastighed: de ikke indlæste først – så læses deres poster ikke, og siderne kopieres ikke fra den varige hukommelse)
    if (!inMem(id)) continue;                                         // ikke i originalens hukommelse (se loadedFilter)
    if (m.s32(st) !== id) continue;                                        // ingen post (ikke bygget)
    // (fitsSlot for alle 16 positioner med spillerpostens bytes læst én gang)
    const r = m.u32(st + 0x61);
    if (r) {
      const q = (o: number) => s8(m.u8(r + o)) >= 15;
      const f = q(0xf), g0 = q(0x10), h = q(0x11), i2 = q(0x12), j = q(0x13), k = q(0x14), l = q(0x15), t16 = q(0x16), t17 = q(0x17), t18 = q(0x18), t19 = q(0x19);
      if (f) ids[0].push(id);
      if (g0 && t19) ids[1].push(id);
      if (h && t18) ids[2].push(id);
      if (h && t17) ids[3].push(id);
      if (h && t19) ids[4].push(id);
      if (t16 && t18) ids[5].push(id);
      if (i2 && t19) ids[6].push(id);
      if (t16 && t17) ids[7].push(id);
      if (j && t18) ids[8].push(id);
      if (j && t19) ids[9].push(id);
      if (j && t17) ids[10].push(id);
      if (k && t18) ids[11].push(id);
      if (k && t19) ids[12].push(id);
      if (k && t17) ids[13].push(id);
      if (l) ids[14].push(id);
    }
    if (fitsSlot(m, st, 15, count, human)) ids[15].push(id);
  }
  cap = 0;
  for (const l of ids) cap = Math.max(cap, l.length);
  A = []; B = [];
  const vbMemo = new Map<number, number>();
  for (let pos = 0; pos < 16; pos++) {
    const a: L = { I: [], N: [], V: [] }, b: L = { I: [], N: [], V: [] };
    for (const id of ids[pos]) {
      const st = (base + 0x6e * id) >>> 0, nat = m.u32(st + 0x1a), natId = nat ? m.s32(nat) : 0;
      // B's byggeværdi 0x83a00f–0x83a0ec for ALLE positioner (exact-pos 13/12: før kun pos 15, ellers 0): kontraktens +0x3d, uden kontrakt 100.
      // 0x83a780 regner pos 0–14 om, før de sorteres (pos 15 rører den ikke) – så kun selve byggebilledet ændres
      let vb = vbMemo.get(id);
      if (vb === undefined) {
        const own = getContract(m, st), club = own ? (m.u32(G.CLUBS) + 0x245 * m.s32(own + 4)) >>> 0 : 0;
        const k = contractForClub_4cf5f0(c, st, club);
        vb = k ? s8(m.u8(k + 0x3d)) : 100;
        vbMemo.set(id, vb);
      }
      a.I.push(id); a.N.push(natId); a.V.push(m.s32(st + 0x52));
      b.I.push(id); b.N.push(natId); b.V.push(vb);
    }
    A.push(a); B.push(b);
  }
  return { A, B, cap };
}
/** 0x83a780's nøgler for én position (liste A: +0x52 med 0x867d30-båndet/menneskets klub −1.500.000; liste B: kontraktens +0x3d) og qsort 0x945333/0x83b670
 *  – udtrukket, så scripts/pos-shadow.ts kan køre præcis spillets kode på oraklets billede (exact-pos 13/12) */
export function posHelpers_83a780(c: CmCtx): { human: (club: number) => boolean; kOf: (id: number, st: number) => { k: number; band: number } } {
  const m = c.m, humanMemo = new Map<number, boolean>(), perId = new Map<number, { k: number; band: number }>();
  // (0x600a50 er uden sidevirkninger her – svaret gemmes pr. klub)
  const human = (club: number) => { let v = humanMemo.get(club); if (v === undefined) { v = slCall(c, 0x600a50, 0, club, 0, 1, 0, 0) !== 0; humanMemo.set(club, v); } return v; };
  // (kontrakten og 0x867d30 er de samme for alle personens positioner – slået op én gang; listerne skriver intet, de læser)
  const kOf = (id: number, st: number) => {
    let pc = perId.get(id);
    if (!pc) {
      const own = getContract(m, st), club = own ? (m.u32(G.CLUBS) + 0x245 * m.s32(own + 4)) >>> 0 : 0;
      const k = contractForClub_4cf5f0(c, st, club);
      pc = { k, band: k ? expiryBand_867d30(m, k) : -1 };
      perId.set(id, pc);
    }
    return pc;
  };
  return { human, kOf };
}
export function sortPosLists_83a780(m: CmMem, base: number, pos: number, LA: number, LB: number, kaI: Int32Array, kaN: Int32Array, kaV: Int32Array,
  kbI: Int32Array, kbN: Int32Array, kbV: Int32Array, H: ReturnType<typeof posHelpers_83a780>, memoA?: ReturnType<typeof sortMemo>, memoB?: ReturnType<typeof sortMemo>): void {
  // 0x83a780: liste A
  for (let j = 0; j < kaI.length; j++) {
    const st = (base + 0x6e * kaI[j]) >>> 0, value = m.s32(st + 0x52);
    let va: number;
    if (pos === 15) va = value;
    else {
      const pc = H.kOf(kaI[j], st);
      if (pc.k && pc.band === 0) {
        va = value;
        const sc = m.u32(st + 0x39);
        if (sc && H.human(sc) && (m.u8((pc.k + 0x4e) >>> 0) & 1)) {
          va = (va - 1_500_000) | 0;
          const third = Math.trunc(value / 3);
          if (va < third) va = third;
        }
      } else va = 0;
    }
    kaV[j] = va;
  }
  // liste B (0x83a7f7: pos 15 rører den ikke – byggeværdien)
  if (pos !== 15) for (let j = 0; j < kbI.length; j++) {
    const st = (base + 0x6e * kbI[j]) >>> 0;
    let vb = 2000;
    const pr = m.u32(st + 0x61), sc = m.u32(st + 0x39);
    if (pr && sc) {
      const div = m.u32(sc + 0x57);
      if (div && (m.u32(m.u32(0xadadfc) + 4 * m.s32(div)) !== 0 || m.s16(sc + 0x80) >= 6000)) {
        const k = H.kOf(kbI[j], st).k;
        if (k) { const f = m.u8(k + 0x4e); vb = f & 2 ? -1000 : f & 9 ? 2000 : s8(m.u8(k + 0x3d)); }
      }
    }
    kbV[j] = vb;
  }
  // qsort 0x945333 med 0x83b670 (+8, så +4) på gårsdagens rækkefølge – MSVC-qsort'en (subs.ts msvcQsort) på tal i stedet for poster i hukommelsen
  writeSorted(m, LA, kaI, kaN, kaV, memoA); writeSorted(m, LB, kbI, kbN, kbV, memoB);
}
/** De spillere, originalen har i hukommelsen (og dermed i positionslisterne): originalen indlæser kun de valgte landes klubber og et udvalg af
 *  resten (pre-194-2001.bin med England valgt: 8.904 personer; spillets world-fil har 37.399 spillere). Målt med scripts/cm-loaded.ts:
 *  de aktive landes spillere (også de skjulte ligaer), og af de øvrige alle med CA ≥ 150 (378/378) og de aktive landes egne statsborgere
 *  (70/104); af resten kun 2–3 % (≈ 700 af 31.000 – reglen er ikke fundet; *estimeret*: udeladt). World-filens frie spillere er ikke i
 *  originalen (0/313 parret på navn og fødselsdato) – de frie tæller kun med, når de har forladt en klub i et aktivt land. */
const MEMK = new WeakMap<GameState, boolean>();
/** world-filen kender 0x524d70's udvalgte (Player.cmMem – Maximum og størrelse 2 (CM_DBSIZE=2, CMRatings.tm/tf); som cmRetire.ts cmInMemory) */
function memKnown(g: GameState): boolean {
  let k = MEMK.get(g);
  if (k === undefined) { k = Object.values(g.players).some((x) => x.club && x.cmMem === 1); MEMK.set(g, k); }
  return k;
}
function loadedFilter(g: GameState): (p: Player) => boolean {
  const active = new Set(g.activeNations);
  // Databasestørrelsen Maximum (g.cmMaxMem, 0x524d70 for spillerne i parseren): de altid beholdte (Player.cmMem) i stedet for CA ≥ 150-skønnet
  const max = (!!g.cmMaxMem || memKnown(g)) && ENV.CM_SL_MAXMEM !== '0';
  return (p) => {
    if ((max ? p.cmMem === 1 : p.ca >= 150) || active.has(p.nation) || (p.cmNation2 !== undefined && active.has(p.cmNation2))) return true;
    const home = p.loan?.from ?? p.club;
    // de frie: kun dem, der har forladt en klub i et aktivt land (spilstartens frie i world-filen er ikke i originalen – 0/313 parret på navn)
    const c = home ? g.clubs[home] : g.clubs[p.moves?.[p.moves.length - 1]?.from ?? -1];
    return !!c && active.has(c.nation);
  };
}
/** (hastighed, 14/11) spillere, hvis poster ingen læser, før deres klubs trupplan eller bud kører: ikke i positionslisterne (loadedFilter), ikke i
 *  parrene, og deres klub (eller den, de er udlejet fra) er ikke menneskets – udlandets ~35.000 spillere. Deres poster i ønskelisternes hukommelse
 *  er gårsdagens (cmSlMem.ts `stale`), indtil klubben kører i dag (touchClub – de skjulte ligaers klubber uden trupplan aldrig). Kontrol:
 *  scripts/cm-sl-stalecheck.ts (ingen læsning af en byte, der afviger fra den friske hukommelse) og cm-sl-bench.ts. CM_SL_STALE=0 slår det fra. */
function staleOk(g: GameState): (p: Player, cid: number) => boolean {
  const loaded = loadedFilter(g), plan = g.cmPlan ?? {};
  const inPairs = new Set((g.cmSlPairs ?? []).map(([pid]) => pid));
  void plan;
  return (p, cid) => !(cid && isHumanClub(cid)) && !inPairs.has(p.id) && !loaded(p);
}
/** klubbens udskudte spillere (staleOk) skrives i dagens hukommelse, før noget i klubben kører (refreshClub, makeBids), og
 *  kontraktens +0x4e |= 4 som writeValues for computerens spillere */
export function touchClub(S: SlMem, cid: number, pids?: Set<number>): void {
  const f = (S.M as { refreshClub?: (cid: number, pids?: Set<number>) => number[] }).refreshClub;
  if (!f) return;
  const { m, c } = S;
  const sts = f(cid, pids);
  // (kontrollen: touchClub's egne læsninger og skrivninger er refreshClub's – skyggen har writeValues' værdier)
  SLMEM_DEFER.inRefresh = true;
  for (const st of sts) {
    const k = getContract(m, st), club = k ? clubAt(m, m.s32(k + 4)) : 0;
    // (writeValues: uden kontrakt (eller klub) +0x52 = 0; computerens kontrakter |= 4 og værdien udskudt – lazyValues)
    if (k && club && m.s32(club) === m.s32(k + 4)) { if (!humanClub_600a50(c, club)) m.w8(k + 0x4e, m.u8(k + 0x4e) | 4); }
    else m.w32(st + 0x52, 0);
  }
  SLMEM_DEFER.inRefresh = false;
}
/** scripts/cm-sl-stalecheck.ts: dagens hukommelse (med gårsdagens poster) og en frisk skygge (uden), som kontrollen skriver dagens skrivninger i
 *  (ikke refreshClub's) og sammenligner hver læsning med */
// (hukommelse) planValue's genvej holder dagens SlMem (og dermed spillet) – tømmes ved et andet spil (state.ts onGameSwitch)
onGameSwitch(() => { PV_DIRECT.c = null; PV_DIRECT.f = null; });
export const STALECHECK = { on: false, mem: null as SparseMem | null, shadow: null as SparseMem | null, days: 0 };
function staleCheck(g: GameState, M: WantMem, call: (adr: number, a: number[]) => number | undefined, useLog: (adr: number) => boolean): void {
  const all = Object.keys(g.clubs).map(Number);
  const prev = ENV.CM_SL_INCR;
  ENV.CM_SL_INCR = '0';
  const ids = SLMEM_DEFER.ids;
  SLMEM_DEFER.ids = null;
  const O = buildSlWantMem(g, all, { call, useLog });
  SLMEM_DEFER.ids = ids;
  ENV.CM_SL_INCR = prev;
  STALECHECK.shadow?.release();
  STALECHECK.mem = M.c.m as SparseMem; STALECHECK.shadow = O.c.m as SparseMem; STALECHECK.days++;
}
const KSORT = ENV.CM_SL_KSORT !== '0';
/** MSVC 6 qsort.c som i writeSorted, med nøglerne flyttet sammen med indekserne (samme sammenligninger og ombytninger, uden opslag gennem a[]) */
function sortKeyed(a: Int32Array, K0: Float64Array): void {
  const n = a.length;
  if (n < 2) return;
  const k = new Float64Array(n);
  for (let i = 0; i < n; i++) k[i] = K0[a[i]];
  const lostk = new Int32Array(64), histk = new Int32Array(64);
  let sp = 0, lo = 0, hi = n - 1;
  for (;;) {
    const size = hi - lo + 1;
    if (size <= 8) {
      let h = hi;
      while (h > lo) {
        let max = lo, km = k[lo];
        for (let p = lo + 1; p <= h; p++) if (k[p] - km > 0) { max = p; km = k[p]; }
        if (max !== h) { const t = a[max]; a[max] = a[h]; a[h] = t; const u = k[max]; k[max] = k[h]; k[h] = u; }
        h--;
      }
    } else {
      const mid = lo + (size >> 1);
      if (mid !== lo) { const t = a[mid]; a[mid] = a[lo]; a[lo] = t; const u = k[mid]; k[mid] = k[lo]; k[lo] = u; }
      let loguy = lo, higuy = hi + 1;
      const kp = k[lo];
      for (;;) {
        do loguy++; while (loguy <= hi && k[loguy] - kp <= 0);
        do higuy--; while (higuy > lo && k[higuy] - kp >= 0);
        if (higuy < loguy) break;
        if (loguy !== higuy) { const t = a[loguy]; a[loguy] = a[higuy]; a[higuy] = t; const u = k[loguy]; k[loguy] = k[higuy]; k[higuy] = u; }
      }
      if (lo !== higuy) { const t = a[lo]; a[lo] = a[higuy]; a[higuy] = t; const u = k[lo]; k[lo] = k[higuy]; k[higuy] = u; }
      if (higuy - 1 - lo >= hi - loguy) {
        if (lo + 1 < higuy) { lostk[sp] = lo; histk[sp++] = higuy - 1; }
        if (loguy < hi) { lo = loguy; continue; }
      } else {
        if (loguy < hi) { lostk[sp] = loguy; histk[sp++] = hi; }
        if (lo + 1 < higuy) { hi = higuy - 1; continue; }
      }
    }
    if (!sp) break;
    lo = lostk[--sp]; hi = histk[sp];
  }
}
/** listen (id, landet, værdien) sorteret som qsort 0x945333 med 0x83b670: MSVC 6 qsort.c (subs.ts msvcQsort) på en indeksliste – samme
 *  ombytninger, sammenligningen (+8, så +4, som int32-forskelle) direkte på tallene; så skrevet i hukommelsen à 12 bytes */
/** (hastighed) gårsdagens sortering pr. liste: er listen (id, land, værdi i samme rækkefølge) den samme, er ombytningerne de samme */
interface SortMemo { I: Int32Array; N: Int32Array; V: Int32Array; a: Int32Array }
const SORT_MEMO = new WeakMap<GameState, (SortMemo | null)[]>();
function sortMemo(g: GameState, k: number): { get: () => SortMemo | null; set: (x: SortMemo) => void } {
  let l = SORT_MEMO.get(g);
  if (!l) { l = []; SORT_MEMO.set(g, l); }
  const L = l;
  return { get: () => L[k] ?? null, set: (x) => { L[k] = x; } };
}
const sameI32 = (x: Int32Array, y: Int32Array) => { if (x.length !== y.length) return false; for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return false; return true; };
function writeSorted(m: CmMem, base: number, I: Int32Array, N: Int32Array, V: Int32Array, memo?: ReturnType<typeof sortMemo>): void {
  const n = I.length;
  const old = memo && ENV.CM_SL_SORTMEMO !== '0' ? memo.get() : null;
  if (old && sameI32(old.I, I) && sameI32(old.N, N) && sameI32(old.V, V)) {
    const a = old.a;
    for (let i = 0; i < n; i++) { const r = a[i], o = base + 12 * i; m.w32(o, I[r]); m.w32(o + 4, N[r]); m.w32(o + 8, V[r]); }
    return;
  }
  const a = new Int32Array(n);
  for (let i = 0; i < n; i++) a[i] = i;
  memo?.set({ I: I.slice(), N: N.slice(), V: V.slice(), a });
  // sammenligningen 0x83b670 på int32-forskelle; uden overløb (alle værdiforskelle < 2^31, nøgleforskelle < 2^20) har den samme fortegn som
  // K[x] − K[y] med K = V · 2^21 + N (eksakt i double) – samme ombytninger, færre opslag
  let vmin = 0, vmax = 0, nmin = 0, nmax = 0;
  for (let i = 0; i < n; i++) { const v = V[i], k = N[i]; if (i === 0 || v < vmin) vmin = v; if (i === 0 || v > vmax) vmax = v; if (i === 0 || k < nmin) nmin = k; if (i === 0 || k > nmax) nmax = k; }
  const K = KSORT && vmax - vmin < 2 ** 31 && nmax - nmin < 2 ** 20 ? new Float64Array(n) : null;
  if (K) for (let i = 0; i < n; i++) K[i] = V[i] * 2097152 + (N[i] - nmin);
  if (K) { sortKeyed(a, K); for (let i = 0; i < n; i++) { const r = a[i], o = base + 12 * i; m.w32(o, I[r]); m.w32(o + 4, N[r]); m.w32(o + 8, V[r]); } return; }
  const cmp = (x: number, y: number) => { if (K) return K[x] - K[y]; const d = (V[x] - V[y]) | 0; return d !== 0 ? d : (N[x] - N[y]) | 0; };
  const swap = (i: number, j: number) => { if (i !== j) { const t = a[i]; a[i] = a[j]; a[j] = t; } };
  if (n >= 2) {
    const lostk: number[] = [], histk: number[] = [];
    let lo = 0, hi = n - 1;
    for (;;) {
      const size = hi - lo + 1;
      if (size <= 8) {
        let h = hi;
        while (h > lo) {
          let max = lo;
          for (let p = lo + 1; p <= h; p++) if (cmp(a[p], a[max]) > 0) max = p;
          swap(max, h); h--;
        }
      } else {
        swap(lo + (size >> 1), lo);
        let loguy = lo, higuy = hi + 1;
        for (;;) {
          do loguy++; while (loguy <= hi && cmp(a[loguy], a[lo]) <= 0);
          do higuy--; while (higuy > lo && cmp(a[higuy], a[lo]) >= 0);
          if (higuy < loguy) break;
          swap(loguy, higuy);
        }
        swap(lo, higuy);
        if (higuy - 1 - lo >= hi - loguy) {
          if (lo + 1 < higuy) { lostk.push(lo); histk.push(higuy - 1); }
          if (loguy < hi) { lo = loguy; continue; }
        } else {
          if (loguy < hi) { lostk.push(loguy); histk.push(hi); }
          if (lo + 1 < higuy) { hi = higuy - 1; continue; }
        }
      }
      if (!lostk.length) break;
      lo = lostk.pop()!; hi = histk.pop()!;
    }
  }
  for (let i = 0; i < n; i++) { const r = a[i], o = base + 12 * i; m.w32(o, I[r]); m.w32(o + 4, N[r]); m.w32(o + 8, V[r]); }
}

// ---------------------------------------------------------------- pladserne og parrene ind/ud

/** klubpostens stabspladser i 0x83ebfb's rækkefølge: assistenten, trænerne, fysioterapeuterne, spejderne */
const STAFF_OFFS = [0xd3, ...[0, 1, 2, 3, 4].map((k) => 0x19f + 4 * k), 0x1cf, 0x1d3, 0x1d7, ...[0, 1, 2, 3, 4, 5, 6].map((k) => 0x1b3 + 4 * k)];
// De 40 pladser fylder 1480 sammenhængende bytes. Pak én klub ad gangen, så SparseMem kun skal finde
// én eller to sider i stedet for at slå siden op for hvert felt. Hele kladden overskrives inden kopien.
const slotBytes = new Uint8Array(NSLOT * SLOT);
const slotView = new DataView(slotBytes.buffer);
export function writeSlots(S: SlMem, cid: number, e: PlanEntry, staffHolders: boolean): void {
  const { m, memOf } = S;
  const ent = (m.u32(S.slm + 0xdc) + 9 * cid) >>> 0;
  const base = SLOTS0 + 0x5c8 * cid;
  m.w32(ent, base); m.w8(ent + 4, e.state); m.w8(ent + 7, e.form); m.w8(ent + 8, e.counter);
  const mem = (id: number) => (id > -1 ? memOf.get(id) ?? -1 : -1);
  // stabens pladser: trupplanens hale 0x83ebfb–0x83f32b (cmStaffMove.ts staffTail) har sat indehaveren +0x13 og målet +0xf (stabens id'er i
  // spillet); en plads med bud (+0x17) får sit mål med. *Estimeret*: et budmål uden for hukommelsen står her som åben,
  // og uden halen (ældre spil, menneskets klub) er klubbens nuværende stab efter jobbet indehaver og mål
  const club = S.clubAdr(cid);
  const staff: number[] = [];
  const staffMemId = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
  const tailed = !!staffMemId && staffTailed(e.slots);
  if (staffHolders && club && !tailed) for (const o of STAFF_OFFS) { const st = m.u32(club + o); if (st) staff.push(st); }
  const n = SLOT * e.slots.length;
  const bytes = n <= slotBytes.length ? slotBytes : new Uint8Array(n);
  const view = bytes === slotBytes ? slotView : new DataView(bytes.buffer);
  for (let i = 0; i < e.slots.length; i++) {
    const s = e.slots[i], a = SLOT * i;
    bytes[a] = s.role; view.setUint16(a + 1, s.mask, true);
    view.setInt32(a + 3, s.b3 ?? 0, true); view.setInt32(a + 7, s.b7 ?? 0, true); view.setInt32(a + 0xb, s.bb ?? 0, true);
    let f = mem(s.f), h = mem(s.s13), b17 = s.s17;
    if (s.role !== 0xb && tailed) {
      h = s.s13 > -1 ? staffMemId!(s.s13) ?? -1 : -1;
      // en plads med budmærke (+0x17) beholder sit mål +0xf: 0x83b6e0 springer den over (0x83b935: +0xf > −1), så dens +7 bliver halens 0 –
      // og genudfyldningen efter et afslag/intet tilbud (0x843e10 → 0x83f3a0 med budgettet +7 = 0) finder ingen (oraklet: alle budpladser
      // har +7 = 0 efter kørslen; før fik de en andel her og blev straks genudfyldt)
      const bid = s.f > -1 && s.f !== s.s13 && s.s17 !== -1 ? staffMemId!(s.f) ?? -1 : -1;
      f = s.f > -1 && s.f === s.s13 ? h : bid;
      b17 = bid > -1 ? s.s17 : -1;
    } else if (s.role !== 0xb && staffHolders) {
      const w1 = s.role, w2 = s.role === 6 ? 0xd : s.role === 7 ? 0xe : s.role === 8 ? 0xf : s.role;
      let k = -1;
      for (let x = 0; x < staff.length; x++) { const j = m.u8(staff[x] + 0x3d); if (j === w1 || j === w2) { k = x; break; } }
      if (k >= 0) { h = f = m.s32(staff[k]); staff.splice(k, 1); } else { h = f = -1; }
    }
    view.setInt32(a + 0xf, f, true); view.setInt32(a + 0x13, h, true); view.setInt32(a + 0x17, b17, true);
    view.setInt16(a + 0x1b, s.day, true); view.setUint16(a + 0x1d, s.year, true); view.setInt32(a + 0x1f, leapY(s.year), true);
    bytes[a + 0x23] = s.idx; bytes[a + 0x24] = s.b24;
  }
  for (let i = 0; i < n;) {
    const addr = base + i, offset = addr & 0xfff, end = Math.min(n, i + 4096 - offset);
    (m as SparseMem).page(addr >>> 12)!.set(i === 0 && end === bytes.length ? bytes : bytes.subarray(i, end), offset);
    i = end;
  }
  S.slotted.add(cid);
}
function decodeSlots(S: SlMem, cid: number): PlanEntry {
  const { m, byMem, g } = S;
  const ent = (m.u32(S.slm + 0xdc) + 9 * cid) >>> 0;
  const base = m.u32(ent);
  const e: PlanEntry = { slots: [], state: m.u8(ent + 4), form: m.u8(ent + 7), counter: m.u8(ent + 8) };
  const gid = (v: number) => (v > -1 ? byMem.get(v)?.id ?? -1 : -1);
  // stabens pladser efter halen: mål/indehaver/budmærke bliver spillets (stabens id'er, writeSlots) – 0x83b6e0 sorterer pladserne, så efter +0x23
  // Kun de gamle stabspladser skal afkodes. Spillerpladserne læses altid fra hukommelsen.
  const staff = g.cmPlan?.[cid]?.s.filter((r) => r[0] !== 0xb).map(fromRow);
  const prev = staff && staffTailed(staff) ? new Map(staff.map((s) => [s.idx, s])) : null;
  for (let i = 0; i < NSLOT; i++) {
    const a = base + SLOT * i;
    const role = m.u8(a), idx = m.u8(a + 0x23);
    const was = role !== 0xb ? prev?.get(idx) : undefined;
    e.slots.push({ role, mask: m.u16(a + 1), b3: m.s32(a + 3), b7: m.s32(a + 7), bb: m.s32(a + 0xb),
      f: was ? was.f : role === 0xb ? gid(m.s32(a + 0xf)) : -1, s13: was ? was.s13 : role === 0xb ? gid(m.s32(a + 0x13)) : -1, s17: was ? was.s17 : m.s32(a + 0x17),
      day: m.s16(a + 0x1b), year: m.u16(a + 0x1d), idx, b24: m.u8(a + 0x24) });
  }
  return e;
}
function readSlots(S: SlMem, cid: number): void {
  storeEntry(S.g, cid, decodeSlots(S, cid));
}
/** parrene (SLM +0 efter spiller, +4 efter klub; +8/+0xc pladsen, +0x10/+0x14 antallet) og ROWS +0xb's tæller (antal computerklubber) */
function writePairs(S: SlMem): void {
  const { m, g, memOf, slm } = S;
  const pairs = (g.cmSlPairs ?? []).map(([p, c]) => [memOf.get(p) ?? -1, c] as [number, number]).filter(([p, c]) => p >= 0 && g.clubs[c]);
  const n = pairs.length, cap = Math.max(100, Math.ceil(n / 100) * 100 + 100);
  const A = 0x5d000000, B = 0x5d800000;
  m.w32(slm, A); m.w32(slm + 4, B); m.w32(slm + 8, cap); m.w32(slm + 0xc, cap); m.w32(slm + 0x10, n); m.w32(slm + 0x14, n);
  // blokkenes størrelse foran tabellerne (som heapAlloc, cmGen/x86.ts): 0x8423f0 gør dem 100 større med realloc 0x945667 (0x842586/0x84261f),
  // når de er fulde, og realloc kopierer kun de bytes, der står ved p − 4. Uden den kom tabellerne tomme tilbage, så alle parrene før det 101.
  // forsvandt – ved spilstarten (cap 100) halvdelen (200 mål, 100 par); målet uden par blev ikke pladsens indehaver ved købet (0x842080 i
  // 0x8c9720), og pladsen hang med klubbens egen spiller som mål (8/9: 19 af 79 mål, bl.a. Everton med £28m låst i to måneder)
  m.w32(A - 4, 8 * cap); m.w32(B - 4, 8 * cap);
  const byP = [...pairs].sort((x, y) => x[0] - y[0] || x[1] - y[1]), byC = [...pairs].sort((x, y) => x[1] - y[1] || x[0] - y[0]);
  byP.forEach(([p, c], i) => { m.w32(A + 8 * i, p); m.w32(A + 8 * i + 4, c); });
  byC.forEach(([p, c], i) => { m.w32(B + 8 * i, p); m.w32(B + 8 * i + 4, c); });
  const cnt = new Map<number, number>();
  for (const [p, c] of pairs) if (!isHumanClub(c)) cnt.set(p, (cnt.get(p) ?? 0) + 1);
  const rows = m.u32(G.ROWS);
  for (const [p, k] of cnt) { const a = rows + 79 * p + 0xb; m.w8(a, (m.u8(a) & 0xf0) | Math.min(15, k)); }
}
function readPairs(S: SlMem): void {
  const { m, byMem, slm } = S;
  const A = m.u32(slm), n = m.s32(slm + 0x10);
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) { const p = byMem.get(m.s32(A + 8 * i)); if (p) out.push([p.id, m.s32(A + 8 * i + 4)]); }
  S.g.cmSlPairs = out;
}

/** TRANSFER_MANAGER [0xde1f54]: +0 pegertabellen over buddene (indeks = spillets bud-id), +4 dens størrelse, +8 antallet; posterne (0x41 bytes) af
 *  spillets åbne bud og de lukkede, originalen endnu har i tabellen (GameState.cmTmKept). Som add_transfer_offer 0x8be300/remove_offer 0x8d0f60:
 *  +0x20 = indekset, alle bud på samme spiller deler rivallisten +0 (indeksene i den rækkefølge, de kom ind – her id-rækkefølgen), og spillerens
 *  +0x86e-byte: +0 bit 0 = et åbent bud (ryddes, når det sidste lukkes – samme test som get_offers_for_player 0x8c5cf0: ikke 2/3/4/0x10/0x14 og
 *  ikke 0xf med +0x2e ≥ 3), +1 = antallet i tabellen. Oraklets dagsbilleder 15/7–29/8: flaget og antallet stemmer for alle spillere. */
function writeOffers(S: SlMem): void {
  writeOfferRecs(S);
  writeFutFlags(S);
}
/** buddets TRANSFER_MANAGER-tilstand (+0x2c) i originalens tabel [0xde1f54] – −1: buddet står ikke i tabellen (lukket/menneske mod menneske) */
export function cmTmState(o: TransferOffer): number {
  const fut = o.status === 'accepted' && !!o.cmFut;   // add_future_transfer 0x8cb9a0: tilstand 0x13 (19), til skiftet 0x8cbbe0
  if (!fut && !['pending', 'negotiating', 'countered'].includes(o.status) || isHumanClub(o.buyer) && isHumanClub(o.seller)) return -1;
  // 0x8c2f50/0x8c3310: aftalt, venter på bekræftelse – menneskets køber 0xc (sælgeren har bekræftet), menneskets sælger 0xd (køberen har), Yes 0xe;
  // arbejdstilladelsen 0xa. can_club_bid_for_player 0x8ce990 afviser nye bud på spilleren i 0xa–0xe (før: tilstand 5 – Aston Villa bød på Kerr,
  // efter at FCK's køb var bekræftet, ejerens fund 25/7-01)
  const ct = o.cmTalks?.agreed ? o.cmTalks.state : -1;
  const conf = o.cmSell ? (o.cmSell.state === 2 ? 0xe : 0xd) : ct === 10 ? 0xa : ct === 5 ? 0xc : ct === 6 ? 0xe : 0;
  return fut ? 0x13 : conf && o.status === 'negotiating' ? conf : o.cmDelay ? 0x12 : o.status === 'pending' ? 0 : o.status === 'countered' ? (o.cmAi ? 1 : 2) : o.cmK ? (o.loan ? 8 : 7) : 5;   // lejen: 8 (0x8c6581) til spillerens beslutning
}
function writeOfferRecs(S: SlMem): void {
  const { m, g, memOf } = S;
  const tm = m.u32(0xde1f54);
  const n = g.nextId.offer + 1;
  m.w32(tm, OFFERS0); m.w32(tm + 4, n); m.w32(tm + 0x86e, T86E0);
  const recs: [number, number, number][] = [];
  const r8 = new Map<number, number>();   // rækkens +8 pr. hukommelses-id (writeOfferCount8)
  const on8 = (pm: number | undefined) => { if (pm !== undefined) r8.set(pm, (r8.get(pm) ?? 0) + 1); };
  const rec = (id: number, buyer: number, player: number, created: string, fee: number, loan: boolean, st: number, r: number, pub: number | undefined) => {
    const pm = memOf.get(player);
    if (pm === undefined || id >= n) return 0;
    if (ON_LIST_ST.has(st)) on8(pm);
    const a = OREC0 + 0x48 * recs.length;
    recs.push([id, pm, [2, 3, 4, 0x10, 0x14].includes(st) || (st === 0xf && r >= 3) ? 0 : 1]);
    m.w32(OFFERS0 + 4 * id, a);
    m.w32(a, 0); m.w32(a + 4, 0);
    m.w32(a + 8, buyer); m.w32(a + 0xc, pm); m.w8(a + 0x11, 0xb);
    const d = dayOf(created); m.w16(a + 0x12, d.day); m.w16(a + 0x14, d.year); m.w32(a + 0x16, leapY(d.year));
    m.w32(a + 0x1b, Math.round(fee * cmGbp(g, buyer))); m.w8(a + 0x1f, loan ? 1 : 0); m.w32(a + 0x20, id); m.w32(a + 0x24, -1); m.w32(a + 0x28, -1);
    m.w8(a + 0x2c, st); m.w8(a + 0x2d, pub ?? 0); m.w8(a + 0x2e, r);
    return a;
  };
  for (const o of g.offers) {
    const st = cmTmState(o);
    if (st < 0) continue;
    const GBP = cmGbp(g, o.buyer);   // buddets beløb: køberens penge (cmMoney.ts)
    const a = rec(o.id, o.buyer, o.player, o.created, o.fee, o.loan, st, o.cmR ?? 0, o.pub);
    if (!a) continue;
    // tilstand 5 med et kontrakttilbud på listen: menneskets tilbud (Offer Contract 0x4e4820 → 0x4cc490, svaret venter: cmTalks +0x10 = 1),
    // menneskets lejebud (cmLoanH, 0x8c0660) og computerens køber hos menneskets sælger (0x8c1e40, cmSellWait.k)
    if (st === 5 && (o.cmTalks?.state === 1 || o.cmLoanH || o.cmSellWait?.k)) on8(memOf.get(o.player));
    for (const [sp, t] of Object.entries(o.cmSwapTalks ?? {})) if (t.state !== 0 && t.state !== 4) on8(memOf.get(+sp));
    m.w32(a + 0x35, Math.round((o.lgFee ?? 0) * GBP)); m.w8(a + 0x39, o.lgApps ?? 10);
    m.w32(a + 0x3a, Math.round((o.intFee ?? 0) * GBP)); m.w8(a + 0x3e, o.intApps ?? 10); m.w8(a + 0x3f, o.sellOn ?? 0); m.w8(a + 0x40, o.months ?? 0);
  }
  for (const k of g.cmTmKept ?? []) rec(k.id, k.buyer, k.player, k.created, k.fee, !!k.loan, k.st, k.r, k.pub);
  m.w32(tm + 8, recs.length);
  writeOfferCount8(S, r8);
  // spillernes flag og rivallister (listen 0xe bytes: +0 antal, +2 hoved, +6 hale, +0xa iterator; knude: +0 data → id, +4 størrelse 4, +6 næste, +0xa forrige)
  recs.sort((x, y) => x[1] - y[1] || x[0] - y[0]);
  let L = RIV0;
  for (let i = 0; i < recs.length;) {
    let j = i, open = 0;
    while (j < recs.length && recs[j][1] === recs[i][1]) open |= recs[j++][2];
    const f = (T86E0 + 8 * recs[i][1]) >>> 0;
    m.w8(f, (m.u8(f) & 0xfe) | open); m.w8(f + 1, j - i);
    if (j - i > 1) {
      const list = L; L += 0xe;
      let prev = 0;
      for (let k = i; k < j; k++) {
        const node = L, data = L + 0xe; L += 0x14;
        m.w32(data, recs[k][0]);
        m.w32(node, data); m.w16(node + 4, 4); m.w32(node + 6, 0); m.w32(node + 0xa, prev);
        if (prev) m.w32(prev + 6, node); else m.w32(list + 2, node);
        prev = node;
        m.w32(m.u32(OFFERS0 + 4 * recs[k][0]), list);
      }
      m.w16(list, j - i); m.w32(list + 6, prev); m.w32(list + 0xa, 0);
    }
    i = j;
  }
}
/** TRANSFER_MANAGER-tilstande, hvor buddets kontrakttilbud står på CONTRACT_MANAGER's liste [[0xae1050]+0x34]: lagt på ved 0x8c1e40/0x8bed60
 *  (7, leje 8) og først fjernet med buddet (remove_offer 0x8d0f60 → 0x4cca70) eller ved afslag (0x8c28c0 → 0x4cca70: 0xf) – aftalt (+0x50 = 2:
 *  0xa–0xe, 0x12, 0x13) og lukket (0x8c6db0: +0x50 = 4 – 0x10, 0x14). Oraklet 1/9-01: alle 107 poster, 0 afvigelser mod tabellens tilstande. */
const ON_LIST_ST = new Set([7, 8, 0xa, 0xb, 0xc, 0xd, 0xe, 0x10, 0x12, 0x13, 0x14]);
const R8_DONE = new WeakMap<CmMem, Set<number>>();
/** rækkens +8 ([0xae2d0c] + 79·id + 8) = antallet af personens poster på kontrakttilbudslisten (add_contract_offer 0x4cc490 +1, 0x4cca70/
 *  0x4ccb30/0x4ccbf0/0x4ce4e0 −1). Spillet fører ikke listen i denne hukommelse – tallet tælles af det, der står på den: buddene (ON_LIST_ST og
 *  tilstand 5 med tilbud), CONTRACT_MANAGER's egne tilbud (cmContractManager.ts g.cmCm.off), stabsbuddene (cmStaffMoves med kontrakt),
 *  menneskets tilbud til stab (cmStaffOffers) og prøvetilbuddene (cmTrials, 0x4cc490(k, −1, −1, 0xb …)) */
function writeOfferCount8(S: SlMem, r8: Map<number, number>): void {
  const { m, g, memOf } = S;
  const on8 = (pm: number | undefined) => { if (pm !== undefined) r8.set(pm, (r8.get(pm) ?? 0) + 1); };
  const smi = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
  for (const [pid] of g.cmCm?.off ?? []) on8(memOf.get(pid));
  for (const t of g.cmTrials ?? []) on8(memOf.get(t.pid));
  if (smi) {
    for (const mv of g.cmStaffMoves ?? []) if (mv.k) on8(smi(mv.s));
    for (const o of g.cmStaffOffers ?? []) on8(smi(o.staff));
  }
  const rows = m.u32(0xae2d0c);
  const done = R8_DONE.get(m) ?? new Set<number>();
  for (const id of done) if (!r8.has(id)) m.w8(rows + 79 * id + 8, 0);
  for (const [id, k] of r8) m.w8(rows + 79 * id + 8, Math.min(k, 0xff));
  R8_DONE.set(m, new Set(r8.keys()));
}
/** (hastighed, 5/12) det, writeOfferRecs læser af spillet – dagens tilbudskørsler (cmSlOfferInline) skriver buddene igen kun, når det er ændret */
function offersSig(g: GameState): string {
  let s = `${g.nextId.offer}|`;
  for (const o of g.offers) s += `${o.id},${o.status},${o.buyer},${o.seller},${o.player},${o.created},${o.fee},${o.loan ? 1 : 0},${o.cmFut ? 1 : 0},${o.cmTalks?.agreed ? 1 : 0},${o.cmTalks?.state},${o.cmSell?.state ?? '-'},${o.cmDelay ? 1 : 0},${o.cmAi ? 1 : 0},${o.cmK ? 1 : 0},${o.cmR},${o.pub},${o.lgFee},${o.lgApps},${o.intFee},${o.intApps},${o.sellOn},${o.months};`;
  s += '|';
  for (const k of g.cmTmKept ?? []) s += `${k.id},${k.buyer},${k.player},${k.created},${k.fee},${k.loan ? 1 : 0},${k.st},${k.r},${k.pub};`;
  return s;
}
function writeFutFlags(S: SlMem, lazy = false): void {
  const { m, memOf } = S;
  // 0x8cb9a0 (0x8cbb34): et aftalt fremtidigt skifte – spillerens +0x86e-byte |= 0x10 (get_future_transfer 0x8cca10; ønskelisterne springer ham over)
  const futFree = new Set<number>();
  for (const o of S.g.offers) if (o.cmAi && o.status === 'accepted' && o.cmFut && !o.seller) futFree.add(o.player);
  // (hastighed, 5/12) spillerne med hukommelsespost og adressen én gang pr. hukommelse (dagens tilbudskørsler skriver flagene før hver kørsel)
  const W = S.M.W.players;
  let fu = S.fut;
  if (!fu || fu.n !== W.length) {
    const ps: Player[] = [], fs: number[] = [];
    for (const [p] of W) { const pm = memOf.get(p.id); if (pm === undefined) continue; ps.push(p); fs.push((T86E0 + 8 * pm) >>> 0); }
    // (hastighed 10/12) spillerne ordnet efter siden, flaget står på (pg[side − p0] .. pg[side − p0 + 1]) – den dovne synk tager én side ad gangen
    const ord = ps.map((_, i) => i).sort((a, b) => (fs[a] >>> 12) - (fs[b] >>> 12) || a - b);
    const p0 = ps.length ? fs[ord[0]] >>> 12 : 0, p1 = ps.length ? fs[ord[ord.length - 1]] >>> 12 : -1;
    const pg = new Int32Array(p1 - p0 + 2);
    for (const i of ord) pg[(fs[i] >>> 12) - p0 + 1]++;
    for (let k = 1; k < pg.length; k++) pg[k] += pg[k - 1];
    fu = S.fut = { n: W.length, ps: ord.map((i) => ps[i]), f: Int32Array.from(ord.map((i) => fs[i])), p0, p1, pg };
  }
  const { ps, f: fa, p0, p1, pg } = fu;
  const anyFree = futFree.size > 0;
  const sync = (lo: number, hi: number): void => {
    for (let i = lo; i < hi; i++) {
      const p = ps[i], f = fa[i] >>> 0, b = m.u8(f);
      if (p.contract?.futureClub || (anyFree && !p.club && futFree.has(p.id))) { if (!(b & 0x10)) m.w8(f, b | 0x10); } else if (b & 0x10) m.w8(f, b & ~0x10);
    }
  };
  if (lazy && FUT_LAZY && p1 >= p0) { (m as SparseMem).lazySync(p0, p1, (p) => { FUT_PAGES.lazy++; sync(pg[p - p0], pg[p - p0 + 1]); }); FUT_PAGES.all += p1 - p0 + 1; }
  else sync(0, ps.length);
}
const FUT_LAZY = ENV.CM_SL_FUT_LAZY !== '0';
/** tællere (prototype): sider synket dovent under kørslerne / sider i alt */
export const FUT_PAGES = { lazy: 0, all: 0 };

/** 0x6e6340's dommer J = arg6, ellers klub+0xcf (0x6e6406–0x6e642e): hans ikke-spillerpost J+0x69 (managerblokken – hukommelsens bytes) og Loyalty
 *  J+0x59 (0x6e7b09) – pr. hukommelse og person */
interface JInf { np: number[] | null; j59: number }
const JINF_NONE: JInf = { np: null, j59: 10 };
function jInf(S: SlMem, J: number): JInf {
  if (!J) return JINF_NONE;
  const M = (S.jinf ??= new Map());
  let v = M.get(J);
  if (v) return v;
  const m = S.m, np = m.u32(J + 0x69);
  if (!np) v = JINF_NONE;
  else { const b = new Array<number>(0x48); for (let k = 0; k < 0x48; k++) b[k] = m.u8(np + k); v = { np: b, j59: s8(m.u8(J + 0x59)) }; }
  M.set(J, v);
  return v;
}
/** arg6's person i spillet (0x547840/0x547810(staff, arg6): hans uvenner/yndlinge +0x28../+0x1c.. – Staff.cmRel) og ankomstdato +0x3e/+0x40
 *  (0x6e678d: kom spilleren til klubben efter ham og inden for et år) – null = intet arg6 */
interface A6Inf { st: Staff | null; joined: Day }
function a6Inf(S: SlMem, a6: number): A6Inf | null {
  if (!a6) return null;
  const M = (S.a6inf ??= new Map());
  let v = M.get(a6);
  if (v) return v;
  if (!S.memStaff) {
    const R = new Map<number, Staff>(), smi = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
    if (smi) for (const s of Object.values(S.g.staff)) { const id = smi(s.id); if (id !== undefined) R.set(id, s); }
    S.memStaff = R;
  }
  const m = S.m;
  v = { st: S.memStaff.get(m.s32(a6)) ?? null, joined: { day: m.s16(a6 + 0x3e), year: m.u16(a6 + 0x40) } };
  M.set(a6, v);
  return v;
}

/** 0x6e6340 (staff, positionsflag, flag, klub, tærskel, manager) på spillets data (planScore.ts – som cmSquadPlanGame.ts' kald). Dommeren
 *  (0x6e86d0, 0x5407e0, managerblokkens ikke-spillerpost og +0x59) er arg6 – i 0x840d80 vurderingsmanden [esp+0x18] (manageren eller en træner/
 *  spejder med bedre Judging), ellers klubbens manager; bedømmelsen 0x6e86d0 og det sete omdømme 0x5407e0 regnes på hukommelsen (frøet [0xdd7120]
 *  + hukommelsens id'er – før spillets id'er og altid klubbens manager, og repSeen = omdømmet · 50) */
function planValue(S: SlMem, st: number, mask: number, flags: number, clubAdr: number, thr: number, a6 = 0): number {
  const { m } = S;
  const mid = m.s32(st);
  const p = S.byMem.get(mid);
  if (!p) return -10000;
  const cid = clubAdr ? m.s32(clubAdr) : 0;
  PV_STATS.n++;
  if (PV_LOG.on) { const v = planValueX(S, st, mask, flags, clubAdr, thr, a6, p, cid); const nm = (s: { first: string; last: string } | null | undefined) => (s ? `${s.first} ${s.last}`.trim() : '?'), a6s = a6 ? a6Inf(S, a6)?.st : null;
    PV_LOG.on(`${S.g.date.slice(0, 10)}|${nm(p)}|${clubAdr ? S.g.clubs[cid]?.name ?? '?' : '-'}|${mask & 0xffff}|${flags}|${thr}|${a6 ? nm(a6s) : '-'}|${v}`); return v; }
  return planValueX(S, st, mask, flags, clubAdr, thr, a6, p, cid);
}
/** diagnose (dq-05e): hvert planValue-kald (dato, hukommelsens id'er) – fnreplay ours --pvlog */
export const PV_LOG: { on: ((s: string) => void) | null } = { on: null };
function planValueX(S: SlMem, st: number, mask: number, flags: number, clubAdr: number, thr: number, a6: number, p: Player, cid: number): number {
  const { g, m } = S;
  const mid = m.s32(st);
  const J = a6 ? a6 : clubAdr ? m.u32(clubAdr + 0xcf) : 0;
  const JI = jInf(S, J), A6 = a6Inf(S, a6);
  if (!PVPAIR) {
    const club = g.clubs[cid];
    return planValue0(S, st, mask, flags, clubAdr, thr, p, cid, club, p.loan ? p.loan.from : p.club, J, JI, A6);
  }
  // (hastighed, runde 11) spillerens og klubbens faste dele bygges én gang for hukommelsens levetid (spillets data står stille fra buildSlMem
  // til finishSl) og sættes ind i én genbrugt PlanInput; kun positionen/flagene/tærsklen, transferlisten og kontraktens bytes (hukommelsen)
  // læses hvert kald. CM_SL_PVPAIR=0: den gamle vej (planValue0 hver gang); CM_SL_PVCHECK=1: begge, sammenlignet.
  const pb = (S.pbase ??= new Array(Math.max(0, m.s32(G.STAFF_COUNT)) + 64).fill(undefined)), cb = (S.cbase ??= new Array(8192).fill(undefined));
  const B = pb[mid] ?? playerBase(S, p, mid), CB = (cid >= 0 ? cb[cid] : undefined) ?? clubBase(S, cid), club = CB.club;
  const R = rdOf(g, B, p, CB.ctx);
  const i = PI;
  i.id = B.id; i.real = B.real; i.age = B.age; i.joined = B.joined; i.rec = B.rec;
  i.pos = mask & 0xffff; i.flags = flags; i.thr = thr;
  i.hasClub = !!clubAdr; i.atClub = B.pClub === cid; i.stHasClub = B.pClub > 0; i.sameNationClub = !!club && B.pClubNation === CB.nation;
  i.today = B.today; i.yearAgo = B.yearAgo; i.nationRep = B.nationRep; i.british = B.british; i.caps = B.caps; i.b56 = B.b56;
  i.langDiff = !!CB.lang && !!B.pLang && CB.lang !== B.pLang; i.lang = planLanguage(g, p, cid);
  i.nationOfClub = !!club && (B.nation === CB.nation || B.nation2 === CB.nation);
  i.clubRep = CB.clubRep; i.stClubRep = B.stClubRep; i.listed = !!p.listed; i.daysNoClub = B.daysNoClub; i.league69 = CB.league69;
  i.mgrJoined = A6 ? A6.joined : null;
  if (JI.np) {
    const mg = MG_IN; mg.np = JI.np;
    const r = mg.rel, rl = B.rel, o = A6 ? A6.st : null;
    r.d30 = relHas(rl, DIS_CLUB, cid); r.d60 = relHas(rl, FAV_CLUB, cid); r.m840 = dislikesPerson(o, B.id); r.m810 = favoursPerson(o, B.id);
    // 0x6e7ae7–0x6e7b13: spillerens +0x5b/+0x59 (hukommelsens personpost) og dommerens +0x59
    mg.b59 = s8(m.u8(st + 0x59)); mg.b5b = s8(m.u8(st + 0x5b)); mg.j59 = JI.j59;
    i.mgr = mg;
  } else i.mgr = MG_NONE;
  const d = R.data;
  d.contractClubIsOwn = B.pClub === cid ? OWN_T : OWN_F;
  JUDGE.p = p; JUDGE.S = S; JUDGE.J = J; JUDGE.st = st; JUDGE.club = clubAdr;
  d.repSeen = s16(seenRep_5407e0(S.c, st, J, 0));                                   // 0x6e6440: [esp+0x24]
  const k = B.cc ? contractForClub_4cf5f0(S.c, st, clubAdr) : 0;
  if (k) {
    const c = R.con;
    c.b3d = s8(m.u8(k + 0x3d)); c.b3e = s8(m.u8(k + 0x3e)); c.b3f = s8(m.u8(k + 0x3f)); c.b44 = s8(m.u8(k + 0x44)); c.b45 = m.u32(k + 0x45); c.b4f = m.u8(k + 0x4f);
    d.contract = c;
  } else d.contract = null;
  i.data = d;
  i.posRec = B.posRec; i.nat = B.nat;
  const v = planScore(i);
  if (PVCHECK) {
    const w = planValue0(S, st, mask, flags, clubAdr, thr, p, cid, g.clubs[cid], p.loan ? p.loan.from : p.club, J, JI, A6);
    if (v !== w) { PV_STATS.bad++; if (PV_STATS.bad < 20) console.log(`planValue afviger: ${p.id} klub ${cid} maske ${mask} flag ${flags} tærskel ${thr}: ${v} mod ${w}`); }
  }
  return v;
}
const PVPAIR = ENV.CM_SL_PVPAIR !== '0';
/** diagnose (dq-05d): CM_SL_PVGEN=cmp sammenligner planValue med den oversatte 0x6e6340 på samme hukommelse; =gen bruger den oversatte */
const PVGEN = ENV.CM_SL_PVGEN ?? '';
export const PVGEN_STATS = { n: 0, bad: 0 };
const PVCHECK = ENV.CM_SL_PVCHECK === '1';
/** målinger: planValue-kald, nye (spiller, klub)-par og afvigelser (CM_SL_PVCHECK) */
export const PV_STATS: { n: number; miss: number; bad: number; judge?: (p: Player, kind: number, hint: number, v: number) => void } = { n: 0, miss: 0, bad: 0 };
type PlanIn = Parameters<typeof planScore>[0];
type PlanD = PlanIn['data'];
/** spillerens faste dele (planValue, runde 11) */
interface PlBase {
  id: number; nation: number; nation2: number | undefined; rel: number[] | undefined;
  real: boolean; age: number; joined: Day; rec: number[]; today: Day; yearAgo: Day; nationRep: number; british: boolean; caps: number; b56: number;
  pClub: number; pClubNation: number; stClubRep: number; daysNoClub: number; pLang: ReturnType<typeof nationLanguage>; langs: ReturnType<typeof playerLanguages>;
  cc: boolean;
  /** recPositions(rec) og naturalPositions (planScore regner dem ellers hvert kald) */
  posRec: PositionRecord; nat: number;
  /** 0x62ed70 (skaden) – regnes først, når planScore spørger (undefined = ikke regnet) */
  injV: { w28: number; w2c: number } | null | undefined;
  /** RoleData pr. kontekstvariant (cm sand/falsk; leagueAvg i posten) med de dovne dele gemt */
  rdC: RdMemo | null; rdN: RdMemo | null;
}
interface RdMemo { la: number | undefined; data: PlanD; con: { b3d: number; b3e: number; b3f: number; b44: number; b45: number; b4f: number } }
type PickCtx = NonNullable<ReturnType<typeof aiPickCtx>>;
interface ClBase { club: GameState['clubs'][number] | undefined; nation: number | undefined; ctx: PickCtx; lang: ReturnType<typeof nationLanguage> | null; clubRep: number; league69: number | null }
const MG_NONE: ManagerBlockIn = { np: null, j59: 10, b59: 10, b5b: 10, rel: { d30: false, d60: false, m840: false, m810: false } };
const MG_IN: ManagerBlockIn = { np: null, j59: 10, b59: 10, b5b: 10, rel: { d30: false, d60: false, m840: false, m810: false } };
const D0: Day = { day: 0, year: 0 };
/** den genbrugte PlanInput – alle felter fra start (fast form) */
const PI: PlanIn = { id: 0, real: false, age: 0, joined: D0, rec: [], pos: 0, flags: 0, thr: -1, hasClub: false, atClub: false, stHasClub: false, sameNationClub: false,
  mgrJoined: null, today: D0, yearAgo: D0, nationRep: 0, british: false, caps: 0, b56: 0, langDiff: false, lang: 0, nationOfClub: false, clubRep: 0, stClubRep: 0,
  listed: false, daysNoClub: 0, league69: null, mgr: MG_NONE, data: null as unknown as PlanD, posRec: undefined, nat: undefined };
/** den aktuelle vurderings dommer: 0x6e86d0(J, staff, klub, art, hint) på hukommelsen (cmValue.ts) */
/** 0x6e6a29–0x6e6a64: potentialets hint 25·snit + 25·PA kun, når spillerens kontrakt 0x4cf5a0 hører til den vurderende klub (a4) – ellers 50·snit.
 *  (roleDataOf's '!p.loan' gælder kun egne spillere; ønskelisternes kandidater fra andre klubbe fik før PA-hintet.) */
const OWN_T = () => true, OWN_F = () => false;
const JUDGE = { p: null as Player | null, S: null as SlMem | null, J: 0, st: 0, club: 0 };
// (hukommelse) de genbrugte inddata peger på forrige spils data (PlanD's load-lukning holder spillet) – alle felter skrives før hver brug
onGameSwitch(() => { PI.data = null as unknown as PlanD; PI.rec = []; PI.mgr = MG_NONE; PI.mgrJoined = null; MG_IN.np = null; JUDGE.p = null; JUDGE.S = null; });
const judgeCur = (kind: 1 | 2, hint: number) => {
  const v = s16(judge_6e86d0(JUDGE.S!.c, JUDGE.J, JUDGE.st, JUDGE.club, kind, hint));
  if (PV_STATS.judge) PV_STATS.judge(JUDGE.p!, kind, hint, v);
  return v;
};
function playerBase(S: SlMem, p: Player, mid: number): PlBase {
  const bases = S.pbase!;
  let B = bases[mid];
  if (B) return B;
  const { g } = S;
  S.cache ??= { ctx: new Map(), rec: new Map(), day: null, pl: new Map(), cl: new Map(), rd: new Map() };
  const C = S.cache;
  const D = (C.day ??= { today: dayOf(g.date), yearAgo: dayOf(`${+g.date.slice(0, 4) - 1}${g.date.slice(4)}`) });
  let PL = C.pl.get(p.id);
  if (!PL) { PL = { joined: dayOf(staffJoined(p) ?? g.date), age: ageOn(p.dob, g.date), pLang: nationLanguage(g, p.nation), langs: playerLanguages(g, p) }; C.pl.set(p.id, PL); }
  let rec = C.rec.get(p.id);
  if (!rec) { rec = playerRecord(p); C.rec.set(p.id, rec); }
  const pClub = p.loan ? p.loan.from : p.club;
  const posRec = recPositions(rec);
  // 0x6e85c5 "ægte" = staff-id < [0xae2364]: 0x7abac0's regens har den pensioneredes post og er ægte (cmGenerated) – før 23/11 !p.regen, så
  // klubløse regens fik −30 og ingen form-/karakterblokke, og næsten ingen klub skrev under med dem (K7c: 1/17/12 mod oraklets 8/84/50)
  B = {
    id: p.id, nation: p.nation, nation2: p.cmNation2, rel: p.cmRel,
    real: !cmGenerated(g, p), age: PL.age, joined: PL.joined, rec, today: D.today, yearAgo: D.yearAgo,
    nationRep: nationRepMem(g, p.nation), british: BRITISH.has(g.nations[p.nation]?.code ?? ''), caps: p.caps, b56: sh(p, 'adaptability'),
    pClub, pClubNation: g.clubs[pClub]?.nation ?? -1, stClubRep: clubRepMem(g, pClub), daysNoClub: pClub ? 0 : Math.max(0, dayNum(g.date) - dayNum(staffJoined(p) ?? g.date)),
    pLang: PL.pLang, langs: PL.langs, cc: !!p.cmContract, injV: undefined, rdC: null, rdN: null, posRec, nat: naturalPositions(posRec),
  };
  bases[mid] = B;
  return B;
}
function clubBase(S: SlMem, cid: number): ClBase {
  const cb = S.cbase!;
  let B = cid >= 0 ? cb[cid] : undefined;
  if (B) return B;
  const { g } = S;
  const club = g.clubs[cid];
  S.cache ??= { ctx: new Map(), rec: new Map(), day: null, pl: new Map(), cl: new Map(), rd: new Map() };
  const C = S.cache;
  let ctxPick = club ? C.ctx.get(cid) : null;
  if (club && ctxPick === undefined) { ctxPick = aiPickCtx(cid) ?? {}; C.ctx.set(cid, ctxPick); }
  ctxPick ??= {};
  B = { club, nation: club?.nation, ctx: ctxPick as PickCtx, lang: club ? nationLanguage(g, club.nation) : null,
    clubRep: club ? clubRepMem(g, cid) : 0, league69: club ? clubDivRep(g, cid) : null };
  if (cid >= 0) cb[cid] = B;
  return B;
}
/** RoleData (roleDataOf) for spilleren i kontekstens variant – dommeren (judge) er klubbens og sættes pr. kald (JUDGE) */
function rdOf(g: GameState, B: PlBase, p: Player, ctx: PickCtx): RdMemo {
  const cm = !!ctx.cm, la = ctx.leagueAvg;
  let R = cm ? B.rdC : B.rdN;
  if (R && R.la === la) return R;
  const rd = roleDataOf(p, ctx, B.age);
  let form: number | undefined, load: number | undefined, hist: ReturnType<typeof rd.history> | undefined, histDone = false;
  const data: PlanD = {
    ...rd, contract: null,
    injury: () => {
      if (B.injV === undefined) { const inj = cmFitRead(g).injury(p); B.injV = inj ? { w28: inj.w28, w2c: inj.w2c } : null; }
      return B.injV;
    },
    form: () => (form ??= rd.form()),
    load: () => (load ??= rd.load()),
    history: () => { if (!histDone) { hist = rd.history(); histDone = true; } return hist!; },
    judge: judgeCur,
  };
  R = { la, data, con: { b3d: 0, b3e: 0, b3f: 0, b44: 0, b45: 0, b4f: 0 } };
  if (cm) B.rdC = R; else B.rdN = R;
  return R;
}
function planValue0(S: SlMem, st: number, mask: number, flags: number, clubAdr: number, thr: number, p: Player, cid: number, club: GameState['clubs'][number] | undefined, pClub: number, J: number, JI: JInf, A6: A6Inf | null): number {
  const { g, m } = S;
  const fit = cmFitRead(g);
  S.cache ??= { ctx: new Map(), rec: new Map(), day: null, pl: new Map(), cl: new Map(), rd: new Map() };
  const C = S.cache;
  // (hastighed) dagens, spillerens og klubbens faste dele gemt for dagens hukommelse (spillets data ændres ikke i ønskelisternes dag –
  // kontraktens bytes læses af hukommelsen hver gang)
  const D = (C.day ??= { today: dayOf(g.date), yearAgo: dayOf(`${+g.date.slice(0, 4) - 1}${g.date.slice(4)}`) });
  const today = D.today, yearAgo = D.yearAgo;
  let P = C.pl.get(p.id);
  if (!P) { P = { joined: dayOf(staffJoined(p) ?? g.date), age: ageOn(p.dob, g.date), pLang: nationLanguage(g, p.nation), langs: playerLanguages(g, p) }; C.pl.set(p.id, P); }
  const joined = P.joined;
  let ctxPick = club ? C.ctx.get(cid) : null;
  if (club && ctxPick === undefined) { ctxPick = aiPickCtx(cid) ?? {}; C.ctx.set(cid, ctxPick); }
  ctxPick ??= {};
  const age = P.age;
  const rdKey = `${cid}|${p.id}`;
  let d = C.rd.get(rdKey);
  if (!d) { d = roleDataOf(p, ctxPick, age); C.rd.set(rdKey, d); }
  const k = contractForClub_4cf5f0(S.c, st, clubAdr);
  const cc = p.cmContract;
  const inj = fit.injury(p);
  let CL = C.cl.get(cid);
  if (!CL) { CL = { lang: club ? nationLanguage(g, club.nation) : null, mg: club ? planManager(g, cid) : null, np: club ? managerNp(g, cid) : null }; C.cl.set(cid, CL); }
  const clubLang = CL.lang, pLang = P.pLang;
  const o = A6 ? A6.st : null;
  const np = JI.np;
  const mgr: ManagerBlockIn = np ? { np, j59: JI.j59, b59: s8(m.u8(st + 0x59)), b5b: s8(m.u8(st + 0x5b)), rel: { d30: dislikesClub(p, cid), d60: favoursClub(p, cid), m840: dislikesPerson(o, p.id), m810: favoursPerson(o, p.id) } }
    : { np: null, j59: 10, b59: 10, b5b: 10, rel: { d30: false, d60: false, m840: false, m810: false } };
  let rec = S.cache.rec.get(p.id);
  if (!rec) { rec = playerRecord(p); S.cache.rec.set(p.id, rec); }
  return planScore({
    id: p.id, real: !cmGenerated(g, p), age, joined, rec, pos: mask & 0xffff, flags, thr,
    hasClub: !!clubAdr, atClub: pClub === cid, stHasClub: pClub > 0, sameNationClub: !!club && (g.clubs[pClub]?.nation ?? -1) === club.nation,
    mgrJoined: A6 ? A6.joined : null, today, yearAgo,
    nationRep: nationRepMem(g, p.nation), british: BRITISH.has(g.nations[p.nation]?.code ?? ''), caps: p.caps, b56: sh(p, 'adaptability'),
    langDiff: !!clubLang && !!pLang && clubLang !== pLang, lang: planLanguage(g, p, cid),
    nationOfClub: !!club && (p.nation === club.nation || p.cmNation2 === club.nation),
    clubRep: club ? clubRepMem(g, cid) : 0, stClubRep: clubRepMem(g, pClub), listed: !!p.listed, daysNoClub: pClub ? 0 : Math.max(0, dayNum(g.date) - dayNum(staffJoined(p) ?? g.date)),
    league69: club ? clubDivRep(g, cid) : null, mgr,
    data: { ...d, contractClubIsOwn: pClub === cid ? OWN_T : OWN_F, repSeen: s16(seenRep_5407e0(S.c, st, J, 0)), judge: (kind: 1 | 2, hint: number) => s16(judge_6e86d0(S.c, J, st, clubAdr, kind, hint)), contract: k && cc ? { b3d: s8(m.u8(k + 0x3d)), b3e: s8(m.u8(k + 0x3e)), b3f: s8(m.u8(k + 0x3f)), b44: s8(m.u8(k + 0x44)), b45: m.u32(k + 0x45), b4f: m.u8(k + 0x4f) } : null,
      injury: () => (inj ? { w28: inj.w28, w2c: inj.w2c } : null) },
  });
}

/** de adresser, hukommelsens c.call svarer på (adapterne ovenfor og buildWantMem's) – de oversatte versioner springes over. (0x846920,
 *  0x844780 og 0x8cca10 står IKKE her: buildWantMem's gren for dem tager ikke this – kaldt fra de oversatte funktioner (thiscall) blev
 *  argumenterne forskudt én plads, og 0x846920 gav 0 for alle kandidater, så 0x83f3a0 aldrig fandt et mål.) */
const ADAPTED = new Set([0x8d0590, 0x600a50, 0x6e6340, 0x62ed70, 0x8c7950, 0x8d0040, 0x8ced40, 0x8be300, 0x8bed60, 0x4cda70, 0x85fc50, 0x68d1f0, 0x66f4e0, 0x4d9460,
  0x58d710, 0x4cc490, 0x4cd230, 0x4cd6d0, 0x587220, 0x754740, 0x6181d0, 0x5fea50, 0x5a8f60, 0x5cc7d0, 0x690890, 0x8c1f80, 0x8c2060, 0x4cc9e0,
  0x5a0590, 0x4b02e0, 0x4a4850, 0x8cf470, 0x8cf0e0, 0x8c61e0, 0x549c90, 0x944cff, 0x90d130, 0x944c9f, 0x5e8290]);
const SHARED_ON = ENV.CM_SL_SHARED !== '0';
/** (process.env er langsom pr. opslag – læst én gang) */
const LAZYV = ENV.CM_SL_LAZYVALUES !== '0', TOUCHBIDS = ENV.CM_SL_TOUCHBIDS === '1';
/** de oversatte funktioner kører på delt processortilstand (x86.ts SHARED) – uden nye X86 og argumentlister pr. kald */
export function shared<T>(f: () => T, S?: SlMem): T {
  const was = SHARED.on, wasS = ACTIVE, wasM = FASTHOST.m;
  if (S) ACTIVE = S;
  SHARED.on = SHARED_ON;
  if (FAST_ON) { ensureFast(); FASTHOST.m = ACTIVE ? ACTIVE.m : null; }
  try { return f(); } finally { SHARED.on = was; ACTIVE = wasS; FASTHOST.m = wasM; }
}
/** (hastighed, runde 12) adapterne for de hyppigste kald fra de oversatte funktioner direkte (x86.ts FASTHOST) – samme svar som kæden
 *  genCtx → base.call → buildSlMem's/buildSlWantMem's switch: 0x600a50 (menneskets klub, 5 argumenter), 0x5a0590 (klubbens økonomipost, this +
 *  klubben), 0x4b02e0 (ligaopgøret, 2 argumenter). CM_SL_FASTHOST=0: kæden */
const FAST_ON = ENV.CM_SL_FASTHOST !== '0';
let fastDone = false;
function ensureFast(): void {
  if (fastDone) return;
  fastDone = true;
  // 0x600a50(klub, ignorér ferie, …): andet argument med – (klub, 0, …) er 0 på ferie (0x83b6e0/0x83f3a0/0x84a020: menneskets klub byder som en
  // computerklub). Før blev det tabt, og ferieklubben fik aldrig budgetter (+7) eller mål
  FASTHOST.f.set(0x600a50, (R) => (humanClub_600a50(ACTIVE!.M.c, R.m.u32(R.esp >>> 0), R.m.s32((R.esp + 4) >>> 0)) ? 1 : 0));
  FASTHOST.f.set(0x5a0590, (R) => getClubFinance_5a0590(ACTIVE!.M.c, R.m.s32(R.esp >>> 0)));
  // (hastighed, 29/11) rene blade (cmGen/fast_84b6f0.ts): datosammenligningerne 0x456740/0x4a7f20, aldersgruppen 0x867d30, 0x544670
  if (ENV.CM_GEN_FAST !== '0') {
    FASTHOST.f.set(0x456740, host_456740); FASTHOST.f.set(0x4a7f20, host_4a7f20);
    FASTHOST.f.set(0x867d30, host_867d30); FASTHOST.f.set(0x544670, host_544670);
  }
  // (hastighed, 4/12) 0x69d1b0(staff, klub, manager, job) fra 0x83f3a0's stabsgren (0x840127): samme svar for samme argumenter inden for én klubs
  // 0x83b6e0-kørsel (ingen ansættelser/fyringer undervejs) – klubbens pladser med samme job (fx 7 spejderpladser) vurderer de samme personer.
  // Første opslag kører den oversatte som før (callSlow); CM_SL_69MEMO=0: altid den oversatte
  if (MEMO69) FASTHOST.f.set(0x69d1b0, host_69d1b0);
  FASTHOST.f.set(0x83f3a0, host_83f3a0);
  FASTHOST.f.set(0x4b02e0, (R) => { const m = R.m, sp = R.esp >>> 0; return leagueClash(ACTIVE!.M.env(), m.s32(m.s32(sp)), m.s32(m.s32(sp + 4))); });
}
const MEMO69 = ENV.CM_SL_69MEMO !== '0';
const CV69 = { n: 4, thisEcx: false, calleeClean: true };
/** nøgle (staff, klub, manager, job) → svaret; ryddes før og efter hver klubs 0x83b6e0 (afterPlan) */
const MEMO_69 = new Map<string, number>();
let memo69On = false;
/** 0x69fc60(this, staff) (kandidat til et managerjob – kun læser): samme svar inden for én klubs 0x83b6e0-kørsel (samme ryddeskop som MEMO_69) */
const MEMO_FC = new Map<number, number>();
let MEMO_FC_SM = 0;
function call69fc60(c: CmCtx, sm: number, st: number): number {
  if (!memo69On || sm !== MEMO_FC_SM) return slCall(c, 0x69fc60, sm, st);
  let v = MEMO_FC.get(st);
  if (v === undefined) { v = slCall(c, 0x69fc60, sm, st); MEMO_FC.set(st, v); }
  return v;
}
function host_69d1b0(R: X86): number {
  const m = R.m, sp = R.esp >>> 0;
  const key = memo69On ? `${m.u32(sp)},${m.u32(sp + 4)},${m.u32(sp + 8)},${m.u32(sp + 12)}` : '';
  if (memo69On) { const v = MEMO_69.get(key); if (v !== undefined) return v; }
  const esp = R.esp;
  R.callSlow(0x69d1b0, CV69);
  const r = R.eax | 0;
  R.esp = esp;
  if (memo69On) MEMO_69.set(key, r);
  return r;
}
// ---------------------------------------------------------------- 0x83f3a0's kandidatløkke: den hurtige frasortering (0x83fa25–0x83fed2)
// Kandidaterne i positionslisten afvises af en række billige tjek, før 0x840d80 regner (~22.000 pr. klub). De samme tjek her i TS, i samme
// rækkefølge og uden sidevirkninger (ingen rand): en afvist kandidat springer til 0x840a81 (næste); alle andre – og hvor noget er usikkert
// (stab, menneskets klub) – kører de oversatte instruktioner som før. Kun hastighed: resultatet er det samme.
let ACTIVE: SlMem | null = null;
const rowB = (m: CmMem, id: number) => m.u8((m.u32(G.ROWS) + 79 * id + 0xb) >>> 0);
function pairFound(m: CmMem, slm: number, id: number, club: number): boolean {
  const A = m.u32(slm), n = m.s32(slm + 0x10);
  let lo = 0, hi = n - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1, a = A + 8 * mid, a0 = m.s32(a), a1 = m.s32(a + 4);
    const d = a0 !== id ? a0 - id : club === -1 || a1 === -1 ? 0 : a1 - club;
    if (d === 0) return true;
    if (d < 0) lo = mid + 1; else hi = mid - 1;
  }
  return false;
}
/** målinger: frasorteringens grunde (indeks = rækkefølgen i fastReject) */
export const FR_STATS: Record<number, number> = {};
export const FR_LAST = { k: -1 };
const rz = (k: number) => { FR_STATS[k] = (FR_STATS[k] ?? 0) + 1; return 0; };
const rj = (k: number) => { FR_STATS[k] = (FR_STATS[k] ?? 0) + 1; FR_LAST.k = k; if (FR_DIAG.rej) FR_DIAG.rej(k, FR_DIAG.st); return 0x840a81; };
/** (fejlsøgning) frasorteringens afvisninger og vurderinger pr. kandidat (staff-adressen) – kun med CM_SL_SKIP=0 ses alle */
export const FR_DIAG: { st: number; club: number; m?: CmMem; rej?: (k: number, st: number) => void; ev?: (st: number, score: number, thr: number, lim: number) => void } = { st: 0, club: 0 };
/** 0x83fa25 for kandidaterne i, i+1, …: en afvist kandidat går videre som 0x840a81 → 0x83fa1a ([esp+0x40] + 1 mod antallet [esp+0x8c];
 *  edx = [esp+0x90], ecx = i) uden at køre de oversatte instruktioner og springene imellem; listens slutning → 0x840a99 (som 0x840a93).
 *  Kaldene i frasorteringen (slCall – nye processortilstande) får stakken under 0x83f3a0's (før lå den ved `top`, oven i 0x83f3a0's egen
 *  ramme: argumenterne og de gemte registre blev overskrevet – uden følger, da 0x83f3a0 ikke læser dem igen, men skrøbeligt). */
function fastReject(R: X86): number { return stackBelow(R, fastRejectLoop); }
/** (exact-phase --port 83f3a0, kun værktøj) 0x83f3a0's frasortering (PC_HOOK 0x83fa25) på en hukommelse uden spillets objekter: den bruger kun
 *  S.c, S.m, S.slm (og S.frDay som cache). null: krogen og ACTIVE fjernes igen. */
export function slFastRejectTest(S: Pick<SlMem, 'c' | 'm' | 'slm'> | null): void {
  ACTIVE = S as SlMem | null;
  if (S) PC_HOOK[0x83fa25] = fastReject; else delete PC_HOOK[0x83fa25];
}
function fastRejectLoop(R: X86): number {
  const m = R.m;
  const fc = FRHOIST && ACTIVE ? frCtx(R, ACTIVE) : null;
  for (;;) {
    const np = fc ? fastReject1(R, fc) : fastReject0(R);
    if (np === 0x8400da && fc && fc.flag && INLOOP) {
      // (runde 13) vurderingen 0x8400da–0x840153 her: 0x840d80 og grænserne [esp+0x68] / [esp+0x58] − 10000 – afvist → næste kandidat uden at
      // forlade løkken; ellers videre i de oversatte instruktioner ved 0x840159 med registrene som efter 0x840153
      const r = evalInLoop(R, fc);
      if (r !== 0x840a81) return r;
    } else if (np !== 0x840a81) return np;
    const esp = R.esp >>> 0;
    R.eax = m.u32(esp + 0x40) | 0;                                           // 840a81: mov eax, [esp + 0x40]
    R.ecx = m.u32(esp + 0x8c) | 0;                                           // 840a85: mov ecx, [esp + 0x8c]
    R.eax = R.incdec(R.eax >>> 0, 1, 32) | 0;                                // 840a8c: inc eax
    R.sub(R.eax >>> 0, R.ecx >>> 0, 32);                                     // 840a8d: cmp eax, ecx
    m.w32(esp + 0x40, R.eax >>> 0);                                          // 840a8f: mov [esp + 0x40], eax
    if (!R.cL) return 0x840a99;                                              // 840a93: jl 0x83fa1a
    // (hastighed, runde 12) de næste kandidater, der under alle omstændigheder afvises uden sidevirkninger (frSkip), springes over: indekset
    // sættes til den sidste af dem, og løkkens egne instruktioner (840a81–840a93) kører for den – registre, flag og [esp+0x40] som før
    if (fc && SKIP && !fc.human && fc.flag) {
      const L = m.u32(esp + 0x90) >>> 0, n = R.ecx | 0, i0 = R.eax | 0;
      let j = i0;
      if (fc.day && NEXT) j = skipRun(R, m, fc, L, n, j);
      else while (j < n && frSkip(m, fc, L, j, R)) j++;
      if (j > i0) {
        m.w32(esp + 0x40, (j - 1) >>> 0);
        R.eax = m.u32(esp + 0x40) | 0;
        R.ecx = m.u32(esp + 0x8c) | 0;
        R.eax = R.incdec(R.eax >>> 0, 1, 32) | 0;
        R.sub(R.eax >>> 0, R.ecx >>> 0, 32);
        m.w32(esp + 0x40, R.eax >>> 0);
        if (!R.cL) return 0x840a99;
      }
    }
    R.edx = m.u32(esp + 0x90) | 0;                                           // 83fa1a: mov edx, [esp + 0x90]
    R.ecx = m.u32(esp + 0x40) | 0;                                           // 83fa21: mov ecx, [esp + 0x40]
  }
}
/** CM_SL_INLOOP=0: vurderingen i de oversatte instruktioner (0x8400da) */
const SB = { esp: 0 };
const INLOOP = ENV.CM_SL_INLOOP !== '0';
/** (hastighed, 25/11) evalInLoop's kald af 0x840d80 uden en lukning pr. kandidat: argumenterne i et genbrugt objekt */
const EV = { c: null as CmCtx | null, self: 0, club: 0, st: 0, slot: 0, out: 0, thr: 0 };
const evRun = (): number => value_840d80_any(EV.c!, EV.self, EV.club, EV.st, EV.slot, EV.out, EV.thr, 1);
onGameSwitch(() => { EV.c = null; });
/** 0x8400e2–0x840153 (flag ≠ 0): 0x840d80(klub, staff = esi, plads, &[esp+0x2c], [esp+0x58], 1) med this = [esp+0x10]; [esp+0x18/0x1c] = svaret
 *  (cdq); [esp+0x2c] < [esp+0x68] eller < [esp+0x58] − 10000 → 0x840a81, ellers 0x840159 (ecx = [esp+0x2c], eax = [esp+0x58] − 10000) */
function evalInLoop(R: X86, f: FrCtx): number {
  const m = R.m, esp = f.esp, c = ACTIVE!.c;
  const thr = m.s32(esp + 0x58), st = R.esi >>> 0, self = m.u32(esp + 0x10);
  // stakken som ved det oversatte kald (push ×6, call med den falske returadresse) og de kaldte funktioners rammer samme sted (top = esp − 0x20
  // som X86.shared) – de oversatte, 0x840d80 kalder, kan læse ikke-initialiserede lokale variabler
  m.w32(esp - 4, 1); m.w32(esp - 8, thr >>> 0); m.w32(esp - 12, esp + 0x2c); m.w32(esp - 16, f.slot); m.w32(esp - 20, st); m.w32(esp - 24, f.club); m.w32(esp - 28, FAKE_RET);
  SB.esp = esp + 0x20;
  EV.c = c; EV.self = self; EV.club = f.club; EV.st = st; EV.slot = f.slot; EV.out = esp + 0x2c; EV.thr = thr;
  const r = stackBelow(SB as X86, evRun);
  const o = m.s32(esp + 0x2c), hi = r < 0 ? -1 : 0;
  m.w32(esp + 0x18, r >>> 0); m.w32(esp + 0x1c, hi >>> 0);
  if (FR_DIAG.ev) FR_DIAG.ev(st, o, m.s32(esp + 0x68), (thr - 10000) | 0);
  if (o < m.s32(esp + 0x68)) return 0x840a81;
  const lim = (thr - 10000) | 0;
  if (o < lim) return 0x840a81;
  R.eax = lim; R.ecx = o; R.edx = hi;
  R.sub(o >>> 0, lim >>> 0, 32);                                             // 840151: cmp ecx, eax (flagene som efter instruktionen)
  return 0x840159;
}
/** CM_SL_SKIP=0: ingen spring (hver kandidat gennem fastReject1) */
const SKIP = ENV.CM_SL_SKIP !== '0';
/** kandidat j afvises af fastReject1 uden sidevirkninger (ikke menneskets klub, flag ≠ 0): ungdomspladsen og alder > 23 (rj 8 – eller en af de
 *  tidligere afvisninger 0–7), eller ikke-lejepladsen med pladsens +7 < kandidatens værdi · 1,3 (rj 9 – eller 0–8). Kun personer med id under
 *  grænsen og ikke pladsens egen indehaver (de går den normale vej). Læser de samme bytes som fastReject1 (personpostens side og listen).
 *  (Runde 13, `FRDAY`) desuden personens faste afvisninger for dagens hukommelse (frBits: rj 2–5/7 og rj 14) og – når ingen af de
 *  sidevirkningsfulde veje imellem kan nås (leje → rz 103, 0x8cca10's flag → rz 104, [esp+0x84], id-prøven, indenlandsk → vurdering) –
 *  rj 18 (0x53d980 pr. land, frKnows) og rj 21. CM_SL_SKIPCHECK=1: hver af de nye afvisninger også gennem fastReject1 (skal afvise uden rand). */
function frSkip(m: CmMem, f: FrCtx, L: number, j: number, R: X86): boolean {
  const entry = (L + 12 * j) >>> 0;
  const id = m.s32(entry);
  if (id < 0 || id >= f.cnt16) return false;
  const st = (f.staff + 0x6e * id) >>> 0;
  if (st === f.self) return false;
  if (!(f.b24 & 1) && f.slot7 < m.s32(entry + 8) * 1.3) return true;
  if ((f.b24 & 0x1e) === 0xa && s8(m.u8(st + 0x18)) > 0x17) return true;
  const D = f.day;
  if (!D) return false;
  const b = D.bits[id] || frBits(D, m, f, id, st);
  if (b & B_REJ) return SKIPCHECK ? skipCheck(R, f, L, j) : true;
  if (f.b24 & 1 || f.e84) return false;
  if (f.kk !== 0 && ((id + f.idClub) | 0) % f.kk === 0) return false;
  if (m.u8((f.tm86e + 8 * id) >>> 0) & 0x10) return false;
  const cn = f.cn;
  if (!cn || cn === D.pn[id] || b & B_B22 || D.scn[id] === cn) return false;
  const g2 = f.b24 & 0x1e;
  if ((b & B_PRE18 && frKnows(D, f, id, st)) || b & (g2 === 0xa || g2 === 0xc ? B_R21Y : B_R21)) return SKIPCHECK ? skipCheck(R, f, L, j) : true;
  return false;
}
/** (runde 13) frasorteringens faste dele pr. person i dagens hukommelse – bygget, første gang personen er kandidat (`S.frDay`; ny SlMem = ny
 *  dag). Læser kun personpostens, spillerpostens og kontraktens bytes, som ingen skriver, mens ønskelisterne kører (kontrol: CM_SL_SKIPCHECK=1). */
interface FrDay { bits: Uint8Array; pn: Int32Array; scn: Int32Array; kn: Map<number, Uint8Array>; dY: number; dD: number; sorted: Map<number, boolean>; cls: Map<number, Map<number, ListCls>>; ids: Map<number, Int32Array> }
const B_DONE = 1, B_REJ = 2, B_B22 = 4, B_PRE18 = 8, B_R21Y = 16, B_R21 = 32;
const FRDAY = ENV.CM_SL_FRDAY !== '0';
const SKIPCHECK = ENV.CM_SL_SKIPCHECK === '1';
export const SKIP_STATS = { n: 0, bad: 0, tail: 0 };
function frDayOf(S: SlMem, m: CmMem): FrDay | null {
  if (!FRDAY || !FRPORT) return null;
  let D = S.frDay;
  if (!D) {
    const n = Math.max(0, m.s32(G.STAFF_COUNT));
    const d = subDays_54c8e0(m, G.TODAY, 200);
    D = { bits: new Uint8Array(n), pn: new Int32Array(n), scn: new Int32Array(n), kn: new Map(), dY: d.y, dD: d.d, sorted: new Map(), cls: new Map(), ids: new Map() };
    S.frDay = D;
  }
  return D;
}
/** rj 2–5/7 (posten), rj 14 (kontrakten udløber, 0x544520) → B_REJ; ellers rj 18/21's dele, landet og klubbens land */
function frBits(D: FrDay, m: CmMem, f: FrCtx, id: number, st: number): number {
  let b = B_DONE;
  const b3d = m.u8(st + 0x3d), b28 = m.u8(st + 0x28), rec = m.u32(st + 0x61), pn = m.u32(st + 0x1a);
  if (b3d === 5 || b28 === 5 || b3d !== 0xb || !rec || (pn && m.s32(pn) === f.x9cf)) b |= B_REJ;
  else {
    const sc = m.u32(st + 0x39);
    if (sc) {
      const y = m.u16(st + 0x40), dd = m.s16(st + 0x3e);
      if (D.dY < y || (D.dY === y && D.dD < dd)) {
        const id0 = m.s32(st), ix0 = id0 < f.cnt ? m.s32((f.rows + 79 * id0) >>> 0) : -1;
        const k = ix0 < 0 ? 0 : (f.cmArr + 80 * ix0) >>> 0;
        // ([0xae1080], som 0x544520 skriver, bevares – bitsene kan regnes, før kandidaten nås)
        if (k && (m.u8(k + 0x4f) & 0xf0) !== 0x70 && !m.u32(k + 0x45)) { const sv = m.u32(0xae1080); if (!contractFlag_5445x0(ACTIVE!.c, st, 0, 9)) b |= B_REJ; m.w32(0xae1080, sv); }
      }
    }
    const age = s8(m.u8(st + 0x18)), rd = m.s16(rec + 0xd);
    if (age < 0x17 && rd < 0xcb2) b |= B_PRE18;
    if (rd < 0x6d6) b |= B_R21Y;
    if (rd < 0xabe) b |= B_R21;
    if (m.u8(st + 0x22)) b |= B_B22;
    D.pn[id] = pn | 0; D.scn[id] = sc ? m.u32(sc + 0x53) | 0 : 0;
  }
  D.bits[id] = b;
  return b;
}
/** 0x53d980(staff, klubbens land, 1) pr. land og person for dagen */
function frKnows(D: FrDay, f: FrCtx, id: number, st: number): boolean {
  let a = D.kn.get(f.cn);
  if (!a) { a = new Uint8Array(D.bits.length); D.kn.set(f.cn, a); }
  const v = a[id];
  if (v) return v === 1;
  const r = !!knowsNation_53d980(ACTIVE!.c, st, f.cn, 1);
  a[id] = r ? 1 : 2;
  return r;
}
/** CM_SL_TAIL=0: ingen spring til listens slutning */
const TAIL = { on: ENV.CM_SL_TAIL !== '0' };
/** positionslisten L (n poster à 12 bytes) er stigende i +8 – én gang pr. liste og dag (listerne skrives kun af buildPositionLists) */
function listSorted(D: FrDay, m: CmMem, L: number, n: number): boolean {
  const k = L * 65536 + n;
  let v = D.sorted.get(k);
  if (v === undefined || SKIPCHECK) {
    v = true;
    let prev = m.s32(L + 8);
    for (let i = 1; i < n && v; i++) { const x = m.s32(L + 12 * i + 8); if (x < prev) v = false; prev = x; }
    D.sorted.set(k, v);
  }
  return v;
}
const NEXT = ENV.CM_SL_NEXT !== '0';
/** CM_SL_JUMP=0: ingen spring over rækker af klasse 1 (runde 14) */
const JUMP = ENV.CM_SL_JUMP !== '0';
/** (runde 13) positionslistens klasser pr. (liste, land, pladsgruppe) for dagen – regnet første gang posten nås:
 *  1 = altid afvist uden sidevirkninger (frBits B_REJ, id over grænsen, ungdomspladsen og alder > 23), 2 = afvist af rj 18/21, medmindre
 *  passagen er en lejeplads/[esp+0x84] eller kandidaten rammes af id-prøven eller 0x8cca10's flag (de tjekkes hver gang), 3 = den normale vej */
/** (runde 14) nx[j] > j: posterne j..nx[j]−1 har alle klasse 1 (sat, når en række af dem er gennemløbet fra j) */
interface ListCls { cls: Uint8Array; ids: Int32Array; nx: Int32Array }
function listCls(D: FrDay, m: CmMem, f: FrCtx, L: number, n: number): ListCls {
  const g2 = f.b24 & 0x1e, v = g2 === 0xa ? 2 : g2 === 0xc ? 1 : 0;
  const k1 = f.cn * 4 + v;
  let A = D.cls.get(k1);
  if (!A) { A = new Map(); D.cls.set(k1, A); }
  let C = A.get(L);
  if (!C || C.cls.length !== n) {
    let ids = D.ids.get(L);
    if (!ids || ids.length !== n) { ids = new Int32Array(n); for (let i = 0; i < n; i++) ids[i] = m.s32(L + 12 * i); D.ids.set(L, ids); }
    C = { cls: new Uint8Array(n), ids, nx: new Int32Array(n) };
    A.set(L, C);
  }
  return C;
}
function clsOf(D: FrDay, m: CmMem, f: FrCtx, L: number, i: number): number {
  const id = m.s32(L + 12 * i);
  if (id < 0) return 3;
  if (id >= f.cnt16) return 1;
  const st = (f.staff + 0x6e * id) >>> 0;
  const b = D.bits[id] || frBits(D, m, f, id, st);
  if (b & B_REJ) return 1;
  const g2 = f.b24 & 0x1e;
  if (g2 === 0xa && s8(m.u8(st + 0x18)) > 0x17) return 1;
  const cn = f.cn;
  if (!cn || cn === D.pn[id] || b & B_B22 || D.scn[id] === cn) return 3;
  if ((b & B_PRE18 && frKnows(D, f, id, st)) || b & (g2 === 0xa || g2 === 0xc ? B_R21Y : B_R21)) return 2;
  return 3;
}
/** de afviste kandidater fra j: listens hale efter rj 9 (stigende +8, binær søgning) og klasserne 1/2 → den første kandidat, der skal den normale
 *  vej (eller n) */
function skipRun(R: X86, m: CmMem, f: FrCtx, L: number, n: number, j: number): number {
  const D = f.day!;
  let end = n;
  if (TAIL.on && !(f.b24 & 1) && listSorted(D, m, L, n)) {
    // den første post med pladsens +7 < værdien · 1,3 (alle derefter afvises af rj 9 – eller rj 0/1)
    let lo = j, hi = n;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (f.slot7 < m.s32(L + 12 * mid + 8) * 1.3) hi = mid; else lo = mid + 1; }
    end = lo;
  }
  const LC = listCls(D, m, f, L, n), C = LC.cls, ids = LC.ids, nx = LC.nx;
  const two = !(f.b24 & 1) && !f.e84, kk = f.kk, idc = f.idClub, tm = f.tm86e;
  // (runde 14) rækker af klasse 1 springes over med nx (samme afvisninger – klasserne afhænger ikke af pladsen, kun af listen, landet og gruppen)
  let run = -1;
  while (j < end) {
    if (JUMP && !SKIPCHECK) {
      const x = nx[j];
      if (x > j) { if (run < 0) run = j; j = x; continue; }
    }
    let k = C[j];
    if (!k) { k = clsOf(D, m, f, L, j); C[j] = k; }
    if (k === 1) { if (SKIPCHECK) nextCheck(R, f, L, j); if (run < 0) run = j; j++; continue; }
    if (run >= 0) { nx[run] = j; run = -1; }
    if (k === 2 && two) {
      const id = ids[j];
      if (!(kk !== 0 && ((id + idc) | 0) % kk === 0) && !(m.u8((tm + 8 * id) >>> 0) & 0x10)) { if (SKIPCHECK) nextCheck(R, f, L, j); j++; continue; }
    }
    return j;                                                                 // den normale vej (frSkip ville også svare nej)
  }
  if (run >= 0 && j > run) nx[run] = j;
  if (end < n && SKIPCHECK) tailCheck(m, f, L, end, n);
  return n;
}
/** CM_SL_SKIPCHECK: en sprunget kandidat afvises af fastReject1 (rj 0/1 uden at køre den) */
function nextCheck(R: X86, f: FrCtx, L: number, i: number): void {
  const id = R.m.s32(L + 12 * i);
  if (id >= f.cnt16 || (f.staff + 0x6e * id) >>> 0 === f.self) { SKIP_STATS.tail++; return; }
  skipCheck(R, f, L, i);
}
/** CM_SL_SKIPCHECK: alle de sprungne kandidater j..n−1 afvises af rj 0/1/9 */
function tailCheck(m: CmMem, f: FrCtx, L: number, j: number, n: number): void {
  for (let i = j; i < n; i++) {
    const e = (L + 12 * i) >>> 0, id = m.s32(e), st = (f.staff + 0x6e * id) >>> 0;
    SKIP_STATS.tail++;
    if (st === f.self || id >= f.cnt16 || f.slot7 < m.s32(e + 8) * 1.3) continue;
    if (SKIP_STATS.bad++ < 10) console.log(`listens hale afviger: ${id} på ${i}`);
  }
}
/** CM_SL_SKIPCHECK: kandidat j gennem fastReject1 – den skal afvise (0x840a81) uden at trække et tilfældigt tal */
function skipCheck(R: X86, f: FrCtx, L: number, j: number): true {
  const m = R.m, c = ACTIVE!.c, esp = f.esp;
  const sv = [R.ecx, R.edx, R.esi, m.u32(esp + 0x24), m.u32(esp + 0x34), m.u32(0xae1080)];
  const rnd = c.rand;
  let drew = false;
  c.rand = (n: number) => { drew = true; return rnd(n); };
  R.ecx = j; R.edx = L | 0;
  const dSet = f.dSet;
  const np = fastReject1(R, f);
  f.dSet = dSet;
  c.rand = rnd;
  [R.ecx, R.edx, R.esi] = sv;
  m.w32(esp + 0x24, sv[3]); m.w32(esp + 0x34, sv[4]); m.w32(0xae1080, sv[5]);
  SKIP_STATS.n++;
  if (np !== 0x840a81 || drew) { if (SKIP_STATS.bad++ < 10) console.log(`frSkip afviger: kandidat ${m.s32(L + 12 * j)} → ${np.toString(16)} rand ${drew}`); }
  return true;
}
/** (hastighed, 14/11) frasorteringens kald i TS i stedet for de oversatte instruktioner (CM_SL_FRPORT=0: de oversatte): 0x53d980/0x5407e0 fra
 *  cmValue.ts, 0x544520/0x544590 og 0x84b180 her – kontrol: cm-sl-bench.ts mod CM_SL_FRPORT=0 */
const FRPORT = ENV.CM_SL_FRPORT !== '0';
/** 0x53d740 i TS (cmValue.ts; CM_SL_53D740=0: den oversatte) – CM_SL_53D740=check: begge, sammenlignet */
const EU_MODE = ENV.CM_SL_53D740 ?? '1';
export const EU_STATS = { n: 0, bad: 0 };
function eu53d740(c: CmCtx, st: number, cn: number): number {
  if (EU_MODE === '0') return slCall(c, 0x53d740, 0, st, cn);
  const v = euCitizen_53d740(c.m, st, cn);
  if (EU_MODE === 'check') { EU_STATS.n++; const w = slCall(c, 0x53d740, 0, st, cn); if ((w & 0xff ? 1 : 0) !== v && EU_STATS.bad++ < 10) console.log(`0x53d740 afviger: ${v} mod ${w}`); }
  return v;
}
/** 0x84b180 (staff, hans klub, klub): må han spille i klubben – britisk klub (+0x76 = 0xe) og ikke landets/EU-borger (0x53d740, oversat) uden
 *  +0x24/+0x22: 0; ellers 0x8c7950 (arbejdstilladelsen – adapteren). Kun al bruges. */
function permitOk_84b180(c: CmCtx, st: number, club: number): number {
  const m = c.m;
  const nat = m.u32(st + 0x1a);
  if (!nat) return 0;
  const cn = m.u32(club + 0x53);
  if (m.u8(cn + 0x76) !== 0xe || nat === cn || m.u32(st + 0x1e) === cn || eu53d740(c, st, cn)) return 1;
  if (!m.u32(st + 0x24) && !m.u8(st + 0x22)) return 0;
  return c.call(0x8c7950, m.u32(0xde1f54), st, cn, 0, 0, 0);
}
/** 0x84b180 = 0 uden at nå 0x8c7950: uden nation, eller britisk klub og hverken landets eller EU-borger og uden +0x24/+0x22 */
function permitFails(c: CmCtx, st: number, club: number): boolean {
  const m = c.m;
  const nat = m.u32(st + 0x1a);
  if (!nat) return true;
  const cn = m.u32(club + 0x53);
  if (m.u8(cn + 0x76) !== 0xe || nat === cn || m.u32(st + 0x1e) === cn || m.u32(st + 0x24) || m.u8(st + 0x22)) return false;
  return !eu53d740(c, st, cn);
}
function fastReject0(R: X86): number {
  const S = ACTIVE;
  if (!S) return 0;
  const m = R.m, c = S.c;
  const L = R.edx >>> 0, i = R.ecx | 0, entry = (L + 12 * i) >>> 0;
  const id = m.s32(entry), st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  const ebp = R.ebp >>> 0, slot = m.u32(ebp + 8), club = m.u32(ebp + 0xc);
  if (st === m.u32(ebp + 0x10)) return rj(0);
  if (id >= m.s32(G.STAFF_COUNT) - 16) return rj(1);
  if (m.u8(st + 0x3d) === 5 || m.u8(st + 0x28) === 5) return rj(2);
  const flag = m.u32((R.esp + 0x14) >>> 0);
  // flag 0 (stabens pladser): staffSlot (0x83fa7c–0x840058 i TS)
  if (!flag) return staffSlot(R, S, st, entry, slot, club);
  if (m.u32(st + 0x69)) {
    // stab (ikke-spillerpost): 0x83fa83 0x69fc60 → afvis; ellers som de andre. (hastighed, 14/11) Med +0x3d ≠ 0xb afvises han under alle
    // omstændigheder ved 0x83fb1e, så 0x69fc60 (som kun læser – fejlboksen 0x69fcc0 går til adapterne) springes over.
    if (humanClub_600a50(c, club)) return rz(102);
    if (m.u8(st + 0x3d) !== 0xb) return rj(3);
    const sm = m.u32(0xb67a44);
    if (sm && call69fc60(c, sm, st) & 0xff) return rj(22);
  } else if (humanClub_600a50(c, club)) return rz(102);
  if (m.u8(st + 0x3d) !== 0xb) return rj(3);
  if (m.u32(st + 0x24) && m.u8(st + 0x28) === 5) return rj(4);
  if (!m.u32(st + 0x61)) return rj(5);
  if ((rowB(m, id) & 0x30) === 0x10) return rj(6);
  const nat = m.u32(st + 0x1a);
  if (nat && m.s32(nat) === m.s32(0x9cf458)) return rj(7);
  const b24 = m.u8(slot + 0x24);
  if ((b24 & 0x1e) === 0xa && s8(m.u8(st + 0x18)) > 0x17) return rj(8);
  if (!(b24 & 1)) { if (m.s32(slot + 7) < m.s32(entry + 8) * 1.3) return rj(9); }
  else if (!(m.u32(st + 0x39) && m.s32(entry + 8) <= 0)) { if (!(FRPORT ? contractFlag_5445x0(c, st, 0, 2) : slCall(c, 0x544590, 0, st, 0))) return rj(10); }
  // 0x83fc56
  if (m.u32(st + 0x39) === club) return rj(11);
  const k = getContract(m, st);
  if ((k ? (m.u32(G.CLUBS) + 0x245 * m.s32(k + 4)) >>> 0 : 0) === club) return rj(12);
  if ((rowB(m, id) & 0xf) >= 0xa) return rj(13);
  let k34 = 0;
  if (m.u32(st + 0x39)) {
    const d = subDays_54c8e0(m, G.TODAY, 200);
    const y = m.u16(st + 0x40), dd = m.s16(st + 0x3e);
    if (d.y < y || (d.y === y && d.d < dd)) {
      k34 = k;                                                               // 0x83fd2a: [esp+0x34] = kontrakten
      if (k && (m.u8(k + 0x4f) & 0xf0) !== 0x70 && !m.u32(k + 0x45) && !(FRPORT ? contractFlag_5445x0(c, st, 0, 9) : slCall(c, 0x544520, 0, st, 0))) return rj(14);
    }
  }
  // 0x83fd57: allerede på klubbens liste (bsearch 0x757ea0)
  if ((rowB(m, id) & 0xf) && m.u32(m.u32((R.esp + 0x10) >>> 0)) && pairFound(m, S.slm, id, club ? m.s32(club) : -1)) return rj(15);
  // 0x84b180 arbejdstilladelsen (oversat)
  if (!((FRPORT ? permitOk_84b180(c, st, club) : slCall(c, 0x84b180, 0, st, m.u32(st + 0x39), club)) & 0xff)) return rj(16);
  // 0x8c7560(staff, klub, 1): britisk klub (land +0x76 = 0xe) og ikke EU-borger (0x53d740) → kun pladsernes grupper 1/2/3
  const cn0 = club ? m.u32(club + 0x53) : 0;
  if (cn0 && m.u8(cn0 + 0x76) === 0xe && !eu53d740(c, st, 0)) { const gr = b24 & 0x1e; if (gr !== 2 && gr !== 4 && gr !== 6) return rj(17); }
  if (b24 & 1) return rz(103);                                                     // leje (0x8d0040 …) – oversat
  // 0x8cca10: et aftalt fremtidigt skifte (TRANSFER_MANAGER +0x86e's flag 0x10) – kun da oversat
  if (m.u8((m.u32(m.u32(0xde1f54) + 0x86e) + 8 * id) >>> 0) & 0x10) return rz(104);
  // ---- herfra ingen vej tilbage (rand): afvis (0x840a81) eller vurdér (0x8400da med esi = staff og de lokale variabler sat som i koden)
  const esp = R.esp >>> 0;
  const EVAL = () => { FR_STATS[200] = (FR_STATS[200] ?? 0) + 1; R.esi = st | 0; m.w32(esp + 0x24, entry); m.w32(esp + 0x34, k34); if (k) m.w32(0xae1080, k); return 0x8400da; };
  if (m.u32(esp + 0x84)) return EVAL();
  const idsum = (id + m.s32(club)) | 0, kk = s16(m.u16(esp + 0x28));
  if (kk !== 0 && idsum % kk === 0) return EVAL();
  const cn = m.u32(club + 0x53), pn = m.u32(st + 0x1a), sc = m.u32(st + 0x39), rec = m.u32(st + 0x61);
  if (cn === pn || m.u8(st + 0x22) || (sc && m.u32(sc + 0x53) === cn)) {
    // 0x840060 (indenlandsk eller landsholdsspiller)
    if (b24 & 1 || !rec || m.s16(rec + 9) >= 0xcb2 || (sc && m.s16(sc + 0x80) >= 0xcb2) || s8(m.u8(st + 0x18)) >= 0x14) return EVAL();
    const mg = m.u32(club + 0xcf), np = mg ? m.u32(mg + 0x69) : 0;
    const d = np ? 0x19 - s8(m.u8(np + 0x22)) : 15;
    return idsum % d !== 0 ? rj(99) : EVAL();
  }
  if (s8(m.u8(st + 0x18)) < 0x17 && (FRPORT ? knowsNation_53d980(c, st, cn, 1) : slCall(c, 0x53d980, 0, st, cn, 1)) && rec && m.s16(rec + 0xd) < 0xcb2) return rj(18);
  if (cn && pn && m.u8(cn + 0x75) !== m.u8(pn + 0x75)) {
    const cr = m.s16(club + 0x80);
    if (cr < 0xabe) return rj(19);
    let same = false;
    if (sc) { const scn = m.u32(sc + 0x53); same = !scn || m.u8(scn + 0x75) === m.u8(cn + 0x75); }
    if (!same && cr < 0x109a && m.u8(cn + 0x85) < 0xc) return rj(20);
  }
  const g2 = b24 & 0x1e, youth = g2 === 0xa || g2 === 0xc;
  if (m.s16(rec + 0xd) < (youth ? 0x6d6 : 0xabe)) return rj(21);
  const v = s16(FRPORT ? seenRep_5407e0(c, st, m.u32(club + 0xcf), 0) : slCall(c, 0x5407e0, 0, st, m.u32(club + 0xcf), 0));
  const r = c.rand(2000) + (youth ? 0xabe : 0xcb2);
  return v >= r ? EVAL() : rj(98);
}
/** (hastighed, runde 11) det, der er det samme for alle kandidater i ét gennemløb af fastRejectLoop (klubben, pladsen, 0x83f3a0's lokale
 *  variabler og de globale): en afvisning skriver kun [0xae1080] (0x5445x0) og 0x54c8e0's skrabeplads (samme værdi hver gang) – ingen af
 *  dem læses her. 0x54c8e0 kaldes først, når en kandidat når den (som før). CM_SL_FRHOIST=0: fastReject0 for hver kandidat. */
interface FrCtx {
  ebp: number; esp: number; slot: number; club: number; self: number; staff: number; cnt16: number; flag: number; human: boolean; x9cf: number;
  b24: number; slot7: number; clubs: number; rows: number; cmArr: number; cnt: number; list10: number; clubId: number; cn0: number; brit: boolean; tm86e: number;
  e84: number; kk: number; idClub: number; cn: number; mgc: number; dNp: number; cr: number; cn75: number; cn85: number;
  dSet: boolean; dY: number; dD: number;
  /** dagens hukommelse som SparseMem (readPage) – ellers null */
  sp: SparseMem | null;
  /** (runde 13) personernes faste dele for dagen (frSkip) */
  day: FrDay | null;
}
const FRHOIST = ENV.CM_SL_FRHOIST !== '0';
const FC: FrCtx = { ebp: 0, esp: 0, slot: 0, club: 0, self: 0, staff: 0, cnt16: 0, flag: 0, human: false, x9cf: 0, b24: 0, slot7: 0, clubs: 0, rows: 0, cmArr: 0, cnt: 0, list10: 0,
  clubId: 0, cn0: 0, brit: false, tm86e: 0, e84: 0, kk: 0, idClub: 0, cn: 0, mgc: 0, dNp: 0, cr: 0, cn75: 0, cn85: 0, dSet: false, dY: 0, dD: 0, sp: null, day: null };
// (hukommelse) dagens hukommelse (og under den spillets varige) – skrives igen ved hvert frCtx
onGameSwitch(() => { FC.sp = null; FC.day = null; keyMemForget(); askingForget(); FR_DIAG.m = undefined; });
function frCtx(R: X86, S: SlMem): FrCtx {
  const m = R.m, c = S.c, f = FC;
  const ebp = R.ebp >>> 0, esp = R.esp >>> 0;
  f.ebp = ebp; f.esp = esp;
  f.slot = m.u32(ebp + 8); f.club = m.u32(ebp + 0xc); f.self = m.u32(ebp + 0x10);
  f.staff = m.u32(G.STAFF); f.cnt16 = m.s32(G.STAFF_COUNT) - 16;
  f.flag = m.u32((esp + 0x14) >>> 0);
  const club = f.club;
  f.human = humanClub_600a50(c, club);
  f.x9cf = m.s32(0x9cf458);
  f.b24 = m.u8(f.slot + 0x24); f.slot7 = m.s32(f.slot + 7);
  f.clubs = m.u32(G.CLUBS); f.rows = m.u32(G.ROWS); f.cmArr = m.u32(m.u32(G.CM)); f.cnt = m.s32(G.STAFF_COUNT);
  f.list10 = m.u32(m.u32((esp + 0x10) >>> 0));
  f.clubId = club ? m.s32(club) : -1;
  f.cn0 = club ? m.u32(club + 0x53) : 0;
  f.brit = !!f.cn0 && m.u8(f.cn0 + 0x76) === 0xe;
  f.tm86e = m.u32(m.u32(0xde1f54) + 0x86e);
  f.e84 = m.u32(esp + 0x84); f.kk = s16(m.u16(esp + 0x28));
  f.idClub = m.s32(club);
  f.cn = m.u32(club + 0x53);
  f.mgc = m.u32(club + 0xcf);
  const np = f.mgc ? m.u32(f.mgc + 0x69) : 0;
  f.dNp = np ? 0x19 - s8(m.u8(np + 0x22)) : 15;
  f.cr = m.s16(club + 0x80);
  f.cn75 = f.cn ? m.u8(f.cn + 0x75) : 0; f.cn85 = f.cn ? m.u8(f.cn + 0x85) : 0;
  f.dSet = false;
  f.sp = m instanceof SparseMem ? m : null;
  f.day = frDayOf(S, m);
  return f;
}
const pg32 = (pg: Uint8Array, o: number) => (pg[o] | (pg[o + 1] << 8) | (pg[o + 2] << 16) | (pg[o + 3] << 24)) >>> 0;
/** fastReject0 med gennemløbets faste dele (FrCtx) – samme tjek i samme rækkefølge */
function fastReject1(R: X86, f: FrCtx): number {
  const S = ACTIVE!;
  const m = R.m, c = S.c;
  const L = R.edx >>> 0, i = R.ecx | 0, entry = (L + 12 * i) >>> 0;
  const id = m.s32(entry), st = (f.staff + 0x6e * id) >>> 0;
  const slot = f.slot, club = f.club;
  FR_DIAG.st = st; FR_DIAG.club = club; FR_DIAG.m = m;
  if (st === f.self) return rj(0);
  if (id >= f.cnt16) return rj(1);
  // (hastighed) personpostens bytes direkte fra siden, når posten ligger på én side (som m.u8/m.u32 læser – ingen skriver i posten undervejs)
  const so = st & 0xfff;
  if (!f.sp || so + 0x6e > 0x1000) return fastReject1m(R, f, S, m, c, entry, id, st);
  const pg = f.sp.readPage(st);
  const b3d = pg[so + 0x3d], b28 = pg[so + 0x28];
  if (b3d === 5 || b28 === 5) return rj(2);
  if (!f.flag) return staffSlot(R, S, st, entry, slot, club);
  if (pg32(pg, so + 0x69)) {
    if (f.human) return rz(102);
    if (b3d !== 0xb) return rj(3);
    const sm = m.u32(0xb67a44);
    if (sm && call69fc60(c, sm, st) & 0xff) return rj(22);
  } else if (f.human) return rz(102);
  if (b3d !== 0xb) return rj(3);
  const sc = pg32(pg, so + 0x39);
  if (pg32(pg, so + 0x24) && b28 === 5) return rj(4);
  const rec = pg32(pg, so + 0x61);
  if (!rec) return rj(5);
  const rb = m.u8((f.rows + 79 * id + 0xb) >>> 0);
  if ((rb & 0x30) === 0x10) return rj(6);
  const pn = pg32(pg, so + 0x1a);
  if (pn && m.s32(pn) === f.x9cf) return rj(7);
  const b24 = f.b24;
  const age = s8(pg[so + 0x18]);
  if ((b24 & 0x1e) === 0xa && age > 0x17) return rj(8);
  if (!(b24 & 1)) { if (f.slot7 < m.s32(entry + 8) * 1.3) return rj(9); }
  else if (!(sc && m.s32(entry + 8) <= 0)) { if (!(FRPORT ? contractFlag_5445x0(c, st, 0, 2) : slCall(c, 0x544590, 0, st, 0))) return rj(10); }
  if (sc === club) return rj(11);
  // (getContract 0x4cf5a0 med gennemløbets faste dele: personens id fra posten, rækkerne og kontrakttabellen)
  const id0 = pg32(pg, so) | 0, ix0 = id0 < f.cnt ? m.s32((f.rows + 79 * id0) >>> 0) : -1;
  const k = ix0 < 0 ? 0 : (f.cmArr + 80 * ix0) >>> 0;
  if ((k ? (f.clubs + 0x245 * m.s32(k + 4)) >>> 0 : 0) === club) return rj(12);
  if ((rb & 0xf) >= 0xa) return rj(13);
  let k34 = 0;
  if (sc) {
    if (!f.dSet) { const d = subDays_54c8e0(m, G.TODAY, 200); f.dY = d.y; f.dD = d.d; f.dSet = true; }
    const y = pg[so + 0x40] | (pg[so + 0x41] << 8), dd = s16(pg[so + 0x3e] | (pg[so + 0x3f] << 8));
    if (f.dY < y || (f.dY === y && f.dD < dd)) {
      k34 = k;
      if (k && (m.u8(k + 0x4f) & 0xf0) !== 0x70 && !m.u32(k + 0x45) && !(FRPORT ? contractFlag_5445x0(c, st, 0, 9) : slCall(c, 0x544520, 0, st, 0))) return rj(14);
    }
  }
  if ((rb & 0xf) && f.list10 && pairFound(m, S.slm, id, f.clubId)) return rj(15);
  if (!((FRPORT ? permitOk_84b180(c, st, club) : slCall(c, 0x84b180, 0, st, sc, club)) & 0xff)) return rj(16);
  if (f.brit && !eu53d740(c, st, 0)) { const gr = b24 & 0x1e; if (gr !== 2 && gr !== 4 && gr !== 6) return rj(17); }
  if (b24 & 1) return rz(103);
  if (m.u8((f.tm86e + 8 * id) >>> 0) & 0x10) return rz(104);
  const esp = f.esp;
  if (f.e84) return evalGo(R, m, st, esp, entry, k34, k);
  const idsum = (id + f.idClub) | 0, kk = f.kk;
  if (kk !== 0 && idsum % kk === 0) return evalGo(R, m, st, esp, entry, k34, k);
  const cn = f.cn;
  if (cn === pn || pg[so + 0x22] || (sc && m.u32(sc + 0x53) === cn)) {
    if (b24 & 1 || !rec || m.s16(rec + 9) >= 0xcb2 || (sc && m.s16(sc + 0x80) >= 0xcb2) || age >= 0x14) return evalGo(R, m, st, esp, entry, k34, k);
    return idsum % f.dNp !== 0 ? rj(99) : evalGo(R, m, st, esp, entry, k34, k);
  }
  if (age < 0x17 && (FRPORT ? knowsNation_53d980(c, st, cn, 1) : slCall(c, 0x53d980, 0, st, cn, 1)) && rec && m.s16(rec + 0xd) < 0xcb2) return rj(18);
  if (cn && pn && f.cn75 !== m.u8(pn + 0x75)) {
    const cr = f.cr;
    if (cr < 0xabe) return rj(19);
    let same = false;
    if (sc) { const scn = m.u32(sc + 0x53); same = !scn || m.u8(scn + 0x75) === f.cn75; }
    if (!same && cr < 0x109a && f.cn85 < 0xc) return rj(20);
  }
  const g2 = b24 & 0x1e, youth = g2 === 0xa || g2 === 0xc;
  if (m.s16(rec + 0xd) < (youth ? 0x6d6 : 0xabe)) return rj(21);
  const v = s16(FRPORT ? seenRep_5407e0(c, st, f.mgc, 0) : slCall(c, 0x5407e0, 0, st, f.mgc, 0));
  const r = c.rand(2000) + (youth ? 0xabe : 0xcb2);
  return v >= r ? evalGo(R, m, st, esp, entry, k34, k) : rj(98);
}
/** fastReject1's vej til vurderingen (0x8400da): esi = staff og de lokale variabler som i koden – (runde 14) uden en lukning pr. kandidat */
function evalGo(R: X86, m: CmMem, st: number, esp: number, entry: number, k34: number, k: number): number {
  FR_STATS[200] = (FR_STATS[200] ?? 0) + 1; R.esi = st | 0; m.w32(esp + 0x24, entry); m.w32(esp + 0x34, k34); if (k) m.w32(0xae1080, k); return 0x8400da;
}
/** fastReject1 for en personpost, der går over en sidegrænse (læst med m) */
function fastReject1m(R: X86, f: FrCtx, S: SlMem, m: CmMem, c: CmCtx, entry: number, id: number, st: number): number {
  const slot = f.slot, club = f.club;
  const b3d = m.u8(st + 0x3d), b28 = m.u8(st + 0x28);
  if (b3d === 5 || b28 === 5) return rj(2);
  if (!f.flag) return staffSlot(R, S, st, entry, slot, club);
  if (m.u32(st + 0x69)) {
    if (f.human) return rz(102);
    if (b3d !== 0xb) return rj(3);
    const sm = m.u32(0xb67a44);
    if (sm && call69fc60(c, sm, st) & 0xff) return rj(22);
  } else if (f.human) return rz(102);
  if (b3d !== 0xb) return rj(3);
  const sc = m.u32(st + 0x39);
  if (m.u32(st + 0x24) && b28 === 5) return rj(4);
  const rec = m.u32(st + 0x61);
  if (!rec) return rj(5);
  const rb = m.u8((f.rows + 79 * id + 0xb) >>> 0);
  if ((rb & 0x30) === 0x10) return rj(6);
  const pn = m.u32(st + 0x1a);
  if (pn && m.s32(pn) === f.x9cf) return rj(7);
  const b24 = f.b24;
  const age = s8(m.u8(st + 0x18));
  if ((b24 & 0x1e) === 0xa && age > 0x17) return rj(8);
  if (!(b24 & 1)) { if (f.slot7 < m.s32(entry + 8) * 1.3) return rj(9); }
  else if (!(sc && m.s32(entry + 8) <= 0)) { if (!(FRPORT ? contractFlag_5445x0(c, st, 0, 2) : slCall(c, 0x544590, 0, st, 0))) return rj(10); }
  if (sc === club) return rj(11);
  const k = getContract(m, st);
  if ((k ? (f.clubs + 0x245 * m.s32(k + 4)) >>> 0 : 0) === club) return rj(12);
  if ((rb & 0xf) >= 0xa) return rj(13);
  let k34 = 0;
  if (sc) {
    if (!f.dSet) { const d = subDays_54c8e0(m, G.TODAY, 200); f.dY = d.y; f.dD = d.d; f.dSet = true; }
    const y = m.u16(st + 0x40), dd = m.s16(st + 0x3e);
    if (f.dY < y || (f.dY === y && f.dD < dd)) {
      k34 = k;
      if (k && (m.u8(k + 0x4f) & 0xf0) !== 0x70 && !m.u32(k + 0x45) && !(FRPORT ? contractFlag_5445x0(c, st, 0, 9) : slCall(c, 0x544520, 0, st, 0))) return rj(14);
    }
  }
  if ((rb & 0xf) && f.list10 && pairFound(m, S.slm, id, f.clubId)) return rj(15);
  if (!((FRPORT ? permitOk_84b180(c, st, club) : slCall(c, 0x84b180, 0, st, sc, club)) & 0xff)) return rj(16);
  if (f.brit && !eu53d740(c, st, 0)) { const gr = b24 & 0x1e; if (gr !== 2 && gr !== 4 && gr !== 6) return rj(17); }
  if (b24 & 1) return rz(103);
  if (m.u8((f.tm86e + 8 * id) >>> 0) & 0x10) return rz(104);
  const esp = f.esp;
  if (f.e84) return evalGo(R, m, st, esp, entry, k34, k);
  const idsum = (id + f.idClub) | 0, kk = f.kk;
  if (kk !== 0 && idsum % kk === 0) return evalGo(R, m, st, esp, entry, k34, k);
  const cn = f.cn;
  if (cn === pn || m.u8(st + 0x22) || (sc && m.u32(sc + 0x53) === cn)) {
    if (b24 & 1 || !rec || m.s16(rec + 9) >= 0xcb2 || (sc && m.s16(sc + 0x80) >= 0xcb2) || age >= 0x14) return evalGo(R, m, st, esp, entry, k34, k);
    return idsum % f.dNp !== 0 ? rj(99) : evalGo(R, m, st, esp, entry, k34, k);
  }
  if (age < 0x17 && (FRPORT ? knowsNation_53d980(c, st, cn, 1) : slCall(c, 0x53d980, 0, st, cn, 1)) && rec && m.s16(rec + 0xd) < 0xcb2) return rj(18);
  if (cn && pn && f.cn75 !== m.u8(pn + 0x75)) {
    const cr = f.cr;
    if (cr < 0xabe) return rj(19);
    let same = false;
    if (sc) { const scn = m.u32(sc + 0x53); same = !scn || m.u8(scn + 0x75) === f.cn75; }
    if (!same && cr < 0x109a && f.cn85 < 0xc) return rj(20);
  }
  const g2 = b24 & 0x1e, youth = g2 === 0xa || g2 === 0xc;
  if (m.s16(rec + 0xd) < (youth ? 0x6d6 : 0xabe)) return rj(21);
  const v = s16(FRPORT ? seenRep_5407e0(c, st, f.mgc, 0) : slCall(c, 0x5407e0, 0, st, f.mgc, 0));
  const r = c.rand(2000) + (youth ? 0xabe : 0xcb2);
  return v >= r ? evalGo(R, m, st, esp, entry, k34, k) : rj(98);
}
/** staffSlot's vurdering (0x8400da / 0x840112 med ebx = klubben) – (hastighed, 25/11) en funktion i stedet for en lukning pr. kandidat */
function staffEval(R: X86, club: number, pc: number): number { FR_STATS[201] = (FR_STATS[201] ?? 0) + 1; R.ebx = club | 0; return pc; }
/** flag 0 (stabens pladser, [esp+0x14] = 0) 0x83fa7c–0x840058: uden ikke-spillerpost afvist (0x83fbdf); 0x69fc60; kontraktens løn (+0x35 & 0x3f
 *  = 2: 0x85fa00 · ugeløn / 7) mod pladsens +7 og klubbens omdømme; 0x83fc56–0x83fcb5; 0x83fd57–0x83fec2 (leje og 0x8cca10: de oversatte fra
 *  0x83fcbb med registrene sat); 0x83fed8–0x840058 → afvis, 0x8400da eller 0x840112. Kontrol: cm-sl-bench.ts (150 dage ens) */
function staffSlot(R: X86, S: SlMem, st: number, entry: number, slot: number, club: number): number {
  const m = R.m, c = S.c;
  if (!m.u32(st + 0x69)) return rj(23);
  // (hastighed, 14/11) 0x84b180 uden 0x8c7950 afviser senere alligevel – 0x69fc60, 0x85fa00 og 0x53d740 kun læser, så tjekket kan stå først
  if (FRPORT && permitFails(c, st, club)) return rj(26);
  const sm = m.u32(0xb67a44);
  if (sm && call69fc60(c, sm, st) & 0xff) return rj(22);
  const k = getContract(m, st);
  const w = k && (m.u8(k + 0x35) & 0x3f) === 2 ? (Math.imul(s16(slCall(c, 0x85fa00, k)), m.s32(k + 0xc)) / 7) | 0 : 0;
  if (w >= m.s32(slot + 7)) return rj(24);
  if (w > Math.imul(m.s16(club + 0x80) + 0x1f4, 10)) return rj(25);
  if (m.u32(st + 0x39) === club) return rj(11);
  m.w32(0xae1080, k);
  if ((k ? (m.u32(G.CLUBS) + 0x245 * m.s32(k + 4)) >>> 0 : 0) === club) return rj(12);
  const id = m.s32(st);
  if ((rowB(m, id) & 0xf) >= 0xa) return rj(13);
  const esp = R.esp >>> 0;
  R.esi = st | 0; R.ebx = entry | 0; R.edi = k | 0;
  m.w32(esp + 0x24, entry); m.w32(esp + 0x34, k);
  // 0x83fcbb (flag 0: datoen springes over) → 0x83fd57: allerede på klubbens liste
  if ((rowB(m, id) & 0xf) && m.u32(m.u32((esp + 0x10) >>> 0)) && pairFound(m, S.slm, id, club ? m.s32(club) : -1)) return rj(15);
  if (!((FRPORT ? permitOk_84b180(c, st, club) : slCall(c, 0x84b180, 0, st, m.u32(st + 0x39), club)) & 0xff)) return rj(16);
  const b24 = m.u8(slot + 0x24);
  const cn0 = club ? m.u32(club + 0x53) : 0;
  if (cn0 && m.u8(cn0 + 0x76) === 0xe && !eu53d740(c, st, 0)) { const gr = b24 & 0x1e; if (gr !== 2 && gr !== 4 && gr !== 6) return rj(17); }
  if (b24 & 1 || m.u8((m.u32(m.u32(0xde1f54) + 0x86e) + 8 * id) >>> 0) & 0x10) return rz(103);   // leje / 0x8cca10 – oversat fra 0x83fcbb
  // 0x83fed8: vurdér (0x8400da; flag 0 → 0x84010f 0x69d1b0) eller afvis
  if (m.u32(esp + 0x84)) return staffEval(R, club, 0x8400da);
  const idsum = (id + m.s32(club)) | 0, kk = s16(m.u16(esp + 0x28));
  if (kk !== 0 && idsum % kk === 0) return staffEval(R, club, 0x8400da);
  const cn = m.u32(club + 0x53), pn = m.u32(st + 0x1a), sc = m.u32(st + 0x39), rec = m.u32(st + 0x61);
  if (cn === pn || m.u8(st + 0x22) || (sc && m.u32(sc + 0x53) === cn)) return staffEval(R, club, 0x840112);   // 0x840060 med flag 0 → 0x840112 (ebx = klubben)
  if (s8(m.u8(st + 0x18)) < 0x17 && (FRPORT ? knowsNation_53d980(c, st, cn, 1) : slCall(c, 0x53d980, 0, st, cn, 1)) && rec && m.s16(rec + 0xd) < 0xcb2) return rj(18);
  if (cn && pn && m.u8(cn + 0x75) !== m.u8(pn + 0x75)) {
    const cr = m.s16(club + 0x80);
    if (cr < 0xabe) return rj(19);
    let same = false;
    if (sc) { const scn = m.u32(sc + 0x53); same = !scn || m.u8(scn + 0x75) === m.u8(cn + 0x75); }
    if (!same && cr < 0x109a && m.u8(cn + 0x85) < 0xc) return rj(20);
  }
  const g2 = b24 & 0x1e, youth = g2 === 0xa || g2 === 0xc;
  const v = s16(FRPORT ? seenRep_5407e0(c, st, m.u32(club + 0xcf), 1) : slCall(c, 0x5407e0, 0, st, m.u32(club + 0xcf), 1));
  const r = c.rand(2000) + (youth ? 0xabe : 0xcb2);
  return v >= r ? staffEval(R, club, 0x8400da) : rj(97);
}
let cmpDone = false;
export function ensureCmp(): void {
  if (cmpDone) return;
  cmpDone = true;
  ensureImpls();
  // 0x757ea0 / 0x844740: parrene efter spiller (så klub) / klub (så spiller), −1 = jokertegn, null først (bsearch 0x946464 og qsort)
  const byP = (m: CmMem, a: number, b: number) => {
    if (!a) return -1; if (!b) return 1;
    const a0 = m.s32(a), b0 = m.s32(b);
    if (a0 !== b0) return (a0 - b0) | 0;
    const a1 = m.s32(a + 4), b1 = m.s32(b + 4);
    return a1 === -1 || b1 === -1 ? 0 : (a1 - b1) | 0;
  };
  const byC = (m: CmMem, a: number, b: number) => {
    if (!a) return -1; if (!b) return 1;
    const a1 = m.s32(a + 4), b1 = m.s32(b + 4);
    if (a1 !== b1) return (a1 - b1) | 0;
    const a0 = m.s32(a), b0 = m.s32(b);
    return a0 === -1 || b0 === -1 ? 0 : (a0 - b0) | 0;
  };
  QSORT_CMP[0x757ea0] = byP; QSORT_CMP[0x844740] = byC;
  // (hastighed) de samme to på tallene – qsort8 (x86.ts): uden −1 er de strenge leksikografiske ordener (spiller, klub) / (klub, spiller)
  if (ENV.CM_SL_QSORT8 !== '0') {
    const strict = (x0: number, x1: number) => x0 !== -1 && x1 !== -1;
    QSORT_CMP8[0x757ea0] = { strict, cmp: (a0, a1, b0, b1) => (a0 !== b0 ? (a0 - b0) | 0 : a1 === -1 || b1 === -1 ? 0 : (a1 - b1) | 0) };
    QSORT_CMP8[0x844740] = { strict, cmp: (a0, a1, b0, b1) => (a1 !== b1 ? (a1 - b1) | 0 : a0 === -1 || b0 === -1 ? 0 : (a0 - b0) | 0) };
  }
  if (ENV.CM_SL_FAST !== '0') PC_HOOK[0x83fa25] = fastReject;
  // kun oversættelser med ret N (R.ret – de nyere); de ældre (runde 2) kaldes som før med egne registre
  for (const [a, f] of Object.entries(GEN)) if (!ADAPTED.has(+a) && ((f as { shared?: boolean }).shared ?? f.toString().includes('R.ret('))) registerImpl(+a, f, true);
  // (hastighed, 28/11) get_offers_for_player 0x8c5cf0 med tilbudsløkken i TS (cmGen/fast_8c5cf0.ts – samme registre, flag og hukommelse)
  if (ENV.CM_GEN_FAST !== '0') registerImpl(0x8c5cf0, fast_8c5cf0, true);
  // (hastighed, 28/11) 0x842e10's pladsløkke 0x843063: de afviste pladser i TS (cmGen/fast_842e10.ts)
  if (ENV.CM_GEN_FAST !== '0') { PC_HOOK[0x843063] = skip842e10Slots; PC_HOOK[0x842d97] = loop842c00; }
  // (hastighed, trin 5n) 0x842e10's indgang: klubber, hvis trupplanspost afviser (+4 ≠ 1 eller +8 ≥ 100), svarer 0 straks (cmGen/fast_842e10.ts)
  if (ENV.CM_GEN_FAST !== '0') registerImpl(0x842e10, fast_842e10, true);
  // (hastighed, 29/11) 0x84b6f0 (0x842e10's kandidattjek) i TS med samme stak og registre (cmGen/fast_84b6f0.ts); bladene er værtsfunktioner (ensureFast)
  if (ENV.CM_GEN_FAST !== '0') registerImpl(0x84b6f0, fast_84b6f0, true);
  // (hastighed, 6/12) 0x842c00: tæller EP842C00 op ved ind- og udgang – 0x868210's svar genbruges kun inden for ét kald (cmGen/fast_84b6f0.ts)
  if (ENV.CM_GEN_FAST !== '0' && !ADAPTED.has(0x842c00)) {
    const f842c00 = GEN[0x842c00 as keyof typeof GEN] as Impl;
    registerImpl(0x842c00, (c, e, a) => { EP842C00.n++; try { return f842c00(c, e, a); } finally { EP842C00.n++; } }, true);
  }
  // 0x4d0c60 håndporteret (cmValue.ts – bit for bit som den oversatte, scripts/cm-value-check.ts)
  if (ENV.CM_SL_GENVALUE !== '1') registerImpl(0x4d0c60, (c, _e, a) => playerValue_4d0c60(c, a[0] >>> 0, a[1] >>> 0, a[2], a[3], a[4]));
  // (hastighed, 14/11) de små hjælpefunktioner, 0x840d80 og 0x83f3a0 kalder, håndporteret (cmValue.ts, frasorteringen) – som delte (cdecl)
  // funktioner, der selv læser argumenterne af stakken (oversætterens antal argumenter er ikke altid rigtigt for cdecl: "544410=0").
  // CM_SL_TSHELP=0: de oversatte; CM_SL_TSHELP=adr,adr: kun de nævnte
  if (ENV.CM_SL_TSHELP !== '0') {
    const only = ENV.CM_SL_TSHELP ? new Set(ENV.CM_SL_TSHELP.split(',').map((x: string) => parseInt(x, 16))) : null;
    const reg = (adr: number, f: (c: CmCtx, m: CmMem, sp: number) => number) => {
      if (only && !only.has(adr)) return;
      registerImpl(adr, (c, ecx, args) => { const R = enter(c, ecx, args), sp = R.esp >>> 0; R.eax = f(c, c.m, sp) | 0; return R.ret(0); }, true);
    };
    reg(0x5408c0, (c, m, sp) => knowledge_5408c0(c, m.u32(sp + 4), m.u32(sp + 8)));
    // (0x544410 og 0x53d980 i TS gav andre resultater i 0x840d80 – ikke fundet hvorfor; de oversatte bruges)
    reg(0x5407e0, (c, m, sp) => seenRep_5407e0(c, m.u32(sp + 4), m.u32(sp + 8), m.s32(sp + 12)));
    reg(0x544520, (c, m, sp) => contractFlag_5445x0(c, m.u32(sp + 4), m.u32(sp + 8), 9));
    reg(0x544590, (c, m, sp) => contractFlag_5445x0(c, m.u32(sp + 4), m.u32(sp + 8), 2));
    // (runde 13) også for de oversatte kaldere (0x4d1600, 0x846920 …): 0x53d980 (cdecl, svarer 0/1) og 0x6e86d0 (cdecl; eax's øverste halvdel
    // som originalens `mov ax, …`, JUDGE_HI)
    if (ENV.CM_SL_TSHELP2 !== '0') {
      reg(0x53d740, (_c, m, sp) => euCitizen_53d740(m, m.u32(sp + 4), m.u32(sp + 8)));
      reg(0x53d980, (c, m, sp) => knowsNation_53d980(c, m.u32(sp + 4), m.u32(sp + 8), m.s32(sp + 12)));
      reg(0x6e86d0, (c, m, sp) => { const v = judge_6e86d0(c, m.u32(sp + 4), m.u32(sp + 8), m.u32(sp + 12), m.s32(sp + 16), m.s32(sp + 20)); return (JUDGE_HI.v | (v & 0xffff)) | 0; });
    }
  }
  // 0x544410 (personpost, egenskab → den viste værdi 1–20; cdecl, 2 argumenter) som delt funktion, der selv læser argumenterne af stakken. Oversætteren
  // gættede antallet forkert flere steder (n: 0 i 0x840d80 0x840feb/0x841040/0x8410c3, 0x83f3a0 0x83f552, 0x8b2880 0x8b2ae2) – den gamle f_544410
  // fik da ingen argumenter og læste skrald (Judging 1/5/10/17 for trænere med 15/16/12): 0x83f3a0's tærskel 30 − 2·Judging − [5] blev forkert,
  // og 0x840d80 (de oversatte veje) valgte en anden vurderingsmand. CM_SL_TSHELP=0: den oversatte med de rigtige argumenter.
  {
    const gen544410 = GEN[0x544410];
    registerImpl(0x544410, (c, ecx, args) => {
      const R = enter(c, ecx, args), m = c.m, sp = R.esp >>> 0, np = m.u32(sp + 4), b = m.u32(sp + 8);
      R.eax = (ENV.CM_SL_TSHELP === '0' ? gen544410(c, 0, [np | 0, b | 0]) : shownAttr_544410(m, np, b)) | 0;
      return R.ret(0);
    }, true);
  }
  // (runde 13) 0x849ce0 find_slot(klub, staff, rolle ≠ 0xb?, også +0x13?) i TS (CM_SL_849=0: den oversatte)
  if (ENV.CM_SL_849 !== '0') registerImpl(0x849ce0, (c, ecx, a) => findSlot_849ce0(c.m, ecx >>> 0, a[0] >>> 0, a[1] >>> 0, a[2], a[3]));
  // (hastighed, runde 10) 0x840d80 håndporteret (cmSlEval.ts – CM_SL_840TS=0: de oversatte; CM_SL_840CHECK=1: begge, sammenlignet)
  registerImpl(0x840d80, (c, e, a) => value_840d80_impl(c, e, a, enter), true);
  // (hastighed, runde 17) udbudsprisen 0x4d1600 håndporteret (cmAskingPrice.ts – CM_SL_ASK=0: den oversatte; CM_SL_ASK=check: begge, sammenlignet)
  registerAskingPrice();
  // (hastighed, runde 17) spillerens vilje 0x846920 håndporteret (cmPlayerWill.ts – CM_SL_WILL=0: den oversatte; CM_SL_WILL=check: begge)
  registerPlayerWill();
  registerImpl(0x757ea0, (c, _e, a) => byP(c.m, a[0] >>> 0, a[1] >>> 0));
  registerImpl(0x844740, (c, _e, a) => byC(c.m, a[0] >>> 0, a[1] >>> 0));
}

/** 0x849ce0 Shortlist_Manager (this) find_slot(klub, staff, b, e): klubbens 40 pladser à 0x25 bytes ([this+0xdc] + 9 · klub-id) – den første med
 *  målet +0xf = personens id (eller, med e ≠ 0, budmærket +0x13) og rollen +0 ≠ 0xb (b ≠ 0) / = 0xb (b = 0); 0 = ingen */
export function findSlot_849ce0(m: CmMem, self: number, club: number, staff: number, b: number, e: number): number {
  const base = m.u32((m.u32(self + 0xdc) + 9 * m.s32(club)) >>> 0), id = m.s32(staff);
  for (let i = 0; i < 0x28; i++) {
    const sl = (base + 0x25 * i) >>> 0;
    if (m.s32(sl + 0xf) !== id && (!e || m.s32(sl + 0x13) !== id)) continue;
    if (b ? m.u8(sl) !== 0xb : m.u8(sl) === 0xb) return sl;
  }
  return 0;
}
/** CM_SL_MEMCHECK: antal kontroller og afvigelser */
export const MEMCHECK = { n: 0, bad: 0, pages: 0 };
/** de sider, der afviger mellem to hukommelser (en side, der kun findes i den ene, sammenlignes med nuller): [side, første afvigende adresse] */
export function memDiff(a: SparseMem, b: SparseMem): [string, string][] & { pages: number } {
  const A = slMemPages(a), B = slMemPages(b), out = [] as unknown as [string, string][] & { pages: number };
  out.pages = new Set([...A.keys(), ...B.keys()]).size;
  const zero = new Uint8Array(4096);
  for (const p of new Set([...A.keys(), ...B.keys()])) {
    const x = A.get(p) ?? zero, y = B.get(p) ?? zero;
    for (let i = 0; i < 4096; i++) if (x[i] !== y[i]) { out.push([p.toString(16), ((p << 12) + i >>> 0).toString(16) + ` ${x[i]}≠${y[i]}`]); break; }
  }
  return out;
}

/** Adapterne, som også de små hukommelser (cmAskingPrice, cmExchangeCheck – menneskets bytte-skærm) skal have: 0x6e6340 (planScore.ts) og
 *  arbejdstilladelsen 0x8c7950. Uden dem nåede 0x843800 → 0x840d80 → 0x6e6340 og 0x843800 → 0x84b180 → 0x8c7950 → 0x58d710 cmWageGame's
 *  "ikke porteret" (nedbruddet 18/11, 0.30.0). */
function slShared(S: SlMem, adr: number, a: number[]): number | undefined {
  switch (adr) {
    case 0x6e6340: {
      const v = planValue(S, a[0] >>> 0, a[1], a[2], a[3] >>> 0, a[4], (a[5] ?? 0) >>> 0);
      if (!PVGEN) return v;
      const w = f_6e6340(S.c, 0, [a[0], a[1], a[2], a[3], a[4], a[5] ?? 0]) | 0;
      PVGEN_STATS.n++;
      if (w !== v && PVGEN_STATS.bad < 6 && ENV.CM_SL_PVTRACE === '1') {
        // diagnose: kaldte funktioners svar + besøgte blokke i den oversatte
        const log: string[] = [], pr = S.c.probe, pcs: number[] = [];
        S.c.probe = (adr2, r) => { log.push(`${adr2.toString(16)}=${r}`); pr?.(adr2, r); };
        TRACE.on = true; TRACE.f = (pc) => { if (pc >= 0x6e6340 && pc < 0x6e8700 && pcs[pcs.length - 1] !== pc) pcs.push(pc); };
        try { f_6e6340(S.c, 0, [a[0], a[1], a[2], a[3], a[4], a[5] ?? 0]); } finally { S.c.probe = pr; TRACE.on = false; }
        console.log(`PVTRACE kald: ${log.join(' ')}`);
        console.log(`PVTRACE blokke: ${pcs.map(x => x.toString(16)).join(' ')}`);
      }
      if (w !== v) { PVGEN_STATS.bad++; if (PVGEN_STATS.bad <= 30) console.log(`PVGEN ${S.byMem.get(S.m.s32(a[0] >>> 0))?.id} klub ${a[3] ? S.m.s32(a[3] >>> 0) : -1} maske ${a[1]} flag ${a[2]} thr ${a[4]} a6 ${a[5] ?? 0}: hånd ${v} oversat ${w}`); }
      return PVGEN === 'gen' ? w : v;
    }
    case 0x8c7950: {
      // TRANSFER_MANAGER::is_work_permit_granted(staff, land, 0, 0, 0) – 0x84b180 har afgjort, at han skal have en: spil startet med porten
      // originalens 0x8c7950 (cmPermit.ts cmWorkPermit på spiltilstanden), gamle spil rules2001.ts' skøn
      const p = S.byMem.get(S.m.s32(a[a.length - 5] >>> 0));
      return p ? (workPermitGranted(p) ? 1 : 0) : 1;
    }
  }
  return undefined;
}
/** buildWantMem med slShared – S sættes, når hukommelsen er bygget */
function smallWantMem(g: GameState, clubs: number[], hold: { S?: SlMem }): WantMem {
  return buildWantMem(g, clubs, { call: (adr, a) => (hold.S ? slShared(hold.S, adr, a) : undefined), useLog: (adr) => adr === 0x600a50 || adr === 0x849f00 || adr === 0x6e6340 || adr === 0x8c7950 });
}

/** Bygger dagens hukommelse (alle klubber, de klubløse, pladserne, parrene, buddene, positionslisterne) */
export function buildSlMem(g: GameState, opts: { noStale?: boolean; resume?: SlResume; moveBase?: boolean } = {}): SlMem { return drain(buildSlMemGen(g, opts)); }
/** (telefoner, 5/12) buildSlMem som en dags generator: yield mellem opbygningens trin (hukommelsen, pladserne, værdierne) – samme hukommelse */
export function* buildSlMemGen(g: GameState, opts: { noStale?: boolean; resume?: SlResume; moveBase?: boolean } = {}): DayGen<SlMem> {
  ensureCmp();
  slDayRelease(g);
  if (LOAN_BATCH?.S) cmSlLoanBatchDirty();   // (en anden hukommelse – den fælles grundhukommelse)
  // (portionerne) som en ny arbejder: ingen varig hukommelse fra forrige portion (ellers udskydes spillerne – cmSlMem.ts stale)
  if (opts.resume) resetSlBase(g);
  let S!: SlMem;
  const fit = cmFitRead(g);
  const injC = { n: 0 };
  const call = (adr: number, a: number[]): number | undefined => {
    const m = S.M.c.m;
    switch (adr) {
      case 0x600a50: return humanClub_600a50(S.M.c, a[0] >>> 0, a[1]) ? 1 : 0;
      // HM.get_holiday_option(i, mennesket) – ferievalgene i dagens HUMAN_MANAGER-post (cmHoliday.ts)
      case 0x5fea50: return holidayOpt_5fea50(m, a[0], a[1] >>> 0, m.s32(G.STAFF_COUNT));
      case 0x4d0c60: return undefined;
      case 0x6e6340: case 0x8c7950: return slShared(S, adr, a);
      case 0x849f00: { const withThis = a.length === 4; return withThis ? slCall(S.M.c, adr, a[0], ...a.slice(1)) : slCall(S.M.c, adr, m.u32(m.u32(0xde1f54) + 0x856), ...a); }
      case 0x62ed70: {
        // Injury::get_player_injury: skadeposten (+0x28 sværhed, +0x2c dage) eller 0 – konditionsmodulet (cmFitnessGame.ts)
        const p = S.byMem.get(m.s32(a[a.length - 1] >>> 0));
        const inj = p ? fit.injury(p) : null;
        if (!inj) return 0;
        const r = INJ0 + 0x40 * (injC.n++ % 0x1000);
        for (let i = 0; i < 0x40; i++) m.w8(r + i, 0);
        m.w16(r + 0x28, inj.w28); m.w16(r + 0x2c, inj.w2c);
        return r;
      }
      case 0x8d0040: {
        // TRANSFER_MANAGER::can_loan_player(klub, staff, besked) 0x8d0040; 1 = må: hovedkontrakt (0x4cf5a0) af en anden type end 5, ingen
        // lejekontrakt (0x4cf6d0), jobbet +0x3d = 0xb (ren spiller – ellers "non playing role"), can_club_bid_for_player 0x8ce990(staff, klub,
        // &grund, 0) og køberlandets TRANSFER_RULES +0x20 (rules2001.ts cmLoanRulesOk)
        const n = a.length;
        return canLoan_8d0040(S, a[n - 3] >>> 0, a[n - 2] >>> 0) ? 1 : 0;
      }
      case 0x8ced40: {
        // TRANSFER_MANAGER 0x8ced40(køber, &dato, staff, kontraktklub, 1, &grund): køberlandets can_sign_player 0x8e8560 på datoen (cmOfferCheck.ts
        // cmCanSign – udlændinge 0x14, uden for EU 0x15, vinduet 9). build_bid 0x8e766c: grund 9 → tidsnibblen 0 → 1 / 3 → 4 (handlen venter på
        // vinduet), en anden grund → intet bud; 0x84a438: en anden grund end 9 → straf. Før svarede den altid 1 (i orden).
        const n = a.length, cp = a[n - 6] >>> 0, dp = a[n - 5] >>> 0, st = a[n - 4] >>> 0, why = a[n - 1] >>> 0;
        if (why) m.w16(why, 0);
        const cl = g.clubs[m.s32(cp)], p = S.byMem.get(m.s32(st));
        if (!cl || !p || !dp) return 1;
        const r = cmCanSign(g, cl, p, isoOf(m.s16(dp), m.u16(dp + 2)));
        if (!r) return 1;
        if (why) m.w16(why, r);
        return 0;
      }
      case 0x8be300: {
        // TRANSFER_MANAGER::add_transfer_offer (offer, …): spillets bud; indekset = bud-id'et
        const r = a[a.length - 2] >>> 0;
        return addBid(S, r, false);
      }
      case 0x8bed60: {
        // make_loan_offer(staff, klub, …, 1, 1): et lejebud
        // make_loan_offer(staff, klub, &slutdato, lønprocent, 1, 1): lejekontrakten 0x85e590 får datoen og procenten (lejeklubbens andel)
        const st = a[a.length - 6] >>> 0, club = a[a.length - 5] >>> 0, dt = a[a.length - 4] >>> 0;
        const r = 0x5e7f0000;
        const until = isoOf(m.s16(dt), m.u16(dt + 2)), share = s8(a[a.length - 3] & 0xff);
        for (let i = 0; i < 0x48; i++) m.w8(r + i, 0);
        m.w32(r + 8, m.s32(club)); m.w32(r + 0xc, m.s32(st)); m.w8(r + 0x1f, 1); m.w8(r + 0x11, 0xb);   // (init_loan_offer 0x8e7810)
        return addBid(S, r, true, { until, share });
      }
      case 0x8d0590: {
        // TRANSFER_MANAGER::get_loan_period (thiscall fra 0x842740): køber, kontraktklub, staff, &startmåned, &startår, &slutmåned, &slutår –
        // køberlandets regel og kontraktens udløb som originalen (cmLoan.ts)
        const n = a.length;
        const bc = m.s32(a[n - 7] >>> 0), lp = S.byMem.get(m.s32(a[n - 5] >>> 0));
        const r = lp && g.clubs[bc] ? cmLoanPeriod(g, bc, lp) : null;
        if (r) { m.w8(a[n - 4] >>> 0, r.sm); m.w16(a[n - 3] >>> 0, r.sy); m.w8(a[n - 2] >>> 0, r.em); m.w16(a[n - 1] >>> 0, r.ey); }
        return 0;
      }
      // CONTRACT_MANAGER::offer_contract – sælgerens forsøg på at binde spilleren, når et bud kommer (0x84a99e): ikke i spillet (*estimeret*)
      // build_bid 0x8e5d60 → 0x4cda70 for en klubløs (0x8e6423: ud-kontrakten ≠ 0, faktor 1,0, måde 2): klubbens kontrakttilbud (cmContract.ts) –
      // før 0 her, så 0x8e5d60 opgav alle klubløse (0 skrevet under på en sæson; originalen 45)
      case 0x4cda70: {
        if (!(a[3] >>> 0)) return 0;
        const dv = new DataView(new ArrayBuffer(8)); dv.setInt32(0, a[5] | 0, true); dv.setInt32(4, a[6] | 0, true);
        return offerContract_4cda70(S.M.c, a[0] >>> 0, a[1] >>> 0, a[2] >>> 0, a[3] >>> 0, a[4] | 0, dv.getFloat64(0, true), a[7] | 0);
      }
      case 0x85fc50: return setToDesiredContract_85fc50(S.M.c, a[0] >>> 0, a[1] >>> 0, a[2] >>> 0, a[3], a[4], a[5], a[6], a[7] >>> 0);
      case 0x68d1f0: return listRemove_68d1f0(m, a[0] >>> 0, a[1] >>> 0);
      case 0x66f4e0: case 0x4d9460: case 0x58d710:
      case 0x754740: {
        // MEDIA::add_rumour(staff, klub, beløb, double vilje) – 0x83f3a0's mål (0x840ac2–0x840c4b: spillerplads, rand(37 − omd/300) = 0 og
        // omdømme > 5000 + rand(2000) eller menneskets spiller; 0x84079d: menneskets spiller) → cmRumours.ts' kø
        const n = a.length, p = S.byMem.get(m.s32(a[n - 5] >>> 0)), club = m.s32(a[n - 4] >>> 0);
        const dv = new DataView(new ArrayBuffer(8)); dv.setInt32(0, a[n - 2] | 0, true); dv.setInt32(4, a[n - 1] | 0, true);
        if (p && g.clubs[club]) S.events.push({ kind: 'rumour', club, player: p.id, amt: a[n - 3] | 0, will: Math.trunc(dv.getFloat64(0, true) * 100) });
        return 0;
      }
      case 0x4cc490: {
        // CONTRACT_MANAGER::add_contract_offer(kontrakt, buddets indeks, …, job, 0, 1, 0) fra 0x84a75c: build_bid 0x8e5d60's kontrakt til en
        // klubløs (ud-parameteren [esp+0x34], 0x4cda70 måde 2) tilbydes STRAKS – buddet (tilstand 7, +0x2f = 1) får kontraktens 0x50 bytes
        const L = a[1] >>> 0, ev = S.events[S.events.length - 1];
        if (L && ev?.kind === 'bid' && ev.free7 && S.memOf.get(ev.player) === m.s32(L)) { const k: number[] = []; for (let i = 0; i < 0x50; i++) k.push(m.u8(L + i)); ev.k = k; }
        return 0;
      }
      case 0x587220: {
        // 0x587220(spiller, spejderklub) – nyheden 0xfbd, kun fra 0x83f3a0 @0x840a79 (alder < 28 − rand(6), spejderklubbens omdømme > spillerklubbens
        // + 2000 + rand(1000), 0x7875e0: et menneske styrer spillerens klub). Spilleren med spillerdata (+0x61) og klub (+0x39), en spejderklub →
        // rand(3) = teksten (0x587370: 0 "was seen … rumoured he was watching", 1 "spotted … impressed", 2 "seen … recommended … potential star");
        // så kun når spejderklubbens land er i sæson (0x547770 → 0x669bd0), spilleren ikke er skadet (0x62ed70) og står på SPEJDERKLUBBENS
        // holdkort (0x8972c0: Tactics [0xde1d08] +0x601, klubbens 20 pladser) → 0x7861e0 til spillerens klub
        const st = a[0] >>> 0, cp = a[1] >>> 0;
        if (!st || !m.u32(st + 0x61) || !m.u32(st + 0x39) || !cp) return 0;
        const v = S.M.c.rand(3);
        if (!clubInSeason_669bd0(S.M.c, cp, 0, 0)) return 0;
        const p = S.byMem.get(m.s32(st)), sc = g.clubs[m.s32(cp)];
        if (!p || !sc || fit.injury(p)) return 0;
        const t = sc.tactic;
        if (!t || !(t.lineup.includes(p.id) || t.bench.includes(p.id))) return 0;
        S.events.push({ kind: 'spotted', club: sc.id, player: p.id, v });
        return 0;
      }
      case 0x4cd230: case 0x4cd6d0: case 0x6181d0: case 0x5a8f60: case 0x5cc7d0:
      case 0x690890: case 0x8c1f80: case 0x8c2060: case 0x4cc9e0:
        return 0;
    }
    return undefined;
  };
  let t = now();
  const all = Object.keys(g.clubs).map(Number), useLog = (adr: number) => ADAPTED.has(adr);
  // cmSlMem.ts: samme hukommelse som buildWantMem(…, { full: true }), hurtigere (CM_SL_OLDMEM=1: den oprindelige; CM_SL_MEMCHECK=1: begge, sammenlignet)
  const M = ENV.CM_SL_OLDMEM === '1' ? buildWantMem(g, all, { full: true, call, useLog }) : yield* buildSlWantMemGen(g, all, { call, useLog, stale: opts.noStale || ENV.CM_SL_MEMCHECK === '1' || ENV.CM_SL_STALE === '0' ? undefined : staleOk(g), moveBase: opts.moveBase });
  if (STALECHECK.on) staleCheck(g, M, call, useLog);
  if (ENV.CM_SL_MEMCHECK === '1') {
    const O = buildWantMem(g, all, { full: true, call, useLog });
    const d = memDiff(O.c.m as SparseMem, M.c.m as SparseMem);
    const same = O.W.players.length === M.W.players.length && O.W.players.every(([p, st], i) => M.W.players[i][0] === p && M.W.players[i][1] === st);
    MEMCHECK.n++;
    MEMCHECK.pages += d.pages;
    if (d.length || !same) { MEMCHECK.bad++; console.log(`CM_SL_MEMCHECK ${g.date}: ${d.length} sider afviger`, d.slice(0, 5), same ? '' : 'spillerlisten afviger'); }
    (O.c.m as SparseMem).release();
  }
  t = tick('want', t);
  yield;
  // (runde 14) 0x540a50 går her gennem kæden til cmClubLinks.ts linkedClub_540a50 (ingen adapter svarer på den) – contractForClub_4cf5f0's genvej
  if (ENV.CM_SL_FAST540 !== '0') (M.c as { fast540?: boolean }).fast540 = true;
  const m = M.c.m;
  // (personposten +0 = id'et; cmSlMem.ts' pidStaff = spillets id → personposten, ellers en Map)
  const pidStaff = (M as { pidStaff?: (pid: number) => number | undefined }).pidStaff, base0 = m.u32(G.STAFF);
  const memOfM = new Map<number, number>(), byMemA: (Player | undefined)[] = new Array(Math.max(0, m.s32(G.STAFF_COUNT))).fill(undefined);
  for (const [p, st] of M.W.players) { const id = pidStaff ? (st - base0) / 0x6e : m.s32(st); if (!pidStaff) memOfM.set(p.id, id); byMemA[id] = p; }
  const memOf = pidStaff ? { get: (pid: number) => { const st = pidStaff(pid); return st === undefined ? undefined : (st - base0) / 0x6e; } } : memOfM;
  const byMem = { get: (id: number) => (id >= 0 ? byMemA[id] : undefined) };
  S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set(), inj: injC, rnd: null };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  if (ENV.CM_SL_PVDIRECT !== '0') { const S0 = S; PV_DIRECT.c = M.c; PV_DIRECT.f = (st, a1, mask, club, a4, a6) => planValue(S0, st >>> 0, a1, mask, club >>> 0, a4, a6 >>> 0); }
  // (portionerne) M.setRand uden for slRand: talrækkens tilstand kendes ikke (en portion kan da ikke gives videre)
  const rawSet = M.setRand;
  M.setRand = (f) => { S.rnd = null; rawSet(f); };
  const R = opts.resume;
  if (R) {
    // en ny arbejder fortsætter forrige portion: hukommelserne og lukningernes tilstand som da den slap (buildSlWantMem's opbygning af det samme
    // spil giver de samme id'er og adresser – siderne erstattes), resten af løkkens tilstand og talrækken
    const sw = (M as { slRestore?: (s: SlWantState) => void }).slRestore;
    if (!sw) throw new Error('buildSlMem: ingen slRestore');
    sw(R.want);
    injC.n = R.inj; S.events = R.events; S.slotted = new Set(R.slotted);
    const v = new Map<number, number>(), lazy = new Map<number, [number, number, number]>();
    for (let i = 0; i < R.values.v.length; i += 2) v.set(R.values.v[i], R.values.v[i + 1]);
    for (let i = 0; i < R.values.lazy.length; i += 4) lazy.set(R.values.lazy[i], [R.values.lazy[i + 1] >>> 0, R.values.lazy[i + 2] >>> 0, R.values.lazy[i + 3] >>> 0]);
    const dp = (M as { deferredPids?: { has(pid: number): boolean } }).deferredPids;
    VALUES.set(g, { date: R.values.date, v, skipped: new Set(R.values.skipped), lazy, dp });
    // (talrækken spoles frem gennem lukningen – tælleren følger med)
    slRand(S, rawSet, ...R.rnd.args);
    for (let i = 0; i < R.rnd.n; i++) M.c.rand(1);
    return S;
  }
  slRand(S, rawSet, g.seed ?? 0, dayNum(g.date), 0x842e10);
  // CONTRACT_MANAGER's faste datoer (0x4c7ac0 tidspunkt 0) – 0x867d30
  for (const [adr, n] of [[0xae1048, 7], [0xae1030, 0x1e], [0xae1058, 0x3c], [0xae1010, 0x5b], [0xae1060, 0x79], [0xae1040, 0x98],
    [0xae1090, 0xb6], [0xae1068, 0x16d], [0xae1008, 0x226], [0xae1020, 0x447]] as const) {
    const t = addDays_54c5b0(m, G.TODAY, n); m.w16(adr, t.d); m.w16(adr + 2, t.y); m.w32(adr + 4, t.x);
  }
  // land +0x7f (EU = 2) og nøgle-id'erne skriver buildWageMem (cmKeyIds.ts)
  g.nations.forEach((_n, i) => M.W.natOf(i));
  // alle klubbers pladser (klubber uden plan: tomme pladser, tilstand 0)
  for (const c of Object.values(g.clubs)) writeSlots(S, c.id, g.cmPlan?.[c.id] ? entryOf(g, c.id) : newPlanEntry(), true);
  writePairs(S);
  writeOffers(S);
  t = tick('rest', t);
  yield;
  writeValues(S);
  t = tick('values', t);
  yield;
  buildPositionLists(S, !opts.noStale);
  tick('lists', t);
  return S;
}

/** staff +0x52 som CONTRACT_MANAGER's daglige 0x4c7ec5: 0x4d0c60(staff, kontraktens klub, 0, −1, flag) – flag 1 for menneskets spillere, 0 for
 *  computerens (kontraktens +0x4e |= 4), klemt af en aktiv frikøbsklausul (+0x21); uden kontrakt eller klub 0. (Spillets Player.value er en
 *  anden model – for de små klubbers og de unge spillere op til ×20 originalens; positionslisterne, budgetgrænsen 0x83fbxx og Interested
 *  sammenligner med +0x52.) *Estimeret*: originalen regner computerens spillere på ulige dage – her hver dag. */
function writeValues(S: SlMem): void {
  const { m, c, g } = S;
  const vals = new Map<number, number>(), skipped = new Set<number>(), lazy = new Map<number, [number, number, number]>();
  // (hastighed) spillere, hvis +0x52 ingen læser: ikke i positionslisterne (loadedFilter) og i en klub uden trupplan (ingen 0x83b6e0/0x84a020 for
  // klubben – de skjulte ligaer). Målt (scripts/cm-sl-count.ts OFF=82): dagens kode læser +0x52 hos 10–20 personer, alle i de aktive lande. 0x4d0c60
  // skriver kun stakken og [0xae1080] (den sidst slåede kontrakt – læses aldrig); +0x52 bliver spillets værdi fra buildWageMem.
  // (hastighed, 14/11) computerklubberne med trupplan uden for de aktive lande: værdien regnes først, når klubbens trupplan kører i dag (refreshClub,
  // før noget i klubbens poster er ændret) – ellers læser ingen den (scripts/cm-sl-valcheck.ts: ingen læsninger af de udskudte +0x52, og de udskudte
  // værdier = de straks regnede). Spillerne i parrene (Interested, cmInterestedClubs) regnes altid.
  const loaded = loadedFilter(g), plan = g.cmPlan ?? {}, active = new Set(g.activeNations);
  const inPairs = new Set((g.cmSlPairs ?? []).map(([pid]) => pid));
  const all = ENV.CM_SL_ALLVALUES === '1', check = VALCHECK.on;
  // (hastighed) de udskudte spillere (staleOk – cmSlMem.ts): intet her; touchClub sætter kontraktens +0x4e |= 4 (eller +0x52 = 0 uden kontrakt),
  // og lazyValues regner værdien, når klubben kører (klubber uden trupplan: aldrig)
  const dp = (S.M as { deferredPids?: { has(pid: number): boolean } }).deferredPids;
  for (const [p, st] of S.M.W.players) {
    if (dp && !all && dp.has(p.id)) {
      // (udskudt: VALUES.dp – lazyValues regner dem, der ikke har en værdi endnu)
      // (kontrollen: skyggen får de skrivninger, writeValues ellers gør her)
      const sh = STALECHECK.on ? STALECHECK.shadow : null;
      if (sh) { const k = getContract(sh, st), cl = k ? clubAt(sh, sh.s32(k + 4)) : 0; if (k && cl && sh.s32(cl) === sh.s32(k + 4)) sh.w8(k + 0x4e, sh.u8(k + 0x4e) | 4); else sh.w32(st + 0x52, 0); }
      continue;
    }
    const k = getContract(m, st);
    const club = k ? clubAt(m, m.s32(k + 4)) : 0;
    let v = 0;
    if (k && club && m.s32(club) === m.s32(k + 4)) {
      const human = humanClub_600a50(c, club);
      if (!human) m.w8(k + 0x4e, m.u8(k + 0x4e) | 4);
      const home = p.loan?.from ?? p.club;
      if (!human && !loaded(p) && !all) {
        if (!plan[home]) { skipped.add(p.id); continue; }
        if (!active.has(g.clubs[home]?.nation ?? -1) && !inPairs.has(p.id) && LAZYV) {
          lazy.set(p.id, [st, club, k]);
          if (check) { VALCHECK.eager.set(st, valueAt(S, st, club, k, false)); VALCHECK.pending.add(st); VALCHECK.lazyTotal++; }
          continue;
        }
      }
      // 0x4c7ec5: menneskets spiller med egen udbudspris (Set Staff Transfer Status, +0x4e & 4 ryddet – Player.cmAsk) regnes ikke om: +0x52 = prisen
      v = human && askKept(p) ? askValue(g, p) : valueAt(S, st, club, k, human);
    }
    m.w32(st + 0x52, v);
    vals.set(p.id, v);
  }
  VALUES.set(S.g, { date: S.g.date, v: vals, skipped, lazy, dp: dp && !all ? dp : undefined });
}
/** menneskets spiller med egen udbudspris: kontraktens +0x4e & 4 er ryddet (0x8f80b0), så CONTRACT_MANAGER 0x4c7ec5 regner ikke +0x52 om – den
 *  er prisen fra 0x8ce0e0 (Player.cmAsk, som cmValuesApply) */
export const askKept = (p: Player): boolean => !!p.cmAsk && p.cmAsk.club === p.club && isHumanClub(p.club);
/** +0x52 (£) for en spiller med egen udbudspris */
export const askValue = (g: GameState, p: Player): number => Math.round(p.value * cmGbp(g, payClub(p)));
/** +0x52 for de små hukommelser: dagens 0x4d0c60(staff, klub, 0, −1, menneske) – eller menneskets udbudspris (askKept) */
export function value52(g: GameState, c: CmCtx, p: Player, st: number): number {
  const m = c.m, k = getContract(m, st), cl = k ? clubAt(m, m.s32(k + 4)) : 0;
  if (!k || !cl) return 0;
  const human = humanClub_600a50(c, cl);
  if (human && askKept(p)) return askValue(g, p);
  return playerValue_4d0c60(c, st, cl, 0, -1, human ? 1 : 0) | 0;
}
/** 0x4d0c60(staff, klub, 0, −1, menneske) klemt af en aktiv frikøbsklausul (CONTRACT_MANAGER 0x4c7ec5) */
function valueAt(S: SlMem, st: number, club: number, k: number, human: boolean): number {
  let v = playerValue_4d0c60(S.c, st, club, 0, -1, human ? 1 : 0) | 0;
  if (hasActiveReleaseClause_867b50(S.m, k) && v > S.m.s32(k + 0x21)) v = S.m.s32(k + 0x21);
  return v;
}
/** kontrollen af de udskudte værdier (scripts/cm-sl-valcheck.ts): de straks regnede værdier (personpost → værdi) og afvigelserne */
export const VALCHECK = { on: false, eager: new Map<number, number>(), pending: new Set<number>(), lazyDiff: 0, lazyN: 0, lazyTotal: 0 };
/** dagens +0x52 pr. spiller (£) fra den seneste buildSlMem – cmInterestedClubs og refreshClub */
const VALUES = new WeakMap<GameState, { date: string; v: Map<number, number>; skipped: Set<number>; lazy: Map<number, [number, number, number]>; dp?: { has(pid: number): boolean } }>();
const memValue = (g: GameState, p: Player) => memValueE(VALUES.get(g), g, p);
/** memValue med dagens VALUES-post slået op på forhånd (refreshClub's løkke over alle klubbens spillere) */
const memValueE = (e: ReturnType<typeof VALUES.get>, g: GameState, p: Player) => {
  if (e && e.date === g.date && (e.skipped.has(p.id) || e.lazy.has(p.id) || (e.dp?.has(p.id) && !e.v.has(p.id)))) SL_STATS.skipHit++;
  const v = e && e.date === g.date ? e.v.get(p.id) : undefined;
  return v ?? Math.round(p.value * cmGbp(g, payClub(p)));
};
/** de udskudte værdier for klubbens spillere (refreshClub, før klubbens poster ændres) */
function lazyValues(S: SlMem, cid: number): void {
  const e = VALUES.get(S.g);
  if (!e || e.date !== S.g.date || (!e.lazy.size && !e.dp)) return;
  if (S.byClub) {
    if (S.lvDone?.e !== e) S.lvDone = { e, s: new Set() };
    else if (S.lvDone.s.has(cid)) return;
    S.lvDone.s.add(cid);
  }
  for (const [p, st0] of S.byClub?.get(cid) ?? []) {
    const l = e.lazy.get(p.id) ?? (e.dp?.has(p.id) && !e.v.has(p.id) ? [st0, 0, 0] : null);
    if (!l) continue;
    const st = l[0];
    let club = l[1], k = l[2];
    let v: number;
    if (club) v = valueAt(S, st, club, k, false);
    else {
      // (en udskudt spiller: kontrakten og klubben slås op nu – touchClub har skrevet hans poster)
      k = getContract(S.m, st); club = k ? clubAt(S.m, S.m.s32(k + 4)) : 0;
      v = k && club && S.m.s32(club) === S.m.s32(k + 4) ? valueAt(S, st, club, k, false) : 0;
    }
    if (VALCHECK.on) { VALCHECK.lazyN++; VALCHECK.pending.delete(st); if (VALCHECK.eager.get(st) !== v) VALCHECK.lazyDiff++; }
    S.m.w32(st + 0x52, v);
    e.v.set(p.id, v); e.lazy.delete(p.id);
  }
}

function addBid(S: SlMem, r: number, loan: boolean, lt?: { until: string; share: number }): number {
  const { m, g } = S;
  const buyer = m.s32(r + 8), p = S.byMem.get(m.s32(r + 0xc));
  if (!p || !g.clubs[buyer]) return -1;
  const id = g.nextId.offer++;
  // 0x8be673: indekset skrives tilbage i buddet (+0x20) – 0x84a020 sætter pladsens budmærke +0x17 = det (0x84a9c2); uden det stod mærket 0,
  // og dropDeadBids tog målet af pladsen dagen efter (så 0x849f00 gav trupstatus 7, og spilleren sagde nej i 0x8c0080)
  m.w32(r + 0x20, id);
  const eur = (v: number) => Math.max(0, v);
  // 0x8be300: menneskets sælger får 28 dage (0x8be884 – spillets egen frist bruges), ellers 0x8cc5b0's svartid (også for klubløse)
  const st = (m.u32(G.STAFF) + 0x6e * m.s32(r + 0xc)) >>> 0, k = getContract(m, st);
  const sellerHuman = !!k && (m.u8(k + 0x35) & 0x3f) !== 5 && isHumanClub(m.s32(k + 4));
  const days = sellerHuman ? 28 : responseDelay(S, r);
  // (cmMarketOn) build_bid's klubløse (+0x2f = 1): tilstand 7 – 0x4cd230's tal (egen talrække pr. spiller, køber og dag som cx.rand)
  // 0x8be81e: +0x2f ≠ 0 → tilstand 7 uanset kontrakten – også et kontrakttilbud til en spiller MED kontrakt (build_bid 0x8e6346: 0x84b6f0 og
  // 0x8d0a70 → forkontrakt/Bosman, eller kontrakttype 1/3/5) går direkte til spilleren (ingen sælger svarer). Før kun de klubløse (!k), så
  // forkontrakterne blev til bud på £0, som sælgeren afviste.
  const free7 = !loan && m.u8(r + 0x2f) !== 0;
  let f7 = {};
  // build_bid's tidsnibble (+0x30 & 0xf) og kontraktens udløb (+0x2d) – for alle køb hos en klub (get_offer_completion_date 0x8cee70: 1 = når
  // vinduet åbner (0x8ced40 svarede grund 9), 3/4 = forkontrakt, 5 = kompensation); før kun for kontrakttilbuddene (+0x2f)
  const tmN = m.u8(r + 0x30) & 0xf;
  const until = k && (tmN === 3 || tmN === 4) ? isoOf(m.s16(k + 0x2d), m.u16(k + 0x2f)) : undefined;
  // (også de klubløse: 0x8c2f50 → 0x8c3310(bud, 0) bekræfter for den manglende sælger, og nibble 1 i det lukkede vindue giver 0x8cee70's dato =
  // vinduets første dag → add_future_transfer 0x8cb9a0 – oraklets klubløse, der skriver under 4/6-02)
  const tmx = !loan && (k || free7) ? { tm: tmN, ...(until ? { until } : {}) } : {};
  if (free7) {
    const rr = cmRand(g.seed ?? 0, p.id, buyer, dayNum(g.date), 0x4cd230); const dd = rr(5) + 1;
    f7 = { free7: true, dd, bl: days, r4: rr(2) + 4, ...(k ? { ct: ((m.u8(k + 0x35) << 26) >> 26), exp: isoOf(m.s16(k + 0x2d), m.u16(k + 0x2f)) } : {}) };
  }
  S.events.push({ kind: 'bid', id, buyer, player: p.id, fee: loan ? 0 : eur(m.s32(r + 0x1b)), loan: loan || m.u8(r + 0x1f) === 1,
    months: Math.max(0, s8(m.u8(r + 0x40))), sellOn: Math.max(0, s8(m.u8(r + 0x3f))), lgFee: eur(m.s32(r + 0x35)), lgApps: m.u8(r + 0x39) || 10,
    intFee: eur(m.s32(r + 0x3a)), intApps: m.u8(r + 0x3e) || 10, pub: m.u8(r + 0x2d), neg: m.u8(r + 0x31) & 0xf, max: maxOf(S, buyer, p), days, ...(lt ? { loanUntil: lt.until, loanShare: lt.share } : {}), ...tmx, ...f7 });
  return id;
}

/** TRANSFER_MANAGER::get_offer_response_delay 0x8cc5b0 (oversat, cmGen/) og schedule_offer 0x8c6220's dagsdel: dage til sælgerens svar.
 *  0x8cc5b0: unge talenter (PA > 130, alder < 26, trupstatus > 0, viljen 0x846920 > 3,15 …) 30 tidspunkter = 10 dage, ellers rand(status/10 + 12)
 *  tidspunkter (mindst rand(3) + 1); overgangsvinduet 0x8e8ed0 er 365 dage (landenes TRANSFER_RULES +0x8ac findes ikke i hukommelsen –
 *  2001/02 har ingen vinduer). 0x8c6220: tidspunktet [0xae2c88] + resten; over 2 → næste dag. */
const DELAY_OUT = 0x5e7f0100;
export function responseDelay(S: SlMem, r: number): number {
  const { m } = S;
  m.w8(DELAY_OUT, 0); m.w8(DELAY_OUT + 4, 0);
  slCall(S.c, 0x8cc5b0, m.u32(0xde1f54), r, DELAY_OUT, DELAY_OUT + 4);
  const days = s8(m.u8(DELAY_OUT)), sl = s8(m.u8(DELAY_OUT + 4));
  return Math.max(0, days + (m.u8(G.SLICE) + sl > 2 ? 1 : 0));
}
/** 0x840d80 for køberens plads med spilleren (værdisætningen, køberen højst giver) – pladsen +7 som reserve */
function maxOf(S: SlMem, buyer: number, p: Player): number {
  const { m } = S;
  const ent = (m.u32(S.slm + 0xdc) + 9 * buyer) >>> 0, base = m.u32(ent), id = S.memOf.get(p.id);
  for (let i = 0; i < NSLOT; i++) if (m.s32(base + SLOT * i + 0xf) === id) return Math.max(0, m.s32(base + SLOT * i + 7));
  return Math.round(p.value * cmGbp(S.g, payClub(p)));
}

/** opdaterer en klubs spillere i hukommelsen efter trupplanen (kontraktens +0x3d/+0x3e/+0x3f/+0x4e/+0x4f, værdien) */
export function refreshClub(S: SlMem, cid: number): void {
  const { m, g } = S;
  if (!S.byClub) {
    S.byClub = new Map();
    for (const [p, st] of S.M.W.players) { const h = p.loan?.from ?? p.club; if (!h) continue; const l = S.byClub.get(h) ?? []; l.push([p, st]); S.byClub.set(h, l); }
  }
  touchClub(S, cid);
  lazyValues(S, cid);
  const e = VALUES.get(g);
  const list = S.byClub.get(cid);
  if (!list) return;
  // (hastighed, 5/12) det, refreshClub sidst skrev for spilleren i denne hukommelse (værdien +0x52 og kontraktens 5 bytes): er spillets tal de
  // samme, og står de samme bytes stadig i hukommelsen (RC_CHECK tæller afvigelser), springes skrivningerne over – dagens tilbudskørsler
  // (cmSlOfferInline) genopfrisker alle klubber pr. kørsel
  const rc = (S.rc ??= new Map());
  let last = rc.get(cid);
  if (!last || last.length !== 8 * list.length) { last = new Float64Array(8 * list.length).fill(NaN); rc.set(cid, last); }
  const today = !!e && e.date === g.date;
  let ks = (S.rk ??= new Map()).get(cid);
  if (!ks) { ks = list.map(([p]) => S.M.W.contractOf(p)); S.rk.set(cid, ks); }
  for (let i = 0; i < list.length; i++) {
    const p = list[i][0], st = list[i][1];
    if ((p.loan?.from ?? p.club) !== cid) continue;
    const k = ks[i];
    if (RC_STATS) memValueE(e, g, p);
    const v = (today ? e!.v.get(p.id) : undefined) ?? Math.round(p.value * cmGbp(g, payClub(p)));
    const cc = p.cmContract, o = 8 * i;
    if (cc && k) {
      const b4e = cc.b4e ?? 0, b4f = cc.b4f ?? 0;
      if (last[o] === v && last[o + 1] === k && last[o + 2] === cc.b3d && last[o + 3] === cc.b3e && last[o + 4] === cc.b3f && last[o + 5] === b4e && last[o + 6] === b4f) {
        if (RC_CHECK && (m.s32(st + 0x52) !== v || m.u8(k + 0x3d) !== (cc.b3d & 0xff) || m.u8(k + 0x3e) !== (cc.b3e & 0xff) || m.u8(k + 0x3f) !== (cc.b3f & 0xff) ||
          m.u8(k + 0x4e) !== ((b4e | (m.u8(k + 0x4e) & 4)) & 0xff) || m.u8(k + 0x4f) !== (b4f & 0xff))) RC_MISS.n++;
        continue;
      }
      m.w32(st + 0x52, v);
      m.w8(k + 0x3d, cc.b3d); m.w8(k + 0x3e, cc.b3e); m.w8(k + 0x3f, cc.b3f); m.w8(k + 0x4e, b4e | (m.u8(k + 0x4e) & 4)); m.w8(k + 0x4f, b4f);
      last[o] = v; last[o + 1] = k; last[o + 2] = cc.b3d; last[o + 3] = cc.b3e; last[o + 4] = cc.b3f; last[o + 5] = b4e; last[o + 6] = b4f;
    } else {
      if (last[o] === v && last[o + 1] === -1) { if (RC_CHECK && m.s32(st + 0x52) !== v) RC_MISS.n++; continue; }
      m.w32(st + 0x52, v);
      last[o] = v; last[o + 1] = -1;
    }
  }
}
const RC_CHECK = ENV.CM_SL_RC_CHECK === '1', RC_STATS = ENV.CM_SL_RC_STATS === '1';
/** kontrollen af refreshClub's overspringning (CM_SL_RC_CHECK=1): sprungne spillere, hvis bytes i hukommelsen ikke var de forventede */
export const RC_MISS = { n: 0 };

// ---------------------------------------------------------------- dagens forløb (0x5cccd0) og spilstarten (0x83a1b0)

/** 0x844540(klub, −1): antal pladser med et mål og et budmærke (og forældede mærker ryddes) */
const COUNT_BIDS = ENV.CM_GEN_FAST !== '0';
export function slotsWithBids(S: SlMem, cid: number): number {
  const club = S.clubAdr(cid);
  if (!club) return 0;
  if (COUNT_BIDS && !TRACE.on && !FNP.on && !S.c.probe) {
    // 0x844567–0x844595: med rolle −1 tæller alle roller. Kun tilstand 2 kan
    // rydde forældede mål eller kalde videre; den bruger hele rutinen nedenfor.
    const m = S.m, ent = m.u32(S.slm + 0xdc) + 9 * m.s32(club);
    if (m.u8(ent + 4) !== 2) {
      const base = m.u32(ent);
      let bids = 0;
      for (let i = 0, a = base; i < NSLOT; i++, a += SLOT) {
        if (m.s32(a + 0xf) >= 0 && m.s32(a + 0x17) >= 0) bids++;
      }
      return bids;
    }
  }
  return shared(() => slCall(S.c, 0x844540, S.slm, club, -1)) & 0xff;
}

/** 0x83a730's første kald 0x844660(klub, post) – før trupplanen 0x83cb40: pladser med et mål uden for spillerlisten (+0xf > [0xae2364] − 1) får
 *  −1; et mål, der hverken spiller i klubben (kontrakten 0x4cf5a0, ikke type 5) eller har den som +0x39, og som intet budmærke har (+0x17 = −1),
 *  slippes af ønskelisten 0x843e10(mål, klub, 3, rolle ≠ 0xb) – så lejepladsernes (og de andre pladsers) bud-løse mål søges forfra hver gang
 *  porten åbner (uden den blev PL/D1-mål stående på ikke-ligaklubbernes lejepladser hele foråret – k7-loan-life.ts, 2/12) */
function recheck_844660(S: SlMem, cid: number): void {
  const club = S.clubAdr(cid);
  if (!club) return;
  const ent = (S.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0;
  if (!S.m.u32(ent)) return;
  // porten (dailyGate) har talt +8 op i spillets post – hukommelsens post følger med, før readSlots læser den tilbage
  const e = entryOf(S.g, cid);
  S.m.w8(ent + 4, e.state); S.m.w8(ent + 8, e.counter);
  slRand(S, (f) => S.M.setRand(f), S.g.seed ?? 0, cid, dayNum(S.g.date), 0x844660);
  shared(() => slCall(S.c, 0x844660, S.slm, club, ent), S);
  readSlots(S, cid);
}

/** efter trupplanen for klubben (0x83a730 / 0x83a1b0 / 0x84abe0): de slupne mål af ønskelisten (0x843e10(mål, klub, 3, 0)) og 0x83b6e0 */
export function afterPlan(S: SlMem, cid: number, dropped: number[], droppedIdx?: number[]): void {
  const club = S.clubAdr(cid);
  if (!club) return;
  refreshClub(S, cid);
  writeSlots(S, cid, entryOf(S.g, cid), true);
  const base = S.m.u32((S.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0);
  for (let k = 0; k < dropped.length; k++) {
    const id = S.memOf.get(dropped[k]);
    if (id === undefined) continue;
    if (!onList(S, id, cid)) continue;
    // 0x83d0ed kalder 0x843e10(mål, klub, 3, 0), mens pladsen endnu har målet (+0xf) – tilstand 3 (0x8441e7) rydder den og giver den datoen
    // i dag + 120 (0x54c8e0(i dag, 0x78) → +0x1b/+0x1d), så pladsens næste mål lever til den dato (0x83d012 springer den over, til datoen er
    // passeret). Planen her har allerede ryddet +0xf, så målet sættes tilbage i pladsen før kaldet – ellers fandt 0x843e10 ingen plads, datoen
    // blev stående passeret, og pladsens næste mål blev ryddet ved næste plan (vores mål levede ≤ 14 dage, oraklets op til 120)
    const ix = droppedIdx?.[k];
    if (ix !== undefined) for (let i = 0; i < NSLOT; i++) {
      const a = base + SLOT * i;
      if (S.m.u8(a) === 0xb && S.m.u8(a + 0x23) === ix && S.m.s32(a + 0xf) === -1) { S.m.w32(a + 0xf, id); break; }
    }
    shared(() => slCall(S.c, 0x843e10, S.slm, (S.m.u32(G.STAFF) + 0x6e * id) >>> 0, club, 3, 0));
  }
  slRand(S, (f) => S.M.setRand(f), S.g.seed ?? 0, cid, dayNum(S.g.date), 0x83b6e0);
  MEMO_69.clear(); MEMO_FC.clear(); MEMO_FC_SM = S.m.u32(0xb67a44); memo69On = MEMO69;
  const rec: number[] = [];
  B6REC = FAST_ON ? rec : null; B6DEPTH = 0;
  B6CID = cid;
  // fnreplay (dq-05f): pladserne ved indgangen til 0x83b6e0 (scripts/fntrace/adapters.ts slotSummary læser dem fra hukommelsen)
  if (FNP.on) { const sum = slotSummary(S.m, S.m.u32((S.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0), (h) => { const p = h > -1 ? S.byMem.get(h) : undefined; return p ? (p.last ?? '').replace(/ /g, '_') : String(h); }); FNP.on(0x83b6e0, { club: cid, sum } as unknown as Record<string, number>); }
  try { shared(() => slCall(S.c, 0x83b6e0, S.slm, club), S); } finally { B6CID = -1; memo69On = false; MEMO_69.clear(); MEMO_FC.clear(); B6REC = null; }
  readSlots(S, cid);
  const base2 = S.m.u32((S.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0);
  b6Staff = FAST_ON ? new Set(rec.map((a) => (a - base2) / SLOT)) : null;
  try { for (const h of afterBudgetHooks) h(S.g, cid); } finally { b6Staff = null; }
}
/** stabspladserne (indeks efter 0x83b6e0's sortering), som 0x83b6e0 kaldte 0x83f3a0 for (0x83babc) – kun under afterBudgetHooks; null = ukendt
 *  (CM_SL_FASTHOST=0). Oraklet 14/7: 0x83b6e0 behandler kun de første pladser efter sorteringen (stop ved den 4. åbne spillerplads), så de
 *  fleste stabspladser får hverken budget eller søgning (292 stabskald af 3.140; før søgte vi alle åbne stabspladser – 7.472) */
let b6Staff: Set<number> | null = null;
export const b6StaffSlots = (): Set<number> | null => b6Staff;
/** fnreplay (dq-05f): spillerpladserne (rolle 0xb) i sorteret rækkefølge: idx(+0x23)/gruppe(+0x24) T(+3) b7(+7) bb(+0xb) mål/indehaver/bud */
export function slotSummary(m: CmMem, base: number, nm?: (id: number) => string): string {
  const r: string[] = [];
  for (let i = 0; i < NSLOT; i++) {
    const a = base + SLOT * i;
    if (m.u8(a) !== 0xb) continue;
    r.push(`${m.u8(a + 0x23)}/${m.u8(a + 0x24)}:${m.s32(a + 3)},${m.s32(a + 7)},${m.s32(a + 0xb)}${m.s32(a + 0xf) > -1 ? 'F' : ''}${m.s32(a + 0x13) > -1 ? 'H' : ''}${m.s32(a + 0x17) !== -1 ? 'B' : ''}${nm ? `[${m.u16(a + 1).toString(16)} ${nm(m.s32(a + 0x13))}]` : ''}`);
  }
  return r.join(' ');
}
let B6REC: number[] | null = null, B6DEPTH = 0, B6CID = -1, SL_CUR: SlMem | null = null;
const CV3F = { n: 3, thisEcx: true, calleeClean: true };
/** 0x83f3a0 fra 0x83b6e0 (@0x83bab7): pladsen noteres (stabspladser), så kører den oversatte; rekursive kald (0x840d46) noteres ikke */
function host_83f3a0(R: X86): number {
  if (B6REC && B6DEPTH === 0) { const slot = R.m.u32(R.esp >>> 0); if (R.m.u8(slot) !== 0xb) B6REC.push(slot); }
  const esp = R.esp;
  B6DEPTH++;
  const slot0 = R.m.u32(R.esp >>> 0), b70 = R.m.s32(slot0 + 7), t0 = R.m.s32(slot0 + 3);
  try { R.callSlow(0x83f3a0, CV3F); } finally { B6DEPTH--; }
  const r = R.eax | 0;
  // fnreplay (dq-05c): spillerpladserne fra 0x83b6e0 (0x83babc) – rolle, T +3, budget +7 ved indgangen, målet +0xf efter
  if (FNP.on && SL_CUR && B6DEPTH === 0) {
    const S = SL_CUR, clubA = R.m.u32((R.esp + 4) >>> 0);
    let cid = B6CID;
    if (cid < 0) for (const k in S.g.clubs) if (S.clubAdr(+k) === clubA) { cid = +k; break; }
    const base = R.m.u32((R.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0), tg = R.m.s32(slot0 + 0xf), p = tg >= 0 ? S.byMem.get(tg) : undefined;
    FNP.on(0x83f3a0, { pl: 1, src: B6CID >= 0 ? 1 : 0, club: cid, job: R.m.u8(slot0), slot: (slot0 - base) / SLOT, T: t0, budget: b70, target: p ? p.id : tg >= 0 ? -2 : -1 });
  }
  R.esp = esp;
  return r;
}
function onList(S: SlMem, id: number, cid: number): boolean {
  const { m, slm } = S;
  const A = m.u32(slm), n = m.s32(slm + 0x10);
  for (let i = 0; i < n; i++) if (m.s32(A + 8 * i) === id && m.s32(A + 8 * i + 4) === cid) return true;
  return false;
}

/** Bosman F532: efter et managerskifte venter planen i tilstand 2 på sidste bud.
 *  Den normale afslutning 0x84aeb0 rydder kun i tilstand 1. */
function clearBidMarks(S: SlMem, club: number, staff: number): void {
  const { m } = S;
  const ent = m.u32(S.slm + 0xdc) + 9 * m.u32(club);
  if (m.u8(ent + 4) !== 2) { slCall(S.c, 0x84aeb0, S.slm, club, staff); return; }
  const base = m.u32(ent), target = m.s32(staff);
  if (!base || target < 0) return;
  for (let i = 0; i < NSLOT; i++) {
    const slot = base + SLOT * i;
    if (m.u8(slot) === 0xb && m.s32(slot + 0xf) === target) m.w32(slot + 0x17, -1);
  }
}

/** Et afsluttet bud uden handel (afvist, trukket, udløbet – i spillet: ikke længere åbent i g.offers, og målet er ikke kommet til klubben):
 *  TRANSFER_MANAGER::reject_transfer_offer 0x8bf680's del for køberens ønskeliste – 0x84aeb0(køber, staff) rydder budmærket +0x17 på
 *  pladserne med ham, og har køberen en plads med ham (0x849ce0(køber, staff, 0, 0)), fjernes han som mål 0x843e10(staff, køber, 1, rolle ≠ 0xb)
 *  (som genudfylder pladsen). Uden det stod pladserne med et afvist bud låst resten af sæsonen (14/11). Computer → computer-buddene lukkes nu i
 *  dagsbehandlingen i samme øjeblik som i originalen (cmSlBidClosed fra transfers.ts cmTmClose – før her næste morgen); her tages kun de bud,
 *  der er lukket uden for den (menneskets svar mellem to dage) – næste morgen før klubløkken, så intet i ønskelisterne kører imellem. */
export const SL_DROP = { n: 0 };
function dropDeadBids(S: SlMem): void {
  if (ENV.CM_SL_DROP === '0') return;
  const { g, m } = S;
  const open = new Map<number, TransferOffer>();
  // (et aftalt fremtidigt skifte – add_future_transfer 0x8cb9a0, tilstand 0x13 – er ikke afvist: buddet står i tabellen til skiftet 0x8cbbe0, og
  // ingen af afslagsvejene 0x8bf680/0x8bfa30/0x8bfcb0 kører 0x84aeb0/0x843e10 for det. Før ryddede vi pladsen dagen efter aftalen, så køberen
  // fandt et nyt mål til den og bød igen – i det lukkede vindue blev hvert køb til endnu et ventende køb)
  for (const o of g.offers) if (o.status === 'pending' || o.status === 'negotiating' || o.status === 'countered' || (o.status === 'accepted' && o.cmFut)) open.set(o.id, o);
  for (const [k, st] of Object.entries(g.cmPlan ?? {})) {
    const cid = +k;
    // F532 i ældre spil: nummeret kan være genbrugt, eller spilleren allerede i klubben.
    // Fjern kun budmærket; den nye manager vurderer selv pladserne, når sidste bud er slut.
    if (st.st === 2) {
      let repaired: PlanEntry | undefined;
      for (let i = 0; i < st.s.length; i++) {
        const r = st.s[i];
        if (r[0] !== 0xb || r[5] < 0) continue;
        const o = open.get(r[5]);
        if (o && ((o.buyer === cid && o.player === r[3]) || (o.seller === cid && o.swap?.includes(r[3])))) continue;
        (repaired ??= entryOf(g, cid)).slots[i].s17 = -1;
      }
      if (repaired) { storeEntry(g, cid, repaired); writeSlots(S, cid, repaired, true); }
      continue;
    }
    const drop: number[] = [];
    for (const r of st.s) {
      if (r[3] < 0 || r[5] < 0 || open.has(r[5])) continue;
      const p = g.players[r[3]];
      // (kommet til klubben – også som lejespiller: så er pladsen udfyldt)
      if (!p || p.club === cid || (p.loan?.from ?? p.club) === cid || drop.includes(p.id)) continue;
      drop.push(p.id);
    }
    if (!drop.length) continue;
    const club = S.clubAdr(cid);
    if (!club) continue;
    refreshClub(S, cid);
    S.M.setRand(cmRand(g.seed ?? 0, cid, dayNum(g.date), 0x8bf680));
    for (const pid of drop) {
      const id = S.memOf.get(pid);
      if (id === undefined) continue;
      const staff = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
      shared(() => {
        clearBidMarks(S, club, staff);
        const sl = slCall(S.c, 0x849ce0, S.slm, club, staff, 0, 0) >>> 0;
        if (sl) slCall(S.c, 0x843e10, S.slm, staff, club, 1, m.u8(sl) !== 0xb ? 1 : 0);
      }, S);
      SL_DROP.n++;
    }
    readSlots(S, cid);
  }
}

/** dagens hukommelse, mens transfers.ts behandler de forfaldne bud (dueHook) – cmSlMoved bruger den i stedet for at bygge en ny */
let DUE_S: SlMem | null = null;
/** dagens hukommelse, mens klubløkken kører trupplanen 0x83cb40 (cmSquadPlanGame.ts planPlayer) */
let PLAN_S: SlMem | null = null;
/** 0x83cb40's forhandlingsflag for spilleren i dagens TRANSFER_MANAGER [0xde1f54] (trin 5 @0x83d2xx og trin 7): [0x8cca10(staff, 0) – et aftalt
 *  fremtidigt skifte (+0x86e-flaget 0x10, writeFutFlags), 0x8c5cf0(staff, 0, 0) – åbne bud, 0x8c5e40(staff, 0)]. null uden dagens hukommelse
 *  (spilstarten, managerskiftet) eller når spilleren ikke er i den */
export function planDeals(pid: number): [boolean, boolean, boolean] | null {
  const S = PLAN_S;
  if (!S) return null;
  const id = S.memOf.get(pid);
  if (id === undefined) return null;
  const m = S.m, tm = m.u32(0xde1f54), st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  return shared(() => [slCall(S.c, 0x8cca10, tm, st, 0) !== 0, slCall(S.c, 0x8c5cf0, tm, st, 0, 0) !== 0, slCall(S.c, 0x8c5e40, tm, st, 0) !== 0], S);
}
export const SL_CLOSED = { n: 0, refill: 0 };

/** Et computer → computer-bud lukkes i TRANSFER_MANAGER's dagsbehandling (process_due_offer 0x8c63a0 – transfers.ts cmTmClose), i samme
 *  øjeblik, som originalen gør det (før: dropDeadBids næste morgen). Alle afslagsveje rydder køberens budmærker: 0x84aeb0(køber, staff) og
 *  0x84aeb0(spillerens kontraktklub, x) for byttespillerne (buddets liste +4). refill (afvist 0x8bf680 @0x8bf8aa, lejebud afvist 0x8bfa30
 *  @0x8bfc61, trukket 0x8bfcb0 @0x8bfeea, faldet 0x8c44e0 @0x8c46e8, spilleren siger nej 0x8c0080 @0x8c039e): har køberen en plads med ham
 *  (0x849ce0(køber, staff, buddets +0x11 ≠ 0xb, 0)), fjernes han som mål 0x843e10(staff, køber, 1, pladsens rolle ≠ 0xb), som genudfylder pladsen
 *  (0x83f3a0); refill 2: handle_player_rejected_terms 0x8c28c0 @0x8c2b13 kalder 0x843e10(staff, køber, 1, +0x11 ≠ 0xb) uden 0x849ce0 (kun en
 *  computerkøber – transfers.ts).
 *  0x8bf680/0x8bfcb0's hale: sælgeren er en computerklub (0x600a50(kontraktklub, 0, 1, 0, 0) = 0) → byttespillerne med parret (x, køber) på
 *  ønskelisten (0x842080) får 0x843e10(x, køber, 1, 0). Uden refill (kun mærket): collapse_offers_for_player 0x8c47d0, lejens 0x8c0660/0x8c2180.
 *  Uden dagens hukommelse (bud lukket uden for dagsbehandlingen) tager dropDeadBids det næste morgen, før klubløkken. */
export function cmSlBidClosed(g: GameState, o: { buyer: number; player: number; swap?: number[] }, refill: 0 | 1 | 2): void {
  const S = DUE_S;
  if (!S || !cmShortlistOn(g) || !g.cmPlan?.[o.buyer] || ENV.CM_SL_DROP === '0') return;
  const { m } = S;
  const id = S.memOf.get(o.player), club = S.clubAdr(o.buyer);
  if (id === undefined || !club) return;
  const staffOf = (mid: number) => (m.u32(G.STAFF) + 0x6e * mid) >>> 0;
  const staff = staffOf(id), p = g.players[o.player];
  const kClub = p ? S.clubAdr(p.loan?.from ?? p.club) : 0;
  refreshClub(S, o.buyer); writeSlots(S, o.buyer, entryOf(g, o.buyer), true);
  S.M.setRand(cmRand(g.seed ?? 0, o.buyer, dayNum(g.date), 0x8bf680));
  SL_CLOSED.n++;
  shared(() => {
    clearBidMarks(S, club, staff);
    for (const x of o.swap ?? []) { const xm = S.memOf.get(x); if (kClub && xm !== undefined) clearBidMarks(S, kClub, staffOf(xm)); }
    if (!refill) return;
    // (buddets +0x11: køb og leje af en spiller = 0xb – addBid)
    if (refill === 2) { slCall(S.c, 0x843e10, S.slm, staff, club, 1, 0); SL_CLOSED.refill++; return; }
    const sl = slCall(S.c, 0x849ce0, S.slm, club, staff, 0, 0) >>> 0;
    if (sl) { slCall(S.c, 0x843e10, S.slm, staff, club, 1, m.u8(sl) !== 0xb ? 1 : 0); SL_CLOSED.refill++; }
    const seller = p ? p.loan?.from ?? p.club : 0;
    if (o.swap?.length && kClub && seller && !isHumanClub(seller))
      for (const x of o.swap) { const xm = S.memOf.get(x); if (xm !== undefined && (slCall(S.c, 0x842080, S.slm, staffOf(xm), club) & 0xff)) slCall(S.c, 0x843e10, S.slm, staffOf(xm), club, 1, 0); }
  }, S);
  readSlots(S, o.buyer);
  readPairs(S);
}
export const SL_MOVED = { n: 0, slot: 0, holder: 0, own: 0, old: 0 };

/** Ønskelisternes del af et klubskifte, før spilleren skifter (staff +0x39 er stadig den gamle klub):
 *  TRANSFER_MANAGER::move_player_to_club 0x8c9720, 0x8c9a58–0x8c9cd2:
 *   – den nye klub er en computerklub (0x600a50(klub, 0, 1, 0, 0) = 0): den første af pladserne 0..24 med ham som mål (+0xf) og rolle 0xb:
 *     har pladsen en indehaver (+0x13 > −1), hvis kontrakt (0x4cf5a0) er med den nye klub, falder indehaverens +0x3d med 50 (0x4cf5f0(indehaver,
 *     klub), højst −100 – 0x8c9be0) og 0x842c00(indehaver, 0). (0x6e6340(staff, −1, 0x5e82, klub, −1, 0) → [esp+0x30] og flaget [esp+0x20],
 *     som 0x8c9fb0/0x8ca461 bruger til nyheden 0x7c5fe0 og spillerens omdømme, er ikke porteret her.)
 *   – står parret (staff, ny klub) på ønskelisten (0x842080): 0x843e10(staff, ny klub, 2, buddets +0x11 ≠ 0xb) – målet bliver pladsens
 *     indehaver (0x844112: +0x13 = ham, +0x17 = −1, +7 = +0xb = 0, dato + 120, kontraktens +0x4f-nibble, klubbens +8 = 100);
 *   – den gamle klub (+0x39 ≠ ny): 0x843e10(staff, gammel, 4, 2) (0x8441db: indehaver/mål ham → −1);
 *   – er han udlejet (+0x39 ≠ kontraktens klub, 0x4cf6d0): 0x843e10(staff, kontraktens klub, 4, 2).
 *  og finalise_transfer 0x8c9390's hale 0x8c965d–0x8c9701: 0x84aeb0(køber, staff) – køberens budmærker +0x17 på pladserne med ham ryddes –
 *  og 0x84aeb0(spillerens kontraktklub, x) for byttespillerne (buddets liste +4).
 *  Uden dette blev pladserne stående med målet, der var kommet, og et budmærke til et lukket bud: trupplanen 0x83cb40 springer pladser med
 *  budmærke over (trin 4), så de hang resten af sæsonen (6/10-01: 193 pladser mod oraklets 1) og klubberne fandt færre nye mål – især
 *  lejespillere (0x84a020 @0x84aab7 kræver et mål med +0x4e bit 2). */
export function cmSlMoved(g: GameState, p: Player, to: number, buyer: number, swap: number[] = []): void {
  if (!cmShortlistOn(g) || !g.cmPlan || ENV.CM_SL_MOVED === '0') return;   // (CM_SL_MOVED=0: til målinger før/efter)
  const from = p.club, home = p.loan?.from ?? p.club;
  // (0x843e10(staff, gammel klub, 4, 2) @0x843e6c: 0x842180's interesserede klubber – parrene med ham – får 0x843e10(staff, klub, 1, 2): målet
  // ryddes og pladsen genudfyldes 0x83f3a0. Før læste vi kun køberens/sælgerens pladser tilbage, så de andre klubbers nye mål gik tabt, og
  // pladsen stod med en spiller, der var solgt til en anden – til næste trupplan)
  const interested = (g.cmSlPairs ?? []).filter(([pid]) => pid === p.id).map(([, c]) => c);
  const clubs = [...new Set([to, from, home, buyer, ...interested].filter((c) => c && g.cmPlan![c]))];
  if (!clubs.length) return;
  const own = !DUE_S;
  const S = DUE_S ?? buildSlMem(g);
  try {
    const { m } = S;
    const id = S.memOf.get(p.id);
    if (id === undefined) return;
    SL_MOVED.n++;
    const staffOf = (mid: number) => (m.u32(G.STAFF) + 0x6e * mid) >>> 0;
    const st = staffOf(id);
    for (const c of clubs) { refreshClub(S, c); writeSlots(S, c, entryOf(g, c), true); }
    S.M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x8c9720));
    const toAdr = S.clubAdr(to);
    let holderPid = -1;
    shared(() => {
      if (toAdr && g.cmPlan![to] && !humanClub0(g, to)) {
        const base = m.u32((m.u32(S.slm + 0xdc) + 9 * to) >>> 0);
        for (let i = 0; i < 0x19 && base; i++) {
          const a = base + SLOT * i;
          if (m.s32(a + 0xf) !== id || m.u8(a) !== 0xb) continue;
          SL_MOVED.slot++;
          const h = m.s32(a + 0x13);
          if (h > -1) {
            const hs = staffOf(h), hk = getContract(m, hs);
            if (hk && (m.u8(hk + 0x35) & 0x3f) !== 5 && m.s32(hk + 4) === to) {
              const k = contractForClub_4cf5f0(S.c, hs, toAdr);
              if (k) { const v = s8(m.u8(k + 0x3d)) - 50; m.w8(k + 0x3d, v < -100 ? -100 : v); }
              slCall(S.c, 0x842c00, S.slm, hs, 0);
              holderPid = S.byMem.get(h)?.id ?? -1;
              SL_MOVED.holder++;
            }
          }
          break;
        }
      }
      if (toAdr && (slCall(S.c, 0x842080, S.slm, st, toAdr) & 0xff)) { slCall(S.c, 0x843e10, S.slm, st, toAdr, 2, 0); SL_MOVED.own++; }
      const fromAdr = from ? S.clubAdr(from) : 0;
      if (fromAdr && from !== to) { slCall(S.c, 0x843e10, S.slm, st, fromAdr, 4, 2); SL_MOVED.old++; }
      const homeAdr = home ? S.clubAdr(home) : 0;
      if (homeAdr && home !== from && p.loan) slCall(S.c, 0x843e10, S.slm, st, homeAdr, 4, 2);
      const bAdr = buyer ? S.clubAdr(buyer) : 0;
      if (bAdr) clearBidMarks(S, bAdr, st);
      // (byttespillerne: ebx = spillerens kontraktklub efter skiftet – køberen ved køb)
      const kAdr = S.clubAdr(p.loan ? home : to);
      for (const x of swap) { const xm = S.memOf.get(x); if (kAdr && xm !== undefined) clearBidMarks(S, kAdr, staffOf(xm)); }
    }, S);
    for (const c of clubs) readSlots(S, c);
    readPairs(S);
    if (holderPid > -1) {
      const hp = g.players[holderPid], cc = hp ? (hp.loan && hp.loan.from !== to ? hp.loan.cmK : hp.cmContract) : undefined;   // 0x4cf5f0(staff, to)
      const k = hp && toAdr ? contractForClub_4cf5f0(S.c, staffOf(S.memOf.get(holderPid)!), toAdr) : 0;
      if (cc && k) cc.b3d = s8(m.u8(k + 0x3d));
    }
  } finally {
    if (own) (S.m as SparseMem).release();
  }
}

/** (hastighed, 8/12 – 14/6-hænget) lejeløkkens fælles hukommelse: season.ts' lejeløkker (endDueLoansDaily/contractsAndLoansGen) bygger
 *  hukommelsen højst én gang (første cmSlLoanEnded) i stedet for én buildSlMem pr. leje (893 lejer 14/6-2027 → 141 s). cmSlLoanEnded holder den
 *  synkron (lejeklubbens pladser, parrene, +0x39 og lejekontrakten – som originalens vedvarende hukommelse); alt andet, der ændrer spillernes klub i
 *  løkken, eller en anden buildSlMem (de deler grundhukommelsen) kasserer den (cmSlLoanBatchDirty), så næste leje bygger en ny.
 *  Ikke bit for bit som en ny opbygning pr. leje: de hjemsendte spilleres øvrige poster (writeRec) skrives ikke igen, så 0x843e10's genudfyldning
 *  kan se dem anderledes (14/6-2027: parrene afviger fra leje 289 af 892). CM_SL_LOANBATCH=0: en opbygning pr. leje (referencen). */
/** Ønskelisternes del af pensioneringen – PLAYER_REGEN process_retirements 0x7a59e0 @0x7a5c37–0x7a5c76 (efter 0x775ba0, mens staff +0x39 endnu
 *  er klubben): Shortlist_Manager [[0xde1f54]+0x856] ≠ 0 → har han en klub, 0x843e10(staff, klub, 4, 2) (0x8441db: klubbens pladser med ham som
 *  indehaver/mål → −1; @0x843e6c får de interesserede klubber – parrene med ham – 0x843e10(staff, klub, 1, 2): målet ryddes, pladsen genudfyldes
 *  0x83f3a0); så altid 0x842b00(staff, 0) (de tilbageværende par: tæller +8 = 100, ingen budmærker); har han en klub, klubbens tæller = 100
 *  (0x7a5c76). 0x7abac0 (regen'en) rører ikke ønskelisten (oprydningen 0x775ba0 … 0x4d0bd0 er landshold/kendskab/statistik/historik/disciplin/
 *  skader/stridigheder/kontrakter) – oraklet ph-7abac0-keep-snap: 0 par og 0 pladser med dagens regens' pladser før og efter (scripts/
 *  regen-cleanup-shadow.ts). Før gik den pensionerede bare ud af hukommelsen: klubbernes pladser beholdt ham som mål til næste trupplan
 *  (tælleren rørte sig ikke), og ingen klub planlagde igen. Dagens pensioneringer deler én hukommelse (cmSlRetireBatch), bygget før den første. */
let RET_BATCH: { S?: SlMem; touched: Set<number>; staffFix: [number, number][] } | null = null;
export const SL_RETIRED = { n: 0, builds: 0 };
export function cmSlRetireBatchBegin(): void { cmSlRetireBatchEnd(); RET_BATCH = { touched: new Set(), staffFix: [] }; }
export function cmSlRetireBatchEnd(g?: GameState): void {
  const B = RET_BATCH;
  RET_BATCH = null;
  if (!B?.S || !g) { if (B?.S) (B.S.m as SparseMem).release(); return; }
  // (stabens pensioneringer i samme løkke sætter tælleren i spillet – cmStaffRetire 0x7a5c76 – den bevares)
  try { for (const c of B.touched) { const k = g.cmPlan?.[c]?.c === 100; readSlots(B.S, c); if (k) cmPlanKick(g, c); } for (const [c, sid] of B.staffFix) staffSlotsCleared(B.S, c, sid); readPairs(B.S); }
  finally { (B.S.m as SparseMem).release(); }
}
/** klubberne, cmSlRetired arbejder på (tom: ingen hukommelse) */
function retiredClubs(g: GameState, p: Player): number[] {
  if (!cmShortlistOn(g) || !g.cmPlan || ENV.CM_SL_RETIRED === '0') return [];   // (CM_SL_RETIRED=0: til målinger før/efter)
  // (uden klub med trupplan og uden par gør de tre kald intet – ingen hukommelse)
  const club = p.club ?? 0;
  const interested = (g.cmSlPairs ?? []).filter(([pid]) => pid === p.id).map(([, c]) => c);
  return [...new Set([club, ...interested].filter((c) => c && g.cmPlan![c]))];
}
/** klubberne, cmSlStaffRetired arbejder på (tom: ingen hukommelse) */
function staffRetiredClubs(g: GameState, s: Staff): number[] {
  if (!cmShortlistOn(g) || !g.cmPlan || ENV.CM_SL_RETIRED === '0') return [];
  return Object.keys(g.cmPlan).map(Number).filter((c) => g.cmPlan![c]?.s?.length && (entryOf(g, c).slots.some((sl) => sl.role !== 0xb && (sl.f === s.id || sl.s13 === s.id))));
}
/** RETIRE_SL.prep: dagens fælles hukommelse med yield, lige før cmSlRetired/cmSlStaffRetired ville bygge den synkront (samme tilstand) */
function* cmSlRetirePrepGen(g: GameState, who: { p?: Player; s?: Staff }): DayGen {
  const B = RET_BATCH;
  if (DUE_S || !B || B.S) return;
  if (!(who.p ? retiredClubs(g, who.p) : who.s ? staffRetiredClubs(g, who.s) : []).length) return;
  B.S = yield* buildSlMemGen(g); SL_RETIRED.builds++;
}
export function cmSlRetired(g: GameState, p: Player): void {
  const club = p.club ?? 0;
  const clubs = retiredClubs(g, p);
  if (!clubs.length) return;
  const B = DUE_S ? null : RET_BATCH;
  const own = !DUE_S && !B;
  let S: SlMem;
  if (DUE_S) S = DUE_S;
  else if (B) { if (!B.S) { B.S = buildSlMem(g); SL_RETIRED.builds++; } S = B.S; }
  else { S = buildSlMem(g); SL_RETIRED.builds++; }
  const touched = B?.touched ?? new Set<number>();
  try {
    const { m } = S;
    const id = S.memOf.get(p.id);
    if (id === undefined) return;
    SL_RETIRED.n++;
    const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
    const fresh = clubs.filter((c) => !touched.has(c));
    for (const c of fresh) { refreshClub(S, c); writeSlots(S, c, entryOf(g, c), true); touched.add(c); }
    S.M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x7a5c55));
    const cAdr = club ? S.clubAdr(club) : 0;
    shared(() => {
      if (cAdr) slCall(S.c, 0x843e10, S.slm, st, cAdr, 4, 2);
      slCall(S.c, 0x842b00, S.slm, st, 0);
      if (club && g.cmPlan![club]) m.w8((m.u32(S.slm + 0xdc) + 9 * club + 8) >>> 0, 100);
    }, S);
    if (own || DUE_S) { for (const c of clubs) readSlots(S, c); readPairs(S); }
  } finally {
    if (own) (S.m as SparseMem).release();
  }
}

/** stabens pladser (trupplanens hale, ikke 0xb) bærer spillets stabs-id'er, som readSlots tager fra den forrige plan: hvor hukommelsen nu har −1
 *  for den pensionerede stabsperson (0x843e10 → 0x8441db: indehaver/mål → −1, budmærket +0x17 med), bliver planens felt −1 */
function staffSlotsCleared(S: SlMem, cid: number, sid: number): void {
  const e = entryOf(S.g, cid), base = S.m.u32((S.m.u32(S.slm + 0xdc) + 9 * cid) >>> 0);
  let hit = false;
  e.slots.forEach((sl, i) => {
    if (sl.role === 0xb || (sl.f !== sid && sl.s13 !== sid)) return;
    const a = base + SLOT * i;
    let h = false;
    if (sl.f === sid && S.m.s32(a + 0xf) === -1) { sl.f = -1; h = true; }
    if (sl.s13 === sid && S.m.s32(a + 0x13) === -1) { sl.s13 = -1; h = true; }
    if (h) { sl.s17 = S.m.s32(a + 0x17); hit = true; }
  });
  if (hit) storeEntry(S.g, cid, e);
}
/** Stabens del af samme blok – 0x7a59e0 @0x7a5c37–0x7a5c76 er fælles for spillere og ikke-spillere (+0x61 = 0, cmStaffRetire.settleStaff):
 *  0x843e10(staff, klub, 4, 2) rydder klubbens stabspladser med ham som indehaver/mål (oraklet ph-7a59e0-keep-snap 189/192-2002: 3 pladser,
 *  scripts/retire-sl-shadow.ts NPONLY=1 viser forskellen), 0x842b00(staff, 0) (ingen par med stab), tælleren = 100 (cmPlanKick i settleStaff).
 *  Uden plads med ham i nogen trupplan gør kaldene intet (ingen hukommelse). */
export function cmSlStaffRetired(g: GameState, s: Staff): void {
  const clubs = staffRetiredClubs(g, s);
  if (!clubs.length) return;
  const B = DUE_S ? null : RET_BATCH;
  const own = !DUE_S && !B;
  let S: SlMem;
  if (DUE_S) S = DUE_S;
  else if (B) { if (!B.S) { B.S = buildSlMem(g); SL_RETIRED.builds++; } S = B.S; }
  else { S = buildSlMem(g); SL_RETIRED.builds++; }
  const touched = B?.touched ?? new Set<number>();
  try {
    const { m } = S;
    const smi = (S.M as { staffMemId?: (sid: number) => number | undefined }).staffMemId;
    const id = smi?.(s.id);
    if (id === undefined) return;
    SL_RETIRED.n++;
    const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
    const club = s.club ?? 0;
    const all = [...new Set([...clubs, ...(club && g.cmPlan![club] ? [club] : [])])];
    for (const c of all.filter((c) => !touched.has(c))) { refreshClub(S, c); writeSlots(S, c, entryOf(g, c), true); touched.add(c); }
    S.M.setRand(cmRand(g.seed ?? 0, -1 - s.id, dayNum(g.date), 0x7a5c55));
    const cAdr = club ? S.clubAdr(club) : 0;
    shared(() => {
      if (cAdr) slCall(S.c, 0x843e10, S.slm, st, cAdr, 4, 2);
      slCall(S.c, 0x842b00, S.slm, st, 0);
      if (club && g.cmPlan![club]) m.w8((m.u32(S.slm + 0xdc) + 9 * club + 8) >>> 0, 100);
    }, S);
    if (B && !DUE_S) for (const c of all) B.staffFix.push([c, s.id]);
    else { for (const c of all) { readSlots(S, c); staffSlotsCleared(S, c, s.id); } readPairs(S); }
  } finally {
    if (own) (S.m as SparseMem).release();
  }
}

RETIRE_SL.staff = cmSlStaffRetired;
RETIRE_SL.gone = cmSlRetired; RETIRE_SL.begin = cmSlRetireBatchBegin; RETIRE_SL.end = cmSlRetireBatchEnd; RETIRE_SL.prep = cmSlRetirePrepGen;

let LOAN_BATCH: { S?: SlMem } | null = null;
export const SL_LOANEND = { n: 0, builds: 0 };
export function cmSlLoanBatchBegin(): void { cmSlLoanBatchEnd(); if (ENV.CM_SL_LOANBATCH !== '0') LOAN_BATCH = {}; }
export function cmSlLoanBatchDirty(): void { if (LOAN_BATCH?.S) { (LOAN_BATCH.S.m as SparseMem).release(); LOAN_BATCH.S = undefined; } }
export function cmSlLoanBatchEnd(): void { cmSlLoanBatchDirty(); LOAN_BATCH = null; }

/** Ønskelisternes del af lejens slutning – CONTRACT_MANAGER::end_loan 0x4d07e0 @0x4d0a44–0x4d0a70, før +0x39 sættes til kontraktklubben
 *  (0x4d0ad0): edi = staff +0x39 (lejeklubben; B-hold → hovedklubben 0x540a50 @0x4d0834–0x4d0855). Har en af lejeklubbens pladser ham
 *  (0x849ce0(lejeklub, staff, 0, 0) ≠ 0 – mål +0xf eller indehaver +0x13), kaldes 0x843e10(staff, lejeklub, 4, 0) (0x8441db: indehaver/mål
 *  ham → −1). Før beholdt lejeklubbens plads den hjemsendte spiller som indehaver til næste trupplan, så pladsen aldrig blev tom og fik et
 *  nyt mål (oraklet 12/11 gruppe 2/3: 16 af 22 tomme pladser er lejespillere, der er sendt hjem). */
/** (jævnere dage) lejeløkkens fælles hukommelse bygges som generator lige før den første cmSlLoanEnded, der ellers ville bygge den (samme
 *  betingelser, samme tidspunkt – ~280 ms uden yield) */
export function* cmSlLoanPrepGen(g: GameState, p: Player): DayGen {
  if (!cmShortlistOn(g) || !g.cmPlan || !p.loan || ENV.CM_SL_LOANEND === '0') return;
  const lc = p.club;
  if (!lc || !g.cmPlan[lc]) return;
  const B = LOAN_BATCH;
  if (DUE_S || !B || B.S) return;
  yield;
  B.S = yield* buildSlMemGen(g);
  SL_LOANEND.builds++;
}
export function cmSlLoanEnded(g: GameState, p: Player): void {
  if (!cmShortlistOn(g) || !g.cmPlan || !p.loan || ENV.CM_SL_LOANEND === '0') return;   // (CM_SL_LOANEND=0: til målinger før/efter)
  const lc = p.club;
  if (!lc || !g.cmPlan[lc]) return;
  const B = LOAN_BATCH;
  const own = !DUE_S && !B;
  let S: SlMem;
  if (DUE_S) S = DUE_S;
  else if (B) { if (!B.S) { B.S = buildSlMem(g); SL_LOANEND.builds++; } S = B.S; }
  else { S = buildSlMem(g); SL_LOANEND.builds++; }
  SL_LOANEND.n++;
  let sync: (() => void) | undefined;
  try {
    const { m } = S;
    const id = S.memOf.get(p.id);
    if (id === undefined) return;
    const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
    // (lejeløkkens fælles hukommelse) resten af end_loan 0x4d07e0, som en ny opbygning ville se: +0x39 = kontraktklubben (0x4d0ad0) og ingen
    // lejekontrakt (rækkens +4 = −1, 0x4cf6d0)
    if (B && S === B.S) sync = () => {
      const hAdr = S.clubAdr(p.loan!.from);
      if (hAdr) m.w32(st + 0x39, hAdr);
      m.w32((m.u32(G.ROWS) + 79 * id + 4) >>> 0, -1);
    };
    refreshClub(S, lc); writeSlots(S, lc, entryOf(g, lc), true);
    const lAdr = S.clubAdr(lc);
    if (!lAdr) return;
    S.M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x4d07e0));
    shared(() => {
      if (slCall(S.c, 0x849ce0, S.slm, lAdr, st, 0, 0)) slCall(S.c, 0x843e10, S.slm, st, lAdr, 4, 0);
    }, S);
    readSlots(S, lc);
    readPairs(S);
  } finally {
    sync?.();
    if (own) (S.m as SparseMem).release();
  }
}

/** Ønskelisternes del af lejens start: handle_player_accepted_terms 0x8c2180, lejegrenen – efter sign_loan_contract 0x4d01e0 (0x8c2684; staff
 *  +0x39 = lejeklubben, 0x53bd10 @0x53c136) står parret (staff, lejeklub) på ønskelisten (0x842080 @0x8c26ad), kaldes 0x843e10(staff, lejeklub,
 *  5, 0) @0x8c26c2: parret ryddes af listerne, og den første spillerplads (rolle 0xb) med ham som mål får ham som indehaver (0x84412a: +0x13 =
 *  ham, +0x17 = −1, +7 = +0xb = 0, datoen i dag + 14 – ikke + 120 som købets tilstand 2 – og klubbens trupplanstæller +8 = 100, 0x84418d).
 *  Lejen går uden om move_player_to_club 0x8c9720: ingen indehaver-straf/0x842c00, ingen 0x843e10(…, 4, 2) for moderklubben (han står fortsat på
 *  dens pladser), ingen 0x84aeb0 og ingen ubetinget tæller +8 = 100 (0x8ca0ce) – før kørte lejen købets del (cmSlMoved + cmMovedToClub). */
export function cmSlLoaned(g: GameState, p: Player, to: number): void {
  if (!cmShortlistOn(g) || !g.cmPlan?.[to] || ENV.CM_SL_MOVED === '0') return;
  const own = !DUE_S;
  const S = DUE_S ?? buildSlMem(g);
  try {
    const { m } = S;
    const id = S.memOf.get(p.id);
    if (id === undefined) return;
    const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
    refreshClub(S, to); writeSlots(S, to, entryOf(g, to), true);
    const toAdr = S.clubAdr(to);
    if (!toAdr) return;
    m.w32(st + 0x39, toAdr);
    S.M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x8c2180));
    shared(() => { if (slCall(S.c, 0x842080, S.slm, st, toAdr) & 0xff) slCall(S.c, 0x843e10, S.slm, st, toAdr, 5, 0); }, S);
    readSlots(S, to);
    readPairs(S);
  } finally {
    if (own) (S.m as SparseMem).release();
  }
}

/** De hængende pladser i spil spillet før cmSlMoved (20/11): en computerklubs spillerplads (rolle 0xb), hvis mål (+0xf) allerede er i klubben, men
 *  ikke er blevet pladsens indehaver (+0x13) eller stadig har budmærket (+0x17). Trupplanen 0x83cb40 regner ikke målene med i truppen
 *  (0x849ce0 – 0x83d1c7) og springer pladser med budmærke over, så klubben blev ved med at købe til den samme position (ejerens Esbjerg 20/11:
 *  14 målmænd). Her køres originalens del af skiftet 0x8c9720/0x8c9390 (cmSlMoved), som det skulle have været kørt ved ankomsten.
 *  Svar: antallet af rettede pladser. */
export function cmSlRepairHung(g: GameState): number {
  if (!cmShortlistOn(g) || !g.cmPlan) return 0;
  const hung: [Player, number][] = [];
  for (const [k, e] of Object.entries(g.cmPlan)) {
    const cid = +k;
    if (isHumanClub(cid)) continue;
    for (const s of e.s) {
      const p = s[0] === 0xb && s[3] > -1 ? g.players[s[3]] : undefined;
      if (p && p.club === cid && (s[4] !== s[3] || s[5] > -1)) hung.push([p, cid]);
    }
  }
  if (!hung.length) return 0;
  const S = buildSlMem(g);
  DUE_S = S;
  try { for (const [p, cid] of hung) cmSlMoved(g, p, cid, cid); } finally { DUE_S = null; (S.m as SparseMem).release(); }
  return hung.length;
}

/** [0xae2d1c] (GameState.cmClubOrder): klubberne efter omdømmet +0x80, størst først. Indlæsningen 0x53db40(1) (0x82b739) lægger dem i tabellens
 *  rækkefølge og sorterer; 0x5cccd0 kalder 0x53db40(0) hver dag (0x5cdab0 – før klubløkken 0x5cdcb4): gårsdagens rækkefølge sorteres igen med
 *  MSVC-qsort 0x945333 og 0x540020 (s16 +0x80: a < b → 1, a > b → −1, lige → 0 – ikke stabil, derfor gemt fra dag til dag). Landsholdene (de
 *  sidste 2·[0xae2350] i tabellen – 0x53b900) står her efter klubberne; 0x842c00 springer dem over. */
export function clubOrderDaily(g: GameState): number[] {
  let o = g.cmClubOrder;
  if (!o || o.length !== Object.keys(g.clubs).length) o = Object.keys(g.clubs).map(Number).sort((a, b) => a - b);
  const rep = (cid: number) => (clubRepMem(g, cid) << 16) >> 16;
  msvcQsort(o, (a, b) => { const x = rep(a), y = rep(b); return x < y ? 1 : x > y ? -1 : 0; });
  g.cmClubOrder = o;
  return o;
}
/** [0xae2d1c] i ønskelisternes hukommelse: g.cmClubOrder og landsholdene ([0xae235c] poster) */
function writeClubOrder(S: SlMem): void {
  const { m, g } = S;
  const o = g.cmClubOrder ?? clubOrderDaily(g);
  const n = m.s32(0xae235c);
  let p = m.u32(HEAP_PTR) >>> 0;
  if (p < HEAP0) p = HEAP0;
  const a = (p + 15) & ~15;
  m.w32(HEAP_PTR, (a + Math.max(16, 4 * n + 16)) >>> 0);
  let i = 0;
  for (const cid of o) if (i < n) m.w32(a + 4 * i++, cid);
  for (let id = n - 2 * m.s32(0xae2350); i < n; id++) m.w32(a + 4 * i++, id);
  m.w32(0xae2d1c, a >>> 0);
}
export const SL_OFFERED = { calls: 0, days: 0, ms: 0, changed: 0 };
/** CONTRACT_MANAGER::daily_update 0x4c7ac0's kald af Shortlist_Manager 0x842c00(staff, flag) (cmContractManager.ts – 0x4c8840: sat fri (+0x49)
 *  i et ulige udløbsbånd; 0x4c88b5–0x4c8ab8: Bosman-kandidaterne – vil væk, i et ulige bånd (dagen, kontrakten har 182/152/121/91/60/30/7 dage
 *  tilbage) eller bånd 14 med rand(20) = 0): spilleren tilbydes klubberne i [0xae2d1c]-rækkefølgen – 0x842e10(staff, positionsflag, klub) for
 *  hver computerklub (ikke landshold, ikke hans egen), til fem har taget ham på ønskelisten (rækkens +0xb & 0xf tæller med). I dagens hukommelse
 *  efter kontraktmanagerens dag, i den rækkefølge kaldene kom (personløkkens id-rækkefølge). Før gjorde kaldet intet: K7 – spillere med
 *  udløbende kontrakt som mål hos andre klubber 7/2001–1/2002 273 mod oraklets 765 (december 22 mod 372; oraklet topper præcis på båndenes dage). */
/** 0x842c00-tilbud fra dagens 0x5ce2d0-løkke (mediets historier 0x5cfaf6/0x744eee, cmStoriesGame.ts) – INLINE som originalen (trin 5l): hvert
 *  tilbud køres straks i ønskelisternes hukommelse, og dagens kald (historiernes og kontraktmanagerens 0x4c7ac0 bagefter) deler én talrække (i
 *  originalen den fælles rand). (hastighed) Hukommelsen bygges én gang pr. dag (første tilbud) og genbruges: før hvert tilbud skrives det, spillet
 *  kan have ændret siden (klubbernes pladser, parrene, buddene, værdierne og kontrakterne – refreshClub), ind igen; svaret tilbageskrives straks.
 *  CM_SL_INLINE_FRESH=1: en ny buildSlMem pr. tilbud (referencen – samme tal, scripts/cm-stories-season.ts FP=1). Trin 5k samlede tilbuddene til
 *  kontraktmanagerens kald (hurtigt, men en anden rækkefølge end originalen). */
type PlanSeen = { o: unknown; s: unknown; st: number; fm: number; c: number };
const SL_DAY = new WeakMap<GameState, { date: string; rand: (n: number) => number; S?: SlMem; seen?: Map<number, PlanSeen> }>();
function slDay(g: GameState) {
  let d = SL_DAY.get(g);
  if (d?.date !== g.date) {
    if (d?.S) (d.S.m as SparseMem).release();
    d = { date: g.date, rand: cmRand(g.seed ?? 0, dayNum(g.date), 0x842c00) };
    SL_DAY.set(g, d);
  }
  return d;
}
/** dagens genbrugte hukommelse ud (før enhver anden buildSlMem – de deler grundhukommelsen, cmSlMem.ts) */
function slDayRelease(g: GameState): void {
  const d = SL_DAY.get(g);
  if (d?.S) { (d.S.m as SparseMem).release(); d.S = undefined; d.seen = undefined; }
  slScratchForget();
}
/** (hukommelse, iPhone 6/12 del 2) kladdefelterne, der peger på en ønskelistehukommelse (EV 0x840d80, JUDGE 0x6e86d0, FC 0x840d80's hurtige
 *  kontekst – alle sættes igen lige før brug; FC.day er S.frDay pr. hukommelse): slippes, når hukommelsen er færdig – før holdt de morgenens SlMem
 *  (~100 MB JS) i live under kontraktmanagerens dag og 0x842c00's nye hukommelse. FR_DIAG.m er kun til målescripts. */
function slScratchForget(): void {
  EV.c = null; JUDGE.p = null; JUDGE.S = null; FC.sp = null; FC.day = null; FR_DIAG.m = undefined;
  keyMemForget(); askingForget(); PV_DIRECT.c = null; PV_DIRECT.f = null; // (15/12) askingForget: samme (Rx/m)
  // lukningen holdt dagens SlMem (~54 MB sider) i live; en ny opbygning sætter dem igen
}
/** (hukommelse, 6/12 – game/dayMem.ts) efter dagen: dagens genbrugte hukommelse og 0x840d80's hurtige kontekst (FC.sp/day) slippes – det samme,
 *  som en ny dato (slDay) og et spilskifte gør, så næste dag er den samme. Før lå gårsdagens hukommelse (Maximum ~60 MB sider) i live via FC.sp. */
export function slForgetDay(g: GameState): void {
  slDayRelease(g);
  SL_DAY.delete(g);
  VALUES.delete(g); // (15/12) dagens værdier holdt deferredPids (opbygningens kontekst); en ny dag bygger dem forfra
  // (6/12, iPhone dræbt lige efter Continue-dagens slut) kladdefelterne (slScratchForget i slDayRelease) pegede stadig på dagens hukommelse
  // (~120 MB levende ind i næste dag)
}
const seenOf = (g: GameState, cid: number): PlanSeen => { const o = g.cmPlan?.[cid]; return { o, s: o?.s, st: o?.st ?? 0, fm: o?.fm ?? 0, c: o?.c ?? 0 }; };
const INLINE_FRESH = ENV.CM_SL_INLINE_FRESH === '1';
slOfferHooks.inline = (g, reqs) => cmSlOfferInline(g, reqs);
slOfferHooks.inlineGen = (g, reqs) => cmSlOfferInlineGen(g, reqs);
export function cmSlOfferInline(g: GameState, reqs0: [number, number][]): void { drain(cmSlOfferInlineGen(g, reqs0)); }
/** (13/12) cmSlOfferInline som en dags generator: engangsopbygningen af ønskelisternes hukommelse (buildSlMemGen) og tilbudskørslen yielder – samme rækkefølge og tal */
export function* cmSlOfferInlineGen(g: GameState, reqs0: [number, number][]): DayGen {
  const reqs = reqs0.filter(([pid]) => g.players[pid]?.club);
  if (!cmShortlistOn(g) || !g.cmPlan || !reqs.length || ENV.CM_SL_842C00 === '0') return;
  const d = slDay(g);
  if (INLINE_FRESH) { offer842c00(g, reqs, d.rand); return; }
  const t0 = now();
  let S = d.S;
  if (!S || !d.seen) {
    const ph0 = SLICE_STATS.phase; dayStep('contracts.slMem');
    S = yield* buildSlMemGen(g); d.S = S;
    dayStep(ph0);
    d.seen = new Map(Object.values(g.clubs).map((c) => [c.id, seenOf(g, c.id)]));
  } else {
    // det, en ny opbygning ville skrive anderledes nu: pladserne for klubberne, hvis trupplan er ændret siden (en ny post – storeEntry –
    // eller tælleren cmPlanKick), parrene og buddene
    for (const c of Object.values(g.clubs)) {
      const o = g.cmPlan[c.id], a = d.seen.get(c.id);
      if (a && a.o === o && a.s === o?.s && a.st === (o?.st ?? 0) && a.fm === (o?.fm ?? 0) && a.c === (o?.c ?? 0)) continue;
      const v = seenOf(g, c.id);
      writeSlots(S, c.id, v.o ? entryOf(g, c.id) : newPlanEntry(), true);
      d.seen.set(c.id, v);
    }
    writePairs(S);
    const sig = offersSig(g);
    if (sig !== S.offSig) { writeOfferRecs(S); S.offSig = sig; }
    // (hastighed 10/12) flagene synkes dovent pr. side (SparseMem.lazySync): kørslen læser kun få af siderne (27/2: 70 af 14.229). Uden flush
    // bagefter: dagens hukommelse (d.S) bruges kun af disse kørsler, og den næste markerer alle siderne igen med spillets tilstand til den tid –
    // det, writeSlots/writeOfferRecs før den skriver i siderne (bit 0 og +1), synker en side med den gamle markering, men bit 0x10 sættes igen
    writeFutFlags(S, true);
  }
  yield* run842c00Gen(S, reqs, d.rand, d.seen);
  S.events = [];
  SL_OFFERED.days++; SL_OFFERED.ms += now() - t0;
}
/** run842c00 som en dags generator: yield mellem klubbernes opfriskning (i portioner) og mellem tilbuddene (shared pr. tilbud – det samme som om
 *  hele løkken: shared sætter kun den delte processortilstand og sætter den forrige tilbage) */
function* run842c00Gen(S: SlMem, reqs: [number, number][], rand: (n: number) => number, seen?: Map<number, PlanSeen>, prog = false): DayGen {
  const { m, g } = S;
  writeClubOrder(S);
  const clubs = Object.keys(g.cmPlan!).map(Number);
  // Første tilbud skriver alle klubber, også udskudte værdier. Derefter er de uændrede klubber
  // allerede ajour. Behold rækkefølgen, og brug den fulde løkke ved andre kald og i RC_CHECK.
  const sweep = seen && !RC_CHECK && !RC_STATS ? contractSweep(g) : undefined;
  const touched = sweep?.touched;
  const incremental = touched && S.refreshed === touched;
  S.refreshed = undefined;
  for (let i = 0; i < clubs.length; i++) {
    if (i && (i & 63) === 0) yield;
    if (!incremental || touched.has(clubs[i])) refreshClub(S, clubs[i]);
  }
  if (sweep) {
    sweep.touched.clear();
    // Flere tilbud og fx sprogindlæring kan følge senere i samme spillers tur.
    const p = sweep.player;
    if (p) { sweep.touched.add(p.club); if (p.loan) sweep.touched.add(p.loan.from); }
  }
  // (hastighed, 5/12) før-billedet som kopier af de sider, klubbernes pladser og posterne står på (én memcpy pr. side i stedet for en kopi pr. klub);
  // bagefter sammenlignes kun klubberne på sider, kørslen har ændret
  let before: Map<number, Uint8Array> | null = null, ent0 = 0, maxC = 0;
  if (seen) {
    for (const cid of clubs) if (cid > maxC) maxC = cid;
    ent0 = m.u32(S.slm + 0xdc) >>> 0;
    // (hastighed, 5/12) i stedet for en kopi af alle siderne før kørslen: siderne findes (som readPage før), og hukommelsen kopierer en side,
    // første gang kørslen skriver i den (SparseMem.watchWrites) – de urørte sider er uændrede
    const sp = m as SparseMem, a0 = SLOTS0 >>> 12, a1 = (SLOTS0 + 0x5c8 * (maxC + 1) - 1) >>> 12, b0 = ent0 >>> 12, b1 = (ent0 + 9 * (maxC + 1) - 1) >>> 12;
    for (let p = a0; p <= a1; p++) sp.readPage(p << 12);
    for (let p = b0; p <= b1; p++) sp.readPage(p << 12);
    before = sp.watchWrites(a0, a1, b0, b1);
  }
  S.M.setRand(rand);
  try {
    let k = 0;
    for (const [pid, flag] of reqs) {
      if (prog) dayBeat(DAY_AT.offers, DAY_AT.market, k++, reqs.length);
      const id = S.memOf.get(pid);
      if (id === undefined) continue;
      SL_OFFERED.calls++;
      shared(() => slCall(S.c, 0x842c00, S.slm, (m.u32(G.STAFF) + 0x6e * id) >>> 0, flag), S);
      yield;
    }
  } finally { if (before) (m as SparseMem).unwatchWrites(); }
  // (hastighed, 30/11) uden tællingen SL_OFFERED.changed (JSON af alle klubbers planer to gange om dagen – ingen læste den)
  if (before && seen) {
    // (hastighed, trin 5l) kun klubberne med ændrede bytes – de uændrede har allerede netop disse pladser i spillet
    const changed = new Set<number>();
    for (const [p, b] of before) {
      const c = (m as SparseMem).readPage(p << 12);
      if (c === b) continue;
      const c32 = new Int32Array(c.buffer, c.byteOffset, 1024), b32 = new Int32Array(b.buffer, b.byteOffset, 1024);
      for (let k = 0; k < 1024; k++) if (c32[k] !== b32[k]) { changed.add(p); break; }
    }
    const differs = (a: number, n: number) => {
      for (let x = a; x < a + n; x++) { const p = x >>> 12; if (changed.has(p) && (m as SparseMem).readPage(x)[x & 0xfff] !== before!.get(p)![x & 0xfff]) return true; }
      return false;
    };
    const hit = (a: number, n: number) => changed.has(a >>> 12) || changed.has((a + n - 1) >>> 12);
    if (changed.size) for (const cid of clubs) {
      const a = SLOTS0 + 0x5c8 * cid, e9 = ent0 + 9 * cid;
      if (!hit(a, 0x5c8) && !hit(e9, 9)) continue;
      if (!differs(a, 0x5c8) && !differs(e9, 9)) continue;
      readSlots(S, cid);
      seen.set(cid, seenOf(g, cid));
    }
  } else for (const cid of clubs) readSlots(S, cid);
  readPairs(S);
  applyHook(S.events);
  if (!S.events.length) S.refreshed = touched;
}
function offer842c00(g: GameState, reqs: [number, number][], rand: (n: number) => number): void { drain(offer842c00Gen(g, reqs, rand)); }
/** (telefoner, 5/12) offer842c00 som en dags generator: yield efter opbygningens trin og mellem tilbuddene – samme rækkefølge og tal */
function* offer842c00Gen(g: GameState, reqs: [number, number][], rand: (n: number) => number): DayGen {
  const t0 = now();
  const S = yield* buildSlMemGen(g);
  try { yield; yield* run842c00Gen(S, reqs, rand, undefined, true); } finally { (S.m as SparseMem).release(); slScratchForget(); }
  SL_OFFERED.days++; SL_OFFERED.ms += now() - t0;
}

export function cmSlOffer842c00(g: GameState, reqs: [number, number][]): void { drain(cmSlOffer842c00Gen(g, reqs)); }
/** cmSlOffer842c00 som en dags generator (kontraktmanagerens dag i hovedtråden – cmContractManager.ts cmContractManagerDayGen) */
export function* cmSlOffer842c00Gen(g: GameState, reqs: [number, number][]): DayGen {
  slDayRelease(g);
  if (!cmShortlistOn(g) || !g.cmPlan || !reqs.length || ENV.CM_SL_842C00 === '0') return;
  // dagens talrække fortsætter efter historiernes tilbud (uden dem: fra start som før)
  const d = SL_DAY.get(g);
  yield* offer842c00Gen(g, reqs, d?.date === g.date ? d.rand : cmRand(g.seed ?? 0, dayNum(g.date), 0x842c00));
}

/** TRANSFER_MANAGER::move_player_to_club 0x8c9720, 0x8ca75d–0x8ca7a0 (efter skiftet: staff +0x39 = den nye klub, den nye kontrakt): har han en
 *  spillerpost (+0x61), sættes værdien +0x52 = 0x4d0c60(staff, ny klub, 0, −1, 0x600a50(ny klub, 0, 1, 0, 0) ≠ 0), og 0x842b00(staff, 1):
 *  Shortlist_Manager 0x842180(staff, liste, 1, 3, 0) – computerparrene (staff, klub) på ønskelisten (bsearch 0x946464 med 0x757ea0), hvor
 *  klubbens første af de 40 pladser med ham som mål (+0xf; ellers plads 0 – sic, 0x8422bf) har +7 > hans +0x52, og klubben ikke er hans
 *  (+0x39); arg3 = 1: også klubber med +8 ≥ 100 – og for hver: trupplanens tæller +8 = 100 (0x842b94; 0x5cccd0's port åbner, så klubben
 *  planlægger igen inden for få dage) og (flag 1) budmærket +0x17 > −1 på pladserne med ham som mål → −1 (0x842ba1–0x842bbc).
 *  Før: kun køberen fik +8 = 100 (0x8ca0ce); klubberne, der havde ham på listen, beholdt målet til næste planlægning (+8 > rand(70) + 30). */
export function cmSlPlayerGone(g: GameState, p: Player, moved = true): void {
  if (!cmShortlistOn(g) || !g.cmPlan || !p.club || ENV.CM_SL_GONE === '0') return;
  const pairs = (g.cmSlPairs ?? []).filter(([pid]) => pid === p.id);
  const to = p.club;
  // (lejen går uden om 0x8c9720 – handle_player_accepted_terms 0x8c2180 kalder 0x842b00(staff, 1) ved 0x8c2872 uden at regne +0x52 om)
  if (!moved) { gone842b00(g, p, pairs, memValue(g, p)); return; }
  // +0x52 = 0x4d0c60(staff, ny klub, 0, −1, menneske) – på en lille hukommelse af den nye klub (staff +0x39 og kontrakten efter skiftet)
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, [to], hold);
  const st = M.W.staffOf(p), club = M.W.clubOf(to);
  let v = 0;
  if (st && club) {
    M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x8ca78b));
    v = playerValue_4d0c60(M.c, st, club, 0, -1, humanClub_600a50(M.c, club) ? 1 : 0) | 0;
  }
  (M.c.m as SparseMem).release();
  if (!st || !club) return;
  // (dagens +0x52 – memValue/refreshClub – og dagens hukommelse, når buddene afgøres i den: originalen har den nye værdi resten af dagen)
  const e = VALUES.get(g);
  if (e && e.date === g.date) { e.v.set(p.id, v); e.lazy.delete(p.id); }
  if (DUE_S) { const id = DUE_S.memOf.get(p.id); if (id !== undefined) DUE_S.m.w32((DUE_S.m.u32(G.STAFF) + 0x6e * id + 0x52) >>> 0, v); }
  gone842b00(g, p, pairs, v);
}
/** 0x842b00(staff, flag) på spillets pladser (se cmSlPlayerGone): 0x842180(staff, liste, 1, 3, 0) er den samme for begge flag – flaget styrer kun
 *  budmærkerne (0x842b98: flag 0 → ingen 0x842ba1–0x842bbc) */
function gone842b00(g: GameState, p: Player, pairs: [number, number][], v: number, flag = true): void {
  const to = p.club;
  for (const [, cid] of pairs) {
    const plan = g.cmPlan?.[cid];
    if (!plan || !plan.s.length || cid === to) continue;
    const row = plan.s.slice(0, 40).find((r) => r[3] === p.id) ?? plan.s[0];
    if ((fromRow(row).b7 ?? 0) <= v) continue;
    plan.c = 100;
    if (flag) for (const r of plan.s.slice(0, 40)) if (r[3] === p.id && r[5] > -1) r[5] = -1;
  }
}

// Injury::add_injury 0x62d250 @0x62d758–0x62d7e4 (cmFitness.ts addInjury, ikke tilbagedateret): en lang skade (≥ 100 dage) hos en computerklub
// (0x600a50(klub, 0, 1, 0, 0): menneskets klub på ferie tæller som computerens) med en ikke-transferlistet kontrakt (0x5444a0(staff, 0): +0x4e & 1)
// sætter klubbens trupplan-tæller +8 = 100 (0x62d7b4); dage ≥ rand(50) + 30 → 0x842b00(staff, 0): klubberne med ham som mål planlægger igen
FIT_HOOKS.longInjury = (g, p, days) => {
  if (!cmShortlistOn(g) || !p.club || days < 100 || humanClub0(g, p.club)) return;
  if ((p.cmContract?.b4e ?? (p.listed ? 1 : 0)) & 1) return;
  cmPlanKick(g, p.club);
};
FIT_HOOKS.targetInjured = (g, p) => {
  if (!cmShortlistOn(g) || !g.cmPlan || !p.club) return;
  gone842b00(g, p, (g.cmSlPairs ?? []).filter(([pid]) => pid === p.id), memValue(g, p), false);
};

/** 0x84a020 make_club_bids for klubben, når 0x5cccd0's betingelse er opfyldt (omdømme > 6250 hver dag, ellers (dag + klub) % 7 = 0) */
export function makeBids(S: SlMem, cid: number, day: number): void {
  const { m, g } = S;
  const club = S.clubAdr(cid), c = g.clubs[cid];
  if (!club || !c) return;
  const nat = m.u32(club + 0x53);
  if (!nat) return;
  let due: boolean;
  if (!m.u8(nat + 0x11c)) due = m.s16(club + 0x80) > 0x186a || (day + cid) % 7 === 0;
  else { const div = m.u32(club + 0x57); due = !!div && m.s32(div) !== m.s32(0x9cf764) ? true : (day + cid) % 7 === 0; }
  if (!due) return;
  // (de udskudte spillere: 0x84a020 læser kun klubbens egne, der er mål eller indehaver af en plads med et andet mål – kontrakten +0x3d/+0x44)
  if (TOUCHBIDS) touchClub(S, cid);
  else { const ids = new Set<number>(); for (const r of g.cmPlan?.[cid]?.s ?? []) if (r[3] > -1 && r[3] !== r[4]) { ids.add(r[3]); if (r[4] > -1) ids.add(r[4]); } touchClub(S, cid, ids); }
  writeSlots(S, cid, entryOf(g, cid), true);
  // [esp+0xf] (0x84a12d–0x84a14b): spillerpladserne med mål og budmærke (0x844540(klub, 0xb) – tilstand +4 = 1, så intet ryddes) + 0x53c590;
  // +1 pr. spillerbud i løkken (0x84a9ce) – stabspladserne kommer efter spillernes
  const marked = () => { const base = m.u32(m.u32(S.slm + 0xdc) + 9 * m.u32(club)), r = new Set<number>(); if (!base) return r;
    for (let i = 0; i < 40; i++) { const sl = (base + 0x25 * i) >>> 0; if (m.u8(sl) === 0xb && m.s32(sl + 0xf) > -1 && m.s32(sl + 0x17) > -1) r.add(i); } return r; };
  const before = marked();
  const squadN = shared(() => slCall(S.c, 0x53c590, 0, club, 0, 0)) & 0xff;
  S.M.setRand(cmRand(g.seed ?? 0, cid, dayNum(g.date), 0x84a020));
  shared(() => slCall(S.c, 0x84a020, S.slm, club), S);
  let added = 0; for (const i of marked()) if (!before.has(i)) added++;
  readSlots(S, cid);
  const divp = m.u32(club + 0x57), di = divp ? m.s32(divp) : -1;
  const div = !!divp && di > -1 && di < m.s32(0xae2378) && m.u32(m.u32(0xadadfc) + 4 * di) !== 0;
  // stabspladserne (25–39, efter spillernes i 0x84a020's løkke): målene står ikke i hukommelsen (writeSlots), buddene lægges i spillet (cmStaffMove.ts)
  for (const h of staffBidHooks) h(g, cid, { rep: m.s16(club + 0x80), cnt: (before.size + squadN + added) & 0xff, div });
  BID_TRACE.on?.(cid, before.size, squadN, m.s16(club + 0x80), div);
}
/** (måling, dq-divcheck) makeBids' [esp+0xf]-dele pr. klub */
export const BID_TRACE: { on?: (cid: number, mk: number, sq: number, rep: number, div: boolean) => void } = {};

/** hukommelsen tilbage i spillet (parrene) */
export function finishSl(S: SlMem): SlEvent[] {
  readPairs(S);
  return S.events;
}

/** 0x5cccd0's første rand(2) (dagens forskydning [esp+0x34]) – (dag + klub) % 7 */
export const bidDay = (g: GameState) => cmRand(g.seed ?? 0, dayNum(g.date), 0x5cdc76)(2);

// ---------------------------------------------------------------- Interested (0x842180's computerdel) og udbudsprisen 0x4d1600

/** 0x842180 (computerklubberne): parrene (spiller, klub), hvor klubbens plads med ham (+0xf) har +7 over hans værdi +0x52 – og ikke hans klub.
 *  (Klubben uden plads med ham: pladsen 0's +7 – sic, 0x8422bf.) Tællerens spærre +8 ≥ 100 (0x8422ca) gælder kun med arg3 = 0 (0x84b5c1) –
 *  alle skærmenes kald (trupmærket 0x4849f0 → 0x484afa, profilen 0x87dd80 → 0x87ed60, Staff Search) giver arg3 = 1 og springer den over. */
export function cmInterestedClubs(g: GameState, p: Player): number[] {
  if (!cmShortlistOn(g)) return [];
  const value = memValue(g, p), own = p.loan?.from ?? p.club;
  const out: number[] = [];
  for (const [pid, cid] of g.cmSlPairs ?? []) {
    if (pid !== p.id || g.clubs[cid]?.manager === -1) continue;   // (menneskets klubber: deres egen shortliste)
    const st = g.cmPlan?.[cid];
    if (!st || !st.s.length) continue;
    const row = st.s.find((r) => r[3] === p.id) ?? st.s[0];
    const v = fromRow(row).b7 ?? 0;
    if (v > value && cid !== own) out.push(cid);
  }
  return out;
}

/** 0x4d1600 calc_asking_price(sælger, køber, staff, 0, 1, 1) i £ – på en hukommelse af spillerens og køberens klubber (null uden for ønskelisterne) */
export function cmAskingPrice(g: GameState, p: Player, buyer?: number, why?: { reason: number }, val?: { v: number }): number | null {
  if (!cmShortlistOn(g) || !p.club) return null;
  const home = p.loan?.from ?? p.club;
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, buyer && buyer !== home ? [home, buyer] : [home], hold);
  const st = M.W.staffOf(p), club = M.W.clubOf(home), b = buyer ? M.W.clubOf(buyer) : 0;
  if (!st || !club) return null;
  M.setRand(cmRand(g.seed ?? 0, p.id, dayNum(g.date), 0x4d1600));
  const m = M.c.m;
  // sælgerens (og køberens) pladser: 0x849ce0 ser, om spilleren er indehaver af en af sælgerens pladser (+0x13), og 0x4d28eb bruger pladsen
  const memOf = new Map<number, number>(), byMem = new Map<number, Player>();
  for (const [q, a] of M.W.players) { const id = m.s32(a); memOf.set(q.id, id); byMem.set(id, q); }
  const S: SlMem = hold.S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set() };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  for (const cid of buyer && buyer !== home ? [home, buyer] : [home]) if (g.cmPlan?.[cid]) writeSlots(S, cid, entryOf(g, cid), true);
  {
    m.w32(st + 0x52, value52(g, M.c, p, st));
  }
  // CONTRACT_MANAGER (this = [0xae1050]) ::calc_asking_price(sælger, køber, staff, 0, 1, 1) – som 0x840bfb/0x8402fe kalder den. Med `why`:
  // som ai_respond_to_bid 0x8c8291 kalder den – med grunden (&[esp+0x14], sat til 0 ved 0x8c817e) som ud-parameter: 0x4d1600 sætter bittene
  // 0x100–0x2000 (0x8d5420's grunde), og 0x4d2585-grenen (ud & 0x800) regner kun med en ud-parameter
  const outAdr = why ? ASK_OUT : 0;
  if (outAdr) m.w32(outAdr, 0);
  const v = slCall(M.c, 0x4d1600, m.u32(G.CM), club, b, st, outAdr, 1, 1);
  if (why) why.reason = m.u16(outAdr);
  // 0x4d8720 (handle_transfer_request): værdien 0x4d0c60(staff, sælger, 0, −1, 0) – efter prisen, på samme hukommelse
  if (val) val.v = playerValue_4d0c60(M.c, st, club, 0, -1, 0) | 0;
  // (hastighed) siderne tilbage til puljen – hukommelsen bruges ikke mere
  (m as SparseMem).release();
  return v | 0;
}

/** Menneskets "Add Player To Shortlist" → Yes (dialogen 0x8f4160: "Add <spiller> to shortlist?", Yes-handleren 0x8f48b0 efter SCOUT_MANAGER::
 *  add_to_shortlist 0x7f75f0) – mediets rygte 0x754740 (0x8f4a0d–0x8f4c07). Køberen = managerens klub (+0x39), staff = spilleren:
 *    rand(37 − trunc(spillerens aktuelle omdømme (+0x61 → +0xb)/300)) = 0; omdømmet > 5000 + rand(2000), ellers skal spillerens klub (+0x39)
 *    være et menneskes (0x600a50(klub, 0, 1, 0, 0)); viljen 0x846920(staff, køber, 0, 0, 1, 0) ≥ 2,75;
 *    sælgeren = kontraktens klub (0x4cf5a0, ikke type 5); budposten {+3 = s16 rand(40000), +0xb = s16 rand(20000) – −10000 når budgettet
 *    0x598800(staff, 1, 0, 1, 0) eller saldoen ≤ 0}; 0x84b6f0(&post, kontrakt, køber, &ud) = 0 og en sælger → beløbet = udbudsprisen
 *    0x4d1600(sælger, køber, staff, 0, 1, 1) (sælgeren et menneskes: 0x4d42d0(sælger, køber, staff)), ellers 0;
 *    budgettet eller saldoen ≥ 0,75 · beløbet → 0x754740(staff, køber, beløb, 0, 0).
 *  Svaret: beløbet i £ (null = intet rygte). Et bud (0x8be300) giver intet rygte – det sætter kun spilleren på listen (0x8be9ad → 0x7f75f0). */
const RUM_POST = 0x5e7f0500, RUM_OUT = 0x5e7f0540;
export function cmShortlistAddRumour(g: GameState, p: Player, buyer: number): number | null {
  if (!cmShortlistOn(g) || !g.clubs[buyer] || p.club === buyer) return null;
  return rumourCore(g, p, buyer, cmRand(g.seed ?? 0, p.id, buyer, dayNum(g.date), 0x8f48b0), 0, 2.75, false)?.amt ?? null;
}

/** Spejderrapporten PLAYER_SEARCH::report_on_player 0x7b62a0 (0x7b6bfb–0x7b6e86), efter listens tabel og før arbejdstilladelsen: ved mindst
 *  3 stjerner (evne +0x29 eller potentiale +0x2a > 2) samme vej som 0x8f48b0 (0x5a0590, omdømmet, sælgeren, budposten, 0x84b6f0, udbudsprisen
 *  0x4d1600/0x4d42d0, budgettet/saldoen ≥ 0,75 · beløbet) – men viljen er 0x846920(staff, klub, 1, 0, 1, 0) med grænsen 3,15 ([0x968e58]), og
 *  rygtet 0x754740 får viljen 0x846920(staff, klub, 1, 0, 1, 0) (kaldt igen). `rand` = rapportens talrække (rand-kaldene ligger før
 *  arbejdstilladelsens). Svaret: beløbet i £ og viljen (null = intet rygte). */
export function cmScoutAddRumour(g: GameState, p: Player, club: number, rand: (n: number) => number): { amt: number; will: number } | null {
  if (!cmShortlistOn(g) || !g.clubs[club] || p.club === club) return null;
  return rumourCore(g, p, club, rand, 1, 3.15, true);
}

SCOUT_RUMOUR.fn = cmScoutAddRumour;

/** 0x8f49e4–0x8f4c07 / 0x7b6c0d–0x7b6e86: `a3` = 0x846920's tredje argument, `thr` = viljens grænse, `will` = rygtet får viljen (ellers 0) */
function rumourCore(g: GameState, p: Player, buyer: number, rand: (n: number) => number, a3: number, thr: number, will: boolean): { amt: number; will: number } | null {
  // 0x598800(staff, 1, 0, 1, 0) på sin egen hukommelse (kendskabet 0x5b02f0 – cmBudget.ts) før rygtets: den bruger ingen af dettes rand-kald
  const budget = cmStaffBudget(g, p, buyer, 1) ?? 0;
  // hukommelsen i samme rækkefølge som cmAskingPrice (sælgeren først): byggerens stab-id'er (+0, cmWageGame next++) afhænger af klubbernes
  // rækkefølge, og 0x4d1600's bedømmelse 0x6e86d0 bruger managerens id – så rygtets beløb = udbudsprisen 0x4d1600 (som i originalen, én hukommelse)
  const clubs = [...new Set([p.loan?.from ?? p.club, buyer, p.club].filter((c): c is number => !!c && !!g.clubs[c]))];
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, clubs, hold);
  const st = M.W.staffOf(p), bc = M.W.clubOf(buyer), fin = M.W.finOf(buyer);
  if (!st || !bc || !fin) return null;
  M.setRand(rand);
  const m = M.c.m;
  const memOf = new Map<number, number>(), byMem = new Map<number, Player>();
  for (const [q, a] of M.W.players) { const id = m.s32(a); memOf.set(q.id, id); byMem.set(id, q); }
  const S: SlMem = hold.S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set() };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  try {
    for (const cid of clubs) if (g.cmPlan?.[cid]) writeSlots(S, cid, entryOf(g, cid), true);
    {
      m.w32(st + 0x52, value52(g, M.c, p, st));
    }
    // 0x8f4a0d–0x8f4a78: omdømmet
    const rep = m.s16(m.u32(st + 0x61) + 0xb);
    if (rand(37 - Math.trunc(rep / 300)) !== 0) return null;
    if (!(rep > rand(2000) + 5000)) {
      const sc = m.u32(st + 0x39);
      if (!sc || !humanClub_600a50(M.c, sc, 0)) return null;
    }
    // 0x8f4a93 / 0x7b6cc0: viljen (fcomp 2,75 / 3,15: under – eller NaN – ingen henvendelse)
    if (!(slCall(M.c, 0x846920, S.slm, st, bc, a3, 0, 1, 0) >= thr)) return null;
    // 0x8f4ab0: sælgeren (kontrakten, ikke en lejeaftale +0x35 & 0x3f = 5)
    const k = getContract(m, st);
    const seller = k && (m.u8(k + 0x35) & 0x3f) !== 5 ? clubAt(m, m.s32(k + 4)) : 0;
    // 0x8f4aef–0x8f4b44: budposten
    const r20 = s16(rand(20000)), r40 = s16(rand(40000));
    const balance = m.u32(fin) + m.s32(fin + 4) * 4294967296;
    for (let i = 0; i < 0x20; i++) m.w8(RUM_POST + i, 0);
    m.w32(RUM_POST + 3, r40);
    m.w32(RUM_POST + 0xb, budget > 0 && balance > 0 ? r20 : -10000);
    m.w32(RUM_OUT, 0);
    const free = slCall(M.c, 0x84b6f0, S.slm, RUM_POST, k, bc, RUM_OUT);
    // 0x8f4b69–0x8f4bad: beløbet
    let amt = 0;
    if (seller && !free) amt = humanClub_600a50(M.c, seller, 0) ? slCall(M.c, 0x4d42d0, m.u32(G.CM), seller, bc, st) | 0 : slCall(M.c, 0x4d1600, m.u32(G.CM), seller, bc, st, 0, 1, 1) | 0;
    // 0x8f4bb7–0x8f4bf8: budgettet eller saldoen ≥ 0,75 · beløbet
    const need = amt * 0.75;
    if (budget < need && balance < need) return null;
    // 0x8f4c00: viljen 0 / 0x7b6e72: 0x846920(staff, klub, 1, 0, 1, 0) – ftol(· 100) i posten +0x15
    return { amt, will: will ? Math.trunc(slCall(M.c, 0x846920, S.slm, st, bc, 1, 0, 1, 0) * 100) : 0 };
  } finally {
    (m as SparseMem).release();
  }
}

/** Bytte-skærmen 0x47c180 ("Add Player To {spiller} Transfer Bid"), 0x47ed52–0x47edec og 0x4811c0–0x481243: for hver af giverens spillere, der
 *  har bestået de almindelige krav (ikke på leje, ikke i andre bud, can_club_bid_for_player 0x8ce990): er modtageren en computerklub, skal den ville
 *  have ham (Shortlist_Manager::club_wants_player 0x843800(staff, klub, 0, 0) på modtagerens pladser), ellers tælles han som "ikke interesseret"
 *  ([esp+0x2d]); hans ønskede løn 0x85fc50(staff, modtager, −1, 2, 0xb) må ikke overstige 1,5 × modtagerens lønloft 0x5968d0(fin, staff, 2)
 *  ([esp+0x2e]). Er listen tom: "{klub} are not interested in a part-exchange deal." (0x991438), hvis mindst én blev afvist af klubben, ellers
 *  "No {giver} players are interested in moving to {modtager}." (0x9913c8). Null uden for ønskelisterne. */
export function cmExchangeCheck(g: GameState, giver: number, receiver: number, cands: Player[]): { ok: Set<number>; refused: number; tooDear: number } | null {
  if (!cmShortlistOn(g) || !g.clubs[receiver] || !g.clubs[giver]) return null;
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, [receiver, giver], hold);
  const club = M.W.clubOf(receiver), fin = M.W.finOf(receiver);
  if (!club || !fin) return null;
  M.setRand(cmRand(g.seed ?? 0, receiver, giver, dayNum(g.date), 0x47c180));
  const m = M.c.m;
  const memOf = new Map<number, number>(), byMem = new Map<number, Player>();
  for (const [q, a] of M.W.players) { const id = m.s32(a); memOf.set(q.id, id); byMem.set(id, q); }
  const S: SlMem = hold.S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set() };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  if (g.cmPlan?.[receiver]) writeSlots(S, receiver, entryOf(g, receiver), true);
  const human = humanClub_600a50(M.c, club);
  const LOCAL_K = 0x5f0f3000;
  const ok = new Set<number>();
  let refused = 0, tooDear = 0;
  for (const p of cands) {
    const st = M.W.staffOf(p);
    if (!st) continue;
    {
      m.w32(st + 0x52, value52(g, M.c, p, st));
    }
    if (!human && !slCall(M.c, 0x843800, S.slm, st, club, 0, 0)) { refused++; continue; }
    const cap = Math.trunc(getMaxWage_5968d0(M.c, fin, st, 2) * 1.5);
    constructContract_85e410(m, LOCAL_K);
    if ((setToDesiredContract_85fc50(M.c, LOCAL_K, st, club, -1, 2, 0xb, 0, 0) | 0) > cap) { tooDear++; continue; }
    ok.add(p.id);
  }
  (m as SparseMem).release();
  return { ok, refused, tooDear };
}

/** Hvor TRANSFER_MANAGER::can_loan_player 0x8d0040 sagde nej: 'contract' (ingen hovedkontrakt eller type 5), 'loaned' (lejekontrakt 0x4cf6d0),
 *  'role' (jobbet +0x3d ≠ 0xb), 'bid' (0x8ce990 – grunden i `why`), 'rules' (køberlandets +0x20), 'seller' (sælgerlandets +0x24) */
interface CanLoanOut { step?: 'contract' | 'loaned' | 'role' | 'bid' | 'rules' | 'seller'; why?: number; msg?: LoanMsg }
const CANLOAN_WHY = 0x5e7f0080;
/** TRANSFER_MANAGER::can_loan_player(klub, staff, besked) 0x8d0040; true = må: hovedkontrakt (0x4cf5a0) af en anden type end 5, ingen lejekontrakt
 *  (0x4cf6d0), jobbet +0x3d = 0xb (ren spiller – ellers "non playing role", 0xa8f4dc), can_club_bid_for_player 0x8ce990(staff, klub, &grund, 0)
 *  (beskederne 0x8d0187–0x8d0357), køberlandets TRANSFER_RULES +0x20 (rules2001.ts cmLoanRules) og sælgerlandets +0x24 for hver måned i
 *  lejeperioden 0x8d0590 (0x8d0461/0x8d04e7 – cmLoanSellerOk; nej → 0xa8f288) */
function canLoan_8d0040(S: SlMem, cp: number, st: number, out?: CanLoanOut): boolean {
  const { m, g } = S;
  const cl = g.clubs[m.s32(cp)], p = S.byMem.get(m.s32(st));
  if (!p || !cl) return false;
  const no = (step: CanLoanOut['step'], msg?: LoanMsg) => { if (out) { out.step = step; out.msg = msg; } return false; };
  const k = getContract(m, st);
  if (!k || (m.u8(k + 0x35) & 0x3f) === 5) return no('contract');
  if (m.s32(m.u32(G.ROWS) + 79 * m.s32(st) + 4) >= 0) return no('loaned');
  if (m.u8(st + 0x3d) !== 0xb) return no('role', { key: 'cl.loanr.role', params: { player: `${p.first} ${p.last}`.trim() } });
  m.w16(CANLOAN_WHY, 0);
  if (!slCall(S.M.c, 0x8ce990, m.u32(0xde1f54), st, cp, CANLOAN_WHY, 0)) { if (out) out.why = m.u16(CANLOAN_WHY); return no('bid'); }
  const home = g.clubs[m.s32(k + 4)];
  const r = cmLoanRules(cl, home, p);
  if (!r.ok) return no('rules', r.msg);
  if (!cmLoanSellerOk(cl, home, p)) return no('seller', { key: 'cl.loanr.notNow' });
  return true;
}

/** Svaret på menneskets Approach To Loan (null uden for ønskelisterne): ok, eller originalens boks – 'cannot' = "Cannot loan {spiller}"
 *  (0xa9f6bc, 0x8f0e40 med art 1) og 'offer' = "Loan offer for {spiller}" (0xa9edcc, 0x8f9690) – med beskeden (ingen = tom boks) */
export interface CmLoanCheck { ok: boolean; head?: 'cannot' | 'offer'; msg?: LoanMsg }
/** Action-menuens Approach To Loan 0x888260 (handling 0x16): 0x8c7560(staff, klub, 1) (arbejdstilladelse) → 0x8f0e40 grund 0x29; 0x8ce990(staff,
 *  klub, &grund, 0) nej → 0x8f0e40 med grunden; lejeperioden 0x8d0590 (slut før start → 0x8f0e40 grund 0); ellers 0x8f9690: can_loan_player
 *  0x8d0040(klub, staff, 0xde1f64) nej → "Loan offer for {spiller}" med bufferens besked; ja → lejebudskærmen 0x8f9a20.
 *  0x8f0e40's beskeder (art 1 = leje): 7 0xa8f3c4, 0x27 0xa9f610, 0x21 0xa8f468 (klubben, hvis tilbud han har taget), 0x12/0x20 0xa9f1cc (køberen
 *  i et bud i tilstand 0xb–0xe/0x13), 0x29 0xa9f514, 0x19/0x28 0xa8f30c (Baskerlandet [0x9cf424] / køberens land), 0x1a 0xa9f444 (Spanien
 *  [0x9cf488]); grund 1 (listen +0x92c) er tom i hukommelsen og giver ingen besked her. */
export function cmHumanLoanCheck(g: GameState, p: Player, buyer: number): CmLoanCheck | null {
  const bc = g.clubs[buyer];
  if (!cmShortlistOn(g) || !p.club || !bc) return null;
  const nm = `${p.first} ${p.last}`.trim();
  const cannot = (msg?: LoanMsg): CmLoanCheck => ({ ok: false, head: 'cannot', msg });
  if (needsWorkPermit(p, bc)) return cannot({ key: 'cl.pl.loanNonEu', params: { club: bc.short || bc.name } });
  ensureCmp();
  const home = p.loan?.from ?? p.club;
  const clubs = home !== buyer ? [home, buyer] : [home];
  if (p.club !== home && p.club !== buyer) clubs.push(p.club);
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, clubs, hold);
  const st = M.W.staffOf(p), club = M.W.clubOf(buyer);
  if (!st || !club) return null;
  const m = M.c.m;
  const memOf = new Map<number, number>(), byMem = new Map<number, Player>();
  for (const [q, a] of M.W.players) { const id = m.s32(a); memOf.set(q.id, id); byMem.set(id, q); }
  const S: SlMem = hold.S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set() };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  writeOffers(S);
  try {
    m.w16(CANLOAN_WHY, 0);
    if (!slCall(M.c, 0x8ce990, m.u32(0xde1f54), st, club, CANLOAN_WHY, 0)) return cannot(bidMsg(g, p, bc, m.u16(CANLOAN_WHY), nm));
    const r = cmLoanPeriod(g, buyer, p);
    if (r.ey < r.sy || (r.ey === r.sy && r.em < r.sm)) return cannot();
    const out: CanLoanOut = {};
    if (canLoan_8d0040(S, club, st, out)) return { ok: true };
    return { ok: false, head: 'offer', msg: out.step === 'bid' ? bidMsg(g, p, bc, out.why ?? 0, nm) : out.msg };
  } finally {
    (m as SparseMem).release();
  }
}

/** Action-menuens Offer Trial 0x888260 (handling 0x17, 0x8892fe): can_club_bid_for_player 0x8ce990(staff, klub, &grund, 0) nej → 0x8f0e40(staff,
 *  klub, grund, art 2) "Cannot trial {spiller}" (0xa9f688) med grundens tekst (som lejens, men 0x19/0x28 0xa9f29c "… not allowed to trial non …",
 *  0x1a 0xa9f3dc "… not allowed to trial …"); ja → Trial Period 0x8f8be0 (ok). Null uden for ønskelisterne (intet tjek). */
export function cmHumanTrialCheck(g: GameState, p: Player, buyer: number): CmLoanCheck | null {
  const bc = g.clubs[buyer];
  if (!cmShortlistOn(g) || !bc) return null;
  ensureCmp();
  const hold: { S?: SlMem } = {};
  const M = smallWantMem(g, [buyer], hold);
  const club = M.W.clubOf(buyer);
  // den klubløse er ikke i klubbernes poster: en post uden klub (staff +0x39 = 0) som talkMem (cmContractGame.ts)
  const st = M.W.staffOf(p) || M.W.addGenerated(p, 0);
  if (!st || !club) return null;
  const m = M.c.m;
  const memOf = new Map<number, number>(), byMem = new Map<number, Player>();
  for (const [q, a] of M.W.players) { const id = m.s32(a); memOf.set(q.id, id); byMem.set(id, q); }
  memOf.set(p.id, m.s32(st)); byMem.set(m.s32(st), p);
  const S: SlMem = hold.S = { M, m, c: M.c, g, slm: m.u32(m.u32(0xde1f54) + 0x856), memOf, byMem, clubAdr: (cid) => M.W.clubOf(cid), events: [], slotted: new Set() };
  if (FNP.on) SL_CUR = S; // fnreplay (dq-05c) – kun med lytter (holder ellers den gamle hukommelse i live)
  writeOffers(S);
  try {
    m.w16(CANLOAN_WHY, 0);
    if (!slCall(M.c, 0x8ce990, m.u32(0xde1f54), st, club, CANLOAN_WHY, 0)) return { ok: false, head: 'cannot', msg: bidMsg(g, p, bc, m.u16(CANLOAN_WHY), `${p.first} ${p.last}`.trim(), 'trial') };
    return { ok: true };
  } finally {
    (m as SparseMem).release();
  }
}

/** 0x8f0e40(staff, klub, grund, 1) / 0x8d0187–0x8d0357: beskeden for can_club_bid_for_player 0x8ce990's grund ved en leje (art 2 = prøvetid:
 *  nationalitetsreglerne har deres egne tekster 0xa9f29c/0xa9f3dc) */
function bidMsg(g: GameState, p: Player, buyer: Club, why: number, player: string, art: 'loan' | 'trial' = 'loan'): LoanMsg | undefined {
  const nk = art === 'trial' ? 'cl.trialr' : 'cl.loanr';
  const club = (c: Club | undefined) => c?.short || c?.name || '';
  const fut = g.offers.find((o) => o.player === p.id && o.status === 'accepted' && !!o.cmFut);
  switch (why) {
    case 7: return { key: 'cl.loanr.exchange', params: { player } };
    case 0x27: return { key: 'cl.loanr.saudi' };
    case 0x21: return { key: 'cl.loanr.accepted', params: { player, club: club(g.clubs[fut?.buyer ?? p.contract?.futureClub ?? p.loan?.from ?? p.club]) } };
    case 0x12: case 0x20: return { key: 'cl.loanr.setTo', params: { player, club: club(fut ? g.clubs[fut.buyer] : undefined) } };
    case 0x29: return { key: 'cl.pl.loanNonEu', params: { club: club(buyer) } };
    case 0x19: return { key: `${nk}.nonNat`, params: { club: club(buyer), nat: cmNatAdj(g, g.nations.findIndex((n) => n.name === 'Pays Basque')) } };
    case 0x28: return { key: `${nk}.nonNat`, params: { club: club(buyer), nat: cmNatAdj(g, buyer.nation) } };
    case 0x1a: return { key: `${nk}.nat`, params: { club: club(buyer), nat: cmNatAdj(g, g.nations.findIndex((n) => n.name === 'Spain')) } };
    default: return undefined;
  }
}

export { isoOf };

/** spilstartens fremdrift (0..1) gennem klubløkken – sat af newgame.ts (rører intet i spillet) */
export const SL_START_PROGRESS: { cb?: (frac: number) => void } = {};

/** 0x83a1b0's slutning (spilstarten, efter trupplanen, lønnen og værdierne): 0x83a780 og 0x83b6e0 for alle klubber med plan */
export function cmShortlistStart(g: GameState): SlEvent[] {
  return cmShortlistStartPart(g, 0, 1, null).events ?? [];
}

/** (hukommelse, 22/11) cmShortlistStart i `parts` portioner af klubløkken, portion `part` (0 … parts − 1): den første bygger hukommelsen, de
 *  følgende fortsætter med forrige portions tilstand (`resume`, SlResume) – i alt bit for bit som én løkke (scripts/newgame-phases-check.ts). Giver
 *  tilstanden til næste portion, eller (den sidste, eller når ønskelisterne ikke kører) `resume` null og løkkens bud/rygter. */
export function cmShortlistStartPart(g: GameState, part: number, parts: number, resume: SlResume | null): { resume: SlResume | null; events?: SlEvent[] } {
  if (!cmShortlistOn(g) || !g.cmPlan || ENV.CM_SL_START === '0') return { resume: null, events: [] };
  if (part > 0 && !resume) throw new Error('cmShortlistStartPart: ingen tilstand fra forrige portion');
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
  // (hukommelse, 25/11) i portioner (hver i sin arbejder): dagens hukommelse overtager den varige hukommelses sider i stedet for at kopiere dem
  // (cmSlMem.ts moveBase – før lå de sider, løkken skrev i, to gange i hukommelsen: Minimum ~3.200 sider/13 MB, Maximum ~6.300/26 MB pr. portion);
  // den varige nulstilles bagefter (resetSlBase), så en senere hukommelse i samme arbejder bygges forfra
  const move = parts > 1 && ENV.CM_SL_MOVEBASE !== '0';
  const S = buildSlMem(g, { ...(resume ? { resume } : {}), moveBase: move });
  SL_DIAG.start?.(S);
  // stabens mål (cmStaffMove.ts afterBudget → staffSearch) deler personlisten for hele løkken (cmBoardGame.ts withSharedPersons)
  const clubs = Object.values(g.clubs), prog = SL_START_PROGRESS.cb;
  let progT = 0;
  const from = resume ? resume.next : 0, to = part >= parts - 1 ? clubs.length : Math.trunc((clubs.length * (part + 1)) / parts);
  // (hastighed, 25/11) hukommelsernes faste opslag (klubbernes højeste id/antal, landene) delt af løkkens hukommelser (cmWageGame.ts withMemScope)
  SL_START.on = true;
  try { withMemScope(g, () => withSharedPersons(g, () => {
    for (let i = from; i < to; i++) {
      // fremdriftsbjælken ved nyt spil (rører intet i spillet): (25/11) hver klub, højst hvert 200. ms – før hver 64. klub, og bjælken stod stille i
      // minutter på en langsom telefon (de store klubber har de længste lister)
      if (prog) { const t = now(); if (t - progT >= 200 || i === from) { progT = t; prog(i / clubs.length); } }
      beat();
      if (g.cmPlan![clubs[i].id]) afterPlan(S, clubs[i].id, []);
    }
  })); } finally { SL_START.on = false; }
  if (to < clubs.length) {
    const st = (S.M as { slState?: () => SlWantState }).slState;
    if (!st || !S.rnd) throw new Error('cmShortlistStartPart: tilstanden kan ikke gives videre');
    const e = VALUES.get(g);
    if (!e) throw new Error('cmShortlistStartPart: ingen værdier');
    const v = new Int32Array(2 * e.v.size), lazy = new Int32Array(4 * e.lazy.size);
    let i = 0;
    for (const [k, x] of e.v) { v[i++] = k; v[i++] = x; }
    i = 0;
    for (const [k, [a, b, c]] of e.lazy) { lazy[i++] = k; lazy[i++] = a; lazy[i++] = b; lazy[i++] = c; }
    const out: SlResume = { next: to, want: st(), inj: S.inj!.n, events: S.events, slotted: [...S.slotted], rnd: { args: S.rnd.args, n: S.rnd.n },
      values: { date: e.date, v, skipped: Int32Array.from(e.skipped), lazy } };
    (S.m as SparseMem).release();
    VALUES.delete(g);
    if (move) resetSlBase(g);
    if (t0) SL_STATS.startMs += performance.now() - t0;
    return { resume: out };
  }
  const ev = finishSl(S);
  (S.m as SparseMem).release();
  if (move) resetSlBase(g);
  if (t0) SL_STATS.startMs += performance.now() - t0;
  return { resume: null, events: ev };
}
/** de typede tabeller i en portions tilstand (postMessage's Transferable-liste) */
export function slResumeTransfer(r: SlResume | null): ArrayBuffer[] {
  if (!r) return [];
  // (hukommelsernes tabeller kan være udsnit af samme modtagne tabel – hver buffer kun én gang)
  return [...new Set([r.want.P.nums, ...r.want.P.data, r.want.m.nums, ...r.want.m.data, r.want.natInit, r.values.v, r.values.skipped, r.values.lazy].map((a) => a.buffer as ArrayBuffer))];
}

// ---------------------------------------------------------------- dagen (0x5cccd0's klubløkke) – erstatter cmSquadPlanDaily

/** transfers.ts melder, hvem der udfører buddene (undgår en cirkulær import – kaldes, mens modulerne indlæses, derfor på globalThis) */
export function setSlApply(f: (ev: SlEvent[]) => void): void { (globalThis as { __cmSlApply?: (ev: SlEvent[]) => void }).__cmSlApply = f; }
const applyHook = (ev: SlEvent[]) => (globalThis as { __cmSlApply?: (ev: SlEvent[]) => void }).__cmSlApply?.(ev);
/** fejlsøgning: kaldes efter dagens buildSlMem og før finishSl */
export const SL_DIAG: { after?: (S: SlMem) => void; end?: (S: SlMem) => void; start?: (S: SlMem) => void } = {};
/** målinger: tid pr. del af buildSlMem (ms) */
export const SL_T: Record<string, number> = {};
const now = () => (typeof performance !== 'undefined' ? performance.now() : 0);
const tick = (k: string, t: number) => { const n = now(); SL_T[k] = (SL_T[k] ?? 0) + n - t; return n; };
/** Målescripts kan tage stikprøver under klubløkken. Spillets bjælke bruger dayBeat. */
export const SL_PROGRESS: { cb?: (frac: number) => void } = {};
/** målinger: antal dage, tid (ms), bud */
export const SL_STATS = { days: 0, ms: 0, bids: 0, free: 0, startMs: 0, skipHit: 0, cpuMs: 0 };
/** processens CPU-tid (ms, Node) – målingerne svinger mindre end vægurets på en belastet maskine */
const cpuNow = () => (typeof process !== 'undefined' && process.cpuUsage ? process.cpuUsage().user / 1000 : 0);

/** 0x5cdc97–0x5cdca1: 0x5cccd0's klubløkke går gennem [0xae2d1c] (g.cmClubOrder – klubberne efter omdømmet, lige sorteret af 0x53db40(0)
 *  @0x5cdab0), ikke tabellens id-rækkefølge. Klubberne deler ønskelisterne, buddene og spillernes tilstand, så rækkefølgen bestemmer, hvem der
 *  planlægger og byder først. Landsholdene (sidst i [0xae2d1c]) står ikke i g.clubs */
export function dailyLoopClubs(g: GameState): GameState['clubs'][number][] {
  return (g.cmClubOrder ?? clubOrderDaily(g)).map((id) => g.clubs[id]).filter((c) => !!c);
}
/** 0x5cccd0 pr. klub: +8-tælleren og porten (0x844540), 0x83a730 (trupplanen 0x83cb40 → 0x83b6e0) og 0x84a020; så buddene i spillet */
export function cmShortlistDaily(g: GameState, planClub: (cid: number) => { dropped: number[]; droppedIdx?: number[] } | null, gateRand: (cid: number) => (n: number) => number,
  gate: (e: PlanEntry, rand: (n: number) => number, bids: number) => boolean): void { drain(cmShortlistDailyGen(g, planClub, gateRand, gate)); }
/** cmShortlistDaily som en dags generator (dayProgress.ts): yield mellem klubberne i løkken – samme rækkefølge og tal */
export function* cmShortlistDailyGen(g: GameState, planClub: (cid: number) => { dropped: number[]; droppedIdx?: number[] } | null, gateRand: (cid: number) => (n: number) => number,
  gate: (e: PlanEntry, rand: (n: number) => number, bids: number) => boolean, freeQueue?: () => void): DayGen {
  if (!cmShortlistOn(g) || !g.cmPlan) return;
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0, c0 = cpuNow();
  dayStep('sl.build');
  const S = yield* buildSlMemGen(g);
  dayStep('sl.order');
  yield;
  // 0x5cdab0: 0x53db40(0) – [0xae2d1c] efter omdømmet (før klubløkken)
  clubOrderDaily(g);
  writeClubOrder(S);
  SL_DIAG.after?.(S);
  dropDeadBids(S);
  let tt = now();
  const off = bidDay(g);
  const clubs = dailyLoopClubs(g), prog = SL_PROGRESS.cb;
  // Kun ét trin til arbejderen for hele løkken. De enkelte klubber navngives kun lokalt.
  dayStep('sl.clubs');
  // (hastighed, 25/11) trupplanens stabshale og stabens mål (cmStaffMove.ts staffTail/staffSearch) deler personlisten, kandidaterne og spejderne for
  // hele klubløkken (cmBoardGame.ts withSharedPersons) – før byggede hver klub sit eget boardEnv med alle personer (sorteret stab) og sine egne
  // kandidater (~12 % af dagen); en fyring i halen (cmStaffMove.ts fireStaff) kasserer kandidaterne og spejderne
  yield* withMemScopeGen(g, withSharedPersonsGen(g, (function* (): DayGen { for (let ci = 0; ci < clubs.length; ci++) {
    if (ci) yield;
    const c = clubs[ci];
    SLICE_STATS.phase = `sl.club ${c.id}`;
    if ((ci & 15) === 0) {
      dayBeat(DAY_AT.clubs, DAY_AT.bids, ci, clubs.length, 'transfers');
      prog?.(0.1 + 0.8 * (ci / clubs.length));
    }
    // (0x5cdcb4: alle klubber med land +0x53 – også de inaktive divisioner, fx Englands non-league, og de skjulte ligaer)
    if (!g.cmPlan![c.id]) continue;
    const bids = slotsWithBids(S, c.id);
    const e = decodeSlots(S, c.id);
    const go = gate(e, gateRand(c.id), bids);
    storeEntry(g, c.id, e);
    if (go) { recheck_844660(S, c.id); PLAN_S = S; let r; try { r = planClub(c.id); } finally { PLAN_S = null; } tt = tick('d.gate', tt); if (r) afterPlan(S, c.id, r.dropped, r.droppedIdx); tt = tick('d.plan', tt); yield; SLICE_STATS.phase = `sl.bids ${c.id}`; tt = now(); }
    // 0x5cccd0 kalder 0x84a020 for alle klubber; den springer menneskets klub over med 0x600a50(klub, 0, 1, 0, 0) – på ferie ikke (kun "Do not buy
    // any players", ferievalg 4 = 1 – 0x84a0e2, i den oversatte funktion)
    if (!humanClub0(g, c.id)) makeBids(S, c.id, off);
    tt = tick('d.bids', tt);
  } })()));
  dayBeat(DAY_AT.clubs, DAY_AT.bids, clubs.length, clubs.length, 'transfers');
  dayStep('sl.finish');
  SL_DIAG.end?.(S);
  const ev = finishSl(S);
  SL_STATS.days++; SL_STATS.bids += ev.filter((x) => x.kind === 'bid').length;
  if (t0) SL_STATS.ms += performance.now() - t0;
  SL_STATS.cpuMs += cpuNow() - c0;
  tt = now();
  dayStep('sl.apply');
  applyHook(ev);
  // 0x8c5880 @0x8c599c: køen af frie transfers 0x8c18c0 (cmSquadPlanGame.ts cmFreeQueue) før de forfaldne bud @0x8c5a2f
  if (freeQueue) { dayStep('sl.free'); freeQueue(); }
  dayStep('sl.due');
  // TRANSFER_MANAGER::daily_update 0x8c5880 → process_due_offer 0x8c63a0: de computer → computer-bud, hvis tid er kommet (også dagens med 0 dage)
  DUE_S = S;
  try { yield* dueHook({
    loanAnswer: (pid, buyer, seller) => loanAnswer_84af00(S, pid, buyer, seller),
    delay: (pid, buyer, site, loan) => offerDelay(S, pid, buyer, site, loan),
    interest: (pid, buyer) => moveInterest(S, pid, buyer),
    rand: (pid, buyer) => cmRand(g.seed ?? 0, pid, buyer, dayNum(g.date), 0x4cd230),
    offerContract: (pid, buyer, offerId) => offerContract_8c1e40(S, pid, buyer, offerId),
    decide: (pid, buyer, k) => decide_4ce4e0(S, pid, buyer, k),
    winRel: (pid, buyer, best, type) => winRel_4ced79(S, pid, buyer, best, type),
    asking: (pid, buyer) => askingPrice_8c8291(S, pid, buyer),
    mustAccept: (pid, buyer, seller, fee, plain, w) => mustAccept_8cd240(S, pid, buyer, seller, fee, plain, w) !== 0,
    buyAnswer: (pid, buyer, seller, value) => buyAnswer_84af00(S, pid, buyer, seller, value),
    review: (pid, buyer) => review_840d80(S, pid, buyer),
    swapOpt: (pid, buyer, offerId, P) => swapOption_8c8860(S, pid, buyer, offerId, P),
    sched: (days, slices) => days + (S.m.u8(G.SLICE) + slices > 2 ? 1 : 0),
  }); } finally { DUE_S = null; }
  (S.m as SparseMem).release();
  tick('d.apply', tt);
}

/** det, transfers.ts' dagsbehandling af buddene (cmAiAiDue) må spørge dagens hukommelse om */
export interface SlDueCtx {
  /** shortlist_manager_predict_selling_club_response 0x84af00(sælger, staff, 0, køber, −1, lejebud 1): 0 = sælgeren siger ja til lejen */
  loanAnswer(pid: number, buyer: number, seller: number): number;
  /** 0x8cc5b0 + 0x8c6220 for et nyt bud fra køberen (0x8c0810's nye bud → 0x8be300): dage til svaret */
  delay(pid: number, buyer: number, site: number, loan?: boolean): number;
  /** accept_transfer_bid 0x8c0080: spillerens vilje 0x846920(staff, køber, 0, 0, status 0x849f00(staff, køber, 0), &ud) – under 0,75 siger han nej */
  interest(pid: number, buyer: number): number;
  /** en talrække til spillerens beslutningsdag */
  rand(pid: number, buyer: number): (n: number) => number;
  /** TRANSFER_MANAGER::offer_contract_to_offer_player 0x8c1e40 (computerens køber, accepteret bud): 0x4cda70(staff, køber, &kontrakt,
   *  buddets indeks, 1,0, 2) → kontraktens 0x50 bytes til add_contract_offer 0x4cc490; null = intet tilbud (buddet trækkes, 0x8bfcb0) */
  offerContract(pid: number, buyer: number, offerId: number): number[] | null;
  /** CONTRACT_MANAGER::resolve_contract_offers 0x4ce4e0's point for køberens tilbud (f·point – lejeaftaler 0x846920); 0 = tilbuddet kan ikke
   *  vælges. Han tager det bedste af sine tilbud over 2,75 (startværdien af det bedste) */
  decide(pid: number, buyer: number, k: number[]): number;
  /** 0x4ced79: forholdet efter vinderen (point `best`, kontrakttype `type`) – 0 intet, 1 = 0x547a10(staff, købers manager, 1), 2 = 0x547d90(staff, køber, 1) */
  winRel?(pid: number, buyer: number, best: number, type: number): number;
  /** ai_respond_to_bid 0x8c8291: CONTRACT_MANAGER::calc_asking_price 0x4d1600(sælger, køber, staff, &grund, 1, 1) i dagens hukommelse (£) –
   *  samme hukommelse, som køberens build_bid 0x8e6533 regnede sin pris i */
  asking(pid: number, buyer: number): number | null;
  /** TRANSFER_MANAGER::selling_club_must_accept 0x8cd240(bud, 0, 0) – ai_respond_to_bid 0x8c81bb spørger den, før udbudsprisen: sælgeren SKAL sige ja
   *  (→ accept_transfer_bid 0x8c0080). `fee` = buddets +0x1b (£), `plain` = ingen bytte-spillere (+4) og ingen rater (+0x40), `w` = 0x8e7b50(0,0,1,0,1) (£) */
  mustAccept(pid: number, buyer: number, seller: number, fee: number, plain: boolean, w: number): boolean;
  /** process_due_offer 0x8c63a0, tilstand 0x11/0x12 (et udsat køb): shortlist_manager_predict_selling_club_response 0x84af00(sælger, staff,
   *  værdi 0x8e7b50(0,0,0,0,1) i £, køber, −1, −1, 0) – 0 = ja (0x8c0080), 1–2 = nej (0x8bf680) */
  buyAnswer(pid: number, buyer: number, seller: number, value: number): number;
  /** review_ai_club_bid 0x8c0810: køberens værdisætning M = 0x840d80(køber, staff, plads, &ud, −1, 1) på svardagen (£); null = ingen plads
   *  med ham (0x849ce0) – buddet trækkes */
  review(pid: number, buyer: number): number | null;
  /** ai_respond_to_bid 0x8c84a8: bytte-muligheden 0x8c8860(køber, staff, buddet, …, P) i dagens hukommelse (cmSwapOption.ts; P og beløbet i £) */
  swapOpt?(pid: number, buyer: number, offerId: number, P: number): SwapOpt | null;
  /** schedule_offer 0x8c6220(bud, dage, tidspunkter)'s dagsdel: dage + 1, når [0xae2c88] + tidspunkterne > 2 */
  sched(days: number, slices: number): number;
}
type SlDueHooks = { __cmSlDue?: (cx: SlDueCtx) => void; __cmSlDueGen?: (cx: SlDueCtx) => DayGen };
/** `gen` = samme behandling som generator (yield mellem buddene – telefonernes hovedtråd, dayProgress.ts) */
export function setSlDue(f: (cx: SlDueCtx) => void, gen?: (cx: SlDueCtx) => DayGen): void { const h = globalThis as SlDueHooks; h.__cmSlDue = f; h.__cmSlDueGen = gen; }
function* dueHook(cx: SlDueCtx): DayGen {
  const h = globalThis as SlDueHooks;
  if (!h.__cmSlDueGen) { h.__cmSlDue?.(cx); return; }
  const due = h.__cmSlDueGen(cx);
  if (!DAY_PROGRESS.step) { yield* due; return; }
  // Kun ved et nyt yield fra budbehandlingen. Et fastlåst bud skal stadig udløse
  // vagten; en lang række bud må ikke ligne 120 s tavshed. Bevar klubtælleren.
  let last = now();
  for (const part of due) {
    const t = now();
    if (t - last >= 1000) { last = t; dayTick(); dayStep('sl.due'); }
    yield part;
  }
}

/** menneskets lejebud, når ønskelisterne ikke kører (SL_ON slået fra – fx under vitest): en hukommelse til lejligheden (buildSlMem) for
 *  sælgerens svar 0x84af00 og svartiden 0x8cc5b0 – de samme funktioner som dagens behandling */
export function cmLoanAnswerNow(g: GameState, pid: number, buyer: number, seller: number): number {
  const S = buildSlMem(g);
  try { return loanAnswer_84af00(S, pid, buyer, seller); } finally { (S.m as SparseMem).release(); }
}
export function cmLoanDelayNow(g: GameState, pid: number, buyer: number): number {
  const S = buildSlMem(g);
  try { return offerDelay(S, pid, buyer, 0x8be300, true); } finally { (S.m as SparseMem).release(); }
}
/** review_ai_club_bid 0x8c0810 (@0x8c0a09–0x8c0a45) for menneskets sælger (transfers.ts cmReviewHumanCounter/cmReviewKeep) i en hukommelse til
 *  lejligheden: køberens plads med ham 0x849ce0 (ingen → null: buddet trækkes, 0x8bfcb0 @0x8c0a23) og M = 0x840d80(køber, staff, plads, &ud,
 *  −1, 1) på svardagen (£) – samme kald som computer → computer-buddene (review_840d80) */
export function cmReviewNow(g: GameState, pid: number, buyer: number): number | null {
  const S = buildSlMem(g);
  try { return review_840d80(S, pid, buyer); } finally { (S.m as SparseMem).release(); }
}
/** svartiden 0x8cc5b0 for et bud (ikke leje) i en hukommelse til lejligheden – spillerens beslutningsdag 0x4cd230, når menneskets sælger har
 *  accepteret computerens bud (transfers.ts cmRespond) */
export function cmOfferDelayNow(g: GameState, pid: number, buyer: number, site: number): number {
  const S = buildSlMem(g);
  try { return offerDelay(S, pid, buyer, site); } finally { (S.m as SparseMem).release(); }
}
/** menneskets accepterede salg (transfers.ts cmSellWaitDaily): køberens kontrakttilbud 0x8c1e40 og spillerens point 0x4ce4e0 i en hukommelse til
 *  lejligheden – samme funktioner som dagens behandling af computer → computer-buddene (dueHook) */
export function cmOfferContractNow(g: GameState, pid: number, buyer: number, offerId: number): number[] | null {
  const S = buildSlMem(g);
  try { return offerContract_8c1e40(S, pid, buyer, offerId); } finally { (S.m as SparseMem).release(); }
}
/** accept_transfer_bid 0x8c0080 (@0x8c01c2–0x8c0220) for menneskets sælger, der accepterer en computerkøbers bud (transfers.ts cmRespond):
 *  viljen 0x846920(staff, køber, 0, 0, status 0x849f00(staff, køber, 0), &ud) og grundene *ud i en hukommelse til lejligheden – samme kald
 *  som computer → computer-buddene (moveInterest). Null = spilleren findes ikke i hukommelsen. */
export function cmMoveCheckNow(g: GameState, pid: number, buyer: number): { x: number; mask: number } | null {
  const S = buildSlMem(g);
  try {
    if (S.memOf.get(pid) === undefined || !S.clubAdr(buyer)) return null;
    const x = moveInterest(S, pid, buyer);
    return { x, mask: S.m.u32(DELAY_OUT + 8) >>> 0 };
  } finally { (S.m as SparseMem).release(); }
}
export function cmDecideNow(g: GameState, pid: number, buyer: number, k: number[]): number {
  const S = buildSlMem(g);
  try { return decide_4ce4e0(S, pid, buyer, k); } finally { (S.m as SparseMem).release(); }
}
function loanAnswer_84af00(S: SlMem, pid: number, buyer: number, seller: number): number {
  const id = S.memOf.get(pid), sc = S.clubAdr(seller), bc = S.clubAdr(buyer);
  if (id === undefined || !sc || !bc) return 2;
  refreshClub(S, seller);
  const st = (S.m.u32(G.STAFF) + 0x6e * id) >>> 0;
  S.M.setRand(cmRand(S.g.seed ?? 0, pid, buyer, dayNum(S.g.date), 0x84af00));
  return shared(() => slCall(S.c, 0x84af00, S.slm, sc, st, 0, 0, bc, -1, -1, 1), S) & 0xff;
}
/** selling_club_must_accept 0x8cd240 (@0x8cd25b–0x8cd433): (1) spilleren uden kontrakt eller på prøve (+0x35 & 0x3f = 5) → ja; (2) frikøbsklausulen
 *  0x867b50 og et bud uden bytte/rater med beløbet +0x1b ≥ klausulen +0x21 → ja (grund 0x1b); (3) sælgeren i betalingsstandsning (Finance 0x5a0590
 *  +0x165 = 1): udbudsprisen A = 0x4d1600(sælger, køber, staff, 0, 1, 1) ≥ max(omdømme +0x80 · 20, 20.000), 2·W > A og W > 50.000 → ja (0x1c) */
export function mustAccept_8cd240(S: SlMem, pid: number, buyer: number, seller: number, fee: number, plain: boolean, w: number, w2?: number): number {
  const { m, g } = S;
  const id = S.memOf.get(pid), sc = S.clubAdr(seller);
  if (id === undefined || !sc) return 0;
  const k = getContract(m, (m.u32(G.STAFF) + 0x6e * id) >>> 0);
  if (!k || (m.u8(k + 0x35) & 0x3f) === 5) return 1;
  if (plain && hasActiveReleaseClause_867b50(m, k) && fee >= m.s32(k + 0x21)) return 0x1b;
  if (g.cmFin?.[seller]?.s165 !== 1) return 0;
  const A = askingPrice_8c8291(S, pid, buyer);
  if (A === null) return 0;
  let lim = m.s16(sc + 0x80) * 20; if (lim < 20000) lim = 20000;
  if (!(A >= lim && 2 * w > A && w > 50000)) return 0;
  // @0x8cd3d9: andet argument (budskærmens arbejdskopi ved "Negotiate" 0x8ecc18) – ja kun, når A < 0x8e7b50(kopien; 0,0,1,0,1) · 1,3 ([0x968de8])
  if (w2 !== undefined && !(A < Math.trunc(w2) * 1.3)) return 0;
  return 0x1c;
}
/** selling_club_must_accept 0x8cd240 for menneskets sælger (budskærmen 0x8ec420 @0x8ec84f/0x8ec95b/0x8ecae7/0x8ecc18, bekræftelsen 0x8f2ec0
 *  @0x8f3ed2/0x8f3fc0) i en hukommelse til lejligheden: 0 = må afvises/forhandles/udsættes, 0x1b = frikøbsklausulen, 0x1c = økonomien
 *  (1 = uden kontrakt – grunden sættes ikke). `w2` = arbejdskopiens værdi ved "Negotiate" (andet argument ≠ 0) */
export function cmMustAcceptNow(g: GameState, pid: number, buyer: number, seller: number, fee: number, plain: boolean, w: number, w2?: number): number {
  const S = buildSlMem(g);
  try { return mustAccept_8cd240(S, pid, buyer, seller, fee, plain, w, w2); } finally { (S.m as SparseMem).release(); }
}
function buyAnswer_84af00(S: SlMem, pid: number, buyer: number, seller: number, value: number): number {
  const id = S.memOf.get(pid), sc = S.clubAdr(seller), bc = S.clubAdr(buyer);
  if (id === undefined || !sc || !bc) return 2;
  refreshClub(S, seller);
  const st = (S.m.u32(G.STAFF) + 0x6e * id) >>> 0, v = Math.round(value);
  S.M.setRand(cmRand(S.g.seed ?? 0, pid, buyer, dayNum(S.g.date), 0x8c6a1b));
  return s8(shared(() => slCall(S.c, 0x84af00, S.slm, sc, st, v >>> 0, Math.floor(v / 4294967296), bc, -1, -1, 0), S) & 0xff);
}
/** review_ai_club_bid 0x8c0810 @0x8c09f6–0x8c0a58: køberens plads med ham 0x849ce0(køber, staff, 0, 0) (ingen → null: buddet trækkes,
 *  0x8bfcb0 @0x8c0a23) og M = Shortlist_Manager::value_player_for_club 0x840d80(køber, staff, plads, &ud, −1, 1) på svardagen (£) */
const REV_OUT = 0x5e7f0580;
function review_840d80(S: SlMem, pid: number, buyer: number): number | null {
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer), p = S.g.players[pid];
  if (id === undefined || !bc || !p) return null;
  const home = p.loan?.from ?? p.club;
  if (home) refreshClub(S, home);
  refreshClub(S, buyer); writeSlots(S, buyer, entryOf(S.g, buyer), true);
  const st = (S.m.u32(G.STAFF) + 0x6e * id) >>> 0;
  S.M.setRand(cmRand(S.g.seed ?? 0, pid, buyer, dayNum(S.g.date), 0x8c0810));
  return shared(() => {
    const sl = slCall(S.c, 0x849ce0, S.slm, bc, st, 0, 0) >>> 0;
    if (!sl) return null;
    S.m.w32(REV_OUT, 0);
    return slCall(S.c, 0x840d80, S.slm, bc, st, sl, REV_OUT, -1, 1) | 0;
  }, S);
}
function moveInterest(S: SlMem, pid: number, buyer: number): number {
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer);
  if (id === undefined || !bc) return 0;
  const st = (S.m.u32(G.STAFF) + 0x6e * id) >>> 0;
  refreshClub(S, buyer);
  S.M.setRand(cmRand(S.g.seed ?? 0, pid, buyer, dayNum(S.g.date), 0x8c0080));
  return shared(() => {
    const status = slCall(S.c, 0x849f00, S.slm, st, bc, 0) & 0xff;
    S.m.w32(DELAY_OUT + 8, 0);
    return slCall(S.c, 0x846920, S.slm, st, bc, 0, 0, status, DELAY_OUT + 8);
  }, S);
}
const K_OUT = 0x5e7f0400, K_DES = 0x5e7f0480, ASK_OUT = 0x5e7f04e0;
function askingPrice_8c8291(S: SlMem, pid: number, buyer: number): number | null {
  const { m, g } = S;
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer), p = g.players[pid];
  if (id === undefined || !bc || !p) return null;
  const home = p.loan?.from ?? p.club;
  const sc = home ? S.clubAdr(home) : 0;
  if (!sc) return null;
  refreshClub(S, home);
  refreshClub(S, buyer);
  const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  return shared(() => { m.w32(ASK_OUT, 0); return slCall(S.c, 0x4d1600, m.u32(G.CM), sc, bc, st, ASK_OUT, 1, 1) | 0; }, S);
}
function offerContract_8c1e40(S: SlMem, pid: number, buyer: number, offerId: number): number[] | null {
  const { m, g } = S;
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer), p = g.players[pid];
  if (id === undefined || !bc || !p) return null;
  const home = p.loan?.from ?? p.club;
  if (home) refreshClub(S, home);
  refreshClub(S, buyer);
  const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  S.M.setRand(cmRand(g.seed ?? 0, pid, buyer, dayNum(g.date), 0x8c1e40));
  return shared(() => {
    // 0x8c1e61: CONTRACT 0x85e410 på stakken; 0x8c1e97: 0x4cda70(staff, klub, &kontrakt, [tilbud+0x20] = buddets indeks, 1,0, 2)
    constructContract_85e410(m, K_OUT);
    if (offerContract_4cda70(S.M.c, m.u32(G.CM), st, bc, K_OUT, offerId, 1.0, 2) !== 1) return null;
    const k: number[] = [];
    for (let i = 0; i < 0x50; i++) k.push(m.u8(K_OUT + i));
    return k;
  }, S);
}
/** 0x4ce4e0's behandling af ét tilbud (0x4ce5d8–0x4cec9c) fra en anden klub, job +0x61 (spiller: 0xb): kravet L2 = 0x85fc50(staff, klub, −1,
 *  tilbuddets trupstatus +0x4f >> 4, job), point = 0x866830(tilbud)/0x866830(L2) − (staff +0x5b − +0x57 + +0x59 − 9)/300 (under 0,6 → 0;
 *  0x8c7560 arbejdstilladelse og under 90 dage til +0x2d → 0), x = 0x846920(staff, klub, 0, 0, status, 0); ≥ 0,9: max(x; 3,15), > 0,8 og
 *  x > 3,15: x, > 0,7 og x > 3,5: x, ellers intet – ja, når x'·point > 2,75 (startværdien af det bedste). Lejeaftaler (+0x35 = 5/6): 0x846920
 *  over 3,15 og 2,75. */
function decide_4ce4e0(S: SlMem, pid: number, buyer: number, k: number[]): number {
  const { m, g } = S;
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer), p = g.players[pid];
  if (id === undefined || !bc || !p) return 0;
  const home = p.loan?.from ?? p.club;
  if (home) refreshClub(S, home);
  refreshClub(S, buyer);
  const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  S.M.setRand(cmRand(g.seed ?? 0, pid, buyer, dayNum(g.date), 0x4ce4e0));
  return shared(() => {
    for (let i = 0; i < 0x50; i++) m.w8(K_OUT + i, k[i] ?? 0);
    const tmA = m.u32(0xde1f54);
    const type = m.u8(K_OUT + 0x35) & 0x3f;
    if (type === 5 || type === 6) {
      const v = type === 5 ? slCall(S.c, 0x846920, S.slm, st, bc, 0, 1, 8, 0)
        : slCall(S.c, 0x846920, S.slm, st, bc, 0, 1, slCall(S.c, 0x849f00, S.slm, st, bc, 0) & 0xff, 0);
      return v > 2.75 && !(v < 3.15) ? v : 0;
    }
    // (tilbudsposten 0x4cc490 = kontrakten + +0x59 transfertilbuddet, +0x61 jobbet: 0x8c1f5d giver 0xb)
    const s4 = m.u8(K_OUT + 0x4f) >> 4, job = 0xb;
    constructContract_85e410(m, K_DES);
    setToDesiredContract_85fc50(S.M.c, K_DES, st, bc, -1, s4, job, 0, 0);
    const a = calcContractValue_866830(S.M.c, K_DES, st, K_DES) | 0;
    if (!(a > 0)) return 0;
    const s8v = (v: number) => (v << 24) >> 24;
    const loyAdj = (s8v(m.u8(st + 0x5b)) - s8v(m.u8(st + 0x57)) + s8v(m.u8(st + 0x59)) - 9) * 0.0033333333333333335;
    const bv = calcContractValue_866830(S.M.c, K_OUT, st, K_DES) | 0;
    let score = bv / a - loyAdj;
    const x = slCall(S.c, 0x846920, S.slm, st, bc, 0, 0, s4, 0);
    if (score < 0.6) score = 0;
    // 0x4ceae2 (spiller): arbejdstilladelse og under 90 dage fra +0x2d → 0
    if (score > 0.5 && slCall(S.c, 0x8c7560, tmA, st, bc, 0) && daysSince_54cdb0(m, K_OUT + 0x2d, { d: m.s16(G.TODAY), y: m.u16(G.TODAY + 2), x: m.u32(G.TODAY + 4) }) < 0x5a) score = 0;
    let f: number;
    if (score < 0.9) {
      if (score > 0.8 && x > 3.15) f = x;
      else if (score > 0.7 && x > 3.5) f = x > 3.15 ? x : 3.15;
      else return 0;
    } else f = x > 3.15 ? x : 3.15;
    return f * score > 2.75 ? f * score : 0;
  }, S);
}
/** 0x4ce4e0 @0x4ced79 efter svarene, når et tilbud vandt (bestOffer): ikke prøvetid/leje (+0x35 = 5/6) og point over 10 → Loyalty (staff +0x59)
 *  > rand(max(40 − point; 5)), vinderklubben har en manager (+0xcf) og omdømme +0x80 > 4500 eller rand(4) = 0 → rand(2) ≠ 0: managerens yndling
 *  0x547a10(staff, manager, 1), ellers klubbens 0x547d90(staff, klub, 1). Svar 0/1/2 */
function winRel_4ced79(S: SlMem, pid: number, buyer: number, best: number, type: number): number {
  if (type === 5 || type === 6 || !(best > 10.0)) return 0;
  const { m, g } = S;
  const id = S.memOf.get(pid), bc = S.clubAdr(buyer);
  if (id === undefined || !bc) return 0;
  const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  const rand = cmRand(g.seed ?? 0, pid, buyer, dayNum(g.date), 0x4ced79);
  const r = Math.max(40.0 - best, 5.0);
  return shared(() => {
    if (!(((m.u8(st + 0x59) << 24) >> 24) > rand(Math.trunc(r)))) return 0;
    if (!m.u32(bc + 0xcf)) return 0;
    if (!(m.s16(bc + 0x80) > 0x1194 || rand(4) === 0)) return 0;
    return rand(2) !== 0 ? 1 : 2;
  }, S);
}
const DELAY_REC = 0x5e7f0200;
function offerDelay(S: SlMem, pid: number, buyer: number, site: number, loan = false): number {
  const { m } = S;
  const id = S.memOf.get(pid);
  if (id === undefined || !S.clubAdr(buyer)) return 2;
  for (let i = 0; i < 0x48; i++) m.w8(DELAY_REC + i, 0);
  m.w32(DELAY_REC + 8, buyer); m.w32(DELAY_REC + 0xc, id); m.w8(DELAY_REC + 0x11, 0xb);
  if (loan) m.w8(DELAY_REC + 0x1f, 1);                                           // lejebud (init_loan_offer 0x8e7810)
  S.M.setRand(cmRand(S.g.seed ?? 0, pid, buyer, dayNum(S.g.date), site));
  return shared(() => responseDelay(S, DELAY_REC), S);
}
