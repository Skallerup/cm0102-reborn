// pensionslisten (PLAYER_REGEN [0xb7434c] +4/+8, 0x1a bytes: +0 person, +0x10/+0x12 stopdato) i oraklets dagsbillede – stopdatoernes fordeling
//   npx tsx scripts/k7-retlist.ts <daysnap-mappe> <iso>
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const [dir, iso] = process.argv.slice(2);
const ix = readDaySnapIndex(dir)!;
const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === iso)!);
const dayIso = (d: number, y: number) => new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10);
const R = m.u32(0xb7434c), L = m.u32(R + 4), n = m.s32(R + 8);
const by = new Map<string, number>();
for (let i = 0; i < n; i++) { const a = L + 0x1a * i; const r = dayIso(m.s16(a + 0x10), m.s16(a + 0x12)); by.set(r, (by.get(r) ?? 0) + 1); }
console.log(`${iso}: liste ${n}`, [...by].sort().slice(0, 40).map(([d, k]) => `${d.slice(2)}:${k}`).join(' '));
