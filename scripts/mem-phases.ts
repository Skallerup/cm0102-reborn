// Hukommelse pr. spilstarts-trin (som browserens arbejdere): levende heap (efter gc) ved trinnets start/slut og toppen (hjerteslag/fremdrift, uden gc).
// Brug: node --expose-gc --import tsx scripts/mem-phases.ts [world-fil] [land=England]   (PREVIEW=1, PARTS=n)
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createGameBase, createGamePhase, setNewGameProgress, type NewGamePhase, type WorldData } from '../src/game/newgame';
import { setBeat } from '../src/game/beat';
import { gs, packCarry } from '../src/game/state';
const [file = 'public/data/world-original-normal.json', nat = 'England'] = process.argv.slice(2);
const MB = (n: number) => (n / 1048576).toFixed(0);
const gc = () => (globalThis as { gc?: () => void }).gc?.();
let peak = 0;
const samp = () => { const h = process.memoryUsage().heapUsed; if (h > peak) peak = h; };
setBeat(samp); setNewGameProgress(samp);
let w: WorldData | null = JSON.parse(readFileSync(file, 'utf8')) as WorldData;
const act = w.nations.findIndex((x) => x.name === nat), eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[3] === act)![0];
gc(); console.log('world parset live', MB(process.memoryUsage().heapUsed));
const step = (lbl: string, f: () => void) => { gc(); const a = process.memoryUsage().heapUsed; peak = a; f(); samp(); const p = peak; gc(); console.log(lbl.padEnd(14), 'start', MB(a), 'top', MB(p), 'slut live', MB(process.memoryUsage().heapUsed)); };
let ctx!: ReturnType<typeof createGameBase>;
step('base', () => { ctx = createGameBase(w!, { managerName: 'S', managerNation: eng, clubId: user, activeNations: [act], lang: 'en', masking: true, seed: 1, mode: 'authentic', ...(process.env.PREVIEW === '1' ? { preview: true } : {}) }); w = null; });
const parts = +(process.env.PARTS ?? 4);
const phs: NewGamePhase[] = ['fitness', 'plan', ...Array.from({ length: parts }, (_, k) => `shortlists:${k}/${parts}` as NewGamePhase), 'rest'];
for (const ph of phs) step(ph, () => createGamePhase(ph, ctx));
packCarry(gs());
console.log('fp', createHash('sha1').update(JSON.stringify(gs())).digest('hex').slice(0, 16));
