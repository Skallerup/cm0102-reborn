// Tabellens statusbogstav (CM 01/02: skærmfunktionen 0x491380 – efter "League Table"-visningen): klubbens status (+0x37, sat af
// League::update_table_positions 0x684cd0 – cmBoardGame.ts/cmEurope.ts) bliver til en rød boks mellem placeringen og klubnavnet.
// Teksterne i exe'en: 0x99c228 "C" (status 5 league champions), 0x99c20c "P" (0 promoted), 0x99c1f0 "R" (3 relegated), 0x99c1d4 "Pl" (1/2 playoffs),
// 0x99c1b8 "Q" (6/7/8 qualified); alle andre statusser (0xff, 4, 0xfe, 0xfc …) tegner ingen boks. Alle bogstaver har samme farve (fyld 0xaebdcc, hvid tekst).
import type { GameState } from '../game/types';

export function statusLetter(s: number | undefined): string {
  switch (s) {
    case 5: return 'C';
    case 0: return 'P';
    case 3: return 'R';
    case 1: case 2: return 'Pl';
    case 6: case 7: case 8: return 'Q';
    default: return '';
  }
}

/** ligaens status for en klub (GameState.cmBoard.lt[klub][2]); undefined, når spillet ikke har originalens tabelstatus */
export function leagueStatus(g: GameState, club: number): number | undefined {
  return g.cmBoard?.lt?.[club]?.[2];
}

/** gruppens status (CL-grupperne: comp.meta.gst[gruppe][klub][2], cmEurope.ts cmEuroGroupsDaily) */
export function groupStatus(g: GameState, compId: string, group: string, club: number): number | undefined {
  const gst = g.comps[compId]?.meta?.gst as Record<string, Record<number, number[]>> | undefined;
  return gst?.[group]?.[club]?.[2];
}
