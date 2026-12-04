// vores regen-kø/pulje (g.cmRegenQ/cmRegenPool) dag for dag – modstykket til k7-regenq.ts
//   WORLD=… CM_SEED=1 FROM=2002-06-29 UNTIL=2002-07-15 npx tsx scripts/k7-regenq-ours.ts
import { readFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import type { GameState } from '../src/game/types';
import { loadOrCreate } from './lib/snapshot';
const SEED = Number(process.env.CM_SEED ?? 1), FROM = process.env.FROM ?? '2002-06-29', UNTIL = process.env.UNTIL ?? '2002-07-15';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
let g!: GameState;
function adv(until: string) {
  let guard = 0;
  while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 50000) {
    if (!g.userClub) { const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
  }
}
g = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', date: FROM, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'pool-flow-job', advance: (gg, until) => { g = gg; adv(until); } });
let prevQ: Map<number, string> | null = null, prevP: Set<number> | null = null;
const hist = new Map<number, number>();
const show = () => {
  const Q = g.cmRegenQ ?? [], by = new Map<string, number>();
  const cur = new Map(Q.map((q) => [q.id, q.due] as [number, string]));
  const pl = Object.values(g.players).filter((p) => !p.virtual);
  if (prevQ && prevP) {
    const offs: number[] = [];
    for (const [id, due] of cur) if (!prevQ.has(id)) { const o = Math.round((Date.parse(due) - Date.parse(g.date)) / 86400000); offs.push(o); hist.set(o, (hist.get(o) ?? 0) + 1); }
    const nyKlub = pl.filter((p) => !prevP!.has(p.id) && g.clubs[p.club]).length, nyFri = pl.filter((p) => !prevP!.has(p.id) && !g.clubs[p.club]).length;
    console.log(`  nye kø-poster ${offs.length} forskyd ${offs.sort((a, b) => a - b).join(',')} | nye spillere klub ${nyKlub} fri ${nyFri}`);
  }
  prevQ = cur; prevP = new Set(pl.map((p) => p.id));
  for (const q of Q) by.set(q.due, (by.get(q.due) ?? 0) + 1);
  let le = 0; for (const [d, n] of by) if (d <= '2002-07-14') le += n;
  const players = Object.values(g.players).filter((p) => !p.virtual).length;
  console.log(`${g.date}: kø ${Q.length} pulje ${g.cmRegenPool?.length ?? 0} spillere ${players} forfalder≤14/7 ${le} | ${[...by].sort().slice(0, 30).map(([d, n]) => `${d.slice(5)}:${n}`).join(' ')}`);
};
show();
while (g.date < UNTIL) { const d = new Date(Date.parse(g.date) + 86400000).toISOString().slice(0, 10); adv(d); show(); }
console.log('fordeling', [...hist].sort((a, b) => a[0] - b[0]).map(([o, n]) => `${o}:${n}`).join(' '));
