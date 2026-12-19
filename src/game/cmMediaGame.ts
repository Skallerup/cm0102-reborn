// Mediets historier (Media 0xb6b7c8 – type 2 formkritik → type 9 "Media question purchase of X") – TRIN 1 af porten
// (~/cm0102-engine/notes/media-morale.md, "Porteringsomfang for 2 → 9"): de mekanisk oversatte funktioner (cmGen/f_*.ts, tools/x86ts.py) og
// hukommelsen til historiekaldet 0x72c1f0(staff, klub, type, 0, 0) (this = mediet [0xb6b7c8]). INTET er koblet på spillet endnu: modulet
// importeres kun af kontrollen (tests/cmMediaGame.test.ts, scripts/cm-media-check.ts), og oversættelserne registreres kun, mens et kald
// kører (withMediaImpls) – resten af motoren ser dem ikke.
//
// Oversat (kæden fra 0x72c1f0): 0x757da0 Media::has_logged_story (+ bsearch 0x946464 med sammenligningen 0x757ee0), 0x757fa0, 0x547af0,
// 0x5481a0, 0x7dab90 (+0x54a3f0), 0x7e4750 (+0x4afa80), 0x7e4de0, 0x546ab0 (+0x7c1e30 PlayerStats med 0x7c2150/0x7c3920), 0x8d1da0
// (modtagerne), 0x72b940 (+0x4b02e0 → tabellen 0x4a4850 med sorteringen 0x4ad1a0/0x4a2ec0 og ligaens op-/nedrykning 0x684790/0x6847b0, 0x5480f0), NewsItem-konstruktøren 0x77bbe0 og pladserne 0x785790.
// Trin 2: 0x5470d0, 0x867700, 0x733a60, 0x757a50; trin 3: 0x735870/0x736720, 0x755340. Ikke porteret endnu (kaldet kaster MediaStop): 0x741020/0x736c00 (trin 4), 0x4d8610 (grænse),
// 0x733a60, 0x74b060, 0x757a50 (loggen), 0x7861e0 (leveringen → spillets addNews), 0x755340, 0x62c400, 0x5b2ae0, 0x8972c0/0x896660, 0x4a2e10.
//
// Mediets objekt (0x757da0): +0 loggens poster (0x17 bytes: +0 staff-id, +4 klub-id, +9 undertype (word), +0xb nyhedstype (dword), +0xf dato),
// +8 antallet (sorteret – bsearch). buildMediaMem lægger et tomt medie på spillets data (loggen skal leve i carry.ts, når kæden kobles på).
import type { GameState, Player } from './types';
import type { CmCtx } from './cmMem';
import { buildWantMem, type WantMem } from './cmContractGame';
import { dayStep, SLICE_STATS, drain, type DayGen } from './dayProgress';
import { buildSlWantMemGen } from './cmSlMem';
import { humanClub_600a50 } from './cmWageGame';
import { ensureImpls } from './cmGen/impls';
import { writeSlots } from './cmContractManager';
import { implGet, implIsGen, registerImpl, unregisterImpl, QSORT_CMP, type Impl } from './cmGen/x86';
import type { CmMem } from './cmMem';
import { f_72c1f0 } from './cmGen/f_72c1f0';
import { f_5cfa8b } from './cmGen/f_5cfa8b';
import { f_5cff5e } from './cmGen/f_5cff5e';
import { f_76d940 } from './cmGen/f_76d940';
import { f_7c1a60 } from './cmGen/f_7c1a60';
import { f_72bbf0 } from './cmGen/f_72bbf0';
import { f_743370 } from './cmGen/f_743370';
import { f_74b060 } from './cmGen/f_74b060';
import { f_4a2e10 } from './cmGen/f_4a2e10';
import { f_732c80 } from './cmGen/f_732c80';
import { f_738340 } from './cmGen/f_738340';
import { f_7386f0 } from './cmGen/f_7386f0';
import { f_8674e0 } from './cmGen/f_8674e0';
import { f_736c00 } from './cmGen/f_736c00';
import { f_741020 } from './cmGen/f_741020';
import { f_757da0 } from './cmGen/f_757da0';
import { f_757ee0 } from './cmGen/f_757ee0';
import { f_757fa0 } from './cmGen/f_757fa0';
import { f_547af0 } from './cmGen/f_547af0';
import { f_5481a0 } from './cmGen/f_5481a0';
import { f_7dab90 } from './cmGen/f_7dab90';
import { f_54a3f0 } from './cmGen/f_54a3f0';
import { f_7e4750 } from './cmGen/f_7e4750';
import { f_4afa80 } from './cmGen/f_4afa80';
import { f_7e4de0 } from './cmGen/f_7e4de0';
import { f_546ab0 } from './cmGen/f_546ab0';
import { f_7c1e30 } from './cmGen/f_7c1e30';
import { f_7c2150 } from './cmGen/f_7c2150';
import { f_7c3920 } from './cmGen/f_7c3920';
import { f_8d1da0 } from './cmGen/f_8d1da0';
import { f_72b940 } from './cmGen/f_72b940';
import { f_4b02e0 } from './cmGen/f_4b02e0';
import { f_4a4850 } from './cmGen/f_4a4850';
import { f_5480f0 } from './cmGen/f_5480f0';
import { f_77bbe0 } from './cmGen/f_77bbe0';
import { f_785790 } from './cmGen/f_785790';
import { f_4ad1a0 } from './cmGen/f_4ad1a0';
import { f_4a2ec0 } from './cmGen/f_4a2ec0';
import { f_684790 } from './cmGen/f_684790';
import { f_6847b0 } from './cmGen/f_6847b0';
import { f_544710 } from './cmGen/f_544710';
import { f_5470d0 } from './cmGen/f_5470d0';
import { f_549cf0 } from './cmGen/f_549cf0';
import { f_5b2ae0 } from './cmGen/f_5b2ae0';
import { f_5fbd00 } from './cmGen/f_5fbd00';
import { f_5fbe20 } from './cmGen/f_5fbe20';
import { f_5fea50 } from './cmGen/f_5fea50';
import { f_62c3d0 } from './cmGen/f_62c3d0';
import { f_62c400 } from './cmGen/f_62c400';
import { f_62c590 } from './cmGen/f_62c590';
import { f_62c680 } from './cmGen/f_62c680';
import { f_62e700 } from './cmGen/f_62e700';
import { f_62ed70 } from './cmGen/f_62ed70';
import { f_6e6340 } from './cmGen/f_6e6340';
import { f_733a60 } from './cmGen/f_733a60';
import { f_76d780 } from './cmGen/f_76d780';
import { f_76e040 } from './cmGen/f_76e040';
import { f_7c1950 } from './cmGen/f_7c1950';
import { f_867700 } from './cmGen/f_867700';
import { f_896660 } from './cmGen/f_896660';
import { f_8972c0 } from './cmGen/f_8972c0';
import { f_8c7260 } from './cmGen/f_8c7260';
import { f_757ea0 } from './cmGen/f_757ea0';
import { f_757a50 } from './cmGen/f_757a50';
import { f_735870 } from './cmGen/f_735870';
import { f_736720 } from './cmGen/f_736720';
import { f_755340 } from './cmGen/f_755340';
import { f_541f90 } from './cmGen/f_541f90';
import { f_547940 } from './cmGen/f_547940';
import { f_867560 } from './cmGen/f_867560';
import { f_744240 } from './cmGen/f_744240';
import { f_75b6e0 } from './cmGen/f_75b6e0';
import { f_75cfc0 } from './cmGen/f_75cfc0';
import { f_757f30 } from './cmGen/f_757f30';
import { f_5fa7d0 } from './cmGen/f_5fa7d0';
import { f_72b810 } from './cmGen/f_72b810';
import { f_76e070 } from './cmGen/f_76e070';
import { f_7751e0 } from './cmGen/f_7751e0';
import { punditList, writePunditMem } from './cmPundits';
import { nationalManager } from './cmVirtual';
import { ST, cmGeneratedNow } from './cmPlayerData';

