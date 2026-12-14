// Den vedvarende værdihukommelse (hastighed): originalens 0x4c7ec5 regner +0x52 for ALLE computerens spillere i hukommelsen på ulige dage – med
// Maximum ~17.500 spillere i klubberne uden for de valgte lande. At bygge deres poster (cmValueMem = buildWantMem) hver gang koster ~4× selve
// værdien, så hukommelsen for de klubber bygges én gang pr. spil og genbruges:
//   – dagligt skrives kun datoen (i dag [0xae2c90] og [0xae233c]) – alt andet datoafhængigt (alder, sæsonåret) står i signaturerne nedenfor;
//   – hver klub har en signatur af ALLE de inddata, buildWageMem/buildWantMem/cmValueMem læser for den (klubben, truppen, de udlejede, staben,
//     manageren, spillernes felter og spillerpostens bytes fra playerRecordInto); en klub med en ændret signatur regnes i en lille frisk
//     hukommelse (cmValueMem for netop de klubber – værdien afhænger ikke af, hvilke andre klubber der er bygget: de stabile id'er i
//     cmValueGame.ts), indtil for mange klubber er ændret, så bygges den vedvarende igen;
//   – en ændret global signatur (sæsonåret, landenes/turneringernes omdømme, kontraktloftet, frøet, ferie …) bygger den igen.
// Hukommelsen gemmes ikke (WeakMap pr. GameState – et indlæst/kopieret spil bygger den igen ved første brug) og ændrer ikke resultaterne:
// CM_VALUE_CHECK=1 sammenligner hver gang med en frisk bygget og fejler ved første forskel (scripts/value-mem-check.ts).
import type { GameState, Player } from './types';
import { cmValueMem, cmValueAt } from './cmValueGame';
import type { WantMem } from './cmContractGame';
import { G, cmAfter2330 } from './cmMem';
import { scanOf } from './cmWageGame';
import { squad } from './state';
import { ageCm } from './dates';
import { cmGbp } from './cmMoney';
import { clubRepMem } from './cmPlayerData';
import { leagueOf } from './cmContractInit';
import { cmEuroQualOf } from './cmEuroQual';
import { cmMaxContractYears } from './cmTransferRules';
import { playerRecordInto } from './engine/grid/aiTeam';
import { cmClubEuroComp } from './cmFitnessGame';
import { ATTRS } from './attributes';
import { getMaxWage_5968d0 } from './cmMaxWage';
import { K } from './cmFinance';
import { drain, type DayGen } from './dayProgress';

// ---- hash (to 32-bit FNV-lignende akkumulatorer; kommatal via deres 64 bit) ----
let h1 = 0, h2 = 0;
const F64 = new Float64Array(1), U32 = new Uint32Array(F64.buffer);
const mix = (x: number) => { h1 = Math.imul(h1 ^ x, 16777619); h2 = Math.imul(h2 ^ x, 2246822519) ^ (h2 >>> 13); };
const hn = (x: number) => { if ((x | 0) === x) mix(x); else { F64[0] = x; mix(U32[0]); mix(U32[1] ^ 0x5bd1e995); } };
const hs = (s: string) => { for (let i = 0; i < s.length; i++) mix(s.charCodeAt(i)); mix(s.length + 0x5a5a); };
/** et array af tal (eller undefined) */
const ha = (a: ArrayLike<number> | undefined) => { if (!a) { mix(0x7fff0008); return; } mix(0x7fff0009 + a.length); for (let i = 0; i < a.length; i++) hn(a[i]); };
/** generisk: tal, strenge, sandhedsværdier, arrays og objekter (felterne i deres rækkefølge – en anden rækkefølge giver kun en unødig genbygning) */
const hv = (v: unknown): void => {
  if (v === undefined) { hn(0x7fff0001); return; }
  if (v === null) { hn(0x7fff0002); return; }
  switch (typeof v) {
    case 'number': hn(v); return;
    case 'string': hs(v); return;
    case 'boolean': hn(v ? 0x7fff0003 : 0x7fff0004); return;
    case 'object':
      if (Array.isArray(v)) { hn(0x7fff0005 + v.length); for (const x of v) hv(x); return; }
      hn(0x7fff0006);
      for (const k in v as Record<string, unknown>) { hs(k); hv((v as Record<string, unknown>)[k]); }
      return;
    default: hn(0x7fff0007);
  }
};
const REC = new Array<number>(0x50).fill(0);
const ATTR_IX = new Map<string, number>(ATTRS.map((k, i) => [k, i]));
const attr = (p: Player, k: string) => Math.round(p.attrs[ATTR_IX.get(k) ?? -1] || 10);
/** 53 bit af de to akkumulatorer */
const sig = () => (h1 >>> 0) * 2097152 + (h2 >>> 11);
const isoDay = (iso: string): [number, number] => { const y = +iso.slice(0, 4); return [Math.round((Date.parse(iso.slice(0, 10) + 'T00:00:00Z') - Date.UTC(y, 0, 1)) / 86400000), y]; };
const leap = (y: number) => (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);

