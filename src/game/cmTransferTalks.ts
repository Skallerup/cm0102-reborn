// CM 01/02: forløbet efter et accepteret transferbud (en CM-database i ægte tilstand – cmLogic: den originale og 2026/27). Kilder: cm0102.exe 3.9.68.
//
// TRANSFER_MANAGER::accept_transfer_bid 0x8c0080: tilstand +0x2c = 5, runder +0x2e = 0, nyheden 0xfa3 (0x8d76d0/0x8d7870: "<Player> transfer offer
//   accepted" – "{Seller} have accepted the offer from {Buyer} for <Player>."). Standardtiming (+0x11 = 0xb): Shortlist_Manager 0x846920(spiller,
//   køber, 0, 0, status (1 for menneskets køber), &grund) < 0,75 ([0x969040]) → spilleren afviser skiftet (0x8d8310, nyheden 0xfae "<Player> rejects
//   move to {Club}"), tilstand 0xf, runder 3 – ellers, med en menneskeklub i handlen, nyheden 0xfac (0x8d7cd0/0x8d7fb0: "Offer contract to <Player>"
//   – "{Seller} have given {Buyer} permission to discuss a contract with <Player>.") med knappen Offer Contract (0x8f1950 → 0x4dd0f0 → Offer
//   Contract-skærmen). Tilbuddet planlægges næste tidspunkt; process_due_offer 0x8c63a0 sætter tilstand 9 for menneskets køber og planlægger +10
//   dage, men tilstand 9 behandles ikke, når den forfalder – der er ingen frist for at tilbyde en kontrakt.
// Spillerens afvisning (0x8d8310, nyheden 0xfae): teksten bygges af 0x8d84e0 → 0x8e4ae0 ud fra bitmasken fra 0x846920 – "<Player> has rejected the move
//   to {Club} because he <grund>." med højst to grunde (cmWhy nedenfor; tallet for interessen sendes som 0, så "not yet ready" (bit 1) udgår).
// Kontraktnyhedens anden afsnit læses levende (0x8e7f10, tilbuddets +0x10): 1 → "{Buyer} have offered a contract.", 4 → "{Buyer} have decided to
//   withdraw the transfer bid." (0xa94b48 – hovedspilleren; 0xa94b98 "decided not to offer a contract" er bytte-spillerens).
// Tilbuddet (Offer → add_contract_offer 0x4cc490): spilleren svarer efter 1–5 dage (0x4cd230: rand(5) + 1; klubbens svartid 0x8cc5b0 kan
//   forkorte den – ikke porteret, *estimeret*) i resolve_contract_offers 0x4ce4e0 (cmContractGame.ts cmContractAnswer). Ja → nyheden 0xfa4
//   ("<Player> accepts {Club} offer" – "<Player> has agreed terms with {Club}.") og, for mennesket, "Confirm Transfer Offer" (0x8f2ec0,
//   cmConfirm* nedenfor): kontrollen 0x8cfc90 giver 0 (Confirm Transfer Offer: Back · No · Delay · Yes), 1 (Delay Transfer Offer: Back · Cancel · Delay –
//   fx for lidt penge) eller 2 (Transfer Cancelled: Back). Yes → 0x8c3310 (handlen gennemføres), No/Cancel → buddet trækkes tilbage (0x8bfcb0),
//   Delay → 0x8c36b0 ("Delay the transfer for a week ?"). Nej (0x8c28c0) → +0x10 = 4,
//   tilstand 0xf, runder + 1 (menneskets køber, ikke leje), planlagt +10 dage; nyheden 0xfa4 "<Player> rejects {Club}" – "… has rejected the contract
//   offer from {Club}." – 0x8c28c0 kalder 0x8d8e90 med type 4 (0x8c2ccc/0x8c2e08 → nyhedens felt 6); 0x8d9480 skriver "However, he is willing
//   to negotiate terms." (0xa968cc/0xa9696c) kun for type 3 (0x8d971f), så afslaget har aldrig den variant. Type 4's grene "… with the fee being
//   increased to" (0x8d9959: felt 10 ≠ 11, ny/gammel pris) og "He <reasons to stay>." (0x8d9a55: 0x8e4ae0 + felt 0x1b) er ikke porteret.
//   Når tilbuddet forfalder i tilstand 0xf (0x8c6708): runder < 3 → runder = 3 og +10 dage; ellers fjernes det (0x8d0f60, ingen nyhed).
import type { ContractClauses, GameState, Player, TransferOffer } from './types';
import { offerLive } from './offerLive';
import { addNews, gs } from './state';
import { asOwner } from './humans';
import { addDays, daysBetween, year } from './dates';
import { cmLogic, cmMarketOn, cmRand } from './cmPlayerData';
import { cmGbp } from './cmMoney';
import { cmAiTerms, cmContractAnswer, cmExpectedStatus, cmMoveCheck, cmOfferScreenData, cmTalkDemand, cmTalkStatus, type CmOfferTerms, type CmTerms } from './cmContractGame';
import { cmBoardWageAllowGbp } from './cmBudget';
import { isHumanClub } from './humans';
import { humanClub0 } from './cmHoliday';
import { regionOf } from './leagues';
import { cmCanSign, cmCheckOffer } from './cmOfferCheck';
import { cmCmPersonDate } from './cmContractManager';
import { cmNeedsPermit, cmPermitOn, cmWorkPermit } from './cmPermit';
import { expectedStatus, type SquadStatus } from './squadStatus';

const STATUS_OF: SquadStatus[] = ['key', 'first', 'rotation', 'backup', 'prospect', 'young'];
/** Set Role At Club: "* Expected by the player" hos klubben `buyer` (også menneskets egen ved forlængelsen) – originalens 0x4dd0f0
 *  (cmContractGame.ts cmExpectedStatus; undefined = ingen stjerne); uden for cmLogic pladsen i klubbens trup */
/** Set Role At Club's forvalg og stjerne (0x4dd0f0, 0x4dd3ce–0x4dd636 → parametrene 1 og 6 til 0x4dd6c0): er rollen allerede tilbudt
 *  (0x4ca2a0's post +0x14 ≥ 0 – o.cmRole), står den valgt (parameter 1), og stjernen "* Expected by the player" står på den samme (parameter 6);
 *  ellers er intet valgt (parameter 1 = 0 – 0x4dd6c0 tegner kun rækken med status = parameter 1 markeret, 0x8040a0) og stjernen på den
 *  forventede (0x4dd0f0, cmRoleExpected) */
export function cmRoleMarks(g: GameState, p: Player, o: TransferOffer): { sel: SquadStatus | undefined; exp: SquadStatus | undefined } {
  return o.cmRole ? { sel: o.cmRole, exp: o.cmRole } : { sel: undefined, exp: cmRoleExpected(g, p, o.buyer) };
}
export function cmRoleExpected(g: GameState, p: Player, buyer: number): SquadStatus | undefined {
  const x = cmExpectedStatus(g, p, buyer);
  if (x !== null) return x >= 1 && x <= 6 ? STATUS_OF[x - 1] : undefined;
  return expectedStatus(p, Object.values(g.players).filter((y) => y.club === buyer && !y.loan), g.date);
}

