// Computerens trupplan 0x83cb40 (cmSquadPlan.ts) i vores spil: originalens felter af spiltilstanden og trupstatus tilbage (Player.squadStatus og
// kontraktens +0x4f/+0x4e i Player.cmContract), som computerens holdudtagelse 0x6e2f20 (aiTeam.ts → roleScore.ts) læser. Kun den originale
// database i ægte tilstand (cmActive) og (MODERN_PARITY 3) 2026/27 i ægte tilstand i spil startet med trupplanen (cmMarketOn); egen talrække (cmRand) – spillets rng og den moderne database/zonemotoren røres ikke.
//
// Tidspunkterne som i originalen: spilstarten 0x83a1b0 (alle klubber: arg3 = 0, arg4 = 1; menneskets klub også med P1 = P2 = 1 som ved
// overtagelsen 0x84abe0), hver dag 0x5cccd0 → dailyGate → 0x83a730 (arg3 = 1, arg4 = 0) og managerskiftet 0x84abe0 (0, 1, cmSquadPlanClub).
//
// *estimeret* (findes ikke i vores spil): B-holdene 0x540a50 (ingen partner),
// kontraktens +0xc (lønnen i £ – ved spilstarten −1 som originalens poster før 0x83a1b0's lønberegning), +0x35 (2, deltid 1), +0x49 (0),
// forhandlingerne 0x8c1870/0x8cca10/0x8c5cf0/0x8c5e40 (kun i den daglige plan – dagens hukommelse), managerens ikke-spillerpost (databasens rå værdier, ellers 10),
// staff+0x65's lister (tomme), sproget 0x7c6830 (10 når han taler klubbens sprog, ellers 0). Sidevirkningerne til førsteholdet/reserverne
// (0x4cc0b0/0x4cc0f0), fritstilling (0x8c16b0) og transferlisten (0x842320) skrives kun i kontrakten (+0x4e) – de driver ikke vores
// Player.reserves/listed (transfers.ts' egen AI-listning er uændret; næste skridt i docs/ENGINE_PORT_PLAN.md).

import { FNP } from './fnProbe';
import { afterPlanHooks } from './cmPlanHooks';
import type { GameState, Player, Staff } from './types';
import { ATTRS } from './attributes';
import { ageOn } from './dates';
import { addNews, recordFreeTransfer, setClub, setSquadPlace } from './state';
import { asOwner, isHumanClub } from './humans';
import { holidayClub } from './cmHoliday';
import { cmActive, cmGenerated, cmLogic, cmMarketOn, cmContractOf, cmLoanContractOf, cmRand, cmUnhappy, clubRepMem, clubDivRep, nationRepMem, staffJoined, squadPlacement, statusCode } from './cmPlayerData';
export { clubDivRep };
import { cmClubEuro, cmFitRead } from './cmFitnessGame';
import { clubStrength, dailyGate, financeStatus, newPlanEntry, planSquad, type PlanEntry, type PlanInput, type PlanPlayer, type PlanSlot } from './cmSquadPlan';
import { aiPickCtx, playerRecord, roleDataOf } from './engine/grid/aiTeam';
import { roleScore, type Day } from './engine/grid/roleScore';
import { planScore, type ManagerBlockIn } from './engine/grid/planScore';
import { assignSquad } from './engine/grid/pickTeam';
import { nationLanguage } from './languages';
import { planLanguage } from './cmLanguage';
import { SQUAD_STATUSES } from './squadStatus';
import { addDisPerson, dislikesClub, dislikesPerson, favoursClub, favoursPerson, managerStaff, personKey } from './cmRelations';
import { targetRep } from './cmBoardInterest';
import { cmShortlistDailyGen, cmShortlistOn, planDeals } from './cmShortlistGame';
import { drain, type DayGen } from './dayProgress';
import { memKnown, nationLoaded } from './cmFinance';
import { cmGbp } from './cmMoney';
import { cmRetireListed } from './cmRetire';
import { withSharedPersons } from './cmBoardGame';
import { beat } from './beat';
import { cmEuroQualOf } from './cmEuroQual';
import { clubSquadList, linkedClub, moveLinked, squadMoveOption } from './cmBTeam';
/** 0x6e6a29–0x6e6a64: spillerens kontrakt 0x4cf5a0 (+4 = klubben; udlejede: moderklubben) er den vurderende klubs (a4) – ikke blot 'ikke udlejet' */
// kontraktens klub +4: hos en B-holdsspiller moderklubbens (0x85eaf3; Player.cmCon – cmBTeam.ts)
const ownContract = (p: Player, cid: number) => (p.loan ? p.loan.from : p.cmCon ?? p.club) === cid;

const dayNum = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);
const dayOf = (iso: string): Day => { const d = new Date(iso + 'T00:00:00Z'), y = d.getUTCFullYear(); return { day: Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000), year: y }; };
const sh = (p: Player, k: string) => p.attrs[ATTRS.indexOf(k as never)] || 10;
const BRITISH = new Set(['ENG', 'SCO', 'WAL', 'NIR', 'IRL']);
/** club_comp.dat +105 for Europa-turneringerne (326 European Champions Cup 20, 328 UEFA Cup 18, 330 Inter-Toto Cup 8) – fallback uden compRep */
const EURO_REP: Record<number, number> = { 326: 20, 328: 18, 330: 8 };

// ---------------------------------------------------------------- planlæggerens tilstand pr. klub (gemmes kompakt)

/** [rolle, maske, +0x24, +0xf, +0x13, +0x17, +0x23, dag, år, +3, +7, +0xb] (de tre sidste fra ønskelisterne – ældre spil har 9) */
export type SlotRow = number[];
interface PlanStore { s: SlotRow[]; st: number; fm: number; c: number }
export const toRow = (s: PlanSlot): SlotRow => {
  const r = [s.role, s.mask, s.b24, s.f, s.s13, s.s17, s.idx, s.day, s.year];
  if (s.b3 || s.b7 || s.bb) r.push(s.b3 ?? 0, s.b7 ?? 0, s.bb ?? 0);
  return r;
};
export const fromRow = (r: SlotRow): PlanSlot => ({ role: r[0], mask: r[1], b24: r[2], f: r[3], s13: r[4], s17: r[5], idx: r[6], day: r[7], year: r[8],
  b3: r[9] ?? 0, b7: r[10] ?? 0, bb: r[11] ?? 0 });
