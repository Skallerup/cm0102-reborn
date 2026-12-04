// regen-køen (PLAYER_REGEN [0xb7434c] +0x10/+0x14, 12 bytes: +0 person, +4 dato) og puljen (+0x3c/+0x40, 16 bytes) i oraklets dagsbillede
//   npx tsx scripts/k7-regenq.ts <daysnap-mappe> <iso> [til-iso]
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const [dir, iso, until = '2002-07-14'] = process.argv.slice(2);
const ix = readDaySnapIndex(dir)!;
const e = ix.snaps.find((s) => s.iso === iso)!;
const m = loadDaySnap(ix, e);
const dayIso = (d: number, y: number) => new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10);
const R = m.u32(0xb7434c), Q = m.u32(R + 0x10), nq = m.s32(R + 0x14), P = m.u32(R + 0x3c), np = m.s32(R + 0x40);
const S = m.u32(0xae23bc), nStaff = m.s32(0xae2364);
console.log(`${iso}: dato ${dayIso(m.s16(0xae2c90), m.s16(0xae2c92))} kø ${nq} pulje ${np} staff ${nStaff}`);
const byDue = new Map<string, number>();
const rows: string[] = [];
for (let i = 0; i < nq; i++) {
  const a = Q + 12 * i, id = m.s32(a), due = dayIso(m.s16(a + 4), m.s16(a + 6));
  byDue.set(due, (byDue.get(due) ?? 0) + 1);
  if (process.env.ROWS) rows.push(`${id} ${due} ${m.u8(S + 0x6e * id + 0xb)?.toString(16)}`);
}
let le = 0; for (const [d, n] of byDue) if (d <= until) le += n;
console.log(`forfalder ≤ ${until}: ${le}`);
console.log([...byDue].sort().map(([d, n]) => `${d.slice(5)}:${n}`).join(' '));
if (rows.length) console.log(rows.join('\n'));
