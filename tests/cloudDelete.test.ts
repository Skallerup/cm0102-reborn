import { beforeEach, expect, it, vi } from 'vitest';
import { POST } from '../api/account';

const fake = vi.hoisted(() => ({
  get: vi.fn(async () => 'test'),
  expire: vi.fn(),
  hgetall: vi.fn(),
  hdel: vi.fn(),
  del: vi.fn(async () => {}),
}));
vi.mock('../api/_lib/redis.js', () => ({ makeRedis: () => fake }));
vi.mock('@vercel/blob', () => ({ del: fake.del }));
vi.mock('@vercel/blob/client', () => ({ handleUpload: vi.fn() }));

const shown = { id: 'g', saved: '2026-12-22T13:00:00Z', url: '/a.gz' };
const backup = { ...shown, id: 'g~prev', prev: true, url: '/prev.gz' };
const remove = (body: object) => POST(new Request('https://test.invalid/api/account?op=save-delete', {
  method: 'POST', headers: { authorization: 'Bearer test' }, body: JSON.stringify(body),
}));
beforeEach(() => {
  vi.clearAllMocks();
  fake.hgetall.mockReset().mockResolvedValue({});
});

it.each([
  ['ny fil på samme tidspunkt', { ...shown, url: '/b.gz' }, { id: 'g', listedUrl: shown.url }],
  ['manglende filvalg', shown, { id: 'g' }],
  ['forkert valg', shown, { id: 'g', listedUrl: backup.url }],
] as const)('afviser %s uden at slette noget', async (_label, actual, body) => {
  fake.hgetall.mockResolvedValueOnce({ g: actual, 'g~prev': backup });
  const res = await remove(body);
  expect(res.ok).toBe(false);
  expect(fake.hdel).not.toHaveBeenCalled();
  expect(fake.del).not.toHaveBeenCalled();
});

it('fjerner den viste udgave og dens rullende backup samlet før filoprydning', async () => {
  fake.hgetall.mockResolvedValueOnce({ g: JSON.stringify(shown), 'g~prev': backup, h: { ...shown, id: 'h', url: '/h.gz' } });
  const res = await remove({ id: 'g', listedUrl: shown.url });
  expect((await res.json()).ok).toBe(true);
  expect(fake.hdel.mock.calls).toEqual([['saves:test', 'g', 'g~prev']]);
  expect(fake.del).toHaveBeenCalledWith([shown.url, backup.url]);
  expect(fake.hdel).toHaveBeenCalledBefore(fake.del);
});

it('bevarer en selvstændig kopi ved navn Prev', async () => {
  fake.hgetall.mockResolvedValueOnce({ g: shown, 'g~prev': { ...backup, prev: undefined } });
  await remove({ id: 'g', listedUrl: shown.url });
  expect(fake.hdel.mock.calls).toEqual([['saves:test', 'g']]);
  expect(fake.del).toHaveBeenCalledWith([shown.url]);
});

it('en gentaget sletning må ikke fjerne en efterladt backup', async () => {
  fake.hgetall.mockResolvedValueOnce({ 'g~prev': backup });
  const res = await remove({ id: 'g', listedUrl: shown.url });
  expect((await res.json()).ok).toBe(true);
  expect(fake.hdel).not.toHaveBeenCalled();
  expect(fake.del).not.toHaveBeenCalled();
});

it.each(['ny fil', 'gentaget upload', 'anden reference'])('bevarer stadig brugte filer ved %s under sletning', async mode => {
  const next = mode === 'ny fil' ? { ...shown, url: '/new.gz' } : mode === 'gentaget upload' ? shown : { ...shown, id: 'h' };
  const remaining = { [next.id]: next, 'g~prev': { ...backup, url: shown.url } };
  fake.hgetall.mockResolvedValueOnce({ g: shown, 'g~prev': backup }).mockResolvedValueOnce(remaining);
  const res = await remove({ id: 'g', listedUrl: shown.url });
  expect(fake.del).toHaveBeenCalledWith([backup.url]);
  expect(fake.hgetall).toHaveBeenCalledTimes(2);
  expect(res.status).toBe(next.id === 'g' ? 409 : 200);
});
