// tr-pool: oraklets omdømme (+9/+0xb ×50) over tid for spillere uden tal i databasen (PA 0, CA mangler, alle rep mangler) – ændrer forkørslen/dagene dem?
//   WORLD=<dbs2> DIR=~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1 npx tsx scripts/_trpool-repdrift.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as { players: unknown[][]; ratings: Record<string, { paRaw?: number; caRaw?: number; rep?: number[] }> } & Record<string, unknown>;
// nøgle navn|fødselsdato → rating (players-rækken: [id, first, last, ...] – find felterne efter navn)
const keys = new Set<string>();
const F = (w.playerFields as string[]), fi = (n: string) => F.indexOf(n);
const pl = (w.players as unknown as unknown[][]).map((r) => ({ id: r[fi('id')] as number, first: r[fi('first')] as string, last: r[fi('last')] as string, dob: r[fi('dob')] as string }));
for (const p of pl) { const rt = w.ratings[p.id]; if (rt && rt.paRaw === 0 && rt.caRaw !== undefined && (!rt.rep || rt.rep.every((v) => v < 1 || v > 200))) keys.add(`${p.first} ${p.last}|${p.dob}`); }
console.log('uden tal', keys.size);
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
function ours(has: (k: string) => boolean) {
  const W = w as unknown as WorldData, eng = W.nations.findIndex((x) => x.name === 'England');
  createGame(W, { managerName: 'Test Smoke', managerNation: eng, clubId: W.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
  const g = gs(); let c = 0, s9 = 0, sb = 0, sd = 0, m50 = 0; const hist = new Array(27).fill(0);
  for (const p of Object.values(g.players)) { if (p.virtual || !has(`${p.first} ${p.last}|${p.dob}`) || !p.cmRepMem) continue; const r = p.cmRepMem.map((v) => Math.trunc(v * 50));
    c++; s9 += r[0]; sb += r[1]; sd += r[2]; if (r[1] % 50 === 0) m50++; hist[Math.min(26, Math.round(r[1] / 50))]++; }
  console.log('VORES', c, (s9 / c).toFixed(1), (sb / c).toFixed(1), (sd / c).toFixed(1), 'x50', m50, 'cur/50', hist.join(','));
}
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
for (const d of (process.env.DATES ?? '2001-07-14,2001-07-21,2001-08-04,2001-09-01').split(',')) {
  const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === d)!);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364); let c = 0, s9 = 0, sb = 0, sd = 0, m50 = 0; const hist = new Array(27).fill(0);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
    const k = `${str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`;
    if (!keys.has(k)) continue; c++; if (m.s16(pr + 0xb) % 50 === 0) m50++; hist[Math.min(26, Math.round(m.s16(pr + 0xb) / 50))]++; s9 += m.s16(pr + 9); sb += m.s16(pr + 0xb); sd += m.s16(pr + 0xd);
  }
  console.log(d, c, (s9 / c).toFixed(1), (sb / c).toFixed(1), (sd / c).toFixed(1), 'x50', m50, 'cur/50', hist.join(','));
  if (process.env.OURS && d === '2001-07-14') ours(k0 => keys.has(k0));
}
