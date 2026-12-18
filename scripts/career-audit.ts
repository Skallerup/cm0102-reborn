// Kør via measure.mjs: tsx scripts/career-audit.ts public/data/world-original.json 5 (eller reload for kun gemmekontrollen)
// Kun syntetiske spil. Gemmet holdes i hukommelsen, og den uafbrudte karriere spilles færdig, før kopien indlæses.
import { createHash } from 'node:crypto';
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { applyAction } from '../src/game/actions';
import { gs, setGame, squadIds } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { serializeState, deserializeState } from '../src/game/snapshot';
import { ensureAllNumbers, upgradeLoaded } from '../src/game/save';
import { addDays, daysBetween } from '../src/game/dates';
import { DAY_PROGRESS, SLICE_STATS } from '../src/game/dayProgress';
import { offerLive, offerOpen } from '../src/game/offerLive';
import { rng } from '../src/game/rng';
import { captureCarry } from '../src/game/carry';

const reloadOnly = process.argv[3] === 'reload';
const file = process.argv[2], seasons = reloadOnly ? 1 : Number(process.argv[3]), seed = Number(process.env.SEED ?? 11);
if (!file || !Number.isInteger(seasons) || seasons < 1) throw Error('Angiv world-fil og antal sæsoner');
function start() {
  const world = readWorld(file);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const clubId = world.clubs.find(c => c[1] === 'Arsenal')![0];
  createGame(world, { managerName: 'Audit', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
  gs().options.engine = 'original';
}
start();
const first = gs().season, end = first + seasons, startDate = gs().date;
const probe = first === 2001 ? '2001-12-20' : '2026-09-14';
const since = performance.now(), errors: string[] = [];
const fail = (why: string) => { if (errors.length < 20) errors.push(`${gs().date}: ${why}`); };
const log = (label: string, value: unknown) => console.log(label, JSON.stringify(value));
let lastDay = startDate, league: number[] = [], days = 0, rollovers = 0, matches = 0;
const check = () => {
  const g = gs(), ps = Object.values(g.players), clubs = Object.values(g.clubs);
  const leagues = Object.values(g.comps).filter(c => c.type === 'league');
  const top = leagues.find(c => c.tier === 1 && c.nation === g.clubs[g.userClub]?.nation) ?? leagues.find(c => c.tier === 1);
  if (!top) throw Error('Ingen øverste liga');
  const listed = new Set<number>();
  for (const c of clubs) {
    if (![c.balance, c.transferBudget, c.wageBudget].every(Number.isFinite)) fail(`økonomi ${c.id}`);
    for (const id of squadIds(c.id)) {
      if (listed.has(id) || g.players[id]?.club !== c.id) fail(`forkert trup ${id} hos ${c.id}`);
      listed.add(id);
    }
  }
  for (const p of ps) {
    if (p.club && !listed.has(p.id)) fail(`mangler i trup ${p.id}`);
    if (![p.ca, p.pa, p.value, p.contract?.wage ?? 0, p.condition, p.morale].every(Number.isFinite)) fail(`ugyldig spiller ${p.id}`);
    if (p.loan && (p.loan.from === p.club || !g.clubs[p.loan.from] || p.loan.until < g.date)) fail(`leje ${p.id} ${p.loan.until}`);
  }
  for (const c of leagues) {
    if (c.clubs.length < 4 || new Set(c.clubs).size !== c.clubs.length || c.clubs.some(id => !g.clubs[id])) fail(`ligadeltagere ${c.id}`);
  }
  const history = g.seasonHistory.find(s => s.season === g.season - 1);
  const honours = history?.comps ?? [];
  const up = top.clubs.filter(id => !league.includes(id)), down = league.filter(id => !top.clubs.includes(id));
  if (league.length) {
    if (!honours.some(c => c.id === top.id && league.includes(c.winner))) fail(`mester ${top.id}`);
    if (up.length !== down.length || top.clubs.length !== league.length) fail('antal hold ved op/nedrykning');
    if (new Set(honours.map(c => c.id)).size !== honours.length) fail('samme turnering flere gange i historikken');
  }
  const moves = ps.flatMap(p => (p.moves ?? []).filter(m => m.date > lastDay && m.date <= g.date));
  const mem = process.memoryUsage();
  log('season', { date: g.date, season: g.season, clubs: top.clubs.length, promoted: league.length ? up.length : 0, relegated: down.length,
    competitions: honours.map(c => c.id), players: ps.length, free: ps.filter(p => !p.club).length, u21: ps.filter(p => daysBetween(p.dob, g.date) < 21 * 365.25).length,
    negative: clubs.filter(c => c.balance < 0).length, paid: moves.filter(m => m.fee > 0).length,
    loans: moves.filter(m => m.loan).length, swaps: moves.filter(m => m.swap).length, bosman: moves.filter(m => m.bosman).length,
    matches, rssMB: Math.round(mem.rss / 1048576), heapMB: Math.round(mem.heapUsed / 1048576), seconds: Math.round((performance.now() - since) / 1000), errors: errors.slice(0, 3) });
  league = top.clubs.slice(); lastDay = g.date;
};
function advance() {
  const g = gs();
  if (!g.userClub) {
    const offer = g.jobOffers.find(id => g.clubs[id]?.manager === 0);
    if (offer) applyAction({ t: 'acceptJob', club: offer });
    else if (daysBetween(startDate, g.date) % 7 === 0) for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
  }
  const r = continueGame();
  if (r.match !== undefined) { if (!quickPlayUserMatch()) throw Error(`Kamp ${r.match} mangler`); matches++; }
}
// Sammenlign hver del separat, så en forskel i fx en indeksrækkefølge kan lokaliseres.
const canon = (_k: string, v: unknown): unknown => {
  if (v instanceof Map || v instanceof Set) return [...v];
  if (!v || typeof v !== 'object' || Array.isArray(v) || ArrayBuffer.isView(v)) return v;
  return Object.fromEntries(Object.entries(v).sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0));
};
function fingerprint() {
  const all = { ...gs(), rng: rng.state, cmCarry: captureCarry() };
  return Object.fromEntries(Object.entries(all).filter(([,v]) => v !== undefined).map(([k,v]) =>
    [k, createHash('sha256').update(JSON.stringify(v, canon)).digest('hex')]));
}
let copy: Blob | undefined;
const reference: { date: string; fp: ReturnType<typeof fingerprint> }[] = [];
let phase = '', mark = 0, worst = { ms: 0, phase: '', date: '' };
const tick = () => {
  const now = performance.now();
  if (phase && now - mark > worst.ms) worst = { ms: Math.round(now - mark), phase, date: gs().date };
  phase = SLICE_STATS.phase; mark = now;
};
DAY_PROGRESS.step = tick;
DAY_PROGRESS.cb = (_f, ph) => { tick(); phase = ph; };
check();
while (gs().season < end && days < seasons * 400) {
  const g = gs(), before = g.date, season = g.season;
  if (before === probe && !copy) copy = await serializeState(g, true);
  const t = performance.now();
  phase = 'start'; mark = t;
  advance();
  tick();
  days++;
  if (days > 1 && g.date <= before) throw Error(`Fastlåst dag ${before}`);
  if (g.date > addDays(before, 1)) fail(`hoppede fra ${before}`);
  for (const o of g.offers) if (g.userClub && (o.buyer === g.userClub || o.seller === g.userClub) && offerOpen(o) && !offerLive(g, o)) fail(`gammelt bud ${o.id}`);
  if (copy && reference.length < 3) {
    log('probe', { date: g.date, dayMs: Math.round(performance.now() - t), worst });
    reference.push({ date: g.date, fp: fingerprint() });
    if (reloadOnly && reference.length === 3) break;
  }
  if (g.season !== season) {
    if (g.season !== season + 1) fail(`sæson fra ${season} til ${g.season}`);
    rollovers++; check();
  }
}
log('result', { first, reached: gs().season, rollovers, days, matches, worst, errors });
if (!reloadOnly && (gs().season !== end || rollovers !== seasons)) throw Error('Ufuldstændig karriere');
if (!copy || reference.length !== 3) throw Error('Mangler gemmekontrol');
setGame(null);
setGame(await deserializeState(copy));
upgradeLoaded(); ensureAllNumbers();
for (const r of reference) {
  advance();
  const fp = fingerprint(), diff = [...new Set([...Object.keys(r.fp), ...Object.keys(fp)])].filter(k => r.fp[k] !== fp[k]);
  log('reload', { date: gs().date, expected: r.date, diff, bytes: copy.size });
  if (diff.length || gs().date !== r.date) fail('genindlæsning: ' + diff.join(', '));
}
if (errors.length) throw Error(errors.join('; '));
