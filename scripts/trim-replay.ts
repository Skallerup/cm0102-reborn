// 0x524d70 (database_trim_staff_tables, størrelse 2) med originalens egne tilfældige tal: afspiller oraklets rand(k)-svar (0x90cfc0 inden i
// 0x524d70, optaget med scripts/fntrace/record.sh … fns=524d70) i trim2 og kontrollerer, at vi trækker samme k i samme rækkefølge.
//   CM_DBSIZE=2 CM_TRIM_CHECK=1 [ORACLE_KEEP=<dagsbillede-mappe>] npx tsx scripts/trim-replay.ts <fil.fnt> <Data-mappe> <ud.json> 2001
// Kun en måling: spillernes world-filer bygges aldrig sådan (ud.json må ikke ligge i public/data).
import { readCalls } from './fntrace/fnt';
import { resolve, dirname } from 'path';

const [fnt, ...rest] = process.argv.slice(2);
if (process.env.CM_DBSIZE !== '2' || !process.env.CM_TRIM_CHECK) throw new Error('kræver CM_DBSIZE=2 CM_TRIM_CHECK=1');
if (resolve(dirname(rest[1] ?? '')) === resolve('public/data')) throw new Error('ikke i public/data');
let call;
for (const c of readCalls(fnt, { fns: new Set([0x524d70]) })) if (c.adr === 0x524d70) { call = c; break; }
if (!call) throw new Error(`${fnt}: intet kald af 0x524d70`);
// kun løkkens træk (personløkken 0x52532b–0x52595b); kaldene 0x527xxx (børn) og reserveposterne efter løkken (0x526xxx) springes over
const LOOP = new Set([0x5254e3, 0x52554c, 0x5255bd, 0x525649, 0x5258fe, 0x52593e, 0x52598a, 0x5259ac, 0x5259ca]);
const R = call.rands.filter((x) => LOOP.has(x.ret));
const hist: Record<string, number> = {};
for (const x of R) { const k = `${x.ret.toString(16)}:${x.n}`; hist[k] = (hist[k] ?? 0) + 1; }
console.log(`oraklet: ${call.rands.length} rand-kald i 0x524d70, ${R.length} i løkken (retur:k → antal)`, JSON.stringify(hist));
let p = 0, bad = -1, prevI = -1;
(globalThis as { __trimReplay?: (k: number, i: number) => number }).__trimReplay = (k: number, i: number) => {
  const x = R[p];
  if (process.env.TRIM_SEQ && p < +process.env.TRIM_SEQ) console.log(`træk ${p}: vi ${k} (person ${i}), oraklet ${x?.n}:${x?.r} (${x?.ret.toString(16)})`);
  if (!x || x.n !== k) { if (bad < 0) { bad = p; console.log(`AFVIGER ved træk ${p} (person ${i}, forrige træk person ${prevI}): vi rand(${k}), oraklet ${x ? `rand(${x.n}) fra ${x.ret.toString(16)}` : 'ingen flere'}`); } p++; return 1; }
  p++; prevI = i; return x.r;
};
process.argv = [process.argv[0], 'build-cm-data.mts', ...rest];
await import('./build-cm-data.mts');
const out = (globalThis as { __trimReplayOut?: { kept: number } }).__trimReplayOut;
console.log(`TRIM_REPLAY: ${p} træk brugt af ${R.length} (løkken), første afvigelse ${bad < 0 ? 'ingen' : bad}`, JSON.stringify(out));
