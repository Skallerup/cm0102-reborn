// init_matchs historieløkke 0x6b8d2c–0x6b9745 (src/game/engine/grid/matchStories.ts) mod oraklets talrække før tik 0 (låsetrinssporets
// r-linjer før M-linjen). Fil: tests/fixtures/match-stories-ls20.txt.gz (klippet af ~/cm0102-engine/oracle/runs/ls20.txt) eller et helt spor.
import { checkPreStories, readMatches } from './lockstep';
const file = process.argv[2] ?? 'tests/fixtures/match-stories-ls20.txt.gz';
const ms = await readMatches(file, Array.from({ length: +(process.argv[3] ?? 20) }, (_, i) => i));
let bad = 0;
for (const [k, tr] of ms.entries()) {
  const d = checkPreStories(tr), n = (tr.PR ?? []).length;
  if (d) bad++;
  console.log(`kamp ${k} (${tr.M[0]}–${tr.M[1]}): ${n} tal – ${d ?? 'bit for bit'}`);
}
process.exit(bad ? 1 : 0);
