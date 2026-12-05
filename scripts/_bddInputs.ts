// midlertidig: 0x5d0b42's input (PlayerStats kat 6: kampe/karaktersnit, form 0x7c1950, seneste 0x7c1a60) for stjernerne – oraklet mod vores
//   UNTIL=2001-10-20 [OURS=1 WORLD=… SEED=1] npx tsx scripts/_bddInputs.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const UNTIL = process.env.UNTIL ?? '2001-10-20';
const NAMES = ['Salas', 'Thuram', 'Shearer', 'Southgate', 'van Nistelrooy', 'Gardner', 'Viduka', 'Verón', 'Kanu', 'Henry', 'Vieira', 'Vieri', 'Montella'];
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dbl = (m: SparseMem, a: number) => { const x = Buffer.alloc(8); for (let i = 0; i < 8; i++) x[i] = m.u8(a + i); return x.readDoubleLE(0); };
const dist = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b), q = (f: number) => s[Math.floor(f * (s.length - 1))]?.toFixed(2); return `n ${s.length} p25 ${q(0.25)} p50 ${q(0.5)} p75 ${q(0.75)} p90 ${q(0.9)} p95 ${q(0.95)} p99 ${q(0.99)} max ${q(1)}`; };
if (!process.env.OURS) {
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
  const snap = ix.snaps.filter((e) => e.iso <= UNTIL).sort((x, y) => x.iso.localeCompare(y.iso)).pop()!;
  const m = loadDaySnap(ix, snap) as unknown as SparseMem;
  const PS = m.u32(0xb74350), S = m.u32(0xae23bc), n = m.s32(0xae2364), nP = m.s32(0xae236c), idx = m.u32(PS + 0x30), rec = m.u32(PS + 4);
  console.log(`oraklet ${snap.iso}: snit ${(dbl(m, PS + 0x10) / dbl(m, PS + 0x18)).toFixed(3)}`);
  const A: number[] = [], R: number[] = [], T: [number, number][] = [];
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr) continue;
    const pid = m.s32(pr); if (pid < 0 || pid >= nP) continue;
    const ixx = m.s32(idx + 39 * pid + 4 * 5);
    const apps = ixx < 0 ? 0 : m.u8(rec + 32 * ixx), sum = ixx < 0 ? 0 : m.u16(rec + 32 * ixx + 0xe);
    const club = m.u32(st + 0x39), nat = club ? str(m, m.u32(club + 0x53) + 4, 51) : '';
    if (nat === 'England' && apps) { A.push(apps); if (apps >= 5) { R.push(sum / apps); T.push([m.s16(pr + 0xb), sum / apps]); } }
    const nm = `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`;
    if (NAMES.some((k) => nm.endsWith(k))) console.log(`${nm.padEnd(28)} ${str(m, club + 4, 30).padEnd(22)} kat6 kampe ${apps} snit ${(apps ? sum / apps : 0).toFixed(2)} rep ${m.s16(pr + 9)}/${m.s16(pr + 0xb)}/${m.s16(pr + 0xd)}`);
  }
  T.sort((a, b) => b[0] - a[0]); for (const k of [25, 50, 100, 200]) console.log(`top ${k} efter nuv. omdømme: snit ${(T.slice(0, k).reduce((s, x) => s + x[1], 0) / k).toFixed(3)} (omdømme ≥ ${T[k - 1]?.[0]})`);
  console.log(`England kat6 kampe ${dist(A)}\nEngland kat6 snit ${dist(R)}`);
} else {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { gs } = await import('../src/game/state');
  const { statAvg, leagueAverage } = await import('../src/game/cmPlayerData');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  const user = w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic', cmStories: true });
  const g = gs(); g.manager.holiday = {};
  while (g.date < UNTIL) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
  console.log(`vores ${g.date}: snit ${leagueAverage(g).toFixed(3)}`);
  const A: number[] = [], R: number[] = [], T: [number, number][] = [];
  for (const p of Object.values(g.players)) {
    const cl = p.club ? g.clubs[p.club] : undefined, nat = cl ? g.nations[cl.nation]?.name : '';
    const apps = statAvg(p, 6, 1, 6.5), r = statAvg(p, 6, 0x11, 6.5);
    if (nat === 'England' && apps) { A.push(apps); if (apps >= 5) { R.push(r); T.push([Math.round((p.cmRepMem ?? [0, 0])[1] * 50), r]); } }
    const nm = `${p.first} ${p.last}`;
    if (NAMES.some((k) => nm.endsWith(k))) console.log(`${nm.padEnd(28)} ${(cl?.name ?? '').padEnd(22)} kat6 kampe ${apps} snit ${r.toFixed(2)} rep ${JSON.stringify((p.cmRepMem ?? []).map((x) => Math.round(x * 50)))}`);
  }
  T.sort((a, b) => b[0] - a[0]); for (const k of [25, 50, 100, 200]) console.log(`top ${k} efter nuv. omdømme: snit ${(T.slice(0, k).reduce((s, x) => s + x[1], 0) / k).toFixed(3)} (omdømme ≥ ${T[k - 1]?.[0]})`);
  console.log(`England kat6 kampe ${dist(A)}\nEngland kat6 snit ${dist(R)}`);
}
