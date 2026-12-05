// tr-pool: vores kontraktudløbsdage (klubspillere) i k7-pool-flow's snapshot (SNAPTO), samme opdeling som k7-expiry-dist.ts.
//   CM_SEED=1 WORLD=<world-dbs2> DATE=2002-06-30 npx tsx scripts/k7-expiry-dist-ours.ts   (kræver at snapshot'et findes – kører ellers spillet frem)
import { readFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { loadOrCreate } from './lib/snapshot';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const date = process.env.DATE ?? '2002-06-30';
const g = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', date, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'pool-flow-job', advance: () => { throw new Error('intet snapshot'); } });
void continueGame; void quickPlayUserMatch;
const h: Record<string, number> = {};
for (const p of Object.values(g.players)) {
  if (p.virtual || !g.clubs[p.club] || !p.contract) continue;
  const d = p.contract.expires.slice(0, 10);
  const key = /-0[56]-/.test(d) ? d : d.slice(0, 7);
  h[key] = (h[key] ?? 0) + 1;
}
console.log(g.date, Object.entries(h).sort().map(([a, b]) => `${a}=${b}`).join(' '));
