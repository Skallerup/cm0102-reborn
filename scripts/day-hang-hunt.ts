// Continue-hæng (ContinueAbandoned "+23 %, daily"): spil dag for dag og log dage/trin, der tager lang tid.
//   LOAD=gem.json.gz END=… (et gemt spil, fx en spillers skygem) eller WORLD=public/data/world.json CLUB=Arsenal END=2027-02-05 SEED=1 MODE=authentic npx tsx scripts/day-hang-hunt.ts
// Hænger en dag: kør med `node --import tsx --report-on-signal scripts/day-hang-hunt.ts` og send SIGUSR2 – rapporten har JS-stakken.
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { runUntil } from '../src/game/sim';
import { gs, setGame } from '../src/game/state';
import { deserializeState } from '../src/game/snapshot';
import { upgradeLoaded, ensureAllNumbers, repairOldMarket, repairStaleOffers, repairFakePlayers } from '../src/game/save';
import { SLICE_STATS } from '../src/game/dayProgress';

let w: WorldData | undefined;
const world = () => (w ??= JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world.json', 'utf8')) as WorldData);
const eng = () => world().nations.findIndex((x) => x.name === 'England');
const user = () => world().clubs.find((c) => c[1] === (process.env.CLUB ?? 'Arsenal'))![0];
if (process.env.LOAD) {
  // LOAD=<gem.json.gz>: start fra et gemt spil (som save.ts loadGame – samme reparationer som day-times.ts)
  setGame(await deserializeState(new Blob([readFileSync(process.env.LOAD)]))); upgradeLoaded(); ensureAllNumbers();
  repairOldMarket(); repairStaleOffers(); repairFakePlayers();
} else createGame(world(), { managerName: 'Hang', managerNation: eng(), clubId: user(), activeNations: [eng()], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: (process.env.MODE ?? 'authentic') as 'authentic' });
// vagthund: trinet (SLICE_STATS.phase) hvert 20. s, når en dag hænger (kun når dagen giver plads – sliceMs)
let dayStart = performance.now();
setInterval(() => { const s = (performance.now() - dayStart) / 1000; if (s > 20) console.log(`  ${gs().date} ${Math.round(s)} s i dagen, trin ${SLICE_STATS.phase}`); }, 20_000).unref();
const end = process.env.END ?? '2027-02-05';
const tAll = performance.now();
while (gs().date < end) {
  const t = performance.now(); dayStart = t;
  SLICE_STATS.maxMs = 0;
  await runUntil({ maxDays: 1, autoPlay: true, sliceMs: 20 });
  const ms = performance.now() - t;
  const line = `${gs().date} ${Math.round(ms)} ms (længste trin ${Math.round(SLICE_STATS.maxMs)} ms: ${SLICE_STATS.maxAt})`;
  if (ms > +(process.env.SLOW ?? 4000) || gs().date.endsWith('-01')) console.log(line);
}
console.log(`færdig ${Math.round((performance.now() - tAll) / 1000)} s`);
