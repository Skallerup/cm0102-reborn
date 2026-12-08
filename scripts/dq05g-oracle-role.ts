// dq-05g: oraklets 0x6e2f20 (i 0x6e2000 fra 0x83cb40) og børnene 0x6e86d0 pr. (spiller, maske) 14/7 for én klub – samme format som dq05g-role0714.mts.
//   npx tsx scripts/dq05g-oracle-role.ts <fnt> "Kidderminster Harriers" [--raw]
import { readCalls, cstr } from './fntrace/fnt';
const [file, cn] = [process.argv[2], process.argv[3] ?? 'Kidderminster Harriers'];
const raw = process.argv.includes('--raw');
let first: unknown = null;
let club = -1, mem: NonNullable<ReturnType<typeof readCalls> extends Iterable<infer C> ? C : never>['mem'] = null;
const hx = (x: number) => (x >>> 0).toString(16);
for (const c of readCalls(file, { fns: new Set([0x83cb40, 0x6e2000, 0x6e2f20, 0x6e86d0]), to: '2001-07-14' })) {
  if (c.adr === 0x83cb40 && c.mem) mem = c.mem;
  if (c.adr !== 0x6e2f20 || !mem) continue;
  const m = mem, S = m.u32(0xae23bc);
  if (club < 0) {
    // klubben: det argument, der peger ind i klubtabellen med navnet cn
    const CL = m.u32(0xae23b4);
    for (const a of c.args) { const v = a >>> 0; if (v >= CL && (v - CL) % 0x245 === 0 && cstr(m, v + 4, 50) === cn) club = v; }
    if (club < 0) continue;
  }
  if (!c.args.some((a) => a >>> 0 === club)) continue;
  const pl = c.parent?.parent; if (c.parent?.adr !== 0x6e2000 || pl?.adr !== 0x83cb40) continue;
  if (first === null) first = pl; else if (pl !== first) continue;
  const st = c.args[0] >>> 0, id = (st - S) / 0x6e;
  const name = Number.isInteger(id) ? cstr(m, m.u32(st + 8)) : '?';
  if (raw) console.log('A', c.args.map(hx).join(' '));
  console.log(`R ${name}#${id} m=${hx(c.args[3] & 0xffff)} f=${hx(c.args[4])} ret=${c.eax | 0}`);
  for (const k of c.kids) if (k.adr === 0x6e86d0) console.log(`  J ${((k.args[1] >>> 0) - S) / 0x6e} mg=${((k.args[0] >>> 0) - S) / 0x6e} k=${k.args[3]} h=${k.args[4] | 0} ret=${(k.eax << 16) >> 16} args=${k.args.slice(0, 5).map(hx).join(',')}`);
}