/** Forhandlingen på et accepteret bud (TransferOffer.cmTalks) */
export interface CmTalks {
  /** +0x2e: afviste tilbud (3 = endeligt) */
  rounds: number;
  /** +0x10: 0 intet tilbud endnu, 1 tilbudt, 4 afvist, 5 enig om vilkårene – venter på menneskets "Confirm Transfer Offer", 6 bekræftet (Yes) – skiftet sker i næste dagsbehandling */
  state: 0 | 1 | 4 | 5 | 6 | 10;
  /** tilstand 0xa (0x8c2f50 → 0x8c7690): arbejdstilladelsen afgøres denne dag */
  permitDue?: string;
  /** arbejdstilladelsen er afgjort i 0x8c2f50/0x8c7690 (givet, ikke nødvendig eller sprunget over, +0x2e ≠ 0) – handlen 0x8c34e0 tjekker ikke igen */
  permitDone?: boolean;
  /** de aftalte vilkår (state 5) */
  agreed?: { wage: number; years: number; clauses?: ContractClauses };
  /** Delay (0x8c36b0 → schedule_offer 0x8c6220(bud, 7, 0) = i dag + 7 dage, 0x8c388e): bekræftelsen kommer igen først på denne dato */
  delayUntil?: string;
  /** spillerens svar (0x4cd230) */
  due?: string;
  /** menneskets tilbud */
  terms?: { wage: number; years: number; clauses?: ContractClauses };
}

const pname = (p: Player) => `${p.first} ${p.last}`.trim();
const short = (g: GameState, id: number) => g.clubs[id]?.short || g.clubs[id]?.name || '';

/** Gælder forløbet for dette bud? (originalens database i ægte tilstand, transfer – ikke leje, ikke fri spiller) */
export function cmTalksOn(g: GameState, o: TransferOffer): boolean {
  return cmLogic(g) && !o.loan && !!o.seller && !o.preContract;
}

/** 0x8c0080: sælgeren har accepteret menneskets bud */
export function cmAcceptBid(o: TransferOffer, p: Player): void {
  const g = gs();
  const params = { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) };
  o.status = 'negotiating';
  o.cmTalks = { rounds: 0, state: 0 };
  // ingen frist (tilstand 9 forfalder ikke) – respondBy bruges kun af det gamle forløb
  o.respondBy = addDays(g.date, 3650);
  asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmAccepted', params, link: { kind: 'player', id: p.id } }));
  const chk = cmMoveCheck(g, p, o.buyer);
  if (chk && chk.x < 0.75) {
    o.cmTalks = { rounds: 3, state: 4 };
    o.status = 'collapsed';
    const why = cmWhy(g, p, o.buyer, chk.mask).join('|');
    asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmRejectsMove', params: why ? { ...params, why } : params, link: { kind: 'player', id: p.id } }));
    return;
  }
  asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmTalks', params, link: { kind: 'offer', id: o.id } }));
}

/** Offer Contract: kun før første tilbud eller efter afslag. Et svar eller en arbejdstilladelse kan være på vej. */
export function cmTalksOpen(g: GameState, o: TransferOffer | undefined): o is TransferOffer {
  return !!o && (o.cmTalks?.state === 0 || o.cmTalks?.state === 4) && o.status === 'negotiating' && o.buyer === g.userClub && offerLive(g, o);
}

/** Menneskets forhandling om spilleren, hvor kontrakttilbuddet er afgivet (1 venter på svar, 5 aftalt/bekræftelsen, 6 bekræftet, 10 arbejdstilladelse):
 *  Action-menuen viser da ikke Offer Contract/Approach igen (ejerens fund 29/11) */
export function cmTalksSent(g: GameState, pid: number): TransferOffer | undefined {
  return g.offers.find((o) => o.player === pid && o.buyer === g.userClub && !o.loan && o.status === 'negotiating' && !!o.cmTalks && [1, 5, 6, 10].includes(o.cmTalks.state));
}

const CONTINENT = ['europe', 'africa', 'asia', 'northAmerica', 'southAmerica', 'oceania'];

/** Grundene til afvisningen (0x8e4ae0): "k" eller "k:argument", højst to, i originalens rækkefølge. `mask` = *out_reasons fra 0x846920 (bitmasken i
 *  notes/board/notes-G2-interest.md §10). Argumenter: klubbens eller nationens navn, turneringens navn, verdensdelens nummer. */
export function cmWhy(g: GameState, p: Player, buyer: number, mask: number): string[] {
  const m = mask >>> 0;
  const from = p.club ? g.clubs[p.club] : undefined, to = g.clubs[buyer];
  const cn = from ? from.short || from.name : '';
  // bit 31: ensom grund – han vil vente til sæsonens slutning
  if (m & 0x80000000) return ['wait'];
  // Ved forlængelse kan han stadig ville vente, men de øvrige grunde handler om at skifte klub.
  if (buyer && buyer === (p.loan?.from ?? p.club)) return [];
  const out: string[] = [];
  // første grund (kun én): 8 svært at forlade, 0x20 rival, 0x400 glad for klubben, 0x1000 glad for rollen, 0x100000 netop kommet
  if (m & 8) out.push(`hard:${cn}`);
  else if (m & 0x20) out.push(`rival:${cn}`);
  else if (m & 0x400) out.push(`happy:${cn}`);
  else if (m & 0x1000) out.push(`role:${cn}`);
  else if (m & 0x100000) out.push(`recent:${cn}`);
  // 0x400000: turneringen han spiller i nu (personposten +0x1db; hos os den kontinentale turnering, klubben er med i)
  if (m & 0x400000 && p.club) {
    const c = Object.values(gs().comps).find((x) => x.type === 'continental' && x.clubs.includes(p.club!));
    if (c) out.push(`comp:${c.name}`);
  }
  // [esp+0xf]: samme nation (+0x53) – så ingen reserve-, nations- eller sprogårsag
  const same = !!from && !!to && from.nation === to.nation;
  if (out.length < 2) {
    if (!same && m & 0x80000) out.push('reserves');
    else if (m & 0x8000) {
      // samme nation og klubben nedenunder er i en lavere række → "drop down"; ellers "unless guaranteed first team football"
      const lt = from ? g.leagues[from.league]?.tier : undefined, bt = to ? g.leagues[to.league]?.tier : undefined;
      out.push(same && lt !== undefined && bt !== undefined && bt > lt ? 'drop' : 'guarantee');
    }
  }
  if (out.length < 2) {
    if (!same && m & 0x1000000) out.push(`nation:${g.nations[to?.nation ?? -1]?.name ?? ''}`);
    else if (m & 0x2000000) out.push(`continent:${Math.max(0, CONTINENT.indexOf(regionOf(g.nations[to?.nation ?? -1]?.name)))}`);
    else if (!same && m & 0x10000) out.push('language');
  }
  if (out.length < 2 && m & 0x20000000) out.push('longterm');
  return out.slice(0, 2);
}

/** Spillerens krav på Offer Contract-skærmen (0x85fc50) */
export function cmTalksDemand(o: TransferOffer, role: SquadStatus | undefined = o.cmRole): CmTerms | null {
  const g = gs();
  const p = g.players[o.player];
  return p ? cmTalkDemand(g, p, o.buyer, role) : null;
}

/** Offer Contract 0x4e06e0, grenen 0x4e0ff9–0x4e118b: teksten, når spilleren ikke vil forhandle (kravet ≥ 1,5 × bestyrelsens loft) – efter
 *  trupstatussen (1–2 uden tilføjelse, 3 rotation, 4 backup, 5 hot prospect, 6 youngster) og med grundene 0x8e4ae0 (`why`, cmWhy), når
 *  interessen 0x846920 er over 1,25 */
export function cmNoInterest(g: GameState, p: Player, buyer: number, role?: SquadStatus): { key: string; why: string } {
  const st = cmTalkStatus(g, p, buyer, role);
  const chk = cmMoveCheck(g, p, buyer);
  const why = chk && chk.x > 1.25 ? cmWhy(g, p, buyer, chk.mask).join('|') : '';
  const base = st === 3 ? 'cm.neg.noIntRot' : st === 4 ? 'cm.neg.noIntBackup' : st === 5 ? 'cm.neg.noIntProspect' : st === 6 ? 'cm.neg.noIntYouth' : 'cm.neg.noIntTerms';
  return { key: why ? `${base}.because` : base, why };
}

