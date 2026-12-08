// fnreplay – differentiel test funktion for funktion mod oraklet (docs/FNREPLAY.md). Optag med scripts/fntrace/record.sh, så:
//   npx tsx scripts/fnreplay.ts <fil.fnt> list [--fn 83f3a0] [--n 20] [--grep Hull]
//       oversigt (kald pr. funktion og dato) og de første kald afkodet (adapterens række, ellers rå argumenter)
//   npx tsx scripts/fnreplay.ts <fil.fnt> gen [--fn 83f3a0] [--max 500] [--grep Hull] [--all] [--impl 77bbe0,785790]
//       kører den mekanisk oversatte funktion (src/game/cmGen GEN[adr]) på ORAKLETS hukommelse ved indgangen med oraklets tilfældige tal og
//       sammenligner returværdi, tilfældige tal (n), optagne underkald (returværdi i rækkefølge) og skrevne bytes – første afvigende kald pr. funktion
//   npx tsx scripts/fnreplay.ts <fil.fnt> ours [--fn 69d1b0,83f3a0] [--grep Hull] [--seed 1] [--world <fil>] [--all]
//       kører VORES spil (samme frø/opsætning som oraklet) gennem trace-dagene; portene melder deres svar (src/game/fnProbe.ts) og
//       adapterne (scripts/fntrace/adapters.ts) gør begge sider til rækker { nøgle → værdi } pr. dag – første afvigende række pr. funktion,
//       nøgler kun i oraklet / kun hos os
// Kør tunge varianter (ours, gen på mange kald) gennem node scripts/measure.mjs -- npx tsx scripts/fnreplay.ts …
import { WILLLOG, willTrace } from './lib/willLog';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { ADAPTERS, oStaffName, oClubName, type Row } from './fntrace/adapters';
import { overlay, readCalls, type FnCall } from './fntrace/fnt';
import type { CmCtx, CmMem } from '../src/game/cmMem';
import type { SparseMem } from '../src/game/cmMem';

const argv = process.argv.slice(2);
const file = argv[0], mode = argv[1] ?? 'list';
const opt = (k: string, d?: string) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const flag = (k: string) => argv.includes(`--${k}`);
if (!file || !existsSync(file)) { console.error('brug: npx tsx scripts/fnreplay.ts <fil.fnt> list|gen|ours [--fn adr,…] [--grep tekst] …'); process.exit(1); }
const fnSet = new Set((opt('fn') ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16)));
const grep = opt('grep');
/** afslut, når stdout er skrevet færdig (process.exit midt i et stort output kapper det) */
const flushExit = (code = 0) => new Promise<never>(() => { process.stdout.write('', () => process.exit(code)); });
const hex = (a: number) => `0x${(a >>> 0).toString(16)}`;

/** hukommelsen efter udgangen (mem-funktioner): indgangen + oraklets skrivninger */
function postOf(c: FnCall): SparseMem | null {
  if (!c.mem || !c.memExact || !c.writes) return null;
  const p = overlay(c.mem);
  for (const [a, b] of c.writes) for (let i = 0; i < b.length; i++) p.w8(a + i, b[i]);
  return p;
}
function rowOf(c: FnCall): Row | null {
  const ad = ADAPTERS[c.adr];
  if (!ad || !c.mem) return null;
  return ad.oracle(c, c.mem, postOf(c));
}

// ------------------------------------------------------------------------------------------------ list
if (mode === 'list') {
  const n = +(opt('n') ?? 20);
  const cnt = new Map<string, number>();
  let shown = 0;
  for (const c of readCalls(file, { fns: fnSet })) {
    const k = `${hex(c.adr)} ${c.iso}`;
    cnt.set(k, (cnt.get(k) ?? 0) + 1);
    if (shown >= n) continue;
    const r = rowOf(c);
    const line = r ? `${r.key} = ${r.val}${r.info ? `  (${r.info})` : ''}`
      : `ecx=${hex(c.ecx)} a=[${c.args.slice(0, 6).map(hex).join(' ')}] eax=${c.eax} st0=${c.st0}`;
    if (grep && !line.includes(grep)) continue;
    shown++;
    console.log(`${hex(c.adr)} #${c.seq} ${c.iso} d${c.depth} rand=${c.rands.length} kids=${c.kids.length} mem=${c.mem ? (c.memExact ? 'præcis' : 'forælder') : '-'}  ${line}`);
  }
  console.log('\nkald pr. funktion og dato:');
  for (const [k, v] of [...cnt].sort()) console.log(`  ${k}: ${v}`);
  await flushExit();
}

