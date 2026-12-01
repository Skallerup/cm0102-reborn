// Trupplanen/ønskelisterne ser klubpostens manager +0xcf: en manager, databasens trim 0x524d70 ikke har lagt i hukommelsen, findes ikke
// (oraklet 14/7-01, størrelse 2: F.C. Barcelonas +0xcf = 0 → standardformationen; før brugte vi Charly Rexach med formation 6, og Barcelona satte
// Vieira som mål ved spilstarten).
import { describe, expect, it } from 'vitest';
import '../src/game/newgame';
import { managerNp, planManager } from '../src/game/cmSquadPlanGame';
import type { GameState } from '../src/game/types';

const game = (staffMem: boolean, inMem: boolean | undefined) => ({
  cmStaffMem: staffMem || undefined,
  clubs: { 7: { id: 7, manager: 3 } },
  staff: { 3: { id: 3, cmMem: inMem, attrs: {}, tac: [10, 10, 10, 10, 10, 10, 10, 6] } },
} as unknown as GameState);

describe('planManager (klub +0xcf i trupplanen)', () => {
  it('manager uden for hukommelsen (cmStaffMem, ikke cmMem): ingen manager', () => {
    expect(planManager(game(true, undefined), 7)).toBeNull();
    expect(managerNp(game(true, undefined), 7)).toBeNull();
  });
  it('manager i hukommelsen, eller spil uden hukommelsesudvalg: managerens post', () => {
    expect(planManager(game(true, true), 7)?.id).toBe(3);
    expect(planManager(game(false, undefined), 7)?.id).toBe(3);
    expect(managerNp(game(true, true), 7)?.[0x43]).toBe(6);
  });
});
