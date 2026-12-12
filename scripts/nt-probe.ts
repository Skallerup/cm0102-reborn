// 0x7757d0-prøve: spillet fra start (frø, Wrexham, ægte tilstand) – på dagene i vinduerne: landenes A-trup, hvor mange intlHooks.ntAway siger
// "på landsholdet" om, slutrundelisten (CmIntlSquads.fin) og landskampene ±1 dag. Til at sammenligne med oraklets 0x7757d0 (statsAdapters NTDBG=1).
//   npx tsx scripts/nt-probe.ts [frø = 1] [lande = Canada,South Africa] [vinduer = 2001-11-16:2001-11-20,2002-01-28:2002-02-03]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { intlHooks } from '../src/game/hooks';
import { cmSquadOf } from '../src/game/cmIntlSquad';
import { calIntl } from '../src/game/cmCalendar';
import { cmTournaments } from '../src/game/cmIntlFinals';

const seed = Number(process.argv[2] ?? 1);
const names = (process.argv[3] ?? 'Canada,South Africa').split(',');
const wins = (process.argv[4] ?? '2001-11-16:2001-11-20,2002-01-28:2002-02-03').split(',').map((w) => w.split(':'));
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Wrexham')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const until = wins.map((w) => w[1]).sort().at(-1)!;
const nats = names.map((n) => world.nations.findIndex((x) => x.name === n));
while (gs().date < until) {
  const g = gs();
  if (wins.some(([a, b]) => g.date >= a && g.date <= b)) {
    for (const [k, n] of nats.entries()) {
      const ids = cmSquadOf(g, n, 0)?.ids ?? [];
      const away = ids.filter((id) => { const p = g.players[id]; return p && intlHooks.ntAway?.(p, p.club, g.date); }).length;
      const fx = [-1, 0, 1].flatMap((o) => { const d = new Date(Date.parse(g.date) + o * 864e5).toISOString().slice(0, 10); return (calIntl.on?.(g, d) ?? []).filter((f) => f.h === n || f.a === n).map((f) => `${d}:${f.comp}`); });
      const fin = (g.intl?.cmSq?.fin ?? []).filter((x) => x.n === n).map((x) => `${x.t}/${x.d}/${x.rm ?? '-'}`);
      const fs = cmTournaments(g).flatMap((t) => t.cm!.sched.filter((f) => f.a === n || f.b === n).slice(0, 1).map((f) => `${t.name}:${f.d}`));
      console.log(`${g.date} ${names[k]} trup ${ids.length} borte ${away} kampe[${fx.join(' ')}] liste[${fin.join(' ')}] første[${fs.join(' ')}]`);
    }
  }
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
}
