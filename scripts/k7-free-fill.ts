// K7 klubløse (2/12, kopi af notes/…/k7-lowbuy-fill.ts; kolonner F<23/F23+ = klubløs u/o 23 år) – K7 lavligakøb (efter k7-loan-nltarget): den oversatte 0x83f3a0 på KØBSpladserne (rolle 0xb, +0x24 bit 0 = 0; LOAN=1 lejepladserne) hos engelske klubber på dato D – på oraklets
// dagsbillede (SIDE=o) og på spillets hukommelse buildSlMem (SIDE=u) – plus pladsens nuværende mål +0xf. Tabel: købers division → målets division.
//   SIDE=o [ORSEED=1] D=2002-03-09 npx tsx scripts/k7-loan-nltarget.ts
//   SIDE=u WORLD=<world-dbs2-oraclekeep.json> SEED=1 D=2002-03-09 npx tsx scripts/k7-loan-nltarget.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx, CmMem } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { ensureCmp } from '../src/game/cmShortlistGame';
import { PC_HOOK } from '../src/game/cmGen/x86';
import { getContract } from '../src/game/cmMem';
import { withMediaImpls, MEDIA_GEN } from '../src/game/cmMediaGame';

const SIDE = process.env.SIDE ?? 'o', D = process.env.D ?? '2004-05-30', LOAN = !!process.env.LOAN, SEED = +(process.env.ORSEED ?? process.env.SEED ?? 1);
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
let m!: CmMem;
let seasonOf: (cid: number) => number;
let realC: CmCtx | null = null;
let byMemHook: ((id: number) => { first: string; last: string; nation: number } | undefined) | null = null, clubNameHook: ((ix: number) => string) | null = null, natNameHook: ((n: number) => string) | null = null;
let tierHook: ((a: number) => string) | null = null, ncHook = 0;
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
  const SM = buildSlMem(g); m = SM.m; if (process.env.REAL) realC = SM.c; byMemHook = (id) => SM.byMem.get(id); clubNameHook = (ix) => g.clubs[ix]?.name ?? ""; natNameHook = (n) => g.nations[n]?.name ?? "";
  const since = `${+g.date.slice(0, 4) - (g.date.slice(5, 10) < '06-20' ? 1 : 0)}-06-20`, sea = new Map<number, number>();
  for (const q of Object.values(g.players)) if (q.moves) for (const mv of q.moves) if (mv.loan && mv.date >= since) sea.set(mv.to, (sea.get(mv.to) ?? 0) + 1);
  seasonOf = (cid) => sea.get(cid) ?? 0;   // rules2001.ts loanCounts
  const engN = g.nations.findIndex((x: { name: string }) => x.name === 'England');
  tierHook = (a) => { if (!a || m.u32(0xae23b4) + 0x245 * m.s32(a) !== a) return '-'; const cl = g.clubs[m.s32(a)]; if (!cl || cl.nation !== engN) return 'X'; return TIER[g.comps[cl.league]?.name ?? g.leagues[cl.league]?.name ?? ''] ?? 'NL'; };
  ncHook = Math.max(...Object.keys(g.clubs).map(Number)) + 1;
}
// samme funktioner på begge sider (kun hukommelsen er forskellig): de oversatte (genCtx) + cmMemCall; frasorteringens genvej (PC_HOOK) slået fra.
ensureCmp(); if (!process.env.REAL) { delete PC_HOOK[0x83fa25]; delete PC_HOOK[0x843063]; }
const K = () => m.u32(m.u32(0xae1050)), ROWS = m.u32(0xae2d0c), CL = m.u32(0xae23b4);
const loanees = new Map<number, number>();   // klubindeks → lejede i truppen (kontraktrækkens +4)
{ const S = m.u32(0xae23bc), n = m.s32(0xae2364); for (let id = 0; id < n; id++) { if (!m.u32(S + 0x6e * id + 0x61)) continue; const lo = m.s32(ROWS + 79 * id + 4); if (lo < 0) continue; const ci = m.s32(K() + 80 * lo + 4); loanees.set(ci, (loanees.get(ci) ?? 0) + 1); } }
const WHY = 0x5e7f0080;
/** can_loan_player 0x8d0040 i hukommelsen (som canLoan_8d0040): kontrakt ≠ 5, ikke udlejet, job 0xb, 0x8ce990, og Englands 0x579d60 (PL fra samme
 *  liga, 2 lejede i truppen; vinduet åbent i marts før sidste torsdag; sæsontælleren: oraklet TM +0x91c, os rules2001.ts loanCounts) – samme stub på begge sider */
