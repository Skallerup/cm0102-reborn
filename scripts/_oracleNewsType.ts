// midlertidig: oraklets nyheder af én type (med pladser) over sæsonen – TYPE=0x14 npx tsx scripts/_oracleNewsType.ts <daysnap-mappe> [step]
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews } from './oracle-news';
const ix = readDaySnapIndex(process.argv[2])!; const step = Number(process.argv[3] ?? 7); const T = Number(process.env.TYPE ?? 0x14);
const seen = new Set<number>();
for (const [i, e] of ix.snaps.entries()) {
  if (i % step && i !== ix.snaps.length - 1) continue;
  for (const x of readOracleNews(loadDaySnap(ix, e))) if (x.type === T && !seen.has(x.id)) { seen.add(x.id);
    console.log(`${x.date} tod ${x.tod} scope ${x.scope} → ${x.to} (${x.club}) [${(x.slots ?? []).join(',')}]`); }
}
