// fnreplay-hjælper: læs oraklets hukommelse ved indgangen til ét optaget kald
//   npx tsx scripts/fntrace/peek.ts <fil.fnt> <adr> <seq> <udtryk …>
// udtryk: u32:<adr>, s16:<adr>, u8:<adr>; adr kan være a0/a1/… (argumenterne), ecx, tal (hex) og kæder med +off og * (læs u32), fx
//   'u32:a1+57*' = u32(u32(a1+0x57)),  's16:a1+80',  'tab:adadfc*,a1+57**' = u32(u32(0xadadfc) + 4·u32(u32(a1+0x57)))
import { readCalls } from './fnt';
const [file, fnHex, seqS, ...ex] = process.argv.slice(2);
const adr = parseInt(fnHex, 16), seq = +seqS, hex = (a: number) => `0x${(a >>> 0).toString(16)}`;
for (const c of readCalls(file, { fns: new Set([adr]) })) {
  if (c.adr !== adr || c.seq !== seq) continue;
  const m = c.mem!;
  const val = (t: string): number => {
    let v = 0;
    for (const tok of t.match(/[+]?[^+*]+|\*/g) ?? []) {
      if (tok === '*') { v = m.u32(v >>> 0); continue; }
      const s = tok.replace(/^\+/, '');
      const x = /^a\d$/.test(s) ? c.args[+s[1]] >>> 0 : s === 'ecx' ? c.ecx >>> 0 : parseInt(s, 16);
      v = (v + x) >>> 0;
    }
    return v;
  };
  console.log(`${hex(adr)} #${seq} ${c.iso} memExact=${c.memExact}`);
  for (const e of ex) {
    const [ty, t] = e.includes(':') ? e.split(':') : ['u32', e];
    // tab:<tabel>,<indeks> = u32(tabel + 4·indeks)
    const a = ty === 'tab' ? (val(t.split(',')[0]) + 4 * val(t.split(',')[1])) >>> 0 : val(t);
    const v = ty === 's16' ? m.s16(a) : ty === 'u8' ? m.u8(a) : ty === 'a' ? a : m.u32(a);
    console.log(`  ${e} [${hex(a)}] = ${hex(v)} (${v | 0})`);
  }
  break;
}
process.exit(0);