// ------------------------------------------------------------------------------------------------ show
if (mode === 'show') {
  const seq = +(opt('seq') ?? 1), n = +(opt('n') ?? 30);
  for (const c of readCalls(file, { fns: fnSet })) {
    if (c.seq !== seq) continue;
    const r = rowOf(c);
    console.log(`${hex(c.adr)} #${c.seq} ${c.iso} ret=${hex(c.ret)} ecx=${hex(c.ecx)} a=[${c.args.map(hex).join(' ')}] → eax=${c.eax} st0=${c.st0}${r ? `  ${r.key} = ${r.val} (${r.info ?? ''})` : ''}`);
    console.log(`underkald ${c.kids.length}:`);
    for (const k of c.kids.slice(0, n)) { const kr = c.mem && ADAPTERS[k.adr] ? ADAPTERS[k.adr].oracle(k, c.mem, null) : null;
      console.log(`  ${hex(k.adr)} #${k.seq} fra ${hex(k.ret)} a=[${k.args.slice(0, 5).map(hex).join(' ')}] → ${k.eax}/${k.st0}${kr ? `  ${kr.key} = ${kr.val}` : ''}`); }
    console.log(`tilfældige tal ${c.rands.length}: ${c.rands.slice(0, n).map((x) => `rand(${x.n})@${hex(x.ret)}=${x.r}`).join(' ')}`);
    break;
  }
  await flushExit();
}

