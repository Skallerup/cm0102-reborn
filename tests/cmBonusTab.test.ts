// CM 01/02 Offer Contract → Bonuses (0x4e30f0/0x4e39c0, cmBonusTab.ts): målmanden får kun Clean Sheet Bonus (0x867aa0), andre Goal + Assist Bonus;
// rullelisten trunc(k·loft/5); kravet vises med * og (£x), når det er ≤ loftet; = giver kravet; − grå ved ≤ £5, + ved ≥ loftet.
import { describe, expect, it } from 'vitest';
import { cmBonusClamp, cmBonusOptionsGbp, cmBonusRows, cmBonusShown, cmBonusStart } from '../src/game/cmBonusTab';
import type { GameState, Player } from '../src/game/types';

const gk = { pos: [20, 1, 1, 1, 1, 1, 1] } as unknown as Player;
const st = { pos: [1, 1, 1, 1, 1, 1, 20] } as unknown as Player;

describe('Bonuses-fanen 0x4e30f0', () => {
  it('0x867aa0: målmand kun clean sheet, andre mål og assist', () => {
    expect([0, 1, 2].map((t) => cmBonusShown(gk, t))).toEqual([false, false, true]);
    expect([0, 1, 2].map((t) => cmBonusShown(st, t))).toEqual([true, true, false]);
  });
  it('rullelisten = trunc(k·loft/5)', () => {
    expect(cmBonusOptionsGbp(1234)).toEqual([246, 493, 740, 987, 1234]);
  });
  it('Benny Gall (målmand, krav £60): én række, aktiv med kravet, * og (£60)', () => {
    const cl = cmBonusStart({ cmGbp: { k: 1, leagues: {} }, clubs: {} } as unknown as GameState, 0, [-1, -1, 60]);
    const rows = cmBonusRows(gk, cl, [-1, -1, 60], 500, 1, 1000, 1000);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ key: 'cleanSheetBonus', on: true, value: 60, req: 60, reset: 60, downOff: false, upOff: false });
  });
  it('inaktiv uden krav: tilbuddets løn / 10; krav over loftet vises ikke, = klemmes til loftet', () => {
    const rows = cmBonusRows(st, {}, [900, -1, -1], 50, 1, 1234, 2000);
    expect(rows.map((r) => r.key)).toEqual(['goalBonus', 'appBonus']);
    expect(rows[0]).toMatchObject({ on: false, value: 123, req: null, activate: 50, reset: 50, downOff: true, upOff: true });
    expect(rows[1]).toMatchObject({ value: 123, activate: 50, reset: 50 });
    expect(cmBonusClamp(st, { goalBonus: 900, cleanSheetBonus: 900 }, 50, 1)).toEqual({ goalBonus: 50, cleanSheetBonus: 900 });
  });
});