/** 0x4e06e0 0x4e0950–0x4e0ab4: lønloftet `bx` efter trupstatussen og køberens omdømme (+0x80) – ftol; status 4 og 6: 0 */
function statusWageBx(status: number, rep: number): number {
  const t = (x: number) => Math.trunc(x) | 0;
  if (status === 1) return rep > 0x1c52 ? t(rep * 1.25 + 10000) : rep > 0x186a ? t(rep + 7500) : rep > 0x128e ? t(rep * 0.75 + 2500) : 0;
  if (status === 2) return rep > 0x1c52 ? t(rep + 7500) : rep > 0x186a ? t(rep * 0.75 + 5000) : rep > 0x128e ? t(rep * 0.5) : 0;
  if (status === 3) return rep > 0x1c52 ? t(rep * 0.75 + 5000) : rep > 0x186a ? t(rep * 0.5 + 2500) : rep > 0x128e ? t(rep * 0.25) : 0;
  if (status === 5) return rep > 0x1c52 ? t(rep * 0.5) : rep > 0x186a ? t(rep * 0.25) : 0;
  return 0;
}

/** Offer Contract 0x4e06e0 for en spiller fra en anden klub eller en klubløs (ikke forlængelse): står kravet ("expects a wage of …"), eller en
 *  "no interest"-tekst? Null = kravet. W = kravets løn (+0xc, £), p18 = bestyrelsens loft (0x5968d0), p16 = 0x4ce450, vilje = parameter 0x1a · 0,001:
 *  – W < 1,5·p18 (0x4e0ad5): vilje > 2,75 → kravet; ellers (job 0xb) alder ≥ 24 → no interest; W ≥ bx + 3250 (statusWageBx) → no interest; ellers kravet
 *  – no interest (0x4e0d97 → 0x4e0ef4): grundene 0x8e4ae0 (bl). 1,5·p18 ≥ p16 → teksten efter trupstatussen (0x4e0ff9: 1–2 uden tilføjelse, 3 rotation,
 *    4 backup, 5 hot prospect, 6 youngster; "because he …", når der er grunde og viljen er over 1,25); ellers (0x4e0f1f) vilje ≥ 3,15, W < 175.000 og
 *    kontrakttype ≠ 1 → kravet; grunde → "… because he …"; vilje < 0,75 → "has absolutely no interest in joining {club}"; ellers "no interest". */
export function cmOfferScreen(g: GameState, p: Player, buyer: number, role?: SquadStatus): { key: string; why: string } | null {
  const d = cmOfferScreenData(g, p, buyer, role);
  const p18 = cmBoardWageAllowGbp(g, p, buyer, role);
  if (!d || p18 === null) return null;
  const W = d.wageGbp, will = d.will;
  if (p18 * 1.5 > W) {
    if (will > 2.75) return null;
    if (d.age < 0x18 && W < statusWageBx(d.status, d.rep) + 0xcb2) return null;
  }
  const why = cmWhy(g, p, buyer, d.mask).join('|');
  if (p18 * 1.5 >= d.p16) {
    const st = d.status;
    const base = st === 3 ? 'cm.neg.noIntRot' : st === 4 ? 'cm.neg.noIntBackup' : st === 5 ? 'cm.neg.noIntProspect' : st === 6 ? 'cm.neg.noIntYouth' : 'cm.neg.noIntTerms';
    return why && will > 1.25 ? { key: `${base}.because`, why } : { key: base, why: '' };
  }
  if (!(will < 3.15) && W < 0x2ab98 && d.type !== 1) return null;
  if (why) return { key: 'cm.neg.noIntTerms.because', why };
  if (will < 0.75) return { key: 'cm.neg.noIntJoin', why: '' };
  return { key: 'cm.neg.noIntTerms', why: '' };
}

const expiryOf = (g: GameState, years: number) => `${year(g.date) + Math.max(1, years)}-06-30`;

/** Menneskets kontrakt i originalens felter: bonusserne i £ (mål, assist – appBonus, fanen Bonuses 0x4e30f0 –, clean sheet), Minimum Fee-klausulen */
export function offerTerms(g: GameState, wage: number, years: number, cl: ContractClauses = {}, buyer?: number): CmOfferTerms {
  const b = (v?: number) => (v && v > 0 ? Math.round(v * cmGbp(g, buyer)) : -1);
  return {
    wage, expires: expiryOf(g, years), signOn: cl.signOn ?? 0, partTime: !!cl.partTime,
    bonusGbp: [b(cl.goalBonus), b(cl.appBonus), b(cl.cleanSheetBonus)],
    // add_release_clause 0x85f7a0(1): Minimum Fee erstatter de andre; ellers kravets øvrige klausuler (cmClauses, cmOfferStart) uden +0x1d
    ...(cl.release ? { clauses: [0, 1, 0, 0, 0], clauseFee: cl.release }
      : cl.cmClauses?.some((v, i) => i !== 1 && v) ? { clauses: cl.cmClauses.slice(0, 5).map((v, i) => (i === 1 ? 0 : v ?? 0)), clauseFee: cl.cmClauseFee ?? 0 }
      : { clauses: [0, 0, 0, 0, 0], clauseFee: 0 }),
  };
}

/** Offer (add_contract_offer 0x4cc490): tilbuddet gemmes, svaret kommer om 1–5 dage (0x4cd230) */
export function cmOfferContract(o: TransferOffer, wage: number, years: number, clauses?: ContractClauses): 'cmSent' | 'refused' {
  const g = gs();
  if (!cmTalksOpen(g, o)) return 'refused';
  const p = g.players[o.player];
  const r = cmRand(g.seed ?? 0, p.id, o.buyer, o.id, (o.cmTalks!.rounds + 1) * 7919, 0x4cd230);
  o.cmTalks = { ...o.cmTalks!, state: 1, due: addDays(g.date, r(5) + 1), terms: { wage, years, clauses } };
  // 0x4cd230: personens ene post – computerens forhandlede bud og kontraktklubbens fornyelse på listen +0x34 afgøres samme dag
  if (isHumanClub(o.buyer)) cmCmPersonDate(g, p.id, o.cmTalks.due!);
  return 'cmSent';
}