/** stabens pladser har trupplanens hale 0x83ebfb–0x83f32b (cmStaffMove.ts staffTail): +3/+0xb sat, en indehaver +0x13 eller et mål +0xf */
export const staffTailed = (slots: PlanSlot[]) => slots.some((s) => s.role !== 0xb && ((s.b3 ?? 0) > 0 || (s.bb ?? 0) > 0 || s.s13 > -1 || s.f > -1));
export function entryOf(g: GameState, cid: number): PlanEntry {
  const st = g.cmPlan?.[cid];
  if (!st) return newPlanEntry();
  return { slots: st.s.map(fromRow), state: st.st, form: st.fm, counter: st.c };
}
/** pladsen er rækken (toRow's indhold) */
const sameRow = (s: PlanSlot, r: SlotRow): boolean => {
  const n = s.b3 || s.b7 || s.bb ? 12 : 9;
  return r.length === n && r[0] === s.role && r[1] === s.mask && r[2] === s.b24 && r[3] === s.f && r[4] === s.s13 && r[5] === s.s17 && r[6] === s.idx
    && r[7] === s.day && r[8] === s.year && (n === 9 || (r[9] === (s.b3 ?? 0) && r[10] === (s.b7 ?? 0) && r[11] === (s.bb ?? 0)));
};
export function storeEntry(g: GameState, cid: number, e: PlanEntry): void {
  // (hukommelse 6/12) uændrede pladser beholder rækkerne: før nye rækker for hver klub hver dag – ~100 MB affald pr. dag i den gamle generation
  // (Maximum). Posten er stadig ny (cmSlOfferInline ser en ny post som ændret, som før); rækkerne ændres ingen steder på stedet.
  const old = g.cmPlan?.[cid];
  const same = !!old && old.s.length === e.slots.length && e.slots.every((sl, i) => sameRow(sl, old.s[i]));
  (g.cmPlan ??= {})[cid] = { s: same ? old!.s : e.slots.map(toRow), st: e.state, fm: e.form, c: e.counter } satisfies PlanStore;
}

// ---------------------------------------------------------------- spillerne

/** kontrakten, klubbens trupplan ser (0x4cf5f0(staff, klub) @0x83d249): i lejeklubben lejekontrakten (Player.loan.cmK), ellers hovedkontrakten */
const loanedIn = (p: Player, cid: number) => !!p.loan && p.loan.from !== cid;
const planContract = (p: Player, cid: number) => (loanedIn(p, cid) ? cmLoanContractOf(p) : cmContractOf(p));
function planPlayer(g: GameState, p: Player, fit: ReturnType<typeof cmFitRead>, startCall: boolean, cid: number): PlanPlayer {
  const li = !!p.contract && loanedIn(p, cid);
  const c = p.contract ? planContract(p, cid) : null;
  // lejekontrakten: art 6 (7 = afsluttet), udløb = lejens slut, lønnen = lejeklubbens andel (cmWageGame.ts writeLoanContract)
  const end = p.contract ? dayOf(li ? p.loan!.until.slice(0, 10) : p.contract.expires) : { day: 0, year: 0 };
  const joined = dayOf(staffJoined(p) ?? g.date);   // staff +0x3e: skiftet i spillet går forud for databasens dato
  const inj = fit.injury(p);
  const r = p.cmFit;
  // € → £ med faktoren for klubben, pengene tilhører (cmMoney.ts – den originale database: 0,86)
  const GBP = cmGbp(g, p.loan ? p.loan.from : p.club);
  const dl = planDeals(p.id);
  return {
    id: p.id, generated: cmGenerated(g, p), job: 0xb, age: ageOn(p.dob, g.date), clubId: p.club,
    b5a: sh(p, 'pressure'), b5b: sh(p, 'professionalism'), value: Math.round(p.value * GBP), joinedDay: joined.day, joinedYear: joined.year,
    rec: playerRecord(p),
    // +0x49 (0x83d26e): hovedkontraktens «sat fri ved udløb» (Contract.cmB49, cmContractManager.ts) udelukker ham fra planen; lejekontrakten har 0
    contract: c ? { b3d: c.b3d, b3e: c.b3e, b3f: c.b3f, b45: c.b45, b49: !li && p.contract?.cmB49 ? 1 : 0, b4e: c.b4e ?? 0, b4f: c.b4f ?? ((statusCode(p) << 4) | 10),
      // +0x35: type & 0x3f (Contract.cmType, 2 = almindelig), deltid = bit 0x80 (som cmContractGame.ts) – trin 7 (0x83da02) tester (type & 0x3f) == 2
      b35: li ? (p.loan!.ended ? 7 : 6) : (p.contract?.cmType ?? 2) | (p.contract?.partTime ? 0x80 : 0), endDay: end.day, endYear: end.year,
      wage: startCall ? -1 : Math.round((p.contract?.wage ?? 0) * (li ? p.loan!.share ?? 0 : 1) * GBP) } : null,
    injW2c: inj ? inj.w2c : null, recurring: r && r.rt !== -1 ? Math.max(1, r.rl) : 0, retiring: cmRetireListed(g, p, true),
    // forhandlingerne: 0x8c1870 = køen af fritstillinger +0x92c (freeQ – dagens tidligere planer), 0x8cca10/0x8c5cf0/0x8c5e40 i dagens TRANSFER_MANAGER
    // (planDeals). Før altid false: en solgt-men-ikke-flyttet spiller (0x8cca10) blev indehaver i trin 5 (@cmSquadPlan.ts trin 5), til han flyttede
    loan: !!p.loan, inTransfer: freeQ.includes(p.id), bid: dl?.[0] ?? false, deal1: dl?.[1] ?? false, deal2: dl?.[2] ?? false, fatigue: fit.fatigue(p),
  };
}

/** managerens ikke-spillerpost (0x48 bytes), som 0x6e6340/0x6e2f20's managerblok læser den ((arg6 eller klub+0xcf)+0x69: +0xe, +0x13, +0x14,
 *  +0x1a, +0x1f, +0x22): med den originale database hukommelsens bytes +0x0e..+0x22 og +0x43 efter spilstarten (Staff.cmNp – som ønskelisternes
 *  hukommelse, cmSlMem.ts). Før stod de rå databaseværdier her, og +0x22 (Working With Youngsters) var altid 10: unge kandidater fik ingen
 *  ungdomsbonus/-straf ((+0x22 − 10)·2/3). Uden cmNp: tac [+0xe, +0x13, +0x15, +0x1a, +0x1c, +0x1f, +0x21, +0x43] og [Coaching +0x10, JPA +0x17,
 *  JPP +0x18, Physio +0x1e, Motivating +0x1b, Discipline +0x14, Tactics +0x21]; resten 10 (*estimeret*) */
