// (6/12) Allokeringsprofil over N dage (V8 sampling heap profiler, også objekter som GC har samlet op): hvilke funktioner allokerer mest.
//   npx tsx scripts/alloc-prof.ts <gem> [dage=3] [ud.json]   → top 40 funktioner (selv-allokering) + top 25 inkl. kaldte
//   MINOR=0: uden objekter, som den lille GC samler op (= det, der når den gamle generation og bestemmer toppen)
import { readFileSync, writeFileSync } from 'node:fs';
import { Session } from 'node:inspector/promises';
import { deserializeState } from '../src/game/snapshot';
import { gs, setGame } from '../src/game/state';
import { runUntil } from '../src/game/sim';
import { addDays } from '../src/game/dates';
import { releaseDayMem } from '../src/game/dayMem';

const [file, daysS = '3', out] = process.argv.slice(2);
setGame(await deserializeState(new Blob([readFileSync(file)])));
const s = new Session(); s.connect();
await s.post('HeapProfiler.enable');
await s.post('HeapProfiler.startSampling', { samplingInterval: 64 * 1024, includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: process.env.MINOR !== '0' } as never);
for (let d = 0; d < Number(daysS); d++) {
  const t = performance.now();
  await runUntil({ untilDate: addDays(gs().date, 1), autoPlay: true, sliceMs: 40, afterDay: async () => releaseDayMem(gs()) });
  console.log(gs().date, Math.round(performance.now() - t), 'ms');
}
const { profile } = (await s.post('HeapProfiler.stopSampling')) as { profile: { head: Node } };
type Node = { callFrame: { functionName: string; url: string; lineNumber: number; columnNumber: number }; selfSize: number; children: Node[] };
if (out) writeFileSync(out, JSON.stringify(profile));
const self = new Map<string, number>(), tot = new Map<string, number>();
const key = (n: Node) => `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.replace(/.*\/src\//, '')}:${n.callFrame.lineNumber + 1}:${n.callFrame.columnNumber}`;
function walk(n: Node, stack: Set<string>): number {
  let sum = n.selfSize; const k = key(n);
  self.set(k, (self.get(k) ?? 0) + n.selfSize);
  const had = stack.has(k); stack.add(k);
  for (const c of n.children) sum += walk(c, stack);
  if (!had) { stack.delete(k); tot.set(k, (tot.get(k) ?? 0) + sum); }
  return sum;
}
const all = walk(profile.head, new Set());
const MB = (x: number) => (x / 1048576).toFixed(0).padStart(6);
console.log(`i alt ${MB(all)} MB allokeret`);
console.log('--- selv'); for (const [k, v] of [...self].sort((a, b) => b[1] - a[1]).slice(0, 40)) console.log(MB(v), k);
console.log('--- inkl.'); for (const [k, v] of [...tot].sort((a, b) => b[1] - a[1]).slice(0, 25)) console.log(MB(v), k);
