// Transferfasens håndporte (cmTransferBid.ts – BidTerms/ValueCtx i stedet for hukommelsen) som udskiftning i exact-phase --ports: buddet
// TRANSFER_OFFER (ecx) læses til BidTerms, vurderingens tal (ValueCtx) af hukommelsen som originalens 0x8e7b50 henter dem – derefter regner
// spillets port. Beløbene er pund i hukommelsen: k = 1 (ingen omregning). Bytte-spillernes værdi som spillets valueCtx: +0x52.
// Layout: ~/cm0102-engine/notes/transfer-bid.md (TRANSFER_OFFER 0x41 bytes).
import type { CmCtx } from '../../src/game/cmMem';
import { getContract } from '../../src/game/cmMem';
import { weightedValue_8e7b50, totalValue_8e7a70, type BidTerms, type ValueCtx } from '../../src/game/cmTransferBid';
import type { PortAd } from './portAdapters';
import { mustAccept_8cd240, slFastRejectTest, type SlMem } from '../../src/game/cmShortlistGame';
import type { CmMem } from '../../src/game/cmMem';
import { fast_842e10, skip842e10Slots, loop842c00 } from '../../src/game/cmGen/fast_842e10';
import { fast_84b6f0, EP842C00 } from '../../src/game/cmGen/fast_84b6f0';
import { fast_8c5cf0 } from '../../src/game/cmGen/fast_8c5cf0';
import { PC_HOOK } from '../../src/game/cmGen/x86';
/** efter hver port-kørsel: hastighedskrogene fjernes igen (exact-phase) */
export function fastTestCleanup(): void { slFastRejectTest(null); delete PC_HOOK[0x843063]; delete PC_HOOK[0x842d97]; }

const s8 = (v: number) => (v << 24) >> 24, s16 = (v: number) => (v << 16) >> 16;
const STAFF = 0xae23bc, CLUBS = 0xae23b4, FINTAB = 0xae2a38;
const staffAdr = (c: CmCtx, id: number) => (c.m.u32(STAFF) + 0x6e * id) >>> 0;

/** TRANSFER_OFFER → BidTerms (+4 bytte-listen gennemløbes med 0x68d1b0 som originalen: markøren +0xa = +2 først) */
export function readTerms(c: CmCtx, o: number): BidTerms {
  const m = c.m, swap: number[] = [];
  const L = m.u32(o + 4);
  if (L) {
    m.w32(L + 0xa, m.u32(L + 2));
    for (let n = c.call(0x68d1b0, L) >>> 0, k = 0; n && k < 1000; n = c.call(0x68d1b0, L) >>> 0, k++) swap.push(m.s32(n));
  }
  return {
    fee: m.s32(o + 0x1b), months: s8(m.u8(o + 0x40)), sellOn: s8(m.u8(o + 0x3f)), lgFee: m.s32(o + 0x35), lgApps: s8(m.u8(o + 0x39)),
    intFee: m.s32(o + 0x3a), intApps: s8(m.u8(o + 0x3e)), pub: m.u8(o + 0x2d) as 0 | 1 | 2, swap,
  };
}
/** vurderingens tal af hukommelsen (0x8e7b50 @0x8e7b68–0x8e7c5d): sælgerklubbens manager [klub +0xcf] vurderer evne A (0x6e86d0 kind 2, hint
 *  omdømme +0xb) og potentiale B (kind 1, hint 50·A) – klubben er spillerens +0x39; formuebåndet 0x5986b0 af kontraktens klub (+4) – kun når
 *  porten bruger det (a4 og rater +0x40 > 0), så Finance-kaldet 0x5a0590 (logget i oraklet) står, hvor originalens gør */