/** klubpostens manager +0xcf, som trupplanen/ønskelisterne ser den: en manager, databasens trim 0x524d70 ikke har lagt i hukommelsen (Staff.cmMem
 *  med g.cmStaffMem – ønskelisternes hukommelse cmSlMem.ts skriver ham heller ikke), findes ikke i originalen – klubben har ingen manager (+0xcf = 0).
 *  Oraklet 14/7-01 (størrelse 2): F.C. Barcelonas +0xcf = 0, så 0x83c090 tager standardformationen (+7 = 0); før brugte planen Charly Rexach
 *  (formation 6) og fik andre pladsmasker og -grupper – Barcelona/Juventus satte Vieira (£16,7M) som mål ved spilstarten */
/** club +0xbf ≠ NULL: databasens formand er i hukommelsen (newgame.ts' staffX-løkke: cmExtra, databasejob 1, cmClub = klubben). Uden stabens
 *  hukommelse (cmStaffMem) som før: altid */
const chairMem = new WeakMap<GameState, Set<number>>();
export function chairInMem(g: GameState, cid: number): boolean {
  if (!g.cmStaffMem) return true;
  let set = chairMem.get(g);
  if (!set) {
    set = new Set<number>();
    for (const s of Object.values(g.staff)) if (s.cmExtra && s.cmDbJob === 1 && s.cmClub !== undefined) set.add(s.cmClub);
    chairMem.set(g, set);
  }
  return set.has(cid);
}
export function planManager(g: GameState, cid: number): Staff | null {
  const st = g.staff[g.clubs[cid]?.manager ?? -1];
  return st && (!g.cmStaffMem || st.cmMem) ? st : null;
}
export function managerNp(g: GameState, cid: number): number[] | null {
  const st = planManager(g, cid);
  if (!st) return null;
  const np = new Array(0x48).fill(10);
  if (st.cmNp && st.cmNp.length >= 21) {
    for (let k = 0; k < 21; k++) np[0x0e + k] = st.cmNp[k];
    if (st.cmNp.length > 21) np[0x43] = st.cmNp[21];
    return np;
  }
  const a = st.attrs as unknown as Record<string, number>;
  const put = (o: number, v: number | undefined) => { if (v !== undefined && v > 0) np[o] = v; };
  put(0x10, a.coaching); put(0x17, a.judgingAbility); put(0x18, a.judgingPotential); put(0x1e, a.physio); put(0x1b, a.motivating);
  put(0x14, a.discipline); put(0x21, a.tactics);
  if (st.tac) [0x0e, 0x13, 0x15, 0x1a, 0x1c, 0x1f, 0x21, 0x43].forEach((o, k) => put(o, st.tac![k]));
  return np;
}
/** managerblokkens personbytes (0x6e7ae7–0x6e7b13 / 0x6e547a–0x6e54a6): spillerens staff +0x59 (Loyalty) og +0x5b (Professionalism) og dommerens
 *  (manageren) +0x59 – personpostens skjulte egenskaber (Player.attrs afrundet som hukommelsen, cmSlMem.ts attrI; Staff.cmHid[3]). Før stod alle
 *  tre fast på 10, så de to sidste led i t (min((+0x14)(+0x5b − 10)/3, 10) + min((+0x59 − 10)·J+0x59/3, 10)) var altid 0. */
export const mgrLoyalty = (st: { cmHid?: number[] } | null | undefined) => st?.cmHid?.[3] ?? 10;
export const plLoyalty = (p: Player) => Math.round(p.attrs[ATTRS.indexOf('loyalty' as never)] || 10);
export const plProf = (p: Player) => Math.round(p.attrs[ATTRS.indexOf('professionalism' as never)] || 10);

// ---------------------------------------------------------------- én klub

