// Forkontrakter jan–jun 2004 (K7m #3/#4): oraklets ventende fremtidige skifter (0x13), forlængelser (+tilbudslisten +0x34) og pulje pr. 14 dage
// mod vores – samme udtræk begge sider (pr. division × aldersbånd). MODE=oracle (kun billeder) | ours (WORLD=<world-dbs2.json>, snapshot 27/12-03 via lib/snapshot).
//   WORLD=... MODE=ours JSON=<fil> node scripts/measure.mjs -- npx tsx scripts/k7-precontract.ts      (SNAPONLY=1: kun snapshot)
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { listNext_68d1b0 } from '../src/game/cmContract';
import { loadOrCreate } from './lib/snapshot';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';
import type { GameState } from '../src/game/types';
import type { WorldData } from '../src/game/newgame';

const MODE = process.env.MODE ?? 'ours';
const DIR = process.env.DIR ?? `${homedir()}/cm0102-engine/oracle/daysnap/s${process.env.ORSEED ?? '1'}-3.9.60-y23-e14`;
const FROM = '2003-12-28', TO = '2004-06-27', END = '2004-06-30';
const yrs = (date: string, dob: string) => (Date.parse(date) - Date.parse(dob)) / (365.25 * 86400000);
const band = (a: number) => (a < 21 ? '<21' : a < 24 ? '21-23' : a < 28 ? '24-27' : a < 31 ? '28-30' : '31+');
const sd = (d: string) => d.replace('English ', '').replace(' Division', '').replace('Football ', '');
interface P { key: string; age: number; club: string; div: string; exp: string; eng: boolean }
interface Fut { key: string; age: number; club: string; div: string; exp: string; buyer: string; bdiv: string; date: string }
interface Sample { iso: string; players: P[]; fut: Fut[]; own: string[] }
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const addDay = (iso: string, n: number) => new Date(Date.parse(iso) + n * 86400000).toISOString().slice(0, 10);

const ix = readDaySnapIndex(DIR)!;
const snaps = ix.snaps.filter((e) => e.kind === 'k' && e.iso >= FROM && e.iso <= TO);

function oracleSample(iso: string): Sample {
  const e = snaps.find((x) => x.iso === iso)!;
  const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const date = dayIso(m.s16(0xae2c90), m.s16(0xae2c92));
  const cName = (i: number) => (i >= 0 && i < nc ? str(m, C + 0x245 * i + 4, 51) : '');
  const cEng = (i: number) => i >= 0 && i < nc && str(m, m.u32(C + 0x245 * i + 0x53) + 4, 51) === 'England';
  const cDiv = (i: number) => { const dv = m.u32(C + 0x245 * i + 0x57); return dv ? sd(str(m, dv + 4, 51)) : ''; };
  const contractAt = (i: number) => (i < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * i);
  const players: P[] = [], byId = new Map<number, P>();
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr || m.u8(st + 0x3d) === 16) continue;
    const common = str(m, m.u32(st + 0xc)), f = str(m, m.u32(st + 4)), l = str(m, m.u32(st + 8));
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)) || `${m.s16(st + 0x18)}-07-01`;
    const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
    const row = m.u32(0xae2d0c) + 79 * id, k = contractAt(m.s32(row)), kl = contractAt(m.s32(row + 4));
    if (kl || !k || cix < 0) continue;
    const p = { key: `${common || f + ' ' + l}|${dob}`, age: yrs(date, dob), club: cName(cix), div: cDiv(cix), exp: dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), eng: cEng(cix) };
    players.push(p); byId.set(id, p);
  }
  const tm = m.u32(0xde1f54), offers = m.u32(tm), fut = m.u32(tm + 0x920), nf = m.s32(tm + 0x928);
  const futs: Fut[] = [];
  for (let i = 0; i < nf; i++) {
    const f = fut + 12 * i, o = m.u32(offers + 4 * m.s32(f + 8));
    if (!o) continue;
    const pl = byId.get(m.s32(o + 0xc)); const buyer = m.s32(o + 8);
    if (!pl) continue;
    futs.push({ key: pl.key, age: pl.age, club: pl.club, div: pl.div, exp: pl.exp, buyer: cName(buyer), bdiv: cDiv(buyer), date: dayIso(m.s16(f), m.s16(f + 2)) });
  }
  const own: string[] = [];
  const self = m.u32(0xae1050), L = m.u32(self + 0x34);
  if (L) {
    m.w32(L + 0xa, m.u32(L + 2));
    for (let d = listNext_68d1b0(m as never, L); d; d = listNext_68d1b0(m as never, L)) { const id = m.s32(d), p = byId.get(id), ca = m.u32(S + 0x6e * id + 0x39);
      // kun klubbens egne forlængelser: +0x59 = −1 (intet transfertilbud) og tilbudsklubben +4 = spillerens klub (resten er 0x13-aftalerne)
      if (p && m.s32(d + 0x59) === -1 && ca && m.s32(d + 4) === (ca - C) / 0x245) own.push(p.key); }
  }
  return { iso, players, fut: futs, own };
}

