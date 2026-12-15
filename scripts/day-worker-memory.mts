// Måling af den rigtige dayWorker efter aflevering og evt. autogem. Kør via measure.mjs:
// node --expose-gc --import tsx scripts/day-worker-memory.mts [--save]
// Spillet oprettes i en separat proces, så nyt-spil-caches ikke tæller med i arbejderens hukommelse.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { deserialize, serialize } from 'node:v8';
import type { DayIn, DayOut } from '../src/ui/dayWorker';

if (process.argv.includes('--create')) {
  const { createGame } = await import('../src/game/newgame');
  const { gs, packCarry, indexSnapshot, notify } = await import('../src/game/state');
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8'));
  const eng = world.nations.findIndex((n: { name: string }) => n.name === 'England');
  const clubId = world.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0];
  createGame(world, { managerName: 'Ct', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  notify();
  gs().id = 'worker-memory';
  packCarry(gs());
  process.stdout.write(serialize({ game: gs(), idx: indexSnapshot() }));
} else {
  const save = process.argv.includes('--save');
  const worker = { onmessage: undefined as unknown as (e: { data: DayIn }) => void, postMessage: (_: DayOut) => {} };
  Object.assign(globalThis, { self: worker });
  await import('../src/ui/dayWorker');
  const { hasGame } = await import('../src/game/state');
  const sample = async (label: string) => {
    if (!global.gc) throw Error('Brug --expose-gc');
    for (let i = 0; i < 3; i++) { await new Promise<void>(r => setImmediate(r)); global.gc(); }
    const m = process.memoryUsage();
    console.log(label, 'heap / ArrayBuffers (MiB):', Math.round(m.heapUsed / 1048576), Math.round(m.arrayBuffers / 1048576));
  };
  await sample('Før');
  await new Promise<void>((resolve, reject) => {
    const start = spawnSync(process.execPath, ['--import', 'tsx', process.argv[1], '--create'], { maxBuffer: 256 * 1048576 });
    if (start.status !== 0) throw start.error ?? Error(start.stderr.toString());
    worker.postMessage = m => {
      if (m.type === 'error') return reject(Error(m.message));
      if (m.type === 'done') {
        console.log('spil', m.game?.date, createHash('sha256').update(JSON.stringify(m.game)).digest('hex').slice(0, 16));
        if (!save) resolve();
      }
      if (m.type === 'save') {
        if (!m.parts) return reject(Error(m.error ?? 'Mangler gem'));
        const hash = createHash('sha256');
        for (const part of m.parts) hash.update(part);
        console.log('gem', hash.digest('hex').slice(0, 16));
        resolve();
      }
    };
    worker.onmessage({ data: { ...deserialize(start.stdout), type: 'run', seq: 1, save,
      opts: { maxDays: 1, autoPlay: true, minOneDay: true }, env: { engine: null, lang: 'en' } } });
  });
  await sample('Efter');
  if (hasGame()) throw Error('Spillet er ikke frigivet');
}
