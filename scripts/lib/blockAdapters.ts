// Blokporte (exact-blockports, 10/12): spillets porte af BLOKKE inde i en oversat funktion uden egen funktionsindgang – fx 0x5ce2d0's
// sprogindlæring 0x5d2fb3–0x5d3049 (cmLanguage.languageDay). exact-phase --port <blokkens pc> sætter TRACE.f (x86ts-funktionerne fortsætter
// ved den pc, krogen svarer): ved blokkens start læses inddata af registrene/hukommelsen (adapter), porten køres, resultatet skrives tilbage, og
// der springes til blokkens udgang. Portens egne kald er stille (ingen lockstep); oraklets kald med returadresse i [pc, end) springes over
// bagefter. rand sammenlignes som altid, hukommelsen med --mem.
import type { CmCtx } from '../../src/game/cmMem';
import type { GameState, Player } from '../../src/game/types';
import type { X86 } from '../../src/game/cmGen/x86';
import { ATTRS } from '../../src/game/attributes';
import { languageDay } from '../../src/game/cmLanguage';
import { contractExt_5d188f } from '../../src/game/cmContractManager';
import { admiredTerm } from '../../src/game/cmPlayerData';
import { storyB42Core, storyTrigger, type StoryIn } from '../../src/game/cmStories';
import type { PortAd } from './portAdapters';
import { resAdapters } from './resAdapters';

/** blokporten: pc = blokkens første adresse, end = første adresse efter blokkens kode (kald med returadresse i [pc, end) er blokkens),
 *  f → næste pc (blokkens udgang) eller 0 = kør de oversatte instruktioner */
export type BlockPort = { pc: number; end: number; f: (c: CmCtx, R: X86) => number;
  /** ulogede funktioner, blokken kalder direkte (fx 0x54cdb0): oraklets kald med returadresse i dem hører også til blokken */
  via?: number[];
  /** 'last': efter blokkens sidste egne kald springes kun kald i de hjælpere, porten selv kaldte, over (standard: alle via) */
  trail?: 'last' };
export const BLOCK_STATS = { hits: 0, ported: 0, odd: 0 };

const s8 = (v: number) => (v << 24) >> 24;
const ADAPT = ATTRS.indexOf('adaptability' as never);
const PSTATS = 0xb74350;   // PlayerStats (sprogtabellen +0x3c: poster à 6 bytes [staff-id, sprog, flydende], +0x44 antal)

/** posten for (staff-id, sprog) som originalens opslag: bsearch 0x946464 (MSVC 6's halveringsløkke) med sammenligningen 0x7c6d40 (id, så
 *  sproget med fortegn; 0xff = alle) – tabellen kan have dubletter (add_language 0x7c6a30 tilføjer altid), og halveringen vælger en bestemt */
function langEntry(m: CmCtx['m'], id: number, L: number): number {
  const ps = m.u32(PSTATS), b = m.u32(ps + 0x3c);
  let num = m.u32(ps + 0x44) >>> 0;
  if (!b || !num) return 0;
  const cmp = (e: number): number => { const x = m.s32(e); if (id !== x) return (id - x) | 0; const l = m.u8(e + 4); if (L === 0xff || l === 0xff) return 0; return s8(L) - s8(l); };
  let lo = b >>> 0, hi = (lo + 6 * (num - 1)) >>> 0;
  while (lo <= hi) {
    const half = num >>> 1;
    if (half === 0) return num !== 0 && cmp(lo) === 0 ? lo : 0;
    const mid = (lo + 6 * ((num & 1) ? half : half - 1)) >>> 0, r = cmp(mid);
    if (r === 0) return mid;
    if (r < 0) { hi = mid - 6; num = (num & 1) ? half : half - 1; } else { lo = mid + 6; num = half; }
  }
  return 0;
}