/** de oversatte funktioner i mediekæden (adresse → oversættelse) */
export const MEDIA_GEN: Record<number, Impl> = {
  0x72c1f0: f_72c1f0, 0x757da0: f_757da0, 0x757ee0: f_757ee0, 0x757fa0: f_757fa0, 0x547af0: f_547af0, 0x5481a0: f_5481a0,
  0x7dab90: f_7dab90, 0x54a3f0: f_54a3f0, 0x7e4750: f_7e4750, 0x4afa80: f_4afa80, 0x7e4de0: f_7e4de0, 0x546ab0: f_546ab0,
  0x7c1e30: f_7c1e30, 0x7c2150: f_7c2150, 0x7c3920: f_7c3920, 0x8d1da0: f_8d1da0, 0x72b940: f_72b940, 0x4b02e0: f_4b02e0,
  0x4a4850: f_4a4850, 0x4ad1a0: f_4ad1a0, 0x4a2ec0: f_4a2ec0, 0x684790: f_684790, 0x6847b0: f_6847b0, 0x5480f0: f_5480f0, 0x77bbe0: f_77bbe0, 0x785790: f_785790,
  // trin 2: 0x5470d0 (+0x6e6340 bedømmelsen med konditionen 0x62c590/0x62ed70/0x62c400/0x62c680/0x62e700 og 0x7c1950/0x8c7260/0x62c3d0, 0x896660
  // (+0x5fbd00/0x5fbe20/0x5fea50), 0x8972c0, 0x5b2ae0), 0x867700 (+0x549cf0), personlighedsgrenen 0x733a60, moralen 0x544710, 0x76d780/0x76e040
  0x544710: f_544710, 0x5470d0: f_5470d0, 0x549cf0: f_549cf0, 0x5b2ae0: f_5b2ae0, 0x5fbd00: f_5fbd00, 0x5fbe20: f_5fbe20, 0x5fea50: f_5fea50, 0x62c3d0: f_62c3d0, 0x62c400: f_62c400, 0x62c590: f_62c590, 0x62c680: f_62c680, 0x62e700: f_62e700, 0x62ed70: f_62ed70, 0x6e6340: f_6e6340, 0x733a60: f_733a60, 0x76d780: f_76d780, 0x76e040: f_76e040, 0x7c1950: f_7c1950, 0x867700: f_867700, 0x896660: f_896660, 0x8972c0: f_8972c0, 0x8c7260: f_8c7260, 0x757ea0: f_757ea0, 0x757a50: f_757a50,
  // trin 3: computerklubbens svar 0x735870 (+0x736720) og køen 0x755340 (+0x541f90, 0x547940, 0x867560); grænsen 0x4d8610 (transferønsket) kaster MediaStop
  0x735870: f_735870, 0x736720: f_736720, 0x755340: f_755340, 0x541f90: f_541f90, 0x547940: f_547940, 0x867560: f_867560,
  // trin 5a: computerklubbens historie 0x741020 (+0x4a2e10 float) og moralen 0x736c00 (+0x732c80, 0x738340, 0x7386f0, 0x8674e0) – de funktioner af
  // lukningen (≈500), unicorn rammer på k-2001-10-13 (cm-media-check FNS=1); resten kaster MediaStop, til de rammes
  0x4a2e10: f_4a2e10, 0x732c80: f_732c80, 0x738340: f_738340, 0x7386f0: f_7386f0, 0x8674e0: f_8674e0, 0x736c00: f_736c00, 0x741020: f_741020,
  // trin 5a (2): ramt på k-2002-02-16 (SAMPLE=3): 0x72bbf0, 0x743370 og 0x200200-blokkens 0x74b060 (--conv '7e4750=3,cdecl 7e4de0=3,cdecl')
  0x72bbf0: f_72bbf0, 0x743370: f_743370, 0x74b060: f_74b060,
  // trin 5g: den positive historie 0x744240 (0x2b/0x33/0x34; NewsItem 0xbdd) + 0x5fa7d0, 0x72b810, 0x76e070, 0x7751e0
  0x744240: f_744240, 0x5fa7d0: f_5fa7d0, 0x72b810: f_72b810, 0x76e070: f_76e070, 0x7751e0: f_7751e0,
  // trin 5j: 0x5ce2d0's historiegrene (storyCall_pre): 0x76d940 (landsholdsturneringerne); 0x7c3a40 registreres i storyCall_pre; 0x7c1a60 (seneste karakter)
  0x76d940: f_76d940, 0x7c1a60: f_7c1a60,
  // klubskiftets historier fra 0x758200 (cmSaleUpset.ts): 0x75b6e0 (NewsItem 0xbe5, købet) og 0x75cfc0 (0xbe4, salget) + klubbens medietype 0x757f30
  0x75b6e0: f_75b6e0, 0x75cfc0: f_75cfc0, 0x757f30: f_757f30,
};

