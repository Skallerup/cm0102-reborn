// Gemt-spil-roundtrip (serializeBytes -> deserializeState) mod originalen: første felter, der er forskellige (dayRunner bytes-tilstand 30/11)
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, setGame, indexSnapshot, restoreIndexes, notify } from '../src/game/state';
import { runUntil } from '../src/game/sim';
import { serialize, deserialize } from 'node:v8';
import { serializeBytes, deserializeState } from '../src/game/snapshot';
import { rng } from '../src/game/rng';
const world = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = world.nations.findIndex((x) => x.name === 'England');
const user = world.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(world, { managerName: 'Ct', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
gs().rng = rng.state;
// DAY=1: kør en dag fra hver kopi (struktureret v8 mot gemt-spil-bytes) og sammenlign resultaterne felt for felt
notify();
const idx = indexSnapshot();
const gz = await serializeBytes(gs(), true);
const viaBytes = await deserializeState(new Blob(gz));
const structured = deserialize(serialize({ game: gs() })).game;
const oneDay = async (g: typeof structured) => { setGame(g); restoreIndexes(idx); await runUntil({ maxDays: 1, autoPlay: true }); notify(); const r = gs(); delete r.cmCarry; return r; };
// to processer (MODE=bytes|struct): den anden kørsel i samme proces arver modulernes tilstand fra den første
const r = await oneDay(process.env.MODE === 'bytes' ? viaBytes : structured);
const { createHash } = await import('node:crypto');
console.log(process.env.MODE, 'sha1', createHash('sha1').update(JSON.stringify(r)).digest('hex').slice(0, 16));
(await import('node:fs')).writeFileSync(`${process.env.OUT ?? '.'}/rt-${process.env.MODE}.json`, JSON.stringify(r));
process.exit(0);
const diffs: string[] = [];
const walk = (a: unknown, b: unknown, path: string) => {
  if (diffs.length > 25) return;
  if (a === b) return;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') { diffs.push(`${path}: ${String(a)} (${typeof a}) -> ${String(b)} (${typeof b})`); return; }
  if (Array.isArray(a) !== Array.isArray(b)) { diffs.push(`${path}: array/obj`); return; }
  if (ArrayBuffer.isView(a)) { diffs.push(`${path}: typed array -> ${Object.prototype.toString.call(b)}`); return; }
  if (a instanceof Map || a instanceof Set) { diffs.push(`${path}: ${a.constructor.name} -> ${Object.prototype.toString.call(b)}`); return; }
  const ka = Object.keys(a as object), kb = Object.keys(b as object);
  for (const k of ka) {
    const av = (a as Record<string, unknown>)[k];
    if (!(k in (b as object))) { if (av !== undefined) diffs.push(`${path}.${k}: mangler efter (${typeof av})`); } else walk(av, (b as Record<string, unknown>)[k], `${path}.${k}`);
  }
  for (const k of kb) if (!(k in (a as object)) && k !== 'cmCarry') diffs.push(`${path}.${k}: ny efter`);
};
walk(before, after, 'g');
console.log(diffs.length ? diffs.join('\n') : 'ens');