/** spillerens bygningsinddata (klubbens signatur): det, der bestemmer posternes adresser og deres forbindelser */
function hashPlayerShape(p: Player): void {
  hn(p.id); hv(p.regen); hv(p.virtual); hn(p.club ?? -1); hv(p.loan?.from);
  hv(p.dob); hv(p.nation); hv(p.cmNation2); hv(p.joined); hv(p.cmJoined); hv(p.cmFreeSince); hv(p.cmRel);
  const k = p.contract;
  hv(!!k); hv((k?.cmClauses?.length ?? 0) > 5);
}

/** spillerens felter, der skrives på faste adresser (patchPlayer) – en ændring skrives direkte i den vedvarende hukommelse */
function playerFieldSig(g: GameState, p: Player): number {
  h1 = 0x811c9dc5; h2 = 0x9747b28c;
  mix(p.dob ? ageCm(p.dob, g.date) : -1); hn(p.caps ?? -1); ha(p.attrs); hn(p.ca); hn(p.pa); ha(p.cmRepMem); ha(p.cmRep); hn(p.rep); ha(p.pos);
  // playerRecordInto's øvrige inddata (spillerpostens bytes +4, +0x16..+0x45)
  hn(p.number ?? -1); ha(p.side); hn(p.cmFree ?? -1); ha(p.cmInt); ha(p.feet); hv(p.foot); hn(p.morale ?? -1);
  const k = p.contract, cc = p.cmContract;
  if (k) { hn(k.wage); hv(k.partTime); hv(k.expires); ha(k.cmBonusGbp); ha(k.cmClauses); hn(k.cmClauseFee ?? -1); hv(k.cmStart); hn(k.cmType ?? -1); hv(k.cmB49); }
  if (cc) { hv(cc.b45); hv(cc.b4f); hv(cc.b3d); hv(cc.b3e); hv(cc.b3f); hv(cc.b44); hv(cc.b4e); } else mix(0x7fff000a);
  return sig();
}

