import { afterEach, expect, it, vi } from 'vitest';
import { activeTraces, CREATING, RUNNING } from '../src/online/traceOwner';

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

it('afvist låseopslag er ikke bevis for at en anden fane er lukket', async () => {
  vi.stubGlobal('localStorage', { getItem: () => 'marker' });
  vi.stubGlobal('navigator', { locks: { query: async () => { throw new DOMException('Unavailable', 'UnavailableError'); } } });
  expect(await activeTraces()).toEqual(new Set([CREATING, RUNNING]));
});

it('beskytter en anden fanes beregning, men lader en efterladt markør blive læst', async () => {
  vi.stubGlobal('localStorage', { getItem: () => 'marker' });
  vi.stubGlobal('navigator', { locks: { query: async () => ({ held: [{ name: CREATING }] }) } });
  expect(await activeTraces()).toEqual(new Set([CREATING]));
});

it('en nyere kørsel må ikke ryddes under opslaget', async () => {
  let marker = 'a';
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === RUNNING ? marker : null });
  vi.stubGlobal('navigator', { locks: { query: async () => { marker = 'b'; return {}; } } });
  expect(await activeTraces()).toEqual(new Set([RUNNING]));
});

it('en tavs browser må hverken standse opstarten eller udløse et falsk nedbrud', async () => {
  vi.useFakeTimers();
  vi.stubGlobal('localStorage', { getItem: () => 'marker' });
  vi.stubGlobal('navigator', { locks: { query: () => new Promise(() => {}) } });
  const active = activeTraces();
  await vi.advanceTimersByTimeAsync(300);
  expect(await active).toEqual(new Set([CREATING, RUNNING]));
});
