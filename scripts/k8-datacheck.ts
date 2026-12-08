// K8 data-tjek mod oraklets dagsbillede 14/7-01 (docs/ORIGINAL_PARITY.md "Sådan sikrer vi det"):
//  1. Tværfrø-klassifikation: oraklets 14/7-billeder for frø 1/2/3 (s1-3.9.60-e1, s2/s3-3.9.60-e14) sammenlignes byte for byte pr. post
//     (person 0x6e, spillerpost 0x46, ikke-spillerpost 0x44, kontrakt 80, klub 0x245). Et felt, der er ens på tværs af frøene, kommer
//     deterministisk fra databasen/spilstarten; et felt, der varierer, er udfyldt med tilfældige tal (0x535a80/0x537640/staffInitRecord …).
//  2. Spillets felter mod frø 1 (scripts/cm-data-check.ts med daysnap:<s1>:2001-07-14 som både databasen og spilstarten).
//   WORLD=<world bygget med CM_DBSIZE=2 (+ ORACLE_KEEP), som lockstep> npx tsx scripts/k8-datacheck.ts [--only-seeds]
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';

const D = join(homedir(), 'cm0102-engine/oracle/daysnap');
const ISO = '2001-07-14';
const DIRS = ['s1-3.9.60-e1', 's2-3.9.60-e14', 's3-3.9.60-e14'].map((d) => join(D, d));
const load = (dir: string): SparseMem => { const ix = readDaySnapIndex(dir)!; return loadDaySnap(ix, ix.snaps.find((x) => x.iso === ISO)!); };
const mems = DIRS.map(load);

const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
interface Rec { name: string; size: number; at: (m: SparseMem, id: number) => number; n: number; key: (m: SparseMem, id: number) => string }
const S = (m: SparseMem) => m.u32(0xae23bc), C = (m: SparseMem) => m.u32(0xae23b4);
const nameOf = (m: SparseMem, id: number) => { const st = S(m) + 0x6e * id; return `${str(m, m.u32(st + 4))}|${str(m, m.u32(st + 8))}|${str(m, m.u32(st + 0xc))}`; };
const contractAt = (m: SparseMem, id: number) => { const ix = m.s32(m.u32(0xae2d0c) + 79 * id); return ix < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * ix; };
const n0 = Math.min(...mems.map((m) => m.s32(0xae2364))), nc0 = Math.min(...mems.map((m) => m.s32(0xae235c)));
const RECS: Rec[] = [
  { name: 'person (staff 0x6e)', size: 0x6e, n: n0, at: (m, id) => S(m) + 0x6e * id, key: nameOf },
  { name: 'spillerpost (0x46)', size: 0x46, n: n0, at: (m, id) => m.u32(S(m) + 0x6e * id + 0x61), key: nameOf },
  { name: 'ikke-spillerpost (0x44)', size: 0x44, n: n0, at: (m, id) => m.u32(S(m) + 0x6e * id + 0x69), key: nameOf },
  { name: 'kontrakt (80)', size: 80, n: n0, at: contractAt, key: nameOf },
  { name: 'klub (0x245)', size: 0x245, n: nc0, at: (m, i) => C(m) + 0x245 * i, key: (m, i) => str(m, C(m) + 0x245 * i + 4, 51) },
];
// person-id'erne er ikke de samme på tværs af frøene (rækkefølgen udfyldes tilfældigt): par efter nøglen (navn + fødselsdato; klubnavn for klubber),
// kun nøgler, der er entydige i alle tre billeder. Pegere (adresser) varierer altid – de skal læses som "peger på det samme?" for sig.
const BIG = Number(process.env.K8_SHOW ?? 0);
for (const r of RECS) {
  const keyed = mems.map((m) => {
    const mp = new Map<string, number>(), dup = new Set<string>();
    for (let id = 0; id < r.n; id++) { const k = r.key(m, id) + (r.size === 0x245 ? '' : `|${m.s16(S(m) + 0x6e * id + 0x10)}|${m.u16(S(m) + 0x6e * id + 0x12)}`); if (!k || k.startsWith('|')) continue; if (mp.has(k)) dup.add(k); mp.set(k, id); }
    for (const k of dup) mp.delete(k);
    return mp;
  });
  const diff = new Array<number>(r.size).fill(0); let n = 0;
  for (const [k, id0] of keyed[0]) {
    const ids = [id0, keyed[1].get(k), keyed[2].get(k)];
    if (ids.some((x) => x === undefined)) continue;
    const a = mems.map((m, j) => r.at(m, ids[j]!));
    if (a.some((x) => !x)) continue;
    n++;
    for (let o = 0; o < r.size; o++) { const b = mems[0].u8(a[0] + o); if (mems.some((m, j) => m.u8(a[j] + o) !== b)) diff[o]++; }
  }
  const varying = diff.map((d, o) => [o, d] as const).filter(([, d]) => d > (BIG ? 0 : n * 0.001));
  console.log(`tværfrø ${r.name}: ${n} par i frø 1/2/3; bytes, der varierer (offset:andel %): ${varying.map(([o, d]) => `+0x${o.toString(16)}:${(100 * d / n).toFixed(d / n < 0.1 ? 1 : 0)}`).join(' ') || '–'}`);
}
if (process.argv.includes('--only-seeds')) process.exit(0);
process.argv = [process.argv[0], process.argv[1], `daysnap:${DIRS[0]}:${ISO}`, `daysnap:${DIRS[0]}:${ISO}`, process.env.NATS ?? 'England', 'Arsenal'];
(globalThis as { __K8_SEEDS?: SparseMem[] }).__K8_SEEDS = mems.slice(1);
await import('./cm-data-check');