/** trin 3's oversættelser (computerklubbens svar og køen) – kontrolleret mod unicorn 1075/1075 (cm-media-check.ts, trin 4 30/11; fixturen dækker dem) */
export const MEDIA_TRIN3: ReadonlySet<number> = new Set([0x735870, 0x736720, 0x755340, 0x541f90, 0x547940, 0x867560]);

/** et kald til en funktion, der endnu ikke er porteret (adr) – kæden stopper dér */
export class MediaStop extends Error {
  adr: number;
  constructor(adr: number) { super(`cmMedia: 0x${adr.toString(16)} er ikke porteret`); this.adr = adr; }
}

/** fejlboksene og statuslinjen (kun på fejlstier): intet */
const NOP = new Set([0x944cff, 0x90d130, 0x944c9f, 0x5e8290]);

/** kører f med mediekædens oversættelser registreret (de fjernes bagefter – ingen virkning på resten af motoren) */
let MEDIA_ADRS: number[] | null = null;
const MINE: number[] = [];
export function withMediaImpls<T>(f: () => T, skip?: ReadonlySet<number>, only?: readonly number[]): T {
  ensureImpls();
  // (hastighed, trin 5k: ≈13.500 kald pr. dag fra 0x5ce2d0's historiegrene) adresselisten én gang; ingen nye lister pr. kald (ikke genindtrædende)
  const adrs = only ?? (MEDIA_ADRS ??= Object.keys(MEDIA_GEN).map(Number));
  const mine = MINE.length ? [] : MINE;
  for (const a of adrs) if (!implGet(a) && !skip?.has(a)) { mine.push(a); registerImpl(a, MEDIA_GEN[a]); }
  const cmp = !QSORT_CMP[0x757ee0];
  if (cmp) QSORT_CMP[0x757ee0] = logCmp_757ee0;
  try { return f(); } finally { for (const a of mine) unregisterImpl(a); mine.length = 0; if (cmp) delete QSORT_CMP[0x757ee0]; }
}

/** 0x757ee0 – loggens sammenligning (qsort i 0x757a50, bsearch i 0x757da0): +8 staff, +0xc klub, +0x13 nyhedstype (32-bit forskel), så
 *  undertypen +0x11 (word, med fortegn); null-poster: a = 0 → −1, b = 0 → 1 */
function logCmp_757ee0(m: CmMem, a: number, b: number): number {
  if (!a) return -1;
  if (!b) return 1;
  for (const o of [8, 0xc, 0x13]) { const x = m.u32(a + o), y = m.u32(b + o); if (x !== y) return (x - y) | 0; }
  return (m.s16(a + 0x11) - m.s16(b + 0x11)) | 0;
}

/** CmCtx for mediekæden: menneskets klub 0x600a50 (cmWageGame.ts), fejlboksene = 0, `extra` (spillets adapter) og ellers MediaStop */
export function mediaCtx(base: Pick<CmCtx, 'm' | 'rand'>, extra?: (adr: number, a: number[]) => number | undefined): CmCtx {
  const c: CmCtx = {
    m: base.m,
    rand: (n) => base.rand(n),
    call(adr, ...a) {
      const v = extra?.(adr, a);
      if (v !== undefined) return v;
      if (adr === 0x600a50) return humanClub_600a50(c, a[0] >>> 0, a[1]) ? 1 : 0;
      if (NOP.has(adr)) return 0;
      // håndporte, der kalder videre med c.call (0x4cf5f0 → 0x540a50 B-holdets moderklub): den registrerede håndport (impls.ts)
      if (adr === 0x540a50) return implGet(adr)!(c, 0, a);
      throw new MediaStop(adr);
    },
  };
  return c;
}

/** 0x72c1f0(staff, klub, type, 0, 0) med this = mediet: { ret } når kæden løb til ende, ellers { stop } = første ikke-porterede kald */
export function storyCall_72c1f0(c: CmCtx, media: number, staff: number, club: number, type: number, skip?: ReadonlySet<number>): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    try { return { ret: f_72c1f0(c, media, [staff, club, type, 0, 0]) }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    }
  }, skip);
}

/** 0x741020(staff, klub, type, svar) med this = mediet (trin 5o): menneskets svar fra "Select Media Response" (Ok 0x742de0, 0x743275) */
export function storyCall_741020(c: CmCtx, media: number, staff: number, club: number, type: number, ans: number): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    try { return { ret: f_741020(c, media, [staff, club, type, ans]) }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    }
  });
}

/** 0x744240(staff, klub, type, x) med this = mediet (trin 5g): som storyCall_72c1f0 */
export function storyCall_744240(c: CmCtx, media: number, staff: number, club: number, type: number, x = 0, sl842c00?: (staff: number, flag: number) => void): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    // 0x744eee: Shortlist_Manager 0x842c00(staff, 1) på [[0xde1f54]+0x856] (spilleren tilbydes klubberne) – ønskelisternes egen hukommelse
    // (cmShortlistGame.ts cmSlOffer842c00, som kontraktmanagerens kald); i mediets hukommelse kun noteret. Før: ønskelisternes globalt
    // registrerede oversættelse kørte på mediets hukommelse og stoppede ved 0x6e6340 (c.call i cmSlEval.ts → MediaStop) – resten af
    // 0x744240 (rand([0xae235c]), 0x547a10 …) kørte aldrig (trin 5g: 4/2/8 stop pr. frø).
    const prev = implGet(0x842c00), gen = implIsGen(0x842c00);
    registerImpl(0x842c00, (_c, _e, a) => { sl842c00?.(a[0] >>> 0, a[1] | 0); return 0; });
    try { return { ret: f_744240(c, media, [staff, club, type, x]) }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    } finally { if (prev) registerImpl(0x842c00, prev, gen); else unregisterImpl(0x842c00); }
  });
}

