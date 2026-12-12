// exact-nt (12/12): spillets A-pulje (buildPools 0x76abf0) og trup (0x76c120) for ét land på en udtagelsesdag – til sammenligning med
// exact-phase --port 76c120 NTSQ=<land> (oraklets pulje/kandidater). Pr. puljespiller: hvorfor han ikke er kandidat.
//   WORLD=… npx tsx scripts/nt-pool-game.ts <land> [frø = 1] [dag = 2001-08-18]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { fixturesOn, gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { cmIntlRetiredFrom, cmSquadOf } from '../src/game/cmIntlSquad';
import { addDays } from '../src/game/dates';
import { cmNtClubTable } from '../src/game/cmCalendar';
import { playerRecord } from '../src/game/engine/grid/aiTeam';
import { naturalMask } from '../src/game/engine/grid/aiTacticChoice';

const [land, seedS, dayS] = process.argv.slice(2);
const seed = Number(seedS ?? 1), day = dayS ?? '2001-08-18';
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
while (gs().date <= day) {
  const g = gs();
  if (g.date === addDays(day, 1)) break;
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
}
const g = gs();
const n = g.nations.findIndex((x) => x.name === land);
const s = (g.intl as unknown as { cmSq?: { pool?: Record<number, number[][][]>; poolDate?: string } } | undefined)?.cmSq;
const u21 = !!process.env.U21;   // U21=1: U21-puljen (pool[1]) og -truppen (plads 2)
const q = cmSquadOf(g, n, u21 ? 2 : 0);
console.log(`${land} (${n}) dato ${g.date} puljedato ${s?.poolDate}: trup ${q?.ids.length} fra ${q?.from} til ${q?.until}`);
const pool = s?.pool?.[n]?.[u21 ? 1 : 0] ?? [];
const inSq = new Set(q?.ids ?? []);
for (const grp of pool) console.log('gruppe ' + grp.map((id) => {
  const p = g.players[id];
  const why = !p ? 'væk' : u21 ? `${p.first} ${p.last}${inSq.has(id) ? '+' : ''}` : `${p.injury ? 'S' : ''}${p.cmRetire ? 'R' : ''}${!p.club ? 'K' : ''}${inSq.has(id) ? '+' : ''}`;
  return `${id}${why ? ':' + why : ''}`;
}).join(' '));
console.log('trup ' + [...inSq].join(' '));
// de udelukkede uden skade/karrierestop: klub, klubbens land, [this+0x24] (cmNtClubTable) for kampdagen, kontraktens +0x3d, kampene D−1..D+1
const D = q?.until ?? addDays(day, 14);
const tab = cmNtClubTable(g, D);
for (const id of pool.flat()) {
  const p = g.players[id];
  if (!p || inSq.has(id) || p.injury || p.cmRetire || !p.club) continue;
  const c = g.clubs[p.club];
  const fx = [-1, 0, 1].flatMap((k) => fixturesOn(addDays(D, k)).map((x) => g.fixtures[x]).filter((o) => o && (o.home === p.club || o.away === p.club)).map((o) => `${o!.date}:${g.comps[o!.comp]?.name}`));
  console.log(`ude ${id} ${p.first} ${p.last} f. ${p.dob} landskampe ${p.caps ?? 0} klub ${c?.name} (${g.nations[c?.nation ?? -1]?.name}) tab ${tab.get(p.club) ?? 0} b3d ${p.cmContract?.b3d} kampe ${fx.join(',')}`);
}
for (const id of pool.flat()) {
  const p = g.players[id]; if (!p || p.injury) continue;
  const rec = playerRecord(p);
  console.log(`maske ${id}${inSq.has(id) ? '+' : ' '} pos ${p.pos.slice(0, 8).join(',')} side ${p.side?.join(',')} spilmaske ${naturalMask([...p.pos.slice(0, 8), p.side?.[2] ?? 1, p.side?.[0] ?? 1, p.side?.[1] ?? 1]).toString(16)} rec ${[...rec.slice(0xf, 0x1a)].join(',')} recmaske ${naturalMask([...rec.slice(0xf, 0x1a)].map((x) => (x << 24) >> 24)).toString(16)}`);
}
const sqAll = (g.intl as unknown as { cmSq: { sq: Record<number, ({ ids: number[]; from: string; until: string } | null)[]> } }).cmSq.sq;
for (const id of pool.flat()) {
  if (inSq.has(id)) continue;
  const where = Object.entries(sqAll).flatMap(([nk, l]) => l.map((x, s) => x && x.ids.includes(id) ? `${g.nations[+nk]?.name}/${s} ${x.from}–${x.until}` : '').filter(Boolean));
  console.log(`trupper ${id}: ${where.join('; ') || '-'} irt ${cmIntlRetiredFrom(g, g.players[id])}`);
}