/** skriver spillerens felter som buildWageMem (playerRec, contract) og derefter buildWantMem (personløkken) – samme rækkefølge */
function patchPlayer(g: GameState, M: WantMem, p: Player, cid: number): void {
  const m = M.c.m, st = M.W.staffOf(p);
  if (!st) return;
  const pr = m.u32(st + 0x61), gbp = cmGbp(g, cid);
  // buildWageMem playerRec
  m.w8(st + 0x18, ageCm(p.dob, g.date));
  m.w8(st + 0x22, Math.min(255, p.caps ?? 0));
  m.w8(st + 0x57, attr(p, 'ambition')); m.w8(st + 0x58, attr(p, 'determination')); m.w8(st + 0x59, attr(p, 'loyalty')); m.w8(st + 0x5a, attr(p, 'pressure'));
  m.w8(st + 0x5b, attr(p, 'professionalism'));
  // +0x56 Adaptability, +0x5c Sportsmanship, +0x5d Temperament (før 0) – 0x846920 @0x8482e9 læser +0x56
  m.w8(st + 0x56, attr(p, 'adaptability')); m.w8(st + 0x5c, attr(p, 'sportsmanship')); m.w8(st + 0x5d, attr(p, 'temperament'));
  m.w8(pr + 0x34, attr(p, 'naturalFitness')); m.w8(pr + 0x3c, attr(p, 'stamina'));
  const rep = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
  m.w16(pr + 5, p.ca); m.w16(pr + 7, p.pa);
  m.w16(pr + 9, Math.round(rep[0] * 50)); m.w16(pr + 0xb, Math.round(rep[1] * 50)); m.w16(pr + 0xd, Math.round(rep[2] * 50));
  for (let i = 0; i < 7; i++) m.w8(pr + 0xf + i, p.pos[i] ?? 1);
  // buildWageMem contract
  const k = M.W.contractOf(p);
  if (k && p.contract) {
    m.w32(k + 0xc, Math.round(p.contract.wage * gbp));
    m.w8(k + 0x35, p.contract?.partTime ? 0x80 : 0); m.w32(k + 0x45, p.cmContract?.b45 ?? 0); m.w8(k + 0x4f, p.cmContract?.b4f ?? 0);
  }
  // buildWantMem personløkken
  // (en frisk hukommelse har 0, hvor buildWantMem intet skriver)
  if (p.contract?.expires) { const [d, y] = isoDay(p.contract.expires); m.w16(st + 0x46, d); m.w16(st + 0x48, y); m.w32(st + 0x4a, leap(y)); }
  else { m.w32(st + 0x46, 0); m.w32(st + 0x4a, 0); }
  m.w8(st + 0x5b, attr(p, 'professionalism'));
  const rec = playerRecordInto(p, REC);
  m.w8(pr + 4, rec[4]);
  for (let o = 0x16; o < 0x46; o++) m.w8(pr + o, rec[o]);
  if (k && p.contract) {
    const b = p.contract.cmBonusGbp ?? [-1, -1, -1];
    for (let i = 0; i < 3; i++) m.w32(k + 0x10 + 4 * i, b[i]);
    for (let i = 0; i < 5; i++) m.w8(k + 0x1c + i, 0);
    (p.contract.cmClauses ?? [0, 0, 0, 0, 0]).forEach((v, i) => m.w8(k + 0x1c + i, v));
    m.w32(k + 0x21, Math.round((p.contract.cmClauseFee ?? 0) * cmGbp(g, p.loan?.from ?? p.club)));
    const j = p.contract.cmStart ?? p.joined ?? p.cmJoined;
    if (j) { const [d, y] = isoDay(j); m.w16(k + 0x25, d); m.w16(k + 0x27, y); m.w32(k + 0x29, leap(y)); }
    else { m.w32(k + 0x25, 0); m.w32(k + 0x29, 0); }
    const [d, y] = isoDay(p.contract.expires); m.w16(k + 0x2d, d); m.w16(k + 0x2f, y); m.w32(k + 0x31, leap(y));
    m.w8(k + 0x35, (p.contract.cmType ?? 2) | (p.contract.partTime ? 0x80 : 0));
    m.w8(k + 0x49, p.contract.cmB49 ? 1 : 0);
    const cc = p.cmContract;
    if (cc) { m.w8(k + 0x3d, cc.b3d); m.w8(k + 0x3e, cc.b3e); m.w8(k + 0x3f, cc.b3f); m.w8(k + 0x44, cc.b44); m.w8(k + 0x4e, cc.b4e ?? 0); }
    else { m.w8(k + 0x3d, 0); m.w8(k + 0x3e, 0); m.w8(k + 0x3f, 0); m.w8(k + 0x44, 0); m.w8(k + 0x4e, 0); }
    m.w32(k + 0x4a, -1);
  }
}

