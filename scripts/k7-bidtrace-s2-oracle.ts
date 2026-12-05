// tr-target r7: oraklets bid_trace.c-spor (RECOMP_BID_TRACE) beriget med "I <købergruppe> <sælgergruppe> <værdi +0x52> <navn>" fra dagsbillederne
// (frø 1 dagligt aug–sep 02: s1-3.9.60-e1-augsep02; andre frø bruger frø 1's billede – divisionerne kan afvige for op-/nedrykkerne).
//   DIR=<daysnap> npx tsx scripts/k7-bidtrace-s2-oracle.ts <spor.txt> <ud.txt>
import { readFileSync, writeFileSync } from 'node:fs';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
import { oStaffName } from './fntrace/adapters';

const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(process.env.DIR ?? `${process.env.HOME}/cm0102-engine/oracle/daysnap/s1-3.9.60-e1-augsep02`)!;
const L = readFileSync(process.argv[2], 'utf8').split('\n');
const out: string[] = [];
let cache: { iso: string; m: SparseMem } | null = null;
const memAt = (iso: string) => {
  const e = [...ix.snaps].reverse().find((s) => s.iso <= iso) ?? ix.snaps[0];
  if (!cache || cache.iso !== e.iso) cache = { iso: e.iso, m: loadDaySnap(ix, e) };
  return cache.m;
};
for (const l of L) {
  out.push(l);
  if (!l.startsWith('B ')) continue;
  const f = l.split(' '), day = +f[1], yr = +f[2], sid = +f[5], cid = +f[6];
  const iso = new Date(Date.UTC(yr, 0, 1 + day)).toISOString().slice(0, 10);
  const m = memAt(iso);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc);
  const grp = (cix: number) => { if (cix < 0 || cix >= nc) return '-'; const a = C + 0x245 * cix; if (str(m, m.u32(a + 0x53) + 4) !== 'England') return 'X'; const dv = m.u32(a + 0x57); return TIER[dv ? str(m, dv + 4) : ''] ?? 'X'; };
  const st = S + 0x6e * sid, k = getContract(m as never, st), sc = k ? m.s32(k + 4) : -1;
  out.push(`I ${grp(cid)} ${grp(sc)} ${m.s32(st + 0x52)} ${oStaffName(m as never, st).replace(/ /g, '_')}`);
}
writeFileSync(process.argv[3], out.join('\n'));