// ------------------------------------------------------------------------------------------------ gen
if (mode === 'gen') {
  const { GEN, GEN_N, GEN_THIS } = await import('../src/game/cmGen/index');
  const { genCtx, ensureImpls } = await import('../src/game/cmGen/impls');
  const { cmMemCall } = await import('../src/game/cmWageGame');
  const { getClubFinance_5a0590 } = await import('../src/game/cmWage');
  ensureImpls();
  // --impl 77bbe0,785790: oversatte funktioner uden for GEN (fx mediekædens NewsItem-konstruktør/pladser) registreres til afspilningen
  if (opt('impl')) {
    const { registerImpl } = await import('../src/game/cmGen/x86');
    // h:n – også som rod (GEN[h] med n stakargumenter), fx dq-10: --impl 4c0720:1,541f90,6e2000,6e2f20,6e6340 --fn 4c0720
    for (const hn of opt('impl')!.split(',')) {
      const [h, n] = hn.split(':');
      const mod = await import(`../src/game/cmGen/f_${h}`);
      registerImpl(parseInt(h, 16), mod[`f_${h}`], true);
      if (n !== undefined && !GEN[parseInt(h, 16)]) { GEN[parseInt(h, 16)] = mod[`f_${h}`]; GEN_N[parseInt(h, 16)] = +n; }
    }
  }
  // --pvlog fil (dq-05e): hvert 0x6e6340-kald (oversat, på oraklets hukommelse) skrives som dato pid klub maske flag tærskel a6 → værdi
  const PVL: string[] = [];
  let pvDay = '';
  if (opt('pvlog')) {
    const { registerImpl } = await import('../src/game/cmGen/x86');
    const { f_6e6340 } = await import('../src/game/cmGen/f_6e6340');
    registerImpl(0x6e6340, (c2, e, a) => {
      const v = f_6e6340(c2, e, a) | 0, mm = c2.m;
      PVL.push(`${pvDay}|${oStaffName(mm, a[0] >>> 0)}|${a[3] ? oClubName(mm, a[3] >>> 0) : '-'}|${a[1] & 0xffff}|${a[2]}|${a[4]}|${a[5] ? oStaffName(mm, a[5] >>> 0) : '-'}|${v}`);
      return v;
    });
    process.on('exit', () => writeFileSync(opt('pvlog')!, PVL.join('\n') + '\n'));
  }
  const max = +(opt('max') ?? 500);
  const stats = new Map<number, { n: number; ok: number; first?: string }>();
  const unknown = new Map<number, number>();
  let done = 0;
  const entryArgs = new Map<number, number[][]>();
  for (const c of readCalls(file, { fns: fnSet })) {
    if (done >= max) break;
    const f = GEN[c.adr];
    if (!f || !c.mem) continue;
    if (opt('seq') && c.seq !== +opt('seq')!) continue;
    if (grep) { const r = rowOf(c); if (!r || !`${r.key} ${r.val}`.includes(grep)) continue; }
    if (opt('pvto') && c.iso > opt('pvto')!) break;
    done++;
    pvDay = c.iso;
    const diffs: string[] = [];
    const m = overlay(c.mem);
    for (let i = 0; i < c.stkIn.length; i++) m.w8(c.esp + i, c.stkIn[i]);
    let ri = 0;
    const kidQ = new Map<number, FnCall[]>();
    for (const k of c.kids) { const q = kidQ.get(k.adr) ?? []; q.push(k); kidQ.set(k.adr, q); }
    const kidN = new Map<number, number>();
    const nextKid = (adr: number) => { const q = kidQ.get(adr); if (!q) return undefined; const i = kidN.get(adr) ?? 0; kidN.set(adr, i + 1); return q[i] ?? null; };
    const same = (v: number, k: FnCall) => v === k.eax || (v | 0) === k.eax || Math.fround(v) === Math.fround(k.st0);
    const base: CmCtx = {
      m,
      rand(n) {
        const x = c.rands[ri++];
        if (!x) { diffs.push(`rand #${ri}: vi kalder rand(${n}) – oraklet havde ikke flere`); return 0; }
        if (x.n !== n) diffs.push(`rand #${ri}: vi rand(${n}), oraklet rand(${x.n}) fra ${hex(x.ret)}`);
        return x.r;
      },
      // optagne underkald går altid hertil (useLog), så argumenterne kan sammenlignes: oversatte regnes, andre får oraklets svar
      // (cdecl-funktioner med n = 0 i GEN_N læser selv argumenterne på stakken: de kører som ellers og sammenlignes i probe – kun værdien)
      useLog: (adr) => kidQ.has(adr) && (!GEN[adr] || (GEN_N[adr] ?? 0) > 0),
      probe(adr, v) {
        if (!kidQ.has(adr) || (GEN_N[adr] ?? 0) > 0) return;
        const k = nextKid(adr);
        if (k === null) diffs.push(`underkald ${hex(adr)}: vi kalder flere end oraklet`);
        else if (k) {
          // stakkens layout afhænger af kaldevejen (callSlow lægger et ekstra ord): rammen justeres efter oraklets første argument, ellers +4
          const w = entryArgs.get(adr)?.pop();
          const off = w ? Math.max(0, w.findIndex((x) => (x | 0) === (k.args[0] | 0))) : 0;
          const ours = w ? w.slice(off, off + 3) : undefined;
          const da = ours ? ours.findIndex((x, i) => (x | 0) !== (k.args[i] | 0)) : -1;
          if (da >= 0) diffs.push(`underkald ${hex(adr)} #${k.seq} fra ${hex(k.ret)}: argument ${da} vi ${hex(ours![da])}, oraklet ${hex(k.args[da])} (vi a=[${ours!.map(hex).join(' ')}]; svar vi ${v}, oraklet ${k.eax})`);
          else if (!same(v, k)) diffs.push(`underkald ${hex(adr)} #${k.seq} fra ${hex(k.ret)} (a=[${k.args.slice(0, 4).map(hex).join(' ')}]): vi ${v}, oraklet ${k.eax}/${k.st0}`);
        }
      },
      call(adr, ...a) {
        const k = kidQ.has(adr) ? nextKid(adr) : undefined;
        if (k === null) diffs.push(`underkald ${hex(adr)}: vi kalder flere end oraklet`);
        if (kidQ.has(adr) && GEN[adr]) {
          const n = GEN_N[adr] ?? a.length, withThis = GEN_THIS.has(adr) && a.length === n + 1;
          const args = withThis ? a.slice(1) : a.slice(0, n);
          const v = GEN[adr](g, withThis ? a[0] : GEN_THIS.has(adr) && k ? k.ecx : 0, args);
          if (k) {
            const da = args.findIndex((x, i) => (x | 0) !== (k.args[i] | 0));
            if (da >= 0) diffs.push(`underkald ${hex(adr)} #${k.seq}: argument ${da} vi ${hex(args[da])}, oraklet ${hex(k.args[da])} (a=[${k.args.slice(0, n).map(hex).join(' ')}])`);
            else if (!same(v, k)) diffs.push(`underkald ${hex(adr)} #${k.seq} (a=[${args.map(hex).join(' ')}]): vi ${v}, oraklet ${k.eax}/${k.st0}`);
          }
          return v;
        }
        if (k) return k.eax;
        if (adr === 0x5a0590) return getClubFinance_5a0590(base, a[1]);
        if (adr === 0x757ea0) { const x = a[0] >>> 0, e = a[1] >>> 0; if (!x) return -1; if (!e) return 1; const ks = m.s32(x), es = m.s32(e); if (ks !== es) return ks - es; const kc = m.s32(x + 4), ec = m.s32(e + 4); if (kc === -1 || ec === -1) return 0; return kc - ec; }
        try { return cmMemCall(base, adr, ...a); } catch { unknown.set(adr, (unknown.get(adr) ?? 0) + 1); return 0; }
      },
    };
    const g = genCtx(base);
    const n = GEN_N[c.adr] ?? 8;
    let v = NaN;
    const { TRACE } = await import('../src/game/cmGen/x86');
    const pcs: number[] = [];
    const follow = opt('follow') ? parseInt(opt('follow')!, 16) : 0;
    // cdecl-børn (GEN_N 0): argumenterne aflæses på stakken ved funktionens første instruktion (første 3 ord efter justering) (3 ord – antallet kendes ikke) – sammenlignes i probe
    const cdeclKids = [...kidQ.keys()].filter((a) => GEN[a] && !((GEN_N[a] ?? 0) > 0));
    entryArgs.clear();
    // --watch pc,pc[:esp-forskydning,…]: registrene (og stakord) hver gang en af adresserne nås – højst 300 linjer pr. kald
    const watch = new Set((opt('watch') ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16)));
    const wOff = (opt('wesp') ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16));
    let wN = 0;
    if (flag('wname')) { wN = 0; console.log(`KLUB ${oClubName(m, c.args[0] >>> 0)} oraklet=${c.eax}`); }
    TRACE.on = !!(cdeclKids.length || flag('pcs') || follow || watch.size);
    {
      TRACE.f = (pc, R) => {
        if (WILLLOG) willTrace(pc, R as never, 'O');
        if (watch.has(pc) && wN++ < 300) console.log(`  @${pc.toString(16)} eax=${hex(R.eax)} ebx=${hex(R.ebx)} ecx=${hex(R.ecx)} edx=${hex(R.edx)} esi=${hex(R.esi)} edi=${hex(R.edi)}${wOff.map((o) => ` [esp+${o.toString(16)}]=${hex(R.m.s32((R.esp + o) >>> 0))}`).join('')}${flag('wname') ? ` ${oStaffName(R.m, R.m.u32(R.ebx >>> 0))}` : ''}`);
        if (cdeclKids.includes(pc)) { const q = entryArgs.get(pc) ?? []; q.push([1, 2, 3, 4, 5].map((i) => R.m.s32((R.esp + 4 * i) >>> 0))); entryArgs.set(pc, q); }
        if (!flag('pcs') && !follow) return;
        if (follow && (R.esi >>> 0) !== follow && (R.edi >>> 0) !== follow && (R.ebx >>> 0) !== follow) return;
        if (pcs.length < 2e6 && pcs[pcs.length - 1] !== pc) pcs.push(pc);
      };
    }
    try { v = f(g, GEN_THIS.has(c.adr) ? c.ecx : 0, c.args.slice(0, n)); } catch (e) { diffs.push(`undtagelse: ${(e as Error).message}`); }
    if (!(v === c.eax || (v | 0) === c.eax || Math.fround(v) === Math.fround(c.st0))) diffs.push(`retur: vi ${v}, oraklet eax=${c.eax} st0=${c.st0}`);
    if (ri < c.rands.length) diffs.push(`rand: vi ${ri}, oraklet ${c.rands.length} (næste rand(${c.rands[ri].n}) fra ${hex(c.rands[ri].ret)})`);
    for (const [adr, q] of kidQ) if ((kidN.get(adr) ?? 0) < q.length) diffs.push(`underkald ${hex(adr)}: vi ${kidN.get(adr) ?? 0}, oraklet ${q.length}`);
    // skrevne bytes (kun når hukommelsen er præcis ved indgangen): oraklets skrivninger mod vores
    if (c.memExact && c.writes) {
      let bad = 0;
      for (const [a, b] of c.writes) for (let i = 0; i < b.length; i++) {
        const ad = a + i;
        if (ad >= c.esp - 0x10000 && ad < c.esp + 0x10000) continue;   // stakken
        if (m.u8(ad) !== b[i] && bad++ < 5) diffs.push(`skrevet ${hex(ad)}: vi ${m.u8(ad)}, oraklet ${b[i]}`);
      }
      if (bad > 5) diffs.push(`… ${bad} afvigende bytes i alt`);
    }
    TRACE.on = false;
    if (diffs.length && (flag('pcs') || follow)) diffs.unshift(`stien (${pcs.length} instr.): … ${(follow ? pcs.slice(0, 200) : pcs.slice(-40)).map((x) => x.toString(16)).join(' ')}`);
    const st = stats.get(c.adr) ?? { n: 0, ok: 0 };
    st.n++;
    if (!diffs.length) st.ok++;
    else {
      const r = rowOf(c);
      const head = `${hex(c.adr)} #${c.seq} ${c.iso}${r ? ` ${r.key} = ${r.val}` : ''} ecx=${hex(c.ecx)} a=[${c.args.slice(0, n).map(hex).join(' ')}]`;
      if (!st.first || flag('all')) { console.log(`AFVIGER ${head}\n  ${diffs.slice(0, 12).join('\n  ')}`); st.first ??= head; }
    }
    stats.set(c.adr, st);
  }
  console.log('\nresultat (oversat funktion på oraklets hukommelse):');
  for (const [a, s] of stats) console.log(`  ${hex(a)}: ${s.ok}/${s.n} ens${s.first ? ` – første afvigende: ${s.first}` : ''}`);
  if (unknown.size) console.log(`  ikke porterede kaldte (svarede 0): ${[...unknown].map(([a, k]) => `${hex(a)}×${k}`).join(' ')}`);
  await flushExit();
}

