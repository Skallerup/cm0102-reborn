// nye kø-poster mellem to af oraklets dagsbilleder: forfaldsdato − billedets dato (0x7a6397: i dag + 1 + rand(65); under 30: i dag)
//   npx tsx scripts/k7-regenq-new.ts <daysnap-mappe> <fra-iso> <til-iso>
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const [dir, from, to] = process.argv.slice(2);
const ix = readDaySnapIndex(dir)!;
const dayIso = (d: number, y: number) => new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10);
const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
let prev: Map<number, string> | null = null;
const hist = new Map<number, number>();
for (const e of ix.snaps.filter((s) => s.iso >= from && s.iso <= to)) {
  const m = loadDaySnap(ix, e);
  const R = m.u32(0xb7434c), Q = m.u32(R + 0x10), nq = m.s32(R + 0x14);
  const cur = new Map<number, string>();
  for (let i = 0; i < nq; i++) { const a = Q + 12 * i; cur.set(m.s32(a), dayIso(m.s16(a + 4), m.s16(a + 6))); }
  if (prev) {
    const offs: number[] = [];
    for (const [id, due] of cur) if (!prev.has(id)) { const o = days(e.iso, due); offs.push(o); hist.set(o, (hist.get(o) ?? 0) + 1); }
    console.log(`${e.iso}: nye ${offs.length} væk ${[...prev.keys()].filter((id) => !cur.has(id)).length} forskyd ${offs.sort((a, b) => a - b).join(',')}`);
  }
  prev = cur;
}
console.log('fordeling', [...hist].sort((a, b) => a[0] - b[0]).map(([o, n]) => `${o}:${n}`).join(' '));