/** Dagligt (processOffers): svarene og tilstand 0xf's frister */
export function cmTalksDaily(o: TransferOffer, complete: (o: TransferOffer, wage: number, years: number, clauses?: ContractClauses) => void): void {
  const g = gs();
  const t = o.cmTalks;
  if (!t || o.status !== 'negotiating') return;
  const p = g.players[o.player];
  if (!p || !offerLive(g, o)) { o.status = 'collapsed'; return; }
  // Yes på Confirm Transfer Offer: skiftet gennemføres først i dagsbehandlingen efter Continue (ejerens fund 29/11)
  if (t.state === 6 && t.agreed) { const a = t.agreed; complete(o, a.wage, a.years, a.clauses); return; }
  if (t.state === 1 && t.due && g.date >= t.due && t.terms) {
    const { wage, years, clauses } = t.terms;
    const ans = cmContractAnswer(g, p, o.buyer, offerTerms(g, wage, years, clauses, o.buyer), o.cmRole);
    if (ans?.accept) { cmAgreed(o, p, { wage, years, clauses }, complete); return; }
    cmTalksRejected(o, p);
    return;
  }
  // tilstand 0xa forfalder (0x8c63a0 → 0x8c7690(tilbud, 0)): 0x8c7560(spiller, køber, 0) og kontrakttilbuddet (0x4cc9e0) → 0x8c7950 uden
  // tilfældighed; afslag → nyheden 0x8de790 (grund 0x13), tilstand 0x10 (buddet falder); givet → nyheden 0x8e3130, og 0x8c2f50 igen (tilstand 0xa
  // → 0x8c31e7: tilstand 0xb, Confirm Transfer Offer)
  if (t.state === 10 && t.permitDue && g.date >= t.permitDue && t.agreed) {
    const a = t.agreed;
    const needs = cmNeedsPermit(g, p, o.buyer, false);
    if (needs && !cmWorkPermit(g, p, { club: o.buyer, wageGbp: Math.round(a.wage * cmGbp(g, o.buyer)), expires: `${year(g.date) + Math.max(1, a.years)}-06-30` }, null)) {
      cmPermitNews(o, p, 'transfer.cmPermit');
      o.status = 'collapsed';
      return;
    }
    if (needs) cmPermitNews(o, p, 'transfer.cmPermitOk');
    // 0x8c7829–0x8c7902: byttespillerne (afslag → ud af handlen, beløbet + hans værdi; givet → nyheden 0x8e3130)
    cmPermitSwaps(o, true);
    o.cmTalks = { ...t, state: 5, permitDue: undefined, permitDone: true };
    // 0x8c2f50 igen → 0x8c31e7: tilstand 0xb, og er køberen/sælgeren et menneske (0x7875e0), bekræftelsesnyheden 0x8da5e0 (0xfa5, Respond →
    // Confirm Transfer Offer). Uden den stod handlen i "Awaiting Confirmation" uden nogen Respond (spillerens fejlrapport 2/12: West/Okoronkwo)
    cmConfirmNews(o, p);
    return;
  }
  // Delay (0x8c36b0: tilstand 0x12, 0x8c6220(bud, 7, 0)): efter en uge behandler 0x8c63a0 buddet igen (@0x8c697a: +0x2c = 0; buddets +0x10 er
  // 2 – spilleren har aftalt vilkår, 0x8c2180 @0x8c226d – så ikke sælgerens svar 0x84af00 (kun +0x10 = 0), men 0x8c2f50 igen (@0x8c6a65):
  // de andre bud på spilleren falder (0xf, runder 3, 20 dage – også dem, der er kommet i ugen), arbejdstilladelsen springes over (+0x2e ≥ 1
  // efter 0x8c36b0, @0x8c31b6), tilstand 0xb og bekræftelsesnyheden 0x8da5e0 til køberen og en menneskelig sælger (@0x8c31e7–0x8c3216)
  if (t.state === 5 && t.delayUntil && g.date >= t.delayUntil) {
    t.delayUntil = undefined;
    collapseGroup?.(o);
    cmConfirmNews(o, p);
    return;
  }
  if (t.state === 4 && g.date >= o.respondBy) {
    if (t.rounds < 3) { t.rounds = 3; o.respondBy = addDays(g.date, 10); }
    else o.status = 'collapsed';
  }
}

/** menneskets kontrakttilbud (tilstand 1), der venter på spillerens svar 0x4ce4e0 – også med i computerens afgørelse (cmAiAiDue) */
export function cmTalksPending(o: TransferOffer): boolean {
  return o.status === 'negotiating' && o.cmTalks?.state === 1 && !!o.cmTalks.terms;
}
/** 0x4ce4e0 for menneskets kontrakttilbud: spillerens point (f · point – 0x866830/0x846920), null uden for cmLogic */
export function cmTalksScore(o: TransferOffer, p: Player): number | null {
  const g = gs();
  const t = o.cmTalks;
  if (!t?.terms) return null;
  const { wage, years, clauses } = t.terms;
  const ans = cmContractAnswer(g, p, o.buyer, offerTerms(g, wage, years, clauses, o.buyer), o.cmRole);
  return ans ? (ans.accept ? ans.t : 0) : null;
}
/** handle_player_rejected_terms 0x8c28c0 for menneskets køber: +0x10 = 4, tilstand 0xf, runder + 1, +10 dage og nyheden 0xfa4
 *  "<Player> rejects {Club}" – også når en anden klubs tilbud vandt (0x4ce4e0 afviser alle de andre tilbud på listen) */
export function cmTalksRejected(o: TransferOffer, p: Player): void {
  const g = gs();
  const t = o.cmTalks ?? { rounds: 0 };
  const params = { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) };
  const rounds = Math.min(3, t.rounds + 1);
  o.cmTalks = { rounds, state: 4 };
  o.respondBy = addDays(g.date, 10);
  asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmRejects', params, link: { kind: 'offer', id: o.id } }));
}

/** 0x4ce4e0 ja: "<Player> accepts {Club} offer". Menneskets køber skal bekræfte (0x8f2ec0), computerens handel gennemføres straks */
/** 0x8da5e0 (0xfa5): bekræftelsesnyheden med Respond (Confirm Transfer Offer) til menneskets køber og en menneskelig sælger */
function cmConfirmNews(o: TransferOffer, p: Player): void {
  const g = gs();
  const params = { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) };
  const news = () => addNews({ cat: 'transfer', key: 'transfer.cmAgrees', params, link: { kind: 'offer', id: o.id } });
  if (isHumanClub(o.buyer)) asOwner(o.buyer, news);
  if (o.seller && isHumanClub(o.seller)) asOwner(o.seller, news);
}

/** Gemte spil fra før 2/12: handlen fik tilladelsen (tilstand 5 efter 0xa), men bekræftelsesnyheden 0x8da5e0 kom aldrig – send den nu, når
 *  den seneste "granted work permit" er nyere end den seneste bekræftelsesnyhed for buddet */
/** (5/12; 12/12 også computerens bud på menneskets spiller – fejlrapport #49) Bud på en spiller med kontrakt, afgivet i det lukkede vindue, fik ikke build_bid's tidsnibble 1 (0x8e5d60: 0x8ced40 grund 9 –
 *  makeBid): bekræftelsen blev "Transfer Cancelled". Åbne bud fra før rettelsen får nibblen ud fra vinduet på buddets dato. */
export function cmRepairClosedWindowBids(g: GameState): void {
  if (!cmMarketOn(g)) return;
  for (const o of g.offers) {
    if (o.cmTime !== undefined || o.loan || o.preContract || !o.seller || !(isHumanClub(o.buyer) || isHumanClub(o.seller))) continue;
    if (!['pending', 'countered', 'negotiating'].includes(o.status) || (o.cmTalks?.state ?? 0) >= 6 || o.cmSell?.state === 2) continue;
    const p = g.players[o.player], buyer = g.clubs[o.buyer];
    if (p && buyer && cmCanSign(g, buyer, p, o.created.slice(0, 10)) === 9) o.cmTime = 1;
  }
}
export function cmRepairPermitConfirm(g: GameState): void {
  for (const o of g.offers) {
    const t = o.cmTalks;
    if (o.status !== 'negotiating' || t?.state !== 5 || !t.permitDone || !t.agreed || !isHumanClub(o.buyer)) continue;
    const p = g.players[o.player];
    if (!p) continue;
    asOwner(o.buyer, () => {
      const news = gs().news;
      const ok = news.find((n) => (n.key === 'transfer.cmPermitOk' || n.key === 'transfer.cmPermitOkFree') && n.link?.kind === 'player' && Number(n.link.id) === p.id);
      if (!ok) return;
      const conf = news.find((n) => n.key === 'transfer.cmAgrees' && n.link?.kind === 'offer' && Number(n.link.id) === o.id);
      if (conf && conf.id > ok.id) return;
      addNews({ cat: 'transfer', key: 'transfer.cmAgrees', params: { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) }, link: { kind: 'offer', id: o.id } });
    });
  }
}

