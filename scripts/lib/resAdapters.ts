// Blokporte for baggrundskampene 0x84be20 (reserves-exact 11/12): cmReserves.ts' rene dele mod den oversatte funktion med oraklets rand.
//  0x84be81–0x84bf4c  cmResSwapGroups: G ombytninger af to klubber mellem grupperne ([this] = G, [this+4] = grupper à 0x44: antal + 16 id'er)
//  0x84c159–0x84c223  cmResOrder: gruppens sortering faldende (antal = signed byte [esp+0x30+i], klubberne [esp+0xb0+4i]) og klar² ombytninger
//                     (klar = [esp+0x12]); parringen 0x84c249 og kampene køres af de oversatte instruktioner.
import type { CmCtx } from '../../src/game/cmMem';
import type { X86 } from '../../src/game/cmGen/x86';
import { cmResSwapGroups, cmResOrder } from '../../src/game/cmReserves';
import type { BlockPort } from './blockAdapters';
import type { PortAd } from './portAdapters';

const s8 = (v: number) => (v << 24) >> 24;

function swapBlock(c: CmCtx, R: X86): number {
  const m = c.m, self = R.ebx >>> 0, G = m.s32(self), base = m.u32(self + 4) >>> 0;
  const groups: number[][] = [];
  for (let g = 0; g < G; g++) { const r = base + g * 0x44, n = m.s32(r); groups.push(Array.from({ length: n }, (_, i) => m.s32(r + 4 + 4 * i))); }
  cmResSwapGroups(groups, (n) => c.rand(n));
  for (let g = 0; g < G; g++) groups[g].forEach((id, i) => m.w32(base + g * 0x44 + 4 + 4 * i, id));
  m.w32((R.esp + 0x14) >>> 0, G);
  return 0x84bf4c;
}

function orderBlock(c: CmCtx, R: X86): number {
  const m = c.m, esp = R.esp >>> 0, base = m.u32((R.ebx + 4) >>> 0) >>> 0, n = m.s32(base + (R.esi >>> 0));
  const clubs = Array.from({ length: n }, (_, i) => m.s32(esp + 0xb0 + 4 * i)), cnt = Array.from({ length: n }, (_, i) => s8(m.u8(esp + 0x30 + i)));
  cmResOrder(clubs, cnt, s8(m.u8(esp + 0x12)), (k) => c.rand(k));
  for (let i = 0; i < n; i++) { m.w8(esp + 0x30 + i, cnt[i] & 0xff); m.w32(esp + 0xb0 + 4 * i, clubs[i]); }
  return 0x84c223;
}

export function resAdapters(closure: Set<number>): (PortAd & { blk: BlockPort })[] {
  if (!closure.has(0x84be20)) return [];
  return [
    { adr: 0x84be81, name: 'cmReserves.cmResSwapGroups (blok 0x84be81–0x84bf4c i 0x84be20)', blk: { pc: 0x84be81, end: 0x84bf4c, f: swapBlock }, f: () => 0 },
    { adr: 0x84c159, name: 'cmReserves.cmResOrder (blok 0x84c159–0x84c223 i 0x84be20)', blk: { pc: 0x84c159, end: 0x84c223, f: orderBlock }, f: () => 0 },
  ];
}
