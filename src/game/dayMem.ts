// (hukommelse, 6/12 – Samsung 2 GB, Continue i hovedtråden dræbt ved heap 630–670 MB på Maximum) mellem to dage på svage telefoner
// (ui/dayRunner.ts runMain) slippes de mellemlagre, som kun er genbrug – spillet er bit for bit det samme som efter et gem + indlæsning, hvor de
// heller ikke findes: ønskelisternes varige hukommelse (cmSlMem.ts, bygges igen af buildSlWantMem), mediets hukommelse for dagen
// (cmStoriesGame.ts, bygges igen for hver ny dato), ønskelisternes dagshukommelse og 0x840d80's kontekst (cmShortlistGame.ts slForgetDay) og puljen af genbrugte 4 KB-sider (cmMem.ts – en ny side nulstilles altid) og den vedvarende værdihukommelse (cmValuePersist.ts, ~56 MB sider i 2029 – bygges forfra som efter et gem).
import type { GameState } from './types';
import { resetSlBase, resetSlScratch } from './cmSlMem';
import { dropStoriesDayMem } from './cmStoriesGame';
import { releasePagePool } from './cmMem';
import { persistForget } from './cmValuePersist';
import { slForgetDay } from './cmShortlistGame';

export function releaseDayMem(g: GameState): void {
  dropStoriesDayMem(g);
  slForgetDay(g);
  resetSlBase(g);
  resetSlScratch();
  persistForget(g);
  releasePagePool();
}
