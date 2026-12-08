// tr-loan (fnreplay): lejebuddets længde 0x842740 @0x8428e8 = viljen 0x846920(staff, køber, 0, 0, 1, 0) ≥ 2,75 → kort (startmåneden), ellers
// lang (periodens slut). Par for par: oraklets optagne kald (fnt, fns 842740,846920 mem 842740) mod den SAMME spiller og køber i vores hukommelse
// på samme dag (snapshot frø CM_SEED). Viljen genregnes på begge sider med &ud (bit-flagene viser hvilke led der slog til).
//   oracle: npx tsx scripts/k7-loan-willpair.ts oracle <fil.fnt> > pairs.json
//   ours:   WORLD=… SNAP=2002-03-15 CM_SEED=1 npx tsx scripts/k7-loan-willpair.ts ours pairs.json
import { readFileSync } from 'node:fs';
import type { CmCtx, SparseMem } from '../src/game/cmMem';
import { slCall } from '../src/game/cmShortlist';

const OUT = 0x00330000;
const str = (m: { u8(a: number): number }, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
interface Pair { iso: string; sid: number; cid: number; name: string; club: string; a: number[]; v1: number; v2: number; re2: number; bits2: number; long: boolean }

async function oracle(file: string) {
  const { readCalls } = await import('./fntrace/fnt');
  const { genCtx } = await import('../src/game/cmGen/impls');
  const { getClubFinance_5a0590 } = await import('../src/game/cmWage');
  const { cmMemCall } = await import('../src/game/cmWageGame');
  const out: Pair[] = [];
  for (const c of readCalls(file, { fns: new Set([0x842740, 0x846920]) })) {
    if (c.adr !== 0x842740) continue;
    const m = c.mem!; const S = m.u32(0xae23bc), C = m.u32(0xae23b4);
    const st = c.args[0] >>> 0, cl = c.args[1] >>> 0;
    const k = c.kids.filter((x) => x.adr === 0x846920);
    const k2 = k.find((x) => (x.args[3] | 0) === 0 && (x.args[4] | 0) === 1);
    const k1 = k.find((x) => (x.args[3] | 0) === 1);
    let seed = 1;
    const base: CmCtx = {
      m,
      rand: (n) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return n > 0 ? (seed >>> 8) % n : 0; },
      call: (adr, ...a) => {
        switch (adr) {
          case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
          case 0x846920: case 0x849f00: case 0x844780: return slCall(gc, adr, m.u32(m.u32(0xde1f54) + 0x856), ...a);
          case 0x8cca10: return slCall(gc, adr, m.u32(0xde1f54), ...a);
        }
        try { return cmMemCall(base, adr, ...a); } catch { return 0; }
      },
    };
    const gc = genCtx(base);
    let re2 = NaN, bits2 = 0;
    if (k2) { m.w32(OUT, 0); try { re2 = slCall(gc, 0x846920, m.u32(m.u32(0xde1f54) + 0x856), st, cl, 0, 0, 1, OUT); bits2 = m.u32(OUT); } catch { /* */ } }
    out.push({ iso: c.iso, sid: (st - S) / 0x6e, cid: (cl - C) / 0x245, name: `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`, club: str(m, cl + 4, 50),
      a: c.args.slice(0, 2), v1: k1 ? k1.st0 : NaN, v2: k2 ? k2.st0 : NaN, re2, bits2, long: k2 ? k2.st0 < 2.75 : false });
  }
  console.log(JSON.stringify(out));
}

