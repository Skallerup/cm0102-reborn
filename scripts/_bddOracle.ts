// midlertidig: oraklets 0xbdd (0x744240) til Arsenal pr. historietype (plads 5) og dato
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { readOracleNews } from './oracle-news';
import { oStaffById } from './fntrace/adapters';
const dir = process.argv[2]; const step = Number(process.argv[3] ?? 7);
const ix = readDaySnapIndex(dir)!;
const seen = new Map<number, { date: string; slots: number[]; scope: number; who?: string }>();
const snaps = ix.snaps.filter((_, i) => i % step === 0 || i === ix.snaps.length - 1);
for (const e of snaps) for (const x of readOracleNews(loadDaySnap(ix, e)).filter((x) => x.club === 'Arsenal' && x.type === 0xbdd)) { const m = loadDaySnap(ix, e) as never; seen.set(x.id, { date: x.date, slots: x.slots ?? [], scope: x.scope, who: oStaffById(m, (x.slots ?? [])[0] ?? -1) }); }
const by = new Map<string, number>();
for (const v of seen.values()) { const k = `0x${(v.slots[5] ?? 0).toString(16)}`; by.set(k, (by.get(k) ?? 0) + 1); }
console.log(`frø ${ix.seed}: ${seen.size} × 0xbdd`, JSON.stringify([...by]));
for (const v of [...seen.values()].sort((a, b) => a.date < b.date ? -1 : 1).slice(0, Number(process.env.N ?? 6))) console.log(v.date, v.scope, (v.slots[5]??0).toString(16), v.who, JSON.stringify(v.slots.slice(0, 0x24)));
