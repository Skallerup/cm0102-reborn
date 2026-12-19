// Ønskelisternes hukommelse (cmShortlistGame.ts buildSlMem), bygget hurtigere (14/11-2026): samme bytes som cmContractGame.ts buildWantMem(g, alle
// klubber, { full: true }) oven på cmWageGame.ts buildWageMem(…, recalc = false, full = true) – samme rækkefølge af skrivninger, samme id'er og
// adresser – men uden de små hjælpefunktioner pr. byte: posterne skrives direkte i SparseMem's sider, spillerposten (aiTeam.ts playerRecordInto)
// gemmes pr. spiller (genbruges, så længe dens inddata er de samme), og datoerne slås op i en tabel. Kontrol: scripts/cm-sl-memcheck.ts
// sammenligner alle sider med de to oprindelige byggere (og cmShortlistGame.ts gør det selv med CM_SL_MEMCHECK=1). Ændres buildWageMem/
// buildWantMem, skal denne følge med (kontrollen fanger det).
import { dayTick, drain, type DayGen } from './dayProgress';
import { linkedClub } from './cmBTeam';
import { STAFF, PLAYER, ROW, CONTRACT, CLUB, PREF } from './cmGen/schema';
import type { GameState, Player, Staff } from './types';
import { type CmCtx, type CmMem, G, SparseMem, writeMonthTables, cmAfter2330, writeDate2330 } from './cmMem';
import { writeHolidayMem } from './cmHoliday';
import { writeEuroMem } from './cmEuroMem';
import { cmMaxContractYears } from './cmTransferRules';
import { cmMemCall, installMemIdf, rowNoContract, staffClubHist, writeHumanMgr, scanOf, writeKeyIds, writeLoanContract, LOAN_IX, KEY_NATIONS, OTHER_GLOBALS, NAT7F, STAFF0, PREC0, CLUB0, NAT0, DIV0, FIN0, K0, ROWS0, TM0, PTRS, natSquadClubs, type WageMem } from './cmWageGame';
import type { WantMem } from './cmContractGame';
import { getMaxWage_5968d0, recalcWages_598370 } from './cmMaxWage';
import { getClubFinance_5a0590 } from './cmWage';
import { genCtx } from './cmGen/impls';
import { slCall, slmOf } from './cmShortlist';
import { clubRepMem, staffJoined } from './cmPlayerData';
import { leagueOf } from './cmContractInit';
import { formulaValueGbp } from './originalValue';
import { playerRecordInto } from './engine/grid/aiTeam';
import { writeNationDat } from './cmNationMem';
import { regionOf } from './leagues';
import { ATTRS } from './attributes';
import { ageCm, ageOn } from './dates';
import { onGameSwitch, squadIds } from './state';
import { isHumanClub } from './humans';
import { boardEnv, job3d } from './cmBoardGame';
import { clubPlayingPlayer, cmPlayerJob, npStaffMap, npStaffOf } from './cmRetire';
import { leagueClash } from './cmBoardInterest';
import type { BoardEnv } from './cmBoard';
import { cmGbp, GBP_2001 } from './cmMoney';
import { K } from './cmFinance';
import { coachSlotOffsets } from './cmCoachSlots';
import { cmEuroQualOf } from './cmEuroQual';
import { planSlotStatus } from './cmSquadPlan';

