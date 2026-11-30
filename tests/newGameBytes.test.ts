import { describe, it, expect } from 'vitest';
import { bytesHandoff, retryWithBytes } from '../src/ui/startGame';

// (30/11) nyt spil: overdragelsen mellem arbejderne som gzip-bytes på lav hukommelse / som genforsøg (scripts/newgame-bytes-check.ts viser, at spillet er identisk)
describe('nyt spil: bytes-overdragelse', () => {
  it('deviceMemory <= 4 vælger bytes; ukendt eller større beholder den normale vej', () => {
    expect(bytesHandoff(4)).toBe(true); expect(bytesHandoff(2)).toBe(true);
    expect(bytesHandoff(8)).toBe(false); expect(bytesHandoff(undefined)).toBe(false);
  });
  it('genforsøg kun ved død arbejder/messageerror/hukommelse – ikke ved aflysning eller forældet side', () => {
    const mk = (message: string, o: object = {}) => Object.assign(new Error(message), { started: true, ...o });
    expect(retryWithBytes(mk('worker died: no message for 125 s'))).toBe(true);
    expect(retryWithBytes(mk('worker 3/15: messageerror'))).toBe(true);
    expect(retryWithBytes(mk('x', { memory: true }))).toBe(true);
    expect(retryWithBytes(mk('worker died', { stale: true }))).toBe(false);
    expect(retryWithBytes(Object.assign(new Error('worker died'), { name: 'AbortError', started: true }))).toBe(false);
    expect(retryWithBytes(mk('some logic error'))).toBe(false);
  });
});
