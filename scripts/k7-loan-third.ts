// K7 leje, sæson 2: udlejede spillere fra engelske klubber som mål/bud/køb hos TREDJEKLUBBER (hverken udlejer eller lejer) + viljen 0x846920 for lejerne i marts.
// Pr. billede (hver 14. dag fra 14/7-02; oraklets y23-billeder mod spillet ved D−1): antal udlejede (nL), hvor mange er permanent mål hos en tredje engelsk klub (tP),
// lejemål (tL), har permanente bud (bP, pr. tilstand) og blev solgt siden forrige billede (sold: third/loanclub/back – kun før lejens slutdato).
// Marts (WILL=1, fra 2003-03-01): viljen 0x846920(staff, lejeklub, 0, 0, 1, 0) for hver udlejet + lejer (nation/division) + lejemålene (loan slots) med deres vilje.
//   WORLD=<world-dbs2.json> CM_SEED=n ORSEED=n [UNTIL=2003-03-31] [ONLY_ORACLE=1] [OUT=fil.json] node scripts/measure.mjs -- npx tsx scripts/k7-loan-third.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type CmCtx, type SparseMem } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

const E = `${homedir()}/cm0102-engine`;
const ORSEED = Number(process.env.ORSEED ?? 1);
const UNTIL = process.env.UNTIL ?? '2003-03-31';
const WILL = process.env.WILL !== '0';
const Y23 = `${E}/oracle/daysnap/s${ORSEED}-3.9.60-y23-e14`;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const OUT = 0x00330000;
const mon = (iso: string) => iso.slice(0, 7);

interface Snap { iso: string; nL: number; tP: number; tL: number; bP: number; bL: number; bst: Record<string, number>; sold: Record<string, number>; soldN: number }
interface WillRow { lender: string; ldiv: string; club: string; cdiv: string; cnat: string; will: number; age: number; ca: number }
interface Res { snaps: Snap[]; will: Record<string, WillRow[]>; slotWill: Record<string, WillRow[]> }
const emptySnap = (iso: string): Snap => ({ iso, nL: 0, tP: 0, tL: 0, bP: 0, bL: 0, bst: {}, sold: {}, soldN: 0 });
const bump = (o: Record<string, number>, k: string) => { o[k] = (o[k] ?? 0) + 1; };