/** 0x5d2fb3: esi = kontrakten (+0x4f lave nibble), ebp = staff (+0x56 Adaptability), edi = klubben ([+0x53] nationen, +0x77 sproget) */
function languageBlock(c: CmCtx, R: X86): number {
  const m = c.m, con = R.esi >>> 0, st = R.ebp >>> 0, club = R.edi >>> 0;
  const L = m.u8(m.u32(club + 0x53) + 0x77), id = m.s32(st);
  const e0 = langEntry(m, id, L), v0 = e0 ? s8(m.u8(e0 + 5)) : undefined;
  const attrs: number[] = new Array(ATTRS.length).fill(10); attrs[ADAPT] = s8(m.u8(st + 0x56));
  const p = { id, club: 1, attrs, cmLang: v0 === undefined ? {} : { [L]: v0 } } as unknown as Player;
  const g = { clubs: { 1: { nation: 1 } }, nations: { 1: { lang: [L] } } } as unknown as GameState;
  const k = { b4f: m.u8(con + 0x4f) };
  const learnt = languageDay(g, p, k, (n) => c.rand(n));
  if (process.env.LANGDBG && learnt) console.log('LANG', id, L, 'nib', k.b4f & 0xf, 'e0', e0 ? 1 : 0, 'v0', v0, 'v1', (p.cmLang as Record<number, number>)[L]);
  m.w8(con + 0x4f, k.b4f & 0xff);
  if (!learnt) return 0x5d304e;
  // tabellen: en ny post som originalens add_language 0x7c6a30(staff, L, 1, 1) (bagerst + sortering); en eksisterende overskrives
  const v1 = (p.cmLang as Record<number, number>)[L];
  if (v1 !== v0 && v1 !== undefined) {
    if (e0) m.w8(e0 + 5, v1);
    else c.call(0x7c6a30, m.u32(PSTATS), st, L, v1, 1);
  }
  return 0x5d352d;
}