/** 0x75b6e0(P, NY, art, 1, T) / 0x75cfc0(GL, NY, P, T) med this = mediet (klubskiftets historier fra 0x758200, cmSaleUpset.ts) */
export function storyCall_sale(c: CmCtx, media: number, fn: 0x75b6e0 | 0x75cfc0, args: number[]): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    try { return { ret: (fn === 0x75b6e0 ? f_75b6e0 : f_75cfc0)(c, media, args) }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    }
  });
}

/** trin 5j: 0x5ce2d0's historiegrene 0x5cfa8b–0x5d0601 (klagerne +0x45 0x80000/0x1000000/0x100000/0x200000/0x2000000/0x4000000/0x8000000/
 *  0x40000, +0x40-begivenhederne, 0x842c00 og historierne 0x23/0x2b/0x33) – oversat som STYKKER af 0x5ce2d0 (x86ts.py --regs --stop
 *  5cff43,5d029b,5d05e8,5d0601,5d0e23,5d0e21,5d2392,5d352d --conv 6e86d0=5,cdecl,this; indgang 0x5cfa8b, efter 0x72c1f0(0x23) 0x5cff5e).
 *  frame = rammens ord fra esp+4 (args[0..2] = esi kontrakt, ebp staff, edi; [esp+0x1c] klubben, [esp+0x27] lejet, [esp+0x40] spillerposten).
 *  Svar: stopadressen (0x5cff43 → 0x72c1f0(staff, klub, 0x23, 0, 0); 0x5d029b → 0x744240(staff, klub, 0x2b, 0); 0x5d05e8 → 0x744240(staff,
 *  [staff+0x24], 0x33, 0); 0x5d0601 → udløseren; 0x5d0e23/0x5d0e21 → videre uden historie) eller stop (MediaStop). */
/** MEDIA_GEN-funktionerne, stykkerne 0x5cfa8b/0x5cff5e når (lukningen af deres kald – ≈24 af ≈100 registreringer pr. kald; en manglende
 *  ville stoppe kæden med MediaStop og ses i storyStats.pre) */
const PRE_IMPLS = [0x4a4850, 0x4b02e0, 0x547af0, 0x549cf0, 0x5fea50, 0x62c3d0, 0x62c400, 0x62c590, 0x62c680, 0x62e700, 0x62ed70, 0x6e6340, 0x76d780,
  0x76d940, 0x76e040, 0x7751e0, 0x7c1950, 0x7c1a60, 0x7c1e30, 0x7c2150, 0x7c3920, 0x8674e0, 0x867700, 0x8c7260];
export function storyCall_pre(c: CmCtx, frame: number[], resume: boolean, sl842c00: (staff: number, flag: number) => void,
  apps7c3a40: (staff: number, club: number) => number): { ret?: number; stop?: number } {
  return withMediaImpls(() => {
    const prev = implGet(0x842c00), gen = implIsGen(0x842c00);
    registerImpl(0x842c00, (_c, _e, a) => { sl842c00(a[0] >>> 0, a[1] | 0); return 0; });
    // 0x7c3a40(staff, klub): spillerens kampe for klubben (+4 i historikrækkerne 0x7c3e40 med klub-id'et; staff-id ≥ antal → 0) – historikken
    // ligger i originalens PlayerStats-fil (0x58f120), som hukommelsen ikke har: svaret kommer fra spillets karrierelinjer (kalderen)
    registerImpl(0x7c3a40, (_c, _e, a) => apps7c3a40(a[0] >>> 0, a[1] >>> 0) & 0xffff);
    // 0x48f340(this = turneringsobjektet, ud): turneringens første kamps dato – writeIntlMem lægger VM's i objektets +0x10 (uden: Date-standarden 0x54a110)
    registerImpl(0x48f340, (cc, e, a) => {
      const o = e >>> 0, out = a[0] >>> 0, mm = cc.m;
      if (o === INTLCOMP_OBJ) { mm.w32(out, mm.u32(o + 0x10)); mm.w32(out + 4, mm.u32(o + 0x14)); } else { mm.w16(out, 0x28); mm.w16(out + 2, 0x7b4); mm.w32(out + 4, 1); }
      return out;
    });
    try { return { ret: (resume ? f_5cff5e : f_5cfa8b)(c, 0, frame) >>> 0 }; } catch (e) {
      if (e instanceof MediaStop) return { stop: e.adr };
      throw e;
    } finally { if (prev) registerImpl(0x842c00, prev, gen); else unregisterImpl(0x842c00); unregisterImpl(0x7c3a40); unregisterImpl(0x48f340); }
  }, undefined, PRE_IMPLS);
}

/** originalens klubtabel [0xae23b4] på spillets data: indlæsningen (0x5267c0 database_trim_club_table) beholder klubberne og nummererer
 *  dem fortløbende i databasens rækkefølge (stigende id – kontrolleret mod oraklets start 14/7-2001: samme rækkefølge for alle fælles klubber);
 *  spillets klubber er netop de beholdte (newgame.ts memKeep), landsholdene er ikke med (de ligger bagefter i originalens tabel) */
export function clubTable(g: GameState): number[] {
  // (11/12) + klubberne uden land, 0x5267c0 også beholder (GameState.cmMemNoNat – ikke i g.clubs; deres poster er tomme: +0x57 = 0, så fx
  // 0x4b02e0 @0x4b02f4 afviser dem, når 0x72b940 trækker en af dem)
  const ids = Object.keys(g.clubs).map(Number);
  for (const id of g.cmMemNoNat ?? []) if (!g.clubs[id]) ids.push(id);
  return ids.sort((a, b) => a - b);
}

