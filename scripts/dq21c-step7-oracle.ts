// dq-21c (8/12): oraklets trin 7 (0x83da02) pr. spiller for én klub i trupplanen 0x83cb40 – børnene 0x6e86d0 (kind, V → eax),
// 0x8c5cf0/0x8c5e40/0x8c1870 (forhandlinger/fri-listen) og 0x8c16b0 (fritstilling). Optagelse: fns 83cb40,6e86d0,8c5cf0,8c5e40,8c1870,8c16b0 mem 83cb40.
//   npx tsx scripts/dq21c-step7-oracle.ts ~/cm0102-engine/oracle/fntrace/dq21c-s1.fnt "Leigh RMI"
import { readCalls, cstr } from './fntrace/fnt';
const want = process.argv[3] ?? 'Leigh RMI';
const FN = new Set([0x83cb40, 0x6e86d0, 0x8c5cf0, 0x8c5e40, 0x8c1870, 0x8c16b0]);
for (const c of readCalls(process.argv[2], { fns: FN })) {
  if (c.adr !== 0x83cb40 || !c.mem) continue;
  const m = c.mem, cl = c.args[1];
  if (cstr(m, cl + 4, 50) !== want) continue;
  const S = m.u32(0xae23bc), K = m.u32(m.u32(0xae1050)), rows = m.u32(0xae2d0c);
  console.log(c.iso, want, 'kids', c.kids.length, 'a3', c.args[2], 'a4', c.args[3]);
  const i0 = c.kids.findIndex((k) => k.adr === 0x8c1870);
  for (const k of c.kids.slice(Math.max(0, i0))) {
    if (k.adr === 0x6e86d0 && !(k.args[3] === 1 && k.args[4])) continue;
    const st = k.adr === 0x6e86d0 ? k.args[1] : k.args[0], id = st >= S ? (st - S) / 0x6e : -1;
    let x = '';
    if (id >= 0 && Number.isInteger(id)) { const hi = m.s32(rows + 79 * id), kk = K + 80 * hi; x = `${cstr(m, m.u32(st + 4), 30)} ${cstr(m, m.u32(st + 8), 30)} age ${m.u8(st + 0x18)} val ${m.s32(st + 0x52)} type ${m.u8(kk + 0x35) & 0x3f} wage ${m.s32(kk + 0xc)}`; }
    console.log(' ', k.adr.toString(16), 'id', id, 'args', k.adr === 0x6e86d0 ? `kind ${k.args[3]} V ${k.args[4] << 16 >> 16}` : '', 'eax', k.eax << 16 >> 16, x);
  }
}
