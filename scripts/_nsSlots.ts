import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews } from './oracle-news';
const ix = readDaySnapIndex(process.argv[2])!; const T = new Set(process.argv[3].split(',').map(Number));
const seen = new Set<number>();
for (const e of ix.snaps) for (const x of readOracleNews(loadDaySnap(ix, e))) if (x.club === 'Arsenal' && T.has(x.type) && !seen.has(x.id)) { seen.add(x.id); console.log(x.date, '0x' + x.type.toString(16), x.sub, (x.slots ?? []).slice(0, 8).join(',')); }
