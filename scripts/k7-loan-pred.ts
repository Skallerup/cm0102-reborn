// dq-04: oraklets 0x84af00-forudsigelser fra målvalget 0x83f3a0 (@0x8405a7) – køber, spiller, lejeflag, svar
//   npx tsx scripts/k7-loan-pred.ts <fil.fnt>
import { readCalls } from './fntrace/fnt';
import { oClubName, oStaffName } from './fntrace/adapters';
const hex = (a: number) => `0x${(a >>> 0).toString(16)}`;
const cnt: Record<string, number> = {};
for (const c of readCalls(process.argv[2], { fns: new Set([0x84af00]) })) {
  if (c.adr !== 0x84af00 || c.ret !== 0x8405a7) continue;
  const r = c.eax & 0xff, a = c.args;
  const k = `${c.iso.slice(0, 7)} loan=${a[7]} r=${r}`; cnt[k] = (cnt[k] ?? 0) + 1;
  const m = c.mem;
  console.log(`${c.iso} r=${r} loan=${a[7]} val=${a[2]} ${m ? `${oStaffName(m, a[1] >>> 0)} (${oClubName(m, a[0] >>> 0)}) → ${oClubName(m, a[4] >>> 0)}` : `a=[${a.map(hex).join(' ')}]`}`);
}
console.log(JSON.stringify(cnt));