/** (cmContractGame.ts/cmWageGame.ts' adresser) MANAGER_MANAGER's klubposter à 73 bytes og TRANSFER_MANAGER's tabel */
const MMREC = 0x2b000000, TM0 = 0x5f000000;
type BoardRec = { w6?: number; w8?: number; wa?: number; wc?: number; d28?: number };
const managerOf = (sc: ReturnType<typeof scanOf>, cid: number) => { let r: import('./types').Staff | undefined; for (const s of sc.staffOf.get(cid) ?? []) if (s.role === 'manager') r = s; return r; };

/** klubbens felter på faste adresser (patchClub): saldoen, finanspostens tal, omdømmet, bestyrelsens vurderinger og stabens omdømme/alder/CA */
function clubFieldSig(g: GameState, cid: number, sc: ReturnType<typeof scanOf>): number {
  h1 = 0x811c9dc5; h2 = 0x9747b28c;
  const c = g.clubs[cid], fr = g.cmFin?.[cid];
  hv(c.balance); hn(clubRepMem(g, cid)); hv(g.cmTargetRep?.[cid]); hv(g.cmClubStat?.[cid]?.[0]);
  if (fr) { hv(fr.status); hv(fr.wb); hv(fr.top); hv(fr.cap14); hv(fr.ty?.[K.bought]); hv(fr.ty?.[K.sold]); }
  const br = g.cmBoard?.rec[cid] as BoardRec | undefined;
  if (br) { hv(br.w6); hv(br.w8); hv(br.wa); hv(br.wc); hv(br.d28); }
  for (const s of sc.staffOf.get(cid) ?? []) { hv(s.dob ? ageCm(s.dob, g.date) : 45); hv(s.cmRep?.[1]); hv(s.rep); }
  const mg = g.staff[c.manager ?? -1];
  if (mg) { hv(mg.ca); hv(mg.rep); hv(mg.cmPa); hv(mg.cmNp); }
  return sig();
}

/** skriver klubbens felter som buildWageMem (klubposten, staben, finansposten med +0x14 = 0x5968d0(fin, 0, −1)) og buildWantMem (manageren,
 *  bestyrelsen, writeBudgetInputs' +0x110/+0x118/+0x28) – kun med g.cmFin (ellers regner buildWageMem lønsummen 0x598370, og alt står i signaturen) */
