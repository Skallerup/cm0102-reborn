// (6/12) releaseDayMem (game/dayMem.ts – svage telefoner slipper mellemlagrene mellem dagene) giver samme spil: et gemt spil køres N dage med og
// uden releaseDayMem efter hver dag; sha1 af spillet (serializeState) pr. dag sammenlignes.
//   npx tsx scripts/daymem-check.ts <gem> [dage=7]
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { deserializeState, serializeBytes, gzConcat } from '../src/game/snapshot';
import { gs, setGame } from '../src/game/state';
import { rng } from '../src/game/rng';
import { runUntil } from '../src/game/sim';
import { addDays } from '../src/game/dates';
import { releaseDayMem } from '../src/game/dayMem';
import { gunzipSync } from 'node:zlib';

const [file, daysS = '7'] = process.argv.slice(2);
const DAYS = Number(daysS);
async function run(release: boolean): Promise<string[]> {
  setGame(await deserializeState(new Blob([readFileSync(file)])));
  const out: string[] = [];
  for (let d = 0; d < DAYS; d++) {
    await runUntil({ untilDate: addDays(gs().date, 1), autoPlay: true, sliceMs: 40, afterDay: release ? async () => releaseDayMem(gs()) : undefined });
    const g = gs(); g.rng = rng.state;
    const txt = gunzipSync(Buffer.from(gzConcat(await serializeBytes(g, true))));
    out.push(`${g.date} ${createHash('sha1').update(txt).digest('hex').slice(0, 12)}`);
  }
  return out;
}
const a = await run(false), b = await run(true);
let same = true;
for (let i = 0; i < DAYS; i++) { const ok = a[i] === b[i]; same &&= ok; console.log(`${a[i]}  ${b[i]}  ${ok ? 'ENS' : 'FORSKEL'}`); }
console.log(same ? 'ENS' : 'FORSKEL');
process.exit(same ? 0 : 1);
