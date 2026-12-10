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
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { join } from 'node:path';
import { loadSnap } from './ct-snap';
import { memRand } from './lib/memRand';
import { installWinFs, FS } from './lib/winFs';
import type { SparseMem, CmCtx } from '../src/game/cmMem';
import { GEN as GEN0, GEN_N as GEN_N0, GEN_THIS as GEN_THIS0 } from '../src/game/cmGen';
import { GEN_CT, GEN_CT_N, GEN_CT_THIS } from '../src/game/cmGen/indexCt';
const GEN = { ...GEN0, ...GEN_CT }, GEN_N = { ...GEN_N0, ...GEN_CT_N }, GEN_THIS = new Set([...GEN_THIS0, ...GEN_CT_THIS]);
import { msvcQsort } from '../src/game/engine/grid/subs';
import { crtPow } from '../src/game/engine/crtMath';
import { API, CRT, FAKE_RET, heapAlloc, QSORT_CMP, X86, runOn, setCrt, TRACE, SHARED, enter, pendingX86, registerImpl } from '../src/game/cmGen/x86';

// Windows-API'er i lukningen (oraklet kører hovedløst: markøren o.l. rører ikke spillets hukommelse)
for (const [k, n] of [['SetCursor', 1], ['LoadCursorA', 2]] as const) API.set(k, { n, f: () => 0 });
installWinFs();

Error.stackTraceLimit = 200;
const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const [DIR, DAY, YEAR] = args;
const EX = +(opt('--ex') ?? 12);

async function rands(path: string): Promise<{ n: number; r: number }[]> {
  const out: { n: number; r: number }[] = [];
  for await (const ln of createInterface({ input: createReadStream(path) })) if (ln[0] === 'R') { const t = ln.split(' '); out.push({ n: +t[1], r: +t[4] }); }
  return out;
}
type Ent = { adr: number; ret: number; ecx: number; a: number[]; line: number; inner: number; eax: number; st0: number };
/** loggens E-linjer i rækkefølge; inner = antal omsluttede kald indeni (0 = kørt uden synlige underkald, fx runtime'ens værtsudgave), eax = svaret */
async function entries(path: string): Promise<Ent[]> {
  const out: Ent[] = [], st: number[] = []; let k = 0;
  for await (const ln of createInterface({ input: createReadStream(path) })) {
    k++;
    if (ln[0] === 'E') { const t = ln.split(' '); st.push(out.length); out.push({ adr: parseInt(t[1], 16), ret: parseInt(t[2], 16), ecx: parseInt(t[3], 16) | 0, a: t.slice(4, 12).map((x) => parseInt(x, 16) | 0), line: k, inner: 0, eax: 0, st0: 0 }); }
    else if (ln[0] === 'C') { const i = st.pop()!; out[i].inner = out.length - i - 1; const u = ln.split(' '); out[i].eax = parseInt(u[13], 16) | 0; out[i].st0 = Number(u[14]); }
  }
  return out;
}
async function header(path: string): Promise<{ dp: number; ecx: number }> {
  for await (const ln of createInterface({ input: createReadStream(path) })) { const t = ln.split(' '); return { dp: parseInt(t[5], 16), ecx: parseInt(t[6], 16) }; }
  throw new Error('tom log');
}

