// Fællesskabets server (api/community.ts) mod en lille Redis-attrap i hukommelsen.
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { sharedTactic } from '../api/_lib/sharedTactic';

const store = new Map<string, unknown>();
const H = (k: string) => (store.get(k) as Record<string, unknown>) ?? (store.set(k, {}), store.get(k) as Record<string, unknown>);
const S = (k: string) => (store.get(k) as Set<string>) ?? (store.set(k, new Set()), store.get(k) as Set<string>);
const Z = (k: string) => (store.get(k) as Map<string, number>) ?? (store.set(k, new Map()), store.get(k) as Map<string, number>);
const L = (k: string) => (store.get(k) as string[]) ?? (store.set(k, []), store.get(k) as string[]);

class FakeRedis {
  async exists(k: string) { return Number(store.has(k)); }
  async hgetall(k: string) { const h = store.get(k) as Record<string, unknown> | undefined; return h && Object.keys(h).length ? { ...h } : null; }
  async hset(k: string, v: Record<string, unknown>) { Object.assign(H(k), v); return 1; }
  async hget(k: string, f: string) { return (store.get(k) as Record<string, unknown> | undefined)?.[f] ?? null; }
  async hincrby(k: string, f: string, n: number) { const h = H(k); h[f] = Number(h[f] ?? 0) + n; return h[f]; }
  async incr(k: string) { const v = Number(store.get(k) ?? 0) + 1; store.set(k, v); return v; }
  async incrby(k: string, n: number) { const v = Number(store.get(k) ?? 0) + n; store.set(k, v); return v; }
  async expire() { return 1; }
  async smembers(k: string) { return [...S(k)]; }
  async sadd(k: string, v: string | number) { const s = S(k); const had = s.has(String(v)); s.add(String(v)); return had ? 0 : 1; }
  async srem(k: string, v: string | number) { return S(k).delete(String(v)) ? 1 : 0; }
  async sismember(k: string, v: string) { return S(k).has(String(v)) ? 1 : 0; }
  async scard(k: string) { return S(k).size; }
  async zadd(k: string, o: { score: number; member: string }) { Z(k).set(o.member, o.score); return 1; }
  async zincrby(k: string, n: number, m: string) { const z = Z(k); z.set(m, (z.get(m) ?? 0) + n); return z.get(m); }
  async zrem(k: string, m: string) { Z(k).delete(m); return 1; }
  async zrange(k: string, a: number, b: number, o?: { rev?: boolean }) { const arr = [...Z(k).entries()].sort((x, y) => (o?.rev ? y[1] - x[1] : x[1] - y[1])).map((x) => x[0]); return arr.slice(a, b + 1); }
  async zunionstore(dest: string, _n: number, keys: string[]) { const out = new Map<string, number>(); for (const k of keys) for (const [m, s] of Z(k)) out.set(m, (out.get(m) ?? 0) + s); store.set(dest, out); return out.size; }
  async lrange(k: string, a: number, b: number) { return L(k).slice(a, b === -1 ? undefined : b + 1); }
  async lpush(k: string, v: string) { return L(k).unshift(v); }
  async hmget(k: string, field: string) { return { [field]: await this.hget(k, field) }; }
  async zscore(k: string, id: string) { return Z(k).get(id) ?? null; }
  async rpush(k: string, ...v: string[]) { L(k).push(...v); return L(k).length; }
  async ltrim() { return 'OK'; }
  async lindex(k: string, i: number) { return L(k)[i] ?? null; }
  async lset(k: string, i: number, v: string) { L(k)[i] = v; return 'OK'; }
  async set(k: string, v: unknown, o?: { nx?: boolean }) { if (o?.nx && store.has(k)) return null; store.set(k, v); return 'OK'; }
  async get(k: string) { return store.get(k) ?? null; }
  async del(k: string) { store.delete(k); return 1; }
}
vi.mock('@upstash/redis', () => ({ Redis: FakeRedis }));

