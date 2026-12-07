// Player/Staff Search' standardliste (0x7afa70 type 2/3) – antal for en dansk manager i FC København (originalen 28/10-01: 3133 / 5213 –
//   ejerens eget spil i Bosman-appen, database 3.9.68 → standardverdenen er world-original-3968.json; 1/7: omdømme ≥ 4000 = 2894 i begge).
//   npx tsx scripts/search-count.ts [dato = spilstart] [lande = Denmark] [frø = 1]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { cmPlayerInSearch } from '../src/game/cmPlayerSearch';
import { cmStaffInSearch } from '../src/game/cmStaff';
import { regionOf } from '../src/game/leagues';

const world = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original-3968.json', 'utf8')) as WorldData;
const until = process.argv[2] ?? '', lands = (process.argv[3] ?? 'Denmark').split(','), seed = Number(process.argv[4] ?? 1);
const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
createGame(world, { managerName: 'Lab', managerNation: nat('Denmark'), clubId: world.clubs.find((c) => c[2] === 'FC København')![0], activeNations: lands.map(nat), lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
g.options.engine = 'original';
while (until && g.date < until) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); }
const ps = Object.values(g.players);
const inS = ps.filter((p) => cmPlayerInSearch(g, p));
const my = regionOf(g.nations[g.clubs[g.userClub].nation]?.name);
const st = Object.values(g.staff).filter((s) => cmStaffInSearch(g, s, my));
console.log(`${g.date} lande ${lands} frø ${seed}: spillere ${inS.length} af ${ps.length} (originalen 3133) · stab ${st.length} af ${Object.keys(g.staff).length} (originalen 5213)`);
const listed = inS.filter((p) => (p.cmContract?.b4e ?? ((p.listed ? 1 : 0) | (p.loanListed ? 2 : 0))) & 0xb).length;
console.log(`  heraf listede ${listed}, cmStaffMem ${!!g.cmStaffMem}, cmNation76 ${!!g.cmNation76}`);
