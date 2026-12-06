// Hukommelse pr. dagstrin i hovedtråden som en telefon (ui/dayRunner.ts runMain: sliceMs 40, releaseDayMem efter hver dag, evt. telefonens gem).
// Pr. trin (dayStep/dayProg-fase): højeste levende heap efter en GC (v8.GCProfiler pr. trin – også GC'er midt i et synkront kald), højeste heap
// før en GC og (levende = kun efter fuld mark-compact) ArrayBuffer-lagrene (SparseMem-sider) ved trinnets slut.
//   node --expose-gc --import tsx scripts/day-mem-steps.ts <gem.bin> [dage=3]   (SAVE=1: telefonens autosave efter hver dag – serializeState)
import { readFileSync } from 'node:fs';
import { GCProfiler } from 'node:v8';
import { deserializeState, serializeState } from '../src/game/snapshot';
import { gs, setGame } from '../src/game/state';
import { runUntil } from '../src/game/sim';
import { addDays } from '../src/game/dates';
import { releaseDayMem } from '../src/game/dayMem';
import { DAY_PROGRESS, SLICE_STATS } from '../src/game/dayProgress';
import { upgradeLoaded, ensureAllNumbers } from '../src/game/save';

const [file, daysS = '3'] = process.argv.slice(2);
const MB = (n: number) => Math.round(n / 1048576);
const gc = () => (globalThis as { gc?: () => void }).gc?.();
setGame(await deserializeState(new Blob([readFileSync(file)]))); upgradeLoaded(); ensureAllNumbers();
gc();
console.log(`indlæst ${gs().date} levende ${MB(process.memoryUsage().heapUsed)} MB ab ${MB(process.memoryUsage().arrayBuffers)} MB`);
type Row = { live: number; pre: number; ab: number; ms: number; n: number };
const rows = new Map<string, Row>();
let phase = 'start', tPh = performance.now(), prof = new GCProfiler();
const close = () => {
  const st = prof.stop();
  let r = rows.get(phase); if (!r) rows.set(phase, r = { live: 0, pre: 0, ab: 0, ms: 0, n: 0 });
  r.ms += performance.now() - tPh;
  for (const e of st?.statistics ?? []) { r.n++; if (/Mark/.test(String(e.gcType))) r.live = Math.max(r.live, e.afterGC.heapStatistics.usedHeapSize); r.pre = Math.max(r.pre, e.beforeGC.heapStatistics.usedHeapSize); }
  r.ab = Math.max(r.ab, process.memoryUsage().arrayBuffers);
};
// GCK=n: fuld GC ved hvert trinskift (tæller i det gamle trin) og ved hvert n'te fremskridtskald – deterministisk levende top (uden flydende affald)
const GCK = +(process.env.GCK ?? 0); let gck = 0;
const flip = (ph: string) => { if (ph === phase) return; if (GCK) gc(); close(); phase = ph; tPh = performance.now(); prof = new GCProfiler(); prof.start(); };
DAY_PROGRESS.step = (s) => flip(s);
DAY_PROGRESS.cb = (_f, ph) => { if (ph) flip(`${SLICE_STATS.phase}>${ph}`); if (GCK && ++gck % GCK === 0) gc(); };
for (let d = 0; d < +daysS; d++) {
  const date = gs().date;
  gc(); console.log(`dagens start ${date}: levende ${MB(process.memoryUsage().heapUsed)} MB ab ${MB(process.memoryUsage().arrayBuffers)} MB`);
  rows.clear(); phase = 'start'; tPh = performance.now(); prof = new GCProfiler(); prof.start();
  const t0 = performance.now();
  await runUntil({ untilDate: addDays(gs().date, 1), autoPlay: true, sliceMs: 40, afterDay: async () => {
    flip('afterDay.release'); releaseDayMem(gs());
    if (process.env.SAVE) { flip('afterDay.save'); await serializeState(gs(), true); }
    flip('end');
  } });
  close();
  let topLive = 0;
  for (const r of rows.values()) topLive = Math.max(topLive, r.live);
  console.log(`\n${date} → ${gs().date}: ${Math.round(performance.now() - t0)} ms, levende top ${MB(topLive)} MB`);
  const top = [...rows].filter(([, r]) => r.n || r.ms > 300).sort((a, b) => b[1].live - a[1].live).slice(0, +(process.env.TOP ?? 12));
  for (const [k, r] of top) console.log(`  ${k.slice(0, 34).padEnd(34)} levende ${String(MB(r.live)).padStart(5)}  før-GC ${String(MB(r.pre)).padStart(5)}  ab ${String(MB(r.ab)).padStart(4)}  ${r.n} GC  ${Math.round(r.ms)} ms`);
}
// SNAP=fil: heap-snapshot efter dagene (hvad holder hukommelsen mellem to dage?) – node scripts/heap-summary.mjs fil
if (process.env.FH) { const x = await import('../src/game/cmGen/x86'); console.log('FASTHOST.m', !!x.FASTHOST.m, 'f', x.FASTHOST.f.size); if (process.env.FH === '2') x.FASTHOST.m = null; }
// HOLD=1: hvilke eksporterede modulobjekter peger på en SparseMem (direkte eller ét led nede)?
if (process.env.HOLD) {
  const { SparseMem } = await import('../src/game/cmMem');
  const { readdirSync } = await import('node:fs');
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.ts') ? [`${d}/${e.name}`] : []);
  for (const f of walk('src/game')) {
    let mod: Record<string, unknown>; try { mod = await import(`../${f}`); } catch { continue; }
    for (const [k, v] of Object.entries(mod)) {
      if (!v || typeof v !== 'object') continue;
      for (const [k2, v2] of Object.entries(v as Record<string, unknown>)) {
        if (v2 instanceof SparseMem) console.log('HOLD', f, k, k2);
        else if (v2 && typeof v2 === 'object') for (const [k3, v3] of Object.entries(v2 as Record<string, unknown>)) if (v3 instanceof SparseMem) console.log('HOLD', f, k, k2, k3);
      }
    }
  }
}
if (process.env.SNAP) { gc(); console.log(`slut ${gs().date}: levende ${MB(process.memoryUsage().heapUsed)} MB ab ${MB(process.memoryUsage().arrayBuffers)} MB`); (await import('node:v8')).writeHeapSnapshot(process.env.SNAP); }
process.exit(0);
