// Tid pr. trin i createGame (nyt spil) + hash af resultatet. Brug: npx tsx scripts/newgame-times.ts [world-fil] (HASH=0 springer hashen over)
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createGame, setNewGameProgress, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
const file = process.argv[2] ?? 'public/data/world-original.json';
const world = JSON.parse(readFileSync(file, 'utf8')) as WorldData;
const eng = world.nations.findIndex((x) => x.name === 'England');
// NATIONS=England,Spain,… (spillelige lande; første = managerens), standard England
const act = (process.env.NATIONS ?? 'England').split(',').map((n) => world.nations.findIndex((x) => x.name === n));
const times: Record<string, number> = {};
let last = '', t = performance.now();
const flush = (next: string) => { const n = performance.now(); if (last) times[last] = (times[last] ?? 0) + n - t; t = n; last = next; };
setNewGameProgress((st) => { if (st !== last) flush(st); });
const t0 = performance.now();
createGame(world, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Wrexham')![0], activeNations: act, lang: 'en', masking: true, seed: 1, mode: 'authentic' });
flush('end');
console.log(file, 'total', ((performance.now() - t0) / 1000).toFixed(2), 's', Object.entries(times).map(([k, v]) => `${k} ${(v / 1000).toFixed(2)}`).join(' | '));
if (process.env.HASH !== '0') { const g = gs(); const id = g.id; (g as { id: string }).id = ''; console.log('hash', createHash('sha256').update(JSON.stringify(g)).digest('hex').slice(0, 16)); (g as { id: string }).id = id; }