export function readCtx(c: CmCtx, o: number, needBand = true): ValueCtx {
  const m = c.m, st = staffAdr(c, m.s32(o + 0xc)), pd = m.u32(st + 0x61), club = m.u32(st + 0x39);
  let A = 0, B = 0;
  if (club && pd) {
    const mgr = m.u32(club + 0xcf);
    A = c.call(0x6e86d0, pd, mgr, st, club, 2, s16(m.u16(pd + 0xb))) | 0;
    B = c.call(0x6e86d0, (50 * A) | 0, mgr, st, club, 1, (50 * A) | 0) | 0;
  }
  const k = getContract(m, st);
  let band: number | null = null;
  if (needBand && k && (m.u8(k + 0x35) & 0x3f) !== 5) {
    const sc = (m.u32(CLUBS) + 0x245 * m.s32(k + 4)) >>> 0;
    const fin = c.call(0x5a0590, m.u32(FINTAB), sc) >>> 0;
    band = s8(c.call(0x5986b0, fin) & 0xff);
  }
  return {
    value: m.s32(st + 0x52), A, B, age: s8(m.u8(st + 0x18)), caps: m.u8(st + 0x22), nationRep: s16(m.u16(m.u32(st + 0x1a) + 0x8e)), band,
    swapValue: (id) => m.s32(staffAdr(c, id) + 0x52), k: 1,
  };
}

/** navn_ADR-funktioner i portAdapters' moduler, der har deres adapter her */
export const XFER_NAMES = new Set(['cmShortlistGame.mustAccept_8cd240']);

