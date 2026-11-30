// Medieporten trin 5f: oraklets pressehistorier (NewsItem 0xbd0, plads 9 = historietypen) til menneskets manager fra dagsbillederne
// (~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1, Arsenal) – entydige pr. nyheds-id, talt pr. type; sammenlign med cm-stories-season.ts.
//   npx tsx scripts/oracle-stories.ts [til dato] [hver n'te dag]
import { readOracleNews } from './oracle-news';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';

const until = process.argv[2] ?? '2002-01-01', step = Number(process.argv[3] ?? 3);
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP);
if (!ix) throw new Error('ingen dagsbilleder');
const seen = new Map<number, { date: string; t: number; v: number }>();
const snaps = ix.snaps.filter((e, i) => e.iso <= until && i % step === 0);
for (const e of snaps) {
  const m = loadDaySnap(ix, e);
  for (const n of readOracleNews(m)) if (n.type === 0xbd0 && !seen.has(n.id)) seen.set(n.id, { date: n.date, t: n.slots?.[9] ?? -1, v: n.slots?.[5] ?? -1 });
}
const by: Record<string, number> = {};
for (const x of seen.values()) by[x.t] = (by[x.t] ?? 0) + 1;
console.log(`orakel ${ix.snaps[0].iso}–${until} (hver ${step}. dag, ${snaps.length} billeder): ${seen.size} pressehistorier · pr. type ${JSON.stringify(by)}`);
for (const x of [...seen.values()].sort((a, b) => (a.date < b.date ? -1 : 1))) console.log(`  ${x.date} t${x.t} v${x.v}`);
