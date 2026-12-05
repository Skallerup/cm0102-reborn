// fnreplay-hjælper: personposten (0x6e) og ikke-spillerposten (+0x69 → 0x25 bytes) for argumenterne i ét optaget kald
//   npx tsx scripts/fntrace/dumprec.ts <fil.fnt> <adr> <seq> [argnr …]
import { readCalls } from './fnt';
const [file, fnHex, seqS, ...an] = process.argv.slice(2);
const adr = parseInt(fnHex, 16), seq = +seqS;
const hx = (b: number[]) => b.map((x) => x.toString(16).padStart(2, '0')).join(' ');
for (const c of readCalls(file, { fns: new Set([adr]) })) {
  if (c.adr !== adr || c.seq !== seq) continue;
  const m = c.mem!;
  for (const a of (an.length ? an : ['0']).map(Number)) {
    const st = c.args[a] >>> 0;
    const rec = Array.from({ length: 0x6e }, (_, i) => m.u8(st + i));
    console.log(`arg${a} 0x${st.toString(16)}`);
    for (let i = 0; i < 0x6e; i += 16) console.log(`  +${i.toString(16).padStart(2, '0')} ${hx(rec.slice(i, i + 16))}`);
    const np = m.u32(st + 0x69);
    if (np) { const r = Array.from({ length: 0x25 }, (_, i) => m.u8(np + i)); console.log(`  np 0x${np.toString(16)}: ${hx(r)}`); }
  }
  break;
}
process.exit(0);
