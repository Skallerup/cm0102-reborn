// dq-05g: oraklets CA/PA/fødselsår (pr +5/+7, staff +0x12) for én klubs trup ved første 0x83cb40-kald 14/7 (fra 0x6e2f20's a1/a2).
import { readCalls, cstr } from './fntrace/fnt';
const cn = process.argv[3] ?? 'Kidderminster Harriers'; const seen = new Set<number>();
for (const c of readCalls(process.argv[2], { fns: new Set([0x83cb40, 0x6e2000, 0x6e2f20]), to: '2001-07-14' })) {
  if (c.adr !== 0x6e2f20 || c.parent?.parent?.adr !== 0x83cb40 || !c.parent.parent.mem) continue;
  const m = c.parent.parent.mem; if (cstr(m, (c.args[5] >>> 0) + 4, 50) !== cn) continue;
  const st = c.args[0] >>> 0, pr = c.args[1] >>> 0; if (seen.has(st)) continue; seen.add(st);
  console.log(cstr(m, m.u32(st + 8)), (st - m.u32(0xae23bc)) / 0x6e, 'ca', m.s16(pr + 5), 'pa', m.s16(pr + 7), 'yob', m.u16(st + 0x12));
}
