import { describe, expect, it } from 'vitest';
import { SF_ATTRS, staffAttrValue } from '../src/ui/screens/searchAttrs';
import { cmStaffAttr, type CmStaffAttr } from '../src/game/cmStaff';
import type { Staff } from '../src/game/types';

describe('Staff Search viser profilens egenskaber', () => {
  it('samme tal som cmStaffAttr (profilen), uanset spillets attrs', () => {
    const s = { ca: 100, attrs: { coaching: 3, discipline: 4, judgingAbility: 5, judgingPotential: 6, motivating: 7, physio: 8, tactics: 9 },
      cmNp: Array.from({ length: 0x30 }, (_, i) => 5 + (i % 11)), cmHid: [1, 2, 12] } as unknown as Staff;
    const prof: Record<string, CmStaffAttr> = { coaching: 'coachingOutfield', physio: 'physiotherapy' };
    SF_ATTRS.forEach((k, i) => expect(staffAttrValue(s, i)).toBe(cmStaffAttr(s, prof[k] ?? (k as CmStaffAttr))));
    const old = { ...s, cmNp: undefined } as Staff;
    expect(staffAttrValue(old, 0)).toBe(3);
  });
});