/** mediets objekt i den byggede hukommelse (uden for alle poster – samme område som cmContractGame.ts's faste tabeller) */
export const MEDIA_OBJ = 0x7f100000;
const MEDIA_LOG = 0x7f101000;
const PUNDIT_OBJ = 0x7f400000;

export interface MediaMem { W: WantMem; c: CmCtx; media: number }

const INJ_OBJ = 0x7f110000, INJ_ARR = 0x7f111000, INJ_REC = 0x7f200000;
/** Injury-objektet [0xb63d28] (cm-fitness.md) fra spillernes Player.cmFit: +0 → 31-bytes poster pr. staff-id (+0 Date for seneste opdatering,
 *  +8 Fitness, +0xa kampkondition, +0xc træthed, +0xe skadeindeks (−1), +0x12/+0x13 tilbagevendende type/niveau, +0x1c, +0x1d seneste type,
 *  +0x1e belastning), +4 → 48-bytes skader (+0 type, +0x1a 0xff, +0x20 startdato, +0x28/+0x2a/+0x2c/+0x2e), +8 antal. Uden objektet springer
 *  0x5470d0 trætheden 0x62c3d0 over (@0x547457 – originalen trækker rand(500)), og 0x6e6340's kondition går en anden vej (cm-media-game.ts). */
