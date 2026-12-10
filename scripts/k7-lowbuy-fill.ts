// K7 lavligakøb (2/12, efter k7-loan-nltarget): den oversatte 0x83f3a0 på KØBSpladserne (rolle 0xb, +0x24 bit 0 = 0; LOAN=1 lejepladserne) hos engelske klubber på dato D – på oraklets
// dagsbillede (SIDE=o) og på spillets hukommelse buildSlMem (SIDE=u) – plus pladsens nuværende mål +0xf. Tabel: købers division → målets division.
//   SIDE=o [ORSEED=1] D=2003-01-12 DIR=<daysnap> npx tsx scripts/k7-lowbuy-fill.ts
//   SIDE=u REAL=1 WORLD=<world-dbs2-oraclekeep.json> SEED=1 D=2003-01-12 npx tsx scripts/k7-lowbuy-fill.ts   (REAL=1 nødvendig: uden gives 0x846920 → 0x4a4850 fejlboks)
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx, CmMem } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { ensureCmp } from '../src/game/cmShortlistGame';
import { PC_HOOK, TRACE } from '../src/game/cmGen/x86';
import { getContract } from '../src/game/cmMem';
import { deservedStatus_4ca470 } from '../src/game/cmContractWant';
import { withMediaImpls, MEDIA_GEN } from '../src/game/cmMediaGame';
import { euCitizen_53d740, JUDGE_DIAG, shownAttr_544410 } from '../src/game/cmValue';
import { implGet, registerImpl } from '../src/game/cmGen/x86';
import { GEN } from '../src/game/cmGen/index';
const s16v = (x: number) => (x << 16) >> 16;

