// Blokporte for kampdagens holdudtagelse pick_team 0x6dbc50 (exact-matchday 12/12): spillets pickTeam.ts mod den oversatte funktion med
// oraklets rand på exe-rammen (exact-phase --phase 6b4360 --port <pc>).
//  0x6dd214–0x6dd2bc  benchSlot: én bænkplads (esi = plads, bl = bænkens tæller, [esp+0x13] = pladser i alt, [esp+0x2f] = målmand givet);
//                     pladsens positionsflag → word [esp+0xe8+2·esi]. Blokkens øvrige skrivninger (tællerne, nulstillingerne og
//                     word [esp+0x214+2·bl] = edi) er ikke porteret logik – de udføres her som i de oversatte instruktioner.
//  0x6dcd90–0x6dceb5  pickFlags: holdets flag → [esp+0x14] og esi (ebp = holdet: +0x2f klub, +0x37 turnering, +0x19/+0x1a/+0x16;
//                     [esp+0x75c] = modstanderen). Inddata som originalen læser dem (0x53b900 landshold, 0x48f150 ligamedlem).
import type { CmCtx } from '../../src/game/cmMem';
import type { X86 } from '../../src/game/cmGen/x86';
import { benchSlot, pickFlags } from '../../src/game/engine/grid/pickTeam';
import type { BlockPort } from './blockAdapters';
import type { PortAd } from './portAdapters';

const SAB = process.env.PICKSAB === '1';
export const PICK_STATS = { bench: 0, gk: 0, flags: 0 };

function benchBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, esi = R.esi | 0, edi = R.edi | 0;
  const bl = ((R.ebx & 0xff) + 1) & 0xff, al = (m.u8(esp + 0x40) + 1) & 0xff;
  R.ebx = (R.ebx & ~0xff) | bl;
  m.w32(esp + esi * 8 + 0x5bc, edi); m.w8(esp + 0x12, bl); m.w8(esp + 0x40, al); m.w32(esp + esi * 8 + 0x5c0, edi); m.w8(esp + esi + 0xb4, 0);
  const total = (m.u8(esp + 0x13) << 24) >> 24, gkDone = m.u8(esp + 0x2f) !== 0;
  let f = benchSlot((n) => c.rand(n), esi, total, gkDone);
  if (SAB) f = f === 4 ? 0x10 : f;   // PICKSAB=1: kontrollen – D → M skal fanges
  const blS = (bl << 24) >> 24;
  m.w16(esp + blS * 2 + 0x214, edi & 0xffff);
  PICK_STATS.bench++;
  if (f === 1) { PICK_STATS.gk++; m.w16(esp + 0x100, 1); m.w8(esp + 0x2f, 1); }
  else m.w16(esp + esi * 2 + 0xe8, f);
  R.edx = blS;
  return 0x6dd2bc;
}

function flagsBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, ebp = R.ebp >>> 0, own = m.u32(ebp + 0x2f) >>> 0, comp = m.u32(ebp + 0x37) >>> 0, opp = m.u32(esp + 0x75c) >>> 0;
  const national = c.call(0x53b900, own) !== 0, compType = m.u8(comp + 0x3a), assisted = m.u8(ebp + 0x19) !== 0, b1a = m.u8(ebp + 0x1a);
  const leagueMember = () => { const id = m.s32(comp); if (id <= -1) return true; const p = m.u32(m.u32(0xadadfc) + 4 * id) >>> 0; return !p || c.call(0x48f150, p, own) !== 0; };
  let F = pickFlags((n) => c.rand(n), { national, assisted, compType, ownRep: m.s16(own + 0x80), oppRep: m.s16(opp + 0x80), b1a,
    leagueMember: !assisted && b1a === 3 ? leagueMember() : false, b16: m.u8(ebp + 0x16) !== 0 });
  if (SAB) F ^= 0x100;   // PICKSAB=1: kontrollen
  if (process.env.PICKDBG) console.log(`PICKDBG own ${own.toString(16)} nat ${national} ass ${assisted} ct ${compType} rep ${m.s16(own + 0x80)}/${m.s16(opp + 0x80)} b1a ${b1a} b16 ${m.u8(ebp + 0x16)} comp ${m.s32(comp)} F ${F.toString(16)} esi0 ${(R.esi >>> 0).toString(16)} edi0 ${(R.edi >>> 0).toString(16)}`);
  PICK_STATS.flags++;
  m.w32(esp + 0x14, F); R.esi = F | 0;
  if (!assisted) R.edi = own | 0;
  return 0x6dceb5;
}

export function pickAdapters(closure: Set<number>): (PortAd & { blk: BlockPort })[] {
  if (!closure.has(0x6dbc50)) return [];
  return [
    { adr: 0x6dcd90, name: 'pickTeam.pickFlags (blok 0x6dcd90–0x6dceb5 i 0x6dbc50)', blk: { pc: 0x6dcd90, end: 0x6dceb5, f: flagsBlock, via: [0x48f150, 0x53b900] }, f: () => 0 },
    { adr: 0x6dd214, name: 'pickTeam.benchSlot (blok 0x6dd214–0x6dd2bc i 0x6dbc50)', blk: { pc: 0x6dd214, end: 0x6dd2bc, f: benchBlock }, f: () => 0 },
  ];
}