/** 0x83cb40(entry, klub, daily, first) for en klub i vores spil */
export function cmSquadPlanClub(g: GameState, cid: number, daily: boolean, first: boolean, human?: boolean): import('./cmSquadPlan').PlanResult | null {
  if (!cmMarketOn(g)) return null;
  const club = g.clubs[cid];
  if (!club) return null;
  const e = entryOf(g, cid);
  const fit = cmFitRead(g);
  const hum = human ?? isHumanClub(cid);
  const hol = hum && holidayClub(g, cid);
  // truppen i hukommelsen (0x524d70): i et ikke-indlæst land kun de udvalgte (Player.cmMem) – resten findes ikke i originalen. Før så planen hele
  // truppen: oraklet 21/7-01 har 1.695 udenlandske klubber uden spillere i hukommelsen med 7 mål i alt (ingen indehavere +0x13); vi havde
  // 12.205 indehavere og 7.198 mål, og de hentede de unge engelske klubløse (sæson 1: 52 underskrifter i udlandet mod oraklets 7)
  const mem = !memKnown(g) || nationLoaded(g, club.nation);
  // 0x541f90: klubbens trupliste +0xd7 – også de udlejede (de står i begge klubbers liste; oraklet 14/7-01: Chelseas Rhys Evans i både Chelseas og
  // Leyton Orients). PlanPlayer.clubId = staff +0x39 = LEJEklubben (oraklet: +0x39 = lejeklubben): 0x83d41b/0x83d424 lægger en udlejet (0x4cf6d0 ≠ 0)
  // med +0x39 ≠ klubben i de lejedes liste – hos MODERklubben – og i hovedlisten hos lejeklubben; 0x83d8d4–0x83d8e2 springer ham over hos lejeklubben
  // og sender ham til 0x4cc0f0 hos moderklubben. Før stod +0x39 = moderklubben, så moderklubbens plan gav udlejede hovedlistens grupper A/B (status
  // 1–4 i hovedkontrakten) i stedet for 6/7 (oraklet 28/1-02: status 7 hos 27 af 61 udlejede, vi 15 af 60) – viljen 0x846920 ×7 (@0x847592) og 0x83f3a0's mål
  // 0x83cc04: 0x540a50(klub, &ud, 1) – et B-hold (ud = 0) planlægges ikke (partnerIsParent); en moderklub (ud = 1) planlægger med B-holdets
  // spillere: 0x541f90(klub, liste, 0) lægger klubbens rigtige spillere (id < [0xae2364]) først og fylder op til 50 med B-holdets (0x542040–
  // 0x542099). Før så planen kun klubbens egen trup, og B-holdenes egne planer kørte (oraklet 14/7-01: Roberto Celta B → Celta via 0x4cc0b0)
  const link = linkedClub(g, cid);
  const list = clubSquadList(g, cid);
  const all = mem ? list : list.filter((p) => p.cmMem === 1);
  const pl = all.map((p) => planPlayer(g, p, fit, first && !daily && !g.cmPlan?.[cid], cid));
  const byId = new Map(all.map((p) => [p.id, p]));
  const rep = clubRepMem(g, cid);
  const [status, minAtt] = g.cmClubStat?.[cid] ?? [1, 0];
  // en aktiv liga (nation +0x11c / [0xadadfc]): ligaen spilles – lande uden simulerede ligaer har ingen turnering (0x83cb40 springer dem oftest over)
  const lg = g.leagues[club.league];
  const leagueRep = clubDivRep(g, cid);
  const euro = cmClubEuro(g, cid);
  const euroRep = euro > -1 ? g.cmCompRep?.[euro] ?? EURO_REP[euro] ?? null : null;
  // 0x53c590(klub, 0, 0): alle poster i listen, også de udlejede. Før talte de ikke med: oraklet 14/7-01 Chelsea 39 (3 udlejede), vi 36 – og
  // 0x7bca90's T faldt 5 % pr. manglende spiller under divisionens 1,35·+0x69 + 20
  const count = all.filter((p) => !cmGenerated(g, p)).length;
  const { T, R } = clubStrength({ rep, minAtt, status, leagueRep, leagueActive: !!lg && !lg.hidden && !!g.comps[club.league], euroRep, squadCount: count,
    finance: financeStatus(Math.round(club.balance * cmGbp(g, cid)), rep) });
  const st = planManager(g, cid);
  // managerens staff +0x3e (0x6e2f20/0x6e6340 med arg6 = klub +0xcf: snittet ×(1,375 − 0,001·dage) for spillere, der kom efter ham og inden for et
  // år). Før karrierens seneste 'from' – databasens managere har ingen, så alle nyankomne fik tillægget (Inter 14/7-01: Ventola foran Vieri)
  const mjIso = st?.cmJoined || st?.career?.[st.career.length - 1]?.from;
  const mj = mjIso ? dayOf(mjIso) : { day: 0, year: 1900 };
  const today = dayOf(g.date);
  const ind: PlanInput = {
    clubId: cid, daily, first, rep, status, national: false, hasNation: true, activeLeague: !!lg && !lg.hidden && !!g.comps[club.league],
    // 0x600a50(klub, 0, 1, 0, 0) (human1) er 0 på ferie; (klub, 1, 1, 0, 0) (human2) ser mennesket, og så [esp+0x30] = 0x5fd210 (på ferie)
    human1: hum && !hol, human2: hum, humanSettings: hum && hol, bTeam: !!link?.first, partnerIsParent: !!link && !link.first,
    // 0x83cd46–0x83cd89: +0x1db, ellers [0xae2d14] + 6·klub (næste sæsons europæiske turnering, cmEuroQual.ts)
    x18: (euro > -1 && (euro !== 330 || rep < 5000)) || cmEuroQualOf(g, cid) > -1,
    managerId: st ? st.id : null, managerForm: st ? (st.tac?.[7] ?? null) : null, managerJoinedDay: mj.day, managerJoinedYear: mj.year,
    T, R, daysSinceStart: dayNum(g.date) - dayNum(g.cmStart ?? g.date), today, squad: pl,
  };
  const ctxPick = aiPickCtx(cid) ?? {};
  const np = managerNp(g, cid);
  // managerblokkens forhold pr. spiller (0x6e79da/0x6e7a14: spilleren og klubben, 0x6e7a5b/0x6e7a72: manageren og spilleren – cmRelations.ts)
  // og personbytes (spillerens +0x59/+0x5b, managerens +0x59)
  const mgrPerson = planManager(g, cid);
  const j59 = mgrLoyalty(st);
  const NOREL = { d30: false, d60: false, m840: false, m810: false };
  const mgrOf = (p: Player): ManagerBlockIn | undefined => (!np ? undefined : { np, j59, b59: plLoyalty(p), b5b: plProf(p),
    rel: p.cmRel || mgrPerson?.cmRel ? { d30: dislikesClub(p, cid), d60: favoursClub(p, cid), m840: dislikesPerson(mgrPerson, p.id), m810: favoursPerson(mgrPerson, p.id) } : NOREL });
  const yearAgo = dayOf(`${+g.date.slice(0, 4) - 1}${g.date.slice(4)}`);
  const clubLang = nationLanguage(g, club.nation);
  const cache = new Map<number, ReturnType<typeof roleDataOf>>();
  const dataOf = (p: Player) => { let d = cache.get(p.id); if (!d) { d = roleDataOf(p, ctxPick, ageOn(p.dob, g.date)); cache.set(p.id, d); } return d; };
  const rand = cmRand(g.seed ?? 0, cid, dayNum(g.date), 0x83cb40);
  // 0x83cc44: +4 = 2 (managerskiftet 0x694c80) og en computerklub → [esp+0x60] = 1: halen fyrer de svage indehavere af stabens pladser (0x690890)
  const fire = e.state === 2 && !hum;
  const stB = e.state, f0 = first || (e.slots[0].idx & 0xff) === 0xff, openB = e.slots.some((s) => s.f > -1 && s.s17 > -1); let nRel = 0;
  const planRes = planSquad(e, ind, {
    rand,
    value: (pp, mask, flags) => {
      const p = byId.get(pp.id)!, d = dataOf(p), c = pp.contract;
      const inj = pp.injW2c !== null ? fit.injury(p) : null;
      const pLang = nationLanguage(g, p.nation);
      return planScore({
        id: p.id, real: !cmGenerated(g, p), age: pp.age, joined: { day: pp.joinedDay, year: pp.joinedYear }, rec: pp.rec!, pos: mask, flags,
        hasClub: true, atClub: pp.clubId === cid, stHasClub: pp.clubId > 0, sameNationClub: (g.clubs[pp.clubId]?.nation ?? -1) === club.nation,
        mgrJoined: hum ? mj : null, today, yearAgo,
        nationRep: nationRepMem(g, p.nation), british: BRITISH.has(g.nations[p.nation]?.code ?? ''), caps: p.caps, b56: sh(p, 'adaptability'),
        langDiff: !!clubLang && !!pLang && clubLang !== pLang, lang: planLanguage(g, p, cid),
        nationOfClub: p.nation === club.nation || p.cmNation2 === club.nation,
        clubRep: rep, stClubRep: clubRepMem(g, pp.clubId), listed: !!p.listed, daysNoClub: 0,
        league69: leagueRep, mgr: mgrOf(p) ?? { np: null, j59: 10, b59: 10, b5b: 10, rel: { d30: false, d60: false, m840: false, m810: false } },
        data: { ...d, contract: c ? { b3d: c.b3d, b3e: c.b3e, b3f: c.b3f, b44: planContract(p, cid).b44, b45: c.b45, b4f: c.b4f } : null,
          contractClubIsOwn: () => ownContract(p, cid), injury: () => (inj ? { w28: inj.w28, w2c: inj.w2c } : null) },
      });
    },
    role: (pp, mask, flags) => {
      const p = byId.get(pp.id)!, d = dataOf(p), c = pp.contract;
      const r = roleScore({
        id: p.id, age: pp.age, atClub: pp.clubId === cid, joined: { day: pp.joinedDay, year: pp.joinedYear }, realPlayer: !cmGenerated(g, p), nationFlag11c: true,
        rec: pp.rec!, pos: mask, att: 0, lo: 0, hi: 0, tb: 0, tf: 0, flags,
        mgrJoined: st ? mj : null, today, yearAgo, captain: false, setPiece: 0,
        data: { ...d, contract: c ? { b3e: c.b3e, b3f: c.b3f, b44: planContract(p, cid).b44, b45: c.b45, b4f: c.b4f } : null },
        ...(np ? { mgrBlock: mgrOf(p), hasClub: true } : {}),
      });
      FNP.on?.(0x6e2f20, { club: cid, id: p.id, mask, flags, ret: r });   // fnreplay/dq-05g: 0x6e2f20 i 0x6e2000
      return r;
    },
    judge: (pp, kind, hint) => dataOf(byId.get(pp.id)!).judge(kind, hint),
    // 0x4cc0b0/0x4cc0f0: 0x4cbb60(staff, klub) – 1/2: staff +0x5e skiftes fra reserverne (1) til førsteholdet (2) og omvendt; 3/4: 0x4cbd20 flytter
    // ham fra B-holdet op i moderklubben / ned i B-holdet (staff +0x39 – PlanPlayer.clubId følger, som planens senere læsninger af +0x39)
    promote: (pp) => {
      const p = byId.get(pp.id); if (!p) return;
      if (squadMoveOption(g, p, cid) === 3) { if (moveLinked(g, p, cid)) pp.clubId = p.club; }
      else if (squadPlacement(g, p, cid) === 1) setSquadPlace(g, p, 2);
    },
    demote: (pp) => {
      const p = byId.get(pp.id); if (!p) return;
      if (squadMoveOption(g, p, cid) === 4) { if (moveLinked(g, p, cid)) pp.clubId = p.club; }
      else if (squadPlacement(g, p, cid) === 2) setSquadPlace(g, p, 1);
    },
    // 0x842320: kontraktens +0x4e |= 1 (sat i planSquad) – Player.listed følger efter planen nedenfor
    transferList: () => {},
    // 0x83db6b: 0x8c16b0(staff, 0, −1) TRANSFER_MANAGER::queue_free_transfer – posten (staff-id, +4 = 0, +5 = −1) i listen +0x92c (cmFreeQueue)
    release: (pp) => { nRel++; if (!hum && !freeQ.includes(pp.id)) freeQ.push(pp.id); },
    unhappy: (pp) => { const p = byId.get(pp.id); if (p && pp.contract) { syncBack(p, pp, cid); cmUnhappy(g, p, cid); } },
    leaguePos: () => count,
    trace: FNP.on ? (d) => FNP.on!(0x83da02, { club: cid, R: ind.R, ...d }) : undefined,
  });
  // fnreplay/dq-21b: 0x83cb40's indgang (tilstand +4, åbne bud 0x844540) og udfald (forbi porten 0x83cc88, fritstillinger 0x8c16b0)
  if (FNP.on) FNP.on(0x83cb40, { club: cid, daily: +daily, first: +f0, st: stB, open: +openB, ran: +planRes.ran, rel: nRel, n: count, g: g as unknown as number, e: e as unknown as number });
  // 0x83bf40 (0x83cda7, når planen kører forbi indgangen): klubbens mål-omdømme til viljen 0x844780 (cmBoardInterest.ts)
  if (planRes.ran) {
    const mg = planManager(g, cid);
    // formanden club +0xbf (0x83bfc7): kun når han er i hukommelsen (0x527240/0x5267c0 – databasens formand, staffX-rækken med job 1). Oraklet
    // 14/7-01: Dalian Shide/University College Dublin uden formand og manager → 7011 = 25111/10 + 4500 (vores 9596 med formanden)
    const ch = chairInMem(g, cid) ? g.cmChair?.[cid] : undefined, fch = g.cmFin?.[cid]?.chair;
    (g.cmTargetRep ??= {})[cid] = targetRep(g.cmCrowd?.[cid]?.[0] ?? 0, rep, hum,
      mg?.cmNp ? [mg.cmHid?.[1] ?? 10, mg.cmNp[0x1d - 0x0e] ?? 0] : null, ch && fch ? [ch[2], ch[1], fch[1]] : null);
  }
  // tilbage i vores spiller: kontraktens felter og trupstatus (computerens klubber – menneskets status sætter manageren selv)
  for (const pp of pl) {
    const p = byId.get(pp.id);
    if (!p || !pp.contract) continue;
    syncBack(p, pp, cid);
    // lejeklubbens plan skriver kun lejekontrakten – trupstatus/transfer-/lejelisten (hovedkontrakten) er moderklubbens
    if (!hum && !loanedIn(p, cid)) {
      const code = pp.contract.b4f >> 4;
      p.squadStatus = code >= 1 && code <= 7 ? SQUAD_STATUSES[code - 1] : undefined;
      // +0x4e bit 1 (0x842320 transferlisten) og bit 2 (lejelisten) – computerens klubber sætter kun spillere til salg/leje her (transfers.ts'
      // egen listning er slået fra med den originale database i ægte tilstand); transferønsket (bit 8) er spillerens eget og ikke en listning
      const k = pp.contract.b4e;
      if (!!(k & 1) !== !!p.listed) { p.listed = !!(k & 1); p.listPrice = undefined; }
      p.loanListed = k & 2 ? true : undefined;
    }
  }
  storeEntry(g, cid, e);
  // halen 0x83ebfb–0x83f32b (stabens pladser, alle klubber – også menneskets) – cmStaffMove.ts registrerer sig her
  if (planRes.ran) for (const h of afterPlanHooks) h(g, cid, T, e.slots.filter((s) => s.role === 0xb && s.f === -1).length, fire, hum);
  return planRes;
}
export { afterPlanHooks, afterBudgetHooks, staffBidHooks, type StaffBidCtx } from './cmPlanHooks';

