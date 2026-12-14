// Forkørslens VM-kvalifikation i Oceanien (turnering 390, cmPrerunMatches.ts): grupper, kampe (dag, hold, resultat) og finalen – til sammenligning
// med oraklets fixtures_2001.tmp (s1-3.9.60-e1: A = Australien, Fiji, Salomonøerne, Cookøerne, Am. Samoa; B = New Zealand, Tahiti, Vanuatu,
// Samoa, Tonga; finalen New Zealand–Australien 20/6 og 24/6). Spillet startes som cm-day-lockstep.ts (frø SEED).
//   WORLD=~/.cache/cm-divergence/world-dbs2-keep2.json node scripts/measure.mjs -- npx tsx scripts/ofc-prerun.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';

const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === (process.env.CLUB ?? 'Arsenal'))![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const q = g.intl?.ofcq;
const nm = (n: number) => g.nations[n]?.name ?? String(n);
if (!q) { console.log('ingen ofcq'); process.exit(0); }
q.groups.forEach((grp, i) => console.log(`gruppe ${'AB'[i]}: ${grp.map(nm).join(', ')}`));
for (const [d, a, b] of q.fx ?? []) console.log(d, `${nm(a)}–${nm(b)}`);
for (const r of Object.values(q.table)) console.log(nm(r.n), `${r.w}-${r.d}-${r.l} ${r.gf}:${r.ga} ${r.pts}p`);
for (const t of q.final) console.log(t.stage, `${nm(t.a)}–${nm(t.b)} ${t.hg}-${t.ag}${t.pens ? ' (str.)' : ''}`);
console.log('vinder', q.winner !== undefined ? nm(q.winner) : '-');
