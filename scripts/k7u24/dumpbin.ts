import { writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, daySnapBytes, readDaySnapIndex } from '../oracle-days';
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((s) => s.iso === process.argv[2])!;
writeFileSync(process.argv[3], daySnapBytes(ix, e));
console.log(ix.snaps.filter((s) => s.iso >= '2001-11-28' && s.iso <= '2001-12-04').map((s) => s.iso).join(' '));
