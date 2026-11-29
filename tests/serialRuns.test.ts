import { describe, expect, it } from 'vitest';
import { serialRuns } from '../src/ui/serialRuns';
import { talkResult } from '../src/ui/talkResult';

// "Intet spil indlæst" i dayWorker (29/11): to samtidige 'run' til samme arbejder – den ene nulstillede spillet under den anden
describe('serialRuns', () => {
  it('overlapper aldrig, bevarer rækkefølgen og overlever en fejl', async () => {
    const serial = serialRuns();
    let active = 0, maxActive = 0;
    const order: number[] = [];
    const job = (i: number, fail = false) => serial(async () => {
      active++; maxActive = Math.max(maxActive, active);
      await new Promise((r) => setTimeout(r, 5));
      order.push(i); active--;
      if (fail) throw new Error('x');
      return i;
    });
    const rs = await Promise.allSettled([job(1), job(2, true), job(3)]);
    expect(maxActive).toBe(1);
    expect(order).toEqual([1, 2, 3]);
    expect(rs.map((r) => r.status)).toEqual(['fulfilled', 'rejected', 'fulfilled']);
  });
});

// "Cannot read properties of undefined (reading 'split')" i t() (29/11): applyAction svarer 'authentic'/'error' (en streng) på 'interact' – res.key var undefined
describe('talkResult', () => {
  it('kun {key, mood} med en tekstnøgle slipper igennem', () => {
    expect(talkResult('authentic')).toBeNull();
    expect(talkResult('error')).toBeNull();
    expect(talkResult(undefined)).toBeNull();
    expect(talkResult({ key: '', mood: 'neutral' })).toBeNull();
    expect(talkResult({ key: 'talk.res.praise', mood: 'good' })).toEqual({ key: 'talk.res.praise', mood: 'good' });
    expect(talkResult({ key: 'a' })).toEqual({ key: 'a', mood: 'neutral' });
  });
});
