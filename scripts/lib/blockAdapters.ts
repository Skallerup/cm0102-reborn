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
import type { PortAd } from './portAdapters';

/** blokporten: pc = blokkens første adresse, end = første adresse efter blokkens kode (kald med returadresse i [pc, end) er blokkens),
 *  f → næste pc (blokkens udgang) eller 0 = kør de oversatte instruktioner */
export type BlockPort = { pc: number; end: number; f: (c: CmCtx, R: X86) => number };
export const BLOCK_STATS = { hits: 0, ported: 0 };

const s8 = (v: number) => (v << 24) >> 24;
const ADAPT = ATTRS.indexOf('adaptability' as never);
const PSTATS = 0xb74350;   // PlayerStats (sprogtabellen +0x3c: poster à 6 bytes [staff-id, sprog, flydende], +0x44 antal)

/** første post i sprogtabellen for (staff-id, sprog) – adressen eller 0 */
function langEntry(m: CmCtx['m'], id: number, L: number): number {
  const ps = m.u32(PSTATS), b = m.u32(ps + 0x3c), n = m.s32(ps + 0x44);
  if (!b) return 0;
  for (let i = 0; i < n; i++) { const e = b + 6 * i; if (m.s32(e) === id && m.u8(e + 4) === L) return e; }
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

export function blockAdapters(closure: Set<number>): (PortAd & { blk: BlockPort })[] {
  const out: (PortAd & { blk: BlockPort })[] = [];
  if (closure.has(0x5ce2d0)) out.push({ adr: 0x5d2fb3, name: 'cmLanguage.languageDay (blok 0x5d2fb3–0x5d3049 i 0x5ce2d0)', blk: { pc: 0x5d2fb3, end: 0x5d304e, f: languageBlock }, f: () => 0 });
  return out;
}
