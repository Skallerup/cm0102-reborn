// ▸-menuens «Scout Report» (0xa84ef0, 0x8751ca/0x875282): vises, når menneskets klub har en rapport om personen (0x7f8610)
import type { GameState, Player } from './types';
import { cmScoutReportOf } from './cmScoutNotes';
import { scoutLists } from './cmScout';

export function hasScoutReport(g: GameState | null | undefined, p: Player): boolean {
  return !!g && !!g.userClub && cmScoutReportOf(g, p.id, g.userClub, scoutLists(g, g.userClub)) !== null;
}
