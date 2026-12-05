// tr-pool: klubløs-puljens strømme dag for dag (sommeren s1→s2) mod oraklets dagsbilleder. Pr. interval: tilgang (udløb / frigivet / ny i
// hukommelsen), afgang (skriver under / væk) og kontraktspillernes skæbne (fornyet / anden klub / klubløs / væk), samt puljen efter alder.
//   CM_SEED=1 WORLD=<world-dbs2.json> FROM=2002-05-26 UNTIL=2002-08-31 node scripts/measure.mjs -- npx tsx scripts/k7-pool-flow.ts
//   DAYSNAPS=dir1,dir2 (standard frø 1: e1 + y23-e14 + e1-augsep02; frø N: sN-3.9.60-e14 + sN-3.9.60-y23-e14). ONLY_ORACLE=1 kun oraklet.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex, type DaySnapEntry, type DaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';
import { cmInMemory } from '../src/game/cmRetire';
import type { GameState } from '../src/game/types';
import { loadOrCreate } from './lib/snapshot';

const ONLY_ORACLE = !!process.env.ONLY_ORACLE;
const DAILY = !!process.env.DAILY;
let prevIds: Map<number, { free: boolean; age: number; mem: boolean }> | null = null;
const SEED = Number(process.env.CM_SEED ?? 1);
const FROM = process.env.FROM ?? '2002-05-26', UNTIL = process.env.UNTIL ?? '2002-08-31';
const DS = `${homedir()}/cm0102-engine/oracle/daysnap`;
const dirs = (process.env.DAYSNAPS?.split(',') ?? (SEED === 1 ? ['s1-3.9.60-e1', 's1-3.9.60-y23-e14', 's1-3.9.60-e1-augsep02'] : [`s${SEED}-3.9.60-e14`, `s${SEED}-3.9.60-y23-e14`])).map((d) => (d.startsWith('/') ? d : `${DS}/${d}`));
interface P { club: string; exp: string; age: number; ca: number; mem: boolean }
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const band = (a: number) => (a < 21 ? '<21' : a < 30 ? '21-29' : '30+');
const yrs = (date: string, dob: string) => (Date.parse(date) - Date.parse(dob)) / (365.25 * 86400000);

