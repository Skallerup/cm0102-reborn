import { readDaySnapIndex, loadDaySnap } from './oracle-days';
const A = readDaySnapIndex(process.env.A!)!, B = readDaySnapIndex(process.env.B!)!;
const step = Number(process.env.STEP ?? 7);
let first = '';
for (let i = 0; i < A.snaps.length; i += step) {
  const ea = A.snaps[i], eb = B.snaps.find((x) => x.iso === ea.iso)!;
  const ma = loadDaySnap(A, ea), mb = loadDaySnap(B, eb);
  const mm = ma.u32(0xb67a44), mn = mb.u32(0xb67a44);
  const va = mm ? ma.s16(ma.u32(mm + 8)) : -1, vb = mn ? mb.s16(mb.u32(mn + 8)) : -1;
  // diff bytes in .data+heap: iterate dumped ranges via pages
  let nd = 0; const regs = new Map<number, number>();
  for (let a = 0x967000; a < 0xde7000; a += 4) { if (ma.u32(a) !== mb.u32(a)) { nd++; const r = a >>> 16; regs.set(r, (regs.get(r) ?? 0) + 1); } }
  console.log(ea.iso, 'vac', va, vb, 'data-ord-forskelle', nd, [...regs].sort((x, y) => y[1] - x[1]).slice(0, 3).map(([r, n]) => r.toString(16) + ':' + n).join(' '));
  if (!first && nd) first = ea.iso;
}
console.log('første forskel (.data)', first);
