// dq-divcheck: budlodtrækningens [esp+0xf] (0x844540(klub,0xb) + 0x53c590(klub,0,0)) pr. engelsk ligaklub – vores spilstart mod oraklets 14/7 (frø 1)
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { buildSlWantMem } from '../src/game/cmSlMem';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const ids = Object.values(g.clubs).filter((c) => /^CM(7|8|9|10)$/.test(c.league ?? '')).map((c) => c.id);
const WM = buildSlWantMem(g, ids, {});
WM.setRand(() => 0);
const ours = new Map<string, [number, number, string]>();
for (const cid of ids) { const club = WM.W.clubOf(cid); const mk = slCall(WM.c, 0x844540, slmOf(WM.c.m), club, 0xb) & 0xff, sq = slCall(WM.c, 0x53c590, 0, club, 0, 0) & 0xff; ours.set(g.clubs[cid].name, [mk, sq, g.clubs[cid].league]); }
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!; const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso >= '2001-07-14')!);
let seed = 1;
const base: CmCtx = { m, rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
  call: (adr, ...a) => { if (adr === 0x5a0590) return getClubFinance_5a0590(base, a[0]); if (adr === 0x846920 || adr === 0x849f00 || adr === 0x844780) return slCall(c, adr, slmOf(m), ...a); if (adr === 0x8cca10) return slCall(c, adr, m.u32(0xde1f54), ...a); return cmMemCall(base, adr, ...a); } };
const c = genCtx(base);
const C = m.u32(0xae23b4), n = m.s32(0xae236c);
const str = (a: number) => { let s = ''; for (let k = 0; k < 60; k++) { const ch = m.u8(a + k); if (!ch) break; s += String.fromCharCode(ch); } return s; };
const mult = (cnt: number, rep: number) => (rep > 0x128e ? (cnt < 25 ? 3 : cnt < 35 ? 2 : 1) : cnt < 25 ? 2 : 1);
const sum: Record<string, number[]> = {};
for (let i = 0; i < n; i++) {
  const a = C + 0x245 * i; if (m.s32(a) >= 2000) continue; const nm = str(a + 4), o = ours.get(nm); if (!o) continue;
  const mk = slCall(c, 0x844540, slmOf(m), a, 0xb) & 0xff, sq = slCall(c, 0x53c590, 0, a, 0, 0) & 0xff, rep = m.s16(a + 0x80);
  const mo = mult(mk + sq, rep), mu = mult(o[0] + o[1], rep);
  const s = (sum[o[2]] ??= [0, 0, 0, 0, 0]); s[0]++; s[1] += mo; s[2] += mu; s[3] += mk + sq; s[4] += o[0] + o[1];
  if (process.env.V || mo !== mu) console.log(o[2], nm, 'rep', rep, 'orakel', mk, sq, '×' + mo, 'vores', o[0], o[1], '×' + mu);
}
for (const [k, s] of Object.entries(sum)) console.log(k, 'n', s[0], 'Σ× orakel', s[1], 'vores', s[2], 'cnt orakel', s[3], 'vores', s[4]);
