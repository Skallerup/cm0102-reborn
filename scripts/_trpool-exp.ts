// tr-pool: kontrakter i PL (uden Arsenal) med udløb ≤ LIM på givne datoer – oraklet mod vores (nøgle navn|fødselsdato).
//   DATES=2001-07-14,2002-06-30 WORLD=<world-dbs2> npx tsx scripts/_trpool-exp.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
import type { GameState } from '../src/game/types';
const DATES = (process.env.DATES ?? '2001-07-14').split(',');
const LIM = process.env.LIM ?? '2002-07-01';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
type R = { club: string; exp: string; st: number; b4e: number; age?: number };
function oracle(m: SparseMem, pl: Set<string>) {
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), ps = new Map<string, R>();
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr || m.u8(st + 0x3d) === 16) continue;
    const common = str(m, m.u32(st + 0xc), 60), f = str(m, m.u32(st + 4), 60), l = str(m, m.u32(st + 8), 60);
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
    const cadr = m.u32(st + 0x39), k = getContract(m, st); const club = cadr ? str(m, cadr + 4) : '';
    if (!pl.has(club) || !k) continue;
    ps.set(`${common || f + ' ' + l}|${dob}`, { club, exp: dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)), st: m.u8(k + 0x4f) >> 4, b4e: m.u8(k + 0x4e), age: m.s8(st + 0x18) });
  }
  return ps;
}
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g: GameState = gs(); g.manager.holiday = {};
const pl = new Set((process.env.PL ?? 'Aston Villa,Blackburn Rovers,Bolton Wanderers,Charlton Athletic,Chelsea,Derby County,Everton,Fulham,Ipswich Town,Leeds United,Leicester City,Liverpool,Manchester United,Middlesbrough,Newcastle United,Southampton,Sunderland,Tottenham Hotspur,West Ham United').split(','));
function ours() {
  const ps = new Map<string, R>();
  for (const p of Object.values(g.players)) {
    if (p.virtual || !p.club || !p.contract) continue; const club = g.clubs[p.club]?.name ?? '';
    if (!pl.has(club)) continue;
    ps.set(`${p.first} ${p.last}|${p.dob}`, { club, exp: p.contract.expires.slice(0, 10), st: (p.cmContract?.b4f ?? 0) >> 4, b4e: p.cmContract?.b4e ?? -1, age: ageOn(p.dob, g.date.slice(0, 10)) });
  }
  return ps;
}
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
for (const d of DATES) {
  let guard = 0; const prev = new Date(Date.parse(d) - 86400000).toISOString().slice(0, 10);
  while (d > g.date.slice(0, 10) && !(g.date >= prev && g.dayDone && !g.pendingFixture) && guard++ < 100000) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
  const O = oracle(loadDaySnap(ix, ix.snaps.find((x) => x.iso === d)!), pl), U = ours();
  const hist = (M: Map<string, R>, lo: number, hi: number) => { const h = Array(9).fill(0); for (const r of M.values()) if ((r.age ?? 99) >= lo && (r.age ?? 99) <= hi) h[r.st]++; return h.join(' '); };
  for (const [lo, hi] of [[0, 18], [19, 20], [21, 22], [23, 29], [30, 99]]) { const x = (M: Map<string, R>) => new Map([...M].filter(([, r]) => r.exp && r.exp <= LIM)); console.log(`trupstatus 0..8 alder ${lo}-${hi}: O ${hist(O, lo, hi)} | U ${hist(U, lo, hi)}  || udløbende O ${hist(x(O), lo, hi)} | U ${hist(x(U), lo, hi)}`); }
  if (process.env.YH) { const yh = (M: Map<string, R>, lo: number, hi: number) => { const h: Record<string, number> = {}; for (const r of M.values()) if ((r.age ?? 99) >= lo && (r.age ?? 99) <= hi) { const y = r.exp.slice(0, 4); h[y] = (h[y] ?? 0) + 1; } return Object.keys(h).sort().map((y) => `${y.slice(2)}:${h[y]}`).join(' '); };
    for (const [lo, hi] of [[0, 18], [19, 20], [21, 22], [23, 25], [26, 29], [30, 99]]) console.log(`udløbsår alder ${lo}-${hi}: O ${yh(O, lo, hi)}\n                      U ${yh(U, lo, hi)}`); }
  const sel = (M: Map<string, R>) => [...M].filter(([, r]) => r.exp && r.exp <= LIM);
  console.log(`== ${d} (vores ${g.date.slice(0, 10)}); udløb ≤ ${LIM}: orakel ${sel(O).length} vores ${sel(U).length}; spillere O ${O.size} U ${U.size}`);
  const keys = new Set([...sel(O), ...sel(U)].map(([k]) => k));
  for (const k of [...keys].sort((a, b) => a.split('|')[1].localeCompare(b.split('|')[1]))) {
    const o = O.get(k), u = U.get(k);
    const f = (r?: R) => (r ? `${r.club.slice(0, 12).padEnd(12)} ${r.exp} s${r.st} e${r.b4e}` : '-'.padEnd(32));
    console.log(`${k.slice(0, 38).padEnd(38)} O ${f(o)} | U ${f(u)}`);
  }
}
