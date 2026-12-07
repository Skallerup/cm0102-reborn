// dq-36: vores managerskifter (engelske klubber) uge for uge, samme form som dq36-oracle.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { addDays } from '../src/game/dates';
const w = JSON.parse(readFileSync(process.env.WORLD ?? `${homedir()}/.cache/cm-divergence/world-dbs2-keep.json`, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
const UNTIL = process.env.UNTIL ?? '2001-11-10';
for (const seed of (process.env.SEEDS ?? '1,2,3').split(',').map(Number)) {
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
  const g = gs(); g.manager.holiday = {};
  const clubs = Object.values(g.clubs).filter((c) => c.nation === eng && c.id !== user);
  const nm = (id: number) => { const s = g.staff[id]; return s ? `${s.first} ${s.last}`.trim() : '-'; };
  const snap = () => new Map(clubs.map((c) => [c.id, c.manager ?? 0]));
  const start = snap(); let prev = start; const ev: string[] = [];
  let iso = g.date;
  while (iso < UNTIL) {
    iso = addDays(iso, 14);
    while (g.date < iso || !g.dayDone || g.pendingFixture) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
    const cur = snap();
    for (const c of clubs) {
      const o = prev.get(c.id)!, p = cur.get(c.id)!; if (o === p) continue;
      const s = o ? g.staff[o] : undefined;
      const why = !o ? 'ny (tom før)' : !s ? 'væk' : s.club ? `→ ${g.clubs[s.club]?.name} (${s.role})` : `klubløs (${s.career?.at(-1)?.why ?? '?'})`;
      ev.push(`${iso} ${c.name} [${c.league}]: ${nm(o)} ${why} | ny ${p ? nm(p) : '-'}`);
    }
    prev = cur;
  }
  const chg = clubs.filter((c) => start.get(c.id) !== prev.get(c.id)).length;
  console.log(`== frø ${seed}: ${ev.length} skift, ${chg}/${clubs.length} klubber med anden manager ved ${iso}`);
  for (const l of ev) console.log('  ' + l);
}
