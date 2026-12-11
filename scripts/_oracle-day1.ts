import { readDaySnapIndex, loadDaySnap } from './oracle-days';
const A = readDaySnapIndex(process.env.A!)!, B = readDaySnapIndex(process.env.B!)!;
const iso = process.env.ISO ?? '2001-07-14';
const ma = loadDaySnap(A, A.snaps.find((x) => x.iso === iso)!), mb = loadDaySnap(B, B.snaps.find((x) => x.iso === iso)!);
const d: number[] = [];
for (let a = 0x967000; a < 0xde7000; a += 4) if (ma.u32(a) !== mb.u32(a)) d.push(a);
console.log('ord', d.length);
// klynger (afstand <=64)
let s = d[0], p = d[0], n = 1; const out: string[] = [];
for (const a of d.slice(1)) { if (a - p > 64) { out.push(`${s.toString(16)}-${p.toString(16)} n=${n}`); s = a; n = 0 } p = a; n++ }
out.push(`${s.toString(16)}-${p.toString(16)} n=${n}`);
console.log(out.length, 'klynger'); console.log(out.slice(0, 60).join('\n'));
for (const a of d.slice(0, 12)) console.log(a.toString(16), ma.u32(a).toString(16), mb.u32(a).toString(16));
const reg = new Map<number, number>(); for (const a of d) reg.set(a >>> 12, (reg.get(a >>> 12) ?? 0) + 1);
console.log([...reg].map(([r, n]) => (r << 12).toString(16) + ':' + n).join(' '));
const c3 = d.filter((a) => a >= 0xc32000 && a < 0xc90000); console.log('c3.. n', c3.length, 'min', c3[0]?.toString(16), 'max', c3[c3.length-1]?.toString(16));
const offs = new Map<number, number>(); for (const a of c3) offs.set((a - 0xc32640) % 0x18c, (offs.get((a - 0xc32640) % 0x18c) ?? 0) + 1); console.log('stride396 offs', [...offs].map(([o, n]) => o.toString(16) + ':' + n).join(' '));
