// én persons poster på [[0xae1050]+0x34], kontrakt og beslutningsdatoer dag for dag i oraklet
import { readDaySnapIndex, loadDaySnap, DEFAULT_DAYSNAP } from './oracle-days';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const [ids, from, to] = [process.argv[2].split(',').map(Number), process.argv[3], process.argv[4]];
for (const e of ix.snaps) {
  if (e.iso < from || e.iso > to) continue;
  const O = loadDaySnap(ix, e);
  const cm = O.u32(0xae1050), L = O.u32(cm + 0x34);
  for (const id of ids) {
    const ri = O.s32(O.u32(0xae2d0c) + 79 * id);
    const con = ri >= 0 ? (O.u32(cm) + 80 * ri) >>> 0 : 0;
    let s = `${e.iso} ${id} kontrakt cl${con ? O.s32(con + 4) : '-'} udl ${con ? O.s16(con + 0x2d) + '/' + O.s16(con + 0x2f) : '-'} r8=${O.u8(O.u32(0xae2d0c) + 79 * id + 8)} |`;
    for (let n = L ? O.u32(L + 2) : 0; n; n = O.u32(n + 6)) {
      const d = O.u32(n);
      if (O.s32(d) !== id) continue;
      s += ` ${O.s32(d + 0x59) === -1 ? 'C' : 'T' + O.s32(d + 0x59)}/cl${O.s32(d + 4)}/st${O.u8(d + 0x50)}/dt${O.s16(d + 0x51)}/løn${O.s32(d + 8)}`;
    }
    s += ' | dec';
    for (let i = O.s32(cm + 0x18), arr = O.u32(cm + 0xc); i < O.s32(cm + 0x14); i++) { const ea = arr + 0xe * i; if (O.s32(ea) === id) s += ` ${O.s16(ea + 4)}/${O.u8(ea + 0xc)}/t${O.u8(ea + 0xd)}`; }
    console.log(s);
  }
}
