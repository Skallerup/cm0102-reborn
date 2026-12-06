// dq-10: vores 0x4c0720 pr. plads ved spilstarten (cmClubPredictValue → FNP 0x4c08c4) – sammenlign med
//   npx tsx scripts/fnreplay.ts ~/cm0102-engine/oracle/fntrace/pred0101m.fnt gen --fn 4c0720 --watch 4c08c4 --wname
// brug: npx tsx scripts/fntrace/pred-ours.ts [klubnavn …]
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { createGame } from '../../src/game/newgame';
import { gs } from '../../src/game/state';
import { FNP } from '../../src/game/fnProbe';

const w = JSON.parse(readFileSync(join(homedir(), 'cm0102-engine/oracle/world-dbs2-oraclekeep.json'), 'utf8'));
const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
const rows: Record<string, number>[] = [];
FNP.on = (adr, d) => { if (adr === 0x4c08c4) rows.push({ ...d }); };
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng],
  lang: 'en', masking: true, seed: 1, mode: 'authentic' });
FNP.on = null;
const g = gs();
const want = process.argv.slice(2);
for (const r of rows) {
  const cn = g.clubs[r.club]?.name ?? '?';
  if (want.length && !want.includes(cn)) continue;
  const s = g.players[r.staff];
  console.log(`${cn}\t${r.slot}\t${r.v}\t${s.first} ${s.last}${process.env.REP ? `\t${JSON.stringify(s.cmRep)} ${JSON.stringify(s.cmRepMem)} ca=${s.ca}` : ""}`);
}
// REPZ=1: pr. klub antallet af truppens spillere med udfyldt (0 i databasen) nuværende omdømme – sub_535a80's tilfældige udfyldning
if (process.env.REPZ) {
  const seen = new Set(rows.map((r) => r.club));
  for (const cid of seen) {
    const sq = Object.values(g.players).filter((p) => p.club === cid);
    const z = sq.filter((p) => !p.cmRep || !p.cmRep[1]).length;
    console.log(`REPZ\t${g.clubs[cid].name}\t${z}\t${sq.length}`);
  }
}
