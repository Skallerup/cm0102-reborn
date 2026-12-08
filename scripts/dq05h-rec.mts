// dq-05h: vores spillerpost (positioner/sider/fødder) og P for udvalgte spillere i en klub ved spilstarten – mod oraklets peek (a1+0xf..)
//   npx tsx scripts/dq05h-rec.mts "Kidderminster Harriers" Corbett,Smith
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
const R = new URL('..', import.meta.url).pathname;
const { createGame } = await import(R + 'src/game/newgame');
const { gs } = await import(R + 'src/game/state');
const { playerRecord } = await import(R + 'src/game/engine/grid/aiTeam');
const { recPositions } = await import(R + 'src/game/engine/grid/roleScore');
const { positionFactor } = await import(R + 'src/game/engine/grid/subs');
const w = JSON.parse(readFileSync(process.env.WORLD ?? homedir() + '/cm0102-engine/oracle/world-dbs2-oraclekeep.json', 'utf8'));
const cn = process.argv[2] ?? 'Kidderminster Harriers', names = (process.argv[3] ?? 'Corbett,Smith').split(',');
const cid = w.clubs.find((c: unknown[]) => c[1] === cn)[0];
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' } as never);
const g = gs();
for (const p of Object.values(g.players) as any[]) {
  if (p.club !== cid || !names.includes(p.last)) continue;
  const rec = playerRecord(p);
  const b = [0xf, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x30, 0x3b].map((o) => rec[o]);
  console.log(p.last, p.id, 'pos', JSON.stringify(p.pos), 'side', JSON.stringify(p.side), 'free', p.cmFree, 'rec', b.join(' '),
    'P', [0x804, 0x404, 1, 0x104].map((m) => `${m.toString(16)}:${positionFactor(recPositions(rec), m, 0, 0x18c2)}`).join(' '));
}
