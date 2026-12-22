import { expect, it, vi } from 'vitest';
import { browserError } from '../src/online/browserError';

it('Safari: bevarer navn og oprindelig stak fra en anden kontekst', () => {
  const raw = { name: 'NotSupportedError', message: 'The object does not support the operation or argument.', stack: 'call@/assets/page.js:1:12' };
  expect(browserError(raw)).toMatchObject(raw);
  expect(browserError('UnavailableError').stack).not.toContain('browserError.ts');
});

it('uden stak bruges kun fil og linje fra egne moduler', () => {
  vi.stubGlobal('location', { origin: 'https://test.invalid' });
  try {
    const frame = (filename: string) => browserError('UnavailableError', { filename, lineno: 8, colno: 9 } as ErrorEvent).stack;
    expect(frame('https://test.invalid/assets/view-a.js?token=x#secret')).toBe('@/assets/view-a.js:8:9');
    expect(frame('https://else.invalid/assets/view-a.js')).not.toContain('view-a');
    expect(frame('https://test.invalid/profile/1234')).not.toContain('1234');
  } finally { vi.unstubAllGlobals(); }
});