const SIDE = process.env.SIDE ?? 'o', D = process.env.D ?? '2004-05-30', LOAN = !!process.env.LOAN, SEED = +(process.env.ORSEED ?? process.env.SEED ?? 1);
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
let m!: CmMem;
let seasonOf: (cid: number) => number;
let realC: CmCtx | null = null;
let whyU: ((cp: number, st: number) => string) | null = null;
let tierHook: ((a: number) => string) | null = null, ncHook = 0, nameHook: ((st: number) => string) | null = null;
const miss = new Map<number, number>();
let seed = 12345 + SEED;
if (SIDE === 'o') {
  const dir = process.env.DIR ?? `${homedir()}/cm0102-engine/oracle/daysnap/s${SEED}-3.9.60-y23-e14`; void DEFAULT_DAYSNAP;
  const ix = readDaySnapIndex(dir)!;
  m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === D)!) as unknown as CmMem;
  seasonOf = (cid) => m.u8(m.u32(m.u32(0xde1f54) + 0x91c) + 16 * cid);   // 0x579e46: TM +0x91c, 16 byte pr. klub
} else {
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const WF = process.env.WORLD!;
  const w = JSON.parse(readFileSync(WF, 'utf8'));
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const advance = (g: any, until: string) => {
    g.manager.holiday = {};
    while (g.date < until) {
      if (!g.userClub) { const offer = g.jobOffers.find((id: number) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7-holiday-2', advance });
  console.log('dato', g.date.slice(0, 10));
  const SM = buildSlMem(g); m = SM.m; if (process.env.REAL) realC = SM.c;
  { const R2 = await import('../src/game/rules2001');
    whyU = (cp, st) => { const cl = g.clubs[m.s32(cp)], p = SM.byMem.get(m.s32(st)) as any, k = getContract(m, st); if (!cl || !p || !k) return 'np'; const home = g.clubs[m.s32(k + 4)];
      const r = R2.cmLoanRules(cl, home, p); if (!r.ok) return `rules${r.why.toString(16)}`; return R2.cmLoanSellerOk(cl, home, p) ? 'ok' : `seller:${g.nations[home?.nation]?.name}`; }; }
  nameHook = (st) => { const p = SM.byMem.get(m.s32(st)) as { first?: string; last?: string } | undefined; return p ? `${p.first ?? ''} ${p.last ?? ''}`.trim() : '?'; };
  const since = `${+g.date.slice(0, 4) - (g.date.slice(5, 10) < '06-20' ? 1 : 0)}-06-20`, sea = new Map<number, number>();
  for (const q of Object.values(g.players)) if (q.moves) for (const mv of q.moves) if (mv.loan && mv.date >= since) sea.set(mv.to, (sea.get(mv.to) ?? 0) + 1);
  seasonOf = (cid) => sea.get(cid) ?? 0;   // rules2001.ts loanCounts
  const engN = g.nations.findIndex((x: { name: string }) => x.name === 'England');
  tierHook = (a) => { if (!a || m.u32(0xae23b4) + 0x245 * m.s32(a) !== a) return '-'; const cl = g.clubs[m.s32(a)]; if (!cl || cl.nation !== engN) return 'X'; return TIER[g.comps[cl.league]?.name ?? g.leagues[cl.league]?.name ?? ''] ?? 'NL'; };
  ncHook = Math.max(...Object.keys(g.clubs).map(Number)) + 1;
}
// samme funktioner på begge sider (kun hukommelsen er forskellig): de oversatte (genCtx) + cmMemCall; frasorteringens genvej (PC_HOOK) slået fra.
ensureCmp(); if (!process.env.REAL || process.env.NOHOOK) { delete PC_HOOK[0x83fa25]; delete PC_HOOK[0x843063]; }
{ const dt = (a: number) => { const y = m.u16(a + 2), d = m.s16(a); return y > 1900 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : `${y}/${d}`; }; console.log('DATOER', [0xae2c90, 0xae1010, 0xae1030, 0xae1040, 0xae1048, 0xae1058, 0xae1060, 0xae1090].map((a) => `${a.toString(16)}=${dt(a)}`).join(' ')); }
const K = () => m.u32(m.u32(0xae1050)), ROWS = m.u32(0xae2d0c), CL = m.u32(0xae23b4);
const loanees = new Map<number, number>();   // klubindeks → lejede i truppen (kontraktrækkens +4)
{ const S = m.u32(0xae23bc), n = m.s32(0xae2364); for (let id = 0; id < n; id++) { if (!m.u32(S + 0x6e * id + 0x61)) continue; const lo = m.s32(ROWS + 79 * id + 4); if (lo < 0) continue; const ci = m.s32(K() + 80 * lo + 4); loanees.set(ci, (loanees.get(ci) ?? 0) + 1); } }
const WHY = 0x5e7f0080;
/** can_loan_player 0x8d0040 i hukommelsen (som canLoan_8d0040): kontrakt ≠ 5, ikke udlejet, job 0xb, 0x8ce990, og Englands 0x579d60 (PL fra samme
 *  liga, 2 lejede i truppen; vinduet åbent i marts før sidste torsdag; sæsontælleren: oraklet TM +0x91c, os rules2001.ts loanCounts) – samme stub på begge sider */
const ldbg: Record<string, number> = {};   // LDBG=1: canLoan-afvisningens grund pr. kandidatens division
const canLoan = (club: number, st: number) => { const r = canLoan0(club, st); if (process.env.LDBG) { const x = `${stTier(st)}:${r === 1 ? 'ok' : ldWhy}`; ldbg[x] = (ldbg[x] ?? 0) + 1; } return r === 1 ? 1 : 0; };
let ldWhy = '';
const canLoan0 = (club: number, st: number) => {
  const k = getContract(m, st); ldWhy = 'k';
  if (!k || (m.u8(k + 0x35) & 0x3f) === 5) return 0;
  ldWhy = 'lejet'; if (m.s32(ROWS + 79 * m.s32(st) + 4) >= 0) return 0;
  ldWhy = 'job'; if (m.u8(st + 0x3d) !== 0xb) return 0;
  m.w16(WHY, 0);
  if (!slCall(c, 0x8ce990, m.u32(0xde1f54), st, club, WHY, 0)) { ldWhy = `8ce990/${m.u16(WHY)}`; return 0; }
  const home = CL + 0x245 * m.s32(k + 4);
  if (tierOfAdr(club) !== 'X') {
    const dv = m.u32(club + 0x57);
    ldWhy = 'samme'; if (dv && dv === m.u32(home + 0x57) && tierOfAdr(club) === 'PL') return 0;
    ldWhy = 'sæson'; if (seasonOf(m.s32(club)) >= 5) return 0;
    ldWhy = 'lejede'; if ((loanees.get(m.s32(club)) ?? 0) >= 2) return 0;
  }
  return 1;
};
const base: CmCtx = {
  m,
  rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
  call: (adr, ...a) => {
    switch (adr) {
      case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
      case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
      case 0x8d0040: { const n = a.length; return canLoan(a[n - 3] >>> 0, a[n - 2] >>> 0); }
      // 0x8c7950's bsearch-sammenligning 0x8e55c0 (14-bytes poster efter staff-id, −1 sidst) og FIFA_RANKINGS::count_results_in_period 0x58d710
      // (this = [0x?], nation, fra (måned, år), til (måned, år)) – oversat fra exe'en, så oraklets arbejdstilladelser er retvisende
      case 0x8e55c0: { const x = m.s32(a[0] >>> 0), y = m.s32(a[1] >>> 0); if (x === -1 && y === -1) return 0; if (x === -1) return 1; if (y === -1) return -1; return (x - y) | 0; }
      case 0x58d710: {
        const fr = a[0] >>> 0, lo = (a[2] << 24 >> 24) + 12 * (a[3] & 0xffff), hi = (a[4] << 24 >> 24) + 12 * (a[5] & 0xffff);
        const row = m.u32(fr) + 44 * m.s32(a[1] >>> 0), res = m.u32(row + 4); let k = 0;
        for (let i = m.s16(row + 0xa) - 1; i >= 0; i--) { const e = res + 5 * i, v = m.u8(e + 2) + 12 * m.u16(e + 3); if (v < lo) break; if (v <= hi) k++; }
        return k & 0xffff;
      }
    }
    if (adr === 0x5e8290 && process.env.DBG && !miss.has(adr)) console.log('0x5e8290', a.map((x) => `${(x >>> 0).toString(16)}:${str(x >>> 0, 80)}`).join(' | '));
    if (MEDIA_GEN[adr]) return MEDIA_GEN[adr](c, 0, a);
    try { return cmMemCall(base, adr, ...a); } catch { miss.set(adr, (miss.get(adr) ?? 0) + 1); return 0; }
  },
};
const c = genCtx(base);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const ch = m.u8(a + i); if (!ch) break; s += String.fromCharCode(ch); } return s.trim(); };
const C = m.u32(0xae23b4), nc = ncHook || m.s32(0xae235c);
const tierOfAdr = (a: number) => {
  if (tierHook) return tierHook(a);
  if (!a) return '-';
  if (str(m.u32(a + 0x53) + 4, 51) !== 'England') return 'X';
  const dv = m.u32(a + 0x57); return TIER[dv ? str(dv + 4, 51) : ''] ?? 'NL';
};
const stTier = (st: number) => (st ? tierOfAdr(m.u32(st + 0x39)) : '-');
const S0 = m.u32(0xae23bc);
if (process.env.PROBE) { for (const id of process.env.PROBE.split(',').map(Number)) { const st = S0 + 0x6e * id, k = getContract(m, st); console.log('PROBE', id, str(m.u32(st + 0x39) + 4), stTier(st), k ? `t${m.u8(k + 0x35) & 0x3f} exp ${m.u16(k + 0x2f)}/${m.s16(k + 0x2d)} ds ${deservedStatus_4ca470(m, st, k)} x49 ${m.u8(k + 0x49)} k4e ${m.u8(k + 0x4e)}` : 'ingen kontrakt', 'v52', m.s32(st + 0x52), 'age', m.u8(st + 0x22)); } process.exit(0); }
// STAT=1: alle kontrakter i hukommelsen pr. klubbens division – type +0x35&0x3f, trupstatus +0x4f>>4, +0x49 (fortsætter bagefter)
if (process.env.STAT) {
  const h: Record<string, Record<string, number>> = {}, n = m.s32(0xae2364);
  for (let id = 0; id < n; id++) { const st = S0 + 0x6e * id; if (!m.u32(st + 0x61)) continue; const k = getContract(m, st); if (!k) continue;
    const t = stTier(st), o = (h[t] ??= {}); const inc2 = (x: string) => { o[x] = (o[x] ?? 0) + 1; };
    inc2('n'); inc2(`t${m.u8(k + 0x35) & 0x3f}`); inc2(`s${m.u8(k + 0x4f) >> 4}`); if (m.u8(k + 0x49)) inc2('b49'); }
  console.log('STAT', JSON.stringify(h)); if (process.env.STAT === 'only') process.exit(0);
}
// EXP=1: kontrakternes udløb (+0x2d) for spillere i PL-klubber pr. udløbsmåned og fortjent status (0x4ca470), derefter slut
if (process.env.EXP) {
  const h: Record<string, Record<string, number>> = {}, n = m.s32(0xae2364);
  for (let id = 0; id < n; id++) { const st = S0 + 0x6e * id; if (stTier(st) !== 'PL') continue; const k = getContract(m, st); if (!k || (m.u8(k + 0x35) & 0x3f) !== 2) continue;
    const y = m.u16(k + 0x2f), d = m.s16(k + 0x2d), ds = deservedStatus_4ca470(m, st, k); const mo = y > 1900 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 7) : `${y}`;
    (h[`st${ds}`] ??= {})[mo] = (h[`st${ds}`][mo] ?? 0) + 1; (h.all ??= {})[mo] = (h.all[mo] ?? 0) + 1; }
  for (const [k, o] of Object.entries(h)) console.log('EXP', k, JSON.stringify(Object.entries(o).sort()));
  process.exit(0);
}
const slm = slmOf(m), ents = m.u32(slm + 0xdc);
// GATE=1 (tr-loan, 3/12): make_club_bids 0x84a020 kørt én gang pr. klub på hukommelsen (samme oversatte kode begge sider) – lejevejens led pr. købers
// division: 0x84aa05 lejeplads med mål (+0xf > −1, +0x17 = −1), 0x84aa38 0x8d0040 ok, 0x84aaeb ingen åbne bud (0x8cdc90/0x8c5e40), 0x84ab52 rand-porten
// (rand(+0xb) > rand(omdømme/10), ellers rand(+0xb) > rand(2·omdømme)) bestået → 0x842740. Pr. bestået: målets alder og hovedkontraktens trupstatus +0x4f>>4.
// GSTATE=1 (tr-loan, 3/12): 0x5cccd0's port pr. købers division – postens +4 (tilstand), +8 (tæller) og 0x844540(klub, −1) (pladser med bud);
// +4 = 2 og 0x844540 = 0 → 0x83a730 hver dag (0x844660 slipper friske mål dagen efter)
if (process.env.GSTATE) {
  const G: Record<string, Record<string, number>> = {};
  for (let ix = 0; ix < nc; ix++) {
    const club = C + 0x245 * ix, e = ents + 9 * ix, t = tierOfAdr(club); if (t === '-' || !m.u32(e)) continue;
    const b = slCall(realC ?? c, 0x844540, slm, club, -1) & 0xff, st = m.u8(e + 4), n = m.u8(e + 8);
    const o = (G[t] ??= {}); const inc2 = (k: string) => { o[k] = (o[k] ?? 0) + 1; };
    inc2(`s${st}`); inc2(`bud${b > 0 ? '>0' : '0'}`); if (st === 2 && !b) inc2('DAGLIG'); inc2(`n${n < 30 ? '<30' : n < 100 ? '<100' : '≥100'}`);
  }
  console.log(`GSTATE ${SIDE === 'o' ? 'oraklet' : 'os'} frø ${SEED} ${D}`);
  for (const t of ['PL', 'D1', 'D2', 'D3', 'NL', 'X']) if (G[t]) console.log(` ${t}`, JSON.stringify(Object.fromEntries(Object.entries(G[t]).sort())));
  process.exit(0);
}
if (process.env.GATE) {
  const G: Record<string, Record<string, number>> = {}, P: Record<string, number> = {}; let gT = '', gErr = 0;
  const gi = (k: string) => { (G[gT] ??= {})[k] = (G[gT][k] ?? 0) + 1; };
  // P(rand(a) > rand(b)), rand(n) ∈ [0, n)
  const rp = (a: number, b: number) => { if (a <= 0) return 0; if (b <= 0) return (a - 1) / a; let s = 0; for (let x = 0; x < a; x++) s += Math.min(x, b) / b; return s / a; };
  const SLOT = (R: { esp: number }) => m.u32(m.u32((R.esp + 0x18) >>> 0)) + m.s32((R.esp + 0x1c) >>> 0);
  let gLast = '';
  TRACE.f = (pc, R) => {
    const key = `${pc}:${R.esp}:${m.s32((R.esp + 0x1c) >>> 0)}:${R.ebx}`; if (key === gLast) return; gLast = key;
    if (pc === 0x84aa05) { gi('a:loan+mål'); gi(`a>${stTier(R.esi >>> 0)}`); }
    else if (pc === 0x84aa38) { gi('b:8d0040'); gi(`b>${stTier(R.esi >>> 0)}`); }
    else if (pc === 0x84aaeb) {
      gi('c:ingenbud'); const s = SLOT(R), b = m.s32(s + 0xb), rep = m.s16((R.ebx >>> 0) + 0x80), p1 = rp(b, Math.trunc(rep / 10));
      P[gT] = (P[gT] ?? 0) + p1 + (1 - p1) * rp(b, 2 * rep);
      gi(`b${b < 0 ? '<0' : b < 50 ? '<050' : b < 100 ? '<100' : b < 200 ? '<200' : b < 400 ? '<400' : '≥400'}`);
    } else if (pc === 0x84ab52) { gi('d:rand ok'); const st = R.esi >>> 0, k = getContract(m, st); gi(`age${m.u8(st + 0x18)}`); if (k) gi(`s4f${m.u8(k + 0x4f) >> 4}`); }
  };
  TRACE.on = true;
  withMediaImpls(() => {
    for (let ix = 0; ix < nc; ix++) {
      const club = C + 0x245 * ix, e = ents + 9 * ix; gT = tierOfAdr(club); if (gT === '-' || !m.u32(e)) continue;
      if (m.u8(e + 4) === 1 && m.u8(e + 8) < 100) gi('e:ok');
      try { slCall(realC ?? c, 0x84a020, slm, club); } catch (x) { gi('ERR'); if (!gErr++) console.log('ERR', String(x).slice(0, 200)); }
    }
  });
  TRACE.on = false;
  console.log(`GATE ${SIDE === 'o' ? 'oraklet' : 'os'} frø ${SEED} ${D}; ikke porterede: ${[...miss].map(([a, k]) => `0x${a.toString(16)}×${k}`).join(' ') || 'ingen'}`);
  for (const t of ['PL', 'D1', 'D2', 'D3', 'NL', 'X']) if (G[t]) console.log(` ${t} forv.pass ${(P[t] ?? 0).toFixed(1)}`, JSON.stringify(Object.fromEntries(Object.entries(G[t]).sort())));
  if (process.env.LDBG) console.log("LDBG", JSON.stringify(ldbg));
  process.exit(0);
}
// ASR=1 (tr-target r10): PL-klubbernes vurderingsmænd (0x840ded: manageren +0xcf og spejderne +0x1b3, 7) – ikke-spillerpostens +4 (0x544410 → Judging
// 5/6), job +0x3d, land, de skjulte bytes np+0x0e..+0x22, og den valgte e for en engelsk kandidat (kendskab 0 → a5+5/a5 eller a6) pr. klub; derefter slut
if (process.env.ASR) {
  const ja = (np: number, b: number) => { const x = (m.s16(np + 4) + 2 * b) * 0.05 + 10, y = (x * x * 0.1 + x) / 3 + 0.5; return Math.trunc(y > 1 ? (y < 20 ? y : 20) : 1); };
  const out: unknown[] = []; const H: Record<string, number> = {}; const hi = (k: string) => { H[k] = (H[k] ?? 0) + 1; };
  for (let ix = 0; ix < nc; ix++) {
    const club = C + 0x245 * ix; if (tierOfAdr(club) !== (process.env.ASR_T ?? 'PL')) continue;
    const mg = m.u32(club + 0xcf), mnp = mg ? m.u32(mg + 0x69) : 0;
    const sc: number[] = []; for (let i = 0; i < 7; i++) { const p = m.u32(club + 0x1b3 + 4 * i); if (p && m.u32(p + 0x69)) sc.push(p); }
    const d = (p: number) => { const np = m.u32(p + 0x69); return { ca: m.s16(np + 4), pa: m.s16(np + 6), job: m.u8(p + 0x3d), j5: ja(np, 5), j6: ja(np, 6), nat: str(m.u32(p + 0x1a) + 4, 30), age: m.u8(p + 0x18), npb: [...Array(21)].map((_, k) => m.u8(np + 0x0e + k)).join('.'), loy: m.u8(p + 0x59) }; };
    const M = mnp ? d(mg) : null, S = sc.map(d);
    let e5 = M ? M.j5 + 5 : 0, w5 = 'mgr'; for (const s of S) if (s.j5 > e5) { e5 = s.j5; w5 = 'sc'; }
    let e6 = M ? M.j6 : 0, w6 = 'mgr'; for (const s of S) if (s.j6 > e6) { e6 = s.j6; w6 = 'sc'; }
    hi(`nsc${S.length}`); hi(`w5:${w5}`); hi(`w6:${w6}`); hi(`e5:${e5}`); hi(`e6:${e6}`);
    out.push({ club: str(club + 4, 40), mgr: M, scouts: S, e5, w5, e6, w6 });
  }
  console.log(`ASR ${SIDE} frø ${SEED} ${D}`, JSON.stringify(Object.fromEntries(Object.entries(H).sort())));
  if (process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-asr.json'), JSON.stringify(out));
  process.exit(0);
}
const cnt: Record<string, Record<string, number>> = {};
const tab: Record<string, Record<string, number>> = {}, cur: Record<string, Record<string, number>> = {};
const inc = (o: Record<string, Record<string, number>>, a: string, b: string) => { (o[a] ??= {})[b] = (o[a][b] ?? 0) + 1; };
const rows: unknown[] = [];
// RJ=1 (kræver NOHOOK=1 på vores side): hvorfor afvises kandidaterne på PL-købernes pladser – blokken i 0x83f3a0, der springer til 0x840a81,
// pr. kandidatens division (PL/D1/…/X/-); kandidaten = listen [esp+0x90] + 12·[esp+0x40] ved 0x83fa25
// RJV=1 (tr-target r9): nøglen deles på målets værdi +0x52 (≥ 1M: '+'); RJB=1: kun pladser med budget +7 > 0
const rjKey = () => `${rjBuyer}>${stTier(rjSt)}${process.env.RJV && m.s32(rjSt + 0x52) >= 1e6 ? '+' : ''}${process.env.RJALL && rjSlot && m.u8(rjSlot + 0x24) & 1 ? 'L' : ''}`;
const RJ = !!process.env.RJ, rjTab: Record<string, Record<string, number>> = {};
const rjSmp: Record<string, number[][]> = {}, rjWill: Record<string, number[][]> = {}; let rjClub = 0, wlBlocks: number[][] = [], wlPrev = NaN, wlPc = 0, wlSrc = ''; const wlTab: Record<string, Record<string, number[]>> = {}, stgTab: Record<string, Record<string, number>> = {}; let rjSlot = 0, rjB24 = 0; let rjRaw = 0, rjSt = 0, rjLast = 0, rjOn = false, rjBuyer = '';
// AF=1 (med RJ=1): pr. kandidat ved 0x840481 (sælgerens svar 0x84af00 på købsbuddet): bud [esp+0x24]+[esp+0x18], arg6/7 (ebx/edi), prisen
// (esi @0x84b0e7, vej: arg6 / +0x52 / 0x4d1600), svaret og maks [esp+0x94] – rækkerne [køber, staffId, status, div, bud, a6, pris, vej, svar, +0x52, [esp+0x34] efter]
const STG2 = new Set([0x84029a, 0x8402a7, 0x840327, 0x8404ad, 0x8404c1, 0x8404cd, 0x84060e, 0x840642, 0x84094e, 0x840586, 0x840159, 0x840167]);
const VB = !!process.env.VB, vbTab: Record<string, Record<string, number>> = {}; const vband = (v: number) => (v <= 0 ? '≤0' : v < 1e5 ? '<100k' : v < 5e5 ? '<500k' : v < 1e6 ? '<1M' : v < 2e6 ? '<2M' : v < 5e6 ? '<5M' : v < 1e7 ? '<10M' : '≥10M');
const RAW2 = !!process.env.RAW2, raw2Rows: unknown[][] = []; let raw2Pv: number[] | null = null;
const RAW = !!process.env.RAW, rawRows: unknown[][] = []; const nmOf = (st: number) => (nameHook ? nameHook(st) : `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`);
const XP = !!process.env.XP, xpRows: unknown[][] = []; let xpPend: unknown[] | null = null, xpBest = false;
const xpKey = (st: number) => `${m.u16(st + 0x12)}/${m.s16(st + 0x10)}/${m.u32(st + 0x1a) ? m.s32(m.u32(st + 0x1a)) : -1}`;
const AF = !!process.env.AF; const afRows: unknown[][] = [], bRows: unknown[][] = []; let b6Path: string[] = []; const b6Tab: Record<string, Record<string, number>> = {}; let afCur: unknown[] | null = null, afIn = false;
if (RJ) TRACE.f = (pc, R) => {
  // B24W=1 (r9): første blok, hvor pladsens +0x24 skifter (forrige blok → denne, før/efter)
  if (process.env.B24W && rjSlot) { const v = m.u8(rjSlot + 0x24); if (v !== rjB24) { inc(rjTab, 'B24W', `${rjLast.toString(16)}>${pc.toString(16)}:${rjB24.toString(16)}>${v.toString(16)}`); rjB24 = v; } }
  if (!rjOn) return;
  if (AF && pc >= 0x84b6f0 && pc < 0x84b8a0) { if (pc === 0x84b6f0) b6Path = []; b6Path.push(pc.toString(16).slice(3)); return; }
  if (AF && (pc === 0x84029a || pc === 0x8402a7) && rjSt) { const k = getContract(m, rjSt); inc(b6Tab, `${stTier(rjSt)}:${k ? deservedStatus_4ca470(m, rjSt, k) : 'x'}`, `${pc === 0x84029a ? 1 : 0} ${b6Path.join(',')}`); if (k) { const y = m.u16(k + 0x2f), d = m.s16(k + 0x2d); inc(b6Tab, `exp:${stTier(rjSt)}:${deservedStatus_4ca470(m, rjSt, k)}`, y > 1900 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 7) : `${y}`); } }
  if (AF && pc >= 0x84af00 && pc < 0x84b180) {
    if (!afIn || !afCur) return;
    if (pc === 0x84b0e7) afCur[6] = R.esi | 0;
    else if (pc === 0x84b0c8) afCur[7] = 'v52'; else if (pc === 0x84b0cd) afCur[7] = 'ask'; else if (pc === 0x84b0ba || pc === 0x84b0bc) afCur[7] = afCur[7] ?? 'a6';
    else if (pc === 0x84b031) afCur[7] = 'human';
    else if (pc === 0x84b01c) afCur[8] = 2; else if (pc === 0x84b135 || pc === 0x84b159) afCur[8] = 1; else if (pc === 0x84b174) afCur[8] = 0; else if (pc === 0x84b162) afCur[8] = 'x';
    return;
  }
  if (AF && afCur && pc >= 0x83f3a0 && pc <= 0x840c80 && afIn) { afIn = false; if (pc === 0x8404a9) afCur[10] = [R.m.s32((R.esp + 0x34) >>> 0), R.m.s32((R.esp + 0x94) >>> 0)]; }
  if (AF && (pc === 0x840309 || pc === 0x840307) && rjSt) { const e = R.esp >>> 0, k = getContract(m, rjSt); bRows.push([rjClub, m.s32(rjSt), k ? deservedStatus_4ca470(m, rjSt, k) : -1, stTier(rjSt), pc === 0x840307 ? -9 : R.edi | 0, m.s32(e + 0x7c), m.s32(e + 0x44), m.s32(e + 0x18), m.s32(e + 0x14), m.s32(rjSt + 0x52), m.u32(e + 0x34) ? m.u8(m.u32(e + 0x34) + 0x49) : -1, m.u32(e + 0x34) ? m.u8(m.u32(e + 0x34) + 0x35) : -1, m.u32(e + 0x34) ? m.s32(m.u32(e + 0x34) + 4) : -1, str(m.u32(rjSt + 8) + 4) + ' ' + str(m.u32(rjSt + 4) + 4), rjRaw, (() => { const k = getContract(m, rjSt); return k ? `${m.u16(k + 0x2f)}/${m.s16(k + 0x2d)}` : ''; })(), str(m.u32(rjSt + 0x39) + 4)]); }
  if (AF && pc === 0x840481 && rjSt) { const e = R.esp >>> 0, k = getContract(m, rjSt); afCur = [rjClub, m.s32(rjSt), k ? deservedStatus_4ca470(m, rjSt, k) : -1, stTier(rjSt), m.s32(e + 0x24) + m.s32(e + 0x18), [R.ebx | 0, R.edi | 0], null, null, null, m.s32(rjSt + 0x52), null]; afRows.push(afCur); afIn = true; }
  if (pc >= 0x846920 && pc < 0x849c60) {   // viljen: faktorerne på [esp+0xc] (rammen (ebp & −8) − 0xf0) pr. blok
    if (pc === 0x846920) { wlBlocks = []; wlPrev = NaN; wlPc = 0; wlSrc = ''; return; }
    if (pc === 0x8474c4) wlSrc = 'ca'; else if (pc === 0x8474dc && wlSrc !== 'ca') wlSrc = 'nib'; else if (pc === 0x847585) wlBlocks.push([-2, 0, R.ebx & 0xff]);
    if (pc < 0x846940) return;
    const cv = m.f64((((R.ebp & ~7) - 0xf0) | 0) >>> 0);
    if (cv !== wlPrev) { if (Number.isFinite(wlPrev) && wlPrev > 0 && cv > 0) wlBlocks.push([wlPc, Math.log(cv / wlPrev)]); else if (cv > 0) wlBlocks.push([-1, Math.log(cv)]); wlPrev = cv; }
    wlPc = pc; return;
  }
  if (pc < 0x83f3a0 || pc > 0x840c80) return;
  // XP=1 (PL-købere, udenlandske kandidater): 0x84b180 @0x83fdb8 og 0x8c7560(…, 1) @0x83fdd0 – indgangene (nation, andet statsborgerskab, EU 0x53d740,
  // +0x24/+0x22) og svaret (næste blok); kandidatens skæbne (sidste blok før 0x840a81, 'best') – nøgle = fødselsdato + nations-id (staff-id'erne er forskellige)
  if (XP && rjSt && rjBuyer === 'PL' && stTier(rjSt) === 'X') {
    if (xpPend) { const p = xpPend; xpPend = null;
      if (p[0] === 'b180') { p[5] = pc === 0x83fdd0 ? 1 : 0; xpRows.push(p); } else if (p[0] === 'c560') { p[5] = pc === 0x83fde6 ? 1 : pc === 0x83fdfe ? 0 : `?${pc.toString(16)}`; xpRows.push(p); } }
    if (pc === 0x83fdb8) { const st = rjSt, club = m.u32((R.ebp + 0xc) >>> 0), nat = m.u32(st + 0x1a), cn = club ? m.u32(club + 0x53) : 0, n2 = m.u32(st + 0x1e);
      const brit = cn && m.u8(cn + 0x76) === 0xe, same = nat === cn || n2 === cn, eu = cn ? euCitizen_53d740(m, st, cn) : -1, b24 = m.u32(st + 0x24), b22 = m.u8(st + 0x22);
      const cat = !nat ? 'nonat' : !brit ? 'notbrit' : same ? 'same' : eu ? 'eu' : !b24 && !b22 ? 'no2422' : '8c7950';
      xpPend = ['b180', rjClub, xpKey(st), nmOf(st), cat, null, nat ? m.s32(nat) : -1, nat ? m.u8(nat + 0x7f) : -1, n2 ? m.s32(n2) : -1, n2 ? m.u8(n2 + 0x7f) : -1, b24 ? 1 : 0, b22, m.u8(st + 0x18)]; }
    else if (pc === 0x83fdd0) { const st = rjSt, club = m.u32((R.ebp + 0xc) >>> 0), cn = club ? m.u32(club + 0x53) : 0;
      xpPend = ['c560', rjClub, xpKey(st), nmOf(st), m.u8(m.u32((R.ebp + 8) >>> 0) + 0x24) & 0x1e, null, cn ? m.u8(cn + 0x76) : -1, euCitizen_53d740(m, st, 0), euCitizen_53d740(m, st, cn)]; }
    else if (pc === 0x84093f) xpBest = true;
    else if (pc === 0x840a81) { xpRows.push(['fate', rjClub, xpKey(rjSt), nmOf(rjSt), rjLast.toString(16), xpBest ? 1 : 0, m.s32(rjSt), str(m.u32(rjSt + 0x39) + 4)]); xpBest = false; }
  } else xpPend = null;
  if (rjSt && (pc === 0x8400da || pc === 0x840148 || pc === 0x840481 || pc === 0x8404a9 || pc === 0x8405ea || pc === 0x8407a2 || pc === 0x84093f || STG2.has(pc))) { const k = getContract(m, rjSt); inc(stgTab, stTier(rjSt), `${pc.toString(16)}:${k ? deservedStatus_4ca470(m, rjSt, k) : 'x'}`); }
  if (pc === 0x8407a2 && rjSt) { const o = (wlTab[stTier(rjSt)] ??= {}); for (const [b, f, x] of wlBlocks) { const k = b === -2 ? `bl:${wlSrc}${x}` : b < 0 ? 'init' : b.toString(16); const e = (o[k] ??= [0, 0]); e[0]++; e[1] += f; } const e = (o.calls ??= [0, 0]); e[0]++; }
  // XFE=1 (forstyrrer forløbet – kun til diagnose): ved 0x83fe12 for udenlandske kandidater stubbens svar mod vores 0x8d0040-led (køberlandets
  // regler 0x579d60 / sælgerlandets +0x24 over lejeperioden, rules2001.ts) – oraklets stub har ikke sælgerdelen
  if (process.env.XFE && pc === 0x83fe12 && rjSt && stTier(rjSt) === 'X') { const cp = m.u32((R.ebp + 0xc) >>> 0), st = R.esi >>> 0; let a = '', b = ''; try { b = whyU ? whyU(cp, st) : '-'; } catch (e) { b = `E:${String(e).slice(0, 60)}`; } try { a = `${canLoan0(cp, st)}`; } catch (e) { a = `E:${String(e).slice(0, 60)}`; } inc(rjTab, 'X@fe12', `stub:${a}|${b}`); }
  // b24@fe12: pladsens +0x24 ved 0x8d0040-kaldet (bit 0 er sat dér – lejevejen, også på pladser, der startede som købspladser)
  if (pc === 0x83fe12 && rjSt) inc(rjTab, `${rjBuyer}>${stTier(rjSt)}`, `b24@fe12:${m.u8(m.u32((R.ebp + 8) >>> 0) + 0x24) & 0x1f}`);
  // VB=1 (tr-target r17): købsvejens budgetfilter 0x83fb97 (afvis, når pladsens +7 < 1,3 · listeværdien [ebx+8]) – listeværdien mod +0x52 og afvisningen
  if (VB && pc === 0x83f9bc) { const b = m.s32(m.u32((R.ebp + 8) >>> 0) + 7); inc(vbTab, `rng${rjBuyer}${b > 0 ? '+' : '0'}`, `${R.eax & 0xff}-${m.u8((R.esp + 0xe) >>> 0)}`); }
  if (VB && pc === 0x83fb97 && rjSt) { const lv = m.s32((R.ebx + 8) >>> 0), b = m.s32(m.u32((R.ebp + 8) >>> 0) + 7), v52 = m.s32(rjSt + 0x52), k = rjKey(); inc(vbTab, k, `lv${vband(lv)}`); inc(vbTab, k, lv === v52 ? 'eq52' : lv < v52 ? 'lt52' : 'gt52'); inc(vbTab, k, lv * 1.3 > b ? 'rej' : 'ok'); inc(vbTab, k, `b${vband(b)}`); if (lv !== v52) { const q = lv > 0 ? v52 / lv : 0; inc(vbTab, k, `q${q < 1 ? '<1' : q < 1.1 ? '<1.1' : q < 1.5 ? '<1.5' : q < 2 ? '<2' : q < 4 ? '<4' : '≥4'}`); if (b > 0) inc(vbTab, k, lv * 1.3 > b ? 'B+rej' : v52 * 1.3 > b ? 'B+okStale' : 'B+ok'); } else if (b > 0) inc(vbTab, k, lv * 1.3 > b ? 'B+rej' : 'B+ok'); }
  if (pc === 0x83fa25) { rjSt = S0 + 0x6e * m.s32((R.edx + 12 * R.ecx) >>> 0); }
  else if (pc === 0x840a81 && rjSt) { inc(rjTab, rjKey(), rjLast.toString(16)); rjSt = 0; }
  else if (pc === 0x8400da && rjSt) inc(rjTab, rjKey(), 'eval');
  else if (pc === 0x84093f && rjSt) inc(rjTab, rjKey(), 'best');
  else if (pc === 0x84013e && rjSt) {
    rjRaw = R.ecx | 0;
    // RAW=1: rå score ved 0x84013e (ecx = 0x840d80's ud-værdi [esp+0x2c]) mod tærsklen [esp+0x68] og bedste [esp+0x58]; [esp+0x18] = 0x840d80's retur (værdi),
    // [esp+0x14] ≠ 0 = 0x840d80-grenen – rækkerne [køber, navn, status, div, score, [esp+0x68], [esp+0x58], [esp+0x18], [esp+0x14], udløb, +0x52, CA, PA, alder, klub]
    // RAW2=1 (tr-target r12): PL/D1-kandidater – [div, score, [esp+0x68], [esp+0x58], +0x52, CA, PA, alder, 0x6e6340 med a4, a4, 0x6e6340 med −1, maske, f]
    if (RAW2 && (stTier(rjSt) === 'PL' || stTier(rjSt) === 'D1')) { const e = R.esp >>> 0, rec = m.u32(rjSt + 0x61); raw2Rows.push([stTier(rjSt), R.ecx | 0, m.s32(e + 0x68), m.s32(e + 0x58), m.s32(rjSt + 0x52), rec ? m.s16(rec + 5) : -1, rec ? m.s16(rec + 7) : -1, m.u8(rjSt + 0x18), ...(raw2Pv ?? [0, 0, 0, 0]), rjClub, (m.u8(rjSlot + 0x24) >>> 1) & 0xf, (() => { const mg = m.u32(C + 0x245 * rjClub + 0xcf); return mg ? (m.u32(mg + 0x69) ? 1 : 0) : -1; })(), m.s16(rjSlot + 1)]); raw2Pv = null; }
    if (RAW && stTier(rjSt) === 'PL') { const e = R.esp >>> 0, k = getContract(m, rjSt), rec = m.u32(rjSt + 0x61), y = k ? m.u16(k + 0x2f) : 0, d = k ? m.s16(k + 0x2d) : 0;
      rawRows.push([rjClub, nmOf(rjSt), k ? deservedStatus_4ca470(m, rjSt, k) : -1, stTier(rjSt), R.ecx | 0, m.s32(e + 0x68), m.s32(e + 0x58), m.s32(e + 0x18), m.s32(e + 0x14), y > 1900 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : `${y}`, m.s32(rjSt + 0x52), rec ? m.s16(rec + 5) : -1, rec ? m.s16(rec + 7) : -1, m.u8(rjSt + 0x22), str(m.u32(rjSt + 0x39) + 4)]); }
  }
  else if (pc === 0x8407a2 && rjSt) { const e = R.esp >>> 0; (rjWill[stTier(rjSt)] ??= []).push([m.f64(e + 0x34), m.s32(rjSt), rjClub, m.s32(e + 0x2c)]); }
  else if (pc === 0x8405ea && rjSt) { const e = R.esp >>> 0; (rjSmp[stTier(rjSt)] ??= []).push([rjRaw, m.s32(e + 0x2c), m.s32(e + 0x34), m.s32(e + 0x94), m.s32(e + 0x58), m.s32(e + 0x18)]); }
  rjLast = pc;
};
// PVX=1 (r10, med RJ=1): pr. 0x6e6340-kald i 0x840d80 for PL-købernes kandidater fra PL/D1 med værdi ≥ 1M: svaret med tærskel −1 og med hver
// maskebit slået fra (0x6e6340 er ren læsning; PVX=T: på vores side også den oversatte f_6e6340 på hukommelsen – ag.T, ufuldstændig hukommelse) – rækkerne [div, CA, PA, alder, maske, o, {bit: o uden bit}, dommerens np+4, rjClub, +0x52]
const pvxRows: unknown[][] = [];
if (RAW2) {
  const { EVAL_DIAG } = await import('../src/game/cmSlEval');
  EVAL_DIAG.pv = (st, a1, mask, club, a4, v18, o) => {
    if (!rjOn || st !== rjSt) return; const was = TRACE.on; TRACE.on = false; const cc = realC ?? c;
    const o1 = cc.call(0x6e6340, st, a1, mask, club | 0, -1, v18 | 0) | 0; TRACE.on = was; raw2Pv = [o, a4, o1, mask];
  };
}
if (process.env.PVX) {
  const { EVAL_DIAG } = await import('../src/game/cmSlEval');
  EVAL_DIAG.pv = (st, a1, mask, club, _a4, v18) => {
    if (!rjOn) return; const t = stTier(st); if ((t !== 'PL' && t !== 'D1') || m.s32(st + 0x52) < 1e6) return;
    const was = TRACE.on; TRACE.on = false; const cc = realC ?? c, rec = m.u32(st + 0x61);
    const pv = (mk: number) => cc.call(0x6e6340, st, a1, mk, club | 0, -1, v18 | 0) | 0;
    const jd: number[][] = []; const jrec = (c2: CmCtx, mgr: number, st2: number, _cl: number, kind: number, rep: number, ret: number) => { if (st2 !== st) return; const mm = c2.m, np = mgr ? mm.u32(mgr + 0x69) : 0, r2 = mm.u32(st2 + 0x61); const esi = (mm.s32(st2) + mm.s32(0xdd7120) + (mgr ? mm.s32(mgr) : 0)) | 0; jd.push([kind & 0xff, s16v(rep), mgr ? mm.s32(mgr) : -1, np ? shownAttr_544410(mm, np, mm.u8(np + 0x17)) : -1, np ? shownAttr_544410(mm, np, mm.u8(np + 0x18)) : -1, np ? mm.s16(np + 4) : -1, esi, mm.u8(st2 + 0x18), mm.u8(r2 + 0xf), mm.s16(r2 + 5), mm.s16(r2 + 7), s16v(ret)]); };
    JUDGE_DIAG.f = jrec; const oimp = implGet(0x6e86d0) ?? GEN[0x6e86d0]; registerImpl(0x6e86d0, (c2, e, a) => { const f0 = JUDGE_DIAG.f; JUDGE_DIAG.f = undefined; const r = oimp(c2, e, a); JUDGE_DIAG.f = f0; jrec(c2, a[0] >>> 0, a[1] >>> 0, a[2] >>> 0, a[3] | 0, a[4] | 0, r | 0); return r; });
    const ag: Record<string, number> = {}; const o = pv(mask); JUDGE_DIAG.f = undefined; registerImpl(0x6e86d0, oimp); const by: Record<string, number> = {}; if (realC) { let t = 0; try { t = c.call(0x6e6340, st, a1, mask, club | 0, -1, v18 | 0) | 0; } catch (e) { t = -1; } ag.T = t; if (process.env.PVX === 'T') for (let b = 1; b < 0x8000000; b <<= 1) if (mask & b && b !== 0x800) { try { ag['T' + b.toString(16)] = c.call(0x6e6340, st, a1, mask & ~b, club | 0, -1, v18 | 0) | 0; } catch { ag['T' + b.toString(16)] = -1; } } }
    for (let b = 1; b < 0x8000000; b <<= 1) if (mask & b && b !== 0x800) by[b.toString(16)] = pv(mask & ~b);
    TRACE.on = was;
    pvxRows.push([t, m.s16(rec + 5), m.s16(rec + 7), m.u8(st + 0x18), mask, o, by, v18 ? m.s16(m.u32(v18 + 0x69) + 4) : -1, rjClub, m.s32(st + 0x52), m.s16(rec + 9), m.s16(rec + 0xb), m.s16(rec + 0xd), ag, jd, m.s32(0xdd7120)]);
  };
}
withMediaImpls(() => {
for (let ix = 0; ix < nc; ix++) {
  const club = C + 0x245 * ix, t = tierOfAdr(club);
  if (t === 'X' || t === '-') continue;
  const base = m.u32(ents + 9 * ix); if (!base) continue;
  for (let i = 0; i < 40; i++) {
    const s = base + 37 * i;
    if (m.u8(s) !== 0xb || !!(m.u8(s + 0x24) & 1) !== LOAN) continue;
    inc(cnt, t, 'slots'); if (m.s32(s + 0xf) < 0 || m.s32(s + 0xf) === m.s32(s + 0x13)) inc(cnt, t, 'empty'); if (m.s32(s + 0x17) >= 0) inc(cnt, t, 'mark');
    { const yr = m.u16(s + 0x1d), dy = m.s16(s + 0x1b); inc(cnt, t, yr > 1900 ? `y${yr}` : 'y?'); if (yr > 1900) { const iso = new Date(Date.UTC(yr, 0, 1 + dy)).toISOString().slice(0, 10); inc(cnt, t, iso <= D ? 'due' : 'later'); } }
    const f0 = m.s32(s + 0xf), st0 = f0 > -1 ? S0 + 0x6e * f0 : 0;
    inc(cur, t, f0 > -1 ? stTier(st0) : 'ingen');
    if (f0 > -1 && f0 !== m.s32(s + 0x13) && stTier(st0) === 'NL') { inc(cnt, t, m.s32(s + 0x17) >= 0 ? 'NLmark' : 'NLnomark'); const k = getContract(m, st0); inc(cnt, t, `NLk${k ? m.u8(k + 0x35) & 0x3f : 'x'}`); inc(cnt, t, `NLtr${m.u8(st0 + 0x3d)}`); }
    // ny søgning på den tømte plads (som 0x83b6e0 @0x83ba96: +0x24 bit 0 ryddes før kaldet) – skrivningerne genskabes bagefter
    const save = [...Array(37)].map((_, k) => m.u8(s + k));
    m.w32(s + 0xf, -1); m.w32(s + 0x13, -1);
    if (VB) { const b = m.s32(s + 7); inc(vbTab, `slot${t}`, b > 0 ? `pos${vband(b)}` : '≤0'); if (b > 0) inc(vbTab, `slot${t}`, `grp${(m.u8(s + 0x24) >> 1) & 0xf}`); if (b > 0) inc(vbTab, `slotsum${t}`, 'M' ), vbTab[`slotsum${t}`].M += Math.round(b / 1e6) - 1; }
    rjSlot = s; rjB24 = m.u8(s + 0x24); rjOn = RJ && t === 'PL' && (!process.env.RJB || (save[7] | (save[8] << 8) | (save[9] << 16) | (save[10] << 24)) > 0); rjBuyer = t; rjClub = ix; TRACE.on = rjOn;
    slCall(realC ?? c, 0x83f3a0, slm, s, club, 0);
    TRACE.on = false; rjOn = false;
    const f1 = m.s32(s + 0xf), st1 = f1 > -1 ? S0 + 0x6e * f1 : 0;
    inc(tab, t, f1 > -1 ? stTier(st1) : 'ingen');
    rows.push({ club: str(club + 4), cix: ix, t, f0, f1, h: (save[0x13] | (save[0x14] << 8) | (save[0x15] << 16) | (save[0x16] << 24)) | 0, grp: save[0x24] & 0x1e, s0: st0 ? m.s32(m.u32(st0 + 0x39)) : null, s1: st1 ? m.s32(m.u32(st1 + 0x39)) : null, b7s: (save[7] | (save[8] << 8) | (save[9] << 16) | (save[10] << 24)) | 0, rawCur: f0,  cur: f0 > -1 ? stTier(st0) : null, neu: f1 > -1 ? stTier(st1) : null, v0: st0 ? m.s32(st0 + 0x52) : null, v1: st1 ? m.s32(st1 + 0x52) : null, b7: m.s32(s + 7), b3: m.s32(s + 3), age: f1 > -1 ? m.u8(st1 + 0x22) : null, name: f1 > -1 ? str(m.u32(st1 + 8) + 4) : '' });
    save.forEach((v, k) => m.w8(s + k, v));
  }
}
});
{ // positionslisterne A (slm +0x18, antal +0x98): målets division × værdi 0 / > 0, og rækkefølgen (første 40 med værdi 0)
  const pl: Record<string, number> = {}; let first = '';
  for (let pos = 0; pos < 15; pos++) {
    const A = m.u32(slm + 0x18 + 4 * pos), n = m.s32(slm + 0x98 + 4 * pos);
    for (let i = 0; i < n; i++) { const id = m.s32(A + 12 * i), va = m.s32(A + 12 * i + 8); const st = S0 + 0x6e * id; const k = `${stTier(st)}${va > 0 ? '+' : '0'}`; pl[k] = (pl[k] ?? 0) + 1; if (pos === 14 && i < 400 && va <= 0) first += stTier(st)[0]; }
  }
  console.log('lister A', JSON.stringify(Object.fromEntries(Object.entries(pl).sort())), '\n pos14 va0 rækkefølge', first.slice(0, 200));
}
{ // spillerpuljen: frie ('-') og PL-spillere – antal, CA ≥ 100/120/140, værdi > 1M, verdensomdømme ≥ 5000, rækkens +0xb (status) og kontraktens +0x4f-type
  const n = m.s32(0xae2364) - 16, pool: Record<string, Record<string, number>> = {};
  for (let id = 0; id < n; id++) {
    const st = S0 + 0x6e * id, rec = m.u32(st + 0x61); if (!rec || m.u8(st + 0x3d) !== 0xb) continue;
    const t = stTier(st); if (t !== '-' && t !== 'PL') continue;
    const ca = m.s16(rec + 5), o = (pool[t] ??= {}), k = getContract(m, st), rb = m.u8(ROWS + 79 * id + 0xb);
    const add = (x: string) => { o[x] = (o[x] ?? 0) + 1; };
    add('n'); if (ca >= 100) add('ca100'); if (ca >= 120) add('ca120'); if (ca >= 140) add('ca140'); if (m.s32(st + 0x52) > 1e6) add('v1M'); if (m.s16(rec + 0xd) >= 5000) add('rep5k');
    add(`rb${(rb & 0xf).toString(16)}`); if ((rb & 0x30) === 0x10) add('ret'); if (k) add(`k4f${(m.u8(k + 0x4f) >> 4).toString(16)}`); if (k && m.u32(k + 0x45)) add('k45'); if (k && t === 'PL') { const cl = m.s8(k + 0x3d); add(`s${m.u8(k + 0x4f) >> 4}:${cl <= -30 ? 'a≤-30' : cl <= 0 ? 'b≤0' : cl <= 25 ? 'c≤25' : cl <= 45 ? 'd≤45' : cl <= 75 ? 'e≤75' : 'f>75'}`); add(`ds${deservedStatus_4ca470(m, st, k)}`); }
  }
  for (const [t, o] of Object.entries(pool)) console.log('pulje', t, JSON.stringify(Object.fromEntries(Object.entries(o).sort())));
}
const hist: Record<string, number[]> = {};
for (let ix = 0; ix < nc; ix++) { const t = tierOfAdr(C + 0x245 * ix); if (t === 'X' || t === '-') continue; const h = (hist[t] ??= [0, 0, 0, 0, 0, 0, 0, 0, 0]); h[Math.min(5, seasonOf(m.s32(C + 0x245 * ix)))]++; h[6 + Math.min(2, loanees.get(m.s32(C + 0x245 * ix)) ?? 0)]++; }
console.log('lejer i sæsonen 0/1/2/3/4/5+ | lejede i truppen 0/1/2+ pr. division');
for (const [t, h] of Object.entries(hist)) console.log(` ${t.padEnd(3)} ${h.slice(0, 6).join('/')} | ${h.slice(6).join('/')}`);
const COLS = ['PL', 'D1', 'D2', 'D3', 'NL', 'X', '-', 'ingen'];
const pr = (title: string, o: Record<string, Record<string, number>>) => {
  console.log(`${title}\n køber  ${COLS.map((x) => x.padStart(6)).join('')}`);
  for (const t of ['PL', 'D1', 'D2', 'D3', 'NL']) console.log(` ${t.padEnd(6)} ${COLS.map((x) => String(o[t]?.[x] ?? 0).padStart(6)).join('')}`);
};
console.log(`${SIDE === 'o' ? 'oraklet' : 'os'} frø ${SEED} ${D}; ikke porterede: ${[...miss].map(([a, k]) => `0x${a.toString(16)}×${k}`).join(' ') || 'ingen'}`);
if (process.env.LDBG) console.log('LDBG', JSON.stringify(ldbg));
for (const [t, o] of Object.entries(cnt)) console.log(' pladser', t, JSON.stringify(o));
pr('pladsens mål +0xf nu (målets klubdivision)', cur);
pr('0x83f3a0 kørt igen på den tømte plads', tab);
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(rows));
if (AF && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-af.json'), JSON.stringify(afRows));
if (XP && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-xp.json'), JSON.stringify(xpRows));
if (process.env.PVX && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-pvx.json'), JSON.stringify(pvxRows));
if (RAW2 && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-raw2.json'), JSON.stringify(raw2Rows));
if (RAW && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-raw.json'), JSON.stringify(rawRows));
if (AF && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-b.json'), JSON.stringify(bRows));
if (AF && process.env.OUT) writeFileSync(process.env.OUT.replace(/\.json$/, '-b6.json'), JSON.stringify(b6Tab));
if (VB) for (const [k, o] of Object.entries(vbTab)) console.log('VB', k, JSON.stringify(Object.entries(o).sort()));
if (RJ) { if (process.env.OUT) { writeFileSync(process.env.OUT.replace(/\.json$/, '-rj.json'), JSON.stringify(rjTab)); writeFileSync(process.env.OUT.replace(/\.json$/, '-smp.json'), JSON.stringify(rjSmp)); writeFileSync(process.env.OUT.replace(/\.json$/, '-will.json'), JSON.stringify(rjWill)); writeFileSync(process.env.OUT.replace(/\.json$/, '-wl.json'), JSON.stringify(wlTab)); writeFileSync(process.env.OUT.replace(/\.json$/, '-stg.json'), JSON.stringify(stgTab)); } for (const [k, o] of Object.entries(rjTab)) console.log('RJ', k, JSON.stringify(Object.entries(o).filter(([a]) => process.env.RJALL || a === 'eval' || a === 'best' || parseInt(a, 16) >= 0x840148).sort((a, b) => b[1] - a[1]))); }
{ // åbne bud (TM-tabellen) på lavligaspillere: købers division × tilstand +0x2c
  const tm = m.u32(0xde1f54), offers = m.u32(tm), nOff = m.s32(tm + 4), ob: Record<string, Record<string, number>> = {};
  for (let i = 0; i < nOff; i++) {
    const o = m.u32(offers + 4 * i); if (!o || m.u8(o + 0x11) !== 0xb) continue;
    const st = S0 + 0x6e * m.s32(o + 0xc); if (stTier(st) !== 'NL') continue;
    inc(ob, tierOfAdr(C + 0x245 * m.s32(o + 8)), m.u8(o + 0x2c).toString(16)); if (m.u8(o + 0x2c) === 0x13) inc(ob, 'dato13', `${m.u16(o + 0x14)}-${String(new Date(Date.UTC(2000, 0, 1 + m.s16(o + 0x12))).getUTCMonth() + 1).padStart(2, '0')}`);
  }
  console.log('åbne bud på NL-spillere (køber → tilstand)', JSON.stringify(ob), 'tabelstørrelse (TM+4)', nOff, 'antal (TM+8)', m.s32(tm + 8));
}
{ // dubletter: hvor mange D2/D3-pladser sigter mod samme lavligaspiller (nuværende mål og frisk fyldning)
  const r = rows as { t: string; cur: string | null; neu: string | null; f0: number; f1: number }[];
  for (const [nm, key, tk] of [['nu', 'f0', 'cur'], ['frisk', 'f1', 'neu']] as const) {
    const xs = r.filter((x) => (x.t === 'D2' || x.t === 'D3') && x[tk] === 'NL').map((x) => x[key]);
    console.log(`D2/D3 → NL ${nm}: mål ${xs.length}, forskellige spillere ${new Set(xs).size}`);
  }
}
if (process.env.CM_SL_840CHECK) { const { EVAL_STATS } = await import('../src/game/cmSlEval'); console.log('EVAL_STATS', JSON.stringify(EVAL_STATS), 'klub', str(0x300171ef + 4), (0x300171ef - C) / 0x245, 'humanSlot?', str(m.u32(0x5f13aeec)), 'nc', nc); }