/** advance_offer_to_club_approval 0x8c2f50's gruppe (transfers.ts cmTmCollapseGroup – sat derfra, så modulerne ikke importerer hinanden) */
// (var uden startværdi: transfers.ts sætter den under den cirkulære import, før dette modul er kørt – en let/startværdi ville give TDZ/overskrive)
// eslint-disable-next-line no-var
var collapseGroup: ((o: TransferOffer) => void) | undefined;
export function setTalksCollapse(fn: (o: TransferOffer) => void): void { collapseGroup = fn; }
export function cmAgreed(o: TransferOffer, p: Player, terms: { wage: number; years: number; clauses?: ContractClauses }, complete: (o: TransferOffer, wage: number, years: number, clauses?: ContractClauses) => void): void {
  const g = gs();
  // 0x8c2180 → 0x8c2f50 (ikke lejegrenen): de andre bud på spilleren falder (0xf, 20 dage)
  if (!o.loan) collapseGroup?.(o);
  const params = { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) };
  const human = isHumanClub(o.buyer);
  asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmAgrees', params, link: human ? { kind: 'offer', id: o.id } : { kind: 'player', id: p.id } }));
  // også forkontrakten (Bosman) og den klubløse: Offer Contract-skærmen laver et transferbud (0x4e50ef → add_transfer_offer 0x8be300, beløb 0)
  // før kontrakttilbuddet, så 0x4ce4e0 går gennem 0x8c2180 → 0x8c2f50, og menneskets køber skal bekræfte (0x8f2ec0: "Sign X from Y?" / "Sign X?")
  if (!human) { complete(o, terms.wage, terms.years, terms.clauses); return; }
  const t0 = o.cmTalks ?? { rounds: 0 };
  // 0x8c2f50 0x8c319b: uden tidsnibble (+0x30 & 0xf = 0), skal spilleren have arbejdstilladelse i køberen (0x8c7470 → 0x8c7560(spiller, køber, 0))
  // og +0x2e (runderne) = 0 → nyheden 0x8e2a00 "transfer delayed due to work permit", tilstand 0xa, afgøres om 0x12 + rand(7) dage (0x8c6220).
  // +0x2e ≠ 0 → ingen tilladelse (tilstand 0xb – bekræftelsen); med tidsnibble afgøres den på datoen (0x8cbbe0 → 0x8c7690(…, 1) – transfers.ts).
  // 0x8c7470: også byttespillerne (+4-listen) – 0x8c7560(bytte, sælger, 0) for hver; nyheden 0x8e2a00 (0xfb9) tæller dem (param 6 = hovedspilleren,
  // 7 = antal byttespillere, 8–0xb = den første) til brødteksten 0x8e2cd0
  const main = cmPermitOn(g) && cmNeedsPermit(g, p, o.buyer, false);
  const swaps = cmPermitOn(g) ? cmPermitSwapIds(o).filter((id) => cmNeedsPermit(g, g.players[id], o.seller, false)) : [];
  if (!(o.cmTime ?? 0) && (main || swaps.length)) {
    if (t0.rounds === 0) {
      const r = cmRand(g.seed ?? 0, p.id, o.buyer, o.id, 0x8c31ca);
      o.cmTalks = { ...t0, state: 10, agreed: terms, permitDue: addDays(g.date, 0x12 + r(7)) };
      // 0x8e2cd0: ingen byttespiller → 0xa9d17c/0xa9d0cc; én og ikke hovedspilleren → 0xa9d25c ("… for <bytte>"); ellers 0xa9cfc8/0xa9cef4
      const x = swaps.length ? g.players[swaps[0]] : undefined;
      cmPermitNews(o, p, 'transfer.cmPermitWait', !x ? {} : swaps.length === 1 && !main ? { w: 'for', player2: pname(x) } : { w: 'all' });
      return;
    }
  }
  o.cmTalks = { ...t0, state: 5, agreed: terms, ...(o.cmTime ? {} : { permitDone: true }) };
}

/** nyhederne om arbejdstilladelsen (0x8e2a00 venter, 0x8e3130 givet, 0x8de790 grund 0x13 afslået, 0x8e35a0 byttespilleren ude): til køberen og
 *  sælgeren (0x8d1130 flag 1/2); brødteksten med kontraktklubben (sælgeren) eller uden. `swapFor` = byttespilleren (0x8e3130(bytte, sælger, tilbud):
 *  "{hans klub}'s X … for his move to {sælgeren}" med sælgerens nationalitet) */
/** 0x8de980 flag 0 (0x8df7f5): nyheden 0xfb0's overskrift efter køberens id og spillerens id – uanset grunden (0xb ny manager, 0x13 arbejdstilladelsen):
 *  leje → 0xa99928 "loan to <køber> cancelled"; køber % 3 = spiller % 4 → 0xa99a40 "deal vetoed", køber % 4 = spiller % 2 → 0xa99a08
 *  "deal falls through", køber % 3 = spiller % 2 → 0xa999d8 "going nowhere", ellers 0xa99980 "move to <køber> cancelled" (nøglerne transfer.cmMgrCh.*) */
export function fb0Head(o: TransferOffer, p: Player): 'loan' | 'vetoed' | 'falls' | 'nowhere' | 'move' {
  return o.loan ? 'loan' : o.buyer % 3 === p.id % 4 ? 'vetoed' : o.buyer % 4 === p.id % 2 ? 'falls' : o.buyer % 3 === p.id % 2 ? 'nowhere' : 'move';
}

function cmPermitNews(o: TransferOffer, p: Player, key: string, extra: Record<string, string | number> = {}, swapFor?: boolean): void {
  const g = gs();
  const seller = o.seller ? g.clubs[o.seller] : undefined;
  const from = swapFor ? o.buyer : o.seller, to = swapFor ? o.seller : o.buyer;
  const params = { player: pname(p), last: p.last || pname(p), seller: from ? short(g, from) : '', buyer: to ? short(g, to) : '', nat: g.nations[g.clubs[to ?? -1]?.nation ?? -1]?.adj ?? '', ...extra };
  // afslaget 0x8de790 grund 0x13 → nyheden 0xfb0: overskriften fra 0x8de980 (fb0Head, ikke 0xfbb's "fails to get work permit"), brødteksten 0xa9ade8/0xa9ad4c
  const fb0 = key === 'transfer.cmPermit';
  const news = () => addNews({ cat: 'transfer', key: fb0 ? `transfer.cmMgrCh.${fb0Head(o, p)}` : seller ? key : `${key}Free`,
    params: fb0 ? { ...params, body: seller ? 'permit' : 'permitFree' } : params, link: { kind: 'player', id: p.id } });
  asOwner(o.buyer, news);
  if (seller && isHumanClub(seller.id)) asOwner(seller.id, news);
}

/** byttespillerne i buddet (+4-listen), der stadig er hos køberen */
function cmPermitSwapIds(o: TransferOffer): number[] {
  const g = gs();
  return o.seller && !o.loan ? (o.swap ?? []).filter((id) => g.players[id]?.club === o.buyer && !g.players[id]?.loan) : [];
}

/** Byttespillerens kontrakttilbud fra sælgeren (0x4cc9e0(bytte, sælger)): menneskets sælger – det aftalte (cmSwapTalks, 0x4cc490); computerens
 *  sælger – 0x8c1e40's tilbud 0x4cda70 (tilstand 7, 0x8c68ff), her regnet med den samme port (aiContract/cmAiTerms), som underskriver det i
 *  completeTransfer. Intet tilbud → null (0x8c788f: ingen afgørelse, tilladelsen gives) */
function cmSwapContract(o: TransferOffer, x: Player): { wageGbp: number; expires: string } | null {
  const g = gs();
  const ag = o.cmSwapTalks?.[x.id]?.agreed;
  if (ag) return { wageGbp: Math.round(ag.wage * cmGbp(g, o.seller)), expires: `${year(g.date) + Math.max(1, ag.years)}-06-30` };
  if (isHumanClub(o.seller)) return null;
  const k = cmAiTerms(g, x, o.seller);
  return k?.offered ? { wageGbp: k.raw.wage, expires: k.expires } : null;
}