/** 0x694c80 reset_board_for_new_manager for en computerklub: trupplanens +4 = 2 (0x694cd2) og 0x84abe0 → 0x83cb40(entry, klub, 0, 1) */
export function cmSquadPlanNewManager(g: GameState, cid: number): void {
  if (!cmMarketOn(g) || !g.clubs[cid]) return;
  const e = entryOf(g, cid);
  e.state = 2;
  storeEntry(g, cid, e);
  cmSquadPlanClub(g, cid, false, true);
}
function syncBack(p: Player, pp: PlanPlayer, cid: number): void {
  const c = planContract(p, cid), k = pp.contract!;
  c.b3d = k.b3d; c.b3e = k.b3e; c.b3f = k.b3f; c.b45 = k.b45; c.b4e = k.b4e; c.b4f = k.b4f;
}

// ---------------------------------------------------------------- spilstarten og dagen

/** 0x83a1b0 (newgame, efter trupperne og konditionsmodulets start): ALLE klubber i [0xae2d1c] – også dem uden aktiv liga (de skjulte/udenlandske):
 *  0x83cb40's første trin giver dem porten rand(omd + 1000) < rand(5000) → ud (planSquad, activeLeague = 0) */
/** spilstartens fremdrift (0..1) gennem klubberne – sat af newgame.ts */
export const SQUADPLAN_PROGRESS: { cb?: (frac: number) => void } = {};
export function cmSquadPlanStart(g: GameState): void {
  // spilstarten (newgame.ts/cmConvert.ts): enhver CM-database i ægte tilstand – trupplanen g.cmPlan slår markedet til (cmMarketOn, MODERN_PARITY 3)
  if (!cmActive(g) && (g.draft || !cmLogic(g))) return;
  g.cmStart = g.date;
  // (2026/27) cmMarketOn kræver posten fra første klub; den originale database som før (nøglernes rækkefølge i gemte spil uændret)
  if (!cmActive(g)) g.cmPlan ??= {};
  const clubs = Object.values(g.clubs), prog = SQUADPLAN_PROGRESS.cb;
  // 0x839a80 (Shortlist_Manager's klubposter, 0x839b9e–0x839ba6): +5 mål-omdømmet = klubbens omdømme +0x80 for ALLE klubber – kun 0x83bf40
  // (planen nedenfor/0x48aff0) skriver det siden. Oraklet 14/7-01: 1722 af 2346 klubber har +5 = omdømmet (University College Dublin 2000).
  // Før stod 0 for klubberne uden plan, så viljen 0x844780 (eE = ·0,4 mål-omdømmet) gav dem for lidt (Shakespeare/UCD 2,19 mod oraklets 1,81)
  const tr = (g.cmTargetRep ??= {});
  for (const c of clubs) tr[c.id] ??= clubRepMem(g, c.id);
  // stabens hale (cmStaffMove.ts staffTail) deler personlisten for hele løkken (cmBoardGame.ts withSharedPersons – ingen fyringer ved starten)
  let progT = 0;
  withSharedPersons(g, () => {
    for (let i = 0; i < clubs.length; i++) {
      const c = clubs[i];
      // fremdriftsbjælken ved nyt spil (rører intet i spillet): (2/12) højst hvert 250. ms i stedet for hver 64. klub (stod stille i op til ~7 s på en telefon)
      if (prog) { const t = typeof performance !== 'undefined' ? performance.now() : 0; if (i === 0 || t - progT >= 250) { progT = t; prog(i / clubs.length); } }
      beat();
      cmSquadPlanClub(g, c.id, false, true, false);
      if (isHumanClub(c.id)) cmSquadPlanClub(g, c.id, false, true, true); // overtagelsen 0x84abe0 (P1 = P2 = 1)
    }
  });
}