function writeInjuryMem(g: GameState, W: WantMem, m: CmMem): void {
  const date = (a: number, dn: number) => {
    const iso = new Date(dn * 86400000).toISOString(), y = +iso.slice(0, 4);
    m.w16(a, dn - Math.round(Date.UTC(y, 0, 1) / 86400000)); m.w16(a + 2, y);
    m.w32(a + 4, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
  };
  let nInj = 0;
  for (const p of Object.values(g.players)) {
    const f = p.cmFit, st = f ? W.W.staffOf(p) : 0;
    if (!f || !st) continue;
    const r = (INJ_REC + 31 * m.s32(st)) >>> 0;
    date(r, f.d);
    m.w16(r + 8, f.f); m.w16(r + 0xa, f.mc); m.w16(r + 0xc, f.fat);
    m.w32(r + 0xe, f.inj ? nInj : -1);
    m.w8(r + 0x12, f.rt); m.w8(r + 0x13, f.rl); m.w8(r + 0x1c, f.b1c); m.w8(r + 0x1d, f.lt); m.w8(r + 0x1e, f.load);
    if (f.inj) {
      const q = (INJ_ARR + 48 * nInj++) >>> 0;
      m.w8(q, f.inj.t); m.w8(q + 0x1a, 0xff); date(q + 0x20, f.inj.d);
      m.w16(q + 0x28, f.inj.w28); m.w16(q + 0x2a, f.inj.w2a); m.w16(q + 0x2c, f.inj.w2c); m.w16(q + 0x2e, f.inj.w2e);
    }
  }
  m.w32(INJ_OBJ, INJ_REC); m.w32(INJ_OBJ + 4, INJ_ARR); m.w32(INJ_OBJ + 8, nInj);
  m.w32(0xb63d28, INJ_OBJ);
}

/** 'åååå-mm-dd' → [dag i året (0 = 1/1), år] (originalens Date +0/+2) */
function isoDayOf(iso: string): [number, number] {
  const y = +iso.slice(0, 4);
  return [Math.round((Date.UTC(y, +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(y, 0, 1)) / 86400000), y];
}

/** landsholdets A-hold i klubtabellen: indeks = de beholdte klubber + landets nummer (nat_club.dat efter club.dat; U21-holdene et antal lande
 *  efter – natClubId i cmVirtual.ts; 0x53b900: id ≥ [0xae235c] − 2·[0xae2350]) */
export const natClubIdx = (nClubs: number, n: number) => nClubs + n;

/** (0x34/0x33) landsholdenes A-hold i mediets klubtabel – de felter 0x744240 (og 0x7e4750/0x4afa80) læser af landsholdsklubben: +0 id,
 *  +0x53 landet, +0x57 = 0 (ingen division; 0x53b900 springer divisionstesten over),
 *  +0x80 omdømmet (nat_club.dat – g.intl.info, som cmIntl.ts teamRep), +0xcf landstræneren (nationalManager: personpost +0x24 = holdet,
 *  +0x28 = 5, de skjulte +0x56..+0x5d og fødselsdatoen som klubmanagerne ovenfor). Uden landstræner: +0xcf = 0 → 0x744240 stopper
 *  (0x7442b4), som originalen med et ledigt job. */
function writeNatClubs(g: GameState, W: WantMem, m: CmMem, nClubs: number): void {
  const base = m.u32(0xae23b4);
  for (let n = 0; n < g.nations.length; n++) {
    const a = (base + 0x245 * natClubIdx(nClubs, n)) >>> 0, na = W.W.natOf(n);
    m.w32(a, natClubIdx(nClubs, n));
    m.w32(a + 0x53, na);
    m.w16(a + 0x80, g.intl?.info?.[n]?.rep ?? g.cmNationRep?.[n] ?? 0);
    const mg = nationalManager(g, n), ms = mg && W.W.npStaffOf ? W.W.npStaffOf(mg) : 0;
    if (!mg || !ms) continue;
    m.w32(a + 0xcf, ms);
    m.w32(ms + 0x24, a); m.w8(ms + 0x28, 5);
    (mg.cmHid ?? []).slice(0, 8).forEach((v, k) => m.w8(ms + 0x56 + k, v));
    if (mg.dob) {
      const [d, y] = isoDayOf(mg.dob.slice(0, 10));
      m.w16(ms + 0x10, d); m.w16(ms + 0x12, y); m.w32(ms + 0x14, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
    }
  }
}

const HOST_OBJ = 0x7f170000, HOST_ARR = 0x7f171000;
/** HostCountry [0xb5e134] (0x5fa7d0(turnering, &vært1, &vært2) – 0x744240 skriver værterne i plads 0x1b/0x1c; 0x33-teksten 0x7483d2 nævner dem):
 *  +0 rækkerne (0x22 bytes: +0 turnering, +4 år, +6/+0xa værtsparrene · 3, +0x1e valget: −3 = det første par, −2 = uafgjort, ≥ 0 parrets indeks),
 *  +4 antallet (word). Rækkerne fra dagsbilledet k-2001-10-13 (57, i rækkefølge) med det valgte par; de 13 uafgjorte (−2) springer 0x5fa7d0 over og er
 *  udeladt (HostCountry::daily_update 0x5fa850's senere valg og rækkernes sletning efter slutrunden er ikke porteret). [turnering, år, vært1, vært2] */
const HOST_ROWS: [number, number, string, string][] = [
  [327, 0, 'France', ''],
  [104, 0, 'Spain', ''],
  [109, 0, 'Australia', ''],
  [390, 0, 'Australia', 'New Zealand'],
  [328, 0, 'Denmark', ''],
  [403, 0, 'South Korea', ''],
  [325, 0, 'Japan', ''],
  [326, 0, 'Scotland', ''],
  [199, 2001, 'Argentina', ''],
  [407, 2001, 'Colombia', ''],
  [404, 2002, 'South Korea', 'Japan'],
  [199, 2002, 'Mexico', ''],
  [408, 2002, 'Egypt', ''],
  [407, 2003, 'Peru', ''],
  [199, 2003, 'Uruguay', ''],
  [199, 2004, 'Brazil', ''],
  [405, 2004, 'Greece', ''],
  [406, 2004, 'Portugal', ''],
  [408, 2004, 'Sudan', ''],
  [399, 2004, 'Singapore', ''],
  [407, 2005, 'Venezuela', ''],
  [199, 2005, 'Paraguay', ''],
  [404, 2006, 'Germany', ''],
  [199, 2006, 'USA', ''],
  [408, 2006, 'Tunisia', ''],
  [407, 2007, 'Argentina', ''],
  [408, 2008, 'Cameroon', ''],
  [405, 2008, 'Germany', ''],
  [399, 2008, 'Japan', ''],
  [407, 2009, 'Brazil', ''],
  [408, 2010, 'Nigeria', ''],
  [407, 2011, 'Paraguay', ''],
  [405, 2012, 'Italy', ''],
  [408, 2012, 'Morocco', ''],
  [399, 2012, 'China', ''],
  [408, 2014, 'Algeria', ''],
  [405, 2016, 'Japan', ''],
  [408, 2016, 'Ghana', 'Nigeria'],
  [399, 2016, 'South Korea', ''],
  [405, 2020, 'Mexico', ''],
  [399, 2020, 'Lebanon', ''],
  [405, 2024, 'Canada', ''],
  [405, 2028, 'Spain', ''],
  [405, 2032, 'Australia', '']
];
function writeHostMem(g: GameState, m: CmMem): void {
  const nat = (nm: string) => (nm ? g.nations.findIndex((x) => x.name === nm) : -1);
  m.w32(0xb5e134, HOST_OBJ); m.w32(HOST_OBJ, HOST_ARR); m.w16(HOST_OBJ + 4, HOST_ROWS.length);
  HOST_ROWS.forEach(([c, y, a, b], i) => {
    const r = HOST_ARR + 0x22 * i;
    m.w32(r, c); m.w16(r + 4, y); m.w32(r + 6, nat(a)); m.w32(r + 0xa, nat(b)); m.w8(r + 0x1e, 0xfd);
  });
}

const NATROW_OBJ = 0x7f140000, NATROW = 0x7f141000, INTLCOMP_OBJ = 0x7f150000, COMPREC = 0x7f160000;
/** (0x33, 0x5d02b5–0x5d05e8) landsholdsdelen af hukommelsen, som 0x5ce2d0's 0x33-gren læser:
 *  - staff +0x24 = landsholdets klub, +0x28 = 11 for truppernes spillere (oraklet: 1.166 spillere k-2001-10-13, A-hold 1920+n og U21 2133+n; truppen
 *    bliver stående til næste udtagelse – cmIntlSquad.ts sq[n][slot]: 0 A, 1 'B' → A-holdets klub, 2 U21; den seneste udtagelse vinder);
 *    U21-holdene i klubtabellen efter A-holdene (+0 indeks, +0x53 landet; ingen landstræner i oraklet → +0xcf = 0, 0x744240 stopper @0x7442b4);
 *  - nationsrækkerne [[0xb74318]+4] (110 bytes pr. nations-id): +4 = landets turnering (indeks i [0xae23d0], −1 ingen) – oraklet: 404 for VM's 32 lande
 *    fra lodtrækningen 27/12-2001 (k-2002-01-12), kvalifikationssektionerne (390/391/394) afvises alligevel af 0x76d940, så de skrives ikke;
 *  - slutrundernes id'er [0x9cf79c]… (exe'ens data, 0x76d940) og VM-posten [0xae23d0]+107·404 (+0 id);
 *  - [0xadadfc][404] → et VM-objekt, hvis første kamps dato 0x48f340 (vt+0x3c(−1) → turneringens første kamp i året +0x40) svarer med
 *    (storyCall_pre's 0x48f340 – datoen fra spillets VM-kalender t.cm.first, objektets +0x10). */
function writeIntlMem(g: GameState, W: WantMem, m: CmMem, nClubs: number): void {
  const base = m.u32(0xae23b4), nN = g.nations.length, A = (n: number, u21: boolean) => (base + 0x245 * natClubIdx(nClubs, n + (u21 ? nN : 0))) >>> 0;
  for (let n = 0; n < nN; n++) { const a = A(n, true); m.w32(a, natClubIdx(nClubs, n + nN)); m.w32(a + 0x53, W.W.natOf(n)); }
  const sq = g.intl?.cmSq?.sq ?? {};
  const all: { n: number; slot: number; from: string; ids: number[] }[] = [];
  for (const k in sq) (sq[+k] ?? []).forEach((q, slot) => { if (q) all.push({ n: +k, slot, from: q.from, ids: q.ids }); });
  all.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
  for (const q of all) for (const id of q.ids) {
    const p = g.players[id], st = p ? W.W.staffOf(p) : 0;
    if (st) { m.w32(st + 0x24, A(q.n, q.slot === 2)); m.w8(st + 0x28, 11); }
  }
  [[0x9cf79c, 404], [0x9cf7a0, 405], [0x9cf7a4, 406], [0x9cf7a8, 407], [0x9cf7ac, 408], [0x9cf790, 399], [0x9cf8a0, 402], [0x9cf78c, 398], [0x9cf964, 403]]
    .forEach(([a, v]) => m.w32(a, v));
  writeHostMem(g, m);
  if (!m.u32(0xb74318)) { m.w32(0xb74318, NATROW_OBJ); m.w32(NATROW_OBJ + 4, NATROW); }
  const rows = m.u32(m.u32(0xb74318) + 4);
  for (let n = 0; n < nN; n++) m.w32(rows + 110 * m.s32(W.W.natOf(n)) + 4, -1);
  const wc = g.intl?.tournament;
  if (wc?.cm && wc.name === 'wc') {
    if (!m.u32(0xae23d0)) m.w32(0xae23d0, COMPREC);
    m.w32(m.u32(0xae23d0) + 107 * 404, 404);
    const [d, y] = isoDayOf(wc.cm.first);
    m.w16(INTLCOMP_OBJ + 0x10, d); m.w16(INTLCOMP_OBJ + 0x12, y); m.w32(INTLCOMP_OBJ + 0x14, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
    m.w32(m.u32(0xadadfc) + 4 * 404, INTLCOMP_OBJ);
    for (const k of Object.keys(wc.table)) m.w32(rows + 110 * m.s32(W.W.natOf(+k)) + 4, 404);
  }
}

const STAT_OBJ = 0x7a000000, STAT_TAB = 0x7a100000, STAT_REC = 0x7b000000;
/** PlayerStats [0xb74350] (0x7c1e30 → 0x7c3920/0x7c2150) fra Player.cmStats: +0x10/+0x18 karaktersnittets sum/antal (doubles, 680/100 ved spilstart 0x7c0073 –
 *  cmPlayerData.ts leagueAverage; +0x20/+0x28 de hurtige kampes), +0x30 → indekstabellen (39 bytes pr. spillerpost-id [post+0]: +4·(kat−1) = postens indeks, −1 ingen), +4 → de
 *  32-bytes poster (cmPlayerData.ts ST: +0..+0xd bytes, +0xe karaktersum, +0x10..+0x1a words, +0x1c minutter). Uden dem gav 0x7c1e30 0 kampe for alle,
 *  og 0x5ce2d0's grene med statistiktest (0x33 @0x5d052e…) afviste altid. */
function writeStatsMem(g: GameState, W: WantMem, m: CmMem): void {
  const a = g.cmRatingAvg ?? [680, 100], q = g.cmRatingAvgQ ?? [680, 100];
  m.w32(0xb74350, STAT_OBJ); m.w32(STAT_OBJ + 4, STAT_REC); m.w32(STAT_OBJ + 0x30, STAT_TAB);
  m.wf64(STAT_OBJ + 0x10, a[0]); m.wf64(STAT_OBJ + 0x18, a[1]); m.wf64(STAT_OBJ + 0x20, q[0]); m.wf64(STAT_OBJ + 0x28, q[1]);
  // spillerposternes nummer +0 og antallet [0xae236c] (buildWantMem skriver dem ikke – alle poster var nr. 0): databasens spillere 0..N−1, de
  // genererede (0x7c1ec7: nr. ≥ [0xae236c] → 0 – cmPlayerData.ts cmGeneratedNow) efter dem
  // Genbrug spillerrækkefølgen. Nummerér de rigtige først, dernæst de
  // genererede; statistikken læser stadig det sidst skrevne nr. ved delt post.
  const players = W.W.players, posts = new Uint32Array(players.length), gen: number[] = [];
  let own = 0;
  for (let i = 0; i < players.length; i++) {
    const [p, st] = players[i], post = m.u32(st + 0x61);
    if (!post) continue;
    posts[i] = post;
    if (cmGeneratedNow(p)) gen.push(post); else m.w32(post, own++);
  }
  for (let i = 0; i < gen.length; i++) m.w32(gen[i], own + i);
  m.w32(0xae236c, own);
  let n = 0;
  for (let j = 0; j < posts.length; j++) {
    const post = posts[j];
    if (!post) continue;
    const p = players[j][0];
    const t = (STAT_TAB + 39 * m.s32(post)) >>> 0;
    for (let k = 1; k <= 6; k++) m.w32(t + 4 * (k - 1), -1);
    // +0x24..+0x26 formen (fem nibbles, 0x7c1950/0x7c1a60)
    const f = p.cmForm ?? 0;
    m.w8(t + 0x24, f & 0xff); m.w8(t + 0x25, (f >>> 8) & 0xff); m.w8(t + 0x26, (f >>> 16) & 0xff);
    const stats = p.cmStats;
    if (!stats) continue;
    for (const ks in stats) {
      const k = +ks, e = stats[k];
      if (!e || k < 1 || k > 6) continue;
      const r = (STAT_REC + 32 * n) >>> 0;
      for (let i = 0; i < 14; i++) m.w8(r + i, e[i] ?? 0);
      m.w16(r + 0xe, e[ST.rating] ?? 0);
      for (let i = 0; i < 6; i++) m.w16(r + 0x10 + 2 * i, e[ST.w10 + i] ?? 0);
      m.w32(r + 0x1c, e[ST.minutes] ?? 0);
      m.w32(t + 4 * (k - 1), n++);
    }
  }
}

/** hukommelsen til historiekaldet på spillets data: originalens poster fra buildWantMem (personer, klubber, kontrakter, lande, divisioner) og
 *  et tomt medie ([0xb6b7c8] → objektet, loggen tom). rand = den givne funktion (kaldet trækker rand(n) i originalens rækkefølge). */
const MEDIA_ENV: Record<string, string | undefined> = typeof process !== 'undefined' ? process.env ?? {} : {};
export function buildMediaMem(g: GameState, clubs: Iterable<number>, rand: (n: number) => number, order = clubTable(g)): MediaMem { return drain(buildMediaMemGen(g, clubs, rand, order)); }
/** (13/12) buildMediaMem som en dags generator (yield i ønskelisternes opbygning og mellem trinene) – samme hukommelse */
export function* buildMediaMemGen(g: GameState, clubs: Iterable<number>, rand: (n: number) => number, order = clubTable(g)): DayGen<MediaMem> {
  const ids = [...clubs].filter((c) => g.clubs[c]);
  // klubtabellen i originalens nummerering (0x72b940 @0x72bb6b trækker rand([0xae235c] − 2·[0xae2350]) og tager klubben med det indeks)
  // (hastighed, 5/12) ønskelisternes hurtige opbygning (cmSlMem.ts buildSlWantMem med `order` – egen varig hukommelse, kun de ændrede personer
  // skrives igen) = buildWantMem(…, { order, full: true }) byte for byte (scripts/cm-sl-memcheck.ts); full's ekstra poster (de klubløse, værdien
  // +0x52, stabens pladser) ændrer ikke kæden (scripts/cm-stories-season.ts FP=1). CM_MEDIA_SLOW=1: den oprindelige (full = false)
  const ph0 = SLICE_STATS.phase; dayStep('contracts.slWantMem');
  const W = MEDIA_ENV.CM_MEDIA_SLOW === '1' ? buildWantMem(g, ids, { order }) : yield* buildSlWantMemGen(g, ids, { order });
  dayStep(ph0);
  const m = W.c.m;
  // managernes skjulte egenskaber +0x56..+0x5d (Staff.cmHid – buildWantMem skriver dem kun for spillerne): 0x72b940 trækker rand(rivalens
  // manager +0x5c) og rand(+0x57) – uden dem rand(0) og en anden rand-følge end originalens (cm-media-game.ts, 30/11)
  for (const cid of ids) {
    const mg = g.staff[g.clubs[cid]?.manager ?? -1], a = W.W.clubOf(cid), ms = a ? m.u32(a + 0xcf) : 0;
    if (mg && ms) (mg.cmHid ?? []).slice(0, 8).forEach((v, k) => m.w8(ms + 0x56 + k, v));
    // (trin 5a) managerens fødselsdato +0x10 (Date: dag i året, år, skudår) – buildWageMem skriver kun alderen +0x18 for ikke-spillere
    if (mg?.dob && ms) {
      const [d, y] = isoDayOf(mg.dob.slice(0, 10));
      m.w16(ms + 0x10, d); m.w16(ms + 0x12, y); m.w32(ms + 0x14, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
    }
  }
  // (trin 5a) trupplanen [[0xde1f54]+0x856]+0xdc (GameState.cmPlan, som cmContractManager.ts) – 0x735870 @0x7364ff 0x849ce0 finder spilleren dér
  // (type 0: rand(+0x59)); klubbens nummer = klubpostens +0 i originalens nummerering
  const memId = new Map<number, number>();
  for (const [p, st] of W.W.players) memId.set(p.id, m.s32(st));
  for (const cid of ids) {
    const a = W.W.clubOf(cid);
    if (a) writeSlots(g, m, cid, (pid) => (pid > -1 ? memId.get(pid) ?? -1 : -1), m.s32(a));
  }
  writeInjuryMem(g, W, m); yield;
  // (trin 5b) medielisten [0xb74430] (Data/pundit.cfg, 0x7da190) – 0x7dab90 trækker rand(antal) blandt klubbens/landets medier; lokale medier
  // sammenlignes med klubbens by: stadion +0x69 → by +0x38 → +0 by-id (cmContractGame.ts skriver kun byens +0x33)
  for (const cid of ids) {
    const a = W.W.clubOf(cid), sa = a ? m.u32(a + 0x69) : 0, ca = sa ? m.u32(sa + 0x38) : 0, cr = g.cmCrowd?.[cid];
    if (ca && cr) m.w32(ca, cr[4]);
  }
  writeNatClubs(g, W, m, order.length);
  writeIntlMem(g, W, m, order.length); yield;
  writeStatsMem(g, W, m); yield;
  writePunditMem(m, punditList(g, order, m.s32(0x9cf2e4)), PUNDIT_OBJ);
  m.w32(0xb6b7c8, MEDIA_OBJ);
  m.w32(MEDIA_OBJ, MEDIA_LOG); m.w32(MEDIA_OBJ + 8, 0);
  const c = mediaCtx({ m, rand });
  return { W, c, media: MEDIA_OBJ };
}

/** Månedsprisens spillerord (MONTH_AWARD send_news 0x767330 → brødteksten 0x767580): plads 0xc = 0x5b7d20(spillerposten) positionsmasken,
 *  0xd = 0x546ab0(staff, klub) kvaliteterne F, 0xe = jobbet +0x3d = 0xc (spiller-manager → 'player-boss' 0xa5b0f8), staff-id (+0) og
 *  0x5465a0's alder (+0x18)/+0x22 – på mediets hukommelse (bygget til kaldet og sluppet igen; ingen ændring af spillet). null = ingen post. */
export function cmAwardPlayerSlots(g: GameState, p: Player, club: number): { sid: number; F: number; a18: number; b22: number; boss: boolean } | null { return drain(cmAwardPlayerSlotsGen(g, p, club)); }
/** (14/12) som cmAwardPlayerSlots – mediehukommelsen bygges med yield (~250–340 ms pr. månedens pris på 2026/27-databasen) */
export function* cmAwardPlayerSlotsGen(g: GameState, p: Player, club: number): DayGen<{ sid: number; F: number; a18: number; b22: number; boss: boolean } | null> {
  const M = yield* buildMediaMemGen(g, clubTable(g), () => 0);
  try {
    const m = M.c.m, st = M.W.W.staffOf(p), ca = club ? M.W.W.clubOf(club) : 0;
    if (!st) return null;
    const F = withMediaImpls(() => f_546ab0(M.c, 0, [st, ca]));
    return { sid: m.s32(st), F: F | 0, a18: m.s8(st + 0x18), b22: m.u8(st + 0x22), boss: m.u8(st + 0x3d) === 0xc };
  } catch (e) {
    if (e instanceof MediaStop) return null;
    throw e;
  } finally { (M.c.m as { release?: () => void }).release?.(); }
}