const canLoan = (club: number, st: number) => {
  const k = getContract(m, st);
  if (!k || (m.u8(k + 0x35) & 0x3f) === 5) return 0;
  if (m.s32(ROWS + 79 * m.s32(st) + 4) >= 0) return 0;
  if (m.u8(st + 0x3d) !== 0xb) return 0;
  m.w16(WHY, 0);
  if (!slCall(c, 0x8ce990, m.u32(0xde1f54), st, club, WHY, 0)) return 0;
  const home = CL + 0x245 * m.s32(k + 4);
  if (tierOfAdr(club) !== 'X') {
    const dv = m.u32(club + 0x57);
    if (dv && dv === m.u32(home + 0x57) && tierOfAdr(club) === 'PL') return 0;
    if (seasonOf(m.s32(club)) >= 5) return 0;
    if ((loanees.get(m.s32(club)) ?? 0) >= 2) return 0;
  }
  return 1;
};
let REC = false; const CALLS = new Map<string, number>();
const rec = (adr: number, v: number) => { if (!REC) return; const b = v === 0 ? '0' : v < 0 ? 'neg' : v <= 4 ? String(v) : '+'; const k = `0x${adr.toString(16)}:${b}`; CALLS.set(k, (CALLS.get(k) ?? 0) + 1); };
const base: CmCtx = {
  m,
  probe: (adr, v) => rec(adr, v),
  rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
  call: (adr, ...a) => {
    switch (adr) {
      case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
      case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
      case 0x8d0040: { const n = a.length; return canLoan(a[n - 3] >>> 0, a[n - 2] >>> 0); }
    }
    if (MEDIA_GEN[adr]) { const v = MEDIA_GEN[adr](c, 0, a); rec(adr, v); return v; }
    try { const v = cmMemCall(base, adr, ...a); rec(adr, v); return v; } catch { miss.set(adr, (miss.get(adr) ?? 0) + 1); return 0; }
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
const yrsAt = (st: number) => { const dy = m.s16(st + 0x10), yr = m.u16(st + 0x12); const dob = yr > 1900 ? Date.UTC(yr, 0, 1 + dy) : Date.UTC(m.s16(st + 0x18), 6, 1); return (Date.parse(D) - dob) / (365.25 * 86400000); };
const stTier = (st: number) => { if (!st) return '-'; if (m.u32(st + 0x61) && !getContract(m, st)) return yrsAt(st) < 23 ? 'F<23' : 'F23+'; return tierOfAdr(m.u32(st + 0x39)); };
const S0 = m.u32(0xae23bc);
const slm = slmOf(m), ents = m.u32(slm + 0xdc);
const cnt: Record<string, Record<string, number>> = {};
const tab: Record<string, Record<string, number>> = {}, cur: Record<string, Record<string, number>> = {};
const inc = (o: Record<string, Record<string, number>>, a: string, b: string) => { (o[a] ??= {})[b] = (o[a][b] ?? 0) + 1; };
if (process.env.EVAL) {
  // EVAL=<fil>: 0x840d80(klub, klubløs, plads, &out, thr, 1) for hver klubløs (< 30 år) på den første købsplads hos hver engelsk D1–D3-klub –
  // parres på navn og fødselsdato mellem siderne (k7-free-eval-pair i NOTES)
  const OUTA = 0x5e7f0100, THR = +(process.env.THR ?? 0);
  const frees: number[] = [];
  for (let id = 0; id < m.s32(0xae2364); id++) { const st = S0 + 0x6e * id; if (!m.u32(st + 0x61) || getContract(m, st)) continue; if (yrsAt(st) < 30) frees.push(st); }
  const out: unknown[] = [];
  withMediaImpls(() => {
    for (let ix = 0; ix < nc; ix++) {
      const club = C + 0x245 * ix, t = tierOfAdr(club);
      if (t !== 'D1' && t !== 'D2' && t !== 'D3') continue;
      const b = m.u32(ents + 9 * ix); if (!b) continue;
      let s = 0; for (let i = 0; i < 40 && !s; i++) if (m.u8(b + 37 * i) === 0xb && !(m.u8(b + 37 * i + 0x24) & 1)) s = b + 37 * i;
      if (!s) continue;
      for (const st of frees) {
        m.w32(OUTA, 0);
        const r = slCall(realC ?? c, 0x840d80, slm, club, st, s, OUTA, THR, 1);
        const nat = m.u32(st + 0x1a), pl = byMemHook?.(m.s32(st));
        const so = m.u32(0xb74350), pn = m.s32(m.u32(st + 0x61)); let stat = 0; if (pl) stat = Object.keys((pl as { cmStats?: object }).cmStats ?? {}).length; else if (so && pn < m.s32(0xae236c)) for (let k = 0; k < 6; k++) if (m.s32(m.u32(so + 0x30) + 39 * pn + 4 * k) >= 0) stat++;
        out.push({ club: clubNameHook ? clubNameHook(ix) : str(club + 4), t, n: pl ? `${pl.first} ${pl.last}` : "", nat: pl && natNameHook ? natNameHook(pl.nation) : nat ? str(nat + 4, 51) : "", dob: `${m.u16(st + 0x12)}-${m.s16(st + 0x10)}`, age: +yrsAt(st).toFixed(1), ca: m.s16(m.u32(st + 0x61) + 5), pa: m.s16(m.u32(st + 0x61) + 7), r, o: m.s32(OUTA), stat });
      }
    }
  });
  writeFileSync(process.env.EVAL, JSON.stringify(out));
  console.log('EVAL', frees.length, 'klubløse', out.length, 'kald');
  process.exit(0);
}
const rows: unknown[] = [];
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
    REC = t === 'PL' || t === 'D1' || t === 'D2'; slCall(realC ?? c, 0x83f3a0, slm, s, club, 0); REC = false;
    const f1 = m.s32(s + 0xf), st1 = f1 > -1 ? S0 + 0x6e * f1 : 0;
    inc(tab, t, f1 > -1 ? stTier(st1) : 'ingen');
    rows.push({ club: str(club + 4), cix: ix, t, f0, f1, rawCur: f0,  cur: f0 > -1 ? stTier(st0) : null, neu: f1 > -1 ? stTier(st1) : null, b7: m.s32(s + 7), b3: m.s32(s + 3), age: f1 > -1 ? +yrsAt(st1).toFixed(1) : null, ca: f1 > -1 && m.u32(st1 + 0x61) ? m.s16(m.u32(st1 + 0x61) + 5) : null, name: f1 > -1 ? str(m.u32(st1 + 8) + 4) : '' });
    save.forEach((v, k) => m.w8(s + k, v));
  }
}
});
const hist: Record<string, number[]> = {};
for (let ix = 0; ix < nc; ix++) { const t = tierOfAdr(C + 0x245 * ix); if (t === 'X' || t === '-') continue; const h = (hist[t] ??= [0, 0, 0, 0, 0, 0, 0, 0, 0]); h[Math.min(5, seasonOf(m.s32(C + 0x245 * ix)))]++; h[6 + Math.min(2, loanees.get(m.s32(C + 0x245 * ix)) ?? 0)]++; }
console.log('lejer i sæsonen 0/1/2/3/4/5+ | lejede i truppen 0/1/2+ pr. division');
for (const [t, h] of Object.entries(hist)) console.log(` ${t.padEnd(3)} ${h.slice(0, 6).join('/')} | ${h.slice(6).join('/')}`);
const COLS = ['PL', 'D1', 'D2', 'D3', 'NL', 'X', 'F<23', 'F23+', '-', 'ingen'];
const pr = (title: string, o: Record<string, Record<string, number>>) => {
  console.log(`${title}\n køber  ${COLS.map((x) => x.padStart(6)).join('')}`);
  for (const t of ['PL', 'D1', 'D2', 'D3', 'NL']) console.log(` ${t.padEnd(6)} ${COLS.map((x) => String(o[t]?.[x] ?? 0).padStart(6)).join('')}`);
};
console.log(`${SIDE === 'o' ? 'oraklet' : 'os'} frø ${SEED} ${D}; ikke porterede: ${[...miss].map(([a, k]) => `0x${a.toString(16)}×${k}`).join(' ') || 'ingen'}`);
for (const [t, o] of Object.entries(cnt)) console.log(' pladser', t, JSON.stringify(o));
pr('pladsens mål +0xf nu (målets klubdivision)', cur);
pr('0x83f3a0 kørt igen på den tømte plads', tab);
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify(rows));
if (process.env.CALLSOUT) writeFileSync(process.env.CALLSOUT, JSON.stringify(Object.fromEntries([...CALLS].sort())));
{ const tm = m.u32(0xde1f54), offers = m.u32(tm), nOff = m.s32(tm + 4), h: Record<string, number> = {}; for (let i = 0; i < nOff; i++) { const o = m.u32(offers + 4 * i); if (!o) { h.null = (h.null ?? 0) + 1; continue; } const k = m.u8(o + 0x2c).toString(16); h[k] = (h[k] ?? 0) + 1; } console.log('alle bud pr. tilstand +0x2c', JSON.stringify(h)); }
{ // åbne bud (TM-tabellen) på lavligaspillere: købers division × tilstand +0x2c
  const tm = m.u32(0xde1f54), offers = m.u32(tm), nOff = m.s32(tm + 4), ob: Record<string, Record<string, number>> = {};
  for (let i = 0; i < nOff; i++) {
    const o = m.u32(offers + 4 * i); if (!o || m.u8(o + 0x11) !== 0xb) continue;
    const st = S0 + 0x6e * m.s32(o + 0xc); if (stTier(st) !== 'NL') continue;
    inc(ob, tierOfAdr(C + 0x245 * m.s32(o + 8)), m.u8(o + 0x2c).toString(16)); if (m.u8(o + 0x2c) === 0x13) inc(ob, 'dato13', `${m.u16(o + 0x14)}-${String(new Date(Date.UTC(2000, 0, 1 + m.s16(o + 0x12))).getUTCMonth() + 1).padStart(2, '0')}`);
  }
  console.log('åbne bud på NL-spillere (køber → tilstand)', JSON.stringify(ob), 'nOff', nOff);
}
{ // dubletter: hvor mange D2/D3-pladser sigter mod samme lavligaspiller (nuværende mål og frisk fyldning)
  const r = rows as { t: string; cur: string | null; neu: string | null; f0: number; f1: number }[];
  for (const [nm, key, tk] of [['nu', 'f0', 'cur'], ['frisk', 'f1', 'neu']] as const) {
    const xs = r.filter((x) => (x.t === 'D2' || x.t === 'D3') && x[tk] === 'NL').map((x) => x[key]);
    console.log(`D2/D3 → NL ${nm}: mål ${xs.length}, forskellige spillere ${new Set(xs).size}`);
  }
}
