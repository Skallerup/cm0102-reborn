// Landets nation.dat-bytes i de lånte hukommelser (cmSlMem.ts buildSlWantMem / cmContractGame.ts buildWantMem) – exact-adapter 10/12:
// rundturen mod oraklets dagsbillede 14/7-01 (scripts/exact-adapter.ts) viste nation +0x75 = 0 for alle lande og +0x77/+0x78/+0x79 = 0 for
// alle ikke-engelsksprogede (grid/nationLanguage.ts kender kun "engelsk = 8"). Originalens daglige AI læser dem direkte:
//   0x846920 @0x846c3f og 0x844780 @0x845991: klubbens lands +0x77 == spillerens lands +0x77 (samme sprog),
//   0x69d1b0 @0x69ea38: +0x77 → 0x7c6830 (sprogfærdigheden),
//   0x83f3a0 @0x83ff66: spillerens verdensomdømme ≥ 0xcb2, klubbens og spillerens lands +0x75 forskellige og klubbens +0x80 < 0xabe → afvist.
// Med 0 overalt var alle ikke-engelske lande "samme sprog" og "samme +0x75". Nu: nation.dat's egne bytes – +0x77..+0x79 = Nation.lang
// (world-filen; 2026/27 fra world-cm.json) og +0x75 = nation.dat-feltet i venskabskampenes tabel (cmFriendly.ts cmNationFrOf: [4]).
import type { GameState } from './types';
import type { CmMem } from './cmMem';
import { CM_NATION_FR } from './data/cmPreseason';
import { nationLanguage } from './engine/grid/nationLanguage';

export function writeNationDat(m: CmMem, g: GameState, a: number, n: number, name: string | undefined): void {
  const lang = g.nations[n]?.lang;
  if (lang) { m.w8(a + 0x77, lang[0] ?? 0); m.w8(a + 0x78, lang[1] ?? 0); m.w8(a + 0x79, lang[2] ?? 0); }
  else m.w8(a + 0x77, nationLanguage(name));
  const fr = (g.cmNationFr ?? CM_NATION_FR)[n];
  if (fr) m.w8(a + 0x75, fr[4]);
}