/** € → £ (cmMoney.ts: 0,86 for den originale database, 2026/27's faktor pr. liga) – sat af buildSlWantMem for spillet */
let gbpOf: (cid: number | undefined) => number = () => GBP_2001;
// (hukommelse) sættes af hver buildSlWantMem, før den bruges – holdt ellers forrige spil i live
onGameSwitch(() => { gbpOf = () => GBP_2001; });
// (cmContractGame.ts' adresser)
const MMOBJ = 0x2bff0000, MMREC = 0x2b000000, EURO0 = 0x2c000000, STAD0 = 0x2d000000, CITY0 = 0x2c800000, COMP0 = 0x3e000000, VT = 0x3dff0000, CONT0 = 0x3dfe0000, PREF0 = 0x2f000000, STATS0 = 0x3e800000, ROW4A = 0x3dfd0000, NOBODY = 0x2e000000;
// (cmContractGame.ts SEASON_ROWS – sæsontabellen 0xb63d60)
const SEASON_ROWS: [string, string][] = [
  ['', '01000000cc0702000000000000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10702000000000000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10701000000000000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10701f4b15c720000000000000000ad00d10700000000170005d107ffff8a00d10700000000140004d1070500'],
  ['', '01000000d107010fb95c720000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10701f0415c720000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10701000000000000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['', '01000000d10701000000000000000000000000b400d10700000000010006d1070500b400d10700000000010006d1070500'],
  ['Argentina', '01000000000000000000000000000000000000dc00d1070000000000000000000000c700d1070000000000000000000000'],
  ['Australia', '010000000000000000000000000000000000001201d1070000000000000000000000a000d1070000000000000000000000'],
  ['Belgium', '0100000000000076b45c720000000000000000d700d10700000000000000000000009700d1070000000000000000000000'],
  ['Brazil', '000000000000001e465c7200000000000000001100d20700000000000000000000005b01d2070000000000000000000000'],
  ['Croatia', '01000000000000a1645c720000000000000000c900d10700000000000000000000009300d1070000000000000000000000'],
  ['Denmark', '010000000000004cb55c720000000000000000d100d1070000000000000000000000a400d1070000000000000000000000'],
  ['England', '01000000d1070167bc5c72d2bc5c723dbd5c72de00d107000000000a0007d10705009000d20700000000180004d2070500'],
  ['Finland', '00000000000000ed585c7200000000000000007400d20700000000000000000000003b01d2070000000000000000000000'],
  ['France', '01000000000000b7b55c7222b65c7200000000de00d10700000000000000000000008f00d1070000000000000000000000'],
  ['Germany', '010000000000008db65c720000000000000000d000d10700000000000000000000009100d1070000000000000000000000'],
  ['Greece', '010000000000000c655c720000000000000000e500d10700000000000000000000008c00d1070000000000000000000000'],
  ['Holland', '01000000000000f8b65c720000000000000000e500d10700000000000000000000009d00d1070000000000000000000000'],
  ['Republic of Ireland', '01000000000000b05c5c720000000000000000d100d10700000000000000000000008b00d1070000000000000000000000'],
  ['Italy', '0100000000000063b75c720000000000000000ed00d10700000000000000000000009e00d1070000000000000000000000'],
  ['Japan', '000000000000000000000000000000000000004300d20700000000000000000000004b01d1070000000000000000000000'],
  ['Northern Ireland', '01000000000000516b5c720000000000000000de00d10700000000000000000000007f00d1070000000000000000000000'],
  ['Norway', '00000000000000e5b95c7200000000000000006700d20700000000000000000000002f01d2070000000000000000000000'],
  ['Poland', '01000000000000f5625c720000000000000000c200d10700000000000000000000009b00d1070000000000000000000000'],
  ['Portugal', '01000000000000bbba5c720000000000000000ed00d10700000000000000000000009e00d1070000000000000000000000'],
  ['Russia', '000000000000001c795c7200000000000000005100d20700000000000000000000003901d2070000000000000000000000'],
  ['Scotland', '0100000000000013be5c720000000000000000d700d10700000000000000000000008f00d1070000000000000000000000'],
  ['South Korea', '00000000000000d4895c7200000000000000005200d20700000000000000000000004801d2070000000000000000000000'],
  ['Spain', '0100000000000026bb5c720000000000000000f400d1070000000000000000000000a400d1070000000000000000000000'],
  ['Sweden', '00000000000000fcbb5c7200000000000000006000d20700000000000000000000002a01d2070000000000000000000000'],
  ['Turkey', '0100000000000001725c720000000000000000d800d10700000000000000000000008c00d1070000000000000000000000'],
  ['United States', '000000000000000000000000000000000000005100d20700000000000000000000000500d2070000000000000000000000'],
  ['Wales', '0100000000000046785c720000000000000000e500d10700000000000000000000007d00d1070000000000000000000000'],
];
const SEASON_BYTES = SEASON_ROWS.map(([, hex]) => { const b: number[] = []; for (let i = 0; i + 1 < hex.length; i += 2) b.push(parseInt(hex.slice(i, i + 2), 16)); return b; });
const OCEANIA = new Set(['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea', 'Samoa', 'American Samoa', 'Tonga', 'Vanuatu', 'Tahiti', 'Solomon Islands', 'New Caledonia', 'Cook Islands']);

/** ageCm(dob, date) uden midlertidige strenge (samme regel: årene, minus 1 når fødselsdatoens dag i året er større end datoens) */
const DIGITS = [0, 1, 2, 3, 5, 6, 8, 9];
function ageFast(dob: string, dy: number, dmd: number, date: string): number {
  if (dob.length < 10) return ageCm(dob, date);
  // (hukommelse 6/12) uden lukning pr. kald (~50 MB pr. 3 dage, Maximum)
  for (let k = 0; k < DIGITS.length; k++) { const d = dob.charCodeAt(DIGITS[k]) - 48; if (!(d >= 0 && d <= 9)) return ageCm(dob, date); }
  const y = dob.charCodeAt(0) * 1000 + dob.charCodeAt(1) * 100 + dob.charCodeAt(2) * 10 + dob.charCodeAt(3) - 48 * 1111;
  const md = dob.charCodeAt(5) * 1000 + dob.charCodeAt(6) * 100 + dob.charCodeAt(8) * 10 + dob.charCodeAt(9) - 48 * 1111;
  // staff +0x18 = ageCm (0x53ab90: dagen i året, ikke måned/dag) – som posten, der skrives (aa1e1662); ellers opdages en ændret alder ikke
  return doyMd(y, md) > doyMd(dy, dmd) ? dy - y - 1 : dy - y;
}
const CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const doyMd = (y: number, md: number) => { const mo = Math.trunc(md / 100); return CUM[mo - 1] + (md % 100) - 1 + (mo > 2 ? leap(y) : 0); };
const leap = (y: number) => (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
/** dagen i året og året for en ISO-dato (gemt pr. streng) – som cmWageGame/cmContractGame isoDay */
const ISO_D = new Map<string, number>(), ISO_Y = new Map<string, number>();
function isoD(iso: string): number {
  let d = ISO_D.get(iso);
  if (d === undefined) {
    const y = +iso.slice(0, 4);
    d = Math.round((Date.parse(iso.slice(0, 10) + 'T00:00:00Z') - Date.UTC(y, 0, 1)) / 86400000);
    if (ISO_D.size > 200000) { ISO_D.clear(); ISO_Y.clear(); }
    ISO_D.set(iso, d); ISO_Y.set(iso, y);
  }
  return d;
}
const isoY = (iso: string) => { isoD(iso); return ISO_Y.get(iso)!; };
const ATTR_IX = new Map<string, number>(ATTRS.map((k, i) => [k, i]));
const IX = (k: string) => ATTR_IX.get(k) ?? -1;
const A_ADA = IX('adaptability'), A_SPO = IX('sportsmanship'), A_TEM = IX('temperament');
const A_AMB = IX('ambition'), A_DET = IX('determination'), A_LOY = IX('loyalty'), A_PRE = IX('pressure'), A_PRO = IX('professionalism');
const attrI = (p: Player, ix: number) => Math.round(p.attrs[ix] || 10);

/** spillerposten +0x16..+0x45 og +4 (playerRecordInto) gemt pr. spiller: genbruges, når inddataene (alle felter, playerRecordInto læser – moralen
 *  afrundet som den skrives) er de samme. `ver` skifter, når posten regnes igen (fingeraftrykket nedenfor sammenligner det). */
interface RecMemo { key: Float64Array; n: number; rec: Uint8Array; ver: number }
const REC_MEMO = new WeakMap<Player, RecMemo>();
const REC_SCRATCH: number[] = new Array(0x46).fill(0);
let recVer = 0;
/** udefineret i et fingeraftryk (NaN kan ikke sammenlignes) */
const UND = -1.2345e300;
const num = (v: number | undefined | null) => (v === undefined || v === null ? UND : v);
let RK = new Float64Array(256);
function recOf(p: Player): RecMemo {
  const rp = p.cmRepMem ?? p.cmRep, pos = p.pos, side = p.side, ci = p.cmInt, at = p.attrs;
  const need = 24 + pos.length + (ci ? ci.length : 0) + at.length;
  if (RK.length < need) RK = new Float64Array(need * 2);
  const k = RK;
  let n = 0;
  k[n++] = num(p.number); k[n++] = p.ca; k[n++] = p.pa;
  if (rp) { k[n++] = 1; k[n++] = rp[0]; k[n++] = rp[1]; k[n++] = rp[2]; } else { k[n++] = 0; k[n++] = p.rep; }
  k[n++] = num(side[0]); k[n++] = num(side[1]); k[n++] = num(side[2]); k[n++] = num(p.cmFree);
  k[n++] = num(p.feet?.[0]); k[n++] = num(p.feet?.[1]); k[n++] = p.foot === 'L' ? 1 : p.foot === 'R' ? 2 : p.foot === 'B' ? 3 : 0;
  k[n++] = Math.round(p.morale ?? 10);                                     // (b(0x45, morale) = Math.round – moralen glider hver dag)
  k[n++] = pos.length; for (let i = 0; i < pos.length; i++) k[n++] = num(pos[i]);
  if (ci) { k[n++] = ci.length; for (let i = 0; i < ci.length; i++) k[n++] = num(ci[i]); } else k[n++] = -1;
  k[n++] = at.length; for (let i = 0; i < at.length; i++) k[n++] = num(at[i]);
  const e = REC_MEMO.get(p);
  if (e && e.n === n) {
    const o = e.key;
    let i = 0;
    while (i < n && o[i] === k[i]) i++;
    if (i === n) return e;
  }
  const r = playerRecordInto(p, REC_SCRATCH), rec = new Uint8Array(0x46);
  for (let i = 0; i < 0x46; i++) rec[i] = r[i] & 0xff;
  const m: RecMemo = { key: k.slice(0, n), n, rec, ver: ++recVer };
  REC_MEMO.set(p, m);
  return m;
}

/** (cmContractGame.ts valueOf) */
function valueOf(g: GameState, p: Player | undefined, clubId: number): number {
  const club = g.clubs[clubId];
  if (!p) return 0;
  if (!club?.vc || !p.cmRep) return Math.round((p.value ?? 0) * cmGbp(g, clubId));
  return Math.trunc(formulaValueGbp({ pa: p.pa, age: ageOn(p.dob, g.date), pos: p.pos, attrs: p.attrs, rep: p.cmRep, caps: p.caps ?? 0, staffId: p.id, clubId, vc: club.vc }));
}


// ---------------------------------------------------------------- personerne (spillerne) – den varige del
// Spillernes poster (personposten 0x6e, rækken +0/+4, spillerposten, kontrakten, præferenceposten) afhænger kun af spilleren selv, hans id, hans
// klub og præferencepostens nummer – ikke af andre poster (adresserne er faste: klub, land, personer efter id). De ligger i en varig hukommelse
// pr. spil (Base.P), som kun opdateres for de spillere, hvis inddata (fingeraftrykket – alt, posterne skrives af) er ændret siden i går; dagens
// hukommelse er en kopi ved første brug af hver side (SparseMem `miss`), hvor resten (klubberne, staben, landene, globalerne) skrives som før.

type StaffOfId = { get(x: number): number | undefined };
/** (hastighed) spillets id → tal (i stedet for en Map): id'er < 2^18 i typede tabeller (databasens id'er går til ~133.000), resten i en Map */
const PID_N = 1 << 18;
class PidMap {
  private v = new Int32Array(PID_N); private e = new Uint8Array(PID_N); private big = new Map<number, number>();
  set(x: number, v: number): void { if (x >= 0 && x < PID_N) { this.v[x] = v; this.e[x] = 1; } else this.big.set(x, v); }
  get(x: number): number | undefined { return x >= 0 && x < PID_N ? (this.e[x] ? this.v[x] : undefined) : this.big.get(x); }
  has(x: number): boolean { return this.get(x) !== undefined; }
}
interface Ent { p: Player; id: number; cid: number; hasK: boolean; pref: number; /** en udlejet: moderklubben (hovedkontraktens +4) */ home?: number;
  /** Den post fpInto netop har kontrolleret i denne opbygning. */
  rec?: Uint8Array;
  /** pensioneret, venter på regen'en (CmRegenQ.p): +0x3d = 16, staffState +0xb & 0xef | 0x20 */ ret?: 1 }
/** (hastighed) id → værdi i et array (personernes id'er er tætte, < ~200.000) i stedet for en Map */
class IdMap<T> {
  private a: (T | undefined)[] = [];
  size = 0;
  get(k: number): T | undefined { return this.a[k]; }
  set(k: number, v: T): void { if (this.a[k] === undefined) this.size++; this.a[k] = v; }
  delete(k: number): void { if (this.a[k] !== undefined) { this.a[k] = undefined; this.size--; } }
  keys(): number[] { const out: number[] = []; for (let i = 0; i < this.a.length; i++) if (this.a[i] !== undefined) out.push(i); return out; }
}
interface Base { P: SparseMem; fp: IdMap<Float64Array>; fs: IdMap<(string | undefined)[]>; fpPref: IdMap<unknown[]>; prefs: IdMap<number[]>; prefMax: number; /** (order) klubtabellen, posterne er skrevet med */ ordSig?: string }
const BASES = new WeakMap<GameState, Base>(), BASES_ORD = new WeakMap<GameState, Base>();
const ENV = typeof process !== 'undefined' ? process.env ?? {} : {};
/** målinger: personer i alt, skrevet igen, hele genopbygninger */
export const SLMEM_STATS = { persons: 0, rewritten: 0, prefOnly: 0, builds: 0, stale: 0, deferredWritten: 0, copied: 0 };
/** målinger (ms): id'erne, den varige del, dagens personer/klubber, buildWantMem's felter */
export const SLMEM_T = { i: 0, p: 0, b: 0, c: 0 };
const tnow = () => (typeof performance !== 'undefined' ? performance.now() : 0);
/** kontrollen (scripts/cm-sl-stalecheck.ts): de udskudte id'er, der endnu ikke er skrevet i dag (`ids` sættes af kontrollen), og om refreshClub skriver */
export const SLMEM_DEFER: { ids: Set<number> | null; inRefresh: boolean } = { ids: null, inRefresh: false };
/** fejlsøgning (CM_SL_FPDEBUG=1): hvilket felt i fingeraftrykket der oftest ændres */
export const FPDBG: Record<string, number> | null = ENV.CM_SL_FPDEBUG === '1' ? {} : null;
/** dagens hukommelse → den varige under den (kontrollen: slMemPages) */
const UNDER = new WeakMap<SparseMem, SparseMem>();
/** alle sider, som dagens hukommelse ser dem (dens egne, ellers den varige hukommelses) */
export function slMemPages(m: SparseMem): Map<number, Uint8Array> {
  const out = new Map(UNDER.get(m)?.pageList() ?? []);
  for (const [k, v] of m.pageList()) out.set(k, v);
  return out;
}
/** glem den varige hukommelse (fx efter en kontrol) */
export function resetSlBase(g: GameState): void { BASES.delete(g); BASES_ORD.delete(g); }
/** (hukommelse, 15/12) modulets kladdefelter (CIX/NAT24 er lukninger fra buildSlWantMem og holdt dens kontekst – hele dagens sider ~54 MB – i live
 *  via klassernes modulkontekst) sættes tilbage; alle sættes igen af næste opbygning (som efter et gem + indlæsning) */
export function resetSlScratch(): void { CIX = (cid) => cid; NAT24 = new Map(); }

let FP = new Float64Array(256);
const recAdr = (id: number) => PREC0 + 0x50 * (id % 0x200000);
/** spiller-id → landsholdets klubindeks (staff +0x24) for dagens opbygning (buildSlWantMem) */
let NAT24 = new Map<number, number>();
/** (mediekæden, `order`) klubbens indeks i hukommelsens klubtabel for dagens opbygning (uden `order` spillets id) – sat af buildSlWantMem og af
 *  dens lukninger (addGenerated, refreshClub), før de skriver poster */
let CIX: (cid: number) => number = (cid) => cid;
/** (6/12, iPhone dræbt mellem to Continue-dage) gbpOf/CIX lever i modulet til næste opbygning: som lukninger inde i buildSlWantMem delte de
 *  funktionens kontekst og holdt dermed hele den sidst byggede hukommelse (SparseMem + sider, ~170 MB på 2026/27) i live efter resetSlBase.
 *  Bygget her fanger de kun det, de selv bruger – samme værdier. */
const gbpFor = (g: GameState) => (cid: number | undefined) => cmGbp(g, cid);
function ixFor(ordIx: Map<number, number> | null, nOrd: number): (cid: number) => number {
  if (!ordIx) return (cid) => cid;
  let extra = 0;
  return (cid) => {
    let i = ordIx.get(cid);
    if (i === undefined) { i = nOrd + extra++; ordIx.set(cid, i); }
    return i;
  };
}
const natA = (n: number | undefined, nNat: number) => (n === undefined || n < 0 || n >= nNat ? 0 : NAT0 + 0x200 * n);

/** fingeraftrykket for én post (alt, writeRec/writeWant læser, undtagen præferenceposten): tallene i `o` fra `at` (giver den nye længde),
 *  datoerne (strenge, 6 pr. post) i `ss` fra `si` */
function fpInto(o: Float64Array, at: number, ss: (string | undefined)[], si: number, e: Ent, date: string, dy: number, dmd: number): number {
  const p = e.p, ct = p.contract, rp = p.cmRepMem ?? p.cmRep, cc = p.cmContract, A = p.attrs;
  ss[si] = p.dob; ss[si + 1] = p.cmJoined; ss[si + 2] = ct?.cmStart ?? p.joined; ss[si + 3] = ct?.expires;
  o[at++] = e.id; o[at++] = e.cid; o[at++] = e.hasK ? 1 : 0;
  ss[si + 4] = e.home !== undefined ? p.loan?.until : undefined;
  // staff +0x3e for de klubløse (staffJoined: Player.cmFreeSince – cmRetire.ts sætter den først, når han er blevet klubløs, uden at andet i posten skifter)
  ss[si + 5] = p.club ? undefined : p.cmFreeSince;
  o[at++] = e.home ?? -1; o[at++] = e.home !== undefined ? p.loan?.share ?? 0 : 0;
  o[at++] = ageFast(p.dob, dy, dmd, date); o[at++] = num(p.nation); o[at++] = num(p.caps);
  o[at++] = num(A[A_AMB]); o[at++] = num(A[A_DET]); o[at++] = num(A[A_LOY]); o[at++] = num(A[A_PRE]); o[at++] = num(A[A_PRO]);
  o[at++] = num(A[A_ADA]); o[at++] = num(A[A_SPO]); o[at++] = num(A[A_TEM]);
  o[at++] = p.ca; o[at++] = p.pa;
  if (rp) { o[at++] = 1; o[at++] = rp[0]; o[at++] = rp[1]; o[at++] = rp[2]; } else { o[at++] = 0; o[at++] = p.rep; }
  for (let i = 0; i < 7; i++) o[at++] = num(p.pos[i]);
  o[at++] = Math.round((p.value ?? 0) * gbpOf(e.cid || undefined)); o[at++] = num(p.cmNation2);
  const record = recOf(p);
  e.rec = record.rec;
  o[at++] = record.ver;
  o[at++] = p.cmRetire ? 1 : 0; o[at++] = num(p.cmStaffState); o[at++] = e.ret ? 1 : 0;
  { const h = p.cmClubHist; let x = -1; if (h) { x = h.length; for (const v of h) x = (x * 31 + v + 1) % 2147483647; } o[at++] = x; }
  o[at++] = NAT24.get(p.id) ?? 0;
  // staff +0x6d Europas tilmelding (Player.cmEuroReg – cmEuroReg.ts sætter den uden at andet i posten skifter; manglede: fra 3/8 trinvis ≠ frisk)
  // og lejekontraktens +0x35 (writeLoanContract: 7, når lejen er afsluttet – Loan.ended)
  o[at++] = num(p.cmEuroReg); o[at++] = e.home !== undefined && p.loan?.ended ? 1 : 0;
  if (ct) {
    o[at++] = 1; o[at++] = ct.wage; o[at++] = ct.partTime ? 1 : 0; o[at++] = num(ct.cmClauseFee);
    // kontraktens type +0x35 og +0x49 (writeRec) – CONTRACT_MANAGER 0x4c7ac0 sætter dem uden at andet i posten skifter (manglede: trinvis ≠ frisk)
    o[at++] = num(ct.cmType); o[at++] = ct.cmB49 ? 1 : 0;
    const b = ct.cmBonusGbp; if (b) { o[at++] = 3; o[at++] = num(b[0]); o[at++] = num(b[1]); o[at++] = num(b[2]); } else o[at++] = -1;
    const cl = ct.cmClauses; if (cl) { o[at++] = cl.length; for (let i = 0; i < cl.length; i++) o[at++] = num(cl[i]); } else o[at++] = -1;
  } else o[at++] = 0;
  if (cc) { o[at++] = 1; o[at++] = num(cc.b45); o[at++] = num(cc.b4f); o[at++] = num(cc.b3d); o[at++] = num(cc.b3e); o[at++] = num(cc.b3f); o[at++] = num(cc.b44); o[at++] = num(cc.b4e); } else o[at++] = 0;
  const lk = e.home !== undefined ? p.loan?.cmK : undefined;   // lejekontrakten (writeLoanContract)
  if (lk) { o[at++] = 1; o[at++] = lk.b3d; o[at++] = lk.b3e; o[at++] = lk.b3f; o[at++] = lk.b44; o[at++] = lk.b45; o[at++] = lk.b4e; o[at++] = lk.b4f; } else o[at++] = 0;
  return at;
}
/** fingeraftrykket for præferenceposten (nummeret, Player.cmRel og de personposter, den peger på) */
function fpPref(o: unknown[], at: number, e: Ent, staffOfId: StaffOfId): number {
  o[at++] = e.pref;
  const rel = e.pref >= 0 ? e.p.cmRel! : null;
  if (rel) { o[at++] = rel.length; for (let i = 0; i < rel.length; i++) { o[at++] = rel[i]; if (i >= 6 && rel[i]) o[at++] = staffOfId.get(rel[i]); } }
  return at;
}

/** én spillers poster (buildWageMem playerRec + contract, buildWantMem's personløkke) i `m` – i originalens rækkefølge */
/** en Date-post (dag s16, år s16, skudår s32) – schema.ts 'date' */
function wrDate(m: SparseMem, a: number, d: number, y: number): void { m.w16(a, d); m.w16(a + 2, y); m.w32(a + 4, leap(y)); }
function writeRec(m: SparseMem, e: Ent, date: string, nNat: number): void {
  const p = e.p, id = e.id, cid = e.cid;
  const st = STAFF0 + STAFF.size * id, pr = recAdr(id);
  m.w32(st + STAFF.id, id); rowNoContract(m, id);
  // rækken +0xa: indkøringsbyten (Player.cmStaffState – 0x828110/0x5ce2d0/0x62c680 …); 0x735870/0x736c00 (medierne) læser den
  m.w8(ROWS0 + ROW.size * id + ROW.staffState, (p.cmStaffState ?? 0) & 0xff);
  // rækken +0xe..+0x26: klubhistorikken (Player.cmClubHist – 0x8c9720 @0x8ca00d, cmPlayerData.ts cmClubHistPush), ældste først, højrestillet
  { const h = p.cmClubHist; if (h) for (let i = 0, k = h.length / 2; i < k; i++) { const r = ROWS0 + ROW.size * id + 0xe + 5 * (5 - k + i); m.w32(r, CIX(h[2 * i])); m.w8(r + 4, h[2 * i + 1]); } }
  // staffState +0xb bit 0x10 (0x7a7eb0 ≠ 0: pensioneringen er meldt – Player.cmRetire, cmRetire.ts); de nederste 4 bit er ønskelisternes tæller.
  // Uden den afviste 0x846920's (rb & 0x30) == 0x10 (rj 6) aldrig en meldt spiller: computerklubberne hentede ham (mest Bosman i juni), og
  // 0x7a59e0 aflyste pensionen (nyt klubskifte < 210 dage) – K7n #5: 33+ med lav CA gik for sjældent på pension
  const rb = ROWS0 + ROW.size * id + ROW.slFlags;
  m.w8(rb, (m.u8(rb) & 0xcf) | (e.ret ? 0x20 : p.cmRetire ? 0x10 : 0));
  m.w8(st + STAFF.age, ageCm(p.dob, date));
  m.w32(st + STAFF.nation, natA(p.nation, nNat));
  m.w8(st + STAFF.caps, Math.min(255, p.caps ?? 0));
  m.w8(st + 0x6d, (p.cmEuroReg ?? 0) & 0xff);   // +0x6d: Europas tilmelding (cmEuroReg.ts)
  { const n24 = NAT24.get(p.id); m.w32(st + STAFF.intClub, n24 !== undefined ? (CLUB0 + CLUB.size * n24) >>> 0 : 0); }
  m.w32(st + STAFF.club, cid ? CLUB0 + CLUB.size * CIX(cid) : 0);
  m.w8(st + STAFF.job, e.ret ? 0x10 : 0xb);
  // staff +0x3e: for de klubløse datoen, han blev klubløs (0x53c190 – Player.cmFreeSince, cmRetire.ts)
  const j = staffJoined(p);
  if (j) { m.w16(st + STAFF.joined, isoD(j)); m.w16(st + STAFF.joined + 2, isoY(j)); }
  m.w8(st + STAFF.ambition, attrI(p, A_AMB)); m.w8(st + STAFF.determination, attrI(p, A_DET)); m.w8(st + STAFF.loyalty, attrI(p, A_LOY)); m.w8(st + STAFF.pressure, attrI(p, A_PRE));
  // +0x56 Adaptability, +0x5c Sportsmanship, +0x5d Temperament (spillets attrs – før 0 i billedet): 0x846920 (ønskelisterne @0x8482e9,
  // cmPlayerWill.ts) og medierne 0x735870 (+0x5c/+0x5d)/0x5470d0 (+0x5d) læser dem fra billedet
  m.w8(st + STAFF.adaptability, attrI(p, A_ADA)); m.w8(st + STAFF.sportsmanship, attrI(p, A_SPO)); m.w8(st + STAFF.temperament, attrI(p, A_TEM));
  m.w32(st + STAFF.player, pr);
  const rep = p.cmRepMem ?? p.cmRep;
  m.w16(pr + PLAYER.ca, p.ca); m.w16(pr + PLAYER.pa, p.pa);
  if (rep) { m.w16(pr + PLAYER.repCurrent, Math.round(rep[0] * 50)); m.w16(pr + PLAYER.repHome, Math.round(rep[1] * 50)); m.w16(pr + PLAYER.repWorld, Math.round(rep[2] * 50)); }
  else { const v = Math.round(p.rep * 2 * 50); m.w16(pr + PLAYER.repCurrent, v); m.w16(pr + PLAYER.repHome, v); m.w16(pr + PLAYER.repWorld, v); }
  for (let i = 0; i < 7; i++) m.w8(pr + PLAYER.posGk + i, p.pos[i] ?? 1);
  m.w32(st + STAFF.value, Math.round((p.value ?? 0) * gbpOf(e.cid || undefined)));
  // (en udskudt spiller – refreshClub – kan have mistet kontrakten i løbet af dagen: fritstillet eller solgt før klubbens tur; sæsonen 16/11 gik ned her)
  if (e.hasK && p.contract) {
    const k = K0 + CONTRACT.size * id, kc = e.home ?? cid;
    m.w32(ROWS0 + ROW.size * id + ROW.contract, id); m.w32(ROWS0 + ROW.size * id + ROW.loan, -1);
    // kontraktens +0 = personens id (staff +0) – 0x84b6f0 (build_bid 0x8e636b), 0x8d0780/0x8d0a70 m.fl. finder personen ud fra kontrakten (før: 0 → person 0)
    m.w32(k + CONTRACT.staffId, id);
    m.w32(k + CONTRACT.clubId, CIX(kc)); m.w32(k + CONTRACT.wage, Math.round(p.contract.wage * gbpOf(kc)));
    m.w8(k + CONTRACT.type, p.contract?.partTime ? 0x80 : 0); m.w32(k + CONTRACT.b45, p.cmContract?.b45 ?? 0); m.w8(k + CONTRACT.b4f, p.cmContract?.b4f ?? 0);
    if (e.home !== undefined) writeLoanContract(m, id, p, gbpOf(kc), CIX);   // (cmWageGame.ts writeLoanContract – den udlejede som i originalen)
  }
}
function writeWant(m: SparseMem, e: Ent, staffOfId: StaffOfId, nNat: number): void {
  const p = e.p, id = e.id, st = STAFF0 + STAFF.size * id;
  if (p.dob) wrDate(m, st + STAFF.dob, isoD(p.dob), isoY(p.dob));
  if (p.cmNation2 !== undefined && p.cmNation2 >= 0) m.w32(st + STAFF.nation2, natA(p.cmNation2, nNat));
  const ct = p.contract;
  if (ct?.expires) wrDate(m, st + STAFF.contractEnd, isoD(ct.expires), isoY(ct.expires));
  m.w8(st + STAFF.professionalism, attrI(p, A_PRO));
  writePref(m, e, staffOfId);
  // Uden fingeraftryk (moveBase) slås posten først op her. Udskudte spillere får et nyt fpInto inden skrivning.
  const rec = e.rec ?? recOf(p).rec, pr = recAdr(id);
  const pg = m.page(pr >>> 12)!, po = pr & 0xfff;
  if (po + 0x46 <= 0x1000) { pg[po + 4] = rec[4]; for (let o = 0x16; o < 0x46; o++) pg[po + o] = rec[o]; }
  else { m.w8(pr + 4, rec[4]); for (let o = 0x16; o < 0x46; o++) m.w8(pr + o, rec[o]); }
  if (e.hasK && ct) {
    const k = K0 + CONTRACT.size * id;
    const b = ct.cmBonusGbp ?? [-1, -1, -1];
    for (let i = 0; i < 3; i++) m.w32(k + CONTRACT.bonus + 4 * i, b[i]);
    const cl = ct.cmClauses ?? [0, 0, 0, 0, 0];
    for (let i = 0; i < cl.length; i++) m.w8(k + CONTRACT.clauses + i, cl[i]);
    m.w32(k + CONTRACT.clauseFee, Math.round((ct.cmClauseFee ?? 0) * gbpOf(e.cid || undefined)));
    // +0x25: kontraktens START (0x85e960's fremrykkede år / forlængelsen – Contract.cmStart, som cmContractGame.ts), ellers ankomsten.
    // Før stod ankomsten, så 0x868210's FIFA-periode (3 år under 28) var udløbet for langt flere unge: engelske u24 med udløb 30/6-02
    // ubeskyttede pr. 1/1-02 360 (oraklet 39, cmStart 10) → build_bid gav forkontrakttilbuddene kompensation 0x8d0780 (n4k$ 18/5 ~90 mod 22).
    const j = ct.cmStart ?? p.joined ?? p.cmJoined;
    if (j) wrDate(m, k + CONTRACT.start, isoD(j), isoY(j));
    wrDate(m, k + CONTRACT.end, isoD(ct.expires), isoY(ct.expires));
    // +0x35: kontraktens type (& 0x3f) – Contract.cmType (CONTRACT_MANAGER 0x4c7ac0: 1 = udløbet, bliver i klubben; 5 = prøve), ellers 2.
    // 0x846920 @0x846aab (type 5 → ingen klub), 0x83f3a0 @0x83fc00 (kun type 2 → 0x85fa00) og @0x840b74, 0x84b6f0 (udløbsbåndet kun type 2)
    // læser den; før stod den altid 2 her.
    m.w8(k + CONTRACT.type, (ct.cmType ?? 2) | (ct.partTime ? 0x80 : 0));
    // +0x49: fri efter kontraktens udløb (Bosman – sat af 0x4c7ac0 @0x4c8a4d/0x4c9b15, cmContractManager.ts → Contract.cmB49).
    // 0x846920 (@0x846ca8: restdage-leddet 0x846d2a) og 0x83f3a0's pris/sælger læser den; før stod den altid 0 her.
    m.w8(k + CONTRACT.bosman, ct.cmB49 ? 1 : 0);
    const cc = p.cmContract;
    if (cc) { m.w8(k + CONTRACT.b3d, cc.b3d); m.w8(k + CONTRACT.b3e, cc.b3e); m.w8(k + CONTRACT.b3f, cc.b3f); m.w8(k + CONTRACT.b44, cc.b44); m.w8(k + CONTRACT.b4e, cc.b4e ?? 0); }
    m.w32(k + CONTRACT.b4a, -1);
  }
}
/** præferenceposten (PREF0 + 0x40 · nummer) og personpostens +0x65 */
function writePref(m: SparseMem, e: Ent, staffOfId: StaffOfId): void {
  if (e.pref < 0) return;
  const rel = e.p.cmRel!, pr = PREF0 + PREF.size * e.pref;
  for (let k = 0; k < rel.length; k++) {
    const x = rel[k];
    if (!x) continue;
    m.w32(pr + PREF.favClubs + 4 * k, k < 6 ? (CLUB0 + CLUB.size * CIX(x)) >>> 0 : staffOfId.get(x) ?? (NOBODY + x) >>> 0);
  }
  m.w32(STAFF0 + STAFF.size * e.id + STAFF.pref, pr);
}
function zeroRange(m: SparseMem, a: number, n: number): void {
  for (let i = 0; i < n; ) {
    const pg = m.page((a + i) >>> 12, false), o = (a + i) & 0xfff, k = Math.min(n - i, 0x1000 - o);
    if (pg) pg.fill(0, o, o + k);
    i += k;
  }
}
/** et ids poster nulstilles (personposten, hele rækken à 79 bytes, spillerposten, kontrakten). Hele rækken: writeRec skriver +0xa (cmStaffState),
 *  +0xb, klubhistorikken +0xe..+0x26 og klagepladserne +0x27..+0x4e (rowNoContract) – før blev kun +0..+7 nulstillet, så en spiller, der blev
 *  stabsperson (nyt id) eller mistede klubhistorikken, beholdt gårsdagens række i den varige hukommelse (buildWantMem: 0) */
function zeroId(m: SparseMem, id: number): void {
  zeroRange(m, STAFF0 + 0x6e * id, 0x6e); zeroRange(m, ROWS0 + 79 * id, 79); zeroRange(m, recAdr(id), 0x46); zeroRange(m, K0 + 80 * id, 80); zeroRange(m, K0 + 80 * (LOAN_IX + id), 80);
}

/** Som buildWantMem(g, clubs, { full: true, call, useLog }) – samme hukommelse og samme kald */
type SlWantOpts = { call?: (adr: number, a: number[]) => number | undefined; useLog?: (adr: number) => boolean;
  /** (hastighed) spillere, hvis poster ingen læser, før deres klubs trupplan eller bud kører (cmShortlistGame.ts staleOk): beholder gårsdagens
   *  poster (når id, klub og kontrakt er de samme), indtil `refreshClub(klub)` skriver dem (WantMem.refreshClub) */
  stale?: (p: Player, cid: number) => boolean;
  /** (hukommelse, 25/11 – ønskelisternes portioner ved spilstarten) dagens hukommelse overtager den varige hukommelses side ved første skrivning i
   *  stedet for at kopiere den: den varige læses kun for de sider, dagens ikke har, og bruges ikke igen (kalderen nulstiller den – resetSlBase) */
  moveBase?: boolean;
  /** (mediekæden, cmMediaGame.ts) originalens klubtabel som cmWageGame.ts buildWageMem's `order`: klubberne fortløbende i databasens rækkefølge,
   *  landsholdene ([0xae2350] · 2) bagefter. Egen varig hukommelse (BASES_ORD); staff +0x24 skrives ikke (som buildWageMem – writeIntlMem gør det) */
  order?: number[] };
export type SlWantMemT = WantMem & { refreshClub?: (cid: number, pids?: Set<number>) => number[]; deferredPids?: { has(pid: number): boolean }; pidStaff?: (pid: number) => number | undefined; staffMemId?: (sid: number) => number | undefined; slState?: () => SlWantState; slRestore?: (s: SlWantState) => void };
/** Som buildSlWantMemGen, kørt til ende (UI/andre faser) */
export function buildSlWantMem(g: GameState, clubs: Iterable<number>, opts: SlWantOpts = {}): SlWantMemT { return drain(buildSlWantMemGen(g, clubs, opts)); }
/** (13/12, dagens første dag på langsomme computere) buildSlWantMem som en dags generator: yield i de store løkker (klubberne, personerne) – samme hukommelse, samme rækkefølge */
export function* buildSlWantMemGen(g: GameState, clubs: Iterable<number>, opts: SlWantOpts = {}): DayGen<SlWantMemT> {
  let tq = tnow();
  gbpOf = gbpFor(g);
  const incr = ENV.CM_SL_INCR !== '0';
  const order = opts.order, BS = order ? BASES_ORD : BASES;
  const date = g.date;
  const dYear = Number(date.slice(0, 4)), dMd = Number(date.slice(5, 7)) * 100 + Number(date.slice(8, 10));
  const nNat = g.nations.length;
  // staff +0x24 = landsholdets klub (0x7757d0 ved udtagelsen; oraklet 12/1-03: ~430 af 877 udenlandske kandidater) – som cmMediaGame.ts writeIntlMem:
  // dagens trupper (g.intl.cmSq), ældste først; A/'B' → A-holdet (klub maxClub + 1 + land), U21 → maxClub + 1 + lande + land. Læses af 0x84b180
  // (uden landskampe +0x22 og uden +0x24 → 0 uden 0x8c7950)
  const nat24 = NAT24 = new Map();
  // (order) klubindekset som buildWageMem's clubIdx: de ukendte klubber efter tabellen, i den rækkefølge de ses
  const ordIx = order ? new Map(order.map((cid, i) => [cid, i])) : null;
  const nOrd = order ? order.length + 2 * nNat : 0;
  const ix = CIX = ixFor(ordIx, nOrd);
  if (!order) { let mc = 0; for (const id of Object.keys(g.clubs)) if (+id > mc) mc = +id; for (const [k, v] of natSquadClubs(g, mc, nNat)) nat24.set(k, v); }
  const clubIds = [...new Set(clubs)].filter((id) => g.clubs[id]);
  const sc = scanOf(g);
  // ---------------------------------------------------------------- id'erne (som buildWageMem: truppernes spillere, formanden, staben pr. klub; de klubløse; menneskets manager)
  const memId = new Map<Player, number>();
  let next = sc.maxId + 1;
  const regenBySid = new Map<number, Player>();   // (installMemIdf: regens' brøk = pladsens nummer, Player.cmMemId – som buildWageMem)
  const pid = (p: Player) => { if (!p.regen && p.id < 1_000_000) return p.id; let v = memId.get(p); if (v === undefined) { v = next++; memId.set(p, v); if (p.regen) regenBySid.set(v, p); } return v; };
  const ents: Ent[] = [];
  const loanEnt = new Set<number>();
  const npM = npStaffMap(g), entIds = new Set<number>(), clubPlay = new Set<number>();
  const squads = new Map<number, number[]>(), chairs = new Map<number, number>(), staffIds = new Map<number, [Staff, number][]>();
  let tk = 0;
  for (const cid of clubIds) {
    if ((++tk & 63) === 0) { dayTick(); yield; }
    // (squad(cid) uden udlejede, så de udlejede fra klubben – uden de mellemliggende lister)
    const sts: number[] = [];
    const add = (p: Player) => {
      if (sts.length >= 50 || p.virtual) return;
      const id = pid(p);
      entIds.add(p.id);
      sts.push(STAFF0 + 0x6e * id);
      // en udlejet står i begge klubbers trupliste, men har én post: +0x39 = lejeklubben, hovedkontrakten hos moderklubben (cmWageGame.ts)
      if (p.loan) { if (!loanEnt.has(p.id)) { loanEnt.add(p.id); ents.push({ p, id, cid: p.club, hasK: !!p.contract, pref: -1, home: p.loan.from }); } return; }
      ents.push({ p, id, cid, hasK: !!p.contract, pref: -1 });
    };
    for (const x of squadIds(cid)) { const p = g.players[x]; if (p && p.club === cid) add(p); }
    for (const p of sc.loanedOut.get(cid) ?? []) add(p);
    squads.set(cid, sts);
    if (g.cmFin?.[cid]?.chair) chairs.set(cid, next++);
    const ss: [Staff, number][] = [];
    // de spillende managere/trænere ved klubben (clubPlayingPlayer) har ingen egen person: spillerens post (oraklet 229-2001: klubbens +0xcf = spillerens post)
    for (const s of sc.staffOf.get(cid) ?? []) { const pl = clubPlayingPlayer(g, s, npM); if (pl && entIds.has(pl.id)) { clubPlay.add(s.id); ss.push([s, pl.id]); } else ss.push([s, next++]); }
    staffIds.set(cid, ss);
  }
  // de klubløse ikke-spillere i originalens hukommelse (0x524d70: Staff.cmMem – databasens ledige, cmExtra med en klub uden for spillets stab,
  // de fyrede): originalens staff-tabel har deres personpost med ikke-spillerpost +0x69, så 0x839e60 sætter dem på positionsliste 15
  // (oraklet 229/264-2001: 2224 poster mod spillets 1644 – ~470 af dem; exact-posmem 13/12)
  // – undtagen de spillende (staffX job 11/13/15: databasens spiller med ikke-spillerpost, npStaffOf): i originalen er de ÉN person, spillerposten har
  // også +0x69 og databasens job +0x3d (oraklet 229/264-2001: 116 spillere på liste 15 under spillerens id, fx Kevin Jobling/Telford; hos os en
  // ekstra person uden spillerpost – exact-posmem2 13/12). De skrives på spillerens post nedenfor (playStaff), når spilleren er i hukommelsen.
  const freeStaff: [Staff, number][] = [], playStaff: [Staff, number][] = [];
  const inEnts = entIds;
  for (const s of Object.values(g.staff)) if (!s.club && s.cmMem === true && s.cmNp) {
    const p = s.cmId !== undefined ? g.players[s.cmId] : undefined;
    if (p && !p.regen && p.id < 1_000_000 && npStaffOf(g, p, npM) === s && (inEnts.has(p.id) || (!p.club && !p.virtual && !p.loan))) playStaff.push([s, p.id]);
    else freeStaff.push([s, next++]);
  }
  staffIds.set(-1, freeStaff);
  for (const p of Object.values(g.players)) {
    if (p.club || p.virtual || p.loan) continue;
    ents.push({ p, id: pid(p), cid: 0, hasK: false, pref: -1 });
  }
  // de pensionerede spillere i regen-køen (0x7a6397–0x7a64e2): personposten bliver, til regen'en (0x7abac0) tager pladsen – klubløs, uden
  // kontrakt, +0x3d = 16, staffState +0xb bit 0x20 (cmRegen.ts CmRegenQ.p). (Et id over spillernes højeste ville støde på stabens numre – sprunget over.)
  for (const q of g.cmRegenQ ?? []) {
    const p = q.p;
    if (!p || q.st || g.players[p.id] === p || (!p.regen && p.id < 1_000_000 && p.id > sc.maxId)) continue;
    ents.push({ p, id: pid(p), cid: 0, hasK: false, pref: -1, ret: 1 });
  }
  const count = next + 16;
  let prefN = 0;
  for (const e of ents) { const rel = e.p.cmRel; if (rel && rel.some((x) => x)) e.pref = prefN++; }
  // (W.players: spillets spillere – de pensionerede i regen-køen har kun personposten; pidStaff/staffOfId kender dem)
  const players: [Player, number][] = [];
  for (const e of ents) if (!e.ret) players.push([e.p, STAFF0 + 0x6e * e.id]);
  // (order) de ukendte klubber (ikke i tabellen) får numre efter tabellen i den rækkefølge, buildWantMem ser dem: lejekontrakternes moderklub,
  // rivalerne (klub +0xb3), præferenceposternes klubber – på forhånd, så de varige poster (præferencerne) har de samme numre hver dag
  if (order) {
    for (const e of ents) if (e.home !== undefined) ix(e.home);
    for (const cid of clubIds) for (const r of g.cmCrowd?.[cid]?.slice(6, 9) ?? []) if (r >= 0) ix(r);
    for (const e of ents) if (e.pref >= 0) e.p.cmRel!.forEach((x, k) => { if (x && k < 6) ix(x); });
  }
  const ordSig = order ? order.join(',') + '|' + [...ordIx!].filter(([, v]) => v >= nOrd).map(([c]) => c).join(',') : undefined;
  let B = incr ? BS.get(g) : undefined;
  // (order) posternes klubadresser følger tabellen og de ukendte klubbers numre: en anden (en klub mere/mindre) → forfra
  if (B && B.ordSig !== ordSig) B = undefined;
  // (hastighed 28/11) en ny varig hukommelse, som dagens overtager (moveBase – spilstartens portioner: kalderen nulstiller den bagefter, resetSlBase):
  // fingeraftrykkene sammenlignes aldrig (ingen gamle) og bruges ikke af en senere opbygning – de regnes og gemmes ikke (samme sider)
  let noFp = false;
  if (!B) { B = { P: new SparseMem(), fp: new IdMap(), fs: new IdMap(), fpPref: new IdMap(), prefs: new IdMap(), prefMax: 0, ordSig }; if (incr) BS.set(g, B); SLMEM_STATS.builds++; noFp = !!opts.moveBase && ENV.CM_SL_NOFP !== '0'; }
  const P = B.P;
  // spillets id → personposten (alle spillere; de genererede i genPid); staffOfId: kun de ikke-regenererede med id < 1.000.000 (præferenceposterne)
  const byPid = new PidMap(), genPid = new Map<number, number>();
  for (const [p, st] of players) byPid.set(p.id, st);
  for (const e of ents) if (e.ret) byPid.set(e.p.id, STAFF0 + 0x6e * e.id);
  const staffOfId = { get: (x: number) => { if (x >= 1_000_000) return undefined; const st = byPid.get(x); return st === undefined || g.players[x]?.regen ? undefined : st; } };
  SLMEM_T.i += tnow() - tq; tq = tnow();
  // ---------------------------------------------------------------- den varige del: de ændrede spillere skrives igen
  // personerne efter id (i rækkefølgen, de først ses – som en Map): én post pr. id i `one`, flere i `multi` (sjældent)
  const ids: number[] = [], one: (Ent | undefined)[] = new Array(count).fill(undefined), multi = new Map<number, Ent[]>();
  for (const e of ents) {
    const o = one[e.id];
    if (!o) { one[e.id] = e; ids.push(e.id); }
    else { const l = multi.get(e.id); if (l) l.push(e); else multi.set(e.id, [o, e]); }
  }
  const ONE: Ent[] = [ents[0]];
  const scr2: unknown[] = [], strs: (string | undefined)[] = [];
  // Gem kun id'et. one/multi indeholder allerede posterne i skriverækkefølge.
  const changed: number[] = [], prefOnly: Ent[] = [];
  const same = (old: unknown[] | undefined, a: unknown[], n: number) => {
    if (!old || old.length !== n) return false;
    for (let i = 0; i < n; i++) if (!Object.is(old[i], a[i])) { if (FPDBG) FPDBG['p' + i] = (FPDBG['p' + i] ?? 0) + 1; return false; }
    return true;
  };
  const sameNum = (old: Float64Array | undefined, a: Float64Array, n: number) => {
    if (!old || old.length !== n) return false;
    for (let i = 0; i < n; i++) if (old[i] !== a[i]) { if (FPDBG) FPDBG[i] = (FPDBG[i] ?? 0) + 1; return false; }
    return true;
  };
  const sameStr = (old: (string | undefined)[] | undefined, a: (string | undefined)[], n: number) => {
    if (!old || old.length !== n) return false;
    for (let i = 0; i < n; i++) if (old[i] !== a[i]) { if (FPDBG) FPDBG['s' + i] = (FPDBG['s' + i] ?? 0) + 1; return false; }
    return true;
  };
  const zeroPrefs = (id: number) => { for (const k of B.prefs.get(id) ?? []) zeroRange(P, PREF0 + 0x40 * k, 0x40); };
  // (to trin: først nulstilles alle gamle poster – præferenceposternes numre kan skifte mellem spillere – så skrives de ændrede)
  const stale = opts.stale;
  const deferred = new Map<number, Ent[]>(), deferredPids = new PidMap();
  SLMEM_DEFER.ids?.clear();
  tk = 0;
  for (const id of ids) {
    if ((++tk & 255) === 0) { dayTick(); yield; }
    let es = multi.get(id);
    if (!es) { ONE[0] = one[id]!; es = ONE; }
    if (noFp) {
      changed.push(id);
      if (es.length === 1) { if (es[0].pref >= 0) B.prefs.set(id, [es[0].pref]); }
      else { const pr = es.filter((e) => e.pref >= 0).map((e) => e.pref); if (pr.length) B.prefs.set(id, pr); }
      continue;
    }
    let n = 0, n2 = 0, ns = 0;
    const old = B.fp.get(id), oldP = B.fpPref.get(id);
    for (const e of es) n2 = fpPref(scr2, n2, e, staffOfId);
    let sameCore: boolean;
    const e0 = es[0];
    if (stale && old && es.length === 1 && old[0] === e0.id && old[1] === e0.cid && old[2] === (e0.hasK ? 1 : 0) && e0.home === undefined && stale(e0.p, e0.cid)) {
      sameCore = true; SLMEM_STATS.stale++;
      const l = deferred.get(e0.cid); if (l) l.push(e0); else deferred.set(e0.cid, [e0]);
      deferredPids.set(e0.p.id, 1);
      SLMEM_DEFER.ids?.add(e0.id);
    }
    else {
      if (FP.length < 96 * es.length) FP = new Float64Array(192 * es.length);
      for (const e of es) { n = fpInto(FP, n, strs, ns, e, date, dYear, dMd); ns += 6; }
      sameCore = sameNum(old, FP, n) && sameStr(B.fs.get(id), strs, ns);
    }
    if (sameCore && same(oldP, scr2, n2)) continue;
    if (sameCore && es.length === 1) {
      // kun præferenceposten (nummeret skifter, når en spiller før ham får eller mister sin): posten og +0x65
      zeroPrefs(id); zeroRange(P, STAFF0 + 0x6e * id + 0x65, 4);
      prefOnly.push(es[0]);
    } else {
      if (old) { zeroId(P, id); zeroPrefs(id); }
      // (hukommelse 6/12) samme længde: den gamle tabel overskrives (kun basens egen kopi – læses kun her) i stedet for en ny pr. ændret person pr. dag
      if (old && old.length === n) old.set(FP.subarray(0, n)); else B.fp.set(id, FP.slice(0, n));
      const oldS = B.fs.get(id);
      if (oldS && oldS.length === ns) { for (let k = 0; k < ns; k++) oldS[k] = strs[k]; } else B.fs.set(id, strs.slice(0, ns));
      changed.push(id);
    }
    if (oldP && oldP.length === n2) { for (let k = 0; k < n2; k++) oldP[k] = scr2[k]; } else B.fpPref.set(id, scr2.slice(0, n2));
    if (es.length === 1) { const v = es[0].pref, op = B.prefs.get(id); if (v >= 0) { if (op?.length !== 1) B.prefs.set(id, [v]); else op[0] = v; } else B.prefs.delete(id); }
    else { const pr = es.filter((e) => e.pref >= 0).map((e) => e.pref); if (pr.length) B.prefs.set(id, pr); else B.prefs.delete(id); }
  }
  // id'er uden spiller i dag: nulstilles
  if (B.fp.size > ids.length) for (const id of B.fp.keys()) if (!(id >= 0 && id < count && one[id])) { zeroId(P, id); zeroPrefs(id); B.fp.delete(id); B.fs.delete(id); B.fpPref.delete(id); B.prefs.delete(id); }
  for (const id of changed) {
    const es = multi.get(id);
    if (!es) {
      const e = one[id]!;
      if (e.pref >= 0) zeroRange(P, PREF0 + 0x40 * e.pref, 0x40);
      writeRec(P, e, date, nNat);
      writeWant(P, e, staffOfId, nNat);
      continue;
    }
    for (const e of es) if (e.pref >= 0) zeroRange(P, PREF0 + 0x40 * e.pref, 0x40);
    for (const e of es) writeRec(P, e, date, nNat);
    for (const e of es) writeWant(P, e, staffOfId, nNat);
  }
  for (const e of prefOnly) { if (e.pref >= 0) zeroRange(P, PREF0 + 0x40 * e.pref, 0x40); writePref(P, e, staffOfId); }
  SLMEM_STATS.prefOnly += prefOnly.length;
  SLMEM_STATS.rewritten += changed.length;
  B.prefMax = prefN;
  SLMEM_STATS.persons += ids.length;

  SLMEM_T.p += tnow() - tq; tq = tnow();
  // ---------------------------------------------------------------- dagens hukommelse: kopi af den varige ved første brug + resten
  const m = new SparseMem(opts.moveBase ? (pg, mem) => { if (mem.adoptPage(pg, P)) SLMEM_STATS.copied++; }
    : (pg, mem) => { const src = P.page(pg, false); if (src) { mem.page(pg, false)!.set(src); SLMEM_STATS.copied++; } }, ENV.CM_SL_READTHRU === '0' ? undefined : P);
  UNDER.set(m, P);
  { const bySid = new Map<number, Staff>(); for (const ss of staffIds.values()) for (const [st, id] of ss) bySid.set(id, st); installMemIdf(g, m, bySid, regenBySid); }
  const wc: CmCtx = { m, rand: () => { throw new Error('cmWageGame: rand'); }, call: (adr, ...a) => cmMemCall(wc, adr, ...a) };
  let maxClub = 0;
  for (const id of Object.keys(g.clubs)) if (+id > maxClub) maxClub = +id;
  m.w32(G.CLUBS, CLUB0); m.w32(G.STAFF, STAFF0); m.w32(0xae235c, order ? nOrd : maxClub + 1 + 2 * nNat); m.w32(0xae2350, nNat);
  m.w32(0xae2a38, PTRS); m.w32(PTRS, FIN0);
  m.w32(G.CM, PTRS + 8); m.w32(PTRS + 8, K0); m.w32(G.ROWS, ROWS0);
  m.w32(0xde1f54, TM0); m.w32(TM0 + 0x856, TM0 + 0x1000); m.w32(TM0 + 0x1000 + 0xdc, TM0 + 0x10000);
  const day = isoD(date), year = isoY(date);
  m.w16(G.TODAY, day); m.w16(G.TODAY + 2, year);
  m.w8(G.B_AE233C, cmAfter2330(date));
  writeDate2330(m);
  for (const a of OTHER_GLOBALS) m.w32(a, -1);
  for (let a = 0x9d0120; a <= 0x9d0524; a += 4) m.w32(a, -1);
  for (let a = 0xb63c9c; a <= 0xb63d00; a += 4) m.w32(a, -1);
  const byName = new Map(g.nations.map((n, i) => [n.name, i]));
  for (const [a, nm] of KEY_NATIONS) m.w32(a, byName.get(nm) ?? -1);
  writeKeyIds(m, g, byName);
  const natInit = new Uint8Array(nNat);
  const natAdr = (n: number | undefined) => {
    if (n === undefined || n < 0 || n >= nNat) return 0;
    const a = NAT0 + 0x200 * n;
    if (!natInit[n] && m.s32(a + 0xfc) !== 1) {
      m.w32(a + 0xfc, 1); m.w32(a, n);
      m.w8(a + 0x76, g.cmNation76?.[n] ?? 0); m.w8(a + 0x7e, g.cmNation7e?.[n] ?? 3); m.w8(a + 0x85, g.cmNation85?.[n] ?? 0);
      m.w8(a + 0x7f, NAT7F.get(g.nations[n].name) ?? 0);
    }
    natInit[n] = 1;
    return a;
  };
  // landsholdsklubberne, som staff +0x24 peger på: +0 id, +0x53 landet (writeNatClubs i cmMediaGame.ts)
  for (const idx of new Set(nat24.values())) { const a = CLUB0 + 0x245 * idx, n = (idx - maxClub - 1) % nNat; m.w32(a, idx); m.w32(a + 0x53, natAdr(n)); }
  const divs = new Map<number, number>();
  const divAdr = (id: number | undefined) => {
    if (id === undefined || id < 0) return 0;
    let a = divs.get(id);
    if (a === undefined) { a = DIV0 + 0x80 * divs.size; divs.set(id, a); m.w32(a, id); m.w16(a + 0x69, g.cmCompRep?.[id] ?? 0); }
    return a;
  };
  const clubAdr = (cid: number) => CLUB0 + 0x245 * ix(cid);
  const finAdr = (cid: number) => FIN0 + 0x167 * ix(cid);
  const staffAdr = (id: number) => STAFF0 + 0x6e * id;
  const noContract = (id: number) => rowNoContract(m, id);
  let contracts: Map<number, number> | null = null;
  const contractsOf = () => { if (!contracts) { contracts = new Map(); for (const e of ents) if (e.hasK) contracts.set(e.p.id, K0 + 80 * e.id); } return contracts; };
  const staffContract = (id: number, club: number, wage: number) => {
    const k = K0 + 80 * id;
    m.w32(ROWS0 + 79 * id, id); m.w32(ROWS0 + 79 * id + 4, -1);
    m.w32(k, id); m.w32(k + 4, ix(club)); m.w32(k + 0xc, wage);
  };
  const npRec = (id: number, f: (np: number) => void) => { const np = PREC0 + 0x0c000000 + 0x30 * id; f(np); return np; };
  const humanMgr: number[] = [];
  const built = new Set<number>();
  const byRole: Record<string, [number, number]> = { assistant: [0xd3, 1], coach: [0x19f, 5], scout: [0x1b3, 7], physio: [0x1cf, 3] };
  for (const cid of clubIds) {
    if ((++tk & 63) === 0) { dayTick(); yield; }
    const club = g.clubs[cid], a = clubAdr(cid);
    built.add(cid);
    m.w32(a, ix(cid));
    m.w32(a + 0x53, natAdr(club.nation));
    const lm = /^CM(\d+)$/.exec(club.league ?? '');
    m.w32(a + 0x57, divAdr(lm ? +lm[1] : g.cmFinRaw?.[cid]?.[0]));
    const last = g.cmClubStat?.[cid]?.[2];
    m.w32(a + 0x5b, last !== undefined && last >= 0 ? divAdr(last) : 0);
    m.w8(a + 0x64, g.cmFin?.[cid]?.status ?? g.cmClubStat?.[cid]?.[0] ?? 1);
    m.w16(a + 0x80, clubRepMem(g, cid));
    m.w8(a + 0x82, g.cmFinRaw?.[cid]?.[1] ?? 0);
    // +0x244: create_game 0x541e60 @0x541ea2 sætter 1 for hver klub, som 0x540a50(klub, &ud, 0) giver en partner med land (B-hold ↔ moderklub,
    // cmBTeam.ts), ellers 0 @0x541f65 – 0x540a50 med flag ≠ 0 (trupplanen, budene) svarer ellers 0 (exact-adapter: oraklet 14/7-01 160 klubber)
    m.w8(a + 0x244, linkedClub(g, cid) ? 1 : 0);
    m.w16(TM0 + 0x10000 + 9 * ix(cid) + 5, g.cmTargetRep?.[cid] ?? 0);
    const sts = squads.get(cid)!;
    for (let i = 0; i < sts.length; i++) m.w32(a + 0xd7 + 4 * i, sts[i]);
    const ch = g.cmFin?.[cid]?.chair;
    if (ch) {
      const id = chairs.get(cid)!, st = staffAdr(id);
      m.w32(st, id); noContract(id); m.w8(st + 0x57, ch[2]); m.w8(st + 0x59, ch[3]); m.w8(st + 0x3d, 1);
      m.w32(st + 0x69, npRec(id, (np) => { m.w8(np + 0xf, ch[0]); m.w8(np + 0x20, ch[1]); }));
      m.w32(a + 0xbf, st);
    }
    if (isHumanClub(cid)) humanMgr.push(cid);
    const used: Record<string, number> = {};
    // (30/11) nye spil: assistenten og trænerne på klubpostens pladser (cmCoachSlots.ts – huller, hvor de er)
    const pos = coachSlotOffsets(g, cid, [...staffIds.get(cid)!].map(([s]) => s));
    for (const [s, id] of staffIds.get(cid)!) {
      const st = staffAdr(id);
      if (clubPlay.has(s.id)) {
        // spillende manager/træner: spillerens post (kontrakt, alder, land, skjulte egenskaber som spiller) – kun jobbet 12/13/15 og ikke-spillerposten
        m.w8(st + 0x3d, cmPlayerJob(g, g.players[id], npM));
        m.w32(st + 0x69, npRec(id, (np) => { m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2); m.w16(np + 4, s.ca ?? (s.rep ?? 0) * 2); m.w16(np + 6, s.cmPa ?? s.ca ?? 0); s.cmNp?.slice(0, 21).forEach((v, k) => m.w8(np + 0x0e + k, v)); }));
        if (s.role === 'manager' && !isHumanClub(cid)) m.w32(a + 0xcf, st);
        if (pos && (s.role === 'assistant' || s.role === 'coach')) { const o = pos.get(s.id); if (o !== undefined) m.w32(a + o, st); continue; }
        const r = byRole[s.role]; if (r && (used[s.role] ?? 0) < r[1]) m.w32(a + r[0] + 4 * (used[s.role] = (used[s.role] ?? 0) + 1) - 4, st);
        continue;
      }
      m.w32(st, id); noContract(id); m.w32(st + 0x39, a);
      staffClubHist(m, id, s.cmClubHist, ix);
      // alderen +0x18 og landet +0x1a (som cmWageGame.ts' stab): managerens kendskab 0x5408c0 (samme nation → 2) styrer 0x840d80's maske – uden
      // landet var alle klubløse "ukendte" (4: verdensomdømmet, 0x6e6340 → −10000 for regens med verdensomdømme 1), så næsten ingen klub satte
      // dem som mål (spilstarten: klubløse 25+ mål 3 mod oraklets 36)
      m.w8(st + 0x18, s.dob ? ageCm(s.dob, g.date) : 45); m.w32(st + 0x1a, natAdr(s.nation));
      // personpostens skjulte egenskaber +0x56..+0x5d (Adaptability … Temperament – Staff.cmHid, som cmContractGame.ts): 0x6e6340's managerblok
      // læser dommerens Loyalty +0x59 (0x6e7b09). Før stod kun +0x57 (de øvrige 0)
      if (!order) for (let k = 0; k < 8; k++) m.w8(st + 0x56 + k, s.cmHid?.[k] ?? 10);
      else m.w8(st + 0x57, s.cmHid?.[1] ?? 10);   // (order: som buildWageMem – kun +0x57; managernes øvrige skriver buildMediaMem)
      // ankomstdatoen +0x3e/+0x40 (0x846920 @0x8474a2) – som cmWageGame.ts
      if (s.cmJoined) { m.w16(st + 0x3e, isoD(s.cmJoined)); m.w16(st + 0x40, isoY(s.cmJoined)); }
      m.w8(st + 0x3d, s.role === 'manager' ? 5 : s.role === 'assistant' ? 6 : s.role === 'coach' ? 8 : s.role === 'scout' ? 9 : 10);
      m.w32(st + 0x69, npRec(id, (np) => { m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2); m.w16(np + 4, s.ca ?? (s.rep ?? 0) * 2); m.w16(np + 6, s.cmPa ?? s.ca ?? 0); s.cmNp?.slice(0, 21).forEach((v, k) => m.w8(np + 0x0e + k, v)); }));
      if (s.wage) staffContract(id, cid, Math.round(s.wage * gbpOf(cid)));
      if (s.role === 'manager' && !isHumanClub(cid)) m.w32(a + 0xcf, st);
      if (pos && (s.role === 'assistant' || s.role === 'coach')) { const o = pos.get(s.id); if (o !== undefined) m.w32(a + o, st); continue; }
      const r = byRole[s.role]; if (r && (used[s.role] ?? 0) < r[1]) m.w32(a + r[0] + 4 * (used[s.role] = (used[s.role] ?? 0) + 1) - 4, st);
    }
    const f = finAdr(cid), bal = Math.round(club.balance * gbpOf(cid));
    m.w32(f, bal >>> 0); m.w32(f + 4, Math.floor(bal / 4294967296)); m.w32(f + 8, ix(cid));
    const r = g.cmFin?.[cid];
    m.w32(f + 0xc, r?.wb ?? 0); m.w32(f + 0x10, r?.top ?? 0);
  }
  // de klubløse i hukommelsen (freeStaff): personposten som stabens ovenfor, +0x39 = databasens klub (cmExtra), hvis den er bygget, +0x3d = job3d
  for (const [s, id] of freeStaff) {
    const st = staffAdr(id);
    m.w32(st, id); noContract(id);
    const k = s.cmExtra && s.cmClub !== undefined && built.has(s.cmClub) ? s.cmClub : 0;
    if (k) m.w32(st + 0x39, clubAdr(k));
    staffClubHist(m, id, s.cmClubHist, ix);
    m.w8(st + 0x18, s.dob ? ageCm(s.dob, g.date) : 45); m.w32(st + 0x1a, natAdr(s.nation));
    if (!order) for (let q = 0; q < 8; q++) m.w8(st + 0x56 + q, s.cmHid?.[q] ?? 10);
    else m.w8(st + 0x57, s.cmHid?.[1] ?? 10);
    if (s.cmJoined) { m.w16(st + 0x3e, isoD(s.cmJoined)); m.w16(st + 0x40, isoY(s.cmJoined)); }
    m.w8(st + 0x3d, job3d(s));
    m.w32(st + 0x69, npRec(id, (np) => { m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2); m.w16(np + 4, s.ca ?? (s.rep ?? 0) * 2); m.w16(np + 6, s.cmPa ?? s.ca ?? 0); s.cmNp?.slice(0, 21).forEach((v, q) => m.w8(np + 0x0e + q, v)); }));
  }
  // de spillende stabsfolk (playStaff): spillerens post får ikke-spillerposten +0x69 og databasens job +0x3d (oraklet: 11/13/15)
  for (const [s, id] of playStaff) {
    const st = staffAdr(id);
    m.w8(st + 0x3d, job3d(s));
    m.w32(st + 0x69, npRec(id, (np) => { m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2); m.w16(np + 4, s.ca ?? (s.rep ?? 0) * 2); m.w16(np + 6, s.cmPa ?? s.ca ?? 0); s.cmNp?.slice(0, 21).forEach((v, q) => m.w8(np + 0x0e + q, v)); }));
  }
  // (spillernes landes poster – playerRec's natAdr)
  for (const e of ents) natAdr(e.p.nation);
  m.w32(G.STAFF_COUNT, count);
  // menneskets manager (en af de 16 sidste personer, 0x600a50) med klub, nation, job og ikke-spillerpost som originalen (writeHumanMgr) – hans
  // bedømmelse 0x6e86d0 giver værdien +0x52 og udbudsprisen 0x4d1600 for hans spillere, som computerens bud 0x8e5d60 bygger på
  for (const cid of humanMgr) { const st = staffAdr(count - 1); m.w32(st, count - 1); noContract(count - 1); m.w32(clubAdr(cid) + 0xcf, st); writeHumanMgr(m, st, clubAdr(cid), natAdr(g.manager.nation), npRec(count - 1, () => {}), g, cid); }
  writeHolidayMem(m, g);
  for (const cid of clubIds) { const pr = g.clubs[cid].cmPrefs; if (pr) for (let k = 0; k < 3; k++) m.w32(clubAdr(cid) + 0x9b + 4 * k, byPid.get(pr[k]) ?? 0); }
  // (2026/27 uden originalens økonomi – g.cmFin) lønsummen +0xc/+0x10 af kontrakterne som buildWageMem: 0x598370 to gange (den første med +0x14 = 0)
  for (const cid of clubIds) { const f = finAdr(cid); if (!g.cmFin) { m.w32(f + 0x14, 0); recalcWages_598370(wc, f); recalcWages_598370(wc, f); } else m.w32(f + 0x14, getMaxWage_5968d0(wc, f, 0, -1)); const k14 = g.cmFin?.[cid]?.cap14; if (k14 !== undefined) m.w32(f + 0x14, k14); }
  let gen = count;
  const npStaff = new Map<number, number>();
  for (const [s, id] of freeStaff) npStaff.set(s.id, staffAdr(id));
  for (const [s, id] of playStaff) npStaff.set(s.id, staffAdr(id));
  for (const ss of staffIds.values()) for (const [s, id] of ss) if (clubPlay.has(s.id)) npStaff.set(s.id, staffAdr(id));   // (de klubløse i hukommelsen har allerede deres post – freeStaff)
  const W: WageMem = {
    c: wc,
    staffOf: (p) => byPid.get(p.id) ?? genPid.get(p.id) ?? 0,
    addGenerated: (p, club) => { CIX = ix; NAT24 = nat24; const id = gen++; const st = staffAdr(id); writeRec(m, { p, id, cid: club, hasK: false, pref: -1 }, date, nNat); natAdr(p.nation); genPid.set(p.id, st); return st; },
    // (mediekæden: landstrænerne uden klub – cmMediaGame.ts writeNatClubs) som cmWageGame.ts buildWageMem's npStaffOf
    npStaffOf: (s) => {
      let st = npStaff.get(s.id);
      if (st === undefined) {
        const id = gen++;
        st = staffAdr(id);
        m.w32(st, id); noContract(id); staffClubHist(m, id, s.cmClubHist, ix);
        m.w8(st + 0x18, s.dob ? ageCm(s.dob, g.date) : 45); m.w32(st + 0x1a, natAdr(s.nation));
        m.w8(st + 0x57, s.cmHid?.[1] ?? 10);
        if (s.cmJoined) { m.w16(st + 0x3e, isoD(s.cmJoined)); m.w16(st + 0x40, isoY(s.cmJoined)); }
        m.w8(st + 0x3d, s.club ? (s.role === 'manager' ? 5 : s.role === 'assistant' ? 6 : s.role === 'coach' ? 8 : s.role === 'scout' ? 9 : 10) : 0);
        m.w32(st + 0x69, npRec(id, (np) => { m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2); }));
        npStaff.set(s.id, st);
      }
      return st;
    },
    clubOf: (cid) => (built.has(cid) ? clubAdr(cid) : 0),
    finOf: (cid) => (built.has(cid) ? finAdr(cid) : 0),
    clubIdx: ix,
    clubAt: (i) => (order ? order[i] ?? [...ordIx!].find(([, v]) => v === i)?.[0] ?? -1 : i),
    players,
    staffAdr,
    natOf: natAdr,
    divOf: divAdr,
    divIds: () => [...divs],
    contractOf: (p) => contractsOf().get(p.id) ?? 0,
  };

  SLMEM_T.b += tnow() - tq; tq = tnow();
  // ---------------------------------------------------------------- buildWantMem's felter (uden personerne)
  // [0xa83608]: største kontraktlængde – 10 i exe'en, 5 fra FIFA's nye transfersystem (0x5cdb64, 1/9-01) som buildWantMem (før altid 10 her)
  m.w8(0xa83608, cmMaxContractYears(g));
  writeMonthTables(m);
  const contOf = (name: string | undefined) => {
    if (!name) return 0;
    if (OCEANIA.has(name)) return CONT0 + 0x100 * 4;
    const r = regionOf(name);
    return r === 'europe' ? CONT0 : r === 'northAmerica' ? CONT0 + 0x100 : r === 'southAmerica' ? CONT0 + 0x200 : r === 'asia' ? CONT0 + 0x300 : CONT0 + 0x500;
  };
  [2, 3, 5, 1, 4, 0].forEach((id, k) => m.w32(CONT0 + 0x100 * k, id));
  const seasonYear = day >= 181 ? year : year - 1;
  const dy = seasonYear - 2001;
  SEASON_ROWS.forEach(([nm], r) => {
    const a = 0xb63d60 + 0x48 * r, bytes = SEASON_BYTES[r];
    for (let i = 0; i < bytes.length; i++) m.w8(a + 0x17 + i, bytes[i]);
    for (let o = 0x1e; o < 0x2a; o++) m.w8(a + o, 0);
    for (const o of [0x1b, 0x2c, 0x35, 0x3b, 0x44]) { const y = m.u16(a + o); if (y) m.w16(a + o, y + dy); }
    const n = nm ? byName.get(nm) : undefined;
    m.w32(a, n === undefined ? 0 : natAdr(n));
    m.w32(a + 4, !nm && r >= 3 ? CONT0 + 0x100 * (r - 3) : 0);
  });
  // nation +0x11c: kun de indlæste lande (Select League(s) = g.activeNations) – oraklet 1/4-02: England 2, de 26 andre nøglelande 0. Før fik alle
  // nøglelandene 1, så deres klubber bød hver dag (0x5cccd0 → 0x84a020), fik lejepladser uden lodtrækning (0x83f3a0 @0x840d0e) og nøglelandets
  // sæsonrække (0x669360) i stedet for verdensdelens – og 0x544820 (bit 2) svarede nej for de engelske klubber
  for (let n = 0; n < g.nations.length; n++) if (cmNationLoaded(g, n)) m.w8(natAdr(n) + 0x11c, 2);
  const nat8e = new Map<number, number>();
  for (const cl of Object.values(g.clubs)) if (cl.vc && !nat8e.has(cl.nation)) nat8e.set(cl.nation, cl.vc[1]);
  const natDone = new Uint8Array(nNat);
  const nat = (n: number | undefined) => {
    const a = natAdr(n);
    if (a && !natDone[n!]) {
      natDone[n!] = 1;
      const nm = g.nations[n!]?.name;
      m.w32(a + 0x71, contOf(nm)); writeNationDat(m, g, a, n!, nm); m.w16(a + 0x8e, g.cmNationRep?.[n!] ?? nat8e.get(n!) ?? 0);   // nation.dat (landets omdømme, som buildWantMem) – også lande uden klubber
    }
    return a;
  };
  // de europæiske turneringer (club +0x1db, [0xae23d0], [0xadadfc][id] – cmEuroMem.ts)
  const E = writeEuroMem(m, g, COMP0);
  for (const cid of clubIds) {
    const a = clubAdr(cid);
    nat(g.clubs[cid].nation);
    const cr = g.cmCrowd?.[cid];
    m.w32(a + 0x73, cr?.[0] ?? 0);
    if (cr) for (let k = 0; k < 3 && 6 + k < cr.length; k++) { const r = cr[6 + k]; m.w32(a + 0xb3 + 4 * k, r >= 0 ? (CLUB0 + 0x245 * ix(r)) >>> 0 : 0); }
    m.w32(a + 0x1db, E.id(cid));
    const br = g.cmBoard?.rec[cid];
    if (br) { const ra = MMREC + 73 * ix(cid); m.w16(ra + 6, br.w6); m.w16(ra + 8, br.w8); m.w16(ra + 0xa, br.wa); m.w16(ra + 0xc, br.wc); }
    m.w32(EURO0 + 6 * ix(cid), cmEuroQualOf(g, cid));   // [0xae2d14] + 6·klub: næste sæsons europæiske turnering (cmEuroQual.ts)
    if (cr && cr[3] >= 0) {
      const sa = STAD0 + 0x80 * (cid % 0x8000);
      m.w32(a + 0x69, sa);
      if (cr[4] >= 0) { const ca = CITY0 + 0x40 * (cid % 0x8000); m.w32(sa + 0x38, ca); m.w8(ca + 0x33, g.cmCity33?.[cr[4]] ?? 0); }
    }
    writeBudgetInputs(m, g, cid, a, finAdr(cid), MMREC);
    const mg: Staff | undefined = g.staff[g.clubs[cid].manager ?? -1], ms = m.u32(a + 0xcf);
    if (mg && ms && m.u32(ms + 0x69)) {
      const np = m.u32(ms + 0x69);
      m.w16(np + 4, mg.ca ?? (mg.rep ?? 0) * 2); m.w16(np + 6, mg.cmPa ?? mg.ca ?? 0);
      mg.cmNp?.slice(0, 21).forEach((v, k) => m.w8(np + 0x0e + k, v));
    }
  }
  m.w32(0xdd7120, g.seed ?? 0);
  m.w32(0xae2d14, EURO0);
  if (g.cmBoard) { m.w32(0xb67a44, MMOBJ); m.w32(MMOBJ, MMREC); }
  m.w32(0xadadfc, COMP0);
  // [0xae2378] = turneringstabellens længde: databasens turneringer (club_comp + landsholdsturneringerne, id 0–408 i 2001/02) + 0x7f pladser til
  // venskabskampe/minturneringer (0x5c6710: id ≥ [0xae2378] − 0x7f) – oraklet 14/7: 536 = 409 + 127. Før 0 → 0x84a38f–0x84a3a8 (budlodtrækningens
  // ×2/×3 for en gyldig division) var aldrig sand
  { let mx = -1; for (const k of Object.keys(g.cmCompRep ?? {})) mx = Math.max(mx, +k); for (const [id] of divs) mx = Math.max(mx, id); m.w32(0xae2378, mx + 1 + 0x7f); }
  m.w32(VT + 0x98, 0x684790); m.w32(VT + 0x9c, 0x6847b0);
  const leagueClub = new Map<number, number>();
  for (const cid of clubIds) { const lm = /^CM(\d+)$/.exec(g.clubs[cid].league ?? ''); if (lm && !leagueClub.has(+lm[1])) leagueClub.set(+lm[1], cid); }
  for (const [id] of divs) {
    const cid = leagueClub.get(id);
    if (cid === undefined) continue;
    const L = leagueOf(g, cid);
    if (!L) continue;
    const o = COMP0 + 0x10000 + 0x100 * (id % 0x8000);
    m.w32(COMP0 + 4 * id, o); m.w32(o, VT); m.w8(o + 0x43, 2); m.w32(o + 8, STATS0 + 0x100 * (id % 0x8000));
    if (L.promotion) { m.w8(o + 0xbe, 1); m.w8(o + 0xd9, 2); }
    if (L.relegation) m.w8(o + 0xc1, 1);
  }
  // (personløkkens landeposter: nat(andet land), nat(landet))
  for (const e of ents) { const p = e.p; if (p.cmNation2 !== undefined && p.cmNation2 >= 0) nat(p.cmNation2); nat(p.nation); }
  let byStaffM: Map<number, Player> | null = null;
  const byStaffOf = () => { if (!byStaffM) { byStaffM = new Map(); for (const [p, st] of players) byStaffM.set(st, p); } return byStaffM; };
  let env: BoardEnv | null = null;
  let rand: (n: number) => number = () => { throw new Error('cmContractGame: rand uden frø'); };
  const envOf = () => (env ??= boardEnv(g, g.date, undefined, true));
  const base: CmCtx = { m, rand: (n) => rand(n), useLog: opts.useLog, call: (adr, ...a) => call(adr, a) };
  const call = (adr: number, a: number[]): number => {
    if (opts.call) { const v = opts.call(adr, a); if (v !== undefined) return v; }
    switch (adr) {
      case 0x849f00: {
        const withThis = a.length === 4, st = a[withThis ? 1 : 0] >>> 0, club = a[withThis ? 2 : 1] >>> 0, out = withThis ? a[3] >>> 0 : 0;
        const p = byStaffOf().get(st), cid = m.s32(club);
      if (p && m.u32(st + 0x39) !== club && g.clubs[cid]) {
        // en anden klub end hans: 0x849ce0 på køberens pladser (ønskelisten, som spillet gemmer i GameState.cmPlan – hukommelsen her har
        // ikke pladserne); ikke på listen → originalens kode (kontrakt/menneske/7)
        const s = planSlotStatus(g.cmPlan?.[cid]?.s, p.id);
        if (s) { if (out) m.w8(out, s.job); return s.status; }
      }
        return withThis ? slCall(gc, adr, a[0], ...a.slice(1)) : slCall(gc, adr, slmOf(m), ...a);
      }
      case 0x846920: case 0x844780: return slCall(gc, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(gc, adr, m.u32(0xde1f54), ...a);
      case 0x5a0590: return getClubFinance_5a0590(gc, a[a.length - 1]);
      case 0x4d0c60: return valueOf(g, byStaffOf().get(a[0] >>> 0), m.s32(a[1]));
      case 0x4b02e0: return leagueClash(envOf(), m.s32(a[0]), m.s32(a[1]));
      case 0x4a4850: {
        const er = E.row(m, a, ROW4A);
        if (er !== undefined) return er;
        const e = envOf().entry(m.s32(a[a.length - 1]));
        if (!e) return 0;
        const r = ROW4A;
        m.w8(r + 4, e.played); m.w8(r + 0x72, e.pos); m.w8(r + 0x73, e.p73); m.w8(r + 0x74, e.p74); m.w8(r + 0x75, e.p75);
        return r;
      }
      case 0x8cf470: case 0x8cf0e0: case 0x8c61e0: case 0x549c90: case 0x62ed70:
      case 0x944cff: case 0x90d130: case 0x944c9f: case 0x5e8290: return 0;
    }
    return cmMemCall(gc, adr, ...a);
  };
  const gc = genCtx(base);
  /** de udskudte spillere i klubben: fingeraftrykket, og er det ændret, skrives posterne igen – i den varige hukommelse og i dagens (som den varige
   *  dels ændrede spillere ovenfor; præferenceposten er allerede skrevet). Giver personposterne for de skrevne. */
  const done = new Set<Ent>();
  /** klubbens udskudte spillere – eller kun dem med de givne spil-id'er (pids); giver personposterne for alle de behandlede */
  const refreshClub = (cid: number, pids?: Set<number>): number[] => {
    const l0 = deferred.get(cid);
    if (!l0) return [];
    const l = pids ? l0.filter((e) => pids.has(e.p.id) && !done.has(e)) : l0.filter((e) => !done.has(e));
    if (!pids) deferred.delete(cid);
    const out: number[] = [];
    SLMEM_DEFER.inRefresh = true;
    CIX = ix; NAT24 = nat24;
    for (const e of l) {
      done.add(e);
      SLMEM_DEFER.ids?.delete(e.id);
      out.push(STAFF0 + 0x6e * e.id);
      const n = fpInto(FP, 0, strs, 0, e, date, dYear, dMd);
      if (sameNum(B.fp.get(e.id), FP, n) && sameStr(B.fs.get(e.id), strs, 4)) continue;
      B.fp.set(e.id, FP.slice(0, n)); B.fs.set(e.id, strs.slice(0, 4));
      for (const mm of [P, m]) { zeroId(mm, e.id); writeRec(mm, e, date, nNat); writeWant(mm, e, staffOfId, nNat); }
      SLMEM_STATS.deferredWritten++;
    }
    SLMEM_DEFER.inRefresh = false;
    return out;
  };
  SLMEM_T.c += tnow() - tq;
  // (stabens pladser, cmShortlistGame.ts writeSlots) stabens id i spillet → personens id i hukommelsen
  const staffMemIds = new Map<number, number>();
  for (const ss of staffIds.values()) for (const [s, id] of ss) staffMemIds.set(s.id, id);
  for (const [s, id] of playStaff) staffMemIds.set(s.id, id);
  // (hukommelse, 22/11) spilstartens klubløkke i portioner (cmShortlistGame.ts cmShortlistStartPart): lukningernes tilstand, der ændres efter
  // opbygningen (divisionerne i den rækkefølge, de blev set, landenes init-mærker, de genererede personer) og begge hukommelsers sider – så en ny
  // arbejder kan bygge det samme af det samme spil og fortsætte præcis hvor den forrige slap
  const slState = (): SlWantState => {
    if (deferred.size || done.size) throw new Error('buildSlWantMem: udskudte spillere i en portion');
    // (hukommelse, Android 27/11) den varige hukommelses sider sendes uden indhold: modtageren bygger den forfra af det samme spil (resetSlBase), og
    // dens sider er de samme – efter opbygningen skrives kun i dagens (moveBase flytter siden derover; refreshClub kører ikke i en portion, se
    // ovenfor). Kun numrene følger med (keepPages). Før lå både de modtagne og de nybyggede sider i modtageren (Minimum ~2.900 sider/12 MB ekstra).
    // CM_SL_PDATA=1: indholdet med som før (til kontrol).
    return { divs: [...divs], natInit: natInit.slice(), gen, genPid: [...genPid], P: ENV.CM_SL_PDATA === '1' ? P.exportPages() : { nums: P.pageNums(), data: [] }, m: m.exportPages() };
  };
  const slRestore = (s: SlWantState): void => {
    divs.clear(); for (const [k, v] of s.divs) divs.set(k, v);
    natInit.set(s.natInit); gen = s.gen;
    genPid.clear(); for (const [k, v] of s.genPid) genPid.set(k, v);
    if (s.P.data.length || !s.P.nums.length) P.importPages(s.P); else P.keepPages(s.P.nums);
    m.importPages(s.m);
  };
  return { W, c: gc, g, env: envOf, setRand: (f) => { rand = f; }, get byStaff() { return byStaffOf(); }, refreshClub, deferredPids,
    pidStaff: (pid: number) => byPid.get(pid), staffMemId: (sid: number) => staffMemIds.get(sid), slState, slRestore };
}
/** buildSlWantMem's tilstand mellem to portioner af spilstartens klubløkke (typede tabeller – Transferable) */
export interface SlWantState { divs: [number, number][]; natInit: Uint8Array; gen: number; genPid: [number, number][]; P: { nums: Int32Array; data: Uint8Array[] }; m: { nums: Int32Array; data: Uint8Array[] } }

