// Medielisten [0xb74430] (pundit.cfg) i oraklets start 14/7-2001 mod spillets (cmPundits.ts via buildMediaMem):
//   WORLD=<world bygget med CM_DBSIZE=2> npx tsx scripts/cm-pundit-dump.ts   (30/11: begge lister ens, 10 + 104 poster)
import { homedir } from 'node:os';
import { loadSnap } from './ct-snap';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { buildMediaMem } from '../src/game/cmMediaGame';
const om = loadSnap(`${homedir()}/cm0102-engine/work-r3/snap-start/pre-194-2001.bin`);
const str = (a: number, n = 100) => { let s = ''; for (let i = 0; i < n; i++) { const ch = om.u8(a + i); if (!ch) break; s += String.fromCharCode(ch); } return s; };
const P = om.u32(0xb74430);
console.log('obj', P.toString(16), 'ctr', om.u16(P + 8));
for (const off of [0, 4]) {
  const L = om.u32(P + off); console.log('list', off, 'n', om.s16(L));
  let nd = om.u32(L + 2);
  while (nd) { const r = om.u32(nd); console.log(om.u16(r), JSON.stringify(str(r + 2)), om.s8(r + 0xca), om.s32(r + 0xcb), om.s32(r + 0xcf), om.u8(r + 0xd3)); nd = om.u32(nd + 6); }
}
const w = JSON.parse(readFileSync(process.env.WORLD ?? 'public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const M = buildMediaMem(g, Object.values(g.clubs).filter((c) => c.nation === eng).map((c) => c.id), () => 0);
const gm = M.W.c.m, GP = gm.u32(0xb74430);
console.log('GAME ctr', gm.u16(GP + 8), 'eng', eng);
for (const off of [0, 4]) {
  const L = gm.u32(GP + off); console.log('list', off, 'n', gm.s16(L));
  let nd = gm.u32(L + 2);
  while (nd) { const r = gm.u32(nd); let s = ''; for (let i = 0; i < 100 && gm.u8(r + 2 + i); i++) s += String.fromCharCode(gm.u8(r + 2 + i)); console.log(gm.u16(r), JSON.stringify(s), gm.s8(r + 0xca), gm.s32(r + 0xcb), gm.s32(r + 0xcf), gm.u8(r + 0xd3)); nd = gm.u32(nd + 6); }
}