/**
 * 0x8c7690's løkke over byttespillerne (0x8c7829–0x8c7902; kun når hovedspilleren fik tilladelsen eller ikke skal have den): for hver byttespiller,
 * der skal have tilladelse hos sælgeren (0x8c7560(bytte, sælger, 0)), og som har et kontrakttilbud fra sælgeren (0x4cc9e0), 0x8c7950(bytte,
 * sælgerens land, tilbud, 0, 0). Afslag → nyheden 0x8e35a0 (0xfbb, "<X> fails to get work permit" – "… has been removed from the part exchange offer
 * …", med det nye beløb, når det steg), han fjernes fra buddet (0x68d1f0) og beløbet +0x1b += hans værdi +0x52. Givet (eller intet tilbud) → nyheden
 * 0x8e3130, når flaget a2 = 0 (`news`). Handlen falder ikke.
 */
export function cmPermitSwaps(o: TransferOffer, news: boolean): void {
  const g = gs();
  if (!cmPermitOn(g)) return;
  for (const id of cmPermitSwapIds(o)) {
    const x = g.players[id];
    if (!cmNeedsPermit(g, x, o.seller, false)) continue;
    const k = cmSwapContract(o, x);
    if (k && !cmWorkPermit(g, x, { club: o.seller, ...k }, null)) {
      const old = o.fee, fee = old + x.value;
      const p = g.players[o.player];
      cmPermitNews(o, x, 'transfer.cmPermitSwap', { club: short(g, o.buyer), club2: short(g, o.seller), player2: p ? pname(p) : '', nat: g.nations[g.clubs[o.seller]?.nation ?? -1]?.adj ?? '', fee, ...(fee > old ? { adj: 1 } : {}) });
      o.swap = o.swap?.filter((s) => s !== id);
      if (o.cmSwapTalks) delete o.cmSwapTalks[id];
      o.fee = fee;
      continue;
    }
    if (news) cmPermitNews(o, x, 'transfer.cmPermitOk', {}, true);
  }
  if (!o.swap?.length) o.swap = undefined;
}

// ---------------------------------------------------------------- Confirm Transfer Offer (0x8f2ec0)

// Computerens køber, menneskets sælger: når spilleren har aftalt vilkår (0x8c2180), går buddet til advance_offer_to_club_approval 0x8c2f50
// (tilstand 0xb): 0x8da5e0 giver menneskeklubberne i handlen bekræftelsesnyheden (0xfa5), køberen (computer) bekræfter (0x8c3310: 0xb → 0xd),
// og en menneskelig sælger (0x600a50 ≠ 0) skal selv bekræfte – undtagen kontrakttilbuddene (+0x2f, cm7). Indtil da står buddet i 0xd, og
// can_club_bid_for_player 0x8ce990 afviser andre klubbers bud på spilleren (tilstand 0xa–0xe, 0x13).

/** Menneskets sælger skal bekræfte (Confirm Transfer Offer – "Sell X to Y?"): nyheden "X accepts {Køber} offer" med Respond */
export function cmSellAgreed(o: TransferOffer, p: Player): void {
  const g = gs();
  if (!o.loan) collapseGroup?.(o);   // 0x8c2f50: de andre bud på spilleren (0xf, 20 dage)
  o.status = 'negotiating';
  o.respondBy = addDays(g.date, 3650);
  o.cmSell = { state: 1 };
  const params = { player: pname(p), last: p.last || pname(p), seller: short(g, o.seller), buyer: short(g, o.buyer) };
  asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmAgrees', params, link: { kind: 'offer', id: o.id } }));
  cmSellAuto(g, o);
}
/** 0x8c32a2–0x8c32f4: er sælgeren ikke "et menneske, der ikke er på ferie" (0x600a50(klub, 0, 1, 0, 0) = 0), bekræfter han som en computerklub:
 *  0x8cfc90 = 1 → 0x8c36b0(bud, sælger, 0) (en uge), ellers 0x8c3310 */
function cmSellAuto(g: GameState, o: TransferOffer): void {
  const s = o.cmSell;
  if (!s || s.state !== 1 || humanClub0(g, o.seller) || (s.delayUntil && g.date < s.delayUntil)) return;
  o.cmSell = cmCheckOffer(g, o).code === 1 ? { state: 1, delayUntil: addDays(g.date, 7) } : { state: 2 };
}
/** Respond i "accepts {Køber} offer" for menneskets sælger: bekræftelsen venter (ikke udsat) */
export function cmSellOpen(g: GameState, o: TransferOffer): boolean {
  const s = o.cmSell;
  return !!s && s.state === 1 && !(s.delayUntil && g.date < s.delayUntil) && o.status === 'negotiating' && o.seller === g.userClub && offerLive(g, o);
}
/** Dagligt (processOffers): efter Yes gennemføres handlen (0x8c34e0); er spilleren ikke længere sælgerens, falder buddet */
export function cmSellDaily(o: TransferOffer, complete: (o: TransferOffer) => void): void {
  const g = gs();
  if (!o.cmSell || o.status !== 'negotiating') return;
  const p = g.players[o.player];
  if (!p || !offerLive(g, o) || !g.clubs[o.buyer]) { o.cmSell = undefined; o.status = 'collapsed'; return; }
  if (o.cmSell.state === 2) { o.cmSell = undefined; complete(o); return; }
  if (o.cmSell.delayUntil && g.date >= o.cmSell.delayUntil && humanClub0(g, o.seller)) {
    o.cmSell.delayUntil = undefined;
    cmConfirmNews(o, p);
  }
  cmSellAuto(g, o);
}

/** Knappen Respond i "accepts {Club} offer": bekræftelsen venter (ikke udsat) */
export function cmConfirmOpen(g: GameState, o: TransferOffer | undefined): o is TransferOffer {
  if (o?.cmSell) return cmSellOpen(g, o);
  const t = o?.cmTalks;
  return !!o && !!t && t.state === 5 && !!t.agreed && !(t.delayUntil && g.date < t.delayUntil) && o.status === 'negotiating' && o.buyer === g.userClub && offerLive(g, o);
}

/** Skærmen: kontrollen 0x8cfc90 (cmOfferCheck.ts: 0 = Confirm Transfer Offer, 1 = Delay Transfer Offer – for lidt penge (grund 3) eller trupplads (4),
 *  2 = Transfer Cancelled – udlændingegrænsen (0x14) eller transfervinduet (9)) og spørgsmålet (0xaa047c "Sign X from Y for Z?", uden beløb 0xaa03bc,
 *  med byttespillere 0xaa0294 "for Z plus …" / 0xaa014c "in a swap deal for …"). Teksterne ved fejl: 0xaa000c (3), 0xa9ff74 (4), 0xa9fd24 (0x14); grund 9 har ingen. */
