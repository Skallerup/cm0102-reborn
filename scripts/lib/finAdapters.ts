// FinanceTable::daily_update 0x59b9c0 (exact-small 12/12): blokporten 0x59bfef–0x59c10f – klubber uden for de indlæste ligaer, hvor saldoen
// holdes inden for grænser efter status (club +0x64) – spillets cmFinance.clampInactive mod den oversatte (exact-phase --phase 59b9c0 --port 59bfef).
// Registre ved blokken: ebx = klubben (+0x64 status, +0x80 omdømme), esi = finansposten (+0 saldoen, int64), ebp = −1, edi = 0. Ud: saldoen.
import type { CmCtx } from '../../src/game/cmMem';
import type { X86 } from '../../src/game/cmGen/x86';
import type { GameState, Club } from '../../src/game/types';
import { clampInactive, type CmFinRec } from '../../src/game/cmFinance';
import type { PortAd } from './portAdapters';

/** FINSAB=1: kontrollen – saldoen +1 efter hver klemning skal fanges */
const SAB = process.env.FINSAB === '1';
export const FIN_STATS = { clubs: 0, changed: 0 };
process.on('exit', () => { if (FIN_STATS.clubs) console.log(`FIN 0x59bfef: ${FIN_STATS.clubs} klubber uden for ligaerne, ${FIN_STATS.changed} saldoer ændret`); });

function clampBlock(c: CmCtx, R: X86): number {
  const m = c.m, club = R.ebx >>> 0, fin = R.esi >>> 0;
  const lo = m.u32(fin), hi = m.s32(fin + 4), bal = hi * 0x100000000 + lo;
  const C = { id: 0, balance: bal } as Club;
  const g = { cmGbp: { k: 1, leagues: {} }, cmClubRep: { 0: m.s16(club + 0x80) }, clubs: { 0: C } } as unknown as GameState;
  clampInactive(g, C, { status: m.s8(club + 0x64) } as CmFinRec, (n) => c.rand(n));
  FIN_STATS.clubs++;
  const b = C.balance + (SAB && C.balance !== bal ? 1 : 0);
  if (b !== bal) {
    FIN_STATS.changed++;
    m.w32(fin, b >>> 0); m.w32(fin + 4, Math.floor(b / 0x100000000) | 0);
  }
  return 0x59c10f;
}

export function finAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x59b9c0) ? [{ adr: 0x59bfef, name: 'cmFinance.clampInactive (blok 0x59bfef–0x59c10f i 0x59b9c0)', blk: { pc: 0x59bfef, end: 0x59c10f, f: clampBlock }, f: () => 0 }] : [];
}
