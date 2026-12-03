// tr-pool: PA/CA ved spilstarten for spillere i engelske klubber, oraklet (spillerpost +5/+7) mod vores – kun de afvigende (tilfældigt trukne), efter alder.
//   WORLD=<dbs2> [CM_SEED=1] npx tsx scripts/_trpool-pa.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g = gs();
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === '2001-07-14')!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), O = new Map<string, number[]>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
  const key = `${str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`;
  O.set(key, [m.s16(pr + 5), m.s16(pr + 7), m.s16(pr + 0xb)]);
}
const agg: Record<string, number[]> = {};
for (const p of Object.values(g.players)) {
  if (p.virtual || !p.club || g.clubs[p.club].nation !== eng) continue;
  const o = O.get(`${p.first} ${p.last}|${p.dob}`); if (!o) continue;
  const age = ageOn(p.dob, g.date), band = age <= 18 ? '<=18' : age <= 20 ? '19-20' : age <= 23 ? '21-23' : '24+';
  const tier = g.leagues[g.clubs[p.club].league]?.tier ?? 9;
  const k = `${tier === 1 ? 'PL' : 'EN'} ${band}`;
  const a = (agg[k] ??= [0, 0, 0, 0, 0, 0, 0, 0]);
  if (o[1] !== p.pa) { a[0]++; a[1] += o[1]; a[2] += p.pa; if (o[1] > p.pa) a[3]++; }
  if (o[0] !== p.ca) { a[4]++; a[5] += o[0]; a[6] += p.ca; if (o[0] > p.ca) a[7]++; }
}
for (const k of Object.keys(agg).sort()) { const a = agg[k]; console.log(`${k.padEnd(10)} PA afv ${a[0]} snit O ${(a[1] / a[0]).toFixed(1)} U ${(a[2] / a[0]).toFixed(1)} O>U ${a[3]} | CA afv ${a[4]} snit O ${(a[5] / a[4]).toFixed(1)} U ${(a[6] / a[4]).toFixed(1)} O>U ${a[7]}`); }
