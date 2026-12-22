import { beforeEach, expect, it, vi } from 'vitest';
import { POST } from '../api/account';

const fake = vi.hoisted(() => ({
  rows: new Map<string, string>(),
  get: vi.fn(async () => 'test'),
  expire: vi.fn(),
  hgetall: async () => Object.fromEntries(fake.rows),
  hset: async (_key: string, data: Record<string, string>) => {
    for (const [id, value] of Object.entries(data)) fake.rows.set(id, value);
  },
  hdel: async (_key: string, ...ids: string[]) => { for (const id of ids) fake.rows.delete(id); },
  del: vi.fn(async (_urls: string | string[]) => {}),
}));
vi.mock('../api/_lib/redis.js', () => ({ makeRedis: () => fake }));
vi.mock('@vercel/blob', () => ({ del: fake.del }));
vi.mock('@vercel/blob/client', () => ({
  handleUpload: ({ body, onBeforeGenerateToken }: { body: { pathname: string }; onBeforeGenerateToken: (path: string, payload: string) => unknown }) =>
    onBeforeGenerateToken(body.pathname, JSON.stringify({ sid: 'test' })),
}));

const url = (file: string) => `https://test.blob.vercel-storage.com/saves/test/${file}.gz`;
const record = (id: string, seq: number) => ({ id, date: '2001-10-07', seq, saved: `2026-12-22T13:00:0${seq}Z` });
const commit = (id: string, file: string, seq: number) => POST(new Request('https://test.invalid/api/account?op=save-commit', {
  method: 'POST', headers: { authorization: 'Bearer test' }, body: JSON.stringify({ meta: record(id, seq), url: url(file) }),
}));
const read = (id: string) => JSON.parse(fake.rows.get(id) ?? 'null');
beforeEach(() => {
  fake.rows.clear();
  fake.del.mockClear();
});

it('to navne på 40 tegn fra en ældre konfliktkopi beholder hvert sit fulde id', async () => {
  const prefix = 'save-mxyz1234-cmxyz2345~' + 'x'.repeat(39);
  for (const suffix of ['a', 'b']) expect((await commit(prefix + suffix, suffix, 1)).ok).toBe(true);
  expect(read(prefix + 'a')?.url).toBe(url('a'));
  expect(read(prefix + 'b')?.url).toBe(url('b'));
  expect(fake.rows.size).toBe(2);
});

it.each([
  ['save-mxyz1234-cmxyz2345~' + 'ø'.repeat(40), true],
  ['save-mxyz1234~_prev', true],
  ['g~prev', false],
  ['x'.repeat(500), false],
] as const)('upload og registrering accepterer samme id (tilfælde %#)', async (id, allowed) => {
  const upload = await POST(new Request('https://test.invalid/api/account?op=upload', {
    method: 'POST', body: JSON.stringify({ pathname: `saves/test/${id}.json.gz` }),
  }));
  expect(upload.ok).toBe(allowed);
  expect((await commit(id, 'fil', 1)).ok).toBe(allowed);
  expect([...fake.rows.keys()]).toEqual(allowed ? [id] : []);
});

it.each(['rotation', 'sjette gem'])('bevarer en selvstændig kopi ved navn Prev ved %s', async mode => {
  await commit('g', 'A', 1);
  fake.rows.set('g~prev', JSON.stringify({ ...record('g~prev', 1), url: url('navn') }));
  if (mode === 'rotation') {
    await commit('g', 'B', 2);
    expect(read('g').url).toBe(url('B'));
  } else {
    for (let i = 2; i <= 6; i++) await commit(`g${i}`, `fil${i}`, i);
    expect(read('g')).toBeNull();
  }
  expect(read('g~prev')).toEqual({ ...record('g~prev', 1), url: url('navn') });
  expect(fake.del.mock.calls.flat(2)).toEqual([url('A')]);
});

it('et forsinket genforsøg må ikke slette filen bag den aktuelle backup', async () => {
  await commit('g', 'A', 1);
  await commit('g', 'B', 2);
  expect((await commit('g', 'A', 1)).status).toBe(409);
  expect(read('g~prev').url).toBe(url('A'));
  expect(fake.del).not.toHaveBeenCalled();
  expect((await commit('g', 'afvist', 1)).status).toBe(409);
  expect(fake.del).toHaveBeenCalledWith(url('afvist'));
});

it.each(['sletning', 'samme løbenummer', 'nyere'] as const)('afviser kvittering ved samtidig ændring før slutkontrollen: %s', async change => {
  const write = fake.hset;
  const hook = vi.spyOn(fake, 'hset').mockImplementationOnce(async (key, data) => {
    await write(key, data);
    if (change === 'sletning') {
      const deleted = await POST(new Request('https://test.invalid/api/account?op=save-delete', {
        method: 'POST', headers: { authorization: 'Bearer test' }, body: JSON.stringify({ id: 'g', listedUrl: url('A') }),
      }));
      expect(deleted.ok).toBe(true);
    } else {
      expect((await commit('g', 'B', change === 'nyere' ? 2 : 1)).ok).toBe(true);
    }
  });
  try {
    const response = await commit('g', 'A', 1);
    expect(response.status).toBe(409);
    const result = await response.json();
    expect(result.error).toBe(change === 'nyere' ? 'conflict' : 'save-changed');
    if (change === 'nyere') {
      expect(result.current).toMatchObject({ id: 'g', seq: 2 });
      expect(result.current).not.toHaveProperty('url');
    }
    if (change === 'sletning') expect(read('g')).toBeNull();
    else {
      expect(read('g').url).toBe(url('B'));
      expect(read('g~prev').url).toBe(url('A'));
      expect(fake.del).not.toHaveBeenCalled();
    }
  } finally { hook.mockRestore(); }
});

it('roterer en markeret backup og fjerner den sammen med det ældste gem ved pladsmangel', async () => {
  for (const [i, file] of ['A', 'B', 'C'].entries()) await commit('g', file, i + 1);
  expect(read('g~prev')).toMatchObject({ url: url('B'), prev: true });
  expect(fake.del.mock.calls.flat(2)).toEqual([url('A')]);
  for (let i = 4; i <= 8; i++) await commit(`g${i}`, `fil${i}`, i);
  expect(fake.rows.size).toBe(5);
  expect(read('g~prev')).toBeNull();
  expect(fake.del.mock.calls.flat(2).sort()).toEqual(['A', 'B', 'C'].map(url));
});