export function cmConfirmScreen(g: GameState, o: TransferOffer): { code: 0 | 1 | 2; reason: number; params: Record<string, string | number>; key: string } {
  const p = g.players[o.player];
  const { code, reason } = cmCheckOffer(g, o);
  const swap = (o.swap ?? []).map((id) => g.players[id]).filter(Boolean).map(pname);
  const list = swap.length < 2 ? swap.join('') : `${swap.slice(0, -1).join(', ')} and ${swap[swap.length - 1]}`;
  const params = { player: pname(p), club: short(g, o.seller), buyer: short(g, o.buyer), fee: o.fee, list };
  // uden kontraktklub (den klubløse, 0x8f365f): 0xaa0390 "Sign X?"
  // menneskets sælger (0x8f2ec0 for sælgerklubben): 0xaa0400 "Sell X to Y for Z?", uden beløb "Sell X to Y?", med byttespillere "for Z plus …" /
  // "in a swap deal for …"; kontrollen 0x8cfc90 vurderer handlen for køberen, uanset hvem der spørger
  if (o.cmSell && o.seller === g.userClub) {
    params.club = params.buyer;
    const k = code === 0 ? (swap.length ? (o.fee > 0 ? 'cm.confirm.sellPlus' : 'cm.confirm.sellSwap') : o.fee > 0 ? 'cm.confirm.sellFee' : 'cm.confirm.sellFree')
      : reason === 3 ? 'cm.confirm.funds' : reason === 4 ? 'cm.confirm.squad' : reason === 0x14 ? 'cm.confirm.foreign' : '';
    return { code, reason, params, key: k };
  }
  const key = code === 0 ? (swap.length ? (o.fee > 0 ? 'cm.confirm.plus' : 'cm.confirm.swap') : o.fee > 0 ? 'cm.confirm.fee' : o.seller ? 'cm.confirm.free' : 'cm.confirm.noClub')
    : reason === 3 ? 'cm.confirm.funds' : reason === 4 ? 'cm.confirm.squad' : reason === 0x14 ? 'cm.confirm.foreign' : '';
  return { code, reason, params, key };
}

/** Svaret: Yes (0x8c3310 – handlen gennemføres i næste dagsbehandling, tilstand 6), No/Cancel (buddet trækkes tilbage 0x8bfcb0), Delay (0x8c36b0 → 0x8c6220(bud, 7, 0): i dag + 7 dage,
 *  cmHumanDelay). Back lukker kun. */
export function cmConfirmAnswer(o: TransferOffer, answer: 'yes' | 'no' | 'delay' | 'cancelled', _complete: (o: TransferOffer, wage: number, years: number, clauses?: ContractClauses) => void): 'completed' | 'withdrawn' | 'delayed' | 'refused' | 'collapsed' {
  const g = gs();
  if (!cmConfirmOpen(g, o)) return 'refused';
  // Transfer Cancelled (kode 2 – udlændingegrænsen eller vinduet, fx en arbejdstilladelse givet efter transferfristen): skærmens eneste knap
  // (0x8f3d29–0x8f3d4f: knap 2 og svaret 2) kalder collapse_offer 0x8c44e0 – handlen falder, og nyheden kræver ikke længere svar
  if (cmConfirmScreen(g, o).code === 2) {
    if (answer !== 'cancelled') return 'refused';
    o.cmSell = undefined;
    o.status = 'collapsed';
    return 'collapsed';
  }
  if (answer === 'cancelled') return 'refused';
  if (o.cmSell) {
    // Yes → 0x8c3310(bud, sælger): 0xd → 0xe, 0x8c6220(bud, 0, 1) – handlen 0x8c34e0 i næste dagsbehandling; No/Cancel → withdraw 0x8bfcb0
    if (answer === 'yes') { if (cmConfirmScreen(g, o).code !== 0) return 'refused'; o.cmSell = { state: 2 }; return 'completed'; }
    if (answer === 'delay') { o.cmSell = { state: 1, delayUntil: addDays(g.date, 7) }; return 'delayed'; }
    o.cmSell = undefined;
    o.status = 'withdrawn';
    return 'withdrawn';
  }
  if (answer === 'yes') {
    if (cmConfirmScreen(g, o).code !== 0) return 'refused';
    o.cmTalks = { ...o.cmTalks!, state: 6 };   // gennemføres i næste dagsbehandling (cmTalksDaily), ikke med det samme
    return 'completed';
  }
  if (answer === 'delay') return cmHumanDelay(o, cmConfirmScreen(g, o).reason);
  o.status = 'withdrawn';
  return 'withdrawn';
}

/** TRANSFER_MANAGER 0x8c36b0(bud, køber, grund) for menneskets køber (Delay på Confirm Transfer Offer 0x8f404e, grund = skærmens param 3):
 *  +0x2e + 1, tilstand 0x12. Ligger spillerens kontrakt (0x4cf5a0 → +4, ikke prøvekontrakt +0x35 & 0x3f = 5) hos en computerklub, og er +0x2e > 1,
 *  afviser sælgeren udsættelsen med sandsynligheden rand(2·+0x2e) ≠ 0 (0x8c3869 → reject_transfer_offer 0x8bf680(bud, 0, 6): nyheden 0xfa1 med
 *  grund 6 "… have rejected the offer of a delay from …", 0x8d5b23). Ellers schedule_offer 0x8c6220(bud, 7, 0) og straks (0x8c38a2) nyheden
 *  0x8dda90 (0xfab "<Player> transfer delayed", teksten 0x8ddc70) til modtagerne 0x8d1130(bud, 2 = sælgeren, …, 30): kun en menneskelig sælger */
function cmHumanDelay(o: TransferOffer, reason: number): 'delayed' | 'collapsed' {
  const g = gs();
  const t = o.cmTalks!;
  const p = g.players[o.player];
  const rounds = t.rounds + 1;
  const home = p ? p.loan?.from ?? p.club : undefined;
  const params = { player: p ? pname(p) : '', last: p ? p.last || pname(p) : '', seller: short(g, o.seller), buyer: short(g, o.buyer) };
  if (p && !(home && isHumanClub(home)) && rounds > 1
    && cmRand(g.seed ?? 0, p.id, o.buyer, o.id, daysBetween('2000-01-01', g.date), 0x8c3869)(2 * rounds) !== 0) {
    o.cmTalks = { ...t, rounds };
    o.status = 'rejected';
    asOwner(o.buyer, () => addNews({ cat: 'transfer', key: 'transfer.cmBidRej', params: { ...params, club: g.clubs[o.seller]?.name ?? params.seller, buyer: g.clubs[o.buyer]?.name ?? params.buyer,
      body: o.swap?.length ? 'pxDelay' : 'Delay' }, link: { kind: 'player', id: p.id } }));
    return 'collapsed';
  }
  o.cmTalks = { ...t, rounds, delayUntil: addDays(g.date, 7) };
  // 0x8ddd38: tilstand 0x12 – grund 0 "… by a week.", 3 "… cannot afford the transfer …", 4 "… space in their squad …", 0x22 "… too many staff …"
  const body = reason === 3 ? 'Funds' : reason === 4 ? 'Squad' : reason === 0x22 ? 'Staff' : '';
  if (o.seller && o.seller !== o.buyer && isHumanClub(o.seller)) {
    asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmDelay', params: { ...params, body }, link: { kind: 'player', id: o.player } }));
  }
  return 'delayed';
}

// ---------------------------------------------------------------- bytte-spillerne til menneskets sælger (0x8c0080, 0x8d7cd0, 0x8c63a0, 0x8c28c0, 0x8c2f50)
//
// Computerens bud på menneskets spiller med bytte-spillere (typisk efter menneskets modbud "ask for player in exchange" → 0x8c0810's endelige bud):
// når mennesket accepterer (accept_transfer_bid 0x8c0080), gennemgås hver bytte-spiller: hans ønskede løn hos sælgeren (0x85fc50) over 1,5 ×
// sælgerens lønloft (0x5968d0) → han afviser skiftet (0x8d8910, nyheden 0xfaf "<X> removed from transfer deal"), ud af listen, fee += hans værdi.
// Er mennesket med i handlen, sender 0x8d7cd0 én nyhed 0xfac pr. bytte-spiller til menneskets sælger ("Offer contract to <X>" – "{Køber} have given
// {Sælger} permission to discuss a contract with <X>.", flaget 0xa = 1: andet afsnit "have offered a contract" / "have decided not to offer a
// contract"). process_due_offer 0x8c63a0, tilstand 7 med menneskets sælger: tilstand 8 og +10 dage – tilstand 8 behandles ikke, når den forfalder,
// så der er ingen frist. Mennesket tilbyder hver bytte-spiller en kontrakt (Offer Contract → add_contract_offer 0x4cc490); svaret efter 1–5 dage
// (0x4cd230, 0x4ce4e0). Ja → 0xfa4 "<X> accepts {Sælger} offer" og flaget = 2 (0x8c2180). Nej (0x8c28c0, bytte-grenen) → ud af handlen, fee +=
// hans værdi (0x4d0c60), nyheden 0xfa4 ("… He is removed from {Køber}'s offer for <spiller> with the transfer fee being increased to …"), og
// computerens køber vurderer buddet igen på stedet (0x8c0810 med keep_existing = 1: trækker det eller justerer beløbet). Når hovedspilleren og alle
// bytte-spillere er enige (0x8c2f50), gennemføres handlen (computerens køber bekræfter 0x8c3310).
// Ikke porteret: hovedspillerens eget kontraktforløb hos computerens køber (tilstand 5 → 0x8c1e40) – han afgøres som før ved accepten.

