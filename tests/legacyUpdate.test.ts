import { expect, it } from 'vitest';
import { legacyUpdateNotice } from '../api/_lib/legacyUpdate';

it('gamle opdateringsbeskeder: behold løkker, tilbagerulning og ukendte svar', () => {
  const toast = (remote: string) => `Error: UpdateToastShown: pending=false stale=true running=0.48.9/01ae3deb remote=${remote} sw=ctrl`;
  expect(legacyUpdateNotice(toast('{"version":"0.48.10"}'), '0.48.9')).toBe(true);
  for (const r of ['{"version":"0.48.9"}', '{"version":"0.48.8"}', '{}', 'fetch-fail', '{bad}']) {
    expect(legacyUpdateNotice(toast(r), '0.48.9')).toBe(false);
  }
  expect(legacyUpdateNotice(toast('{"version":"0.48.210"}'), '0.48.209')).toBe(false);
});

it('kun den præcise, gamle opdateringsbesked er forventet', () => {
  const msg = 'GameRunError: dayWorker: new version available – reload';
  expect(legacyUpdateNotice(msg, '0.48.171')).toBe(true);
  expect(legacyUpdateNotice(msg, '0.48.181')).toBe(false);
  expect(legacyUpdateNotice(msg, undefined)).toBe(false);
  expect(legacyUpdateNotice(`${msg} failed`, '0.48.171')).toBe(false);
  expect(legacyUpdateNotice('Error: NewGameWorkerFailed: stale build', '0.48.110')).toBe(false);
});