async function main() {
  const pre = join(DIR, `pre-${DAY}-${YEAR}.bin`), post = join(DIR, `post-${DAY}-${YEAR}.bin`), log = join(DIR, `log-${DAY}-${YEAR}.txt`);
  const R = await rands(log), H = await header(log), E = args.includes('--rand-only') ? [] : (await entries(log)).filter((e) => e.adr < 0x940000 && e.ret !== 0x40000000);   // ret 0x40000000 = kaldt fra runtime'ens værtskode   // CRT (operator new …) går ikke gennem inv
  const EADR = new Set(E.map((e) => e.adr));
  // ------------------------------------------------ (a)
  {
    const m = loadSnap(pre), mp = loadSnap(post), rnd = memRand(m);
    let ok = 0, first = -1;
    for (let i = 0; i < R.length; i++) { const v = rnd(R[i].n); if (v === R[i].r) ok++; else if (first < 0) first = i; }
    const st = (x: SparseMem) => [x.u32(0xde1f60), x.u32(0xde1f5c), x.u32(0xad6c30)].map((v) => (v >>> 0).toString(16)).join('/');
    console.log(`(a) memRand: ${ok}/${R.length} ens${first >= 0 ? `, første afvigelse #${first} n=${R[first].n} oraklet ${R[first].r}` : ''}; tilstand efter: vi ${st(m)} oraklet ${st(mp)}`);
  }
  if (args.includes('--rand-only')) return;
  // ------------------------------------------------ (b)
  const m = loadSnap(pre), mp = loadSnap(post), rnd = memRand(m);
  const NBAD = +(opt('--nbad') ?? 3) - 1;
  let nr = 0, rbad = -1, ncall = 0, ne = 0, ebad = -1, quiet = 0, vbad = -1; const MAXC = +(opt('--max-calls') ?? 5e6); const missing = new Map<number, number>();
  const c: CmCtx = {
    m,
    rand: (n) => { const v = rnd(n); if (rbad < 0 && (nr >= R.length || R[nr].n !== (n | 0) || R[nr].r !== v)) { rbad = nr; console.log(`rand #${nr}: vi n=${n | 0} → ${v}, oraklet n=${R[nr]?.n} → ${R[nr]?.r}`, new Error().stack!.split('\n').slice(2, 9).map((s) => s.trim().split(' ')[1]).join(' < ')); } nr++; return v; },
    call: (a, ...xs) => {
      if (GEN[a]) throw new Error(`c.call til oversat 0x${a.toString(16)} (skulle gå gennem IMPL)`);
      if (process.env.WHO && a === parseInt(process.env.WHO, 16) && !missing.has(a)) console.log('kald til', process.env.WHO, xs.map((x) => (x >>> 0).toString(16)).join(' '), new Error().stack!.split('\n').slice(2, 7).map((s) => s.trim().split(' ')[1]).join(' < '));
      missing.set(a, (missing.get(a) ?? 0) + 1); return 0;
    },
  };
  /** stakadresser: vores stak (x86.ts STACK_TOP 0x3f8000 og nedad) mod oraklets (omkring loggens datopeger-stak) regnes for ens */
  const stk = (x: number) => (x >>> 0) >= 0x300000 && (x >>> 0) < 0x400000;
  const ostk = (x: number) => (x >>> 0) >= 0x10f00000 && (x >>> 0) < 0x11000000;
  const same = (ours: number, o: number) => (ours | 0) === (o | 0) || (ours >>> 0) === 0xfeedf00d || (stk(ours) && ostk(o)) || ((ours >>> 0) >= 0x60000000 && (ours >>> 0) < 0x70000000 && (o >>> 0) >= 0x70000000) || (((ours >>> 0) < 0x100 || (o >>> 0) < 0x100) && (ours & 0xff) === (o & 0xff));
  const FLOAT = new Set([0x7c1a60, 0x864550, 0x866830, 0x844780, 0x846920, 0x862720, 0x7c1e30, 0x7c2150, 0x736720, 0x4a2e10, 0x4a2ec0]);   // x86ts FLOAT_RET
  /** hvert oversat kald: lockstep mod loggens E-linjer (adresse, ecx, argumenter) og svaret mod C-linjen */
  /** et svar uden kørsel – delt kald: eax/retN i den delte tilstand */
  const early = (a: number, v: number): number => { if (pendingX86()) { const R = enter(c, 0, []); R.eax = v | 0; R.retN = GEN_N[a] ?? 0; } return v; };
  const inv = (a: number, g: (c: CmCtx, ecx: number, args: number[]) => number, ecx: number, ar: number[]): number => {
    const P = pendingX86();
    if (P) { ecx = P.ecx; ar = []; for (let i = 0; i < (GEN_N[a] || 2); i++) ar.push(m.s32((P.esp + 4 + 4 * i) >>> 0)); }
    if (++ncall % 200000 === 0) process.stderr.write(`kald ${ncall} rand ${nr}${rbad >= 0 ? ' (afveg #' + rbad + ')' : ''}\n`);
    if (ncall > MAXC) throw new Error('for mange kald');
    let mine: Ent | undefined;
    if (EADR.has(a) && quiet === 0) {
      const e0 = E[ne], n = Math.min(ar.length, 8), th = GEN_THIS.has(a);
      if (ebad < NBAD && (!e0 || e0.adr !== a || (th && !same(ecx, e0.ecx)) || ar.slice(0, n).some((x, i) => !same(x, e0.a[i])))) {
        ebad++;
        console.log(`kald #${ne}: vi ${a.toString(16)} ecx ${(ecx >>> 0).toString(16)} ${ar.slice(0, n).map((x) => (x >>> 0).toString(16)).join(' ')} | oraklet (log-linje ${e0?.line}) ${e0?.adr.toString(16)} ecx ${((e0?.ecx ?? 0) >>> 0).toString(16)} ${e0?.a.slice(0, n).map((x) => (x >>> 0).toString(16)).join(' ')}`, new Error().stack!.split('\n').slice(2, 9).map((s) => s.trim().split(' ')[1]).join(' < '));
      }
      mine = e0; ne++;
    }
    if (a === 0x5e8290) {   // meddelelsesboksen: oraklet kører uden (runtime'ens message_box venter på et klik) – vis teksten og spring den over
      const s = (p: number) => { let r = ''; for (let i = 0; p && i < 200; i++) { const b = m.u8(p + i); if (!b) break; r += String.fromCharCode(b); } return r; };
      console.log(`boks: ${s(ar[0])}: ${s(ar[1])}`, new Error().stack!.split('\n').slice(2, 30).map((x) => x.trim().split(' ')[1]).filter((x) => /^f_/.test(x)).join(' < '));
      return early(a, 0);
    }
    if (mine && SKIP.has(a)) {   // filbundne funktioner (FILE_LLIST m.fl. – oraklets filer er ikke i billedet): oraklets svar, ingen kørsel
      nskip.set(a, (nskip.get(a) ?? 0) + 1);
      ne += mine.inner;   // oraklets underkald springes over
      return early(a, FLOAT.has(a) ? mine.st0 : mine.eax);
    }
    const q = mine && mine.inner === 0 ? 1 : 0; quiet += q;
    let v: number;
    try { v = g(c, ecx, ar); } finally { quiet -= q; }
    if (DBG.has(a)) console.log(`dbg ${a.toString(16)}(${(ecx >>> 0).toString(16)}; ${ar.map((x) => (x >>> 0).toString(16)).join(' ')}) = ${(v >>> 0).toString(16)}`);
    if (mine && vbad < NBAD && (FLOAT.has(a) ? Math.abs(v - mine.st0) > 1e-6 * Math.max(1, Math.abs(v)) : !same(v, mine.eax))) { vbad++; console.log(`svar: ${a.toString(16)} (log-linje ${mine.line}) vi ${FLOAT.has(a) ? v : (v >>> 0).toString(16)} oraklet ${FLOAT.has(a) ? mine.st0 : (mine.eax >>> 0).toString(16)}`); }
    return v;
  };
  const DBG = new Set((process.env.DBG ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16)));
  const SKIP = new Set((opt('--skip') ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16))); const nskip = new Map<number, number>();
  for (const [k, g] of Object.entries(GEN)) { const a = +k; registerImpl(a, (_c, ecx, ar) => inv(a, g, ecx, ar), true); }
  // memcpy/memmove 0x94ab50 (MSVC: overlappende kopier håndteres): x86ts fejllæser dens springtabeller (data midt i koden) – direkte her
  registerImpl(0x94ab50, (cc, _e, a0) => {
    const P = pendingX86(); let d = a0[0], s = a0[1], n = a0[2];
    if (P) { const R = enter(cc, 0, []); d = m.u32(R.esp + 4); s = m.u32(R.esp + 8); n = m.u32(R.esp + 12); R.eax = d; R.retN = 0; }
    const tmp = new Uint8Array(n >>> 0); for (let i = 0; i < tmp.length; i++) tmp[i] = m.u8(s + i); for (let i = 0; i < tmp.length; i++) m.w8(d + i, tmp[i]);
    return d;
  });
  // qsort 0x945333 (x86.ts' MSVC-sortering) med den oversatte sammenligning, hvor ingen håndport findes
  for (const [k, g] of Object.entries(GEN)) { const a = +k; if (!QSORT_CMP[a]) QSORT_CMP[a] = (_m, x, y) => {
    // eget stakområde: x86.ts' qsort (CRT-tabellen) flytter ikke stakkens top, så en ramme ved `top` ville overskrive kalderens
    const R = new X86(c, m); R.esp = 0x330000 - 12; m.w32(R.esp, FAKE_RET); m.w32(R.esp + 4, x); m.w32(R.esp + 8, y);
    runOn(R, (cc, e) => inv(a, g, e, [])); return R.eax;
  }; }
  setCrt(msvcQsort, crtPow);
  // realloc 0x945667: en blok fra oraklets bunke (heap.c: 16-byte header [størrelse, room, 'USED', 0] før blokken) har størrelsen ved p-16,
  // ikke ved p-4 (x86.ts' egen bunke) – ellers kopieres 0 bytes (CONTRACT_MANAGER's tilbudsliste 300 → 1000 poster mistede datoerne)
  CRT[0x945667] = (R) => {
    const p = m.u32(R.esp), n = m.u32(R.esp + 4), a = heapAlloc(m, n);   // CRT-tabellen: esp peger på første argument
    if (p) { const sz = p >= 0x70000000 && m.u32(p - 8) === 0x55534544 ? m.u32(p - 16) : m.u32(p - 4); const k = Math.min(sz, n); for (let i = 0; i < k; i++) m.w8(a + i, m.u8(p + i)); }
    R.eax = a | 0;
  };
  SHARED.on = !args.includes('--no-shared');   // cdecl-kald uden kendt argumentantal læser stakken direkte (delt CPU)
  const TR = opt('--trace');
  if (TR) { const [lo, hi] = TR.split('-').map((x) => parseInt(x, 16)); let k = 0; TRACE.on = true; TRACE.f = (pc, X) => { if (pc >= lo && pc < hi && k++ < +(opt('--trace-n') ?? 400)) console.log(`  pc ${pc.toString(16)} eax ${(X.eax >>> 0).toString(16)} ebx ${(X.ebx >>> 0).toString(16)} ecx ${(X.ecx >>> 0).toString(16)} edx ${(X.edx >>> 0).toString(16)} esi ${(X.esi >>> 0).toString(16)} edi ${(X.edi >>> 0).toString(16)}`); }; }
  const t0 = Date.now();
  let err = '';
  try { inv(0x4c7ac0, GEN[0x4c7ac0], H.ecx, [H.dp, 2, 1]); } catch (e) { if (process.env.RAWERR) console.log((e as Error).stack?.split('\n').slice(0, 4).join(' | ')); err = String((e as Error).stack ?? e).split('\n').slice(0, 400).map((s) => s.trim().split(' ')[1] ?? s).filter((s) => /^f_/.test(s)).join(' < ') + ' — ' + String((e as Error).message).slice(0, 200); }
  console.log(`(b) 0x4c7ac0 kørt ${Date.now() - t0} ms; rand ${nr} (oraklet ${R.length})${rbad >= 0 ? `, første afvigende rand #${rbad}` : ', alle ens'}${err ? `; FEJL ${err}` : ''}`);
  console.log(`    lockstep: ${ne} af ${E.length} oraklets kald nået; næste oraklets: ${E[ne] ? `${E[ne].adr.toString(16)} (log-linje ${E[ne].line})` : "-"}`);
  console.log(`    filer: ${FS.log.length} åbninger, ${[...new Set(FS.log)].slice(0, 6).join('; ')}`);
  console.log(`    ikke oversatte kaldte: ${[...missing].sort((x, y) => y[1] - x[1]).map(([a, n]) => `${a.toString(16)}×${n}`).join(' ') || '-'}`);
  if (process.env.LIST) {   // CONTRACT_MANAGER's tilbudsliste: [this+0xc] poster à 14, +0x10 kapacitet, +0x14 antal, +0x18 indeks
    const L = parseInt(process.env.LIST, 16);
    for (const [nm, x] of [['vi', m], ['oraklet', mp]] as const) {
      const b = x.u32(L + 0xc), n = x.s32(L + 0x14);
      const ent = (i: number) => Array.from({ length: 14 }, (_, k) => x.u8(b + 14 * i + k).toString(16).padStart(2, '0')).join('');
      console.log(`liste ${nm}: ${b.toString(16)} kap ${x.s32(L + 0x10)} antal ${n} indeks ${x.s32(L + 0x18)} | ${[0, 1, 2, n - 1].map(ent).join(' ')}`);
    }
  }
  // ------------------------------------------------ byte-sammenligning
  const S = mp.u32(0xae23bc), nS = mp.s32(0xae2364), C = mp.u32(0xae23b4), nC = mp.s32(0xae235c), CON = mp.u32(0xae1050), ROWS = mp.u32(0xae2d0c);
  const regions = [{ name: 'person', base: S, size: 0x6e, n: nS }, { name: 'klub', base: C, size: 0x245, n: nC },
    { name: 'kontrakt', base: CON, size: 80, n: nS }, { name: 'personrække', base: ROWS, size: 79, n: nS }];
  const where = (a: number) => {
    for (const r of regions) if (r.base && a >= r.base && a < r.base + r.size * r.n) { const k = Math.floor((a - r.base) / r.size); return `${r.name}+0x${(a - r.base - k * r.size).toString(16)}`; }
    if (a >= 0x967000 && a < 0xde7000) return `.data 0x${a.toString(16)}`;
    if (a >= 0x70000000 && a < 0x7f000000) return `bunke 0x${(a >>> 12).toString(16)}xxx`;
    return `uden for billedet 0x${(a >>> 16).toString(16)}xxxx`;
  };
  const pages = new Set<number>();
  for (const x of [m, mp]) for (const p of (x as unknown as { pages: Map<number, Uint8Array> }).pages.keys()) pages.add(p);
  const fields = new Map<string, { n: number; ex: string }>(); let nd = 0, nOrig = 0;
  const m0 = loadSnap(pre);
  for (const p of [...pages].sort((a, b) => a - b)) {
    const A = m.page(p, false), B = mp.page(p, false), O = m0.page(p, false);
    const stackish = p >= 0x3e0 && p < 0x400;   // vores egen stak (x86.ts STACK_TOP)
    for (let i = 0; i < 4096; i++) {
      const x = A ? A[i] : 0, y = B ? B[i] : 0, o = O ? O[i] : 0;
      if (o !== y) nOrig++;
      if (x === y || stackish) continue;
      const ad = (p << 12) + i; nd++;
      const k = where(ad), f = fields.get(k);
      if (f) f.n++; else fields.set(k, { n: 1, ex: `0x${ad.toString(16)} ${x.toString(16)}≠${y.toString(16)} (før ${o.toString(16)})` });
    }
  }
  console.log(`afvigende bytes efter kørslen: ${nd} (uden kørsel: ${nOrig}) i ${fields.size} felter`);
  const top = [...fields].sort((a, b) => b[1].n - a[1].n).slice(0, EX);
  for (const [k, v] of top) console.log(`  ${k.padEnd(30)} ${String(v.n).padStart(8)}  ${v.ex}`);
}
main();
