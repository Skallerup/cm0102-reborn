// tr-loan: kort eller lang lejeaftale – 0x842740 @0x8428e8 viljen W2 = 0x846920(staff, lejeklub, 0, 0, 1, 0) ≥ 2,75 → slut = start (kort),
// ellers periodens slut (0x8d0590). Også W1 @0x8427eb = 0x846920(staff, klub, 0, 1, status, 0) (< 3,5 → intet bud). Viljens faktorer pr. blok
// (rammen (ebp & −8) − 0xf0, som k7-lowbuy-fill) logges.
//   SIDE=o [ORSEED=1] npx tsx scripts/k7-loan-len.ts         – oraklets nye lejer mellem y23-billederne (2/23→3/9, 3/9→3/23): W2 på det forrige billede
//   SIDE=u WORLD=<world-dbs2-oraclekeep.json> SEED=1 [FROM=2003-03-01] [UNTIL=2003-03-24] npx tsx scripts/k7-loan-len.ts
//     – spillet: TRACE i selve 0x842740 (alle kald, der når 0x8428e8) fra FROM til UNTIL
// OUT=fil.json skriver rækkerne.
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx, SparseMem } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { TRACE, type X86 } from '../src/game/cmGen/x86';

const SIDE = process.env.SIDE ?? 'o';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : `${y}/${d}`);
export interface Row { side: string; date: string; staff: number; age: number; ca: number; lender: string; club: string; w1?: number; w2: number; end?: string; start?: string; blocks: Record<string, number>; k?: Record<string, number> }

// viljens blokke: [pc, log(faktor)]
let wl: { on: boolean; prev: number; pc: number; blocks: Record<string, number> } = { on: false, prev: NaN, pc: 0, blocks: {} };
const blockHook = (pc: number, R: X86) => {
  if (pc < 0x846920 || pc >= 0x849c60) return;
  if (pc === 0x846920) { wl = { on: true, prev: NaN, pc: 0, blocks: {} }; return; }
  if (pc < 0x846940) return;
  const cv = R.m.f64((((R.ebp & ~7) - 0xf0) | 0) >>> 0);
  if (cv !== wl.prev) {
    const k = Number.isFinite(wl.prev) && wl.prev > 0 && cv > 0 ? wl.pc.toString(16) : 'init';
    const f = k === 'init' ? (cv > 0 ? Math.log(cv) : -99) : Math.log(cv / wl.prev);
    wl.blocks[k] = (wl.blocks[k] ?? 0) + f; wl.prev = cv;
  }
  wl.pc = pc;
};
// kontraktfelter, som viljen kan læse (hovedkontrakten): type, status, løn, udløb
const kinfo = (m: SparseMem, k: number) => (k ? { t35: m.u8(k + 0x35) & 0x3f, s4f: m.u8(k + 0x4f) >> 4, wage: m.s32(k + 0xc), b3d: (m.u8(k + 0x3d) << 24) >> 24, b49: m.u8(k + 0x49), y: m.u16(k + 0x2f) } : {});