function patchClub(g: GameState, M: WantMem, cid: number, sc: ReturnType<typeof scanOf>): void {
  const m = M.c.m, a = M.W.clubOf(cid), f = M.W.finOf(cid), club = g.clubs[cid], gbp = cmGbp(g, cid), idx = M.W.clubIdx(cid);
  if (!a || !f) return;
  m.w8(a + 0x64, g.cmFin?.[cid]?.status ?? g.cmClubStat?.[cid]?.[0] ?? 1);
  m.w16(a + 0x80, clubRepMem(g, cid));
  m.w16(TM0 + 0x10000 + 9 * idx + 5, g.cmTargetRep?.[cid] ?? 0);
  for (const s of sc.staffOf.get(cid) ?? []) {
    const st = M.W.npStaffOf!(s);
    // den spillende manager/træner (cmRetire.ts clubPlayingPlayer): posten er spillerens – buildWageMem skriver ikke stabens alder på den
    // (spillerens alder står der fra playerRec/patchPlayer); før overskrev den vedvarende hukommelse den, og et kopieret spil fik en anden værdi
    const pl = s.cmId !== undefined ? g.players[s.cmId] : undefined;
    if (!(pl && M.W.staffOf(pl) === st)) m.w8(st + 0x18, s.dob ? ageCm(s.dob, g.date) : 45);
    const np = m.u32(st + 0x69);
    if (np) m.w16(np + 0xa, s.cmRep?.[1] ?? (s.rep ?? 0) * 2);
  }
  const bal = Math.round(club.balance * gbp), r = g.cmFin?.[cid];
  m.w32(f, bal >>> 0); m.w32(f + 4, Math.floor(bal / 4294967296));
  m.w32(f + 0xc, r?.wb ?? 0); m.w32(f + 0x10, r?.top ?? 0);
  m.w32(f + 0x14, getMaxWage_5968d0(M.c, f, 0, -1));
  const k14 = r?.cap14;
  if (k14 !== undefined) m.w32(f + 0x14, k14);
  // buildWantMem: bestyrelsen, writeBudgetInputs, manageren (adressen, buildWageMem skrev i +0xcf – den sidste med jobbet manager)
  const br = g.cmBoard?.rec[cid] as BoardRec | undefined;
  if (br) { const ra = MMREC + 73 * idx; m.w16(ra + 6, br.w6!); m.w16(ra + 8, br.w8!); m.w16(ra + 0xa, br.wa!); m.w16(ra + 0xc, br.wc!); }
  const ty = r?.ty;
  const w64 = (x0: number, v: number) => { const x = Math.round(v); m.w32(x0, x >>> 0); m.w32(x0 + 4, Math.floor(x / 4294967296)); };
  w64(f + 0x110, ty?.[K.bought] ?? 0); w64(f + 0x118, ty?.[K.sold] ?? 0);
  if (g.cmBoard) m.w32(MMREC + 73 * cid + 0x28, br?.d28 ?? 0);
  const mg = g.staff[club.manager ?? -1], ms0 = managerOf(sc, cid), ms = ms0 ? M.W.npStaffOf!(ms0) : 0;
  if (mg && ms && m.u32(ms + 0x69)) {
    const np = m.u32(ms + 0x69);
    m.w16(np + 4, mg.ca ?? (mg.rep ?? 0) * 2); m.w16(np + 6, mg.cmPa ?? mg.ca ?? 0);
    mg.cmNp?.slice(0, 21).forEach((v, k) => m.w8(np + 0x0e + k, v));
  }
}

/** klubbens signatur (alt buildWageMem/buildWantMem/cmValueMem læser for klubben `cid`, undtagen felterne på faste adresser – patchPlayer/patchClub);
 *  `pf` får spillernes feltsignaturer */
function clubSig(g: GameState, cid: number, sc: ReturnType<typeof scanOf>, euro: Map<number, unknown>, pf: Map<number, number>, cf: Map<number, number>): number {
  const c = g.clubs[cid];
  const players = squad(cid).filter((p) => !p.loan).concat(sc.loanedOut.get(cid) ?? []);
  for (const p of players) pf.set(p.id, playerFieldSig(g, p));
  cf.set(cid, clubFieldSig(g, cid, sc));
  h1 = 0x811c9dc5; h2 = 0x9747b28c;
  hn(cid); hs(c.name); hv(c.nation); hv(c.league); hv(c.facilities); hv(c.manager); hv(c.cmPrefs);
  if (!g.cmFin) hn(cf.get(cid)!);
  hv(cmGbp(g, cid)); hv(g.cmFinRaw?.[cid]); hv(g.cmClubStat?.[cid]?.[2]);
  const fr = g.cmFin?.[cid];
  hv(!!fr); hv(fr?.chair);
  const cr = g.cmCrowd?.[cid];
  hv(cr); if (cr && cr[4] >= 0) hv(g.cmCity33?.[cr[4]]);
  hv(!!g.cmBoard?.rec[cid]);
  hn(cmEuroQualOf(g, cid)); hv(euro.get(cid)); hv(leagueOf(g, cid));
  const mg = g.staff[c.manager ?? -1];
  hv(mg?.id); hv(mg?.cmMem); hv(mg?.cmNp?.length); hv(managerOf(sc, cid)?.id);
  
  for (const p of players) hashPlayerShape(p);
  hn(0x7fff0011);
  for (const s of sc.staffOf.get(cid) ?? []) { hn(s.id); hv(s.role); hv(s.nation); hv(s.dob); hv(s.cmJoined); hv(s.wage); hv(s.cmMem); hv(s.cmHid); hv(s.club); }
 
  return sig();
}

