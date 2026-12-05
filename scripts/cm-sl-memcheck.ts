// Kontrol: ønskelisternes hurtige hukommelse (cmSlMem.ts buildSlWantMem) mod de oprindelige byggere (cmContractGame.ts buildWantMem med full) –
// alle sider byte for byte og spillerlisten, ved spilstarten og hver dag.   npx tsx scripts/cm-sl-memcheck.ts [dage]
import { readFileSync } from 'node:fs';
process.env.CM_SL_MEMCHECK = '1';
const { createGame } = await import('../src/game/newgame');
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { gs } = await import('../src/game/state');
const { SL_ON, MEMCHECK } = await import('../src/game/cmShortlistGame');
const { SLMEM_STATS, FPDBG } = await import('../src/game/cmSlMem');
type WorldData = import('../src/game/newgame').WorldData;

SL_ON.on = true;
const days = +(process.argv[2] ?? 10);
const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const ORD = process.env.ORD === '1';
const { buildWantMem } = await import('../src/game/cmContractGame');
const { buildSlWantMem } = await import('../src/game/cmSlMem');
const { clubTable } = await import('../src/game/cmMediaGame');
const { memDiff } = await import('../src/game/cmShortlistGame');
const ordCheck = () => {
  const order = clubTable(g);
  const O = buildWantMem(g, order, { full: true, order }), M = buildSlWantMem(g, order, { order });
  const d = memDiff(O.c.m as never, M.c.m as never);
  const same = O.W.players.length === M.W.players.length && O.W.players.every(([p, st], i) => M.W.players[i][0] === p && M.W.players[i][1] === st);
  MEMCHECK.n++; MEMCHECK.pages += d.pages;
  if (d.length || !same) { MEMCHECK.bad++; console.log(`ORD ${g.date}: ${d.length} sider afviger`, d.slice(0, 5), same ? '' : 'spillerlisten afviger'); }
  (O.c.m as unknown as { release(): void }).release(); (M.c.m as unknown as { release(): void }).release();
};
if (ORD) { SL_ON.on = false; ordCheck(); }
for (let d = 0; d < days; d++) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); if (ORD) ordCheck(); }
console.log('personer / skrevet igen / genopbygninger', SLMEM_STATS, FPDBG ?? '');
console.log(`hukommelsen kontrolleret ${MEMCHECK.n} gange (${MEMCHECK.pages} sider) (til ${g.date}): ${MEMCHECK.bad} med afvigelser`);
if (MEMCHECK.bad) process.exitCode = 1;
// (5/12) mediets hukommelse (cmMediaGame.ts buildMediaMem): buildSlWantMem med `order` (klubtabellen i databasens rækkefølge, landsholdene bagefter)
// mod buildWantMem(…, { full: true, order }) – hver dag (den varige hukommelse genbruges fra dag til dag).   ORD=1 npx tsx scripts/cm-sl-memcheck.ts [dage]