/** Gælder bytte-forhandlingen? Menneskets sælger, computerens køber, transfer med bytte-spillere (spil med originalens marked) */
export function cmSwapOn(o: TransferOffer, marketOn: boolean): boolean {
  return marketOn && !o.loan && !!o.seller && !!o.swap?.length && isHumanClub(o.seller) && !isHumanClub(o.buyer);
}

/** 0x8c0080 (bytte-delen) + 0x8d7cd0. `tooDear` = bytte-spillerne, hvis lønkrav er over 1,5 × sælgerens loft (cmExchangeCheck); `valueOf` = værdien
 *  0x4d0c60. Returnerer true, når handlen venter på menneskets forhandlinger (ellers gennemføres den som uden bytte). */
export function cmSwapAccept(o: TransferOffer, p: Player, tooDear: Set<number>, valueOf: (x: Player) => number): boolean {
  const g = gs();
  const ids = (o.swap ?? []).filter((id) => g.players[id]?.club === o.buyer);
  const params = (x: Player) => ({ player: pname(x), last: x.last || pname(x), seller: short(g, o.buyer), buyer: short(g, o.seller), player2: pname(p) });
  for (const id of ids.slice()) {
    if (!tooDear.has(id)) continue;
    const x = g.players[id];
    const old = o.fee;
    o.fee += valueOf(x);
    ids.splice(ids.indexOf(id), 1);
    asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmSwapOut', params: { ...params(x), fee: o.fee, ...(o.fee > old ? { adj: 1 } : {}) }, link: { kind: 'player', id: x.id } }));
  }
  o.swap = ids.length ? ids : undefined;
  if (!ids.length) return false;
  o.status = 'negotiating';
  o.respondBy = addDays(g.date, 3650);
  o.cmSwapTalks = Object.fromEntries(ids.map((id) => [id, { rounds: 0, state: 0 as const }]));
  for (const id of ids) {
    const x = g.players[id];
    asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmSwapTalks', params: { ...params(x), pid: x.id }, link: { kind: 'offer', id: o.id } }));
  }
  return true;
}

/** Knappen Offer Contract i "Offer contract to <X>" (bytte-spilleren): handlen er åben, og der er endnu intet tilbud (eller han har ikke svaret nej) */
export function cmSwapOpen(g: GameState, o: TransferOffer | undefined, pid: number): o is TransferOffer {
  const t = o?.cmSwapTalks?.[pid];
  return !!o && !!t && t.state === 0 && o.status === 'negotiating' && o.seller === g.userClub && g.players[pid]?.club === o.buyer
    && offerLive(g, o);
}

/** Offer Contract-skærmens syn på forhandlingen med bytte-spilleren: han er "spilleren", menneskets sælger "køberen" */
export function cmSwapView(o: TransferOffer, pid: number): TransferOffer {
  const t = o.cmSwapTalks?.[pid];
  return { ...o, player: pid, buyer: o.seller, seller: o.buyer, fee: 0, swap: undefined, cmTalks: t ? { rounds: t.rounds, state: t.state, agreed: t.agreed, terms: t.terms, due: t.due } : { rounds: 0, state: 0 }, cmRole: t?.role, cmSwapTalks: undefined };
}

/** Set Role At Club for bytte-spilleren */
export function cmSwapRole(o: TransferOffer, pid: number, role: SquadStatus): boolean {
  const t = o.cmSwapTalks?.[pid];
  if (!t) return false;
  t.role = role;
  return true;
}

/** Offer (0x4cc490): tilbuddet til bytte-spilleren gemmes, svaret om 1–5 dage (0x4cd230) */
export function cmSwapOffer(o: TransferOffer, pid: number, wage: number, years: number, clauses?: ContractClauses): 'cmSent' | 'refused' {
  const g = gs();
  if (!cmSwapOpen(g, o, pid)) return 'refused';
  const t = o.cmSwapTalks![pid];
  const r = cmRand(g.seed ?? 0, pid, o.seller, o.id, (t.rounds + 1) * 7919, 0x4cd230);
  o.cmSwapTalks![pid] = { ...t, state: 1, due: addDays(g.date, r(5) + 1), terms: { wage, years, clauses } };
  return 'cmSent';
}

/** Dagligt: bytte-spillernes svar (0x4ce4e0 → 0x8c2180/0x8c28c0) og, når alle er enige, handlen (0x8c2f50). `review` = 0x8c0810(keep_existing = 1):
 *  false = køberen trak buddet. */
export function cmSwapDaily(o: TransferOffer, complete: (o: TransferOffer) => void, review: (o: TransferOffer) => boolean, valueOf: (x: Player) => number): void {
  const g = gs();
  const talks = o.cmSwapTalks;
  if (!talks || o.status !== 'negotiating') return;
  const p = g.players[o.player];
  if (!p || !offerLive(g, o)) { o.status = 'collapsed'; return; }
  // bytte-spillere, der ikke længere er i køberens trup, er ude af handlen
  // (remove_exchange_player 0x8c41c0: hans værdi lægges til beløbet)
  for (const k of Object.keys(talks)) {
    const x = g.players[+k];
    if (x?.club === o.buyer || !o.swap?.includes(+k)) continue;
    delete talks[+k];
    o.swap = o.swap.filter((id) => id !== +k);
    if (x) o.fee += valueOf(x);
  }
  if (!o.swap?.length) o.swap = undefined;
  for (const k of Object.keys(talks)) {
    const id = +k, t = talks[id], x = g.players[id];
    if (t.state !== 1 || !o.swap?.includes(id) || !t.due || g.date < t.due || !t.terms || !x) continue;
    const { wage, years, clauses } = t.terms;
    const ans = cmContractAnswer(g, x, o.seller, offerTerms(g, wage, years, clauses, o.seller), t.role);
    const params = { player: pname(x), last: x.last || pname(x), seller: short(g, o.buyer), buyer: short(g, o.seller), club: short(g, o.buyer), player2: pname(p) };
    if (ans?.accept) {
      talks[id] = { ...t, state: 5, agreed: { wage, years, clauses } };
      asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmAgrees', params, link: { kind: 'player', id } }));
      continue;
    }
    // 0x8c28c0 (bytte-grenen): ud af handlen (tilstand 4 – nyhedens "have offered a contract" står), fee += hans værdi
    talks[id] = { ...t, state: 4 };
    o.swap = o.swap?.filter((s) => s !== id);
    if (!o.swap?.length) o.swap = undefined;
    o.fee += valueOf(x);
    asOwner(o.seller, () => addNews({ cat: 'transfer', key: 'transfer.cmSwapRejects', params: { ...params, fee: o.fee }, link: { kind: 'player', id } }));
    if (!review(o)) return;
  }
  // 0x8c2f50: alle (tilbageværende) bytte-spillere er enige
  if (o.status === 'negotiating' && (o.swap ?? []).every((id) => talks[id]?.state === 5)) complete(o);
}
