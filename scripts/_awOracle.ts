// midlertidig: oraklets prisnyheder (type 0x1b) fra en dato
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews } from './oracle-news';
const ix = readDaySnapIndex(process.argv[2])!;
const from = process.argv[3] ?? '2002-03-25';
const seen = new Set<number>();
for (const e of ix.snaps.filter((s) => s.iso >= from)) {
  for (const x of readOracleNews(loadDaySnap(ix, e))) {
    if (x.type !== 0x1b || x.date < from || seen.has(x.id)) continue;
    seen.add(x.id);
    console.log(x.date, x.club, 'sub', x.sub, 'scope', x.scope, 'to', x.to, x.headline ?? '', JSON.stringify(x.slots?.slice(0, 14)));
  }
}
