// FIFA-organets (organ 0) poster og karantæner i spillet pr. dato – til sammenligning med oraklets (scripts/disc-organs-days.ts, 0x7e7ed0's
// 14-byte poster: poster / med tal / sum af advarsler+røde / karantæner). Spillet startes som cm-day-lockstep.ts (Arsenal på ferie, frø SEED).
//   WORLD=~/.cache/cm-divergence/world-dbs2-keep2.json node scripts/measure.mjs -- npx tsx scripts/disc-intl-days.ts [til = 2002-07-01] [dato …]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import type { GameState } from '../src/game/types';

const until = process.argv[2] ?? '2002-07-01';
const dates = new Set(process.argv.length > 3 ? process.argv.slice(3)
  : ['2001-07-21', '2001-08-15', '2001-08-16', '2001-09-08', '2001-11-01', '2001-12-31', '2002-03-01', '2002-05-31', '2002-06-10', '2002-06-20', '2002-06-30']);
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === (process.env.CLUB ?? 'Arsenal'))![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
if (process.env.HOLIDAY !== '0') gs().manager.holiday = {};
const show = (g: GameState) => {
  const s = g.cmDisc;
  let used = 0, cnt = 0, sum = 0, ban = 0;
  for (const e of Object.values(s?.ent ?? {})) { const v = e[0]; if (!v) continue; used++; if (v[0] || v[1]) cnt++; sum += v[0] + v[1]; }
  for (const l of Object.values(s?.bans ?? {})) for (const b of l) if (b.rb.includes(0)) ban++;
  console.log(g.date, `| organ 0: poster ${used} med tal ${cnt} (sum ${sum}) karantæne ${ban}`);
};
while (gs().date < until) {
  const g = gs();
  if (dates.has(g.date)) show(g);   // før dagens dag (som oraklets dagsbillede)
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
}
