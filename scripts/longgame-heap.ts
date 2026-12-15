// Ønskelistetrinnets tid/heap i et langt spil (iOS ContinueInterrupted): AT=<dato> (snapshot via scripts/lib/snapshot.ts), DAYS=<antal dage>.
// Kør: node --expose-gc --import tsx scripts/longgame-heap.ts   (AT=2026-07-14 = spilstart)
import { startTrack, report } from './abtrack';
import { readWorld } from './lib/world';
import { loadOrCreate } from './lib/snapshot';
import { runUntil } from '../src/game/sim';
import { gs } from '../src/game/state';
import { releaseDayMem } from '../src/game/dayMem';
import { DAY_PROGRESS } from '../src/game/dayProgress';
const file = 'public/data/world.json';
const world = readWorld(file);
const eng = world.nations.findIndex((x) => x.name === 'England');
const user = world.clubs.find((c) => c[3] === eng)![0];
const at = process.env.AT ?? '2029-04-25', days = +(process.env.DAYS ?? 10);
loadOrCreate({ world, worldFile: file, club: user, date: at, seed: 11, managerName: 'Soak', mode: 'authentic' });
const mb = (n: number) => Math.round(n / 1048576);
const gc = () => (globalThis as { gc?: () => void }).gc?.();
const g = gs();
if (process.env.ABTRACK) startTrack();
console.log(`${g.date}: players ${Object.keys(g.players).length}, news ${g.news.length}, offers ${g.offers.length}`);
let tT = 0, hT = 0, peak = 0;
const phMax: Record<string, number> = {};
DAY_PROGRESS.step = (n) => { if (process.env.LIVE) gc(); const mu = process.memoryUsage(); const h = mu.heapUsed; phMax['step:' + n] = Math.max(phMax['step:' + n] ?? 0, h); if (process.env.LIVE) console.log('  ' + n, mb(h), 'ab', mb(mu.arrayBuffers)); };
DAY_PROGRESS.cb = (f, ph) => {
  const h = process.memoryUsage().heapUsed; if (h > peak) peak = h; phMax[ph] = Math.max(phMax[ph] ?? 0, h);
  if (ph === 'transfers' && f < 0.22) { tT = performance.now(); hT = h; }
  else if (f >= 0.23 && f < 0.24 && tT) { console.log(`  ønskeliste-trin ${Math.round(performance.now() - tT)} ms, heap ${mb(hT)} -> ${mb(h)} MB`); tT = 0; }
};
const end = new Date(Date.parse(g.date) + days * 864e5).toISOString().slice(0, 10);
gc(); console.log('start ab', mb(process.memoryUsage().arrayBuffers), 'ext', mb(process.memoryUsage().external)); const h0 = process.memoryUsage().heapUsed; const t0 = performance.now();
while (gs().date < end) {
  const d = gs().date;
  await runUntil({ maxDays: 1, minOneDay: true, autoPlay: true, sliceMs: 40 });
  if (process.env.RELEASE) releaseDayMem(gs());
  gc(); await new Promise((r) => setTimeout(r, 30)); gc(); const mu = process.memoryUsage(); console.log(`${d} heap ${mb(mu.heapUsed)} MB (peak ${mb(peak)}) ab ${mb(mu.arrayBuffers)} rss ${mb(mu.rss)}`); peak = 0;
}
if (process.env.HASH) { const { createHash } = await import('node:crypto'); const h = createHash('sha1'), G = gs(); for (const p of Object.values(G.players)) h.update(JSON.stringify(p)); h.update(JSON.stringify([G.news, G.offers, G.cmPlan])); console.log('state-sha', h.digest('hex').slice(0, 16)); }
if (process.env.ABTRACK) report();
if (process.env.HEAPSNAP) { gc(); console.log('snap', (await import('node:v8')).writeHeapSnapshot(process.env.HEAPSNAP)); }
console.log('peak pr. trin MB', JSON.stringify(Object.fromEntries(Object.entries(phMax).map(([k, v]) => [k, mb(v)]))));
console.log(`ialt ${Math.round(performance.now() - t0)} ms, heap ${mb(h0)} -> ${mb(process.memoryUsage().heapUsed)} MB`);