const WORLD = process.env.WORLD;
const ourSample = (g: GameState, iso: string): Sample => {
  const eng = g.nations.findIndex((x) => x.name === 'England');
  const divOf = (cid: number) => { const c = g.clubs[cid]; return c && c.nation === eng ? sd(g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? '') : ''; };
  const players: P[] = [], byId = new Map<number, P>();
  for (const p of Object.values(g.players)) {
    if (p.virtual || !p.club || p.loan || !p.contract) continue;
    const q = { key: `${p.first} ${p.last}|${p.dob}`, age: yrs(iso, p.dob), club: g.clubs[p.club]?.name ?? '', div: divOf(p.club), exp: p.contract.expires.slice(0, 10), eng: g.clubs[p.club]?.nation === eng };
    players.push(q); byId.set(p.id, q);
  }
  const fut: Fut[] = [];
  for (const o of g.offers) if (o.cmAi && o.status === 'accepted' && o.cmFut) { const q = byId.get(o.player); if (q) fut.push({ key: q.key, age: q.age, club: q.club, div: q.div, exp: q.exp, buyer: g.clubs[o.buyer]?.name ?? '', bdiv: divOf(o.buyer), date: o.cmFut }); }
  const own: string[] = [];
  for (const [pid] of g.cmCm?.off ?? []) { const q = byId.get(pid); if (q) own.push(q.key); }
  return { iso, players, fut, own };
};

function summarize(samples: Sample[]) {
  const out: unknown[] = [];
  let prev: Sample | undefined;
  for (const s of samples) {
    const pool: Record<string, number> = {}, fut: Record<string, number> = {}, futBuyer: Record<string, number> = {}, own: Record<string, number> = {}, ext: Record<string, number> = {};
    const byKey = new Map(s.players.map((p) => [p.key, p]));
    for (const p of s.players) if (p.eng && p.exp <= END && p.exp >= s.iso) { const k = `${p.div}|${band(p.age)}`; pool[k] = (pool[k] ?? 0) + 1; }
    for (const f of s.fut) { if (f.div) { const k = `${f.div}|${band(f.age)}`; fut[k] = (fut[k] ?? 0) + 1; } futBuyer[f.bdiv] = (futBuyer[f.bdiv] ?? 0) + 1; }
    for (const k of s.own) { const p = byKey.get(k); if (p?.eng) { const kk = `${p.div}|${band(p.age)}`; own[kk] = (own[kk] ?? 0) + 1; } }
    if (prev) { const pk = new Map(prev.players.map((p) => [p.key, p])); for (const p of s.players) { const o = pk.get(p.key); if (o && o.eng && o.club === p.club && p.exp > o.exp && o.exp <= END && o.exp >= prev.iso) { const k = `${o.div}|${band(o.age)}`; ext[k] = (ext[k] ?? 0) + 1; } } }
    out.push({ iso: s.iso, pool, fut, futBuyer, own, ext, nfut: s.fut.length });
    prev = s;
  }
  return out;
}

if (MODE === 'oracle') {
  const samples = snaps.map((e) => oracleSample(e.iso));
  writeFileSync(process.env.JSON ?? 'k7pre-oracle.json', JSON.stringify({ sum: summarize(samples), fut: samples.map((s) => ({ iso: s.iso, fut: s.fut })) }));
  console.log('oracle', samples.length, 'billeder');
} else {
  const w = JSON.parse(readFileSync(WORLD!, 'utf8')) as WorldData;
  const SNAPDATE = '2003-10-31'; // delt snapshot med k7-prebids
  const advance = (g: GameState, until: string) => {
    if (!g.manager.holiday) g.manager.holiday = {};
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 60000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  let g = loadOrCreate({ world: w, worldFile: WORLD, club: 'Arsenal', date: SNAPDATE, seed: Number(process.env.CM_SEED ?? 1), managerName: 'Test Smoke', mode: 'authentic', advanceTag: 'k7pre-holiday', advance });
  g = gs();
  console.error('snapshot', g.date);
  if (!process.env.SNAPONLY) {
    const samples: Sample[] = [];
    const events: unknown[] = [];
    const seen = new Set<number>();
    const isoSet = new Set(snaps.map((e) => e.iso));
    const eng = g.nations.findIndex((x) => x.name === 'England');
    for (let d = addDay(SNAPDATE, 1); d <= '2004-06-26'; d = addDay(d, 1)) {
      advance(g, d); g = gs();
      const ownIds = new Set((g.cmCm?.off ?? []).map(([pid]) => pid));
      const dv = (cid: number) => { const c = g.clubs[cid]; return c && c.nation === eng ? sd(g.comps[c.league]?.name ?? '') : ''; };
      for (const o of g.offers) {
        if (!o.cmAi || o.status !== 'accepted' || !o.cmFut || seen.has(o.id)) continue;
        seen.add(o.id);
        const p = g.players[o.player]; if (!p) continue;
        events.push({ date: g.date, buyer: g.clubs[o.buyer]?.name, bdiv: dv(o.buyer), key: `${p.first} ${p.last}|${p.dob}`, age: Math.round(yrs(g.date, p.dob) * 10) / 10, club: g.clubs[p.club]?.name, div: dv(p.club), exp: p.contract?.expires.slice(0, 10), cmFut: o.cmFut, ownOffer: ownIds.has(p.id), fee: o.fee });
      }
      const next = addDay(d, 1);
      if (isoSet.has(next)) samples.push(ourSample(g, next));
    }
    writeFileSync(process.env.JSON ?? 'k7pre-ours.json', JSON.stringify({ sum: summarize(samples), events, fut: samples.map((s) => ({ iso: s.iso, fut: s.fut })) }));
    console.log('ours', samples.length, 'billeder', events.length, 'forkontrakter');
  }
}
