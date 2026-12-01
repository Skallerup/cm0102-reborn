// K7: ønskelisternes startmål – 0x840d80(køber, staff, plads, &ud, +3, 1) for udvalgte kandidater og købere på oraklets dagsbillede (14/7-01)
// og i spillets hukommelse ved spilstarten (SL_DIAG.start), med samme plads (indeks) og samme rand (n/2).
//   WORLD=<world-dbs2.json> BUY='Juventus:1,F.C. Barcelona:1' WHO='Patrick Vieira,Roberto Di Matteo' npx tsx scripts/k7-startval.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { G as GA, getContract, type CmCtx, type CmMem } from '../src/game/cmMem';
import type { WorldData } from '../src/game/newgame';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';

const BUY = (process.env.BUY ?? 'Juventus:1,F.C. Barcelona:1').split(',').map((x) => { const [n, i] = x.split(':'); return [n, Number(i)] as [string, number]; });
const WHO = (process.env.WHO ?? 'Patrick Vieira,Roberto Di Matteo').split(',');
const FIELDS = (process.env.F ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16));
const str = (m: CmMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const rnd = (n: number) => (n > 1 ? Math.floor(n / 2) : 0);
function scan(tag: string, m: CmMem, c: CmCtx, stOf: (name: string) => number, clubOf: (name: string) => number) {
  const C = m.u32(0xae23b4), slm = slmOf(m);
  for (const [bn, si] of BUY) {
    const club = clubOf(bn), cix = (club - C) / 0x245;
    if (!club) { console.log(tag, 'ingen klub', bn); continue; }
    const base = m.u32(m.u32(slm + 0xdc) + 9 * cix), s = base + 0x25 * si;
    if (process.env.PLAN && tag === 'O') for (let i = 0; i < 40; i++) { const q = base + 0x25 * i; if (m.u8(q) === 0xb && m.s32(q + 3) > 0) console.log(`O ${bn} #${i} m${m.u16(q + 1).toString(16)} g${(m.u8(q + 0x24) >> 1) & 15} +3 ${m.s32(q + 3)} +7 ${m.s32(q + 7)} +0xb ${m.s32(q + 0xb)} mål ${m.s32(q + 0xf)}`); }
    const b3 = m.s32(s + 3);
    { const ea = m.u32(slm + 0xdc) + 9 * cix, mg = m.u32(club + 0xcf), np = mg ? m.u32(mg + 0x69) : 0; console.log(`${tag} ${bn}: post +4 ${m.u8(ea + 4)} +7 ${m.u8(ea + 7)} +8 ${m.u8(ea + 8)} | manager ${mg ? str(m, m.u32(mg + 4)) + ' ' + str(m, m.u32(mg + 8)) : '-'} np+0x43 ${np ? m.u8(np + 0x43) : '-'}`); }
    { const fin = getClubFinance_5a0590(c, club); const tb = fin ? slCall(c, 0x598800, fin, 0, 0, 0, 1, 0) | 0 : NaN; console.log(`${tag} ${bn}: 0x598800 ${tb} fin ${fin ? 'ja' : 'nej'}`); }
    console.log(`${tag} ${bn} #${si}: rolle ${m.u8(s).toString(16)} m${m.u16(s + 1).toString(16)} +3 ${b3} +7 ${m.s32(s + 7)} +0xb ${m.s32(s + 0xb)} +0xf ${m.s32(s + 0xf)} +0x13 ${m.s32(s + 0x13)} +0x24 ${m.u8(s + 0x24)} | klub +0x80 ${m.s16(club + 0x80)}`);
    for (const w of WHO) {
      const st = stOf(w); if (!st) { console.log('  ingen', w); continue; }
      const k = getContract(m, st);
      const seller = k ? C + 0x245 * m.s32(k + 4) : 0;
      const out = 0x5f0f2000; m.w32(out, 0);
      const B0 = slCall(c, 0x840d80, slm, club, st, s, out, b3, 1) | 0;
      const o = m.s32(out);
      m.w32(out, 0);
      const Bm = slCall(c, 0x840d80, slm, club, st, s, out, -1, 1) | 0;
      const A = seller ? slCall(c, 0x4d1600, m.u32(GA.CM), seller, club, st, 0, 1, 1) | 0 : -1;
      const f = FIELDS.map((x) => `+${x.toString(16)}=${m.u8(st + x)}`).join(' ');
      console.log(`  ${w}: 840d80(+3) ${B0} ud ${o} | 840d80(−1) ${Bm} ud ${m.s32(out)} | asking ${A} | +0x52 ${m.s32(st + 0x52)} sælger ${seller ? (m.s32(seller) + '') : '-'} ${f}`);
    }
  }
}
{
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
  const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === (process.env.DATE ?? '2001-07-14'))!);
  const ob: CmCtx = {
    m, rand: rnd,
    call: (adr, ...a) => {
      switch (adr) {
        case 0x5a0590: return getClubFinance_5a0590(ob, a[a.length - 1]);
        case 0x846920: case 0x849f00: case 0x844780: return slCall(oc, adr, slmOf(m), ...a);
        case 0x8cca10: return slCall(oc, adr, m.u32(0xde1f54), ...a);
      }
      try { return cmMemCall(ob, adr, ...a); } catch { return 0; }
    },
  };
  const oc = genCtx(ob);
  const S = m.u32(GA.STAFF), ns = m.s32(GA.STAFF_COUNT);
  const byName = new Map<string, number>();
  for (let i = 0; i < ns; i++) { const st = S + 0x6e * i; const n = `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`.trim(); if (!byName.has(n)) byName.set(n, st); }
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  scan('O', m, oc, (n) => byName.get(n) ?? 0, (n) => { for (let i = 0; i < nc; i++) if (str(m, C + 0x245 * i + 4) === n) return C + 0x245 * i; return 0; });
}
if (!process.env.ONLY_ORACLE) {
  const { createGame } = await import('../src/game/newgame');
  const { gs } = await import('../src/game/state');
  const { SL_DIAG } = await import('../src/game/cmShortlistGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((n) => n.name === 'England');
  let done = false;
  SL_DIAG.start = (Sm) => {
    if (done) return; done = true;
    const M = Sm.M, m = M.c.m, g = gs();
    M.setRand(rnd);
    const S = m.u32(GA.STAFF);
    scan('V', m, M.c, (n) => { const p = Object.values(g.players).find((x) => x && `${x.first} ${x.last}` === n); const id = p ? Sm.memOf.get(p.id) : undefined; return id === undefined ? 0 : S + 0x6e * id; }, (n) => M.W.clubOf(w.clubs.find((c) => c[1] === n)![0]));
  };
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
  if (process.env.PLAN) {
    const { fromRow } = await import('../src/game/cmSquadPlanGame');
    const g = gs();
    for (const [bn] of BUY) {
      const cid = w.clubs.find((c) => c[1] === bn)![0];
      g.cmPlan![cid].s.map(fromRow).forEach((s, i) => { if (s.role === 0xb && (s.b3 ?? 0) > 0) { const p = g.players[s.f]; if (i === 0) { const c = g.clubs[cid], st = g.staff[c.manager ?? -1]; console.log(`V ${bn} form ${g.cmPlan![cid].fm} manager ${st?.first} ${st?.last} tac7 ${st?.tac?.[7]}`); } console.log(`V ${bn} #${i} m${s.mask.toString(16)} g${(s.b24 >> 1) & 15} +3 ${s.b3} +7 ${s.b7} +0xb ${s.bb} mål ${p ? p.last : s.f}`); } });
    }
  }
}
