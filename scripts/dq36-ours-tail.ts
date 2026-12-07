// dq-36: vores tillidshale (w6) for engelske ligaklubber uge for uge (samme form som dq36-w6tail.ts)
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { addDays } from '../src/game/dates';
const w = JSON.parse(readFileSync(process.env.WORLD ?? `${homedir()}/.cache/cm-divergence/world-dbs2-keep.json`, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
const UNTIL = process.env.UNTIL ?? '2001-12-31';
for (const seed of (process.env.SEEDS ?? '1,2,3').split(',').map(Number)) {
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
  const g = gs(); g.manager.holiday = {};
  const clubs = Object.values(g.clubs).filter((c) => c.nation === eng && c.league);
  console.log(`== frø ${seed} n=${clubs.length}`);
  let iso = '2001-08-01';
  while (iso < UNTIL) {
    while (g.date < iso || !g.dayDone || g.pendingFixture) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
    let n1 = 0, n2 = 0, n3 = 0; const low: string[] = [];
    for (const c of clubs) {
      const R = g.cmBoard?.rec[c.id]; if (!R) continue;
      if (R.w6 <= 4275) n1++; if (R.w6 <= 3500) n2++; if (R.w6 <= 3000) { n3++; low.push(`${c.name.slice(0, 10)} ${R.w6}/${R.w8} b2=${R.b2} w10=${R.w10} w12=${R.w12} w14=${R.w14} w16=${R.w16}`); }
    }
    console.log(`${iso} ≤4275:${n1} ≤3500:${n2} ≤3000:${n3} ${low.join(' | ')}`);
    iso = addDays(iso, 7);
  }
}
