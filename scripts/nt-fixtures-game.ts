// exact-nt (12/12): spillets landskampe på dag + 14 (callUps 0x76b100) på datoerne – til sammenligning med scripts/nt-fixtures.ts (oraklets).
//   WORLD=… npx tsx scripts/nt-fixtures-game.ts [frø = 1] [datoer = 2001-08-18,2001-09-22]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { calIntl } from '../src/game/cmCalendar';
import { cmSquadOf } from '../src/game/cmIntlSquad';
import { addDays } from '../src/game/dates';

const seed = Number(process.argv[2] ?? 1);
const days = (process.argv[3] ?? '2001-08-18,2001-09-22').split(',');
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const until = days.at(-1)!;
while (gs().date <= until) {
  const g = gs();
  if (days.includes(g.date)) {
    const d = addDays(g.date, 14);
    console.log(`== ${g.date} → ${d}`);
    for (const f of calIntl.on(g, d)) console.log(`H ${g.nations[f.h]?.name} (${f.h})\tA ${g.nations[f.a]?.name} (${f.a})\tcomp ${f.comp}`);
  }
  if (days.some((x) => addDays(x, 1) === g.date)) {
    const d = addDays(addDays(g.date, -1), 14);
    for (const f of calIntl.on(g, d)) for (const n of [f.h, f.a]) { const q = cmSquadOf(g, n, 0); console.log(`  ${g.nations[n]?.name}: ${q ? q.ids.length + ' spillere, til ' + q.until : '-'}`); }
  }
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
}
