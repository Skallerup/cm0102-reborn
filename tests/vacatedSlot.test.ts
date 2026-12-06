import { describe, expect, it } from 'vitest';
import { slotTaken, snapSlot, vacatedSlots } from '../src/game/tactics';

describe('udvist spillers plads (#47)', () => {
  it('pladsen er ledig for en anden spiller, når spilleren er udvist', () => {
    const slots = [snapSlot(34, 50), snapSlot(60, 50), snapSlot(34, 30)];
    const s = snapSlot(60, 50);
    expect(slotTaken(slots, 0, s)).toBe(true);                 // plads 1 er optaget af spiller 12 ...
    const vac = vacatedSlots([11, 12, 13], [11, 13]);           // ... men han er udvist
    expect(vac).toEqual([1]);
    expect(slotTaken(slots, 0, s, vac)).toBe(false);
    expect(slotTaken(slots, 0, snapSlot(34, 30), vac)).toBe(true); // andre pladser er stadig optaget
  });
  it('tom plads (0) i opstillingen regnes som ledig', () => {
    expect(vacatedSlots([5, 0, 7], [5, 7])).toEqual([1]);
  });
});
