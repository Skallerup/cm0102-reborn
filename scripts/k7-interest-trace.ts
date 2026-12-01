// MÅLING (Runde 10): den oversatte 0x844780 (check 0) på oraklets dagsbillede for PERS (staff-id'er) mod KLUB – mellemled via TRACE
// (st0/esi ved udvalgte adresser AT). D=2001-07-15 PERS=3706,8153 KLUB=1593 JOB=9 npx tsx scripts/k7-interest-trace.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { cmMemCall } from '../src/game/cmWageGame';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { TRACE } from '../src/game/cmGen/x86';
const seenMiss = new Set<number>();
const D = process.env.D ?? '2001-07-15', KL0 = +(process.env.KLUB ?? 1593), JOB = +(process.env.JOB ?? 9);
let KL = KL0;
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((x) => x.iso === D)!;
const m = loadDaySnap(ix, e);
const base: CmCtx = { m, rand: () => 0, call: (adr, ...a) => {
  if (adr === 0x5a0590) return getClubFinance_5a0590(base, a[0]);
  if (adr === 0x8cf470) return 0;
  if (adr === 0x844780) return slCall(c, adr, slmOf(m), ...a);
  try { return cmMemCall(base, adr, ...a); } catch { if (!seenMiss.has(adr)) { seenMiss.add(adr); console.error("miss " + adr.toString(16)); } return 0; }
} };
const c = genCtx(base);
const str = (a: number, n = 60) => { let r = ''; if (!a) return r; for (let i = 0; i < n; i++) { const ch = m.u8(a + i); if (!ch) break; r += String.fromCharCode(ch); } return r.trim(); };
const S = m.u32(0xae23bc), CL = m.u32(0xae23b4);
if (process.env.KLUBNAME) { for (let k = 0; k < m.s32(0xae235c); k++) if (str(CL + 0x245 * k + 4, 50) === process.env.KLUBNAME) KL = k; }
const W = new Set((process.env.AT ?? '845944,84594a,845950,845b21,845c23,845c2e,846117,84611d,8461d4,84623b,84640d,846413,846420').split(',').map((x) => parseInt(x, 16)));
const ALL = !!process.env.ALL;
const str0 = (a: number, n = 60) => { let r = ''; if (!a) return r; for (let i = 0; i < n; i++) { const ch = m.u8(a + i); if (!ch) break; r += String.fromCharCode(ch); } return r.trim(); };
for (const id of (process.env.PERS ?? '3706,8153').split(',').map(Number)) {
  const st = S + 0x6e * id, np = m.u32(st + 0x69), cl = CL + 0x245 * KL;
  const log: string[] = [];
  TRACE.on = true;
  TRACE.f = (pc, R) => { if (ALL || W.has(pc)) log.push(`${pc.toString(16)} st0=${R.st[0]?.toFixed?.(4)} st1=${R.st[1]?.toFixed?.(4)} eax=${R.eax} esi=${R.esi} edi=${R.edi}`); };
  const x = slCall(c, 0x844780, slmOf(m), st, cl, 0, JOB, 0);
  TRACE.on = false;
  console.log(`id ${id} ${str(m.u32(st + 4))} ${str(m.u32(st + 8))} klub ${str(CL + 0x245 * KL + 4, 50)} rep ${m.s16(np + 8)}/${m.s16(np + 0xa)}/${m.s16(np + 0xc)} clubrep ${m.s16(cl + 0x80)} x=${x}`);
  for (const l of log) console.log('  ' + l);
}
// ALLCLUBS=<out.json>: x (check 0) og x (check 1) for PERS mod alle klubber med omdømme ≥ MINREP, nøgle = klubnavn
if (process.env.ALLCLUBS) {
  const nc = m.s32(0xae235c), MIN = +(process.env.MINREP ?? 5000), out: Record<string, Record<string, number[]>> = {};
  for (const id of (process.env.PERS ?? '3706,8153').split(',').map(Number)) {
    const st = S + 0x6e * id, nm = `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`, o: Record<string, number[]> = (out[nm] = {});
    for (let k = 0; k < nc; k++) {
      const cl = CL + 0x245 * k;
      if (m.s16(cl + 0x80) < MIN) continue;
      const x0 = slCall(c, 0x844780, slmOf(m), st, cl, 0, JOB, 0), x1 = slCall(c, 0x844780, slmOf(m), st, cl, 1, JOB, 0);
      o[str(cl + 4, 50)] = [+x0.toFixed(4), +x1.toFixed(4), m.s16(cl + 0x80)];
    }
  }
  (await import('node:fs')).writeFileSync(process.env.ALLCLUBS, JSON.stringify(out));
}
// MGR=1: klubbens manager (+0xcf) og nationerne (+0x1a/+0x1e) for 7c-leddet 0x845a62–0x845a83
if (process.env.MGR) {
  const cl = CL + 0x245 * KL, mg = m.u32(cl + 0xcf);
  const natName = (p: number) => (p ? str(p + 4, 40) : '-');
  console.log('key9cf2dc', m.s32(0x9cf2dc), 'mgrNatId', mg ? m.s32(m.u32(mg + 0x1a)) : -1, 'mgr', mg ? `${str(m.u32(mg + 4))} ${str(m.u32(mg + 8))} nat ${natName(m.u32(mg + 0x1a))} 2nd ${natName(m.u32(mg + 0x1e))}` : 'NULL');
  for (const id of (process.env.PERS ?? '3706').split(',').map(Number)) { const st = S + 0x6e * id; console.log('pers', id, natName(m.u32(st + 0x1a)), '2nd', natName(m.u32(st + 0x1e)), 'dbid', m.s32(st), 'job', m.s8(st + 0x3d), 'club', m.u32(st + 0x39) ? str(m.u32(st + 0x39) + 4, 40) : '-', 'player', m.u32(st + 0x61), 'dob', m.s16(st + 0x18), m.u16(st + 0x12)); }
}
