// dq-05/06: divisionens omdømme (comp +0x69) og klubbens +0x80 – udviklingens loft 0x5d488d (rep + 500·div < 12000) – oraklet mod world-filen.
// WORLD=<world-dbs2.json> [DAYSNAP=…] [D=iso] npx tsx scripts/k7-divrep.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, process.env.D ? ix.snaps.find((s) => s.iso === process.env.D)! : ix.snaps[0]);
const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const LG = ['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division'];
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
const cr = w.cm?.cmRaw?.compRep ?? {}, crep = w.cm?.cmRaw?.clubRep ?? {};
const byName = new Map<string, number>(w.clubs.map((c: any[]) => [c[1], c[0]]));
const agg = new Map<string, number[]>();
for (let i = 0; i < nc; i++) {
  const a = C + 0x245 * i, dv = m.u32(a + 0x57), dn = dv ? str(dv + 4) : '';
  if (!LG.includes(dn)) continue;
  const o = agg.get(dn) ?? agg.set(dn, [m.s16(dv + 0x69), 0, 0, 0, 0]).get(dn)!;
  const id = byName.get(str(a + 4));
  o[1]++; o[2] += m.s16(a + 0x80); o[3] += id !== undefined ? crep[id] ?? 0 : 0; if (m.s16(a + 0x80) + 500 * o[0] < 12000) o[4]++;
}
for (const [k, v] of agg) console.log(k, 'divrep O', v[0], 'klubber', v[1], 'rep O/U', (v[2] / v[1]).toFixed(0), (v[3] / v[1]).toFixed(0), 'loft O', v[4]);
console.log('U compRep', JSON.stringify(cr).slice(0, 300));
