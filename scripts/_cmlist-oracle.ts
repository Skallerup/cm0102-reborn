// oraklets kontrakttilbudsliste [[0xae1050]+0x34] pr. dag: personer med både CM-egne (+0x59 = −1) og TRANSFER_MANAGER-poster
import { readDaySnapIndex, loadDaySnap, DEFAULT_DAYSNAP } from './oracle-days';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const want = process.argv.slice(2);
const tot: Record<string, number> = {};
for (const e of ix.snaps) {
  if (want.length && !want.includes(e.iso)) continue;
  const O = loadDaySnap(ix, e);
  const cm = O.u32(0xae1050), L = O.u32(cm + 0x34);
  if (!L) { console.log(e.iso, 'tom'); continue; }
  const by = new Map<number, { cl: number; idx: number; st: number; ty: number; job: number; act: number }[]>();
  for (let n = O.u32(L + 2), k = 0; n && k < 100000; n = O.u32(n + 6), k++) {
    const d = O.u32(n);
    const id = O.s32(d);
    (by.get(id) ?? by.set(id, []).get(id)!).push({ cl: O.s32(d + 4), idx: O.s32(d + 0x59), st: O.u8(d + 0x50), ty: O.u8(d + 0x35) & 0x3f, job: O.u8(d + 0x61), act: O.u8(d + 0x62) });
  }
  let n = 0, own = 0, mix = 0, mixAg = 0, mixPend = 0; const ex: string[] = [];
  for (const [id, es] of by) {
    n += es.length;
    const c = es.filter((x) => x.idx === -1), t = es.filter((x) => x.idx !== -1);
    if (c.length) own++;
    if (c.length && t.length) {
      mix++;
      if (t.some((x) => x.st === 2)) mixAg++;
      if (t.some((x) => x.st === 0)) mixPend++;
      if (ex.length < 6) ex.push(`${id}:[${es.map((x) => `${x.idx === -1 ? 'C' : 'T' + x.idx}/cl${x.cl}/st${x.st}/ty${x.ty}/j${x.job}/a${x.act}`).join(' ')}]`);
    }
  }
  console.log(e.iso, `poster ${n} personer ${by.size} medCM ${own} blandet ${mix} (TM aftalt ${mixAg}, TM ventende ${mixPend})`, ex.join(' '));
}