/** Finance::get_transfer_budget 0x598800's inddata ud over lønportenes (som cmBudget.ts prepClub): klubbens træningsanlæg +0x7f, +0x6d (0 for
 *  "Bright…"/"Wimble…"), stadionets kapacitet +0x3c (cmCrowd [5]), sæsonblokkens Bought +0x110 / Sold +0x118 (i64, nettokøb over £8M trækkes fra)
 *  og MANAGER_MANAGER-postens +0x28 (bestyrelsens ekstra transferpenge, 0x599239). build_bid 0x8e5d60 (@0x8e6330/0x8e74a2) og 0x83b6e0 kalder
 *  0x598800 på ønskelisternes hukommelse – uden felterne fik fx Brighton £210k og Carlisle £32k (oraklet og Funds: 0) og bød £5–80k, som
 *  handlen siden ikke havde råd til (tilstand 0x10). */
export function writeBudgetInputs(m: CmMem, g: GameState, cid: number, club: number, fin: number, mmRec: number): void {
  const cl = g.clubs[cid], cr = g.cmCrowd?.[cid];
  if (!cl || !club) return;
  m.w8(club + 0x7f, cl.facilities);
  m.w8(club + 0x6d, /^(Bright|Wimble)/.test(cl.name) ? 0 : 1);
  const sa = m.u32(club + 0x69);
  if (sa && cr && cr[3] >= 0) m.w32(sa + 0x3c, cr[5]);
  if (fin) {
    const ty = g.cmFin?.[cid]?.ty;
    const w64 = (a: number, v: number) => { const x = Math.round(v); m.w32(a, x >>> 0); m.w32(a + 4, Math.floor(x / 4294967296)); };
    w64(fin + 0x110, ty?.[K.bought] ?? 0);
    w64(fin + 0x118, ty?.[K.sold] ?? 0);
  }
  if (g.cmBoard) m.w32(mmRec + 73 * cid + 0x28, (g.cmBoard.rec[cid] as { d28?: number } | undefined)?.d28 ?? 0);
}

/** nation +0x11c (2 = indlæst, 0x544820 tester bit 2): landet er indlæst – Select League(s) = g.activeNations; ældre spil uden den: landet har en
 *  spilbar liga (som cmFinance.ts' nationLoaded) */
export function cmNationLoaded(g: GameState, n: number): boolean {
  if (g.activeNations?.length) return g.activeNations.includes(n);
  return Object.values(g.comps).some((x) => x.type === 'league' && g.leagues[x.id]?.nation === n && !g.leagues[x.id]?.hidden);
}
