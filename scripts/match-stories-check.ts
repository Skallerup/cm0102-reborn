// init_matchs historieløkke 0x6b8d2c–0x6b9745 (src/game/engine/grid/matchStories.ts) mod oraklets talrække før tik 0 (låsetrinssporets
// r-linjer før M-linjen). Fil: tests/fixtures/match-stories-ls20.txt.gz (klippet af ~/cm0102-engine/oracle/runs/ls20.txt) eller et helt spor.
import { checkPreStories, readMatches } from './lockstep';
const file = process.argv[2] ?? 'tests/fixtures/match-stories-ls20.txt.gz';
// én kamp ad gangen: ved flere kampe i ét gennemløb tilskriver readMatches kampstartens MV −1-linjer (posA, 0x717450) forkert (kamp 6: 5041)
const ms: Awaited<ReturnType<typeof readMatches>> = [];
for (let k = 0; k < +(process.argv[3] ?? 20); k++) ms.push(...(await readMatches(file, [k])));
let bad = 0;
for (const [k, tr] of ms.entries()) {
  const d = checkPreStories(tr), n = (tr.PR ?? []).length;
  if (d) bad++;
  console.log(`kamp ${k} (${tr.M[0]}–${tr.M[1]}): ${n} tal – ${d ?? 'bit for bit'}`);
}
process.exit(bad ? 1 : 0);