export function xferAdapters(closure: Set<number>): PortAd[] {
  const out: PortAd[] = [];
  const add = (p: PortAd) => { if (closure.has(p.adr)) out.push({ pure: !!p.f, ...p }); };
  // get_weighted_value 0x8e7b50(a1 udenKlausuler, a2 udenBytte, a3 værdisætning, a4 formue, a5 videresalg) – porten har ikke a3
  add({ adr: 0x8e7b50, name: 'cmTransferBid.weightedValue_8e7b50', f: (c, e, ar) => {
    const t = readTerms(c, e >>> 0), x = readCtx(c, e >>> 0, !!ar[3] && t.months > 0);
    if (process.env.XDBG) console.log(`XDBG 8e7b50 a=${ar.slice(0, 5).join('')} swap=${t.swap.length} mdr=${t.months} lg=${t.lgFee} int=${t.intFee} vs=${t.sellOn} A=${x.A} B=${x.B} band=${x.band} timing=${c.m.u8((e >>> 0) + 0x11)}`);
    return weightedValue_8e7b50(t, x, !!ar[0], !!ar[1], !!ar[3], !!ar[4]);
  } });
  // get_total_value 0x8e7a70(a1 udenKlausuler, a2 udenBytte, a3 værdisætning, a4 videresalg)
  add({ adr: 0x8e7a70, name: 'cmTransferBid.totalValue_8e7a70', f: (c, e, ar) => {
    const m = c.m, st = staffAdr(c, m.s32((e >>> 0) + 0xc));
    const ctx: ValueCtx = { value: m.s32(st + 0x52), A: 0, B: 0, age: 0, caps: 0, nationRep: 0, band: null, swapValue: (id) => m.s32(staffAdr(c, id) + 0x52), k: 1 };
    return totalValue_8e7a70(readTerms(c, e >>> 0), ctx, !!ar[0], !!ar[1], !!ar[3]);
  } });
  // selling_club_must_accept 0x8cd240(bud, kopi, &grund) (stdcall, ret 0xc): spillets mustAccept_8cd240(S, staff, køber, sælger, fee, plain, w, w2)
  // på en S, hvor spiller-id = staff-indeks og klub = klubadressen; sælgeren = kontraktens klub (+4). Grenen med betalingsstandsning (Finance
  // +0x165 = 1) kalder spillets udbudspris med spillets egen talrække (askingPrice_8c8291) – den springes over (null = den oversatte)
  add({ adr: 0x8cd240, name: 'cmShortlistGame.mustAccept_8cd240', f: (c, _e, ar) => {
    const m = c.m, o = ar[0] >>> 0, st = staffAdr(c, m.s32(o + 0xc)), k = getContract(m, st);
    const sc = k && (m.u8(k + 0x35) & 0x3f) !== 5 ? (m.u32(CLUBS) + 0x245 * m.s32(k + 4)) >>> 0 : 0;
    const s165 = sc ? m.u8((c.call(0x5a0590, m.u32(FINTAB), sc) >>> 0) + 0x165) : 0;
    if (process.env.XDBG) console.log(`XDBG 8cd240 s165=${s165} k=${k ? 1 : 0} plain=${m.u32(o + 4) === 0 && m.u8(o + 0x40) === 0}`);
    if (s165 === 1) return null as unknown as number;
    const S = { m, c, g: { cmFin: { [sc]: { s165 } } }, memOf: { get: (x: number) => x }, clubAdr: (x: number) => x } as unknown as SlMem;
    const buyer = (m.u32(CLUBS) + 0x245 * m.s32(o + 8)) >>> 0;
    const v = mustAccept_8cd240(S, m.s32(o + 0xc), buyer, sc, m.s32(o + 0x1b), m.u32(o + 4) === 0 && m.u8(o + 0x40) === 0, 0);
    if (v > 1 && ar[2]) m.w16(ar[2] >>> 0, v);
    return v ? 1 : 0;
  } });
  // ikke testbare (porten dækker kun en del af funktionen eller tager spillets objekter)
  const no = (adr: number, name: string, why: string) => add({ adr, name, why });
  no(0x8c8090, 'cmTransferBid.aiRespond', 'ren beslutningskerne (AiAnswer); originalen afgør og handler selv (0x8c0080/0x8be9d0/0x8bf680) – udbudsprisen 0x4d1600 bruger rand, så kernen kan ikke køres før den oversatte uden at flytte talrækken');
  no(0x8c0810, 'cmTransferBid.aiReview / cmShortlistGame.review_840d80', 'porten dækker 0x8c0a09–0x8c0a45 (M og vurderingen), ikke funktionens handlinger (0x8be300/0x8bfcb0, rand)');
  no(0x8c0080, 'cmShortlistGame.moveInterest / cmTransferTalks.cmAcceptBid', 'porten dækker viljen @0x8c01c2–0x8c0220; funktionen afslutter handlen (0x8c8090/0x85fc50/0x8d8310 …)');
  no(0x8c8fd0, 'cmTransferBid.clauseOption', 'opretter et nyt TRANSFER_OFFER (operator new) – svaret er en peger; porten giver BidTerms');
  // 0x83f3a0: spillet kører den OVERSATTE funktion (cmSlMem) med hastighedskrogen fastReject på 0x83fa25 (kandidatløkkens billige frasortering i TS).
  // Testen: krogen installeres (ACTIVE = { c, m, slm }) og den oversatte kører på samme ramme (svar null) – oraklets indre kald springes over
  // (krogen springer læsende kald over for de afviste), sammenligningen er talrækken, de efterfølgende kald og bytes.
  // spillets øvrige hastighedsveje i trupplanen/budene (cmShortlistGame.ts ensureCmp, CM_GEN_FAST): samme registre/hukommelse som den oversatte.
  // 0x84b6f0: 0x868210-svaret genbruges i spillet inden for ét 0x842c00-kald (EP842C00) – her en ny epoke pr. kald (strengere)
  if (closure.has(0x842e10)) add({ adr: 0x842e10, name: 'cmGen/fast_842e10 (indgangen)', f: (c, e, a) => fast_842e10(c, e, a) });
  if (closure.has(0x842e10)) add({ adr: 0x842e10, skip0: true, name: 'cmGen/fast_842e10 (PC_HOOK 0x843063/0x842d97)', f: () => { PC_HOOK[0x843063] = skip842e10Slots; PC_HOOK[0x842d97] = loop842c00; return null as unknown as number; } });
  if (closure.has(0x84b6f0)) add({ adr: 0x84b6f0, name: 'cmGen/fast_84b6f0', f: (c, e, a) => { EP842C00.n++; return fast_84b6f0(c, e, a); } });
  if (closure.has(0x8c5cf0)) add({ adr: 0x8c5cf0, name: 'cmGen/fast_8c5cf0', f: (c, e, a) => fast_8c5cf0(c, e, a) });
  if (closure.has(0x83f3a0)) add({ adr: 0x83f3a0, name: 'cmShortlistGame.slFastRejectTest (fastReject @0x83fa25)', f: (c) => {
    slFastRejectTest({ c, m: c.m as CmMem, slm: c.m.u32(c.m.u32(0xde1f54) + 0x856) });
    return null as unknown as number;
  } });
  no(0x843e10, 'transfers.refusedBy', 'tager spillets objekter (Player), ikke hukommelsen');
  return out;
}
