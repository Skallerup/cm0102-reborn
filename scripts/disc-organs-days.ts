// Disciplinærorganernes poster (0x7e7ed0's 14-byte poster: +0 staff, +4 advarsler, +5 røde, +6 karantæne) i oraklets dagsbilleder omkring
// sæsonstarterne pr. organ (0x556210): 20/6 England (9), 21/6 Europa (1), 25/7/15/8 FIFA (0). Billedet for dag D er taget før D's dag.
//   npx tsx scripts/disc-organs-days.ts [iso | fasebillede.bin …]
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { loadSnap } from './ct-snap';
const ix = readDaySnapIndex();
if (!ix) throw new Error('ingen dagsbilleder');
const days = process.argv.slice(2).length ? process.argv.slice(2)
  : ['2001-07-25', '2001-07-26', '2001-08-15', '2001-08-16', '2002-06-20', '2002-06-21', '2002-06-22'];
for (const iso of days) {
  const e = ix.snaps.find((s) => s.iso === iso);
  if (!e && !iso.endsWith('.bin')) { console.log(iso, 'intet billede'); continue; }
  const m = e ? loadDaySnap(ix, e) : loadSnap(iso);
  const bodies = m.u32(m.u32(0xae28f0));
  const out: string[] = [];
  for (const rb of [0, 1, 9]) {
    const b = m.u32(bodies + 4 * rb);
    const n = m.u32(b + 0x13) | 0, p = m.u32(b + 0xb);
    let used = 0, cnt = 0, ban = 0, sum = 0;
    for (let i = 0; i < n; i++) {
      const a = p + 0xe * i;
      if ((m.u32(a) | 0) === -1) continue;
      used++;
      const y = m.u8(a + 4), r = m.u8(a + 5);
      if (y || r) cnt++;
      sum += y + r;
      if (((m.u16(a + 6) << 16) >> 16) !== -1) ban++;
    }
    out.push(`organ ${rb}: poster ${used}/${n} med tal ${cnt} (sum ${sum}) karantæne ${ban}`);
  }
  console.log(iso, '|', out.join(' | '));
}