/** 0x5cccd0 (hver dag, efter datoskiftet – sim.ts newDay før konditionsmodulet): +8-tælleren og 0x83a730 for de klubber, porten åbner */
export function cmSquadPlanDaily(g: GameState): void { drain(cmSquadPlanDailyGen(g)); }
/** cmSquadPlanDaily som en dags generator (dayProgress.ts – yield mellem ønskelisternes klubber) */
export function* cmSquadPlanDailyGen(g: GameState): DayGen {
  freeQ.length = 0;
  if (!cmMarketOn(g) || !g.cmPlan) return;
  const day = dayNum(g.date);
  // ønskelisterne (cmShortlistGame.ts): samme løkke med 0x844540, 0x83b6e0 og 0x84a020; køen tømmes dér før buddene 0x8c63a0
  if (cmShortlistOn(g)) {
    yield* cmShortlistDailyGen(g, (cid) => cmSquadPlanClub(g, cid, true, false), (cid) => cmRand(g.seed ?? 0, cid, day, 0x5cdc68), dailyGate,
      () => cmFreeQueue(g));
    return;
  }
  for (const c of Object.values(g.clubs)) {
    const st = g.cmPlan[c.id];
    if (!st) continue;
    const e = entryOf(g, c.id);
    const go = dailyGate(e, cmRand(g.seed ?? 0, c.id, day, 0x5cdc68));
    storeEntry(g, c.id, e);
    if (go) cmSquadPlanClub(g, c.id, true, false);
  }
  cmFreeQueue(g);
}

// ---------------------------------------------------------------- 0x8c16b0/0x8c18c0 køen af frie transfers (TRANSFER_MANAGER +0x92c)

/** TRANSFER_MANAGER +0x92c: trupplanens fritstillinger (0x8c16b0) venter her, til 0x8c18c0 tømmer køen – kaldt ubetinget fra daily_update
 *  0x8c5880 (@0x8c599c) ved hvert tidspunkt, dvs. efter hele klubløkken (0x5cdc5b–0x5cdd6d) og før de forfaldne bud 0x8c63a0 (@0x8c5a2f).
 *  Spilleren er derfor stadig i klubben for resten af dagens klubløkke. Fyldes og tømmes samme dag (ingen tilstand over natten). */
