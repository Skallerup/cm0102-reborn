// exact-nt (12/12): spillets g.cmCallup (NationalTeams +0x20, 0x7771c0) efter dagen `dag` – til sammenligning med scripts/nt-callup-oracle.ts.
//   WORLD=… npx tsx scripts/nt-callup-game.ts [frø = 1] [dage = 2001-08-18] [fra-dato = 2001-08-30]
import { readWorld } from './lib/world';
import { createGame } from '../src/game/newgame';
import { fixturesOn, gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { addDays } from '../src/game/dates';

const seed = Number(process.argv[2] ?? 1);
const days = (process.argv[3] ?? '2001-08-18').split(',');
const from = process.argv[4] ?? '2001-08-30';
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const until = addDays(days.at(-1)!, 1);
while (gs().date <= until) {
  const g = gs();
  if (days.some((x) => addDays(x, 1) === g.date)) {
    console.log(`== efter ${addDays(g.date, -1)}`);
    const rows = Object.entries(g.cmCallup ?? {}).map(([k, r]) => [+k, r.filter((x) => x[0] >= from)] as const).filter((x) => x[1].length);
    rows.sort((a, b) => (g.clubs[a[0]]?.name ?? '').localeCompare(g.clubs[b[0]]?.name ?? ''));
    for (const [k, r] of rows) console.log(`${k}\t${g.clubs[k]?.name}\t${r.map((x) => `${x[0]}:${x[1]}`).join(' ')}`);
    // CLUBS=<navn,navn>: landsholdslisterne (A = plads 0, U21 = plads 2) med klubbens spillere
    // ligakampe pr. engelsk division på landskampdagen D = dag + 14 (efter 0x7777e0's flytninger) – oraklet: scripts/nt-oracle-fx.ts
    const D = addDays(g.date, 13), per = new Map<string, number>();
    for (const id of fixturesOn(D)) { const f = g.fixtures[id], c = f && g.comps[f.comp]; if (c && /^English (Premier|First|Second|Third) Division$/.test(c.name)) per.set(c.name, (per.get(c.name) ?? 0) + 1); }
    console.log(`KAMPE ${D} ${[...per].map(([k, v]) => `${k.split(' ')[1]}=${v}`).join(' ')}`);
    if (process.env.SIZES) {
      const sq = (g.intl as unknown as { cmSq?: { sq: Record<number, ({ ids: number[]; until: string } | null)[]> } }).cmSq?.sq ?? {};
      for (const [n, l] of Object.entries(sq)) l.forEach((q, slot) => { if (q?.ids.length) console.log(`  SQ ${g.nations[+n]?.name} plads ${slot} ${q.ids.length} til ${q.until}: ${q.ids.map((id) => `${g.players[id]?.first ?? ''} ${g.players[id]?.last ?? ''}[${g.clubs[g.players[id]?.club ?? -1]?.name ?? '-'}]`).join('; ')}`); });
    }
    for (const cn of (process.env.CLUBS ?? '').split(',').filter(Boolean)) {
      const sq = (g.intl as unknown as { cmSq?: { sq: Record<number, ({ ids: number[]; from?: string; until: string } | null)[]> } }).cmSq?.sq ?? {};
      for (const [n, l] of Object.entries(sq)) l.forEach((q, slot) => q?.ids.forEach((id) => {
        if (g.clubs[g.players[id]?.club ?? -1]?.name === cn) console.log(`  ${cn}: ${g.nations[+n]?.name} plads ${slot} spiller ${id} ${g.players[id]?.name} til ${q.until}`);
      }));
    }
  }
  if (g.date === until) break;
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
}
