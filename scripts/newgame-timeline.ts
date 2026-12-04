// Fremdriftsmeldinger med tidsstempel (nyt spil): største huller mellem meldinger. NATIONS=England,Spain,…
import { readFileSync } from 'node:fs';
import { createGame, setNewGameProgress, type WorldData } from '../src/game/newgame';
const world = JSON.parse(readFileSync(process.argv[2] ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const act = (process.env.NATIONS ?? 'England').split(',').map((n) => world.nations.findIndex((x) => x.name === n));
const ev: [string, number, number][] = [];
const t0 = performance.now();
setNewGameProgress((st, f) => ev.push([st, f, performance.now() - t0]));
createGame(world, { managerName: 'Lab', managerNation: act[0], clubId: world.clubs.find((c) => c[1] === 'Wrexham')![0], activeNations: act, lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const gaps = ev.map((e, i) => [e, i ? e[2] - ev[i - 1][2] : 0] as const).sort((a, b) => b[1] - a[1]).slice(0, 8);
console.log('events', ev.length, 'total', ((performance.now() - t0) / 1000).toFixed(1));
for (const [e, d] of gaps) console.log(`gap before ${e[0]} ${e[1].toFixed(3)} at ${(e[2] / 1000).toFixed(1)}s: ${(d / 1000).toFixed(1)}s`);
const ph: Record<string, number[]> = {};
for (const e of ev) (ph[e[0]] ??= []).push(e[2]);
for (const k in ph) console.log(k, ph[k].length, 'msgs', (ph[k][0] / 1000).toFixed(1), '→', (ph[k].at(-1)! / 1000).toFixed(1));
