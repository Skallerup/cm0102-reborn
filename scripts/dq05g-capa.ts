// dq-05g: oraklets CA/PA for alle spillere med klub ved første 0x83cb40-kald 14/7 (efter indlæsningens PA/CA-omslag 0x535a80) → JSON-linjer.
//   npx tsx scripts/dq05g-capa.ts <fnt> > oracle-capa.jsonl
import { readCalls, cstr } from './fntrace/fnt';
for (const c of readCalls(process.argv[2], { fns: new Set([0x83cb40]), to: '2001-07-14' })) {
  if (!c.mem) continue;
  const m = c.mem, S = m.u32(0xae23bc), n = m.u32(0xae2364);
  for (let i = 0; i < n; i++) {
    const st = S + 0x6e * i, pr = m.u32(st + 0x61), cl = m.u32(st + 0x39);
    if (!pr || !cl) continue;
    console.log(JSON.stringify({ i, last: cstr(m, m.u32(st + 8)), yob: m.u16(st + 0x12), club: cstr(m, cl + 4, 50), ca: m.s16(pr + 5), pa: m.s16(pr + 7) }));
  }
  break;
}
