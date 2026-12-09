// dq-divcheck: budlodtrækningens multiplikator (0x84a3aa–0x84a3dd: rep>0x128e → cnt<25 ×3 / <35 ×2, ellers cnt<25 ×2) og cnt pr. division
// over sæsonen – vores spil (som cm-day-lockstep: ferie, Arsenal) mod oraklets dagsbilleder. WORLD, SEED, DIR, TO (til-dato), EVERY (dage)
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { BID_TRACE } from '../src/game/cmShortlistGame';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs(); g.manager.holiday = {};
const lastBid = new Map<number, [number, number, number, boolean]>();
BID_TRACE.on = (cid, mk, sq, rep, div) => { lastBid.set(cid, [mk, sq, rep, div]); };
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const TO = process.env.TO ?? '2001-12-29', EVERY = Number(process.env.EVERY ?? 28);
const mult = (cnt: number, rep: number) => (rep > 0x128e ? (cnt < 25 ? 3 : cnt < 35 ? 2 : 1) : cnt < 25 ? 2 : 1);
const TIER: Record<string, string> = { CM7: 'PL', CM8: 'D1', CM9: 'D2', CM10: 'D3' };
let last = '';
for (const e of ix.snaps) {
  if (e.iso <= '2001-07-14' || e.iso > TO) continue;
  if (last && (Date.parse(e.iso) - Date.parse(last)) / 86400000 < EVERY) continue;
  last = e.iso;
  const prev = new Date(Date.parse(e.iso) - 86400000).toISOString().slice(0, 10);
  while (g.date <= prev && (g.date < prev || !g.dayDone || g.pendingFixture)) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
  // vores
  const ids = Object.values(g.clubs).filter((c) => TIER[c.league ?? '']).map((c) => c.id);
  const S: Record<string, number[]> = {};
  const pl: Record<string, number[]> = {};
  for (const cid of ids) for (const sl of (g.cmPlan?.[cid]?.s ?? []) as unknown as number[][]) { const t = (pl[TIER[g.clubs[cid].league]] ??= [0, 0, 0]); if (sl[0] === 0xb) { t[0]++; if (sl[3] > -1) t[1]++; if (sl[3] > -1 && sl[5] > -1) t[2]++; } }
  console.log('  planpladser (spiller/mål/mål+bud)', JSON.stringify(pl), 'eks', JSON.stringify(g.cmPlan?.[ids[30]]?.s?.[0]));
  for (const cid of ids) { const t = lastBid.get(cid); if (!t) continue; const cnt = (t[0] + t[1]) & 0xff;
    const s = (S[TIER[g.clubs[cid].league]] ??= [0, 0, 0, 0, 0, 0, 0]); s[0] += cnt; s[1] += t[3] ? mult(cnt, t[2]) : 1; s[5] += t[0]; }
  // oraklet
  const m = loadDaySnap(ix, e); let seed = 1;
  const base: CmCtx = { m, rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
    call: (adr, ...a) => { if (adr === 0x5a0590) return getClubFinance_5a0590(base, a[0]); if (adr === 0x846920 || adr === 0x849f00 || adr === 0x844780) return slCall(c, adr, slmOf(m), ...a); if (adr === 0x8cca10) return slCall(c, adr, m.u32(0xde1f54), ...a); return cmMemCall(base, adr, ...a); } };
  const c = genCtx(base);
  const C = m.u32(0xae23b4), n = m.s32(0xae236c);
  for (let i = 0; i < Math.min(n, 2000); i++) {
    const a = C + 0x245 * i, dp = m.u32(a + 0x57); if (!dp) continue; const t = TIER[`CM${m.s32(dp)}`]; if (!t || m.s32(a) !== i) continue;
    const mk = slCall(c, 0x844540, slmOf(m), a, 0xb) & 0xff, cnt = (mk + (slCall(c, 0x53c590, 0, a, 0, 0) & 0xff)) & 0xff;
    const s = (S[t] ??= [0, 0, 0, 0, 0, 0, 0]); s[2] += cnt; s[3] += mult(cnt, m.s16(a + 0x80)); s[4]++; s[6] += mk;
  }
  console.log(e.iso, Object.entries(S).map(([k, s]) => `${k}: cnt ${s[0]}|${s[2]} mk ${s[5]}|${s[6]} Σ× ${s[1]}|${s[3]} (n ${s[4]})`).join('  '));
}