// ---------------------------------------------------------------- oraklet
function oracleSide(): Res {
  const ix = readDaySnapIndex(Y23)!;
  const res: Res = { snaps: [], will: {}, slotWill: {} };
  let prev: Map<number, { lender: number; lclub: number; end: string }> | null = null;
  for (const e of ix.snaps.filter((s) => s.iso <= UNTIL).sort((a, b) => a.iso.localeCompare(b.iso))) {
    const m = loadDaySnap(ix, e);
    const n = m.s32(0xae2364), rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc);
    const nat = (cix: number) => (cix >= 0 && cix < nc ? str(m, m.u32(C + 0x245 * cix + 0x53) + 4, 51) : '');
    const div = (cix: number) => { if (cix < 0 || cix >= nc) return ''; const dv = m.u32(C + 0x245 * cix + 0x57); const d = dv ? str(m, dv + 4, 51) : ''; return TIER[d] ?? (nat(cix) === 'England' ? 'NL' : d); };
    const isEng = (cix: number) => nat(cix) === 'England';
    const sn = emptySnap(e.iso);
    const cur = new Map<number, { lender: number; lclub: number; end: string }>();
    const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '?');
    for (let id = 0; id < n; id++) {
      const ki = m.s32(rows + 79 * id), li = m.s32(rows + 79 * id + 4);
      if (li < 0 || ki < 0) continue;
      const lender = m.s32(K + 80 * ki + 4);
      if (!isEng(lender)) continue;
      cur.set(id, { lender, lclub: m.s32(K + 80 * li + 4), end: dayIso(m.s16(K + 80 * li + 0x2d), m.u16(K + 80 * li + 0x2f)) });
    }
    sn.nL = cur.size;
    // mål: pladser
    const slm = m.u32(m.u32(0xde1f54) + 0x856), tgtP = new Set<number>(), tgtL = new Set<number>();
    const slotTargets: { buyer: number; id: number }[] = [];
    for (let cix = 0; cix < nc; cix++) {
      if (!isEng(cix)) continue;
      const base = m.u32(m.u32(slm + 0xdc) + 9 * cix); if (!base) continue;
      for (let i = 0; i < 40; i++) {
        const s = base + 0x25 * i, f = m.s32(s + 0xf), h = m.s32(s + 0x13);
        if (f < 0 || f === h) continue;
        const L = cur.get(f); if (!L || L.lender === cix || L.lclub === cix) continue;
        if (m.u8(s) === 0xb && (m.u8(s + 0x24) & 1)) { tgtL.add(f); slotTargets.push({ buyer: cix, id: f }); } else tgtP.add(f);
      }
    }
    sn.tP = tgtP.size; sn.tL = tgtL.size;
    // bud
    const tm = m.u32(0xde1f54), tab = m.u32(tm), no = m.s32(tm + 8);
    for (let i = 0; i < no && i < 20000; i++) {
      const o = m.u32(tab + 4 * i); if (!o) continue;
      const pl = m.s32(o + 0xc), buyer = m.s32(o + 8), L = cur.get(pl); if (!L || L.lender === buyer || L.lclub === buyer || !isEng(buyer)) continue;
      if (m.u8(o + 0x1f)) sn.bL++; else { sn.bP++; bump(sn.bst, m.u8(o + 0x2c).toString(16)); }
    }
    // solgt
    if (prev) for (const [id, v] of prev) {
      if (v.end <= e.iso) continue;
      const c = cur.get(id); if (c && c.lender === v.lender && c.lclub === v.lclub) continue;
      const ki = m.s32(rows + 79 * id), now = ki >= 0 ? m.s32(K + 80 * ki + 4) : -2;
      const kind = c ? 'ny leje' : now === v.lender ? 'back' : now === v.lclub ? 'loanclub' : 'third';
      bump(sn.sold, kind); sn.soldN++;
    }
    prev = cur;
    res.snaps.push(sn);
    console.log(`  oraklet ${e.iso}: nL ${sn.nL} tP ${sn.tP} tL ${sn.tL} bP ${sn.bP} sold ${JSON.stringify(sn.sold)}`);
    if (WILL && e.iso >= '2003-03-01') {
      let seed = 12345;
      const miss = new Map<number, number>();
      const base: CmCtx = {
        m,
        rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
        call: (adr, ...a) => {
          switch (adr) {
            case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
            case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
            case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
          }
          try { return cmMemCall(base, adr, ...a); } catch { miss.set(adr, (miss.get(adr) ?? 0) + 1); return 0; }
        },
      };
      const c = genCtx(base);
      const slmA = m.u32(m.u32(0xde1f54) + 0x856);
      const will = (id: number, cix: number) => { m.w32(OUT, 0); try { return slCall(c, 0x846920, slmA, (S + 0x6e * id) >>> 0, (C + 0x245 * cix) >>> 0, 0, 0, 1, OUT) as number; } catch { return NaN; } };
      const age = (id: number) => (Date.parse(e.iso) - Date.parse(new Date(Date.UTC(m.s16(S + 0x6e * id + 0x12), 0, 1 + m.s16(S + 0x6e * id + 0x10))).toISOString().slice(0, 10))) / (365.25 * 864e5);
      const row = (id: number, buyer: number, lender: number): WillRow => ({ lender: nat(lender) + '/' + div(lender), ldiv: div(lender), club: String(buyer), cdiv: div(buyer), cnat: nat(buyer), will: will(id, buyer), age: age(id), ca: m.s16(S + 0x6e * id + 0x20) });
      res.will[e.iso] = [...cur].map(([id, v]) => row(id, v.lclub, v.lender));
      res.slotWill[e.iso] = slotTargets.map((t) => row(t.id, t.buyer, cur.get(t.id)!.lender));
    }
  }
  return res;
}

