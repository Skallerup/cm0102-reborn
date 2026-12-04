// Vejrudsættelserne 0x923630 (cmWeather.ts) en halv sæson frem: hvilke kampe MATCH_DAY udsætter (dato, turnering, hold, ny dato) – til
// sammenligning med oraklets fixtures_<år>.tmp (+0x43 = 0xfe).   SEED=1 npx tsx scripts/cm-wx-postpone-probe.ts [til-dato]
import { readFileSync } from 'node:fs';
import { createGame } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { fixturesOn, gs } from '../src/game/state';
import { addDays } from '../src/game/dates';
import type { WorldData } from '../src/game/types';

const until = process.argv[2] ?? '2002-03-01';
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
const user = w.clubs.find((c) => c[1] === (process.env.CLUB ?? 'Arsenal'))![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const out: string[] = [];
while (g.date < until || !g.dayDone || g.pendingFixture) {
  const before = g.dayDone ? addDays(g.date, 1) : g.date;
  const todays = fixturesOn(before).map((id) => g.fixtures[id]).filter((f) => f && !f.result);
  const r = continueGame();
  if (r?.match) quickPlayUserMatch();
  for (const f of todays) if (!f.result && f.date !== before) out.push(`${before} ${g.comps[f.comp]?.name} ${g.clubs[f.home]?.name}–${g.clubs[f.away]?.name} slot ${f.slot} → ${f.date}`);
}
console.log(`frø ${process.env.SEED ?? 1}: ${out.length} udsat til ${until}`);
for (const l of out) console.log('  ' + l);
