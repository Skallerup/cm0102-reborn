// K7o #1: ønskelisternes startmål (antal, dyreste efter værdi) og de største handler frem til TO (frø SEED, Arsenal på ferie efter starten som
// oraklet, world CM_DBSIZE=2). Oraklet 14/7-01 frø 1: 258 mål, dyreste £4,3M (k7-slotholders TGT=1 TOPV=1); største handel sæson 1 £12,9M.
//   WORLD=<world-dbs2.json> SEED=1 TO=2001-08-31 node scripts/measure.mjs -- npx tsx scripts/k7-starttargets.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { fromRow } from '../src/game/cmSquadPlanGame';

const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
let g = gs();
const tg: [number, string][] = [];
for (const [k, st] of Object.entries(g.cmPlan ?? {})) for (const s of st.s.map(fromRow)) {
  if (s.role !== 0xb || s.f < 0 || s.f === s.s13) continue;
  const p = g.players[s.f];
  tg.push([Math.round((p?.value ?? 0) / 1.15), `${g.clubs[+k]?.name}:${p?.last}`]);
}
tg.sort((a, b) => b[0] - a[0]);
console.log(`startmål ${tg.length}, dyreste ${tg.slice(0, 4).map((x) => `£${(x[0] / 1e6).toFixed(1)}M ${x[1]}`).join(' | ')}`);
g.manager.holiday = {};
const TO = process.env.TO ?? '2001-08-31';
while (g.date.slice(0, 10) < TO) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs(); }
const mv: [number, string][] = [];
for (const p of Object.values(g.players)) for (const m of p?.moves ?? []) if (m.fee > 0 && !m.loan && m.date >= '2001-07-14') mv.push([m.fee, `${m.date.slice(0, 10)} ${p.last} ${g.clubs[m.from]?.name}→${g.clubs[m.to]?.name}`]);
mv.sort((a, b) => b[0] - a[0]);
console.log(`handler til ${TO}: ${mv.length}, største ${mv.slice(0, 3).map((x) => `£${(x[0] / 1.15 / 1e6).toFixed(1)}M ${x[1]}`).join(' | ')}`);