async function ours(file: string) {
  const pairs = JSON.parse(readFileSync(file, 'utf8')) as Pair[];
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const advance = (g: import('../src/game/types').GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) { const o = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (o) applyAction({ t: 'acceptJob', club: o }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance, date: process.env.SNAP ?? '2002-03-15' } as never);
  const g = gs();
  const S = buildSlMem(g); const m = S.m as unknown as SparseMem; const c = S.c;
  const Sb = m.u32(0xae23bc), slm = m.u32(m.u32(0xde1f54) + 0x856);
  const rows: string[] = [];
  let n = 0, lo = 0, lu = 0, eqb = 0;
  for (const p of pairs) {
    // vores hukommelse har ingen navne: spilleren og klubben slås op på navn i spillet
    const pl = Object.values(g.players).find((x) => `${x.first} ${x.last}`.trim() === p.name && S.memOf.get(x.id) !== undefined);
    const cc = Object.values(g.clubs).find((x) => x.name === p.club);
    if (!pl || !cc) { rows.push(`${p.iso} ${p.name} → ${p.club}: ikke fundet hos os`); continue; }
    const st = (Sb + 0x6e * S.memOf.get(pl.id)!) >>> 0, cl = S.clubAdr(cc.id) >>> 0;
    m.w32(OUT, 0);
    let v = NaN; try { v = slCall(c, 0x846920, slm, st, cl, 0, 0, 1, OUT); } catch (e) { rows.push(`fejl ${String(e).slice(0, 80)}`); }
    const bits = m.u32(OUT);
    n++; if (p.v2 == null) { rows.push(`${p.iso} ${p.name}: intet længdevalg i oraklet`); continue; } if (p.long) lo++; if (v < 2.75) lu++; if (bits === p.bits2) eqb++;
    rows.push(`${p.iso} ${p.name.padEnd(24)} → ${p.club.padEnd(22)} orakel v2=${p.v2?.toFixed(3)} (gen ${p.re2?.toFixed(3)}) bits ${p.bits2.toString(16)} | os ${v.toFixed(3)} bits ${bits.toString(16)}`
      + ` | os: klub ${pl ? g.clubs[pl.club]?.name : '?'}${pl?.loan ? ` (leje fra ${g.clubs[pl.loan.from]?.name})` : ''}`);
  }
  console.log(`os ${g.date}: ${n} par; lange (vilje < 2,75) orakel ${lo}, os ${lu} på samme par; ens bits ${eqb}`);
  for (const r of rows) console.log(r);
}

