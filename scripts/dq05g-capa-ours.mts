// dq-05g: vores CA/PA ved spilstarten (samme opsætning som oraklet) → JSON-linjer (last, yob, club, ca, pa, liga-nation).
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
const R = new URL('..', import.meta.url).pathname;
const { createGame } = await import(R + 'src/game/newgame');
const { gs } = await import(R + 'src/game/state');
const w = JSON.parse(readFileSync(homedir() + '/cm0102-engine/oracle/world-dbs2-oraclekeep.json', 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.argv[2] ?? 1), mode: 'authentic' } as never);
const g = gs();
for (const p of Object.values(g.players) as any[]) {
  const c = p && g.clubs[p.club]; if (!c) continue;
  console.log(JSON.stringify({ last: p.last, yob: +p.dob.slice(0, 4), club: c.name, ca: p.ca, pa: p.pa, eng: c.nation === eng }));
}
