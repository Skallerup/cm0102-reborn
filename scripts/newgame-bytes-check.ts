// (30/11) Kontrol af nyt-spil-overdragelsen som gzip-bytes (startGame.ts bytesHandoff / newGameWorker.ts `bytes`): samme frø → samme spil bit for bit,
// uanset om spillet overdrages mellem trinene som struktureret kopi (structuredClone) eller som gemt-spil-bytes (serializeNewGame → deserializeState).
// Brug: node --import tsx scripts/newgame-bytes-check.ts [world-fil=public/data/world-original-normal.json] [land=England]   (PARTS=n)
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createGame, createGameBase, createGamePhase, newGamePhaseGroups, type NewGameCtx, type WorldData } from '../src/game/newgame';
import { gs, packCarry, setGame } from '../src/game/state';
import { rng } from '../src/game/rng';
import { deserializeState, gzConcat, serializeNewGame } from '../src/game/snapshot';
const [file = 'public/data/world-original-normal.json', nat = 'England'] = process.argv.slice(2);
const parts = +(process.env.PARTS ?? 2);
// trinene i arbejdere som i browseren (newGamePhaseGroups = ui/startGame.ts newGameStages): spillet overdrages mellem grupperne – også efter 'base'
const groups = newGamePhaseGroups(parts);
const run = async (mode: 'whole' | 'direct' | 'clone' | 'bytes'): Promise<string> => {
  const w = JSON.parse(readFileSync(file, 'utf8')) as WorldData;
  const act = w.nations.findIndex((x) => x.name === nat), eng = w.nations.findIndex((x) => x.name === 'England');
  const user = w.clubs.find((c) => c[3] === act)![0];
  const opts = { managerName: 'S', managerNation: eng, clubId: user, activeNations: [act], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' } as never;
  let ctx: NewGameCtx | null = null;
  // whole = createGame (tsx-målingerne: soak, grid-season, lockstep)
  if (mode === 'whole') createGame(w, opts);
  else
  for (const [gi, grp] of groups.entries()) {
    for (const ph of grp) { if (ph === 'base') ctx = createGameBase(w, opts); else createGamePhase(ph, ctx!); }
    if (mode === 'direct' || gi === groups.length - 1) continue;
    // som arbejderen: packCarry, send, modtageren setGame + rng + ctx
    const g = gs(); packCarry(g); const rs = rng.state;
    if (mode === 'clone') { const h = structuredClone({ game: g, ctx, rng: rs }); setGame(h.game); rng.state = h.rng; ctx = h.ctx; }
    else { const gz = gzConcat(await serializeNewGame(g)); const g2 = await deserializeState(new Blob([gz])); setGame(g2); rng.state = rs; ctx = structuredClone(ctx); }
  }
  packCarry(gs());
  if (process.env.DUMP) { const { writeFileSync } = await import('node:fs'); writeFileSync(process.env.DUMP, JSON.stringify(gs().players)); }
  if (process.env.KEYS) { const G = gs() as unknown as Record<string, unknown>; for (const k of Object.keys(G)) console.error(k, createHash('sha1').update(JSON.stringify(G[k]) ?? '').digest('hex').slice(0, 8)); }
  return createHash('sha1').update(JSON.stringify({ ...gs(), id: 0 }, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, v[k]])) : v))).digest('hex');
};
// hver tilstand i sin egen proces (modultilstand lever ellers videre mellem to spil i samme proces)
const mode = process.env.NGB_MODE as 'whole' | 'direct' | 'clone' | 'bytes' | undefined;
if (mode) { console.log(mode, await run(mode)); process.exit(0); }
const { execFileSync } = await import('node:child_process');
const res = (['whole', 'direct', 'clone', 'bytes'] as const).map((m) => execFileSync(process.execPath, ['--import', 'tsx', process.argv[1], ...process.argv.slice(2)], { env: { ...process.env, NGB_MODE: m }, encoding: 'utf8' }).trim());
console.log(res.join('\n'));
// (30/11) kravet: whole (createGame – tsx-målingerne) == direct (browserens trin uden overdragelse) == clone == bytes. Før fulgte skriptet ikke browserens opdeling (ingen overdragelse efter 'base',
// men én mellem ønskelisternes sidste portion og 'rest') – den overdragelse gav 41 andre værdier (scanOf's gennemløb), som browseren aldrig så
const h = res.map((r) => r.split(' ')[1]);
const ok = h[0] === h[1] && h[0] === h[2] && h[2] === h[3];
console.log(ok ? 'direct == clone == bytes: IDENTISK' : 'FORSKELLIGE');
process.exit(ok ? 0 : 1);
