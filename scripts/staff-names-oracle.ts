// 0x527240's genererede stab (trænere/spejdere/fysioterapeuter) ved spilstart mod oraklet (daysnap s1-3.9.60-e1 14/7-01, frø 1, England): ens navne
//   pr. klub+rolle, antal pr. klub og første forskel i genereringsrækkefølgen. BEFORE=1 = uden names539.  npx tsx scripts/staff-names-oracle.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps[0]);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const T = m.u32(0xae23bc);
const O = new Map<string, string[]>();   // klub|rolle -> navne
const JOB: Record<number, string> = { 8: 'coach', 9: 'scout', 10: 'physio' };
for (let i = 8359; i <= 8713; i++) { const a = T + 0x6e * i; const k = `${str(m.u32(a + 0x39) + 4)}|${JOB[m.u8(a + 0x3d)]}`; (O.get(k) ?? O.set(k, []).get(k)!).push(`${str(m.u32(a + 4))} ${str(m.u32(a + 8))}`); }
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original-normal.json', 'utf8')) as WorldData & { cmRaw?: { names539?: unknown } };
if (process.env.BEFORE && w.cmRaw) delete w.cmRaw.names539;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
let same = 0, tot = 0, ours = 0; const bad: string[] = [];
const U = new Map<string, string[]>();
for (const s of Object.values(g.staff)) { if (!s.cmMem || !s.club) continue; const k = `${g.clubs[s.club]?.name}|${s.role}`; (U.get(k) ?? U.set(k, []).get(k)!).push(`${s.first} ${s.last}`); }
for (const [k, ns] of O) { const u = new Set(U.get(k) ?? []); tot += ns.length; for (const n of ns) if (u.has(n)) same++; else if (bad.length < 12) bad.push(`${k}: ${n} | vi: ${[...u].join(', ')}`); }
for (const s of Object.values(g.staff)) if (s.cmMem && s.club && g.clubs[s.club]?.nation === eng && ['coach', 'scout', 'physio'].includes(s.role)) ours++;
console.log(`oraklets genererede ${tot}, ens navn (klub+rolle) ${same}; vores cmMem-stab i England (trænere/spejdere/fys.) ${ours}`);
console.log(bad.join('\n'));
{
  const seqO: string[] = []; for (let i = 8713; i >= 8359; i--) { const a = T + 0x6e * i; seqO.push(`${str(m.u32(a + 0x39) + 4)}|${JOB[m.u8(a + 0x3d)]}`); }
  const gen = Object.values(g.staff).filter((s) => s.cmMem && s.club && g.clubs[s.club]?.nation === eng && s.cmId === undefined && ['coach', 'scout', 'physio'].includes(s.role));
  const R: Record<string, number> = { coach: 0, scout: 1, physio: 2 };
  const seqU = gen.sort((a, b) => R[a.role] - R[b.role] || a.id - b.id).map((s) => `${g.clubs[s.club]!.name}|${s.role}`);
  console.log('O', seqO.length, 'U', seqU.length);
  const cnt = (xs: string[]) => { const c = new Map<string, number>(); for (const x of xs) c.set(x, (c.get(x) ?? 0) + 1); return c; };
  const co = cnt(seqO), cu = cnt(seqU);
  for (const k of new Set([...co.keys(), ...cu.keys()])) if ((co.get(k) ?? 0) !== (cu.get(k) ?? 0)) console.log('antal', k, 'oraklet', co.get(k) ?? 0, 'vi', cu.get(k) ?? 0);
  for (let i = 0; i < Math.max(seqO.length, seqU.length); i++) if (seqO[i] !== seqU[i]) { console.log('første forskel', i, seqO.slice(i, i + 4), seqU.slice(i, i + 4)); break; }
}
{
  // fødselsdatoen (0x527240: 1940 + rand(26), måned rand(11), dag rand(27) + 1): staff +0x10 dag i året (word), +0x12 år – fordelingen mod oraklet
  const yo: number[] = []; let doyO = 0;
  for (let i = 8359; i <= 8713; i++) { const a = T + 0x6e * i; yo.push(m.u8(a + 0x12) | (m.u8(a + 0x13) << 8)); doyO = Math.max(doyO, m.u8(a + 0x10) | (m.u8(a + 0x11) << 8)); }
  const gen = Object.values(g.staff).filter((s) => s.cmMem && s.club && g.clubs[s.club]?.nation === eng && s.cmId === undefined && ['coach', 'scout', 'physio'].includes(s.role));
  const yu = gen.map((s) => Number(s.dob.slice(0, 4)));
  const mean = (xs: number[]) => (xs.reduce((x, y) => x + y, 0) / xs.length).toFixed(2);
  console.log(`fødselsår oraklet ${Math.min(...yo)}–${Math.max(...yo)} snit ${mean(yo)} (dag i året ≤ ${doyO}); vi ${Math.min(...yu)}–${Math.max(...yu)} snit ${mean(yu)}, ` +
    `måned ≤ ${Math.max(...gen.map((s) => Number(s.dob.slice(5, 7))))}, dag ≤ ${Math.max(...gen.map((s) => Number(s.dob.slice(8, 10))))}`);
}
