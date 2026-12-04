// Europas klubtabel ved spilstart: vores (trimmet i newgame) mod oraklets (dagsbillede 14/7-01) pr. land – collect_european_clubs 0x904040 sorterer
// dem alle samlet (qsort 0x945333 er ikke stabil), så lige nøgler (fx 1.FC Synot B/FK Admira) afhænger af, hvilke klubber tabellen har.
//   WORLD=<world-dbs2.json> npx tsx scripts/cm-euro-clubset.ts [land]
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';

const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const club = w.clubs.find((c) => c[1] === 'Arsenal' || c[2] === 'Arsenal')![0] as number;
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const ix = readDaySnapIndex();
if (!ix) throw new Error('ingen dagsbilleder');
const m = loadDaySnap(ix, ix.snaps[0]);
const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), N = m.u32(0xae235c);
const or = new Map<string, Set<string>>();
for (let i = 0; i < N; i++) {
  const a = C + 0x245 * i, nat = m.u32(a + 0x53);
  if (!nat || m.u32(m.u32(nat + 0x71) || 0) !== m.u32(0x9cfa10) || !m.u32(nat + 0x71)) continue;
  const n = str(nat + 4), nm = str(a + 4);
  if (nm === n) continue;
  if (!or.has(n)) or.set(n, new Set());
  or.get(n)!.add(nm);
}
const want = process.argv[2];
let tot = 0;
for (const [n, set] of [...or].sort()) {
  if (want && n !== want) continue;
  const ni = g.nations.findIndex((x) => x.name === n);
  const ours = new Set(Object.values(g.clubs).filter((c) => c.nation === ni).map((c) => c.name));
  const miss = [...set].filter((x) => !ours.has(x)), extra = [...ours].filter((x) => !set.has(x));
  if (miss.length || extra.length) { tot++; console.log(`${n}: orakel ${set.size}, vores ${ours.size}; mangler ${miss.slice(0, 8).join('; ')} | ekstra ${extra.slice(0, 8).join('; ')}`); }
}
console.log('lande med forskel', tot, 'af', or.size);
