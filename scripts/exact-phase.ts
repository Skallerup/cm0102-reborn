// En fase af dagsløkken byte for byte mod oraklet (exact-phase, 10/12 – før exact-contract.ts): --phase 4c7ac0 (standard, CONTRACT_MANAGER)
// eller --phase 8c5880 (TRANSFER_MANAGER::daily_update, thiscall (dato, tidspunkt), kaldt ved 0x5cd3ee lige før 0x4c7ac0; billeder
// pre-8c5880-<dag>-<år>.bin/post-…/log-8c5880-… fra sn_trace.c's sn_phase med RECOMP_SNAP_PHASE=8c5880, ~/cm0102-engine/oracle/runs/xfer4-snap).
// Kontraktfasen byte for byte mod oraklet (exact-lockstep-strategien, 10/12): oraklets hukommelse lige FØR og lige EFTER
// CONTRACT_MANAGER 0x4c7ac0(dato, 2, 1) samme dag (sporbinæren .bosman-ct, tools/ct/sn_trace.c: pre-/post-<dag>-<år>.bin + log).
//
//   npx tsx scripts/exact-contract.ts <mappe> <dag> <år> [--ex 12] [--rand-only] [--log-calls]
//   fx  npx tsx scripts/exact-contract.ts ~/cm0102-engine/oracle/runs/xfer3-snap 200 2001
//
// (a) memRand: originalens rand(n) 0x90cfc0 læst af billedet (puljen 0xaa2454, pegeren [0xde1f60], forskydningen [0xde1f5c], CRT-frøet
//     [0xad6c30] via 0x946a04) mod loggens R-linjer (n og resultat) – og RNG-tilstanden til sidst mod efter-billedet.
// (b) den mekanisk oversatte 0x4c7ac0 (src/game/cmGen, hele lukningen) køres på før-billedet med memRand og sammenlignes byte for byte
//     med efter-billedet; afvigelserne henføres til struktur + felt, og de kaldte funktioner uden oversættelse tælles.
// Billederne/puljen ligger kun i ~/cm0102-engine (kopieres ikke ind i repoet, ORIGINAL-ENGINE-RESEARCH §1.3).
import { createReadStream, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import { loadSnap } from './ct-snap';
import { memRand, CRT_RESEED } from './lib/memRand';
import { HeapMap, HEAP_BASE } from './lib/heapMap';
import { portAdapters, type PortAd } from './lib/portAdapters';
import { FIT_STATS } from './lib/fitAdapters';
import { MORALE_STATS } from './lib/moraleAdapters';
import { WEATHER_STATS } from './lib/weatherAdapters';
import { ADM, BLOCK_STATS } from './lib/blockAdapters';
import { TV_STATS } from './lib/tvAdapters';
import { installWinFs, FS } from './lib/winFs';
import type { SparseMem, CmCtx } from '../src/game/cmMem';
import { GEN as GEN0, GEN_N as GEN_N0, GEN_THIS as GEN_THIS0 } from '../src/game/cmGen';
import { GEN_CT, GEN_CT_N, GEN_CT_THIS } from '../src/game/cmGen/indexCt';
const GEN = { ...GEN0, ...GEN_CT }, GEN_N = { ...GEN_N0, ...GEN_CT_N }, GEN_THIS = new Set([...GEN_THIS0, ...GEN_CT_THIS]);
/** thiscall-funktioner, som spillets c.call (cmSlMem.ts) kalder uden this: TRANSFER_MANAGER-delen, [0xde1f54], FinanceTable [0xae2a38] */
const IMPLICIT_THIS: Record<number, (m: SparseMem) => number> = {
  0x846920: slmOf, 0x844780: slmOf, 0x849f00: slmOf, 0x8cca10: (m) => m.u32(0xde1f54), 0x5a0590: (m) => m.u32(0xae2a38),
  // PlayerStats [0xb74350]: x86ts regner dem ikke for thiscall (GEN_THIS), men de læser ecx (0x5d071b/0x5d07d4 sætter den) – blokporten 0x5d0601
  0x7c1950: (m) => m.u32(0xb74350), 0x7c1a60: (m) => m.u32(0xb74350),
  // samme for 0x62c3d0 (belastningen, [0xb63d28]: læser [ecx] @0x62c3ea) og 0x8c7260 (kamphistorikken, [0xde1f54]: [ecx+0x86e] @0x8c7283) – roleScore-adapteren 0x6e2f20
  // og 0x4cf5a0 (den anden kontrakt, [0xae1050]: [ecx] @0x4cf5d5 – uden fik roleScore 80·ix, ikke posten)
  0x62c3d0: (m) => m.u32(0xb63d28), 0x8c7260: (m) => m.u32(0xde1f54), 0x4cf5a0: (m) => m.u32(0xae1050),
};
/** funktionens slut ≈ næste oversatte funktions start */
const GEN_ADRS = Object.keys(GEN).map(Number).sort((x, y) => x - y);
const FEND = (a: number) => { for (const x of GEN_ADRS) if (x > a) return x; return a + 0x1000; };
/** cdecl-porte uden kendt argumentantal (GEN_N 0) får så mange stakord – 0x6e2000/0x6e2f20 tager 15 (oraklets E-linjer har kun 8: sammenligningen ser de første 8) */
const NARG = 15;
const SHSTAT = new Map<string, { eq: number; ne: number; ex: string }>();
import { slmOf } from '../src/game/cmShortlist';
import { ASSIGN_STATS } from './lib/assignAdapters';
import { FR_STATS } from '../src/game/cmShortlistGame';
import { fastTestCleanup } from './lib/xferAdapters';
import { msvcQsort } from '../src/game/engine/grid/subs';
import { crtPow } from '../src/game/engine/crtMath';
import { implGet as IMPLGET, API, API_BY_ADDR, HOSTFN, CRT, FAKE_RET, heapAlloc, QSORT_CMP, X86, runOn, setCrt, TRACE, SHARED, enter, pendingX86, registerImpl } from '../src/game/cmGen/x86';

// Windows-API'er i lukningen (oraklet kører hovedløst: markøren o.l. rører ikke spillets hukommelse)
for (const [k, n] of [['SetCursor', 1], ['LoadCursorA', 2]] as const) API.set(k, { n, f: () => 0 });
// (exact-matchday2 11/12) beskedpumpen 0x68d520 (kampdagen 0x6b495e, når [0xdd7118] ≠ 0) kalder PeekMessageA gennem IAT'en [0x9671f0] (stdcall, 5 arg.).
// Oraklet er hovedløst: Bosman user32.c PeekMessageA finder køen tom → 0 (og fjerner 5 arg.). Uden den efterlod callInd 0x14 B på stakken
// (+ falske ebx/edi), så 0x6b4360 sprang til 0x6b4dc9 → 0x802f80 i stedet for oraklets 0x600a50 @0x6b4a06 (FUND 2).
API.set('PeekMessageA', { n: 5, f: () => 0 });
// x86ts bager IAT-værdierne ind som exe-filens stubadresser (0x68d544: mov esi, [0x9671f0] → 0x585b52); ShowCursor [0x9671c0] → 0x585ab2
// (0x5e8290's markørskift, returværdien bruges ikke; Bosman tæller kun, rører ikke spillets hukommelse – .bosman-ct import-inventory)
{ let cur = 0; API.set('ShowCursor', { n: 1, f: (_R, a) => (cur += a[0] ? 1 : -1) }); }
API_BY_ADDR.set(0x585b52, 'user32!PeekMessageA'); API_BY_ADDR.set(0x585ab2, 'user32!ShowCursor');
// (exact-matchday3 11/12) 0x5e3b50 (statuslinjen, kampdagen) kalder DirectDraw-fladens Blt gennem COM-vtabellen ([[0xaebde4]]+0x14,
// stdcall 6: this, dst-rect, src, src-rect, flags, fx). Billedets vtabel er Bosmans værtsobjekt (ddraw.c win_make_object) – i vores hukommelse 0.
// Oraklet: surf_Blt fylder rektanglet med [fx+0x50] & 0xffff ved DDBLT_COLORFILL (0x400) og fjerner 6 arg. Uden den efterlod callInd 0x18 B på
// stakken, og 0x5e3b50's pop edi/esi/ebp/ebx gav kalderen skrald.
HOSTFN.set(0, { n: 6, f: (R, a) => {
  const m = R.m, self = a[0] >>> 0, dr = a[1] >>> 0, flags = a[4] >>> 0, fx = a[5] >>> 0;
  if (flags & 0x400) {
    let l = 0, t = 0, r = m.s32(self + 8), b = m.s32(self + 0xc);
    if (dr) { l = m.s32(dr); t = m.s32(dr + 4); r = m.s32(dr + 8); b = m.s32(dr + 12); }
    const col = m.u32(fx + 0x50) & 0xffff, px = m.u32(self + 0x14) >>> 0, pitch = m.u32(self + 0x10) >>> 0, w = m.s32(self + 8), h = m.s32(self + 0xc);
    if (l < 0) l = 0; if (t < 0) t = 0; if (r > w) r = w; if (b > h) b = h;
    for (let y = t; y < b; y++) for (let x = l; x < r; x++) { const q = (px + y * pitch + x * 2) >>> 0; m.w8(q, col & 0xff); m.w8(q + 1, col >>> 8); }
  }
  return 0;
} });
installWinFs();
// C-biblioteket i lukningen, som spillets kørsel ikke behøver (her: i hukommelsen, frøet [0xad6c30] som memRand): srand 0x9469fa / rand 0x946a04
// (fyldspillerne 0x90dae0/0x90e0a0 – uden dem gav rand() 0 og hver fyldspiller samme skabelon) og `eh vector constructor iterator`
// 0x9463af(ptr, størrelse, antal, ctor, dtor) – stdcall, ret 0x14; ctor er thiscall (ecx = elementet)
CRT[0x9469fa] = (R) => { R.m.w32(0xad6c30, R.m.u32(R.esp >>> 0)); };
CRT[0x946a04] = (R) => { const s = (Math.imul(R.m.u32(0xad6c30), 0x343fd) + 0x269ec3) | 0; R.m.w32(0xad6c30, s); R.eax = (s >> 16) & 0x7fff; };
CRT[0x9463af] = (R) => {
  const sp = R.esp >>> 0, p = R.m.u32(sp), w = R.m.u32(sp + 4), n = R.m.s32(sp + 8), ctor = R.m.u32(sp + 12);
  for (let i = 0; i < n; i++) { R.ecx = (p + i * w) | 0; R.call(ctor, { n: 0, thisEcx: true, calleeClean: false }); }
  R.esp = (sp + 20) | 0;
};
// `eh vector destructor iterator` 0x9462bb(ptr, størrelse, antal, dtor) – stdcall, ret 0x10; bagfra
CRT[0x9462bb] = (R) => {
  const sp = R.esp >>> 0, p = R.m.u32(sp), w = R.m.u32(sp + 4), n = R.m.s32(sp + 8), dtor = R.m.u32(sp + 12);
  for (let i = n - 1; i >= 0; i--) { R.ecx = (p + i * w) | 0; R.call(dtor, { n: 0, thisEcx: true, calleeClean: false }); }
  R.esp = (sp + 16) | 0;
};

Error.stackTraceLimit = 200;
const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const [DIR, DAY, YEAR] = args;
const EX = +(opt('--ex') ?? 12);
/** fasen: topfunktionen og dens argumenter efter datopegeren (tidspunkt 2 = dagens hovedløb) */
const PHASE = parseInt(opt('--phase') ?? '4c7ac0', 16);
const PHASE_ARGS: Record<number, number[]> = { 0x4190d0: [], 0x5d6aa0: [], 0x4c7ac0: [2, 1], 0x8c5880: [2], 0x5cdc4e: [], 0x5ce2d0: [], 0x5d6d10: [], 0x7a65d0: [], 0x68f9c0: [], 0x5ce0b0: [], 0x922ee0: [], 0x62b7b0: [], 0x5ce060: [1], 0x84be20: [], 0x6b4360: [], 0x6b3c10: [1], 0x59b9c0: [], 0x76b100: [], 0x754a30: [], 0x413540: [], 0x83a780: [], 0x5d5ae0: [] };   // exact-pos: 0x83a780 sort_position_lists thiscall [[0xde1f54]+0x856] (0x5cda56), ingen argumenter. exact-awards2: 0x413540 AWARD_MANAGER (thiscall [0xad9c60], dato). 0x76b100 NationalTeams daily(dato): thiscall [0xb74318] (0x5cda20)
/** faser, hvis første argument ikke er datopegeren (0x5ce060(1): cdecl, kun flaget – dato globalt) */
const NO_DP = new Set([0x5ce060, 0x6b4360, 0x7a65d0, 0x4190d0, 0x5d6aa0, 0x754a30, 0x83a780, 0x5d5ae0]);   // exact-season: 0x5d5ae0 game_season_update_pass cdecl uden argumenter (dato globalt)   // exact-awol: 0x4190d0 thiscall [0xad9c6c] / 0x5d6aa0 cdecl – ingen argumenter; exact-rumours: 0x754a30 thiscall [0xb6b7c8] (0x5cdd8f, tidspunkt 0)
// 0x7a65d0 process_regen_queue: thiscall [PLAYER_REGEN] uden argumenter (0x5cda7a)   // 0x6b4360 MATCH_DAY: thiscall [0xb67a50] uden argumenter
// --phase 5cdc4e (exact-squad 10/12): trupplanens dagsløkke INDE i 0x5cccd0 (0x5cdc4e–0x5cdd89, ingen egen funktion) – afskrevet instruktion
// for instruktion: [0x9cd1f8] ≠ 0 og [0xae2c88] = 0 → rand(2); pr. klub i [0xae2d1c]-rækkefølge med land (+0x53): posten [slm+0xdc] + 9·id,
// +8 = min(200, +8 + 1); 0x844540(klub, −1) ≠ 0 eller +4 ≠ 2 → rand(70) + 30 < +8 og rand(5) = 0 → 0x83a730; ellers straks 0x83a730.
// Så 0x84a020: ingen aktiv liga (nation +0x11c = 0) → omdømme +0x80 > 6250 eller (rand(2) + id) % 7 = 0; ellers liga +0x57 ≠ 0 og dens
// [+0] ≠ [0x9cf764] → altid, ellers ugentligt som før. Billeder: sn_trace.c sn_sq (før = efter 0x417c10 @0x5cdc49, efter = 0x754a30 @0x5cdd8f).
const SQ_LOOP = (c: CmCtx): number => {
  const m = c.m, call = (a: number, ecx: number, ar: number[]) => IMPLGET(a)!(c, ecx, ar);
  if (m.u32(0x9cd1f8) === 0 || m.u8(0xae2c88) !== 0) return 0;
  const ebx = m.u32(m.u32(0xde1f54) + 0x856), r2 = c.rand(2);
  for (let i = 0; i < m.s32(0xae235c); i++) {
    const esi = m.s32(m.u32(0xae2d1c) + 4 * i), edi = (m.u32(0xae23b4) + esi * 0x245) >>> 0;
    if (m.u32(edi + 0x53) === 0) continue;
    const ebp = (m.u32(ebx + 0xdc) + 9 * esi) >>> 0;
    if (m.u8(ebp + 8) < 0xc8) m.w8(ebp + 8, m.u8(ebp + 8) + 1);
    if ((call(0x844540, ebx, [edi, -1]) & 0xff) === 0 && m.u8(ebp + 4) === 2) call(0x83a730, ebx, [edi]);
    else if (m.u8(ebp + 8) > c.rand(0x46) + 0x1e && c.rand(5) === 0) call(0x83a730, ebx, [edi]);
    const wk = (r2 + esi) % 7 === 0, lg = m.u32(edi + 0x57);
    const go = m.u8(m.u32(edi + 0x53) + 0x11c) === 0 ? m.s16(edi + 0x80) > 0x186a || wk : (lg !== 0 && m.u32(lg) !== m.u32(0x9cf764)) || wk;
    if (go) call(0x84a020, ebx, [edi]);
  }
  return 0;
};
const RET_THIS = new Set([0x549ef0]);
const PFX = PHASE === 0x4c7ac0 ? '' : `${PHASE.toString(16)}-`;
if (!PHASE_ARGS[PHASE]) throw new Error(`ukendt fase 0x${PHASE.toString(16)} (kendte: ${Object.keys(PHASE_ARGS).map((x) => (+x).toString(16)).join(', ')})`);

async function rands(path: string): Promise<{ n: number; r: number; a: number }[]> {
  const out: { n: number; r: number; a: number }[] = [];
  for await (const ln of createInterface({ input: createReadStream(path) })) if (ln[0] === 'R') { const t = ln.split(' '); if (t[2] !== '90d073') out.push({ n: +t[1], r: +t[4], a: parseInt(t[2], 16) }); }   // 90d073: rand(|n| > 0xffff)'s indre rand(10n/65535) – memRand trækker det selv
  return out;
}
type Ent = { adr: number; ret: number; ecx: number; a: number[]; line: number; inner: number; eax: number; st0: number; end?: number };
/** loggens E-linjer i rækkefølge; inner = antal omsluttede kald indeni (0 = kørt uden synlige underkald, fx runtime'ens værtsudgave), eax = svaret */
async function entries(path: string): Promise<Ent[]> {
  const out: Ent[] = [], st: number[] = []; let k = 0;
  for await (const ln of createInterface({ input: createReadStream(path) })) {
    k++;
    if (ln[0] === 'E') { const t = ln.split(' '); st.push(out.length); out.push({ adr: parseInt(t[1], 16), ret: parseInt(t[2], 16), ecx: parseInt(t[3], 16) | 0, a: t.slice(4, 12).map((x) => parseInt(x, 16) | 0), line: k, inner: 0, eax: 0, st0: 0 }); }
    else if (ln[0] === 'C') { const i = st.pop()!; out[i].inner = out.length - i - 1; out[i].end = k; const u = ln.split(' '); out[i].eax = parseInt(u[13], 16) | 0; out[i].st0 = Number(u[14]); }
  }
  return out;
}
async function header(path: string): Promise<{ dp: number; ecx: number }> {
  for await (const ln of createInterface({ input: createReadStream(path) })) { const t = ln.split(' '); return { dp: parseInt(t[5], 16), ecx: parseInt(t[6], 16) }; }
  throw new Error('tom log');
}

const GLOBS = (() => { for (const d of ['.bosman-ct', '.bosman-fn', '.bosman-repo']) { try { return readFileSync(`${process.env.HOME}/cm0102-engine/${d}/docs/research/data-map/globals.tsv`, 'utf8').split('\n').slice(1).map((l) => l.split('\t')).filter((x) => x[3]).map((x) => [parseInt(x[0], 16), x[3]] as [number, string]).sort((a, b) => a[0] - b[0]); } catch { /* næste */ } } return [] as [number, string][]; })();
/** .data-adressen med nærmeste navngivne global under (notes/globals.tsv) */
function GLOBNAME(ad: number): string { let lo = 0, hi = GLOBS.length - 1, k = -1; while (lo <= hi) { const mi = (lo + hi) >> 1; if (GLOBS[mi][0] <= ad) { k = mi; lo = mi + 1; } else hi = mi - 1; } return k >= 0 && ad - GLOBS[k][0] < 0x400 ? `${GLOBS[k][1]}+0x${(ad - GLOBS[k][0]).toString(16)}` : `0x${ad.toString(16)}`; }
async function main() {
  const pre = join(DIR, `pre-${PFX}${DAY}-${YEAR}.bin`), post = join(DIR, `post-${PFX}${DAY}-${YEAR}.bin`), log = join(DIR, `log-${PFX}${DAY}-${YEAR}.txt`);
  for (const f of readdirSync(DIR)) { const mm = new RegExp(`^pre-${PFX}${DAY}-${YEAR}\\.(.+)$`).exec(f); if (mm && !mm[1].endsWith('bin')) FS.preload.set(mm[1].toLowerCase(), new Uint8Array(readFileSync(join(DIR, f)))); }   // oraklets filer ved fasens start (sn_phase)
  const R = await rands(log), H = await header(log), E = args.includes('--rand-only') ? [] : (await entries(log)).filter((e) => e.adr < 0x940000 && e.ret !== 0x40000000);   // ret 0x40000000 = kaldt fra runtime'ens værtskode   // CRT (operator new …) går ikke gennem inv
  // inner talte også de bortfiltrerede CRT-kald (operator new 0x944cf1 …) – efter filtreringen tælles de beholdte kald mellem E- og C-linjen
  // (ellers sprang en logget håndport som 0x4cda70 to kald for langt: kalderens 0x868210/0x600a50)
  for (let i = 0; i < E.length; i++) { const e = E[i]; if (e.end === undefined) continue; let lo = i + 1, hi = E.length; while (lo < hi) { const mi = (lo + hi) >> 1; if (E[mi].line < e.end) lo = mi + 1; else hi = mi; } e.inner = lo - i - 1; }
  const EADR = new Set(E.map((e) => e.adr));
  // de oversatte funktioners kaldte (x86ts-hovedet "Kaldte funktioner") – til en ulogget håndports lukning (dens inlinede hjælpere)
  const CALLEES = new Map<number, number[]>();
  for (const f of readdirSync(join(import.meta.dirname, '../src/game/cmGen'))) {
    const mm = /^f_([0-9a-f]+)\.ts$/.exec(f); if (!mm) continue;
    const hd = readFileSync(join(import.meta.dirname, '../src/game/cmGen', f), 'utf8').slice(0, 4000).split('\n').find((l) => l.includes('Kaldte funktioner'));
    if (hd) CALLEES.set(parseInt(mm[1], 16), [...hd.split('):')[1]?.matchAll(/([0-9a-f]{6})=/g) ?? []].map((x) => parseInt(x[1], 16)));
  }
  /** de ikke-loggede funktioner, en ulogget port når (porten selv + hjælpere, den inliner) – oraklets kald med returadresse i dem hører til porten */
  const unloggedClosure = (a: number): [number, number][] => {
    const seen = new Set<number>([a]), st = [a];
    while (st.length) { const x = st.pop()!; for (const y of CALLEES.get(x) ?? []) if (!seen.has(y) && !EADR.has(y) && GEN[y]) { seen.add(y); st.push(y); } }
    return [...seen].map((x) => [x, FEND(x)]);
  };
  // ------------------------------------------------ (a)
  {
    const m = loadSnap(pre), mp = loadSnap(post), rnd = memRand(m);
    let ok = 0, first = -1;
    for (let i = 0; i < R.length; i++) { const v = rnd(R[i].n); if (v === R[i].r) ok++; else if (first < 0) first = i; const rs = CRT_RESEED.get(R[i].a); if (rs) m.w32(0xad6c30, rs(R[i].r)); }   // srand efter kaldet (fyldspillerne 0x90dae0 m.fl.)
    const st = (x: SparseMem) => [x.u32(0xde1f60), x.u32(0xde1f5c), x.u32(0xad6c30)].map((v) => (v >>> 0).toString(16)).join('/');
    console.log(`(a) memRand: ${ok}/${R.length} ens${first >= 0 ? `, første afvigelse #${first} n=${R[first].n} oraklet ${R[first].r}` : ''}; tilstand efter: vi ${st(m)} oraklet ${st(mp)}`);
  }
  if (args.includes('--rand-only')) return;
  // ------------------------------------------------ (b)
  const cntAll = new Map<number, number>(), OURQ = new Set<number>(), CRT0 = { ...CRT };
  const PA = await portAdapters(new Set(Object.keys(GEN).map(Number)), (a) => GEN_THIS.has(a));
  /** én kørsel af 0x4c7ac0 på før-billedet – med PORT: håndporten i stedet for den oversatte (afvigelser = fejl i håndporten) */
  const runB = (PORT: PortAd | null, shadow = false) => {
  const ev: { sig: string; txt: string }[] = [];
  const pgRef: { g: unknown } = { g: null };
  const say = (sig: string, ...x: unknown[]) => { ev.push({ sig, txt: x.map(String).join(' ') }); if (!PORT) console.log(...x); };
  const m = loadSnap(pre), mp = loadSnap(post), rnd = memRand(m);
  const NBAD = +(opt('--nbad') ?? 3) - 1;
  // fejlsøgning: WATCH=<adr>[:<len>] – hver skrivning i området med værdien og den oversatte kaldkæde (hvem rører en spiller/et felt)
  if (process.env.WATCH) {
    const [wa, wl] = process.env.WATCH.split(':').map((x) => parseInt(x, 16)); const lo = wa >>> 0, hi = lo + (wl || 1); let wn = 0;
    const mm = m as unknown as Record<string, (x: number, y: number) => void>;
    for (const [k, nb] of [['w8', 1], ['w16', 2], ['w32', 4]] as const) {
      const o = mm[k].bind(m);
      mm[k] = (x: number, y: number) => {
        const x0 = x >>> 0;
        if (x0 + nb > lo && x0 < hi && wn++ < +(process.env.WATCHN ?? 60)) console.log(`WATCH ${x0.toString(16)} ${k}=${(y >>> 0).toString(16)} rand#${nr} ne=${ne} ${new Error().stack!.split('\n').slice(2, 40).map((s) => s.trim().split(' ')[1]).filter((s) => /^f_[0-9a-f]+$/.test(s)).join(' < ')}`);
        o(x, y);
      };
    }
  }
  const cnt = cntAll; if (!PORT) cnt.clear();
  const ourAl: Record<number, { n: number; p: number }[]> = {};
  let nskip0 = 0; let nr = 0, rbad = -1, ncall = 0, ne = 0, ebad = -1, quiet = 0, vbad = -1; const MAXC = +(opt('--max-calls') ?? 5e6); const missing = new Map<number, number>();
  (globalThis as unknown as { __nr: () => number }).__nr = () => nr;
  const c: CmCtx = {
    m,
    rand: (n) => { const v = rnd(n); if (rbad < 0 && (nr >= R.length || R[nr].n !== (n | 0) || R[nr].r !== v)) { rbad = nr; FS.ops.push(`--- rand #${nr}`); say(`r:${nr}`, `rand #${nr}: vi n=${n | 0} → ${v}, oraklet n=${R[nr]?.n} → ${R[nr]?.r}`, new Error().stack!.split('\n').slice(2, 9).map((s) => s.trim().split(' ')[1]).join(' < ')); } nr++; return v; },
    call: (a, ...xs) => {
      if (GEN[a]) throw new Error(`c.call til oversat 0x${a.toString(16)} (skulle gå gennem IMPL)`);
      if (process.env.WHO && a === parseInt(process.env.WHO, 16) && !missing.has(a)) console.log('kald til', process.env.WHO, xs.map((x) => (x >>> 0).toString(16)).join(' '), new Error().stack!.split('\n').slice(2, 7).map((s) => s.trim().split(' ')[1]).join(' < '));
      missing.set(a, (missing.get(a) ?? 0) + 1); return 0;
    },
  };
  /** stakadresser: vores stak (x86.ts STACK_TOP 0x3f8000 og nedad) mod oraklets (omkring loggens datopeger-stak) regnes for ens */
  const stk = (x: number) => (x >>> 0) >= 0x300000 && (x >>> 0) < 0x400000;
  const ostk = (x: number) => (x >>> 0) >= 0x10f00000 && (x >>> 0) < 0x11000000;
  // port-tilstand (kaldsammenligningen nedenfor): samme lave byte = ens – byte-argumenter (`mov al, …; push eax`) bærer skrald i de høje
  // bytes fra et tidligere register (fx portens svar 0x74f333xx/stakpeger 0x3f75xx mod oraklets 0x70929cxx, 0x864550 → 0x846920 arg 5)
  const same = (ours: number, o: number) => (ours | 0) === (o | 0) || (((ours & 0xffffff00) >>> 0) === 0xfeedf000) || (stk(ours) && ostk(o)) || ((ours >>> 0) >= 0x60000000 && (ours >>> 0) < 0x70000000 && (o >>> 0) >= 0x70000000) || (((ours >>> 0) < 0x100 || (o >>> 0) < 0x100) && (ours & 0xff) === (o & 0xff));
  const FLOAT = new Set([0x7c1a60, 0x864550, /* 0x866830 slutter med __ftol 0x945640 → eax (oraklets C-linjer: eax 0x15c, st0 0); x86ts FLOAT_RET tager fejl */ 0x844780, 0x846920, 0x862720, 0x7c1e30, 0x7c2150, 0x736720, 0x4a2e10, 0x4a2ec0]);   // x86ts FLOAT_RET
  /** hvert oversat kald: lockstep mod loggens E-linjer (adresse, ecx, argumenter) og svaret mod C-linjen */
  /** et svar uden kørsel – delt kald: eax/retN i den delte tilstand */
  const early = (a: number, v: number): number => { if (pendingX86()) { const R = enter(c, 0, []); R.eax = v | 0; R.retN = GEN_N[a] ?? 0; } return v; };
  let PORT_RG: [number, number][] | undefined, PEND_RG: [number, number][] | null = null; let wtN = 0;
  const inv = (a: number, g: (c: CmCtx, ecx: number, args: number[]) => number, ecx: number, ar: number[]): number => {
    const P = pendingX86();
    // delt kald: stakkens argumenter – GEN_N er kun antallet, den KALDTE rydder (0 for cdecl/kalderen rydder) → håndporten får 8 (fx 0x6e86d0's 5)
    let nCmp = ar.length;
    // ?? ikke ||: en thiscall uden argumenter (0x866f60) fik før 2 stakord sammenlignet (kalderens skrald 22c8/heap-peger)
    if (P) { ecx = P.ecx; ar = []; nCmp = GEN_N[a] ?? 2; const nr = PORT && a === PORT.adr ? Math.max(nCmp, NARG) : nCmp; for (let i = 0; i < nr; i++) ar.push(m.s32((P.esp + 4 + 4 * i) >>> 0)); }
    cnt.set(a, (cnt.get(a) ?? 0) + 1);
    if (++ncall % 200000 === 0) process.stderr.write(`kald ${ncall} rand ${nr}${rbad >= 0 ? ' (afveg #' + rbad + ')' : ''}\n`);
    if (ncall > MAXC) throw new Error('for mange kald');
    let mine: Ent | undefined;
    if (EADR.has(a) && quiet === 0 && PEND_RG) {
      const rg = PEND_RG, inside = (r: number) => rg.some(([x, y]) => r > x && r < y), n = Math.min(nCmp, 8);
      // vores kalder (den oversatte funktion øverst på JS-stakken): oraklets kald skal have returadressen i den (ellers et indre kald med samme
      // adresse/argumenter, fx 0x8cca10(slm, spiller, 0) både i 0x840d80 og i kalderen bagefter)
      const fm = /f_([0-9a-f]{6})/.exec(new Error().stack!.split('\n').slice(2).join(' ')), ca = fm ? parseInt(fm[1], 16) : -1;
      const fits = (e: Ent) => e.adr === a && (ca < 0 || (e.ret > ca && e.ret < FEND(ca))) && ar.slice(0, n).every((x, i) => same(x, e.a[i]) || (x & 0xff) === (e.a[i] & 0xff));
      PEND_RG = null;
      while (E[ne] && inside(E[ne].ret) && !fits(E[ne])) ne += 1 + E[ne].inner;
    }
    if (PORT?.skip0 && quiet === 0 && (a === PORT.adr || EADR.has(a))) {   // krogens overspringning (fx loop842c00): oraklets 0-svar-kald med andre argumenter
      const n = Math.min(nCmp, 8);
      while (E[ne] && E[ne].adr === PORT.adr && E[ne].eax === 0 && (a !== PORT.adr || ar.slice(0, n).some((x, i) => !same(x, E[ne].a[i])))) { nskip0++; ne += 1 + E[ne].inner; }
    }
    if (EADR.has(a) && quiet === 0) {
      const e0 = E[ne], n = Math.min(nCmp, 8), th = GEN_THIS.has(a);
      if (ebad < NBAD && (!e0 || e0.adr !== a || (th && !same(ecx, e0.ecx)) || ar.slice(0, n).some((x, i) => !same(x, e0.a[i]) && !(PORT && (x & 0xff) === (e0.a[i] & 0xff))))) {
        ebad++;
        say(`k:${ne}`, `kald #${ne}: vi ${a.toString(16)} ecx ${(ecx >>> 0).toString(16)} ${ar.slice(0, n).map((x) => (x >>> 0).toString(16)).join(' ')} | oraklet (log-linje ${e0?.line}) ${e0?.adr.toString(16)} ecx ${((e0?.ecx ?? 0) >>> 0).toString(16)} ${e0?.a.slice(0, n).map((x) => (x >>> 0).toString(16)).join(' ')}`, new Error().stack!.split('\n').slice(2, process.env.STK ? 200 : 9).map((s) => s.trim().split(' ')[1]).filter((s) => !process.env.STK || /^f_[0-9a-f]+$/.test(s)).slice(0, +(process.env.STK || 99)).join(' < '));
      }
      if (process.env.KSTK && Math.abs(ne - +process.env.KSTK) <= 3) console.log(`KSTK #${ne} ${a.toString(16)} (log-linje ${e0?.line}): ${new Error().stack!.split('\n').slice(2, 200).map((s) => s.trim().split(' ')[1]).filter((s) => /^f_[0-9a-f]+$/.test(s)).slice(0, 10).join(' < ')}`);
      mine = e0; ne++;
    }
    if (a === 0x5e8290) {   // meddelelsesboksen: oraklet kører uden (runtime'ens message_box venter på et klik) – vis teksten og spring den over
      const s = (p: number) => { let r = ''; for (let i = 0; p && i < 200; i++) { const b = m.u8(p + i); if (!b) break; r += String.fromCharCode(b); } return r; };
      if (!PORT) console.log(`boks (kald #${ne}, rand ${nr}): ${s(ar[0])}: ${s(ar[1])}`, new Error().stack!.split('\n').slice(2, 30).map((x) => x.trim().split(' ')[1]).filter((x) => /^f_/.test(x)).join(' < '));
      return early(a, 0);
    }
    if (mine && SKIP.has(a)) {   // filbundne funktioner (FILE_LLIST m.fl. – oraklets filer er ikke i billedet): oraklets svar, ingen kørsel
      nskip.set(a, (nskip.get(a) ?? 0) + 1);
      ne += mine.inner;   // oraklets underkald springes over
      return early(a, FLOAT.has(a) ? mine.st0 : mine.eax);
    }
    const isPort = PORT !== null && a === PORT.adr && g === pgRef.g;
    const q = (mine && mine.inner === 0) || isPort ? 1 : 0; quiet += q;
    const preMem = DBG.has(a) && DBGMEM ? Array.from({ length: DBGMEM }, (_, i) => m.u8(ecx + i).toString(16).padStart(2, '0')).join('') : '';
    let v: number;
    // fejlsøgning: TRC=<adr>:<arg0> – følg float-lokalen [esp+TRCOFF] (efter prologen, TRCPC) i den oversatte funktion
    const trc = !PORT && TRC && a === TRC[0] && (ar[0] >>> 0) === TRC[1];
    if (trc) { let base = -1, last = NaN, prev = 0; TRACE.on = true; TRACE.f = (pc, R) => { if (pc === TRC[2]) base = R.esp; if (base < 0 || pc < a || pc > a + 0x3000) return; const x = m.f32((base + TRC[3]) >>> 0); if (x !== last && !(Number.isNaN(x) && Number.isNaN(last))) { last = x; console.log(`trc ${prev.toString(16)}→${pc.toString(16)} ${x}`); } prev = pc; }; }
    const WT = process.env.WTRACE ? parseInt(process.env.WTRACE, 16) : -1; let wrec: Map<number, number> | null = null, wesp = -1; const wsav: Record<string, unknown> = {};
    if (a === WT && quiet === q && (process.env.WTN === 'all' ? (wtN++, true) : (wtN++) === +(process.env.WTN ?? 0))) {
      wrec = new Map(); wesp = pendingX86()?.esp ?? -1; const mm = m as unknown as Record<string, (x: number, y: number) => void>;
      for (const [k, nb] of [['w8', 1], ['w16', 2], ['w32', 4]] as const) { const o = mm[k].bind(m); wsav[k] = mm[k]; mm[k] = (x: number, y: number) => { for (let i = 0; i < nb; i++) wrec!.set((x + i) >>> 0, (y >>> (8 * i)) & 0xff); o(x, y); }; }
    }
    const RT = process.env.RTRACE ? process.env.RTRACE.split(':').map((x) => parseInt(x, 16)) : null; let rrec: Map<number, number> | null = null; const rsav: Record<string, unknown> = {};
    if (RT && a === RT[0] && (ar[0] >>> 0) === RT[1]) {
      rrec = new Map(); const mm = m as unknown as Record<string, (x: number) => number>;
      for (const [k, nb] of [['u8', 1], ['u16', 2], ['u32', 4], ['s32', 4], ['f64', 8]] as const) { const o = mm[k].bind(m); rsav[k] = mm[k]; mm[k] = (x: number) => { x >>>= 0; if (!(x >= 0x200000 && x < 0x400000)) for (let i = 0; i < nb; i++) if (!rrec!.has(x + i)) rrec!.set(x + i, 0); return o(x); }; }
    }
    try { v = g(c, ecx, ar); } finally {
      if (rrec) { for (const k of Object.keys(rsav)) delete (m as unknown as Record<string, unknown>)[k]; const P = loadSnap(pre), Q = loadSnap(post); const out: string[] = []; for (const x of [...rrec.keys()].sort((p, q) => p - q)) { const u = m.u8(x), pp = P.u8(x), qq = Q.u8(x); out.push(`${x.toString(16)}=${u.toString(16)}${pp !== u ? `/pre${pp.toString(16)}` : ''}${qq !== u ? `/post${qq.toString(16)}` : ''}`); } console.log(`RT v=${(v! >>> 0).toString(16)} ` + out.join(' ')); }
      if (wrec) { for (const k of Object.keys(wsav)) delete (m as unknown as Record<string, unknown>)[k]; console.log(`WT#${wtN - 1} esp=${wesp.toString(16)} ne=${ne} v=${(v! >>> 0).toString(16)} ` + [...wrec].filter(([x]) => !(x >= 0x200000 && x < 0x400000) || (wesp >= 0 && x >= wesp && x < wesp + 0x400)).sort((x, y) => x[0] - y[0]).map(([x, y]) => `${x.toString(16)}=${y.toString(16)}`).join(' ')); } quiet -= q; if (trc) { TRACE.on = false; TRACE.f = undefined; } }
    if (process.env.PDBG && isPort) console.log(`PDBG ne=${ne} line=${mine?.line} inner=${mine?.inner} next=${E[ne + (mine?.inner ?? 0)]?.line} v=${v}`);
    if (isPort && mine) ne += mine.inner;   // håndporten: dens indre kald sammenlignes ikke (den inliner hjælpere) – oraklets underkald springes over
    // håndporten for en funktion, oraklet ikke logger (fx 0x54cdb0): oraklets kald med returadresse inde i den (0x417c10 fra 0x54cecd) springes over
    // dovent (exact-xfer 10/12): lukningen kan rumme kalderen selv (0x840d80 → … → 0x842e10/0x84b6f0, 730 funktioner) – grådig overspringning
    // slugte kalderens næste kald (868210/8d0a70) → falsk afvigelse. Nu springes der først ved vores næste loggede kald og kun til det passer.
    if (isPort && !mine && quiet === 0) PEND_RG = PORT_RG ??= unloggedClosure(a);
    if (DBG.has(a)) console.log(`dbg ${a.toString(16)}(${(ecx >>> 0).toString(16)}; ${ar.map((x) => (x >>> 0).toString(16)).join(' ')}) = ${(v >>> 0).toString(16)}${DBGMEM ? ' mem ' + Array.from({ length: DBGMEM }, (_, i) => m.u8(ecx + i).toString(16).padStart(2, '0')).join('') + ' før ' + preMem : ''}`);
    if (mine && v !== undefined && vbad < NBAD && (FLOAT.has(a) ? Math.abs(v - mine.st0) > 1e-6 * Math.max(1, Math.abs(v)) : !same(v, mine.eax) && !(PORT && ((v | 0) === (mine.eax << 16 >> 16) || (v >>> 0) === (mine.eax & 0xffff) || (v | 0) === (mine.eax << 24 >> 24) || (v >>> 0) === (mine.eax & 0xff))))) { vbad++; say(`v:${ne}`, `svar: ${a.toString(16)}(${(ecx >>> 0).toString(16)}; ${ar.map((x) => (x >>> 0).toString(16)).join(" ")}) (log-linje ${mine.line}) vi ${FLOAT.has(a) ? v : (v >>> 0).toString(16)} oraklet ${FLOAT.has(a) ? mine.st0 : (mine.eax >>> 0).toString(16)}`); }
    return v;
  };
  const TRC = process.env.TRC ? process.env.TRC.split(':').map((x) => parseInt(x, 16)) : null;   // adr:arg0:pc-efter-prolog:offset
  const DBGMEM = Number(process.env.DBGMEM ?? 0);   // DBG: så mange bytes ved ecx efter kaldet
  const DBG = new Set((process.env.DBG ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16)));
  const SKIP = new Set((opt('--skip') ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16))); const nskip = new Map<number, number>();
  for (const [k, g] of Object.entries(GEN)) { const a = +k; registerImpl(a, (_c, ecx, ar) => inv(a, g, ecx, ar), true); }
  // (exact-postmatch2 12/12) 0x5e5df0 (fladens rektangel/gradient – kampdagens statuslinje 0x6b4dc9/0x6b5017 → 0x802f80 → 0x564080 → 0x5e76f0)
  // tegner kun i DirectDraw-fladen [0xaebde4] (Bosmans værtsobjekt, ikke i billedet: bredde/højde 0 → idiv 0 ved 0x5e5fa7). Ingen skrivning til
  // spillets globale; cdecl, svaret bruges ikke. Uden flade i billedet: intet (som når [0xaebe0c] ≠ 0).
  // (exact-phasefix) fladen er altid værtens (Bosman) – også når [0xaebde4] ≠ 0 i billedet (321-2001: idiv 0 alligevel): tegn aldrig (DRAW=1 kører den oversatte)
  if (!process.env.DRAW) for (const a of [0x5e5df0, 0x5e5160]) if (GEN[a]) registerImpl(a, () => 0, true);
  // (exact-phasefix 12/12) 0x5e5160 (tekstens blit, cdecl 6 – fra 0x5e6d80 @0x5e747a/0x5e75f7) låser/tegner i samme flade gennem COM-kald
  // (callInd [vt+0x64]/[vt+0x80] … stdcall): uden flade i billedet gik værtskaldene tilbage uden at rydde argumenterne → esp +0x14 efter
  // 0x5e5160 → 0x564080 poppede forkerte registre (0x802f80's løkke [esp+0x10] løb i ring på 253/321-2001). Svaret bruges ikke (0x5e75fc).
  
  // (exact-matchday 11/12) oraklets runtime-rettelse match_numbers (Bosman .bosman-ct src/recomp_rt/win/match_numbers.c, IKKE originalen):
  // baggrundskampenes 0x6b5ce0/0x6b5a70 for kampdagen [0xb67a50] trækker fra en anden strøm i samme pulje – egen peger/forskydning/CRT-frø,
  // startet ved MATCH_DAY::MATCH_DAY 0x6b3c10 (0x5cd2d9, lige før fasen 0x5cd2f9) som en hash af [0xde1f60], [0xde1f5c] og datoen [0xae2c90].
  // Uden den trak vi fasens første rand(30000) @0x90db27 af hovedstrømmen. MN=0 slår efterligningen fra.
  // (exact-phasefix) keep-kørsler (RECOMP_ORIGINAL_FAULTS=keep…, mappenavn med 'keep') har originalens ene strøm: MN=0 som standard; MN=1 tvinger
  if (PHASE === 0x6b4360 && (process.env.MN ?? (/keep/.test(args[0] ?? '') ? '0' : '1')) !== '0') {
    const mix = (h: number) => { h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; };
    const h = mix((Math.imul(m.u32(0xde1f60), 0x9e3779b1) ^ Math.imul(m.u32(0xde1f5c), 0x85ebca6b) ^ Math.imul(m.u32(0xae2c90), 0xc2b2ae35)) >>> 0);
    const sec = { day: H.ecx >>> 0, ptr: (0xaa2454 + 4 * (h % 51000)) >>> 0, off: (h >>> 8) & 0x7fff, seed: mix((h ^ 0x9e3779b9) >>> 0) };
    let depth = 0;
    for (const a of [0x6b5ce0, 0x6b5a70]) {
      const w = IMPLGET(a)!;
      registerImpl(a, (cc, ecx, ar) => {
        if (!depth && (ecx >>> 0) !== sec.day) return w(cc, ecx, ar);
        let mp0 = 0, mo = 0, ms = 0;
        if (!depth++) { mp0 = m.u32(0xde1f60); mo = m.u32(0xde1f5c); ms = m.u32(0xad6c30); m.w32(0xde1f60, sec.ptr); m.w32(0xde1f5c, sec.off); m.w32(0xad6c30, sec.seed); }
        try { return w(cc, ecx, ar); } finally {
          if (!--depth) { sec.ptr = m.u32(0xde1f60); sec.off = m.u32(0xde1f5c); sec.seed = m.u32(0xad6c30); m.w32(0xde1f60, mp0); m.w32(0xde1f5c, mo); m.w32(0xad6c30, ms); }
        }
      }, true);
    }
  }
  const genW = IMPLGET(PORT?.adr ?? 0)!;   // den oversatte (omsluttet) – til portens egne kald af sin adresse
  if (PORT) {
    // håndporten i stedet for den oversatte: dens c.call går til de oversatte (gennem lockstep); thiscall: n + 1 argumenter = this først
    const cp: CmCtx = { m, rand: (n) => c.rand(n), call: (adr, ...a) => {
      // CRT først som i x86.ts' R.call (CRT-tabellen før IMPL): ellers fik håndporten den oversatte heap.c-realloc 0x945667 (kopierede
      // blokkens hele plads → 0x4cd6d0's beslutningsliste fik oraklets gamle poster bag antallet)
      const f = adr === PORT.adr ? genW : adr >= 0x944000 && adr < 0x952000 && CRT[adr] ? undefined : IMPLGET(adr);
      if (!f) {
        // CRT (operator new 0x944cf1 m.fl.) direkte i x86.ts' tabel – c.call kender dem ikke (svarede 0: listAdd 0x68d0d0 fik ingen knude)
        if (adr >= 0x944000 && adr < 0x952000 && CRT[adr] && !pendingX86()) { const R = enter(c, 0, a); R.esp = (R.esp + 4) | 0; CRT[adr](R); return R.eax; }
        return c.call(adr, ...a);
      }
      const n = GEN_N[adr] ?? 0, wt = GEN_THIS.has(adr) && (n === 0 ? a.length > 0 : a.length === n + 1);
      // spillets c.call udelader et fast this for disse (cmSlMem.ts' call): det sættes som i spillet
      const imp = IMPLICIT_THIS[adr];
      if (imp && !wt) return f(c, imp(m), a);
      return f(c, wt ? a[0] : 0, wt ? a.slice(1) : a);
    } };
    if (PORT.blk) {
      // blokport: ved blokkens pc (TRACE.f – x86ts-funktionerne fortsætter ved svaret) kører porten stille; oraklets kald fra blokken springes over
      const B = PORT.blk; BLOCK_STATS.hits = BLOCK_STATS.ported = 0; TRACE.on = true;
      TRACE.f = (pc, X) => {
        if (pc !== B.pc) return 0;
        BLOCK_STATS.hits++; quiet++; let np = 0;
        // BLKDBG=adr,adr…: pr. gang portens kald mod oraklets (fra blokken, kun de nævnte adresser) – første forskelle vises
        const dbg = process.env.BLKDBG ? new Set(process.env.BLKDBG.split(',').map((x) => parseInt(x, 16))) : null, mineC: string[] = [];
        let lastCall = 0; const called = new Set<number>();
        const cpx: CmCtx = { ...cp, call: (adr, ...a) => { const v = cp.call(adr, ...a); lastCall = adr; called.add(adr); if (dbg?.has(adr)) mineC.push(`${adr.toString(16)}(${a.map((x) => (x >>> 0).toString(16)).join(',')})=${(v >>> 0).toString(16)}`); return v; } };
        try { np = B.f(cpx, X); } finally { quiet--; }
        if (np) {
          BLOCK_STATS.ported++;
          const orc: string[] = [];
          // oraklets kald fra blokken: returadresse i blokken eller i en ulogget hjælper (via); efter blokkens sidste egne kald kun dem i
          // portens sidste kaldte hjælper (trail 'last' – ellers slugte den efterfølgende kodes 0x54cdb0 → 0x417c10) eller alle (standard)
          const inBlk = (r: number) => r >= B.pc && r < B.end, inV = (v: number, r: number) => r > v && r < FEND(v);
          const inB = (r: number) => inBlk(r) || (B.via ?? []).some((v) => inV(v, r));
          let stop = Infinity; const ne0 = ne;
          if (B.trail === 'last') { let k = ne, lb = ne; while (E[k] && inB(E[k].ret)) { const isB = inBlk(E[k].ret); k += 1 + E[k].inner; if (isB) lb = k; } stop = lb; }
          if (quiet === 0) while (E[ne] && inB(E[ne].ret) && (ne < stop || (B.via ?? []).some((v) => called.has(v) && inV(v, E[ne].ret)))) { const e = E[ne]; if (dbg?.has(e.adr)) orc.push(`${e.adr.toString(16)}(${[...(GEN_THIS.has(e.adr) ? [e.ecx] : []), ...e.a.slice(0, 3)].map((x) => (x >>> 0).toString(16)).join(',')})=${(e.eax >>> 0).toString(16)}`); ne += 1 + e.inner; }
          if (dbg && orc.join(' ') !== mineC.join(' ')) console.log(`BLK #${BLOCK_STATS.hits} id ${m.s32(X.ebp >>> 0)}: oraklet ${orc.join(' ')} | port ${mineC.join(' ')}`);
        }
        return np;
      };
    }
    const pg = (_c0: CmCtx, ecx: number, ar: number[]): number => {
      const P = pendingX86(), RR = P ? enter(c, 0, []) : null;
      // delt kald: inv læser GEN_N || 2 stakargumenter – cdecl (GEN_N 0, antal ukendt) får 8, adapteren skærer til sine parametre (stdcall/thiscall: præcis GEN_N, ellers får parametre med standardværdi stakskrald)
      if (P && !GEN_N[PORT.adr]) { ar = []; for (let i = 0; i < NARG; i++) ar.push(m.s32((P.esp + 4 + 4 * i) >>> 0)); }
      // spillets kaldere giver heltal med fortegn (-1, ikke 0xffffffff): porte som 0x4cd230 tester offerIdx !== -1
      ar = ar.map((x) => x | 0);
      const ar0 = ar; let v = PORT.f!(cp, ecx | 0, ar);
      // konstruktører (Date::Date 0x549ef0) svarer this i eax; håndporten er void – kalderen bruger svaret (0x417c10(dst, eax))
      if (v === undefined && RET_THIS.has(PORT.adr)) v = ecx | 0;
      if (v === null) {
        // porten svarer null = "kør de oversatte instruktioner" (fx 0x840d80 for menneskets klub/rand-grenen): den oversatte på samme ramme
        const g = GEN[PORT.adr];
        if (RR) { runOn(RR, g); return (FLOAT.has(PORT.adr) ? RR.st[0] : RR.eax) as number; }
        return g(_c0, ecx, ar0);
      }
      if (RR) { if (FLOAT.has(PORT.adr)) RR.fpush(v ?? 0); else RR.eax = (v ?? 0) | 0; RR.retN = GEN_N[PORT.adr] ?? 0; }
      return v as number;
    };
    pgRef.g = pg;
    if (PORT.blk) { /* blokporten går gennem TRACE.f */ }
    else if (!shadow) registerImpl(PORT.adr, (_c, ecx, ar) => inv(PORT.adr, pg, ecx, ar), true);
    else {
      // oraklet logger ikke funktionen (ingen E-linjer, fx 0x5408c0: dens underkald 0x53d980 står direkte i loggen) – en håndport, der inliner
      // underkaldene, ville skubbe lockstep ud af trit. Skyggetilstand: den oversatte kører (lockstep som i grundkørslen), derefter håndporten
      // stille på samme argumenter; svarene sammenlignes (lav byte/16 bit som ovenfor). Kun for porte uden sideeffekter (rand meldes).
      let sbad = 0;
      registerImpl(PORT.adr, (cc, ecx, ar) => {
        const P = pendingX86(), e0 = P ? P.ecx : ecx;
        const a8 = P ? Array.from({ length: GEN_N[PORT.adr] || NARG }, (_, i) => m.s32((P.esp + 4 + 4 * i) >>> 0)) : ar;
        const v = genW(cc, ecx, ar), nr0 = nr;
        const SO = process.env.SHOUT !== undefined ? +process.env.SHOUT : -1, o1 = SO >= 0 ? m.u32(a8[SO] >>> 0) : 0;   // SHOUT=k: ud-parameteren (k'te argument) sammenlignes også
        quiet++; let w: number | undefined; try { w = PORT.f!(cp, e0 | 0, a8.map((x) => x | 0)); } finally { quiet--; }
        if (SO >= 0 && m.u32(a8[SO] >>> 0) !== o1 && sbad++ <= NBAD) say(`s:o${ne}`, `skygge-ud #${ne}: ${PORT.adr.toString(16)}(${a8.map((x) => (x >>> 0).toString(16)).join(' ')}) oversat ${o1.toString(16)} håndport ${m.u32(a8[SO] >>> 0).toString(16)}`);
        if (nr !== nr0) say('s:rand', `skygge: håndporten brugte rand (${nr - nr0})`);
        const eq = w === undefined || w === null || (v | 0) === (w | 0) || ((w >>> 0) < 0x100 && (v & 0xff) === (w & 0xff)) || ((w >>> 0) < 0x10000 && (v & 0xffff) === (w & 0xffff));
        // SHSTAT=i,j: skyggens svar pr. (argument i, j …) – ens/afvigende tælles og vises efter porten (fx 3,4 = plads og flag for 0x6e2f20)
        if (process.env.SHSTAT && w !== undefined && w !== null) { const k = process.env.SHSTAT.split(',').map((i) => (a8[+i] >>> 0).toString(16)).join(' '); const o = SHSTAT.get(k) ?? { eq: 0, ne: 0, ex: '' }; if (eq) o.eq++; else { o.ne++; if (!o.ex) o.ex = `${(v >>> 0).toString(16)}≠${(w >>> 0).toString(16)} ${a8.map((x) => (x >>> 0).toString(16)).join(' ')}`; } SHSTAT.set(k, o); }
        if (!eq && sbad++ <= NBAD) say(`s:${ne}`, `skygge-svar #${ne}: ${PORT.adr.toString(16)}(${(e0 >>> 0).toString(16)}; ${a8.map((x) => (x >>> 0).toString(16)).join(' ')}) oversat ${(v >>> 0).toString(16)} håndport ${(w! >>> 0).toString(16)}`);
        return v;
      }, true);
    }
  }
  // memcpy/memmove 0x94ab50 (MSVC: overlappende kopier håndteres): x86ts fejllæser dens springtabeller (data midt i koden) – direkte her
  registerImpl(0x94ab50, (cc, _e, a0) => {
    const P = pendingX86(); let d = a0[0], s = a0[1], n = a0[2];
    if (P) { const R = enter(cc, 0, []); d = m.u32(R.esp + 4); s = m.u32(R.esp + 8); n = m.u32(R.esp + 12); R.eax = d; R.retN = 0; }
    const tmp = new Uint8Array(n >>> 0); for (let i = 0; i < tmp.length; i++) tmp[i] = m.u8(s + i); for (let i = 0; i < tmp.length; i++) m.w8(d + i, tmp[i]);
    return d;
  });
  // qsort 0x945333 (x86.ts' MSVC-sortering) med den oversatte sammenligning, hvor ingen håndport findes
  for (const [k, g] of Object.entries(GEN)) { const a = +k; if (!QSORT_CMP[a] || OURQ.has(a)) OURQ.add(a), QSORT_CMP[a] = (_m, x, y) => {
    // eget stakområde: x86.ts' qsort (CRT-tabellen) flytter ikke stakkens top, så en ramme ved `top` ville overskrive kalderens
    const R = new X86(c, m); R.esp = 0x330000 - 12; m.w32(R.esp, FAKE_RET); m.w32(R.esp + 4, x); m.w32(R.esp + 8, y);
    runOn(R, (cc, e) => inv(a, g, e, [])); return R.eax;
  }; }
  setCrt(msvcQsort, crtPow);
  for (const fa of [0x944cf1, 0x944e46]) { const f0 = CRT0[fa]; CRT[fa] = (R) => { const n = m.u32(R.esp); f0(R); (ourAl[fa] ??= []).push({ n, p: R.eax >>> 0 }); }; }
  // calloc 0x945501 (exact-nt: 0x7775c0's klubtabel NationalTeams +0x24): oraklet logger den ikke – parres nedenfor via pegeren, der gemmes
  if (CRT0[0x945501]) { const f0 = CRT0[0x945501]; CRT[0x945501] = (R) => { const n = Math.imul(m.u32(R.esp), m.u32(R.esp + 4)) >>> 0; f0(R); (ourAl[0x945501] ??= []).push({ n, p: R.eax >>> 0 }); }; }
  // realloc 0x945667: en blok fra oraklets bunke (heap.c: 16-byte header [størrelse, room, 'USED', 0] før blokken) har størrelsen ved p-16,
  // ikke ved p-4 (x86.ts' egen bunke) – ellers kopieres 0 bytes (CONTRACT_MANAGER's tilbudsliste 300 → 1000 poster mistede datoerne)
  CRT[0x945667] = (R) => {
    const p = m.u32(R.esp), n = m.u32(R.esp + 4), a = heapAlloc(m, n);   // CRT-tabellen: esp peger på første argument
    if (p) { const sz = p >= 0x70000000 && m.u32(p - 8) === 0x55534544 ? m.u32(p - 16) : m.u32(p - 4); const k = Math.min(sz, n); for (let i = 0; i < k; i++) m.w8(a + i, m.u8(p + i)); }
    R.eax = a | 0;
    (ourAl[0x945667] ??= []).push({ n, p: a >>> 0 });
  };
  SHARED.on = !args.includes('--no-shared');   // cdecl-kald uden kendt argumentantal læser stakken direkte (delt CPU)
  const TR = opt('--trace');
  if (TR) { const RG = TR.split(',').map((r) => r.split('-').map((x) => parseInt(x, 16))); let k = 0; TRACE.on = true; TRACE.f = (pc, X) => { if (RG.some(([lo, hi]) => pc >= lo && pc < hi) && k++ < +(opt('--trace-n') ?? 400)) console.log(`  pc ${pc.toString(16)} eax ${(X.eax >>> 0).toString(16)} ebx ${(X.ebx >>> 0).toString(16)} ecx ${(X.ecx >>> 0).toString(16)} edx ${(X.edx >>> 0).toString(16)} esi ${(X.esi >>> 0).toString(16)} edi ${(X.edi >>> 0).toString(16)} esp ${(X.esp >>> 0).toString(16)} s18 ${(X.m.u32(X.esp + 0x18) >>> 0).toString(16)} s1c ${(X.m.u32(X.esp + 0x1c) >>> 0).toString(16)} b17 ${X.m.u8(X.esp + 0x17)}` + (process.env.TRST ? ` ebp ${(X.ebp >>> 0).toString(16)} b1f ${(X.m.u32(X.ebx + 0x1f) >>> 0).toString(16)} st ${X.st[0]} ${X.st[1]} l10 ${X.f64(X.esp + 0x10)} l18 ${X.f64(X.esp + 0x18)} l28 ${X.f64(X.esp + 0x28)}` : '')); }; }
  const t0 = Date.now();
  let err = '';
  // (exact-morale) en port af selve fasen (fx 0x5ce0b0 → cmSquadMoraleClub): fasens indgang kører håndporten
  try { inv(PHASE, PHASE === 0x5cdc4e ? SQ_LOOP : PORT && PORT.adr === PHASE && !PORT.blk && !shadow ? pgRef.g as typeof GEN[number] : GEN[PHASE], H.ecx, NO_DP.has(PHASE) ? PHASE_ARGS[PHASE] : [H.dp, ...PHASE_ARGS[PHASE]]); } catch (e) { if (process.env.RAWERR) console.log((e as Error).stack?.split('\n').slice(0, 4).join(' | ')); err = String((e as Error).stack ?? e).split('\n').slice(0, 400).map((s) => s.trim().split(' ')[1] ?? s).filter((s) => /^f_/.test(s)).join(' < ') + ' — ' + String((e as Error).message).slice(0, 200); }
  if (process.env.FS_OPS) writeFileSync(process.env.FS_OPS, FS.ops.join('\n') + '\n');
  if (!PORT) console.log(`(b) 0x${PHASE.toString(16)} kørt ${Date.now() - t0} ms; rand ${nr} (oraklet ${R.length})${rbad >= 0 ? `, første afvigende rand #${rbad}` : ', alle ens'}${err ? `; FEJL ${err}` : ''}`);
  if (process.env.COUNTS) console.log('ANTAL ' + [...cnt].sort((x, y) => y[1] - x[1]).map(([a, n]) => `${a.toString(16)}:${n}`).join(' '));
  if (!PORT) console.log(`    lockstep: ${ne} af ${E.length} oraklets kald nået; næste oraklets: ${E[ne] ? `${E[ne].adr.toString(16)} (log-linje ${E[ne].line})` : "-"}`);
  if (!PORT) console.log(`    filer: ${FS.log.length} åbninger, ${[...new Set(FS.log)].slice(0, 6).join('; ')}`);
  if (!PORT) console.log(`    ikke oversatte kaldte: ${[...missing].sort((x, y) => y[1] - x[1]).map(([a, n]) => `${a.toString(16)}×${n}`).join(' ') || '-'}`);
  if (PHASE === 0x83a780 && !PORT) {   // exact-pos: positionslisterne slm+0x18[pos] (A: id, land, +0x52) / +0x58[pos] (B: id, land, +0x3d) à 12 B, antal +0x98[pos]
    const mpre = loadSnap(pre), slm = H.ecx;
    let tot = 0, chg = 0, bad = 0;
    for (let pos = 0; pos < 16; pos++) for (const off of [0x18, 0x58]) {
      const n = m.s32(slm + 0x98 + 4 * pos), b = m.u32(slm + off + 4 * pos), bp = mp.u32(slm + off + 4 * pos), b0 = mpre.u32(slm + off + 4 * pos);
      if (n !== mp.s32(slm + 0x98 + 4 * pos) || b !== bp) { console.log(`    pos ${pos} +${off.toString(16)}: antal/peger ${n}/${b.toString(16)} ≠ oraklet ${mp.s32(slm + 0x98 + 4 * pos)}/${bp.toString(16)}`); bad++; continue; }
      let d = 0, d0 = 0, first = -1;
      for (let i = 0; i < 12 * n; i += 4) { const v = m.s32(b + i), vp = mp.s32(b + i); if (v !== vp) { d++; if (first < 0) first = i; } if (mpre.s32(b0 + i) !== vp) d0++; }
      tot += n; chg += d0; if (d) { bad++; console.log(`    pos ${pos} +${off.toString(16)}: ${d} ord afviger (n ${n}); første post ${first / 12 | 0} vi ${[0, 4, 8].map((k) => m.s32(b + (first - first % 12) + k)).join('/')} oraklet ${[0, 4, 8].map((k) => mp.s32(b + (first - first % 12) + k)).join('/')}`); }
    }
    console.log(`    positionslister: ${tot} poster i 32 lister; ord ændret pre→oraklet ${chg}; lister med afvigelse ${bad}`);
  }
  if (process.env.LIST) {   // CONTRACT_MANAGER's tilbudsliste: [this+0xc] poster à 14, +0x10 kapacitet, +0x14 antal, +0x18 indeks
    const L = parseInt(process.env.LIST, 16);
    for (const [nm, x] of [['vi', m], ['oraklet', mp]] as const) {
      const b = x.u32(L + 0xc), n = x.s32(L + 0x14);
      const ent = (i: number) => Array.from({ length: 14 }, (_, k) => x.u8(b + 14 * i + k).toString(16).padStart(2, '0')).join('');
      console.log(`liste ${nm}: ${b.toString(16)} kap ${x.s32(L + 0x10)} antal ${n} indeks ${x.s32(L + 0x18)} | ${[0, 1, 2, n - 1].map(ent).join(' ')}`);
    }
  }
  if (PORT?.blk) { TRACE.on = false; TRACE.f = undefined; }
  if (PORT?.skip0) console.log(`    skip0: ${nskip0} af oraklets 0-svar-kald sprunget over`);
  return { m, mp, ourAl, ev, nr, ne, err, rbad };
  };
  const PORTS = opt('--port') ?? (args.includes('--ports') ? 'alle' : '');
  if (PORTS) {
    const base = runB(null), known = new Set(base.ev.map((x) => x.sig)), cnt0 = new Map(cntAll);
    console.log(`grundkørsel: rand ${base.nr}/${R.length}, kald ${base.ne}/${E.length}, støj ${known.size}${base.err ? ', FEJL ' + base.err : ''}`);
    const want = PORTS === 'alle' ? null : new Set(PORTS.split(',').map((x) => parseInt(x, 16)));
    for (const [a, list] of [...PA].sort((x, y) => (cnt0.get(y[0]) ?? 0) - (cnt0.get(x[0]) ?? 0))) for (const p of list) {
      if (want && !want.has(a)) continue;
      const hdr = `PORT 0x${a.toString(16)} ${p.name} (kaldt ${cnt0.get(a) ?? 0}×)`;
      if (!p.f) { console.log(`${hdr}: ikke testbar – ${p.why}`); continue; }
      let r: ReturnType<typeof runB>;
      try { r = runB(p); } catch (e) { console.log(`${hdr}: AFVIGER – undtagelse ${String(e).slice(0, 200)}`); continue; } finally { fastTestCleanup(); }
      const first = r.ev.find((x) => !known.has(x.sig));
      let sh = '';
      if (((first || r.err) || (args.includes("--shadow") && p.pure)) && (!EADR.has(a) || !!process.env.ASHADOW)) {   // --shadow: rene porte også svar for svar (udskiftningen ses kun, hvis svaret bruges)
        // oraklet logger ikke funktionen: udskiftningen kan skubbe lockstep ud af trit (inlinede underkald) – skyggetilstand som anden mening
        let r2: ReturnType<typeof runB> | null = null; try { r2 = runB(p, true); } catch (e) { sh = ` [skygge: undtagelse ${String(e).slice(0, 120)}]`; }
        if (r2) { const f2 = r2.ev.find((x) => !known.has(x.sig)); sh = ` [skygge: ${f2 || r2.err ? 'AFVIGER' + (f2 ? ' – ' + f2.txt.slice(0, 240) : '') : 'ens'}]`; }
      }
      if (a === 0x83f3a0) console.log(`    frasorteringen (FR_STATS): ${Object.values(FR_STATS).reduce((x, y) => x + y, 0)} afgørelser`);
      // (exact-objports) hukommelsen efter fasen mod grundkørslen (den oversatte = oraklet): portens skrivninger, som rand/kald ikke afslører
      let md = FIT_STATS.calls ? ` [fitAdapters: ${FIT_STATS.calls} kald, ${FIT_STATS.fallback} oversat (helet), ${FIT_STATS.nul} oversat (staff NULL)]` : '';
      FIT_STATS.calls = FIT_STATS.fallback = FIT_STATS.nul = 0;
      if (MORALE_STATS.adj || MORALE_STATS.clubs) md += ` [moraleAdapters: ${MORALE_STATS.adj} × 0x544710, ${MORALE_STATS.clubs} klubber, ${MORALE_STATS.players} spillere]`;
      MORALE_STATS.adj = MORALE_STATS.clubs = MORALE_STATS.players = 0;
      if (WEATHER_STATS.calls) md += ` [weatherAdapters: ${WEATHER_STATS.calls} × 0x922ee0, ${WEATHER_STATS.cities} byer]`;
      WEATHER_STATS.calls = WEATHER_STATS.cities = 0;
      if (TV_STATS.slots) md += ` [tvAdapters: ${TV_STATS.slots} tv-pladser, ${TV_STATS.cands} kandidater, ${TV_STATS.picked} valgt, ${TV_STATS.host} værtskampe]`;
      TV_STATS.slots = TV_STATS.cands = TV_STATS.picked = TV_STATS.host = 0;
      if (ASSIGN_STATS.role || ASSIGN_STATS.roleNull || ASSIGN_STATS.assign || ASSIGN_STATS.assignNull) md += ` [assignAdapters: 0x6e2f20 ${ASSIGN_STATS.role} porteret/${ASSIGN_STATS.roleNull} oversat, 0x6e2000 ${ASSIGN_STATS.assign}/${ASSIGN_STATS.assignNull}]`;
      if (SHSTAT.size) { for (const [k, o] of [...SHSTAT].sort((x, y) => y[1].ne - x[1].ne).slice(0, 30)) console.log(`    SHSTAT ${k}: ens ${o.eq} afv ${o.ne} ${o.ex}`); SHSTAT.clear(); }
      ASSIGN_STATS.role = ASSIGN_STATS.roleNull = ASSIGN_STATS.assign = ASSIGN_STATS.assignNull = 0;
      if (p.blk) md += ` [blok: ${BLOCK_STATS.hits} gange nået, ${BLOCK_STATS.ported} porteret]` + (p.blk.pc === 0x5ce80c ? ` [A≠0 ${ADM.nz}, M ≠ model ${ADM.miss}]` : '');
      if (args.includes('--mem')) {
        const pa = (r.m as unknown as { pages: Map<number, Uint8Array> }).pages, pb = (base.m as unknown as { pages: Map<number, Uint8Array> }).pages;
        let nb = 0; const ex: string[] = [];
        for (const k of new Set([...pa.keys(), ...pb.keys()])) {
          if (k >= 0x300 && k < 0x400) continue;   // stakken
          const A = pa.get(k), B = pb.get(k);
          for (let i = 0; i < 4096; i++) { const x = A ? A[i] : 0, y = B ? B[i] : 0, ad = (k << 12) + i; if (x !== y && !(ad >= 0xae2428 && ad < 0xae2430)) {   /* 0xae2428: 0x54cc30's statiske svar-Date (kladde) */ nb++; if (ex.length < (+(process.env.MEMN ?? 6))) ex.push(`0x${((k << 12) + i).toString(16)} ${x.toString(16)}≠${y.toString(16)}`); } }
        }
        md += ` [hukommelse mod grundkørslen: ${nb} bytes${nb ? ' – ' + ex.join(', ') : ''}]`;
        // MEMPG=1: forskellene pr. side (top 12) – til at skelne portens skrivninger fra bunkens/stakkens kladde
        if (process.env.MEMPG) { const pg: [number, number][] = []; for (const k of new Set([...pa.keys(), ...pb.keys()])) { if (k >= 0x300 && k < 0x400) continue; const A = pa.get(k), B = pb.get(k); let n = 0; for (let i = 0; i < 4096; i++) if ((A ? A[i] : 0) !== (B ? B[i] : 0)) n++; if (n) pg.push([k, n]); } console.log('    MEMPG ' + pg.sort((x, y) => y[1] - x[1]).slice(0, 12).map(([k, n]) => `${(k << 12 >>> 0).toString(16)}:${n}`).join(' ')); }
      }
      console.log(`${hdr}: ${first || r.err ? 'AFVIGER' : 'ens'} (rand ${r.nr}/${R.length}, kald ${r.ne}/${E.length})${md}${first ? ' – ' + first.txt.slice(0, 320) : ''}${r.err ? ' – FEJL ' + r.err.slice(-220) : ''}${sh}`);
    }
    return;
  }
  const { m, mp, ourAl } = runB(null);
  // ------------------------------------------------ byte-sammenligning med bunkeafbildning
  // Vores nye blokke (x86.ts' bunke 0x6000xxxx) parres med oraklets (heap.c 0x70xxxxxx) i allokeringsrækkefølge pr. allokator
  // (operator new 0x944cf1, malloc 0x944e46, realloc 0x945667 – oraklets fra loggens C-linjer). Et dword hos os, der peger ind i en parret
  // blok, oversættes til oraklets adresse, før det sammenlignes. Bunkens bogføring (headere, frie blokke, blokrester) tælles for sig.
  const oAl: Record<number, { n: number; p: number }[]> = { 0x944cf1: [], 0x944e46: [], 0x945667: [] };
  for await (const ln of createInterface({ input: createReadStream(log) })) {
    if (ln[0] !== 'C' || ln[2] !== '9') continue;
    const u = ln.split(' '), a = parseInt(u[1], 16);
    const ret = parseInt(u[2], 16);
    if (a === 0x944e46 && ret >= 0x945667 && ret < 0x945800) continue;   // exact-nt: malloc inde i realloc 0x945667 (0x94567c) – realloc-posten parres selv
    if (oAl[a] && u[2] !== '40000000') oAl[a].push({ n: parseInt(a === 0x945667 ? u[5] : u[4], 16) >>> 0, p: parseInt(u[13], 16) >>> 0 });
  }
  const pairs: { a: number; b: number; n: number }[] = []; let szBad = 0;
  for (const k of Object.keys(oAl)) {
    const us = ourAl[+k] ?? [], os = oAl[+k];
    for (let i = 0; i < Math.min(us.length, os.length); i++) { if (us[i].n !== os[i].n) szBad++; pairs.push({ a: us[i].p, b: os[i].p, n: Math.min(us[i].n, os[i].n) }); }
    console.log(`    allokator ${(+k).toString(16)}: vi ${us.length}, oraklet ${os.length}`);
  }
  // calloc-blokke uden C-linje i oraklet (0x945501): parres med oraklets blok via et dword uden for vores bunke, der hos os peger på blokken
  // (oraklet genbruger ofte netop den frigivne blok – fx NationalTeams +0x24, frigivet ved 0x76b13e og kaldt igen ved 0x7775e8)
  for (const u of ourAl[0x945501] ?? []) {
    let b = 0;
    for (const p of (m as unknown as { pages: Map<number, Uint8Array> }).pages.keys()) {
      if (b || p < 0x967 || (p >= 0x60000 && p < 0x70000)) continue;
      for (let i = 0; i + 4 <= 4096 && !b; i += 4) { const ad = (p << 12) + i; if (m.u32(ad) === u.p) { const w = mp.u32(ad) >>> 0; if (w >= 0x70000000) b = w; } }
    }
    if (b) pairs.push({ a: u.p, b, n: u.n });
    console.log(`    allokator 945501 (calloc): blok 0x${u.p.toString(16)} (${u.n} B) ↔ ${b ? '0x' + b.toString(16) : 'ingen'}`);
  }
  if (process.env.PAIRDUMP) for (const q of pairs.filter((q) => Math.abs(q.a - parseInt(process.env.PAIRDUMP!, 16)) < 0x80)) {
    const hx = (mm: { u8: (a: number) => number }, a: number) => Array.from({ length: Math.min(q.n, 48) }, (_, i) => mm.u8(a + i).toString(16).padStart(2, '0')).join('');
    console.log(`    par 0x${q.a.toString(16)}↔0x${q.b.toString(16)} (${q.n} B)\n      vi ${hx(m, q.a)}\n      or ${hx(mp, q.b)}`);
  }
  pairs.sort((x, y) => x.a - y.a);
  const tr = (v: number): number => {
    let lo = 0, hi = pairs.length - 1;
    while (lo <= hi) { const mi = (lo + hi) >> 1, q = pairs[mi]; if (v < q.a) hi = mi - 1; else if (v >= q.a + Math.max(q.n, 1)) lo = mi + 1; else return (q.b + (v - q.a)) >>> 0; }
    return v >>> 0;
  };
  const oNew = [...pairs].sort((x, y) => x.b - y.b);
  const inONew = (ad: number) => { let lo = 0, hi = oNew.length - 1; while (lo <= hi) { const mi = (lo + hi) >> 1, q = oNew[mi]; if (ad < q.b) hi = mi - 1; else if (ad >= q.b + q.n) lo = mi + 1; else return true; } return false; };
  /** byten ved ad (hos os xa, hos oraklet ya) er ens efter pegeroversættelse: et af de 4 dwords, der dækker den, oversættes til oraklets */
  const ptrEq = (xa: number, ya: number, k: number) => { for (let d = 0; d < 4; d++) { const v = m.u32(xa + k - d), w = tr(v); if (w !== v && w === mp.u32(ya + k - d)) return true; } return false; };
  const bin = (b: Buffer) => { const out: { a: number; b: Buffer }[] = []; let o = 0; while (o + 8 <= b.length) { const a = b.readUInt32LE(o), n = b.readUInt32LE(o + 4); o += 8; out.push({ a, b: b.subarray(o, o + n) }); o += n; } return out; };
  const ps = bin(readFileSync(post)), heapB = ps.find((x) => x.a === HEAP_BASE)!.b, dataB = ps.find((x) => x.a === 0x967000)!.b;
  const hm = new HeapMap(heapB, mp, { a: 0x967000, b: dataB });
  const m0 = loadSnap(pre);
  const cat = (ad: number): string => {
    if (ad >= 0x967000 && ad < 0xde7000) return `.data ${GLOBNAME(ad)}`;
    if (ad >= HEAP_BASE && ad < HEAP_BASE + heapB.length) { const w = hm.where(ad); return w.kind === 'live' ? `${w.type} ${w.field}` : `(bunkens bogføring: ${w.type})`; }
    return `uden for billedet 0x${(ad >>> 16).toString(16)}xxxx`;
  };
  const fields = new Map<string, { n: number; ex: string }>(); let nd = 0, nOrig = 0, nBook = 0, nPtr = 0;
  const add = (k: string, ex: string) => { nd++; if (k.includes('(bunkens')) nBook++; const f = fields.get(k); if (f) f.n++; else fields.set(k, { n: 1, ex }); };
  const pages = new Set<number>();
  for (const x of [m, mp]) for (const p of (x as unknown as { pages: Map<number, Uint8Array> }).pages.keys()) pages.add(p);
  for (const p of [...pages].sort((a, b) => a - b)) {
    if (p < 0x967 || (p >= 0x60000 && p < 0x70000)) continue;   // vores stak/bunke (parres nedenfor) og .text
    const A = m.page(p, false), B = mp.page(p, false), O = m0.page(p, false);
    for (let i = 0; i < 4096; i++) {
      const x = A ? A[i] : 0, y = B ? B[i] : 0, o = O ? O[i] : 0, ad = (p << 12) + i;
      if (o !== y) nOrig++;
      if (x === y) continue;
      if (inONew(ad)) continue;
      if (ptrEq(ad, ad, 0)) { nPtr++; continue; }
      add(cat(ad), `0x${ad.toString(16)} ${x.toString(16)}≠${y.toString(16)} (før ${o.toString(16)})`);
    }
  }
  // exact-nt: oraklet frigiver midlertidige blokke (0x68d020-listerne i 0x7775c0/0x5abb10) og genbruger adressen til en senere allokering –
  // vores bunke frigiver aldrig. En oraklets byte, som to par dækker, eller som nu er fri, sammenlignes ikke (tælles som "genbrugt").
  const oCov = new Map<number, number>(); for (const q of pairs) for (let k = 0; k < q.n; k++) oCov.set(q.b + k, (oCov.get(q.b + k) ?? 0) + 1);
  let nReuse = 0;
  for (const q of pairs) for (let k = 0; k < q.n; k++) {
    const x = m.u8(q.a + k), y = mp.u8(q.b + k);
    if (x === y) continue;
    if (oCov.get(q.b + k)! > 1 || cat(q.b + k).startsWith('(bunkens bogføring: fri')) { nReuse++; continue; }
    if (ptrEq(q.a, q.b, k)) { nPtr++; continue; }
    add(`ny blok: ${cat(q.b + k)}`, `0x${(q.a + k).toString(16)}↔0x${(q.b + k).toString(16)} ${x.toString(16)}≠${y.toString(16)}`);
  }
  console.log(`afvigende bytes efter kørslen: ${nd} (heraf bunkens bogføring ${nBook}; uden kørsel: ${nOrig}; pegere oversat ${nPtr}; par ${pairs.length}, størrelse ≠ ${szBad}; genbrugt/frigivet hos oraklet ${nReuse}) i ${fields.size} felter`);
  const byS = new Map<string, number>();
  for (const [k, v] of fields) { const s0 = k.replace(/ \+0x[0-9a-f]+.*$| 0x[0-9a-f]+$/, ''); byS.set(s0, (byS.get(s0) ?? 0) + v.n); }
  console.log('pr. struktur: ' + [...byS].sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `${k} ${v}`).join(' · '));
  const top = [...fields].sort((a, b) => b[1].n - a[1].n).slice(0, EX);
  for (const [k, v] of top) console.log(`  ${k.padEnd(44)} ${String(v.n).padStart(8)}  ${v.ex}`);
}
main();
