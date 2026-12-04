// Kampreference i nyheder (ejerens ønske 4/12): hvilken spillet kamp en nyhed handler om, så resultatet ("2-1") i teksten kan åbne kampen.
// Nyhedens eget link/`fid`/`intl` først; ældre nyheder uden id matches på dato (op til 3 dage før) og de to hold i parametrene (og resultatet, hvis det står der).
import type { Fixture, GameState, NewsItem } from './types';
import { intlMatchKey } from './international';

export type MatchTarget = { kind: 'fixture'; id: number } | { kind: 'intl'; key: string } | { kind: 'rsv' };

/** nøgler, hvis nyheder handler om en bestemt kamp (kampnyhedstypernes test) */
export const MATCH_NEWS_KEY = /^(match\.|friendly\.result|intl\.my\.|res\.(win|draw|loss)|cmcup\.|cmint\.r\.|cmsr\.|cmsn\.|cmbb\.|board\.c\.|news\.injury|recb\.news\.)/;

const DAY = 86400000;
const dayBefore = (d: string, k: number) => new Date(Date.parse(d) - k * DAY).toISOString().slice(0, 10);

interface Index { g: GameState; date: string; clubs: Map<string, number>; nations: Map<string, number>; byDate: Map<string, Fixture[]> }
let idx: Index | null = null;
function index(g: GameState): Index {
  if (idx && idx.g === g && idx.date === g.date) return idx;
  const clubs = new Map<string, number>();
  for (const c of Object.values(g.clubs)) { clubs.set(c.name, c.id); if (!clubs.has(c.short)) clubs.set(c.short, c.id); }
  const nations = new Map<string, number>();
  g.nations.forEach((nt, i) => { if (nt?.name) nations.set(nt.name, i); });
  const byDate = new Map<string, Fixture[]>();
  for (const f of Object.values(g.fixtures)) if (f.result) { const a = byDate.get(f.date); if (a) a.push(f); else byDate.set(f.date, [f]); }
  idx = { g, date: g.date, clubs, nations, byDate };
  return idx;
}

const played = (g: GameState, id: number) => !!g.fixtures[id]?.result;

export function newsMatchTarget(g: GameState, n: NewsItem): MatchTarget | undefined {
  const p = n.params ?? {};
  if (n.link?.kind === 'fixture' && played(g, Number(n.link.id))) return { kind: 'fixture', id: Number(n.link.id) };
  if (typeof p.fid === 'number' && played(g, p.fid)) return { kind: 'fixture', id: p.fid };
  if (typeof p.intl === 'string' && g.intl?.results.some((r) => intlMatchKey(r) === p.intl)) return { kind: 'intl', key: p.intl };
  if (n.key.startsWith('res.') && g.cmRsv?.last?.[g.userClub]) return { kind: 'rsv' };
  if (!(n.cat === 'match' || typeof p.score === 'string') || n.key === 'friendly.arranged' || n.key === 'cmfr.cancelled') return undefined;
  const x = index(g);
  const clubs = new Set<number>(), nats = new Set<number>();
  for (const v of Object.values(p)) {
    if (typeof v !== 'string') continue;
    const s = v.replace(/['’]s$/, '');
    const c = x.clubs.get(s); if (c !== undefined) clubs.add(c);
    const nt = x.nations.get(s); if (nt !== undefined) nats.add(nt);
  }
  const score = typeof p.score === 'string' ? p.score.replace(/\s/g, '') : '';
  const sc = (hg: number, ag: number) => !score || score === `${hg}-${ag}` || score === `${ag}-${hg}`;
  for (let k = 0; k <= 3; k++) {
    const d = dayBefore(n.date, k);
    if (clubs.size >= 2) { const f = x.byDate.get(d)?.find((f) => clubs.has(f.home) && clubs.has(f.away) && sc(f.result!.hg, f.result!.ag)); if (f) return { kind: 'fixture', id: f.id }; }
    if (nats.size >= 2) { const r = g.intl?.results.find((r) => r.date === d && nats.has(r.home) && nats.has(r.away) && sc(r.hg, r.ag)); if (r) return { kind: 'intl', key: intlMatchKey(r) }; }
  }
  return undefined;
}

/** rute til kampen bag en nyhed (kampskærmen: kamprapport, landskamp eller reservekamp) */
export function matchTargetRoute(g: GameState, t: MatchTarget): { name: 'report'; id: number | string; state?: Record<string, unknown> } | { name: 'intlday'; id: string } {
  if (t.kind === 'fixture') return { name: 'report', id: t.id };
  if (t.kind === 'intl') return { name: 'intlday', id: t.key };
  return { name: 'report', id: g.userClub, state: { none: true, res: true } };
}
