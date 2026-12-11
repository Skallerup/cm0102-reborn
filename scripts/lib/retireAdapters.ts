// Omvendt adapter for pensionsfasens håndport (exact-retire 11/12): billede → npScoreCore's inddata, så exact-phase --port 7a7150 kører
// SPILLETS score (cmStaffRetire.ts npScoreCore, kaldt af pickForNp/cmNpAssign) med oraklets rand-strøm i stedet for den oversatte 0x7a7150.
// 0x7a7150(staff) thiscall [PLAYER_REGEN], ret 4: +0x69 ≠ 0 (ikke-spillerpost) eller staffState [0xae2d0c] + 0x4f·id +0xb & 0x30 (meldt/
// pensioneret) eller alder +0x18 < 31 → −10000; ellers spillerposten +0x61 (+0xb/+0xd omdømmerne, +0x2f Influence), klubben +0x39 (+0x80
// omdømmet, +0xcf manageren), +0x22 landskampe, +0x56..+0x5d personpostens skjulte egenskaber.
import type { CmCtx } from '../../src/game/cmMem';
import { npScoreCore } from '../../src/game/cmStaffRetire';
import type { PortAd } from './portAdapters';

export const RETIRE_STATS = { scored: 0, rejected: 0 };

export function retireAdapters(closure: Set<number>): PortAd[] {
  const out: PortAd[] = [];
  if (!closure.has(0x7a7150)) return out;
  out.push({
    adr: 0x7a7150, name: 'cmStaffRetire.npScoreCore (retireAdapters)',
    f: (cp: CmCtx, _ecx: number, ar: number[]) => {
      const m = cp.m, st = ar[0] >>> 0;
      const rej = () => { RETIRE_STATS.rejected++; return -10000; };
      if (m.u32(st + 0x69)) return rej();
      if (m.u8((m.u32(0xae2d0c) + 0x4f * m.s32(st) + 0xb) >>> 0) & 0x30) return rej();
      const age = m.s8(st + 0x18);
      if (age < 31) return rej();
      RETIRE_STATS.scored++;
      const pp = m.u32(st + 0x61) >>> 0, cl = m.u32(st + 0x39) >>> 0;
      return npScoreCore({
        age, pr: pp ? { cur: m.s16(pp + 0xb), world: m.s16(pp + 0xd), infl: m.s8(pp + 0x2f) } : undefined,
        club: cl !== 0, crep: cl ? m.s16(cl + 0x80) : 0, manager: cl ? m.u32(cl + 0xcf) !== 0 : false, caps: m.u8(st + 0x22),
        hid: Array.from({ length: 8 }, (_, k) => m.s8(st + 0x56 + k)),
      }, (n) => cp.rand(n));
    },
  });
  return out;
}