/** de globale inddata (datoen selv skrives direkte – patchDate) */
function globalSig(g: GameState): number {
  h1 = 0x811c9dc5; h2 = 0x9747b28c;
  const [d, y] = isoDay(g.date);
  hn(d >= 181 ? y : y - 1); hn(cmMaxContractYears(g)); hv(g.seed); hv(g.activeNations); hv(g.cmStaffMem); hv(!!g.cmBoard); hv(g.cmMemN);
  hv(g.cmCompRep); hv(g.cmNation76); hv(g.cmNation7e); hv(g.cmNation85); hv(g.cmNationRep); hv(g.cmGbp);
  hv(g.manager?.holiday); hv(g.userClub); hv(g.manager?.nation); hv(g.nations.length);
  return sig();
}

/** klubbernes europæiske turnering (writeEuroMem's club +0x1db: cmClubEuroComp for turneringernes klubber) */
function euroOf(g: GameState): Map<number, unknown> {
  const out = new Map<number, unknown>();
  for (const k in g.comps) {
    const c = g.comps[k];
    if (c.type !== 'continental' || c.finished) continue;
    for (const x of [...c.clubs, ...((c.meta?.cmAdd as number[] | undefined) ?? [])]) if (!out.has(x)) out.set(x, cmClubEuroComp(g, x)?.id ?? null);
  }
  return out;
}

interface Persist { M: WantMem; sig: Map<number, number>; pf: Map<number, number>; cf: Map<number, number>; gsig: number; stale: Set<number> }
const PERSIST = new WeakMap<GameState, Persist>();
/** (kontrol, scripts/value-mem-check.ts) den vedvarende hukommelse */
/** (hukommelse, 14/12 – game/dayMem.ts) slip den vedvarende værdihukommelse (~56 MB sider på Maximum 2029): bygges forfra ved næste brug, som efter gem + indlæsning */
export const persistForget = (g: GameState): void => { PERSIST.delete(g); };
export const persistMemOf = (g: GameState): WantMem | undefined => PERSIST.get(g)?.M;
/** målinger: fulde byggerier, små (ændrede klubber), rettede spillere/finansposter, kald, global genbygning, ændrede klubber (seneste) */
export const PERSIST_STATS = { full: 0, small: 0, smallClubs: 0, patched: 0, fin: 0, calls: 0, gsig: 0, stale: 0, tSig: 0, tPatch: 0, tVal: 0, tSmall: 0, tFull: 0 };
/** andelen af ændrede klubber, før den vedvarende hukommelse bygges igen */
const REBUILD_SHARE = 0.1;
const CHECK = typeof process !== 'undefined' && process.env?.CM_VALUE_CHECK === '1';

const patchDate = (M: WantMem, iso: string) => {
  const m = M.c.m, [d, y] = isoDay(iso);
  m.w16(G.TODAY, d); m.w16(G.TODAY + 2, y);
  m.w8(G.B_AE233C, cmAfter2330(iso));
};

/** +0x52 (£) for spillerne `ps` (alle med kontrakt og klub, ikke menneskets) via den vedvarende hukommelse – samme tal som
 *  cmValueMem(g, klubberne) + cmValueAt */
