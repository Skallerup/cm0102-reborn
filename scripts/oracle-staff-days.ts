// Oraklets stabsjobmarked dag for dag (dagsbillederne): ikke-spillere (staff +0x61 = 0), hvis klub +0x39 eller job +0x3d skifter fra dagen før.
//   npx tsx scripts/oracle-staff-days.ts [fra=2001-07-14] [til=2001-09-30]   (s1-3.9.60-e1: første skift 20/7-01, derefter 1–8 pr. dag)
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const from = process.argv[2] ?? '2001-07-14', to = process.argv[3] ?? '2001-09-30';
let prev: Map<number, string> | null = null;
for (const e of ix.snaps.filter((s) => s.iso >= from && s.iso <= to)) {
  const O = loadDaySnap(ix, e); const n = O.s32(0xae2364), sb = O.u32(0xae23bc);
  const cur = new Map<number, string>(); let np = 0;
  for (let id = 0; id < n; id++) { const st = sb + 0x6e * id; if (O.u32(st + 0x61)) continue; np++; cur.set(O.u32(st), `${O.u32(st + 0x39)}|${O.u8(st + 0x3d)}`); }
  if (prev) { let ch = 0, nw = 0; const ex: string[] = []; for (const [k, v] of cur) { const p = prev.get(k); if (p === undefined) nw++; else if (p !== v) { ch++; if (ex.length < 4) ex.push(`${k}:${p}->${v}`); } } console.log(e.iso, 'np', np, 'skift', ch, 'nye', nw, ex.join(' ')); }
  prev = cur;
}
