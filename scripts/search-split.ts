// Player Search' standardliste (0x7afa70 type 2) delt op pr. kriterium – npx tsx scripts/search-split.ts [dato] [lande] [frø]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { cmPlayerInSearch, cmSeenRep } from '../src/game/cmPlayerSearch';
import { cmInMemory } from '../src/game/cmRetire';
import { hasScoutRequest } from '../src/game/cmScout';

const world = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original-3968.json', 'utf8')) as WorldData;
const until = process.argv[2] ?? '', lands = (process.argv[3] ?? 'Denmark').split(','), seed = Number(process.argv[4] ?? 1);
const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
createGame(world, { managerName: 'Lab', managerNation: nat('Denmark'), clubId: world.clubs.find((c) => c[2] === 'FC København')![0], activeNations: lands.map(nat), lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
g.options.engine = 'original';
while (until && g.date < until) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); }
const ps = Object.values(g.players).filter((p) => !p.virtual && p.club !== g.userClub);
const mem = ps.filter((p) => p.regen || cmInMemory(g, p));
const a = mem.filter((p) => cmSeenRep(g, p) >= 4000);
const b = mem.filter((p) => cmSeenRep(g, p) < 4000 && g.userClub > 0 && hasScoutRequest(g, p.id, g.userClub, false));
const all = mem.filter((p) => cmPlayerInSearch(g, p));
console.log(`${g.date} ${lands} frø ${seed}: spillere ${Object.keys(g.players).length}, i hukommelsen ${mem.length}, liste ${all.length} = rep≥4000 ${a.length} + spejder ${b.length} + region/listet ${all.length - a.length - b.length}`);
// rep≥4000 pr. kendskabsgren/klubland
const by = new Map<string, number>();
for (const p of a) { const k = p.club ? (g.clubs[p.club].nation === g.clubs[g.userClub].nation ? 'klub DK' : p.nation === g.manager.nation ? 'dansk' : 'udl') : 'uden klub'; by.set(k, (by.get(k) ?? 0) + 1); }
console.log('  rep≥4000:', [...by].map(([k, v]) => `${k} ${v}`).join(', '));
const out = ps.filter((p) => !(p.regen || cmInMemory(g, p)));
const oa = out.filter((p) => cmSeenRep(g, p) >= 4000);
console.log(`  uden for hukommelsen ${out.length}, heraf rep≥4000 ${oa.length}; cmMem=1 ${ps.filter((p) => p.cmMem === 1).length}, uden klub ${ps.filter((p) => !p.club).length}`);
const hist = new Map<string, number>();
for (const p of out) { const k = p.club ? g.nations[g.clubs[p.club].nation]?.name : '(fri) ' + g.nations[p.nation]?.name; hist.set(k!, (hist.get(k!) ?? 0) + 1); }
console.log('  uden for pr. land:', [...hist].sort((x, y) => y[1] - x[1]).slice(0, 12).map(([k, v]) => `${k} ${v}`).join(', '));
if (process.env.DUMP) {
  const { writeFileSync } = await import('node:fs');
  writeFileSync(process.env.DUMP, JSON.stringify({ a: a.map((p) => p.id), all: all.map((p) => p.id),
    rep: Object.fromEntries(ps.map((p) => [p.id, [cmSeenRep(g, p), p.club ? g.clubs[p.club].name : '', g.nations[p.nation]?.name, p.first + ' ' + p.last + ' ' + p.dob.slice(0, 10), p.cmRepMem?.map((x) => Math.round(x * 50)), p.club ? g.nations[g.clubs[p.club].nation]?.name : '']])) }));
}
