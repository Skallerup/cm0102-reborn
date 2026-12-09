import { describe, expect, it } from 'vitest';
import { decideWorkerFallback, workerErrorWhere } from '../src/ui/workerFallback';

describe('dayWorker-infrastrukturfejl', () => {
  it('ny version → genindlæs-besked (kør ikke i hovedtråden)', () => expect(decideWorkerFallback(true)).toBe('reload'));
  it('samme version → fallback til hovedtråden', () => expect(decideWorkerFallback(false)).toBe('main'));
  it('fejlrapporten får filnavn, linje, kolonne og type', () => {
    expect(workerErrorWhere({ filename: 'https://x/assets/dayWorker-abc.js', lineno: 3, colno: 9, type: 'error' })).toBe(' (dayWorker-abc.js:3:9 type=error)');
    expect(workerErrorWhere({ type: 'error' })).toBe(' (type=error)');
    expect(workerErrorWhere({})).toBe('');
  });
});