// ------------------------------------------------------------------------------------------------ ours
if (mode === 'ours') {
  // --impl 7c1e30,…: oversatte funktioner registreres også i vores spil (diagnose, fx CM_SL_PVGEN=cmp: den oversatte 0x6e6340's kaldte)
  if (opt('impl')) {
    const { registerImpl } = await import('../src/game/cmGen/x86');
    for (const h of opt('impl')!.split(',')) { const mod = await import(`../src/game/cmGen/f_${h}`); registerImpl(parseInt(h, 16), mod[`f_${h}`], true); }
  }
  const fns = fnSet.size ? fnSet : new Set(Object.keys(ADAPTERS).map(Number));
  // oraklets rækker pr. (funktion, dato), nøgler med løbenummer ved gentagelser
  const oRows = new Map<string, { key: string; val: string; info?: string }[]>();
  let lastIso = '';
  for (const c of readCalls(file, { fns })) {
    if (!ADAPTERS[c.adr]) continue;
    const r = rowOf(c);
    if (!r) continue;
    const k = `${hex(c.adr)} ${c.iso}`;
    (oRows.get(k) ?? oRows.set(k, []).get(k)!).push(r);
    if (c.iso > lastIso) lastIso = c.iso;
  }
  if (!lastIso) { console.log('ingen afkodelige kald i optagelsen (adapterne kræver hukommelse: optag med mem for funktionen eller dens forælder)'); process.exit(1); }
  // --oracle-only --dump <fil>: kun oraklets rækker (ingen kørsel af vores spil)
  if (flag('oracle-only')) { writeFileSync(opt('dump')!, JSON.stringify({ oracle: Object.fromEntries(oRows), ours: {} })); console.log('oraklet dumpet'); process.exit(0); }
  const seed = +(opt('seed') ?? 1);
  const worldFile = opt('world', join(homedir(), 'cm0102-engine/oracle/world-dbs2-oraclekeep.json'))!;
  const { createGame } = await import('../src/game/newgame');
  const { gs } = await import('../src/game/state');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { FNP } = await import('../src/game/fnProbe');
  if (opt('pvlog')) {
    // --pvlog fil [--pvto dato] (dq-05e): vores planValue-kald (håndporten) i samme form som gen --pvlog
    const { PV_LOG } = await import('../src/game/cmShortlistGame');
    const L: string[] = [], to = opt('pvto') ?? '9999';
    PV_LOG.on = (s) => { if (s.slice(0, 10) >= '2001-08-01' && s.slice(0, 10) <= to) L.push(s); };
    process.on('exit', () => writeFileSync(opt('pvlog')!, L.join('\n') + '\n'));
  }
  const w = JSON.parse(readFileSync(worldFile, 'utf8'));
  const eng = w.nations.findIndex((x: { name: string }) => x.name === 'England');
  // meldingerne under createGame (startens 0x83b6e0-gennemløb for alle klubber – cmShortlistStart → afterPlan → staffSearch) gemmes og afkodes
  // bagefter med det færdige spil på startdagen; før lyttede afspilleren først efter createGame og så kun dagens kald (oraklet 14/7: 3.140 kald af
  // 0x83f3a0 fra 0x83babc, vi "29" – startens kald manglede)
  const pre: [number, Record<string, number>][] = [];
  FNP.on = (adr, d) => { if (fns.has(adr)) pre.push([adr, { ...d }]); };
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: unknown[]) => c[1] === 'Arsenal')[0], activeNations: [eng],
    lang: 'en', masking: true, seed, mode: 'authentic' });
  let g = gs();
  g.manager.holiday = {};
  const uRows = new Map<string, Row[]>();
  let day = g.date.slice(0, 10);
  for (const [adr, d] of pre) {
    const r = ADAPTERS[adr]?.ours(g, d);
    if (r) { const k = `${hex(adr)} ${day}`; (uRows.get(k) ?? uRows.set(k, []).get(k)!).push(r); }
  }
  console.log(`(startens meldinger: ${pre.length})`);
  FNP.on = (adr, d) => {
    if (!fns.has(adr)) return;
    const r = ADAPTERS[adr]?.ours(g, d);
    if (!r) return;
    const k = `${hex(adr)} ${day}`;
    (uRows.get(k) ?? uRows.set(k, []).get(k)!).push(r);
  };
  // meldingerne får dagen, continueGame behandler (datoen FØR kaldet – g.date er allerede rykket frem, mens dagen køres)
  while (g.date.slice(0, 10) <= lastIso) {
    day = g.date.slice(0, 10);
    const r = continueGame();
    if (r?.match) quickPlayUserMatch();
    g = gs();
  }
  FNP.on = null;
  console.log(`vores meldinger: ${[...uRows].map(([k, v]) => `${k} ×${v.length}`).join(', ') || 'ingen'} (spillet nåede ${g.date.slice(0, 10)})`);
  // sammenlign pr. (funktion, dato): nøgle (+ løbenummer) → værdi
  const number = (rows: Row[]) => { const seen = new Map<string, number>(); const out = new Map<string, Row>();
    for (const r of rows) { const i = seen.get(r.key) ?? 0; seen.set(r.key, i + 1); out.set(i ? `${r.key}#${i + 1}` : r.key, r); } return out; };
  // --dump <fil>: alle rækker (oraklet + vores) pr. (funktion, dato) som JSON – til fordelinger, når tilstandene ikke er parvis ens
  const dumpFile = opt('dump');
  if (dumpFile) writeFileSync(dumpFile, JSON.stringify({ oracle: Object.fromEntries(oRows), ours: Object.fromEntries(uRows) }));
  const keys = [...new Set([...oRows.keys(), ...uRows.keys()])].sort();
  for (const k of keys) {
    const [a] = k.split(' ');
    const O = number(oRows.get(k) ?? []), U = number(uRows.get(k) ?? []);
    const diff: string[] = [], onlyO: string[] = [], onlyU: string[] = [];
    let same = 0;
    for (const [key, r] of O) {
      if (grep && !key.includes(grep)) continue;
      const u = U.get(key);
      if (!u) onlyO.push(`${key} = ${r.val}${r.info ? ` (${r.info})` : ''}`);
      else if (u.val !== r.val) diff.push(`${key}: oraklet ${r.val}${r.info ? ` (${r.info})` : ''} | vi ${u.val}${u.info ? ` (${u.info})` : ''}`);
      else same++;
    }
    for (const [key, r] of U) if ((!grep || key.includes(grep)) && !O.has(key)) onlyU.push(`${key} = ${r.val}${r.info ? ` (${r.info})` : ''}`);
    const lim = flag('all') ? 1e9 : 8;
    console.log(`\n== ${k} ${ADAPTERS[parseInt(a, 16)]?.name ?? ''}: ens ${same}, afviger ${diff.length}, kun oraklet ${onlyO.length}, kun os ${onlyU.length}`);
    for (const x of diff.slice(0, lim)) console.log(`  ≠ ${x}`);
    for (const x of onlyO.slice(0, lim)) console.log(`  o ${x}`);
    for (const x of onlyU.slice(0, lim)) console.log(`  u ${x}`);
  }
  await flushExit();
}
console.error(`ukendt tilstand ${mode}`);
process.exit(1);

export type { CmMem };