/** vores 0x842740-kald i perioden SNAP → TO (GEN-tabellen omsluttes; spillet ændres ikke): spiller, køber, vilje 1 (≥ 3,5) og 2 (≥ 2,75 = kort) */
async function calls() {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const advance = (g: import('../src/game/types').GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) { const o = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (o) applyAction({ t: 'acceptJob', club: o }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance, date: process.env.SNAP ?? '2002-02-28' } as never);
  const g = gs();
  const inv = new Map<number, number>(); { const S = buildSlMem(g); for (const p of Object.values(g.players)) { const i = S.memOf.get(p.id); if (i !== undefined) inv.set(i, p.id); } }
  const { implGet, registerImpl, pendingX86 } = await import('../src/game/cmGen/x86');
  const f740 = implGet(0x842740)!, f920 = implGet(0x846920)!;
  if (!f740 || !f920) throw new Error('0x842740/0x846920 ikke registreret');
  let cur: { k: number[][] } | null = null;
  // delt processortilstand (x86.ts shared): argumenterne ligger over den falske returadresse, svaret i st0
  const argsOf = (a: number[], n: number) => { const P = pendingX86(); return P ? Array.from({ length: n }, (_, i) => P.m.s32((P.esp + 4 + 4 * i) >>> 0)) : a; };
  registerImpl(0x846920, (c, ecx, a) => { const P = pendingX86(); const x = argsOf(a, 6); const r = f920(c, ecx, a); if (cur) cur.k.push([x[3] | 0, x[4] | 0, P ? P.st[0] : r]); return r; }, true);
  // SLOT=1: pladsen i hukommelsen (rolle, +0x24, +0x17, +0xb) og trupplanens post i spillet (g.cmPlan) for samme klub og mål
  const SLOTX = !!process.env.SLOT;
  const { entryOf } = await import('../src/game/cmSquadPlanGame');
  const slotInfo = (m: SparseMem, cid: number, sm: number) => {
    const slm = m.u32(m.u32(0xde1f54) + 0x856), ent = m.u32(slm + 0xdc) + 9 * cid, base = m.u32(ent);
    const mem: string[] = []; for (let i = 0; base && i < 40; i++) { const s = base + 37 * i; if (m.s32(s + 0xf) === sm) mem.push(`m#${i} r${m.u8(s)} b24=${m.u8(s + 0x24)} x17=${m.s32(s + 0x17)} b=${m.s32(s + 0xb)} h=${m.s32(s + 0x13)}`); }
    const e = gs().cmPlan?.[cid] ? entryOf(gs(), cid) : null; const pl = inv.get(sm);
    const gp: string[] = []; e?.slots.forEach((s, i) => { if (s.f === pl) gp.push(`g#${i} r${s.role} b24=${s.b24} x17=${s.s17}`); });
    return ` | mem +4=${m.u8(ent + 4)} +8=${m.u8(ent + 8)} ${mem.join(',') || 'ingen plads'} | spil ${e ? `${e.state}/${e.counter} ${gp.join(',') || 'ingen plads'}` : 'ingen post'}`;
  };
  const out: string[] = []; let n = 0, lo = 0;
  registerImpl(0x842740, (c, ecx, a) => {
    const x = argsOf(a, 2);
    cur = { k: [] };
    const r = f740(c, ecx, a);
    const m = c.m, st = x[0] >>> 0, cl = x[1] >>> 0;
    const pid = inv.get((st - m.u32(0xae23bc)) / 0x6e), cid = m.s32(cl);
    const p = pid !== undefined ? g.players[pid] : undefined;
    const k = cur.k; cur = null; const v1 = k.find((y) => y[0] === 1), v2 = k.find((y) => y[0] === 0 && y[1] === 1);
    const v = [v1 ? v1[2] : NaN, ...(v2 ? [v2[2]] : [])];
    if (v.length >= 2) { n++; if (v[1] < 2.75) lo++; }
    out.push(`${g.date} ${p ? `${p.first} ${p.last}` : `#${pid}`} (${p ? g.clubs[p.club]?.name : '?'}${p?.loan ? ' leje' : ''}) → ${g.clubs[cid]?.name} v=${v.map((y) => y.toFixed(2)).join('/')}` + (SLOTX ? slotInfo(m, cid, (st - m.u32(0xae23bc)) / 0x6e) : ''));
    return r;
  }, true);
  advance(g, process.env.TO ?? '2002-03-31');
  console.log(`os ${process.env.SNAP ?? '2002-02-28'} → ${g.date}: ${out.length} kald af 0x842740, ${n} nåede længdevalget, ${lo} lange`);
  for (const l of out) console.log(l);
}

/** lejebuddenes udfald SNAP → TO (CM_AIAI-tællerne + de lukkede lejebud pr. tilstand) – til sammenligning med oraklets 0x84af00/0x4ce4e0 */
async function aiai() {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { CM_AIAI } = await import('../src/game/transfers');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const advance = (g: import('../src/game/types').GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) { const o = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (o) applyAction({ t: 'acceptJob', club: o }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance, date: process.env.SNAP ?? '2001-11-30' });
  const g = gs();
  const before = { ...CM_AIAI }; const k0 = g.cmTmKept?.length ?? 0;
  advance(g, process.env.TO ?? '2001-12-31');
  const d: Record<string, number> = {}; for (const k of Object.keys(CM_AIAI) as (keyof typeof CM_AIAI)[]) if (CM_AIAI[k] !== before[k]) d[k] = CM_AIAI[k] - before[k];
  console.log('CM_AIAI', JSON.stringify(d));
  const st: Record<string, number> = {}; for (const x of (g.cmTmKept ?? []).slice(k0)) if (x.loan) { const k = `st${x.st.toString(16)}${x.created >= (process.env.SNAP ?? '2001-11-30') ? '' : ' (før)'}`; st[k] = (st[k] ?? 0) + 1; }
  console.log('lukkede lejebud', JSON.stringify(st));
}

/** dq-04: 0x84af00-forudsigelserne fra målvalget 0x83f3a0 (@0x8405a7: (sælger, staff, 0, 0, køber, −1, −1, 1)) SNAP → TO: køber, svar */
async function pred() {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8'));
  const advance = (g: import('../src/game/types').GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) { const o = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (o) applyAction({ t: 'acceptJob', club: o }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance, date: process.env.SNAP ?? '2001-11-30' } as never);
  const g = gs();
  const inv = new Map<number, number>(); { const S = buildSlMem(g); for (const p of Object.values(g.players)) { const i = S.memOf.get(p.id); if (i !== undefined) inv.set(i, p.id); } }
  const { implGet, registerImpl, pendingX86 } = await import('../src/game/cmGen/x86');
  const f = implGet(0x84af00)!;
  const out: string[] = [];
  registerImpl(0x84af00, (c, ecx, a) => {
    const P = pendingX86(); const x = P ? Array.from({ length: 8 }, (_, i) => P.m.s32((P.esp + 4 + 4 * i) >>> 0)) : a;
    const r = f(c, ecx, a);
    if (x[5] === -1 && x[6] === -1 && (x[7] & 0xff) === 1 && x[2] === 0 && (new Error().stack ?? '').includes('f_83f3a0')) {
      const m = c.m; const pid = inv.get(((x[1] >>> 0) - m.u32(0xae23bc)) / 0x6e); const p = pid !== undefined ? g.players[pid] : undefined;
      out.push(`${g.date} r=${r & 0xff} ${p ? `${p.first} ${p.last}` : '?'} (${g.clubs[m.s32(x[0] >>> 0)]?.name}) → ${g.clubs[m.s32(x[4] >>> 0)]?.name}`);
    }
    return r;
  }, true);
  advance(g, process.env.TO ?? '2001-12-31');
  for (const l of out) console.log(l);
}

const [mode, f] = process.argv.slice(2);
(mode === 'oracle' ? oracle(f) : mode === 'calls' ? calls() : mode === 'aiai' ? aiai() : mode === 'pred' ? pred() : ours(f)).catch((e) => { console.error(e); process.exit(1); });
