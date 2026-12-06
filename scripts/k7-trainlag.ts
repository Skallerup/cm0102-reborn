// Træningsposterne (TM [0xde1f44]: post [TM+0x651d] + 6·spillerpost-id, ugetæller TM+0x688d) for unge (≤20) i engelske ligaklubber på en dato:
// efterslæb (uger siden sidste 0x8b1750), Σ effekter pr. område. o = oraklet (s1-3.9.60-e1), u = vores spil.
//   npx tsx scripts/k7-trainlag.ts o [dato]   /   WORLD=… CM_SEED=1 node scripts/measure.mjs -- npx tsx scripts/k7-trainlag.ts u [dato]
import { readFileSync } from 'node:fs';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { WorldData } from '../src/game/newgame';

const side = process.argv[2] ?? 'o';
const DATE = process.argv[3] ?? '2002-06-29';
type Row = { comp: number; age: number; lag: number; eff: number[]; s: number; a1: number; a6: number };
const rows: Row[] = [];
let wk = 0;
const lo4 = (b: number) => (((b & 0xf) << 28) >> 28);
const hi4 = (b: number) => ((((b >> 4) & 0xf) << 28) >> 28);
if (side === 'o') {
  const ix = readDaySnapIndex()!;
  const e = ix.snaps.filter((x) => x.iso <= DATE).sort((a, b) => a.iso.localeCompare(b.iso)).pop()!;
  console.log('billede', e.iso);
  const m = loadDaySnap(ix, e);
  const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const TM = m.u32(0xde1f44), base = m.u32(TM + 0x651d);
  wk = m.u16(TM + 0x688d);
  const PS = m.u32(0xb74350), nP = m.s32(0xae236c), sidx = m.u32(PS + 0x30), srec = m.u32(PS + 4);
  const stA = (pid: number, c: number) => { if (pid < 0 || pid >= nP) return 0; const ix = m.s32(sidx + 39 * pid + 4 * (c - 1)); if (ix < 0) return 0; const r = srec + 32 * ix; return m.u8(r) + m.u8(r + 1); };
  const eng = new Set<number>();
  for (let i = 0; i < nc; i++) if (str(m.u32(C + 0x245 * i + 0x53) + 4, 51) === 'England') eng.add(i);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr || m.u8(st + 0x3d) === 16) continue;
    const cadr = m.u32(st + 0x39); if (!cadr) continue;
    const cix = (cadr - C) / 0x245; if (!eng.has(cix)) continue;
    const dv = m.u32(cadr + 0x57); if (!dv) continue;
    const yob = m.u16(st + 0x12) > 1800 ? m.u16(st + 0x12) : 0; // dato {s16 dag 0x10, u16 år 0x12}
    const age = m.s8(st + 0x18);
    const p = base + 6 * m.s32(pr);
    const b3 = m.u8(p + 3), b4 = m.u8(p + 4), b5 = m.u8(p + 5);
    rows.push({ comp: m.s32(dv), age: yob ? 2001 - yob : age - 1, lag: (wk - m.u16(p + 1)) & 0xffff, eff: [lo4(b3), hi4(b3), lo4(b4), hi4(b4), lo4(b5)], s: m.u8(p), a1: [1, 2, 3, 4, 5, 7, 8, 9].reduce((t, c) => t + ((process.env.CATS ?? "1").split(",").includes(String(c)) ? stA(m.s32(pr), c) : 0), 0), a6: stA(m.s32(pr), 6) });
  }
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const { gs } = await import('../src/game/state');
  const { nibble } = await import('../src/game/cmTraining');
  const { ST } = await import('../src/game/cmPlayerData');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
  gs().manager.holiday = {};
  let guard = 0;
  while ((gs().date < DATE || !gs().dayDone || gs().pendingFixture) && guard++ < 20000) {
    const g = gs();
    if (!g.userClub) { const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
  }
  const g = gs();
  console.log('dato', g.date);
  wk = g.cmTrainWeek ?? 0;
  for (const p of Object.values(g.players)) {
    if (p.virtual) continue;
    const c = g.clubs[p.club]; if (!c || c.nation !== eng) continue;
    const mm = /^CM(\d+)$/.exec(c.league ?? ''); if (!mm) continue;
    const e = p.cmTrain;
    rows.push({ comp: +mm[1], age: 2001 - +p.dob.slice(0, 4), lag: e ? (wk - e.w) & 0xffff : wk, eff: e ? [0, 1, 2, 3, 4].map((k) => nibble(e, k)) : [0, 0, 0, 0, 0], s: e?.s ?? -1, a1: p.cmStats?.[1] ? p.cmStats[1][ST.apps] + p.cmStats[1][ST.subApps] : 0, a6: p.cmStats?.[6] ? p.cmStats[6][ST.apps] + p.cmStats[6][ST.subApps] : 0 });
  }
}
console.log('ugetæller', wk);
const grp = (r: Row) => `${r.comp}|${r.age <= 20 ? '≤20' : r.age <= 23 ? '21-23' : '24+'}`;
const agg = new Map<string, { n: number; lag: number; lag8: number; never: number; eff: number[]; a1: number; a6: number; z1: number }>();
for (const r of rows) {
  const a = agg.get(grp(r)) ?? agg.set(grp(r), { n: 0, lag: 0, lag8: 0, never: 0, eff: [0, 0, 0, 0, 0], a1: 0, a6: 0, z1: 0 }).get(grp(r))!;
  a.n++; a.lag += Math.min(r.lag, 60); if (r.lag > 8) a.lag8++; if (r.lag === wk) a.never++; a.a1 += r.a1; a.a6 += r.a6; if (!r.a1 && !r.a6) a.z1++;
  r.eff.forEach((v, k) => { a.eff[k] += v; });
}
const hist: Record<string, number> = {};
for (const r of rows) if (r.age <= 20 && !r.a1 && !r.a6 && r.comp >= 7 && r.comp <= 10) { const b = r.lag === wk ? 'aldrig' : r.lag <= 2 ? '0-2' : r.lag <= 6 ? '3-6' : r.lag <= 15 ? '7-15' : '16+'; hist[b] = (hist[b] ?? 0) + 1; }
console.log('≤20 uden kampe, efterslæb:', JSON.stringify(hist));
console.log('komp|alder n gns.efterslæb  andel>8u  andel aldrig  Σeffekt/spiller pr. område');
for (const [k, a] of [...agg].sort()) console.log(k.padEnd(10), String(a.n).padStart(4), (a.lag / a.n).toFixed(2).padStart(6), (a.lag8 / a.n).toFixed(3), (a.never / a.n).toFixed(3), a.eff.map((v) => (v / a.n).toFixed(2)).join(' '), ' kat1', (a.a1 / a.n).toFixed(2), 'kat6', (a.a6 / a.n).toFixed(2), 'ingen', (a.z1 / a.n).toFixed(3));
