// midlertidig: originalens nyheder pr. type over en sæson (menneskemanagerens ring, unikke id'er) fra dagsbillederne
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews, ORIG_NEWS_KIND } from './oracle-news';
const dir = process.argv[2]; const step = Number(process.argv[3] ?? 7);
const ix = readDaySnapIndex(dir)!;
const seen = new Map<number, { type: number; date: string; scope: number }>();
let prevIso = '';
const snaps = ix.snaps.filter((_, i) => i % step === 0 || i === ix.snaps.length - 1);
for (const e of snaps) {
  const l = readOracleNews(loadDaySnap(ix, e)).filter((x) => x.club === (process.env.CLUB ?? 'Arsenal'));
  const oldest = l.length ? l[0].date : '';
  if (prevIso && l.length >= 100 && oldest > prevIso) console.error(`HUL: ${e.iso} ældste ${oldest} > forrige ${prevIso}`);
  for (const x of l) seen.set(x.id, { type: x.type, date: x.date, scope: x.scope });
  prevIso = e.iso;
}
const by = new Map<number, number>();
for (const v of seen.values()) by.set(v.type, (by.get(v.type) ?? 0) + 1);
console.log(`${ix.club} ${ix.database} frø ${ix.seed}: ${seen.size} nyheder ${snaps[0].iso}..${prevIso}`);
for (const [t, n] of [...by].sort((a, b) => a[0] - b[0])) console.log(`0x${t.toString(16)}\t${n}\t${ORIG_NEWS_KIND[t] ?? ''}`);
if (process.env.DUMP) for (const v of seen.values()) console.log(`D\t${v.date}\t0x${v.type.toString(16)}\t${v.scope}`);
