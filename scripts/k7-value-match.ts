// tr-target r8: +0x52 og 0x4d0c60's inddata navnematchet (samme klubnavn) – oraklets dagsbillede mod vores hukommelse (cmValueMem) på et snapshot
// eller spilstarten. Median af forholdet U/O pr. inddata, PL og D1 i England.
//   WORLD=<world> SEED=1 [SNAPD=2002-07-13 | START=1] ODIR=<daysnap> ODATE=2002-07-14 [LIST=1] npx tsx scripts/k7-value-match.ts
import { readFileSync } from 'node:fs';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, clubAt, type SparseMem, type CmMem } from '../src/game/cmMem';

const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1' };
type Row = { v: number; ca: number; pa: number; age: number; r9: number; rb: number; rd: number; crep: number; div: number; exp: number; b35: number; b3d: number; club: string; tier: string };
const read = (m: CmMem, st: number, meta?: { club: string; tier: string }): Row | null => {
  const k = getContract(m as SparseMem, st); if (!k) return null;
  const club = clubAt(m as SparseMem, m.s32(k + 4)); if (!club) return null;
  const dv = m.u32(club + 0x57), tier = meta?.tier ?? TIER[dv ? str(m as SparseMem, dv + 4) : ''] ?? ''; if (!tier) return null;
  const rec = m.u32(st + 0x61);
  return { v: m.s32(st + 0x52), ca: m.u16(rec + 5), pa: m.u16(rec + 7), age: m.u8(st + 0x18), r9: m.s16(rec + 9), rb: m.s16(rec + 0xb), rd: m.s16(rec + 0xd),
    crep: m.s16(club + 0x80), div: m.s16(dv + 0x69), exp: m.u16(k + 0x2f) * 1000 + m.s16(k + 0x2d), b35: m.u8(k + 0x35) & 0x3f, b3d: (m.u8(k + 0x3d) << 24) >> 24, club: meta?.club ?? str(m as SparseMem, club + 4), tier };
};
const name = (m: CmMem, st: number) => str(m as SparseMem, m.u32(st + 0xc)) || `${str(m as SparseMem, m.u32(st + 4))} ${str(m as SparseMem, m.u32(st + 8))}`;
// orakel
const ix = readDaySnapIndex(process.env.ODIR!)!; const e = ix.snaps.find((x) => x.iso >= process.env.ODATE!)!; const om = loadDaySnap(ix, e);
const O = new Map<string, Row>(); { const S = om.u32(0xae23bc), n = om.s32(0xae2364);
  for (let id = 0; id < n; id++) { const st = S + 0x6e * id; if (!om.u32(st + 0x61)) continue; const r = read(om, st); if (r) O.set(name(om, st) + '|' + r.club, r); } }
(async () => {
  const { gs } = await import('../src/game/state');
  const { cmValueMem, cmValueAt } = await import('../src/game/cmValueGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  if (process.env.START) {
    const { createGame } = await import('../src/game/newgame');
    const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
    createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
  } else {
    const { loadOrCreate } = await import('./lib/snapshot');
    loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: process.env.TAG ?? 'k7third', advance: () => { throw new Error('intet snapshot'); }, date: process.env.SNAPD ?? '2002-07-13' });
  }
  const g = gs();
  const ps = Object.values(g.players).filter((p) => p.club && p.contract && !p.virtual);
  const M = cmValueMem(g, new Set(ps.map((p) => p.loan?.from ?? p.club)));
  const um = M.c.m;
  const keys = ['v', 'ca', 'pa', 'age', 'r9', 'rb', 'rd', 'crep', 'div', 'exp', 'b35', 'b3d'] as const;
  const D: Record<string, Record<string, number[]>> = { P: {}, '1': {} };
  const med = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : NaN; };
  let n = 0;
  for (const p of ps) {
    const st = M.W.staffOf(p); if (!st) continue;
    const hc = g.clubs[p.loan?.from ?? p.club], tier = TIER[g.comps[hc.league]?.name ?? g.leagues[hc.league]?.name ?? ''] ?? '';
    const u = tier ? read(um, st, { club: hc.name, tier }) : null; if (!u) continue;
    u.v = cmValueAt(M, st) | 0;
    const o = O.get(`${p.first} ${p.last}`.trim() + '|' + u.club) ?? O.get((p.last ?? '').trim() + '|' + u.club); if (!o || o.tier !== u.tier) continue;
    n++;
    for (const k of keys) (D[u.tier][k] ??= []).push(k === 'v' ? (o.v > 0 && u.v > 0 ? u.v / o.v : NaN) : (u[k] as number) - (o[k] as number));
    if (process.env.LIST) console.log(`${u.tier} ${`${p.first} ${p.last}`.padEnd(22)} ${u.club.padEnd(18)} v ${u.v}/${o.v} ca ${u.ca}/${o.ca} rep ${u.r9}/${o.r9} ${u.rb}/${o.rb} ${u.rd}/${o.rd} crep ${u.crep}/${o.crep} exp ${u.exp}/${o.exp} 35 ${u.b35}/${o.b35} 3d ${u.b3d}/${o.b3d}`);
  }
  console.log(`${g.date.slice(0, 10)} mod O ${e.iso}: matchet ${n}`);
  const qq = (a: number[], f: number) => { const s2 = a.filter((x) => !Number.isNaN(x)).sort((x, y) => x - y); return s2.length ? s2[Math.floor(f * (s2.length - 1))].toFixed(2) : '-'; };
  for (const t of ['P', '1']) console.log(t, `v U/O p10/25/75/90 ${[0.1, 0.25, 0.75, 0.9].map((f) => qq(D[t].v ?? [], f)).join('/')} n ${(D[t].v ?? []).length} |`, keys.map((k) => `${k} ${k === 'v' ? 'U/O' : 'Δ'} ${(med((D[t][k] ?? []).filter((x) => !Number.isNaN(x))) ?? 0).toFixed(k === 'v' ? 2 : 0)}`).join(' | '));
})();