// ---------------------------------------------------------------- spillet
async function ourSide(): Promise<Res> {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const { gs } = await import('../src/game/state');
  const { fromRow } = await import('../src/game/cmSquadPlanGame');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const { G } = await import('../src/game/cmMem');
  const { TRACE } = await import('../src/game/cmGen/x86');
  const { loadOrCreate } = await import('./lib/snapshot');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  const advance = (g: GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  void createGame;
  let g: GameState = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7third', advance, date: '2002-07-13' });
  g = gs();
  const ix = readDaySnapIndex(Y23)!;
  const res: Res = { snaps: [], will: {}, slotWill: {} };
  const isEng = (cid: number) => g.clubs[cid]?.nation === eng;
  const divOf = (cid: number) => { const c = g.clubs[cid]; if (!c) return ''; const d = g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? ''; return TIER[d] ?? (c.nation === eng ? 'NL' : d); };
  const natOf = (cid: number) => g.nations[g.clubs[cid]?.nation ?? -1]?.name ?? '';
  let prev: Map<number, { lender: number; lclub: number; end: string }> | null = null;
  const cands: { date: string; buyer: string; bdiv: string; bnat: string; lender: string; ldiv: string; will: number }[] = [];
  for (const e of ix.snaps.filter((s) => s.iso <= UNTIL).sort((a, b) => a.iso.localeCompare(b.iso))) {
    const stop = new Date(Date.parse(e.iso) - 86400000).toISOString().slice(0, 10);
    advance(g, stop);
    g = gs();
    const sn = emptySnap(e.iso);
    const cur = new Map<number, { lender: number; lclub: number; end: string }>();
    for (const p of Object.values(g.players)) if (p.loan && !p.virtual && isEng(p.loan.from)) cur.set(p.id, { lender: p.loan.from, lclub: p.club, end: p.loan.until.slice(0, 10) });
    sn.nL = cur.size;
    const tgtP = new Set<number>(), tgtL = new Set<number>(), slotTargets: { buyer: number; id: number }[] = [];
    for (const c of Object.values(g.clubs)) {
      if (!isEng(c.id)) continue;
      const st = g.cmPlan?.[c.id]; if (!st) continue;
      for (const s of st.s.map(fromRow)) {
        if (s.f < 0 || s.f === s.s13) continue;
        const L = cur.get(s.f); if (!L || L.lender === c.id || L.lclub === c.id) continue;
        if (s.role === 0xb && (s.b24 & 1)) { tgtL.add(s.f); slotTargets.push({ buyer: c.id, id: s.f }); } else tgtP.add(s.f);
      }
    }
    sn.tP = tgtP.size; sn.tL = tgtL.size;
    for (const o of [...g.offers, ...(g.cmTmKept ?? [])] as { player: number; buyer: number; loan?: boolean; st?: number; status?: string }[]) {
      const L = cur.get(o.player); if (!L || L.lender === o.buyer || L.lclub === o.buyer || !isEng(o.buyer)) continue;
      if (o.loan) sn.bL++; else { sn.bP++; bump(sn.bst, o.st !== undefined ? o.st.toString(16) : o.status ?? '?'); if (process.env.DBG) { const x = o as unknown as Record<string, unknown>; const L = cur.get(o.player)!; console.log(`    BUD ${e.iso} p${o.player} ${g.clubs[o.buyer]?.name} (${divOf(o.buyer)}) på ${g.players[o.player]?.last} ${g.clubs[L.lender]?.name}→${g.clubs[L.lclub]?.name} slut ${L.end} st=${x.status ?? x.st} fut=${x.cmFut} ai=${x.cmAi} k=${x.cmK} cr=${x.created} resp=${x.respondBy} fee=${x.fee} sell=${x.seller}`); } }
    }
    if (prev) for (const [id, v] of prev) {
      if (v.end <= e.iso) continue;
      const c = cur.get(id); if (c && c.lender === v.lender && c.lclub === v.lclub) continue;
      const p = g.players[id]; const now = p ? (p.loan ? p.loan.from : p.club) : -2;
      const kind = c ? 'ny leje' : now === v.lender ? 'back' : now === v.lclub ? 'loanclub' : 'third';
      bump(sn.sold, kind); sn.soldN++;
    }
    prev = cur;
    res.snaps.push(sn);
    console.log(`  spillet ${e.iso} (${g.date}): nL ${sn.nL} tP ${sn.tP} tL ${sn.tL} bP ${sn.bP} sold ${JSON.stringify(sn.sold)}`);
    if (WILL && e.iso >= '2003-03-01') {
      const S = buildSlMem(g), m = S.m;
      const st0 = m.u32(G.STAFF), C = m.u32(G.CLUBS);
      const age = (p: GameState['players'][number]) => (Date.parse(e.iso) - Date.parse(p.dob)) / (365.25 * 864e5);
      const will = (pid: number, cid: number) => { const id = S.memOf.get(pid); if (id === undefined) return NaN; m.w32(OUT, 0); try { return slCall(S.c, 0x846920, S.slm, (st0 + 0x6e * id) >>> 0, (C + 0x245 * cid) >>> 0, 0, 0, 1, OUT) as number; } catch { return NaN; } };
      const row = (pid: number, buyer: number, lender: number): WillRow => ({ lender: natOf(lender) + '/' + divOf(lender), ldiv: divOf(lender), club: g.clubs[buyer]?.name ?? '', cdiv: divOf(buyer), cnat: natOf(buyer), will: will(pid, buyer), age: age(g.players[pid]), ca: g.players[pid].ca });
      res.will[e.iso] = [...cur].map(([id, v]) => row(id, v.lclub, v.lender));
      res.slotWill[e.iso] = slotTargets.map((t) => row(t.id, t.buyer, cur.get(t.id)!.lender));
    }
  }
  void TRACE; void cands;
  return res;
}

const out: { o: Res; u?: Res } = { o: oracleSide() };
if (!process.env.ONLY_ORACLE) out.u = await ourSide();
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(out));