const freeQ: number[] = [];

/** 0x8c1780 TRANSFER_MANAGER: antallet af poster i køen +0x92c, hvis spiller (staff +0x39) står i klubben eller i dens B-hold/moderklub
 *  (0x540a50(klub, 0, 1)) – trukket fra trupladsen i 0x8cd450 (@0x8cd806). Med klub = 0 (0x8c1798) skrives kun en fejl i loggen → 0. */
export function cmFreeQueueCount(g: GameState, clubs: number[]): number {
  let n = 0;
  for (const id of freeQ) { const p = g.players[id]; if (p?.club && clubs.includes(p.club)) n++; }
  return n & 0xff;
}
/** 0x8c18c0 TRANSFER_MANAGER::process_free_transfer_queue: pr. post P = staff, C = klubben fra P's kontrakt (0x4cf5a0 → +4); uden klub intet.
 *  Menneskets klub (0x7875e0) går gennem bestyrelsen 0x696940/0x6a0990/0x697430 – trupplanen lægger kun computerens klubber i køen (mennesket:
 *  releasePlayer i transfers.ts). Posten +4 = 0: rand(Professionalism +0x5b) < rand(20) eller P holder af C (0x547d60) → 0x547af0(P, C +0xcf
 *  manageren, 1). Så 0x86d800(P) (managerens historik – findes ikke hos os), 0x8df9b0(P): buddene på P trækkes tilbage (+0x2c = 0x10), og
 *  en menneskelig budgiver (+8, 0x7875e0) får 0xfb1 "{last} given free transfer"; til sidst free_transfer_staff 0x8c1af0(P, C, 0, −1, 0). */
export function cmFreeQueue(g: GameState): void {
  const q = freeQ.splice(0);
  if (!q.length) return;
  const day = dayNum(g.date);
  for (const id of q) {
    const p = g.players[id];
    const cid = p?.club;
    if (!p || !cid || !g.clubs[cid] || p.loan || p.contract?.futureClub) continue;
    const rand = cmRand(g.seed ?? 0, id, day, 0x8c18c0);
    const r1 = rand(plProf(p)), r2 = rand(20);                               // 0x8c1a12/0x8c1a1b
    if (r1 < r2 || favoursClub(p, cid)) addDisPerson(p, personKey(managerStaff(g, cid)), true, rand);   // 0x8c1a29 0x547d60 → 0x8c1a3f 0x547af0
    // 0x8df9b0: menneskets åbne bud på spilleren trækkes tilbage, og budgiveren får 0xfb1 (tekst 0x8dffe0: 0xa9b79c/0xa9b7d0)
    const club = g.clubs[cid], name = `${p.first} ${p.last}`.trim();
    const told = new Set<number>();
    for (const o of g.offers) {
      if (o.player !== id || !OPEN.has(o.status)) continue;
      o.status = 'withdrawn';
      if (isHumanClub(o.buyer) && !told.has(o.buyer)) {
        told.add(o.buyer);
        asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'cm.rel', params: { last: p.last, name, club: club.name }, link: { kind: 'player', id } }));
      }
    }
    // 0x8c1af0: historikposten art 3 (fri transfer)
    recordFreeTransfer(g, p);
    setClub(p, 0, { fee: 0, kind: 1 });   // 0x8c1ca5: 0x7c5fe0(staff, 0, 0, −1, …) – "Free" i Playing Career
    p.contract = null;
  }
}
const OPEN = new Set(['pending', 'countered', 'negotiating']);

// ---------------------------------------------------------------- 0x4c0720 klubbens styrke (League::set_predicted_positions 0x68a850)

/** 0x4c0720(klub): økonomien (FinanceTable [0xae2a38]: 0x5a0590's saldo (i64) / 300 (__alldiv 0x945e80, mod 0); uden tabellen – spilstarten – club +0x65 / 400)
 *  + omdømmet · 16 + 0x6e6340(spiller, maske, 0x840, klub, −1, 0) for de 15 pladser, 0x6e2000(truppen, n, maskerne, 15, 0, ud, 0x840, klub, 0 …)
 *  besætter (0x6e2f20 uden manager). Truppen = 0x541f90(klub, liste, 0): klubbens højst 50 spillere med spillerpost (staff +0x61).
 *  `money` = saldoen i £ (null = intet økonomiobjekt). */