/** dato (dag s16, år s16) → ISO */
const isoAt = (m: CmCtx['m'], a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
const ai = (k: string) => ATTRS.indexOf(k as never);
/** 0x5d188f–0x5d1eea (cmContractManager.ts contractExt_5d188f): esi = kontrakten, ebp = staff, edi = klubben, [esp+0x40] = spillerposten
 *  (+0xb nuværende, +0xd verdensomdømme); CONTRACT_MANAGER = [0xae1050], Shortlist_Manager = [[0xde1f54]+0x856]. Flag/uvenner/nyhed
 *  (io) som originalens kald i billedet. Udgang 0x5d238e (esi = [esp+0x68]) – BLOCK_STATS.odd tæller, hvor esi ≠ [esp+0x68] */
function contractExtBlock(c: CmCtx, R: X86): number {
  const m = c.m, con = R.esi >>> 0, st = R.ebp >>> 0, club = R.edi >>> 0, pr = m.u32((R.esp + 0x40) >>> 0) >>> 0;
  if ((m.u32((R.esp + 0x68) >>> 0) >>> 0) !== con) BLOCK_STATS.odd++;
  const attrs: number[] = new Array(ATTRS.length).fill(10);
  for (const [k, o] of [['ambition', 0x57], ['loyalty', 0x59], ['pressure', 0x5a], ['professionalism', 0x5b], ['sportsmanship', 0x5c], ['temperament', 0x5d]] as const) attrs[ai(k)] = s8(m.u8(st + o));
  const rp = m.u32(st + 0x61) >>> 0;
  const p = {
    id: m.s32(st), attrs, dob: isoAt(m, st + 0x10), pos: [rp ? s8(m.u8(rp + 0xf)) : 0], club: 1,
    cmRepMem: [0, m.s16(pr + 0xb) / 50, m.s16(pr + 0xd) / 50],
    contract: { cmStart: isoAt(m, con + 0x25), expires: isoAt(m, con + 0x2d) },
  } as unknown as Player;
  const g = { date: isoAt(m, 0xae2c90) } as unknown as GameState;
  const k = { b3d: m.u8(con + 0x3d), b3e: m.u8(con + 0x3e), b3f: m.u8(con + 0x3f), b44: m.u8(con + 0x44), b45: m.u32(con + 0x45) >>> 0 };
  if (process.env.BLKID && +process.env.BLKID === m.s32(st)) console.log('BLKID', JSON.stringify({ p: { ...p, attrs: undefined }, attrs: [0x57, 0x59, 0x5a, 0x5b, 0x5c, 0x5d].map((o) => s8(m.u8(st + o))), age18: m.u8(st + 0x18), date: g.date, k, d25: [m.s16(con + 0x25), m.s16(con + 0x27)], d2d: [m.s16(con + 0x2d), m.s16(con + 0x2f)] }));
  const self = m.u32(0xae1050) >>> 0, slm = m.u32(m.u32(0xde1f54) + 0x856) >>> 0;
  contractExt_5d188f(g, c, self, slm, p, st, con, k, (n) => c.rand(n), {
    flagSet: () => { c.call(0x867700, con, 2, 0); },
    flagClear: () => { c.call(0x8674e0, con, 2); },
    dis: (mgr) => { if (mgr) c.call(0x547af0, st, m.u32(club + 0xcf), 1); else c.call(0x547e70, st, club, 1); },
    news: process.env.BLKNONEWS ? undefined : () => { c.call(0x4d9f80, self, con); },
  });
  return 0x5d238e;
}

/** 0x5d0601–0x5d0b3d (cmStories.ts storyTrigger): esi = kontrakten, ebp = staff, [esp+0x1c] = klubben, [esp+0x27] = lejet ud. Inddata hentes
 *  dovent (getters) i originalens rækkefølge via de oversatte kald (stille): 0x62c400, 0x547770, 0x735840, 0x7c1e30/0x7c1950/0x7c1a60,
 *  0x8cca10, 0x54cdb0. Udgange: intet → 0x5d0e23; type → 0x72c1f0(staff, klub, type, 0, 0) og 0x5d0e27; 'b42' → rammens lokaler
 *  ([esp+0x20] M, +0x2c A, +0x28 R, +0x58 F, +0x60 S2, +0x30 S5, +0x44 L, +0x84 divisoren, +0x14 S2/divisor, +0x34 stemningen) og K i st0 → 0x5d0b42 */
function storyBlock(c: CmCtx, R: X86): number {
  const m = c.m, st = R.ebp >>> 0, con = R.esi >>> 0, esp = R.esp >>> 0, club = m.u32(esp + 0x1c) >>> 0, post = m.u32(st + 0x61) >>> 0;
  const PS = m.u32(PSTATS) >>> 0, MEDIA = m.u32(0xb6b7c8) >>> 0;
  const f32 = (x: number) => Math.fround(x);
  let L: { M: number; A: number; s11: number; form: number; div: number; S2: number; S2d: number; S5: number; last: number; mood: number } | null = null;
  const loads = () => {
    if (L) return L;
    const M = m.f64(PS + 0x18) === m.f64(0x9689a0) ? m.f64(0x968998) : m.f64(PS + 0x10) / m.f64(PS + 0x18);
    const A = c.call(0x7c1e30, PS, post, 6, 1, 0x40d00000), s11 = c.call(0x7c1e30, PS, post, 6, 0x11, 0x40d00000);
    const form = s8(c.call(0x7c1950, post));
    const div = f32(A) > m.f64(0x967890) ? f32(A) : 1;
    const S2d = c.call(0x7c1e30, PS, post, 6, 2, 0x40d00000) / div, S2 = c.call(0x7c1e30, PS, post, 6, 2, 0x40d00000);
    const S5 = c.call(0x7c1e30, PS, post, 6, 5, 0x40d00000), last = c.call(0x7c1a60, post);
    const mood = s8(m.u8(m.u32(0xae2d14) + 6 * m.s32(club) + 4));
    return (L = { M, A, s11, form, div, S2, S2d, S5, last, mood });
  };
  const once = <T,>(f: () => T) => { let d = false, v: T; return () => (d ? v! : ((d = true), (v = f()))); };
  const inj = once(() => c.call(0x62c400, m.u32(0xb63d28), st) & 0xff);
  const inSeason = once(() => c.call(0x547770, club, 0xae2c90) !== 0);
  const id = m.s32(st);
  const i = {
    post: post !== 0, player: m.u8(st + 0x3d) === 0xb, loan: m.u8(esp + 0x27) !== 0, club: club !== 0, manager: club !== 0 && m.u32(club + 0xcf) !== 0,
    b3d: m.u8(con + 0x3d), b3f: m.u8(con + 0x3f), doy: m.s16(0xae2c90), id,
    prof: s8(m.u8(st + 0x5b)), pres: s8(m.u8(st + 0x5a)), loy: s8(m.u8(st + 0x59)),
    inLog: () => (c.call(0x735840, MEDIA, st) & 0xff) !== 0,
    futureMove: () => c.call(0x8cca10, m.u32(0xde1f54), st, 0) !== 0,
    repCur: post ? m.s16(post + 0xb) : 0, clubRep: club ? m.s16(club + 0x80) : 0,
    staffState: m.u8(m.u32(0xae2d0c) + 79 * id + 0xa), staffState2: m.u8(m.u32(0xae2d0c) + 79 * id + 0xb),
  } as unknown as StoryIn;
  Object.defineProperties(i, {
    injury: { get: inj }, inSeason: { get: inSeason },
    mean: { get: () => loads().M }, s1: { get: () => loads().A }, s11: { get: () => loads().s11 }, s2: { get: () => loads().S2 },
    s5: { get: () => loads().S5 }, form: { get: () => loads().form }, last: { get: () => loads().last }, mood: { get: () => loads().mood },
    daysAt: { get: once(() => c.call(0x54cdb0, 0xae2c90, m.u32(st + 0x3e), m.u32(st + 0x42))) },
  });
  const rl: string[] = [];
  const t = storyTrigger(i, (n) => { const v = c.rand(n); if (process.env.STORYDBG) rl.push(`${(globalThis as unknown as { __nr: () => number }).__nr() - 1}:${n}→${v}`); return v; });
  if (process.env.STORYDBG && rl.length > 1) console.log('STORY', id, String(t), rl.join(' '), JSON.stringify(L), { fm: i.futureMove(), days: i.daysAt, st: i.staffState });
  if (t === null) return 0x5d0e23;
  R.edi = club | 0;
  if (t !== 'b42') { c.call(0x72c1f0, MEDIA, st, club, t, 0, 0); return 0x5d0e27; }
  const V = loads(), x = V.mood * 0.025, K = x > 0.2 ? f32(0.2) : x < -0.2 ? f32(-0.2) : x;
  m.wf32(esp + 0x20, V.M); m.wf32(esp + 0x2c, V.A); m.wf32(esp + 0x28, K + f32(V.s11)); m.wf32(esp + 0x58, V.form * 0.2);
  m.wf32(esp + 0x60, V.S2); m.wf32(esp + 0x30, V.S5); m.wf32(esp + 0x44, V.last); m.wf64(esp + 0x84, V.div); m.wf32(esp + 0x14, V.S2d);
  m.w32(esp + 0x34, V.mood);
  R.fpush(K);
  return 0x5d0b42;
}

/** 0x5d0b42–0x5d0e1f (cmStories.ts storyB42Core): rammen fra udløseren 0x5d0601 – [esp+0x20] M, +0x2c A, +0x58 F, +0x44 L, +0x28 R, +0x14 G (f32),
 *  st0 = K (forbruges af 0x5d0b52 fsubp); edi = klubben, ebp = staff, [ebp+0x61] = spillerposten. Udgang 0x5d0e27 (alle grene).
 *  'bde' → 0x589300(staff, klub); '2b' → 0x744240(medie; staff, klub, 0x2b, 0). Skrabepladsen [esp+0x14/+0x34/+0x4c] skrives ikke (død efter blokken). */
function storyB42Block(c: CmCtx, R: X86): number {
  const m = c.m, st = R.ebp >>> 0, club = R.edi >>> 0, esp = R.esp >>> 0, post = m.u32(st + 0x61) >>> 0;
  const K = R.fpop();
  const v = { M: m.f32(esp + 0x20), A: m.f32(esp + 0x2c), F: m.f32(esp + 0x58), L: m.f32(esp + 0x44), K, R: m.f32(esp + 0x28), G: m.f32(esp + 0x14) };
  const i = { loy: s8(m.u8(st + 0x59)), clubRep: m.s16(club + 0x80), repCur: m.s16(post + 0xb), staffState2: m.u8(m.u32(0xae2d0c) + 79 * m.s32(st) + 0xb) };
  const t = storyB42Core(v, i, (n) => c.rand(n), () => c.call(0x547810, m.u32(club + 0xcf), st) !== 0);
  if (t === 'bde') c.call(0x589300, st, club);
  else if (t === '2b') c.call(0x744240, m.u32(0xb6b7c8), st, club, 0x2b, 0);
  return 0x5d0e27;
}

/** 0x5ce80c–0x5ce88c (cmPlayerData.admiredTerm): A = [esp+0x5c], M = [esp+0x70], N = [esp+0x20], esi = kontrakten, ebp = staff, [esp+0x40] = spillerposten.
 *  ADMSTAT: M i hukommelsen mod spillets model (dagens M, kun ændret her, 0 ved kaldets start) – afvigelser tælles */
export const ADM = { shadow: 0, miss: 0, hits: 0, nz: 0 };
function admiredBlock(c: CmCtx, R: X86): number {
  const m = c.m, A = m.u32((R.esp + 0x5c) >>> 0) >>> 0;
  if (ADM.hits++ === 0) ADM.shadow = 0;
  const M0 = s16(m.u32((R.esp + 0x70) >>> 0));
  if (M0 !== ADM.shadow) ADM.miss++;
  if (!A) return 0x5ce890;
  ADM.nz++;
  const con = R.esi >>> 0, st = R.ebp >>> 0;
  const v = admiredTerm(M0, { b45: con ? m.u32(con + 0x45) : null, sameNation: m.u32(A + 0x1a) === m.u32(st + 0x1a), loyalty: s8(m.u8(st + 0x59)),
    age: s8(m.u8(st + 0x18)), curRep: s16(m.u16(m.u32((R.esp + 0x40) >>> 0) + 0xb)) }, (n) => c.rand(n));
  ADM.shadow = v;
  m.w32((R.esp + 0x70) >>> 0, v); R.ecx = v | 0;
  m.w32((R.esp + 0x20) >>> 0, (m.u32((R.esp + 0x20) >>> 0) + v) | 0);
  return 0x5ce890;
}
const s16 = (v: number) => (v << 16) >> 16;

export function blockAdapters(closure: Set<number>): (PortAd & { blk: BlockPort })[] {
  const out: (PortAd & { blk: BlockPort })[] = [];
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5d2fb3, name: 'cmLanguage.languageDay (blok 0x5d2fb3–0x5d3049 i 0x5ce2d0)', blk: { pc: 0x5d2fb3, end: 0x5d304e, f: languageBlock }, f: () => 0 });
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5d188f, name: 'contractExt_5d188f (blok 0x5d188f–0x5d1eea i 0x5ce2d0)', blk: { pc: 0x5d188f, end: 0x5d1eef, f: contractExtBlock, via: [0x54cdb0, 0x4ca470, 0x867700, 0x8674e0, 0x4cc9e0, 0x4d9f80, 0x547af0, 0x547e70, 0x600a50, 0x4cda70] }, f: () => 0 });
  // BLKCTL=1: kontrollen – krogen ved samme pc uden port (svar 0 = de oversatte instruktioner): hukommelsens værktøjsstøj mod grundkørslen
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5d0601, name: 'cmStories.storyTrigger (blok 0x5d0601–0x5d0b3d i 0x5ce2d0)', blk: { pc: 0x5d0601, end: 0x5d0b42, f: storyBlock, via: [0x54cdb0, 0x735840, 0x7c1e30, 0x7c1950, 0x7c1a60, 0x8cca10, 0x547770, 0x62c400, 0x72c1f0], trail: 'last' }, f: () => 0 });
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5d0b42, name: 'cmStories.storyB42Core (blok 0x5d0b42–0x5d0e1f i 0x5ce2d0)', blk: { pc: 0x5d0b42, end: 0x5d0e27, f: storyB42Block, via: [0x547810, 0x589300, 0x744240] }, f: () => 0 });
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5ce80c, name: 'cmPlayerData.admiredTerm (blok 0x5ce80c–0x5ce88c i 0x5ce2d0)', blk: { pc: 0x5ce80c, end: 0x5ce890, f: admiredBlock }, f: () => 0 });
  out.push(...resAdapters(closure));
  // BLKCTL=<blokkens pc> (1 = 0x5d2fb3): kontrollen for den blok
  if (process.env.BLKCTL && closure.has(0x5ce2d0)) {
    const pc = process.env.BLKCTL === '1' ? 0x5d2fb3 : parseInt(process.env.BLKCTL, 16), b = out.find((o) => o.blk.pc === pc)!.blk;
    out.push({ adr: pc, name: 'kontrol: blokkrog uden port', blk: { ...b, f: () => 0 }, f: () => 0 });
  }
  return out;
}
