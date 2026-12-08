// dq-buy runde 6: 0x83f3a0's kandidater pr. kald for udvalgte klubber (CLUBS) i et datointerval – frasorteringsgrunden (FR_DIAG.rej, koden =
// rækkefølgen i fastReject0), vurderingen (0x840d80: score mod +3 og bedste − 10000) og målet (FNP). Ændrer intet i forløbet (kun lyttere).
//   CLUBS=Chelsea,Walsall FROM=2001-10-01 TO=2001-10-16 WHO="Michael Jack,Matthew Taylor" CM_SL_SKIP=0 [WORLD=…] [SEED=1] npx tsx scripts/dqbuy-cand.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { FR_DIAG, SL_DIAG, SL_CLOSED, type SlMem } from '../src/game/cmShortlistGame';
import { FNP } from '../src/game/fnProbe';
import { getContract } from '../src/game/cmMem';
import { TRACE } from '../src/game/cmGen/x86';
import { WILLLOG, willTrace } from './lib/willLog';

const w = JSON.parse(readFileSync(process.env.WORLD ?? join(homedir(), 'cm0102-engine/oracle/world-dbs2-oraclekeep.json'), 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
const FROM = process.env.FROM ?? '2001-10-01', TO = process.env.TO ?? '2001-10-16';
const CL = new Set((process.env.CLUBS ?? 'Chelsea,Walsall').split(','));
const WHO = new Set((process.env.WHO ?? '').split(',').filter(Boolean));
let SM: SlMem | null = null;
SL_DIAG.after = (S) => { SM = S; };
type Buf = { rej: Record<string, number>; ev: { n: string; s: number; t: number; l: number }[]; who: string[] };
let path: number[] = [], pathName = '', pathBuf: Buf | null = null;
TRACE.f = (pc, R) => {
  if (WILLLOG) willTrace(pc, R as never, 'U');
  if (pc === 0x840a81 || pc === 0x840a99 || pc === 0x83fa25) {
    TRACE.on = false;
    if (pathBuf) pathBuf.who.push(`${pathName}: ${path.includes(0x84093f) ? 'NY BEDSTE ' : ''}… ${path.slice(-10).map((x) => x.toString(16)).join(' ')} → ${pc.toString(16)}`);
    pathBuf = null; return;
  }
  path.push(pc);
};
const buf = new Map<number, Buf>();
const on = () => gs().date.slice(0, 10) >= FROM;
const clubOf = () => { const m = FR_DIAG.m!; const cid = m.s32(FR_DIAG.club); return CL.has(gs().clubs[cid]?.name ?? '') ? cid : -1; };
const nm = (st: number) => { const p = SM?.byMem.get(FR_DIAG.m!.s32(st)); return p ? `${p.first} ${p.last}` : '?'; };
const cand = (st: number) => { const m = FR_DIAG.m!, p = SM?.byMem.get(m.s32(st)), k = getContract(m, st); const c = k ? gs().clubs[m.s32(k + 4)]?.name : '-'; return p ? `${p.first} ${p.last} (${c}, CA ${p.ca}, f.${p.dob?.slice(0, 4)})` : '?'; };
const get = (cid: number) => { let b = buf.get(cid); if (!b) buf.set(cid, b = { rej: {}, ev: [], who: [] }); return b; };
FR_DIAG.rej = (k, st) => {
  if (!on()) return; const cid = clubOf(); if (cid < 0) return;
  const b = get(cid); b.rej[k] = (b.rej[k] ?? 0) + 1;
  if (WHO.has(nm(st))) b.who.push(`${cand(st)}: afvist ${k}`);
};
FR_DIAG.ev = (st, s, t, l) => {
  if (!on()) return; const cid = clubOf(); if (cid < 0) return;
  const b = get(cid); b.ev.push({ n: cand(st), s, t, l });
  if (s >= t && s >= l && (process.env.PATHS || WILLLOG)) { path = []; pathName = cand(st); pathBuf = b; TRACE.on = true; }
  if (WHO.has(nm(st))) b.who.push(`${cand(st)}: score ${s} +3 ${t} grænse ${l}`);
};
FNP.on = (adr, d) => {
  if (adr !== 0x83f3a0 || !on()) return;
  const name = gs().clubs[d.club]?.name ?? '';
  if (!CL.has(name)) { if (process.env.ALL && gs().clubs[d.club]?.nation === eng) { const p = d.target >= 0 ? gs().players[d.target] : undefined; console.log(`${gs().date.slice(0, 10)} ${name} rolle ${d.job} plads ${d.slot} ${d.src ? 'b6' : 'rf'} T=${d.T} b7=${d.budget} → ${p ? `${p.first} ${p.last}` : d.target}`); } return; }
  const b = buf.get(d.club) ?? { rej: {}, ev: [], who: [] }; buf.delete(d.club);
  const p = d.target >= 0 ? gs().players[d.target] : undefined;
  const ok = b.ev.filter((e) => e.s >= e.t && e.s >= e.l).length;
  console.log(`${gs().date.slice(0, 10)} ${name} rolle ${d.job} plads ${d.slot} ${d.src ? 'b6' : 'rf'} T=${d.T} b7=${d.budget} → ${p ? `${p.first} ${p.last}` : d.target}`);
  console.log(`   afvist ${Object.values(b.rej).reduce((a, x) => a + x, 0)} (${Object.entries(b.rej).sort((a, x) => x[1] - a[1]).map(([k, v]) => `${k}:${v}`).join(' ')}) | vurderet ${b.ev.length}, over begge ${ok}`);
  for (const e of [...b.ev].sort((a, x) => x.s - a.s).slice(0, 5)) console.log(`   ${e.n}: score ${e.s} +3 ${e.t} grænse ${e.l}`);
  for (const x of b.who) console.log(`   * ${x}`);
};
let g = gs();
g.manager.holiday = {};
let nF = 0, nR = 0; const f0 = FNP.on!; const seen = new Map<string, number>(); FNP.on = (a, d) => { if (a === 0x83f3a0) { nF++; const k = String(gs().clubs[d.club]?.name); seen.set(k, (seen.get(k) ?? 0) + 1); } f0(a, d); }; const r0 = FR_DIAG.rej!; FR_DIAG.rej = (k, st) => { nR++; r0(k, st); };
let rfAll = 0; const f1 = FNP.on!; FNP.on = (a, d) => { if (a === 0x83f3a0 && !d.src && d.job === 11 && gs().date.slice(0, 10) >= FROM) rfAll++; f1(a, d); };
while (g.date.slice(0, 10) < TO) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs(); if (g.date.slice(0, 10) >= FROM) console.log(`# ${g.date.slice(0, 10)} SL_CLOSED n=${SL_CLOSED.n} refill=${SL_CLOSED.refill} spillerplads-rf (alle lande)=${rfAll}`); }
console.log([...seen].slice(0, 8).join(" "), seen.get("Chelsea")); console.log(`(FNP ${nF}, afvisninger ${nR}, dato ${g.date.slice(0, 10)})`);