const PREDICT_MASKS = [1, 0x804, 0x84, 0x204, 0x204, 0x204, 0x810, 0x90, 0x210, 0x210, 0x210, 0x40, 0x40, 0x40, 0x40];
export function cmClubPredictValue(g: GameState, cid: number, money: number | null, rawBal: number): number {
  const club = g.clubs[cid];
  if (!club) return -10000000;                                            // 0xff676980
  let v = money !== null ? Math.trunc(money / 300) : Math.trunc(rawBal / 400);   // 0x4c074d: imul 0x51eb851f, sar 7 = /400
  const rep = clubRepMem(g, cid);
  v += ((rep << 16) >> 16) * 16;
  const fit = cmFitRead(g);
  // 0x4c082a: 0x541f90(klub, liste, 0) – også de udlejede og (med partner) B-holdets/moderklubbens spillere. Før kun klubbens egen trup
  const all = clubSquadList(g, cid);
  if (!all.length) return v | 0;
  const pl = all.map((p) => planPlayer(g, p, fit, false, cid));
  const ctxPick = aiPickCtx(cid) ?? {};
  const today = dayOf(g.date);
  const yearAgo = dayOf(`${+g.date.slice(0, 4) - 1}${g.date.slice(4)}`);
  const clubLang = nationLanguage(g, club.nation);
  const leagueRep = clubDivRep(g, cid);
  const data = pl.map((pp, i) => roleDataOf(all[i], ctxPick, pp.age));
  const role = (i: number, mask: number) => {
    const p = all[i], pp = pl[i], d = data[i], c = pp.contract;
    return roleScore({
      id: p.id, age: pp.age, atClub: pp.clubId === cid, joined: { day: pp.joinedDay, year: pp.joinedYear }, realPlayer: !cmGenerated(g, p), nationFlag11c: true,
      rec: pp.rec!, pos: mask, att: 0, lo: 0, hi: 0, tb: 0, tf: 0, flags: 0x840,
      mgrJoined: null, today, yearAgo, captain: false, setPiece: 0,
      data: { ...d, contract: c ? { b3e: c.b3e, b3f: c.b3f, b44: planContract(p, cid).b44, b45: c.b45, b4f: c.b4f } : null },
    });
  };
  const memo = new Map<number, number>();
  const sc = (j: number, i: number) => { const k = j * 64 + i; let x = memo.get(k); if (x === undefined) { x = role(i, PREDICT_MASKS[j]); memo.set(k, x); } return x; };
  const out = assignSquad(pl.length, PREDICT_MASKS.length, 0, sc, sc, (i) => ((pl[i].rec?.[0xf] ?? 0) << 24) >> 24, (j) => (PREDICT_MASKS[j] & 1) === 1);
  for (let j = 0; j < out.length; j++) {
    const i = out[j];
    if (i === null) continue;
    const p = all[i], pp = pl[i], d = data[i], c = pp.contract;
    const inj = pp.injW2c !== null ? fit.injury(p) : null;
    const pLang = nationLanguage(g, p.nation);
    const ps = planScore({
      id: p.id, real: !cmGenerated(g, p), age: pp.age, joined: { day: pp.joinedDay, year: pp.joinedYear }, rec: pp.rec!, pos: PREDICT_MASKS[j], flags: 0x840,
      hasClub: true, atClub: pp.clubId === cid, stHasClub: pp.clubId > 0, sameNationClub: (g.clubs[pp.clubId]?.nation ?? -1) === club.nation,
      mgrJoined: null, today, yearAgo,
      nationRep: nationRepMem(g, p.nation), british: BRITISH.has(g.nations[p.nation]?.code ?? ''), caps: p.caps, b56: sh(p, 'adaptability'),
      langDiff: !!clubLang && !!pLang && clubLang !== pLang, lang: planLanguage(g, p, cid),
      nationOfClub: p.nation === club.nation || p.cmNation2 === club.nation,
      clubRep: rep, stClubRep: clubRepMem(g, pp.clubId), listed: !!p.listed, daysNoClub: 0,
      league69: leagueRep, mgr: { np: null, j59: 10, b59: 10, b5b: 10, rel: { d30: false, d60: false, m840: false, m810: false } },
      data: { ...d, contract: c ? { b3d: c.b3d, b3e: c.b3e, b3f: c.b3f, b44: planContract(p, cid).b44, b45: c.b45, b4f: c.b4f } : null,
        contractClubIsOwn: () => ownContract(p, cid), injury: () => (inj ? { w28: inj.w28, w2c: inj.w2c } : null) },
    });
    if (FNP.on) FNP.on(0x4c08c4, { club: cid, staff: p.id, slot: j, v: ps });   // fnreplay: 0x6e6340 pr. plads (0x4c08ba)
    v += ps;
  }
  return v | 0;
}

// ---------------------------------------------------------------- 0x6e2f20 for Europas tilmelding (cmEuroReg.ts)

/** 0x6e2f20(staff, alder, …, maske, flag, klub, NULL, NULL …) for klubbens spillere – som trupplanens (dommeren = klub +0xcf), med flag 0x4000's
 *  inddata (den meldte pension staffState +0xb & 0x30 = Player.cmRetire og sproget 0x7c6830). Husker pr. spiller og maske. */
export function cmEuroRoleScorer(g: GameState, cid: number): (p: Player, mask: number, flags: number) => number {
  const club = g.clubs[cid];
  const fit = cmFitRead(g);
  const st = planManager(g, cid);
  const today = dayOf(g.date);
  const yearAgo = dayOf(`${+g.date.slice(0, 4) - 1}${g.date.slice(4)}`);
  const ctxPick = aiPickCtx(cid) ?? {};
  const np = managerNp(g, cid);
  const mgrPerson = planManager(g, cid);
  const j59 = mgrLoyalty(st);
  const NOREL = { d30: false, d60: false, m840: false, m810: false };
  const clubLang = club ? nationLanguage(g, club.nation) : null;
  const memo = new Map<string, number>();
  const pls = new Map<number, { pp: PlanPlayer; d: ReturnType<typeof roleDataOf> }>();
  return (p, mask, flags) => {
    const k = `${p.id}|${mask}|${flags}`;
    const hit = memo.get(k);
    if (hit !== undefined) return hit;
    let e = pls.get(p.id);
    if (!e) { const pp = planPlayer(g, p, fit, false, cid); e = { pp, d: roleDataOf(p, ctxPick, pp.age) }; pls.set(p.id, e); }
    const { pp, d } = e, c = pp.contract;
    const pLang = nationLanguage(g, p.nation);
    const v = roleScore({
      id: p.id, age: pp.age, atClub: pp.clubId === cid, joined: { day: pp.joinedDay, year: pp.joinedYear }, realPlayer: !cmGenerated(g, p), nationFlag11c: true,
      rec: pp.rec!, pos: mask, att: 0, lo: 0, hi: 0, tb: 0, tf: 0, flags,
      // 0x6e3661: "kom for nylig" (omdømmet · (1,375 − 0,001 · dage)) læser arg7 (manageren) – 0x6e2000 fra 0x85aae0/0x859fe0 giver hold 0 og
      // manager 0 (dommeren til managerblokken og 0x5407e0 er klub +0xcf, 0x6e303c), så leddet springes altid over her
      mgrJoined: null, today, yearAgo, captain: false, setPiece: 0,
      data: { ...d, contract: c ? { b3e: c.b3e, b3f: c.b3f, b44: planContract(p, cid).b44, b45: c.b45, b4f: c.b4f } : null },
      ...(np ? { mgrBlock: { np, j59, b59: plLoyalty(p), b5b: plProf(p),
        rel: p.cmRel || mgrPerson?.cmRel ? { d30: dislikesClub(p, cid), d60: favoursClub(p, cid), m840: dislikesPerson(mgrPerson, p.id), m810: favoursPerson(mgrPerson, p.id) } : NOREL }, hasClub: true } : {}),
      age4000: { retire: !!p.cmRetire, langDiff: !!clubLang && !!pLang && clubLang !== pLang, lang: planLanguage(g, p, cid), b56: sh(p, 'adaptability'),
        caps: p.caps ?? 0, nationRep: nationRepMem(g, p.nation), british: BRITISH.has(g.nations[p.nation]?.code ?? '') },
    });
    memo.set(k, v);
    return v;
  };
}
