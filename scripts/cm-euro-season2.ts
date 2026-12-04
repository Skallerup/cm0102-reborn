// Vores Europa-deltagere for 2. sæson (seedingen i juni 2002) mod oraklet (scripts/oracle-euro-season2.ts): spillet fra snapshottet 15/6-02
// (før seedingen – SNAP_CODE=<fast nøgle> genbruger det på ændret kode), så frem til 30/6 med den aktuelle kode.
//   SNAP_CODE=euro-base WORLD=<world-dbs2.json> SEED=1 [END=2002-06-30] npx tsx scripts/cm-euro-season2.ts [lande=England] [start=2002-06-15]
// (END efter 18/7: semifinalisternes playoff – UEFA Cup'ens runde 160 – med kampe og nyheder)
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
const end = process.env.END ?? '2002-06-30';
defaultAdvance(g, end);
for (const id of ['CL', 'UEFA', 'UIC']) {
  const c = g.comps[id];
  const entry = (c?.meta?.entry ?? {}) as Record<string, number[]>;
  const rows: string[] = [];
  for (const [k, ids] of Object.entries(entry)) for (const x of ids) if (!lands.length || lands.includes(g.nations[g.clubs[x]?.nation ?? -1]?.name ?? '')) rows.push(`${nm(x)}(${k})`);
  rows.sort();
  console.log(`${id} ${(c?.clubs ?? []).length} (år ${String(c?.meta?.year)}): ${rows.join(', ')}`);
}
const u = g.comps.UEFA;
if (u?.meta?.cmPO) {
  console.log(`playoff +0xb2=${String(u.meta.cmPO)}: ${((u.meta.entry as Record<string, number[]>).P ?? []).map(nm).join(' / ')}`);
  for (const f of Object.values(g.fixtures).filter((x) => x.comp === 'UEFA' && x.stage === 'P').sort((a, b) => a.date.localeCompare(b.date)))
    console.log(`  ${f.date} ${nm(f.home)} – ${nm(f.away)} ${f.result ? `${f.result.hg}-${f.result.ag}` : ''} w30=${f.cm?.w30} b34=${f.cm?.b34}`);
  for (const t of u.ties.filter((x) => x.stage === 'P')) console.log(`  vinder ${t.winner !== undefined ? nm(t.winner) : '-'}`);
  console.log(`  trin ${String(u.meta.step)} ${JSON.stringify(u.meta.drawn)} år ${String(u.meta.year)} sæson ${g.season} dato ${g.date} clfin ${String(g.comps.CL?.ties.filter((t) => t.stage === "Q2").length)}`);
  const q = u.ties.filter((x) => x.stage === 'Q');
  if (q.length) console.log(`  kvalifikationsrunden: ${q.length} kampe, ${q.filter((t) => u.ties.some((p) => p.stage === 'P' && p.winner !== undefined && (p.winner === t.a || p.winner === t.b))).map((t) => `${nm(t.a)} – ${nm(t.b)}`).join(', ')}`);
  for (const n of g.news.filter((x) => x.date >= '2002-07-04' && x.date <= '2002-07-19' && /UEFA/.test(JSON.stringify(x)) && /(Aston Villa|Newcastle)/.test(JSON.stringify(x)))) console.log(`  nyhed ${n.date}: ${JSON.stringify(n).slice(0, 300)}`);
}
