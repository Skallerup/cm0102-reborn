// K7: 0x83f3a0's kandidatvurdering ved spilstarten (createGame) for udvalgte købere og kandidater: afvisningskode (FR_DIAG.rej) eller
// 0x840d80's score mod +3 og grænsen.   WORLD=<world-dbs2.json> BUY=Juventus,F.C. Barcelona WHO=Patrick Vieira,Roberto Di Matteo CM_SL_SKIP=0 npx tsx scripts/k7-startpick.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { FR_DIAG, SL_DIAG, type SlMem } from '../src/game/cmShortlistGame';
import type { CmMem } from '../src/game/cmMem';

const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const BUY = new Set((process.env.BUY ?? 'Juventus,F.C. Barcelona').split(','));
const WHO = new Set((process.env.WHO ?? 'Patrick Vieira,Roberto Di Matteo').split(','));
const cname = (id: number) => w.clubs.find((c) => c[0] === id)?.[1] ?? String(id);
let SM: SlMem | null = null;
SL_DIAG.start = (S) => { SM = S; };
const who = (m: CmMem, st: number) => { const p = SM?.byMem.get(m.s32(st)); return p && WHO.has(`${p.first} ${p.last}`) ? p : null; };
const buyer = () => { const m = FR_DIAG.m!; return FR_DIAG.club ? cname(m.s32(FR_DIAG.club)) : '-'; };
const rows: string[] = [];
FR_DIAG.rej = (k, st) => { if (!BUY.has(buyer())) return; const p = who(FR_DIAG.m!, st); if (p) rows.push(`${buyer()} ← ${p.first} ${p.last}: afvist ${k}`); };
FR_DIAG.ev = (st, score, thr, lim) => { if (!BUY.has(buyer())) return; const p = who(FR_DIAG.m!, st); if (p) rows.push(`${buyer()} ← ${p.first} ${p.last} (CA ${p.ca}): score ${score} +3 ${thr} grænse ${lim}`); };
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
for (const r of rows) console.log(r);
console.log('SM', !!SM);