function oracle(m: SparseMem): Map<string, P> {
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const date = dayIso(m.s16(0xae2c90), m.s16(0xae2c92));
  const cName = (ix: number) => (ix >= 0 && ix < nc ? str(m, C + 0x245 * ix + 4, 51) : '');
  const contractAt = (ix: number) => (ix < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * ix);
  const out = new Map<string, P>();
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr || m.u8(st + 0x3d) === 16) continue;
    const common = str(m, m.u32(st + 0xc)), f = str(m, m.u32(st + 4)), l = str(m, m.u32(st + 8));
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)) || `${m.s16(st + 0x18)}-07-01`;
    const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
    const k = contractAt(m.s32(m.u32(0xae2d0c) + 79 * id));
    out.set(`${common || f + ' ' + l}|${dob}`, { club: cName(cix), exp: k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : '', age: yrs(date, dob), ca: m.s16(pr + 5), mem: true });
  }
  return out;
}
let g!: GameState;
function ours(): Map<string, P> {
  const out = new Map<string, P>();
  for (const p of Object.values(g.players)) {
    if (p.virtual) continue;
    out.set(`${p.first} ${p.last}|${p.dob}`, { club: g.clubs[p.club]?.name ?? '', exp: p.contract?.expires.slice(0, 10) ?? '', age: yrs(g.date, p.dob), ca: p.ca, mem: cmInMemory(g, p) });
  }
  return out;
}
const snaps: { ix: DaySnapIndex; e: DaySnapEntry }[] = [];
const seen = new Set<string>();
for (const d of dirs) { const ix = readDaySnapIndex(d); if (!ix) { console.error('mangler', d); continue; } for (const e of ix.snaps) if (e.iso >= FROM && e.iso <= UNTIL && !seen.has(e.iso)) { seen.add(e.iso); snaps.push({ ix, e }); } }
snaps.sort((a, b) => a.e.iso.localeCompare(b.e.iso));
if (!ONLY_ORACLE) {
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  const snapTo = process.env.SNAPTO; // spil (med snapshot) frem til denne dato først
  if (snapTo) g = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', date: snapTo, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'pool-flow-job', advance: (gg, until) => { g = gg; adv(until); } });
  else { createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: SEED, mode: 'authentic' }); g = gs(); }
}
function adv(until: string) {
  let guard = 0;
  while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 50000) {
    if (!g.userClub) { const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
    const before = g.date;
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
    if (DAILY && g.date !== before) daily();
  }
}
// vores dag for dag: nye spillere (klubløse/klub, alder), forsvundne (klub/klubløs, alder)
function daily() {
  const cur = new Map<number, { free: boolean; age: number; mem: boolean }>();
  for (const p of Object.values(g.players)) if (!p.virtual) cur.set(p.id, { free: !g.clubs[p.club], age: yrs(g.date, p.dob), mem: cmInMemory(g, p) });
  if (prevIds && g.date >= (process.env.DAILY_FROM ?? '2002-06-15')) {
    const c: Record<string, number> = {};
    const add = (k: string) => (c[k] = (c[k] ?? 0) + 1);
    for (const [id, q] of cur) if (!prevIds.has(id)) add(`ny${q.free ? 'Fri' : 'Klub'}${band(q.age)}`);
    for (const [id, p] of prevIds) if (!cur.has(id) && p.mem) add(`væk${p.free ? 'Fri' : 'Klub'}${band(p.age)}`);
    for (const [id, q] of cur) { const p = prevIds.get(id); if (p && q.mem && q.free && !p.free) add(`blevFri${band(q.age)}`); }
    console.error(`\nDAG ${g.date} ${Object.entries(c).sort().map(([k, v]) => `${k}=${v}`).join(' ')}`);
  }
  prevIds = cur;
}
type Side = { hist: Map<string, P>[]; dates: string[] };
const O: Side = { hist: [], dates: [] }, U: Side = { hist: [], dates: [] };
for (const s of snaps) {
  if (!ONLY_ORACLE) {
    adv(new Date(Date.parse(s.e.iso) - 86400000).toISOString().slice(0, 10));
    U.hist.push(ours()); U.dates.push(s.e.iso);
  }
  O.hist.push(oracle(loadDaySnap(s.ix, s.e))); O.dates.push(s.e.iso);
  process.stderr.write(`${s.e.iso} `);
}
const EXPH = !!process.env.EXPH;
const PERIOD = process.env.PERIOD ?? 'half'; // half = halv måned, mon = måned, day
const per = (d: string) => (PERIOD === 'day' ? d : PERIOD === 'mon' ? d.slice(0, 7) : `${d.slice(0, 7)}${+d.slice(8) <= 15 ? 'a' : 'b'}`);
type Row = Record<string, number>;
function flows(S: Side) {
  const rows = new Map<string, Row>();
  const inc = (k: string, f: string, v = 1) => { let r = rows.get(k); if (!r) rows.set(k, (r = {})); r[f] = (r[f] ?? 0) + v; };
  for (let i = 0; i + 1 < S.hist.length; i++) {
    const A = S.hist[i], B = S.hist[i + 1], bd = S.dates[i + 1], k = per(bd);
    for (const [key, q] of B) {
      if (!A.has(key) && q.club) { inc(k, '+nyKlub'); inc(k, `+nyKlub${band(q.age)}`); }
      if (!q.mem || q.club) continue;
      const p = A.get(key);
      if (p && p.mem && !p.club) continue;
      const how = !p ? 'nyP' : !p.mem ? 'indMem' : p.exp && p.exp <= bd ? 'udløb' : 'frigiv';
      inc(k, `+${how}`); inc(k, `+${how}${band(q.age)}`); inc(k, `+alle${band(q.age)}`);
    }
    for (const [key, p] of A) {
      if (!p.mem) continue;
      const q = B.get(key);
      if (!p.club) {
        if (!q) { inc(k, '-væk'); inc(k, `-væk${band(p.age)}`); }
        else if (q.club) { inc(k, '-sign'); inc(k, `-sign${band(p.age)}`); }
        continue;
      }
      if (q && q.club && q.club !== p.club) { inc(k, 'skAlle'); if (EXPH && (k.startsWith('2003-0') || k.startsWith('2002-07'))) inc(`H ${k}`, `exp ${p.exp.startsWith(k.slice(0, 4)) ? p.exp : p.exp.slice(0, 7)}`); }
      if (p.exp && p.exp <= bd) { // kontrakt udløber i intervallet
        const f = !q ? 'væk' : !q.club ? 'fri' : q.club !== p.club ? 'skift' : q.exp > p.exp ? 'forny' : 'uændr';
        inc(k, `x${f}`); inc(k, `x${f}${band(p.age)}`);
      } else if (q && !q.club) inc(k, 'kfri'); else if (!q) inc(k, 'kvæk');
    }
  }
  return rows;
}
const pool = (H: Map<string, P>) => { const r: Row = {}; for (const p of H.values()) if (p.mem && !p.club) { r[band(p.age)] = (r[band(p.age)] ?? 0) + 1; r.n = (r.n ?? 0) + 1; } return r; };
const FIELDS = ['skAlle', '+nyKlub', '+nyKlub<21', '+nyP<21', '+udløb', '+frigiv', '+nyP', '+indMem', '-sign', '-væk', 'xforny', 'xskift', 'xfri', 'xvæk', 'xuændr', 'kfri', 'kvæk', '+alle<21', '+alle21-29', '-sign<21', '-sign21-29', '-væk<21', '-væk21-29', 'xfri<21', 'xfri21-29', 'xforny<21', 'xforny21-29'];
const fo = flows(O), fu = ONLY_ORACLE ? null : flows(U);
console.log(`\n# frø ${SEED} ${FROM}→${UNTIL}, orakel/vores`);
console.log(['periode', ...FIELDS].join('\t'));
const tot: Record<string, [number, number]> = {};
for (const k of [...fo.keys()].filter((x) => !x.startsWith('H '))) {
  const a = fo.get(k)!, b = fu?.get(k) ?? {};
  console.log([k, ...FIELDS.map((f) => { (tot[f] ??= [0, 0]); tot[f][0] += a[f] ?? 0; tot[f][1] += b[f] ?? 0; return `${a[f] ?? 0}/${b[f] ?? 0}`; })].join('\t'));
}
console.log(['SUM', ...FIELDS.map((f) => `${tot[f][0]}/${tot[f][1]}`)].join('\t'));
if (EXPH) for (const [nm, R] of [['orakel', fo], ['vores', fu ?? new Map<string, Row>()]] as const) for (const [k, r] of [...R].filter(([k]) => k.startsWith('H ')).sort()) console.log(nm, k, Object.entries(r).sort().map(([a, b]) => `${a}=${b}`).join(' | '));
console.log('\n# puljen (klubløse i hukommelsen) orakel | vores');
for (let i = 0; i < O.dates.length; i++) {
  const d = O.dates[i];
  if (i % 7 && i !== O.dates.length - 1 && !['2002-06-30', '2002-07-01', '2002-07-14', '2002-07-28', '2002-08-11'].includes(d)) continue;
  const a = pool(O.hist[i]), b = ONLY_ORACLE ? {} : pool(U.hist[i]);
  console.log(`${d} n ${a.n ?? 0}|${b.n ?? 0}  <21 ${a['<21'] ?? 0}|${b['<21'] ?? 0}  21-29 ${a['21-29'] ?? 0}|${b['21-29'] ?? 0}  30+ ${a['30+'] ?? 0}|${b['30+'] ?? 0}`);
}
