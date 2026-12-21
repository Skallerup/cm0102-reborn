import type { Redis } from '@upstash/redis';

// Find modtageren på serveren. Et svar må aldrig kunne angive et vilkårligt profil-id.
export async function replyTarget(redis: Redis, key: string, index: unknown) {
  if (typeof index !== 'number' || !Number.isSafeInteger(index) || index < 0) return null;
  const raw = await redis.lindex(key, index);
  const c = typeof raw === 'string' ? JSON.parse(raw) : raw;
  return c && !c.hidden && c.pid && c.name ? { pid: String(c.pid), name: String(c.name), index } : null;
}

export async function notifyReplies(redis: Redis, kind: 'team' | 'hall', id: number, owner: string, sender: string, name: string, reply?: string) {
  const notice = JSON.stringify({ kind, id, name, at: new Date().toISOString() });
  for (const pid of new Set([owner, reply])) {
    if (!pid || sender === pid) continue;
    const key = `prof:${pid}:replies`;
    await redis.lpush(key, notice);
    await redis.ltrim(key, 0, 29);
  }
}
