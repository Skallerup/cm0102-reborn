// dq-21b (8/12): oraklets trupplan 0x83cb40 for engelske klubber fra en fntrace-optagelse (fns 83cb40,844540,8c16b0 mem 83cb40),
// samme kolonner som dq21b-plan-ours.ts: [dato, klub, div, daily, first, +4 før, åbne bud, forbi porten, fritstillinger, -1].
//   npx tsx scripts/dq21b-plan-oracle.ts ~/cm0102-engine/oracle/fntrace/dq21b-s1.fnt > o1.jsonl
import { readCalls, cstr } from './fntrace/fnt';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
for (const c of readCalls(process.argv[2], { fns: new Set([0x83cb40, 0x844540, 0x8c16b0]) })) {
  if (c.adr !== 0x83cb40 || !c.mem) continue;
  const m = c.mem, [entry, cl, a3, a4] = c.args;
  const nat = m.u32(cl + 0x53);
  if (!nat || cstr(m, nat + 4) !== 'England') continue;
  const dv = m.u32(cl + 0x57), div = TIER[dv ? cstr(m, dv + 4) : ''] ?? 'NL';
  const st = m.u8(entry + 4), first = a4 || m.u8(m.u32(entry) + 0x23) === 0xff ? 1 : 0;
  const k = c.kids.find((x) => x.adr === 0x844540);
  const open = k ? (k.eax & 0xff ? 1 : 0) : -1;
  let after = st;
  for (const [a, b] of c.writes ?? []) if (entry + 4 >= a && entry + 4 < a + b.length) after = b[entry + 4 - a];
  const ran = after === 1 && !(open === 1 && st === 2) ? 1 : 0;
  const rel = c.kids.filter((x) => x.adr === 0x8c16b0).length;
  console.log(JSON.stringify([c.iso, cstr(m, cl + 4, 50), div, a3 ? 1 : 0, first, st, open, ran, rel, -1]));
}
