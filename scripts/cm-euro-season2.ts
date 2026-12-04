// Vores Europa-deltagere for 2. sæson (seedingen i juni 2002) mod oraklet (scripts/oracle-euro-season2.ts): spillet fra snapshottet 15/6-02
// (før seedingen – SNAP_CODE=<fast nøgle> genbruger det på ændret kode), så frem til 30/6 med den aktuelle kode.
//   SNAP_CODE=euro-base WORLD=<world-dbs2.json> SEED=1 npx tsx scripts/cm-euro-season2.ts [lande=England] [start=2002-06-15]
import { readFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import { defaultAdvance, loadOrCreate } from './lib/snapshot';

const worldFile = process.env.WORLD ?? 'public/data/world-original.json';
const world = JSON.parse(readFileSync(worldFile, 'utf8')) as WorldData;
const lands = (process.argv[2] ?? 'England').split(',').filter(Boolean);
const start = process.argv[3] ?? '2002-06-15';
const g = loadOrCreate({ world, worldFile, club: 'Arsenal', date: start, seed: Number(process.env.SEED ?? 1), mode: 'authentic', engine: 'original', managerName: 'Test Smoke' });
const nm = (c: number) => `${g.nations[g.clubs[c]?.nation ?? -1]?.name ?? '?'}|${g.clubs[c]?.name ?? c}`;
// pokalerne i England ved snapshottet (vinder/finalist/tabende semifinalister)
const eng = g.nations.findIndex((n) => n.name === 'England');
for (const c of Object.values(g.comps)) if (c.type === 'cup' && c.nation === eng) {
  const fin = new Set(c.ties.filter((t) => t.stage === 'F').flatMap((t) => [t.a, t.b]));
  const sf = c.ties.filter((t) => t.stage === 'SF').map((t) => (fin.has(t.a) ? t.b : t.a)).filter((x) => !fin.has(x));
  console.log(`pokal ${c.id}: vinder ${c.winner !== undefined ? nm(c.winner) : '-'} finalist ${c.meta?.runnerUp !== undefined ? nm(c.meta.runnerUp as number) : '-'} semi ${sf.map(nm).join('/')}`);
}
defaultAdvance(g, '2002-06-30');
for (const id of ['CL', 'UEFA', 'UIC']) {
  const c = g.comps[id];
  const entry = (c?.meta?.entry ?? {}) as Record<string, number[]>;
  const rows: string[] = [];
  for (const [k, ids] of Object.entries(entry)) for (const x of ids) if (!lands.length || lands.includes(g.nations[g.clubs[x]?.nation ?? -1]?.name ?? '')) rows.push(`${nm(x)}(${k})`);
  rows.sort();
  console.log(`${id} ${(c?.clubs ?? []).length} (år ${String(c?.meta?.year)}): ${rows.join(', ')}`);
}
