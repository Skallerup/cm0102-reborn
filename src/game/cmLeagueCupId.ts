import type { GameState } from './types';

/** setupCmLeagueCup bruger altid LC-60 for England, også når England er land 61.
 *  Slå kun den faste nøgle op for dens eget land; bevar nationale nøgler i ældre gem. */
export function leagueCupId(g: GameState, nation: number): string {
  if (g.nations[nation]?.name === 'England' && g.comps['LC-60']?.nation === nation) return 'LC-60';
  return `LC-${nation}`;
}
