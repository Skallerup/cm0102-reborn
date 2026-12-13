// Spillende stab VED klubber (exact-playstaff 13/12): oraklets repræsentation på ph-76b100-keep-snap post-<dag> – klubbens +0xcf/trænerpladser, spillerens post +0x3d/+0x69, kontrakt.  npx tsx scripts/_playstaff-club.ts
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { G } from '../src/game/cmMem';
import { npStaffMap, npStaffOf } from '../src/game/cmRetire';
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs() as any;
const day = process.env.DAY ?? '229';
const m = loadSnap(`${process.env.HOME}/cm0102-engine/oracle/runs/ph-76b100-keep-snap/post-76b100-${day}-2001.bin`);
const base = m.u32(G.STAFF) >>> 0, CB = m.u32(G.CLUBS) >>> 0, K = m.u32(m.u32(G.CM)) >>> 0, RW = m.u32(G.ROWS) >>> 0;
const str = (a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 40; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
const idOf = (st: number) => st ? (st - base) / 0x6e : -1;
const npM = npStaffMap(g);
const slots: [string, number, number][] = [['mgr', 0xcf, 1], ['ass', 0xd3, 1], ['coach', 0x19f, 5], ['scout', 0x1b3, 7], ['physio', 0x1cf, 3]];
for (const s of Object.values(g.staff) as any[]) {
  if (!s.club || s.cmId === undefined) continue;
  const p = g.players[s.cmId]; if (!p || npStaffOf(g, p, npM) !== s) continue;
  const id = p.cmMemId ?? p.id, st = base + 0x6e * id;
  const ca = m.u32(st + 0x39) >>> 0, cix = ca ? (ca - CB) / 0x245 : -1;
  const refs: string[] = [];
  if (ca) for (const [n, o, c] of slots) for (let k = 0; k < c; k++) { const v = m.u32(ca + o + 4 * k) >>> 0; if (v) { const j = idOf(v); refs.push(`${n}${k}=${j === id ? 'SPILLER' : j + ':' + str(m.u32(v + 8))}`); } }
  const kk = K + 80 * id;
  console.log(`${p.first} ${p.last} (${g.clubs[s.club].name} ix ${s.club}/${p.club}, os ${s.role} wage ${s.wage} / spiller wage ${p.contract?.wage}) id ${id}: ${str(m.u32(st + 4))} ${str(m.u32(st + 8))} +39 klubix ${cix} +3d ${m.u8(st + 0x3d)} +61 ${m.u32(st + 0x61) ? 1 : 0} +69 ${m.u32(st + 0x69) ? 1 : 0} K[+0 ${m.s32(kk)} +4 ${m.s32(kk + 4)} +c ${m.s32(kk + 0xc)}] row ${m.s32(RW + 79 * id)},${m.s32(RW + 79 * id + 4)} | klub ${refs.join(' ')}`);
}
