// dq-05f: oraklets spillerpladser 14/7 (spilstartens 0x83b6e0-gennemløb) pr. klub fra en optagelse med 0x83f3a0-hukommelse (hull0714.fnt):
// første 0x83f3a0-kald pr. klub → pladserne (slotSummary) i +0x23-rækkefølge.  npx tsx scripts/dq05f-slots0714.ts <fnt> > fil
import { readCalls, cstr } from './fntrace/fnt';
import { slotSummary } from '../src/game/cmShortlistGame';
const seen = new Set<number>();
for (const c of readCalls(process.argv[2], { fns: new Set([0x83f3a0]), to: '2001-07-14' })) {
  if (c.adr !== 0x83f3a0 || !c.mem || c.depth !== 0) continue;
  const cl = c.args[1] >>> 0; if (seen.has(cl)) continue; seen.add(cl);
  const m = c.mem, slm = m.u32(m.u32(0xde1f54) + 0x856), CL = m.u32(0xae23b4), S = m.u32(0xae23bc);
  const base = m.u32(m.u32(slm + 0xdc) + 9 * ((cl - CL) / 0x245));
  const sum = slotSummary(m, base, (h) => (h > -1 ? cstr(m, m.u32(S + 0x6e * h + 8)).replace(/ /g, '_') : String(h)));
  console.log(`${cstr(m, cl + 4, 50)} = ${sum}`);
}
