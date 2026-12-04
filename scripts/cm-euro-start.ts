// Vores CL/UEFA/Intertoto-deltagere ved spilstart (2001) pr. land – sammenlign med scripts/oracle-euro-entrants.ts (oraklet 14/7-01).
//   WORLD=<world-dbs2.json> SEED=1 npx tsx scripts/cm-euro-start.ts [lande=England,Germany]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';

const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const lands = (process.argv[2] ?? 'England').split(',').filter(Boolean);
const eng = w.nations.findIndex((x) => x.name === 'England');
const club = w.clubs.find((c) => c[1] === 'Arsenal' || c[2] === 'Arsenal')![0] as number;
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
for (const id of ['CL', 'UEFA', 'UIC']) {
  const entry = (g.comps[id]?.meta?.entry ?? {}) as Record<string, number[]>;
  const rows: string[] = [];
  for (const [k, ids] of Object.entries(entry)) for (const x of ids) { const n = g.nations[g.clubs[x]?.nation ?? -1]?.name ?? '?'; if (!lands.length || lands.includes(n)) rows.push(`${n}|${g.clubs[x].name}(${k})`); }
  rows.sort();
  console.log(`${id} ${g.comps[id]?.clubs.length ?? 0}: ${rows.join(', ')}`);
}