export function cmValuesPersist(g: GameState, ps: Player[]): Map<number, number> { return drain(cmValuesPersistGen(g, ps)); }
/** (13/12) cmValuesPersist som en dags generator: yield mellem bidder af klubberne (signaturerne, rettelserne, værdierne) – samme rækkefølge og tal */
export function* cmValuesPersistGen(g: GameState, ps: Player[]): DayGen<Map<number, number>> {
  PERSIST_STATS.calls++;
  const byClub = new Map<number, Player[]>();
  for (const p of ps) { const c = p.loan?.from ?? p.club; let l = byClub.get(c); if (!l) byClub.set(c, l = []); l.push(p); }
  let t = performance.now();
  const lap = (k: 'tSig' | 'tPatch' | 'tVal' | 'tSmall' | 'tFull') => { const n = performance.now(); PERSIST_STATS[k] += n - t; t = n; };
  const sc = scanOf(g), euro = euroOf(g), gsig = globalSig(g);
  let P = PERSIST.get(g);
  const sigs = new Map<number, number>(), pf = new Map<number, number>(), cf = new Map<number, number>();
  let k = 0;
  for (const cid of byClub.keys()) { if (++k % 150 === 0) yield; sigs.set(cid, clubSig(g, cid, sc, euro, pf, cf)); }
  yield;
  if (P && P.gsig === gsig) {
    for (const [cid, s] of sigs) if (P.sig.get(cid) !== s) P.stale.add(cid);
    PERSIST_STATS.stale = P.stale.size;
    if (P.stale.size > REBUILD_SHARE * byClub.size) P = undefined;
  } else { if (P) PERSIST_STATS.gsig++; P = undefined; }
  lap('tSig');
  if (!P) {
    PERSIST_STATS.full++;
    P = { M: cmValueMem(g, [...byClub.keys()]), sig: sigs, pf, cf, gsig, stale: new Set() };
    PERSIST.set(g, P);
    lap('tFull');
  } else {
    patchDate(P.M, g.date);
    // de uændrede klubber: spillernes felter og saldoen direkte i hukommelsen
    k = 0;
    for (const cid of byClub.keys()) {
      if (P.stale.has(cid) || !P.sig.has(cid)) continue;
      if (++k % 150 === 0) yield;
      const players = squad(cid).filter((p) => !p.loan).concat(sc.loanedOut.get(cid) ?? []);
      for (const p of players) { const s = pf.get(p.id)!; if (P.pf.get(p.id) !== s) { patchPlayer(g, P.M, p, cid); P.pf.set(p.id, s); PERSIST_STATS.patched++; } }
      if (g.cmFin && P.cf.get(cid) !== cf.get(cid)) { patchClub(g, P.M, cid, sc); P.cf.set(cid, cf.get(cid)!); PERSIST_STATS.fin++; }
    }
    lap('tPatch');
  }
  yield;
  const out = new Map<number, number>();
  const small: number[] = [];
  k = 0;
  for (const [cid, l] of byClub) {
    if (P.stale.has(cid) || !P.sig.has(cid)) { small.push(cid); continue; }
    if (++k % 150 === 0) yield;
    for (const p of l) { const st = P.M.W.staffOf(p); if (st) out.set(p.id, cmValueAt(P.M, st)); }
  }
  lap('tVal');
  if (small.length) {
    PERSIST_STATS.small++; PERSIST_STATS.smallClubs += small.length;
    yield;
    const Ms = cmValueMem(g, small);
    for (const cid of small) for (const p of byClub.get(cid)!) { const st = Ms.W.staffOf(p); if (st) out.set(p.id, cmValueAt(Ms, st)); }
    lap('tSmall');
  }
  if (CHECK) {
    const F = cmValueMem(g, [...byClub.keys()]);
    for (const p of ps) {
      const st = F.W.staffOf(p), v = st ? cmValueAt(F, st) : undefined;
      if (v !== out.get(p.id)) throw new Error(`cmValuePersist ${g.date}: spiller ${p.id} (klub ${p.loan?.from ?? p.club}${P.stale.has(p.loan?.from ?? p.club) ? ' ændret' : ''}) vedvarende ${out.get(p.id)} frisk ${v}`);
    }
  }
  return out;
}
