// fnreplay-hjælper: hvem kalder funktionen (returadresser) pr. dato – og kaldene, hvis adapterrække indeholder --grep
//   npx tsx scripts/fntrace/callers.ts <fil.fnt> <adr> [--grep tekst]
import { readCalls } from './fnt';
import { ADAPTERS } from './adapters';
const [file, fnHex] = process.argv.slice(2);
const gi = process.argv.indexOf('--grep'), grep = gi > 0 ? process.argv[gi + 1] : '';
const adr = parseInt(fnHex, 16), hex = (a: number) => `0x${(a >>> 0).toString(16)}`;
const all = new Map<string, number>(), hit: string[] = [];
for (const c of readCalls(file, { fns: new Set([adr]) })) {
  if (c.adr !== adr) continue;
  const k = `${c.iso} ${hex(c.ret)} d${c.depth}`;
  all.set(k, (all.get(k) ?? 0) + 1);
  if (grep && hit.length < 40 && c.mem) {
    const r = ADAPTERS[adr]?.oracle(c, c.mem, null);
    if (r && `${r.key} ${r.val}`.includes(grep)) hit.push(`#${c.seq} ${c.iso} fra ${hex(c.ret)} d${c.depth} a=[${c.args.slice(0, 4).map(hex).join(' ')}] ${r.key} = ${r.val}`);
  }
}
for (const [k, v] of [...all].sort()) console.log(`${k}: ${v}`);
for (const h of hit) console.log(h);
