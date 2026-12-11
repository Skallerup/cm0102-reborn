// Omvendt adapter for moralens håndporte (exact-morale 11/12): billede → Player, så exact-phase --port kører SPILLETS porte
// (cmPlayerData.ts cmAdjustMorale / cmSquadMoraleClub) med oraklets rand-strøm i stedet for de oversatte 0x544710 / 0x5ce0b0.
// Felter: staff +0 id, +0x39 klub, +0x58 Determination, +0x5a Pressure, +0x61 spillerpost (+0x2f Influence, +0x45 moral);
// kontrakten = 0x4cf5f0(staff, klub) (thiscall CONTRACT_MANAGER [0xae1050]) +0x44 (s8) og +0x45 (dword, klager) – hentet ved HVER læsning
// af p.cmContract (getter), så kaldene til 0x4cf5f0 kommer i samme rækkefølge/antal som originalens (lockstep mod oraklets kaldlog).
// Klubberne: [0xae23b4] + 0x245·i, i < [0xae235c]; truppens 50 pladser club +0xd7; landsholdene 0x53b900 springes over.
import type { CmCtx } from '../../src/game/cmMem';
import type { Player } from '../../src/game/types';
import { ATTRS } from '../../src/game/attributes';
import { cmAdjustMorale, cmSquadMoraleClub } from '../../src/game/cmPlayerData';
import type { PortAd } from './portAdapters';

const AI = (k: string) => ATTRS.indexOf(k as never);
const CLUB_SZ = 0x245;
export const MORALE_STATS = { adj: 0, clubs: 0, players: 0 };

/** Player af staff-posten st (spillerposten +0x61 ≠ 0); kontrakten via 0x4cf5f0(st, staff +0x39) ved hver læsning */
function player(cp: CmCtx, st: number): Player {
  const m = cp.m, pr = m.u32(st + 0x61) >>> 0;
  const attrs = new Array(ATTRS.length).fill(10);
  attrs[AI('influence')] = m.s8(pr + 0x2f);
  attrs[AI('pressure')] = m.s8(st + 0x5a);
  attrs[AI('determination')] = m.s8(st + 0x58);
  const p = { id: m.s32(st), attrs, morale: m.s8(pr + 0x45), contract: true } as unknown as Player & { _st: number };
  Object.defineProperty(p, 'cmContract', {
    get() {
      const k = cp.call(0x4cf5f0, m.u32(0xae1050), st, m.u32(st + 0x39)) >>> 0;
      return k ? { b44: m.s8(k + 0x44), b45: m.s32(k + 0x45) } : undefined;
    },
  });
  p._st = st;
  return p;
}
/** moralen tilbage i spillerposten +0x45 */
const writeBack = (cp: CmCtx, p: Player) => cp.m.w8((cp.m.u32((p as unknown as { _st: number })._st + 0x61) + 0x45) >>> 0, (p.morale ?? 10) & 0xff);

export function moraleAdapters(closure: Set<number>): PortAd[] {
  const out: PortAd[] = [];
  const add = (adr: number, name: string, f: PortAd['f']) => { if (closure.has(adr)) out.push({ adr, name: `cmPlayerData.${name} (moraleAdapters)`, f }); };
  // 0x544710(staff, d, flag) cdecl – svaret: moralen ændret (setne)
  add(0x544710, 'cmAdjustMorale', (cp, _ecx, ar) => {
    MORALE_STATS.adj++;
    const p = player(cp, ar[0] >>> 0);
    const v = cmAdjustMorale(p, (ar[1] << 24) >> 24, ar[2] !== 0, (n) => cp.rand(n));
    writeBack(cp, p);
    return v ? 1 : 0;
  });
  // 0x5ce0b0 game_spread_squad_morale_by_leadership – hele fasen: klubløkken (0x53b900, rand(7)) + cmSquadMoraleClub pr. klub
  add(0x5ce0b0, 'cmSquadMoraleClub', (cp) => {
    const m = cp.m, base = m.u32(0xae23b4) >>> 0, n = m.s32(0xae235c), lim = m.s32(0xae2364);
    const rand = (k: number) => cp.rand(k);
    for (let i = 0; i < n; i++) {
      const cl = (base + CLUB_SZ * i) >>> 0;
      if (cp.call(0x53b900, cl)) continue;
      if (rand(7) !== 0) continue;
      MORALE_STATS.clubs++;
      const ps: Player[] = [];
      for (let k = 0; k < 50; k++) {
        const st = m.u32(cl + 0xd7 + 4 * k) >>> 0;
        if (!st || m.s32(st) >= lim || (m.u32(st + 0x39) >>> 0) !== cl || !m.u32(st + 0x61)) continue;
        ps.push(player(cp, st));
      }
      MORALE_STATS.players += ps.length;
      // spillets 0x544710 (cmAdjustMorale) skriver kun p.morale: læg den tilbage, før næste spiller læser noget (ingen læser andres moral i fasen)
      const wrapped = ps.map((p) => new Proxy(p, { set(t, k, v) { (t as unknown as Record<string | symbol, unknown>)[k] = v; if (k === 'morale') writeBack(cp, t); return true; } }));
      cmSquadMoraleClub(wrapped, rand);
    }
    return 0;
  });
  return out;
}
