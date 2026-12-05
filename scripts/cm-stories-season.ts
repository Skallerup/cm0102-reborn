// Medieporten trin 5f: et nyt spil (Arsenal, England aktiv) med mediets historier slået til (g.cmStories) – udløsninger, kæder, stop og
// pressenyheder pr. historietype (plads 9) til menneskets manager; sammenlign med oraklets (scripts/oracle-stories.ts).
//   npx tsx scripts/cm-stories-season.ts [frø] [dage] [world]
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { storyStats } from '../src/game/cmStoriesGame';
import { SL_OFFERED, RC_MISS } from '../src/game/cmShortlistGame';
import { FAST842E10 } from '../src/game/cmGen/fast_842e10';

const seed = Number(process.argv[2] ?? 1), days = Number(process.argv[3] ?? 180);
const world = JSON.parse(readFileSync(process.argv[4] ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = world.nations.findIndex((x) => x.name === 'England');
const ars = world.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(world, { managerName: 'Test Smoke', managerNation: eng, clubId: ars, activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic', cmStories: !process.env.OFF });
const g = gs();
const end = new Date(Date.parse(g.date) + days * 86400000).toISOString().slice(0, 10);
const t0 = Date.now();
let n = 0;
const seen = new Set<number>(), mine: Record<string, number> = {};
while (g.date < end && n++ < 2000) {
  const r = continueGame();
  if (r.match !== undefined) quickPlayUserMatch();
  for (const x of g.news) if ((x.key.startsWith('cmmh.') || x.key.startsWith('cmbh.') || x.key.startsWith('cmbde.')) && !seen.has(x.id)) { seen.add(x.id); const t = x.key.startsWith('cmmh.') ? String(x.params?.t) : x.key.split('.')[0] + ':' + String(x.params?.t ?? ''); mine[t] = (mine[t] ?? 0) + 1; }
}
console.log(`frø ${seed} ${g.date} (${((Date.now() - t0) / 1000).toFixed(0)} s): ${JSON.stringify(storyStats)}`);
console.log(`nyheder til mennesket pr. type: ${JSON.stringify(mine)} · log ${g.cmMediaLog?.length ?? 0}`);
// FP=1: fingeraftryk af hele spiltilstanden (trin 5l: inline-tilbuddene med genbrugt hukommelse = CM_SL_INLINE_FRESH=1 bit for bit)
if (process.env.FP) {
  const h = (o: unknown) => createHash('sha256').update(JSON.stringify(o) ?? "u").digest('hex').slice(0, 16);
  const keys: Record<string, string> = {};
  for (const [k, v] of Object.entries(g)) keys[k] = h(v);
  if (process.env.FP === 'keys') console.log(`FP keys ${JSON.stringify(keys)}`);
  console.log(`FP all ${h({ ...g, id: 0 })} plan ${h(g.cmPlan)} pairs ${h(g.cmSlPairs)} offers ${h(g.offers)} news ${g.news.length}`);
}
if (process.env.CM_SL_RC_CHECK === '1') console.log('RC_MISS', RC_MISS.n);
if (process.env.PROF) console.log('PROF', JSON.stringify(SL_OFFERED), '842e10', JSON.stringify(FAST842E10));
