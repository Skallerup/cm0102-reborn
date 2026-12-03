// tr-pool: PA/CA/omdømme ved spilstarten, oraklet (spillerpost +5/+7/+9/+0xb/+0xd) mod vores, opdelt efter databasens rå PA-kode/CA mangler, alder og niveau.
//   WORLD=<dbs2> CM_SEED=2 DIR=~/cm0102-engine/oracle/daysnap/s2-3.9.60-e14 npx tsx scripts/_trpool-pa2.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData & { ratings: Record<string, { paRaw?: number; caRaw?: number; rep?: number[] }> };
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g = gs();
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === '2001-07-14')!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), O = new Map<string, number[]>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
  const key = `${str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`;
  O.set(key, [m.s16(pr + 5), m.s16(pr + 7), m.s16(pr + 9), m.s16(pr + 0xb), m.s16(pr + 0xd)]);
}
// [n, sumO, sumU, O>U, O<U] for CA, PA, rep+9, rep+b, rep+d
const agg: Record<string, number[][]> = {};
const hist: Record<string, number[][]> = {};
for (const p of Object.values(g.players)) {
  if (p.virtual || !p.club || g.clubs[p.club].nation !== eng) continue;
  const o = O.get(`${p.first} ${p.last}|${p.dob}`); if (!o) continue;
  const rt = w.ratings[p.id]; if (!rt) continue;
  const age = ageOn(p.dob, g.date), band = age <= 18 ? '<=18' : age <= 20 ? '19-20' : age <= 23 ? '21-23' : '24+';
  const tier = g.leagues[g.clubs[p.club].league]?.tier ?? 9;
  const code = rt.paRaw === undefined ? 'db' : rt.paRaw > 0 ? 'db<ca' : `pa${rt.paRaw}`;
  const caM = rt.caRaw !== undefined ? 'ca-' : 'ca+';
  const r = p.cmRepMem ?? [0, 0, 0];
  const u = [p.ca, p.pa, Math.trunc(r[0] * 50), Math.trunc(r[1] * 50), Math.trunc(r[2] * 50)];
  for (const k of [`${code} ${caM} ${band}`, `${code} ${caM} all`, `${code} ${tier === 1 ? 'PL' : tier === 2 ? 'D1' : 'D2+'} ${band}`]) {
    const a = (agg[k] ??= [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]));
    for (let i = 0; i < 5; i++) { const x = a[i]; x[0]++; x[1] += o[i]; x[2] += u[i]; if (o[i] > u[i]) x[3]++; if (o[i] < u[i]) x[4]++; }
  }
  if (code === 'pa0') { const h = (hist[band] ??= [new Array(11).fill(0), new Array(11).fill(0)]); h[0][Math.min(10, (o[1] / 20) | 0)]++; h[1][Math.min(10, (p.pa / 20) | 0)]++; }
}
const f = (x: number[]) => `${(x[1] / x[0]).toFixed(1)}/${(x[2] / x[0]).toFixed(1)} ${x[3]}:${x[4]}`;
console.log('gruppe                n | CA O/U O>U:O<U | PA | rep+9 | rep+b | rep+d');
for (const k of Object.keys(agg).sort()) { const a = agg[k]; console.log(`${k.padEnd(20)} ${String(a[0][0]).padStart(4)} | ${a.map(f).join(' | ')}`); }
for (const b of Object.keys(hist).sort()) console.log(`pa0 ${b} PA/20 O ${hist[b][0].join(',')}  U ${hist[b][1].join(',')}`);
