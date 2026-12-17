import { describe, expect, it } from 'vitest';
import { ACTION, decideBallCarrier, RESTART, type PassOption, type Situation } from '../src/game/engine/grid/ballCarrier';

describe('frispark uden en sikker modtager', () => {
  const kick = (option: PassOption | null) => decideBallCarrier({
    restart: RESTART.indirectFreeKick, carrier: { side: 0 }, oppLastLine: 9, setPiecePass: () => option,
  } as Situation);
  const option = { hasTarget: true, weight: 1999, type: ACTION.freeKickPass, tx: 2, ty: 8 };

  it.each([true, false])('bevarer afleveringsbanen (lead=%s), når modtageren fravælges', (lead) => {
    expect(kick({ ...option, lead })).toMatchObject({ kind: 'passToSpace', tx: 4, ty: 7, lead });
  });

  it('bruger den valgte modtager fra vægt 2000', () => {
    const pass = { ...option, weight: 2000, lead: true };
    expect(kick(pass)).toMatchObject({ kind: 'pass', pass });
  });
});