const rows: Row[] = [];
if (SIDE === 'o') {
  const ORSEED = Number(process.env.ORSEED ?? 1);
  const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/s${ORSEED}-3.9.60-y23-e14`)!;
  const pairs = [['2003-02-23', '2003-03-09'], ['2003-03-09', '2003-03-23']];
  for (const [a, b] of pairs) {
    const mb = loadDaySnap(ix, ix.snaps.find((s) => s.iso === b)!);
    const loansOf = (m: SparseMem) => {
      const n = m.s32(0xae2364), R0 = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050));
      const r = new Map<number, { lender: number; lclub: number; start: string; end: string }>();
      for (let id = 0; id < n; id++) {
        const ki = m.s32(R0 + 79 * id), li = m.s32(R0 + 79 * id + 4);
        if (li < 0 || ki < 0) continue;
        const L = K + 80 * li;
        r.set(id, { lender: m.s32(K + 80 * ki + 4), lclub: m.s32(L + 4), start: dayIso(m.s16(L + 0x25), m.u16(L + 0x27)), end: dayIso(m.s16(L + 0x2d), m.u16(L + 0x2f)) });
      }
      return r;
    };
    const lb = loansOf(mb);
    const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === a)!);
    const la = loansOf(m);
    const C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc);
    const nat = (cix: number) => (cix >= 0 && cix < nc ? str(m, m.u32(C + 0x245 * cix + 0x53) + 4, 51) : '');
    const div = (cix: number) => { if (cix < 0 || cix >= nc) return ''; const dv = m.u32(C + 0x245 * cix + 0x57); const d = dv ? str(m, dv + 4, 51) : ''; return TIER[d] ?? (nat(cix) === 'England' ? 'NL' : nat(cix)); };
    let seed = 12345;
    const base: CmCtx = {
      m,
      rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
      call: (adr, ...x) => {
        switch (adr) {
          case 0x5a0590: return getClubFinance_5a0590(base, x[0]);
          case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...x);
          case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...x);
        }
        try { return cmMemCall(base, adr, ...x); } catch { return 0; }
      },
    };
    const c = genCtx(base);
    const slmA = m.u32(m.u32(0xde1f54) + 0x856);
    const R0 = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050));
    for (const [id, v] of lb) {
      const o = la.get(id);
      if (o && o.lclub === v.lclub) continue;
      if (nat(v.lender) !== 'England' || v.start <= a) continue;
      const st = (S + 0x6e * id) >>> 0;
      TRACE.on = true; TRACE.f = blockHook;
      let w2 = NaN;
      try { w2 = slCall(c, 0x846920, slmA, st, (C + 0x245 * v.lclub) >>> 0, 0, 0, 1, 0) as number; } catch { /* */ }
      TRACE.on = false;
      const ki = m.s32(R0 + 79 * id);
      rows.push({ side: 'o', date: v.start, staff: id, age: m.u8(st + 0x18), ca: m.s16(st + 0x20), lender: div(v.lender), club: div(v.lclub), w2, start: v.start, end: v.end, blocks: wl.blocks, k: kinfo(m, ki >= 0 ? K + 80 * ki : 0) });
    }
  }
} else {
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { getContract } = await import('../src/game/cmMem');
  const WF = process.env.WORLD!;
  const w = JSON.parse(readFileSync(WF, 'utf8'));
  const FROM = process.env.FROM ?? '2003-03-01', UNTIL = process.env.UNTIL ?? '2003-03-24';
  type G = import('../src/game/types').GameState;
  let onDay: ((g: G) => void) | null = null;
  const lastSt = new Map<number, string>();
  const advance = (g: G, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
      g = gs(); onDay?.(g);
    }
  };
  loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', seed: Number(process.env.SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7len', advance, date: FROM });
  const g = gs();
  console.log('start', g.date);
  // TRACE i 0x842740: W1 (@0x8427eb → 0x8427f0) og W2 (@0x8428e8 → 0x8428ed)
  let cur: { st: number; club: number; w1?: number; b1?: Record<string, number> } | null = null;
  // (TRACE kommer pr. blok: 0x8427cf = W1-blokken, 0x8427fd ⇔ W1 ≥ 3,5; 0x8428dc = W2-blokken, derefter 0x8428fa ⇔ W2 ≥ 2,75, 0x84291d ⇔ < 2,75)
  let n742 = 0, inW: 0 | 1 | 2 = 0, lastCv = NaN;
  const cvHook = (pc: number, R: X86) => { blockHook(pc, R); lastCv = wl.prev; };
  TRACE.f = (pc, R) => {
    if (pc === 0x842740) { n742++; cur = null; inW = 0; return; }
    if (pc === 0x8427cf) { cur = { st: R.edi >>> 0, club: R.esi >>> 0 }; inW = 1; blockHook(0x846920, R); return; }
    if (pc === 0x8428dc && cur) { inW = 2; blockHook(0x846920, R); return; }
    if (inW && pc >= 0x846920 && pc < 0x849c60) { cvHook(pc, R); return; }
    if (inW === 1 && cur && pc >= 0x842740 && pc < 0x842b40) { cur.w1 = lastCv; cur.b1 = wl.blocks; inW = 0; if (pc !== 0x8427fd) cur = null; return; }
    if (inW === 2 && cur && (pc === 0x8428fa || pc === 0x84291d)) {
      inW = 0;
      const m = R.m as unknown as SparseMem, st = cur.st, k = getContract(m as never, st);
      const C = m.u32(0xae23b4);
      // (vores hukommelse har ikke landenes/divisionernes navne – spillets klub via klub-id +0)
      const clubDiv = (a: number) => { if (!a) return '-'; const gg = gs(), cl = gg.clubs[m.s32(a)]; if (!cl) return '?'; const nat = gg.nations[cl.nation]?.name ?? ''; const d = (gg.comps as Record<number, { name?: string }>)[cl.league]?.name ?? ''; return TIER[d] ?? (nat === 'England' ? 'NL' : nat || '?'); };
      rows.push({ side: 'u', date: gs().date.slice(0, 10), staff: m.s32(st), age: m.u8(st + 0x18), ca: m.s16(st + 0x20), lender: k ? clubDiv(C + 0x245 * m.s32(k + 4)) : '?', club: clubDiv(cur.club), w1: cur.w1, w2: pc === 0x8428fa ? Math.max(lastCv, 2.75) : Math.min(lastCv, 2.7499), blocks: wl.blocks, k: kinfo(m, k ?? 0) });
      cur = null; return;
    }
  };
  process.on('exit', () => console.log('0x842740-kald', n742));
  onDay = (gg) => { const want = new Set(rows.map((r) => r.staff)); for (const o of gg.offers as { player: number; loan?: boolean; status?: string; st?: number; buyer: number }[]) if (o.loan && want.has(o.player)) { const k = `${o.buyer}:${o.status ?? ''}/${o.st ?? ''}/${(o as { loanUntil?: string }).loanUntil?.slice(0, 10) ?? ''}`; const a = lastSt.get(o.player) ?? ''; if (!a.endsWith(k)) lastSt.set(o.player, `${a} ${gg.date.slice(5, 10)} ${k}`); } };
  TRACE.on = true;
  advance(g, UNTIL);
  TRACE.on = false;
  // udfaldet pr. sporet beslutning: lejen i spillet (p.loan), lejeflytninger fra FROM og åbne lejebud
  const g2 = gs();
  const outc = new Map<number, string>();
  for (const r of rows) {
    const p = g2.players[r.staff]; if (!p) { outc.set(r.staff, 'ingen spiller'); continue; }
    const mv = (p.moves ?? []).filter((x) => x.loan && x.date >= FROM).map((x) => `${x.date.slice(0, 10)}→${x.to}`).join(',');
    const of = (g2.offers as { player: number; loan?: boolean; status?: string; st?: number; buyer: number }[]).filter((o) => o.player === r.staff && o.loan).map((o) => `${o.buyer}:${o.status ?? ''}/${o.st ?? ''}`).join(',');
    outc.set(r.staff, `loan=${p.loan ? `${p.loan.from}→${p.club} til ${p.loan.until.slice(0, 10)}` : '-'} moves=${mv || '-'} bud=${of || '-'} forløb=${lastSt.get(r.staff) ?? '-'} hist=${JSON.stringify((g2 as { cmLoanLog?: unknown }).cmLoanLog ?? null).slice(0, 0)}`);
  }
  for (const r of rows) (r as Row & { out?: string }).out = outc.get(r.staff);
}
const lenOf = (r: Row) => (r.side === 'o' ? (r.end && r.start ? Math.round((Date.parse(r.end) - Date.parse(r.start)) / 864e5) : -1) : r.w2 >= 2.75 ? 0 : 99);
const engRows = rows.filter((r) => r.lender !== 'X' && r.lender !== '?');
const short = engRows.filter((r) => r.w2 >= 2.75).length;
console.log(`${SIDE}: ${engRows.length} lejer (engelsk udlejer), W2 ≥ 2,75: ${short}`);
const agg: Record<string, [number, number]> = {};
for (const r of engRows) for (const [b, f] of Object.entries(r.blocks)) { const e = (agg[b] ??= [0, 0]); e[0]++; e[1] += f; }
console.log('blokke (antal, middel log-faktor):', Object.entries(agg).sort((x, y) => x[1][1] / x[1][0] - y[1][1] / y[1][0]).map(([b, [n, s]]) => `${b}:${n}/${(s / n).toFixed(2)}`).join(' '));
for (const r of engRows.slice(0, 200)) console.log(` ${r.date} ${r.staff} a${r.age} ca${r.ca} ${r.lender}→${r.club} w1=${r.w1?.toFixed(2) ?? '-'} w2=${r.w2.toFixed(2)} len=${lenOf(r)} k=${JSON.stringify(r.k)} s4f=${r.k?.s4f} ${(r as Row & { out?: string }).out ?? ''}`);
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(rows));