const sha = async (s: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
let api: typeof import('../api/community');
const post = async (body: Record<string, unknown>, headers: Record<string, string> = {}) => {
  const r = await api.POST(new Request('http://x/api/community', { method: 'POST', body: JSON.stringify(body), headers: { 'x-forwarded-for': '1.2.3.4', ...headers } }));
  return { status: r.status, body: await r.json() };
};
const get = async (q: string) => (await api.GET(new Request(`http://x/api/community?${q}`))).json();
const me = { pid: 'aaaa1111', token: 'secret-a' }, other = { pid: 'bbbb2222', token: 'secret-b' };

beforeAll(async () => {
  process.env.ADMIN_TOKEN = 'admin-x';
  api = await import('../api/community');
  for (const p of [me, other]) store.set(`prof:${p.pid}`, { name: p.pid.slice(0, 4), th: await sha(p.token), created: '2026-01-01' });
  S(`prof:${me.pid}:careers`).add('career1'); // har spillet en sæson – må stemme
});

describe('fællesskab', () => {
  it('bevarer kapitler, afgrænser månedens stemmer og afleverer svar til den rigtige profil', async () => {
    const hub = await import('../api/hub');
    const call = async (data: object, headers = {}) => (await hub.POST(new Request('http://x/api/hub', { method:'POST', body:JSON.stringify(data), headers }))).json();
    const read = async (op: string) => (await hub.GET(new Request(`http://x/api/hub?op=${op}`))).json();
    const career = { op: 'hall-share', ...me, title: 'Season', career: 'sim', signing: 'Keeper', summary: { season: 2001 } };
    const { id } = await call({ ...career, story: 'First' });
    expect(id).toBeGreaterThan(0);
    expect((await call({ ...career, story: 'Second' })).id).toBe(id);
    expect((await call({ ...career, ...other, story: 'Foreign' })).error).toBe('career');
    const vote = { op:'award', category:'signing', id };
    expect((await call({ ...vote, ...me })).error).toBe('value');
    expect((await call({ ...vote, ...other })).ok).toBe(true);
    expect((await call({ ...vote, ...other })).error).toBe('voted');
    expect((await call({ ...vote, ...other, category:'manager' })).ok).toBe(true);
    expect((await read('awards')).signing[0]).toMatchObject({ votes:1, signing:'Keeper' });
    expect((await read('awards&previous=1')).signing).toEqual([]);
    expect((await call({ ...career, signing:'Replacement' })).error).toBe('voted');
    await call({ op:'hall-comment', ...other, id, text:'Hello' });
    await call({ op:'hall-comment', ...me, id, text:'Thanks', replyTo:0 });
    const entry = await read(`hall-one&id=${id}`);
    expect(entry.updates.map((u: { text:string }) => u.text)).toEqual(['Second','First']);
    expect(entry.comments[1].replyName).toBe('bbbb');
    expect((await call({op:'replies', ...other})).rows).toMatchObject([{kind:'hall', id, name:'aaaa'}]);
    expect((await call({op:'replies', ...other, token:'bad'})).error).toBe('auth');
    await call({op:'admin:hall-hide', id, hidden:true}, {'x-admin-token':'admin-x'});
    expect((await read('awards')).manager).toEqual([]);
  });
  it('opretter forslag, finder dubletter og kræver en rigtig profil', async () => {
    expect((await post({ op: 'suggest', ...me, token: 'forkert', title: 'Train set pieces', body: 'Let me train set pieces with the squad.' })).status).toBe(401);
    const a = await post({ op: 'suggest', ...me, title: 'Let me train set pieces', body: 'Corners and free kicks training please.', cat: 'gameplay', lang: 'en' });
    expect(a.body.id).toBe(1);
    const sim = await get('similar=' + encodeURIComponent('train set pieces drills'));
    expect(sim.items.map((x: { id: number }) => x.id)).toContain(1);
    expect((await post({ op: 'suggest', ...me, title: 'fuck this game ok', body: 'not nice words at all here' })).body.error).toBe('language');
  });

  it('stemmer kræver en spillet sæson og har et budget på 10', async () => {
    expect((await post({ op: 'vote', ...other, id: 1 })).body.error).toBe('newProfile');
    expect((await post({ op: 'vote', ...me, id: 1 })).body.used).toBe(1);
    expect((await get('list=top')).items[0].votes).toBe(1);
    // (højst 6 forslag i timen pr. IP – derfor skiftende IP-adresser her)
    for (let i = 0; i < 10; i++) await post({ op: 'suggest', ...me, title: `Idea number ${i} for the game`, body: 'A longer description of the idea.' }, { 'x-forwarded-for': `10.0.0.${i}` });
    for (let id = 2; id <= 10; id++) await post({ op: 'vote', ...me, id });
    expect((await post({ op: 'vote', ...me, id: 11 })).body.error).toBe('budget');
    // et udgivet forslag giver stemmen tilbage
    await post({ op: 'admin:status', admin: 'admin-x', id: 2, status: 'released', releasedIn: '0.8.0' });
    expect((await post({ op: 'vote', ...me, id: 11 })).status).toBe(200);
  });

  it('kommentarer, rapportering, roadmap og månedens afstemning', async () => {
    await post({ op: 'comment', ...other, id: 1, text: 'Great idea!' });
    const one = await get('id=1');
    expect(one.comments[0].text).toBe('Great idea!');
    await post({ op: 'admin:status', admin: 'admin-x', id: 3, status: 'planned' });
    expect((await post({ op: 'admin:status', id: 3, status: 'planned' })).status).toBe(401); // ikke admin
    expect((await post({ op: 'admin:poll', admin: 'admin-x', candidates: [1, 3], title: 'Next feature' })).body.ok).toBe(true);
    expect((await post({ op: 'pollVote', ...me, sid: 3 })).body.ok).toBe(true);
    const poll = await get('poll=1&pid=' + me.pid);
    expect(poll.poll.mine).toBe(3);
    expect(poll.poll.items.find((x: { id: number }) => x.id === 3).pollVotes).toBe(1);
    // fem rapporteringer skjuler forslaget
    for (let i = 0; i < 5; i++) { store.set(`prof:ccc${i}cccc`, { name: 'r', th: await sha('t'), created: '' }); await post({ op: 'report', pid: `ccc${i}cccc`, token: 't', id: 4 }); }
    expect((await get('list=new')).items.some((x: { id: number }) => x.id === 4)).toBe(false);
  });
});

describe('del dit hold (holdkort)', () => {
  it('importerer pladser og instruktioner uden spiller-id’er, og afviser ugyldige baner', () => {
    const raw = {
      slots: Array.from({length:11}, (_,i) => ({pos:i?'D':'GK', side:'C', x:i*8, y:50})),
      lineup:[777], captain:777, team:{mentality:4, playmaker:777, targetMan:777},
      individual:Array.from({length:11}, () => ({cm:{lo:1,hi:2,tb:3,mark:777}, runs:2})),
    };
    const plan = sharedTactic(raw);
    expect(plan?.team.mentality).toBe(4);
    expect(plan?.individual[1].cm).toEqual({lo:1,hi:2,tb:3});
    expect(JSON.stringify(plan)).not.toContain('777');
    expect(sharedTactic(plan)).toEqual(plan);
    raw.slots[1].x = -1;
    expect(sharedTactic(raw)).toBeUndefined();
  });
  const card = { club: 'Chelsea <b>', league: 'Premier League', season: '2001/02', date: '2001-10-05', db: 'original', formation: '4-4-2', pos: 3, pts: 21, note: 'Min første sæson', colors: ['#0a3ea8', 'red; x'], players: Array.from({ length: 14 }, (_, i) => ({ name: `Spiller ${i}`, pos: 'DC', age: 25 + i, stars: 3.5, x: 30 + i, y: 50 })) };
  it('kræver login, renser kortet og begrænser til 11 spillere', async () => {
    expect((await post({ op: 'shareTeam', ...me, token: 'forkert', card })).status).toBe(401);
    expect((await post({ op: 'shareTeam', ...me, card: { club: '', players: [] } })).status).toBe(400);
    expect((await post({ op: 'shareTeam', ...me, card: { ...card, note: 'you whore' } })).status).toBe(400);
    const r = await post({ op: 'shareTeam', ...me, card });
    expect(r.body.ok).toBe(true);
    const one = await get(`team=${r.body.id}&pid=${me.pid}`);
    expect(one.team.card.club).toBe('Chelsea b'); // < og > fjernet
    expect(one.team.card.players).toHaveLength(11);
    expect(one.team.card.colors).toEqual(['#0a3ea8', '#888888']); // ugyldig farve erstattes
    expect(one.team.pid).toBeUndefined(); // ingen profil-id udad
    expect(one.mine).toBe(true);
    const latest = (await get('teams=new')).items[0];
    expect(latest.card.players).toEqual(one.team.card.players);
    expect(latest.pid).toBeUndefined();
    expect(latest.mine).toBe(false);
  });
  it('like, kommentar, rapportering og skjul', async () => {
    const id = 1;
    expect((await post({ op: 'teamLike', ...other, id })).body.ok).toBe(true);
    await post({ op: 'teamLike', ...other, id }); // dobbelt like tæller ikke
    expect((await get(`team=${id}&pid=${other.pid}`)).team.likes).toBe(1);
    expect((await get(`teams=top&pid=${other.pid}`)).liked).toEqual([id]);
    await post({ op: 'teamLike', ...other, id, on: false });
    expect((await get(`team=${id}`)).team.likes).toBe(0);
    expect((await post({ op: 'teamComment', ...other, id, text: 'Flot hold!' })).body.ok).toBe(true);
    expect((await get(`team=${id}`)).comments[0].text).toBe('Flot hold!');
    expect((await post({ op: 'teamComment', ...other, id, text: 'x' })).status).toBe(400);
    await post({ op: 'admin:hideTeam', admin: 'admin-x', id, hidden: true });
    expect((await get('teams=new')).items).toHaveLength(0);
    await post({ op: 'admin:hideTeam', admin: 'admin-x', id, hidden: false });
    for (let i = 0; i < 5; i++) { store.set(`prof:ddd${i}dddd`, { name: 'r', th: await sha('t'), created: '' }); await post({ op: 'teamReport', pid: `ddd${i}dddd`, token: 't', id }); }
    expect((await get('teams=new')).items).toHaveLength(0);
  });
  it('rate-limit: højst 6 kort i timen', async () => {
    let last = 200;
    for (let i = 0; i < 6; i++) last = (await post({ op: 'shareTeam', ...me, card })).status;
    expect(last).toBe(429);
  });
});
