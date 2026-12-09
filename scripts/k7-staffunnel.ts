// Stabsskifternes tragt pr. job (sæson 1, engelske ligaklubber P/1/2/3), oraklet mod spillet: ugentligt billede af trupplanens stabspladser
// ([[0xde1f54]+0x856] +0xdc, pladserne 0x25 bytes: +0 rolle, +3 grænsen T, +7 budgettet, +0xb X, +0xf mål, +0x13 indehaver, +0x17 budmærke)
// og stabsbuddene i TRANSFER_MANAGER (+0x11 ≠ 0xb) pr. job.
//   ONLY_ORACLE=1 OUT=<o.json> npx tsx scripts/k7-staffunnel.ts
//   WORLD=<world-dbs2.json> SEED=1 OUT=<u.json> npx tsx scripts/k7-staffunnel.ts
//   npx tsx scripts/k7-staffunnel.ts --report <o.json> <u.json>…
import { readFileSync, writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-12-31';
const TIER: Record<string, string> = { 'English Premier Division': 'P', 'English First Division': '1', 'English Second Division': '2', 'English Third Division': '3' };
type Row = Record<string, number>;
interface Out { weeks: { iso: string; r: Record<string, Row> }[]; bids: Record<string, number>;
  /** sidste billede: klubber og stab med job 6/8 (rollerne) pr. division P/1/2/3 */
  div?: Record<string, Row>; moves?: Record<string, number>;
  /** (kun vores) vurderinger af computerens stabsbud 0x4ce4e0 pr. job: n og ja (købere P/1/2/3) */
  ans?: Record<string, Row>;
  /** skifter pr. job og fra→til (P/1/2/3/NL/X/-), og personer budt på pr. job (antal, heraf skiftet til en byder) */
  mv2?: Record<string, number>; bp?: Record<string, number>;
  /** (TRACE=1) trænere: første budtag pr. (person/køber) og skifterne med dato */
  tr?: string[] }
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const wk = (iso: string) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const add = (o: Row, k: string, v = 1) => { o[k] = (o[k] ?? 0) + v; };
const JOBS: Record<number, string> = { 6: 'ass', 8: 'coach', 9: 'scout', 10: 'physio' };

/** de spillende trænere ved klubber uden for ligaerne (Steve Davis/Northwich, David Leworthy/Havant): oraklets id'er og world-dbs2-oraclekeep's */
const PC_O = new Set([1321, 5103]), PC_U = new Set([14769, 15005]);
interface S { role: number; b3: number; b7: number; bb: number; f: number; h: number; bm: number }
function slotStats(r: Record<string, Row>, slots: S[], tgtClub: (f: number) => number, cix: number): void {
  for (const s of slots) {
    const j = JOBS[s.role]; if (!j) continue;
    const o = r[j] ??= {};
    add(o, 'pladser');
    if (s.h >= 0) add(o, 'indehaver');
    if (s.f < 0 && s.h < 0 && s.bm < 0) { add(o, 'åben'); add(o, 'T sum', s.b3); if (s.b7 > 0) add(o, 'åben b7>0'); else if (s.b7 < 0) { add(o, 'åben b7<0'); add(o, 'b7<0 sum', s.b7); } if (s.b7 > 0 && s.b7 < 2000) add(o, 'åben 0<b7<2000'); add(o, 'b7 sum', s.b7); }
    if (s.f >= 0 && s.f !== s.h) { add(o, 'mål'); if (s.bm >= 0) add(o, 'mål m. bud'); const tc = tgtClub(s.f); add(o, tc < 0 ? 'mål klubløs' : tc === cix ? 'mål egen' : 'mål ude'); add(o, 'X sum (mål)', s.bb); }
  }
}

function oracle(): Out {
  const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
  const snaps = ix.snaps.filter((e) => e.iso >= FROM && e.iso <= TO);
  const weeks: Out['weeks'] = [], bids: Record<string, number> = {}, seen = new Map<string, number>();
  let div: Record<string, Row> = {};
  const mvKeys = new Map<string, string>(), mv2K = new Map<string, string>(), bidOn = new Map<string, string>(), bidBy = new Set<string>(), mvTo = new Set<string>(), mvM = new Map<string, string>();
  let last = '';
  const trO = new Map<string, { a: string; b: string; st: string; sel: string; by: string }>(), trM: string[] = [];
  for (let si = 0; si < snaps.length; si++) {
    const e = snaps[si], m = loadDaySnap(ix, e);
    const C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc);
    const grp = (cix: number) => { if (cix < 0 || cix >= nc) return '-'; const a = C + 0x245 * cix; if (str(m, m.u32(a + 0x53) + 4) !== 'England') return 'X'; const dv = m.u32(a + 0x57); return TIER[dv ? str(m, dv + 4) : ''] ?? 'NL'; };
    const clubOf = (pl: number) => { const k = getContract(m, S + 0x6e * pl); return k ? m.s32(k + 4) : -1; };
    const tm = m.u32(0xde1f54), offers = m.u32(tm), nOff = m.s32(tm + 4);
    for (let i = 0; i < nOff; i++) {
      const o = m.u32(offers + 4 * i); if (!o || m.u8(o + 0x11) === 0xb) continue;
      const buyer = m.s32(o + 8), pl = m.s32(o + 0xc);
      if (!'P123'.includes(grp(buyer))) continue;
      const k = `${buyer}/${pl}`, prev = seen.get(k);
      bidOn.set(`${pl}`, JOBS[m.u8(S + 0x6e * pl + 0x3d)] ?? 'x'); bidBy.add(`${pl}/${buyer}`);
      // budt job +0x11 (6/8/9, 0xb = spiller), tilstand +0x2c og tidsnibble +0x30 & 0xf; personens job +0x3d
      if (m.u8(o + 0x11) === 8) { const z = `${m.u8(o + 0x2c)}/${m.u8(o + 0x30) & 0xf}`, f = trO.get(k); if (!f) trO.set(k, { a: e.iso, b: e.iso, st: `j${m.u8(S + 0x6e * pl + 0x3d)} ${z}`, sel: grp(clubOf(pl)), by: grp(buyer) }); else { f.b = e.iso; if (!f.st.endsWith(z)) f.st += `>${e.iso.slice(5)}:${z}`; } }
      if (prev === undefined || prev < si - 1) add(bids, JOBS[m.u8(S + 0x6e * pl + 0x3d)] ?? `j${m.u8(S + 0x6e * pl + 0x3d)}`);
      seen.set(k, si);
    }
    const arr = m.u32(tm + 0x862), nT = m.s32(tm + 0x86a);
    for (let i = 0; i < nT; i++) {
      const r = arr + 37 * i;
      if (m.u8(r + 0x1c) !== 5) continue;
      const y = m.s16(r + 0x1f), d = y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + m.s16(r + 0x1d))).toISOString().slice(0, 10) : '';
      if (!d || d < FROM || d > TO || !'P123'.includes(grp(m.s32(r + 0x10)))) continue;
      const jj = JOBS[m.u8(S + 0x6e * m.s32(r) + 0x3d)] ?? 'x';
      mvKeys.set(`${m.s32(r)}|${d}|${m.s32(r + 0x10)}`, jj);
      mv2K.set(`${m.s32(r)}|${d}|${m.s32(r + 0x10)}`, `${jj} ${grp(m.s32(r + 0x14))}>${grp(m.s32(r + 0x10))}`);
      if (jj === 'coach' && !mvKeys.has(`${m.s32(r)}|${d}|${m.s32(r + 0x10)}|t`)) { mvKeys.set(`${m.s32(r)}|${d}|${m.s32(r + 0x10)}|t`, 'x'); trM.push(`MOVE ${d} ${m.s32(r)} ${grp(m.s32(r + 0x14))}>${grp(m.s32(r + 0x10))} buyer ${m.s32(r + 0x10)}`); }
      mvTo.add(`${m.s32(r)}/${m.s32(r + 0x10)}`); mvM.set(`${m.s32(r)}|${d}|${m.s32(r + 0x10)}`, `${jj} m${d.slice(2, 7)}`);
    }
    if (wk(e.iso) !== last) {
      last = wk(e.iso);
      const slm = m.u32(tm + 0x856), r: Record<string, Row> = {};
      for (let cix = 0; cix < nc; cix++) {
        if (!'P123'.includes(grp(cix))) continue;
        const ent = m.u32(slm + 0xdc) + 9 * cix, base = m.u32(ent);
        if (!base) continue;
        const slots: S[] = [];
        for (let i = 0; i < 40; i++) { const s = base + 0x25 * i; slots.push({ role: m.u8(s), b3: m.s32(s + 3), b7: m.s32(s + 7), bb: m.s32(s + 0xb), f: m.s32(s + 0xf), h: m.s32(s + 0x13), bm: m.s32(s + 0x17) }); }
        slotStats(r, slots, clubOf, cix);
        for (const x of slots) if (JOBS[x.role] && x.f !== x.h && PC_O.has(x.f)) add(r[JOBS[x.role]] ??= {}, 'mål Davis/Leworthy');
      }
      weeks.push({ iso: e.iso, r });
      div = {};
      for (let cix = 0; cix < nc; cix++) { const gr = grp(cix); if ('P123'.includes(gr)) add(div[gr] ??= {}, 'klubber'); }
      for (let i = 0; i < m.s32(0xae2364); i++) {
        const st = S + 0x6e * i; if (!m.u32(st + 0x69)) continue;
        const job = m.u8(st + 0x3d); if (job !== 6 && job !== 8) continue;
        const gr = grp(clubOf(i)); if ('P123'.includes(gr)) add(div[gr] ??= {}, JOBS[job]);
      }
    }
    (m as { release?: () => void }).release?.();
    process.stderr.write(`${e.iso}\n`);
  }
  const moves: Record<string, number> = {}; for (const [k2, j] of mvKeys) if (!k2.endsWith('|t')) add(moves, j);
  const tr = [...trM, ...[...trO].map(([k2, f]) => `BID ${f.a} ${k2} last ${f.b} st ${f.st} ${f.sel}>${f.by}`)].sort((x, y) => x.slice(4, 14).localeCompare(y.slice(4, 14)));
  const mv2: Record<string, number> = {}; for (const j of mv2K.values()) add(mv2, j); for (const j of mvM.values()) add(mv2, j);
  const bp: Record<string, number> = {};
  for (const [pl, j] of bidOn) { add(bp, `${j} personer`); if ([...bidBy].some((x) => x.startsWith(pl + '/') && mvTo.has(x))) add(bp, `${j} skiftet til byder`); }
  return { weeks, bids, div, moves, mv2, bp, tr };
}

async function ours(): Promise<Out> {
  const { createGame } = await import('../src/game/newgame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const { gs } = await import('../src/game/state');
  const { fromRow } = await import('../src/game/cmSquadPlanGame');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
  let g: GameState = gs();
  const ans: Record<string, Row> = {};
  (await import('../src/game/cmStaffMove')).setStaffAnswerHook((mv, yes) => {
    if (g.date < FROM || !'P123'.includes(grp(mv.c))) return;
    const o = ans[JOBS[mv.job] ?? `j${mv.job}`] ??= {}; add(o, 'n'); if (yes) add(o, 'ja');
  });
  if (process.env.HOLIDAY !== '0') g.manager.holiday = {};
  const grp = (cid: number) => { const c = g.clubs[cid]; if (!c) return '-'; if (c.nation !== eng) return 'X'; return TIER[g.comps[c.league]?.name ?? g.leagues[c.league]?.name ?? ''] ?? 'NL'; };
  const weeks: Out['weeks'] = [], bids: Record<string, number> = {}, seen = new Set<string>();
  const bidOnU = new Map<number, string>(), bidByU = new Set<string>();
  const trU = new Map<string, { a: string; b: string; due: string; sel: string; by: string }>(), trM: string[] = [];
  let div: Record<string, Row> = {};
  let last = '', guard = 0;
  while (g.date < TO && guard++ < 40000) {
    if (!g.userClub) { const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
    const res = continueGame(); if (res?.match) quickPlayUserMatch();
    g = gs();
    const iso = g.date.slice(0, 10);
    if (iso < FROM) continue;
    for (const mv of g.cmStaffMoves ?? []) {
      if (!'P123'.includes(grp(mv.c))) continue;
      const k = `${mv.c}/${mv.s}/${mv.at ?? mv.due}`;
      if (!seen.has(k)) { seen.add(k); add(bids, JOBS[mv.job] ?? `j${mv.job}`); }
      bidOnU.set(mv.s, JOBS[mv.job] ?? `j${mv.job}`); bidByU.add(`${mv.s}/${mv.c}`);
      if (mv.job === 8) { const k2 = `${mv.s}/${mv.c}`, f = trU.get(k2); if (!f) trU.set(k2, { a: mv.at ?? iso, b: iso, due: mv.due, sel: `${g.staff[mv.s]?.role} ${mv.from ? grp(mv.from) : '-'}`, by: grp(mv.c) }); else { f.b = iso; f.due = mv.due; } }
    }
    if (wk(iso) !== last) {
      last = wk(iso);
      const r: Record<string, Row> = {};
      for (const c of Object.values(g.clubs)) {
        if (!'P123'.includes(grp(c.id))) continue;
        const st = g.cmPlan?.[c.id]; if (!st) continue;
        const slots = st.s.map(fromRow).map((s) => ({ role: s.role, b3: s.b3 ?? 0, b7: s.b7 ?? 0, bb: s.bb ?? 0, f: s.f, h: s.s13, bm: s.s17 }));
        // +0x39: cmExtra ved en klub uden for spillets stab (spillende trænere, cmRetire.ts playingStaffPlayer) står ved cmClub, ikke klubløs
        slotStats(r, slots, (f) => { const s = g.staff[f]; return s ? (s.club || (s.cmExtra && s.cmClub !== undefined ? s.cmClub : -1)) : -1; }, c.id);
        for (const x of slots) if (JOBS[x.role] && x.f !== x.h && PC_U.has(x.f)) add(r[JOBS[x.role]] ??= {}, 'mål Davis/Leworthy');
      }
      weeks.push({ iso, r });
      div = {};
      for (const c of Object.values(g.clubs)) { const gr = grp(c.id); if ('P123'.includes(gr)) add(div[gr] ??= {}, 'klubber'); }
      for (const s of Object.values(g.staff)) {
        if (!s.club || (s.role !== 'coach' && s.role !== 'assistant') || (g.cmStaffMem && !s.cmMem)) continue;
        const gr = grp(s.club); if ('P123'.includes(gr)) add(div[gr] ??= {}, s.role === 'coach' ? 'coach' : 'ass');
      }
      process.stderr.write(`${iso}\n`);
    }
  }
  const moves: Record<string, number> = {};
  for (const s of Object.values(g.staff)) for (const mv of s.moves ?? []) if (mv.date >= FROM && 'P123'.includes(grp(mv.to))) add(moves, s.role === 'scout' ? 'scout' : s.role === 'coach' ? 'coach' : s.role === 'assistant' ? 'ass' : s.role);
  const mv2: Record<string, number> = {}, mvTo = new Set<string>();
  const rj = (r: string) => r === 'scout' ? 'scout' : r === 'coach' ? 'coach' : r === 'assistant' ? 'ass' : r;
  for (const s of Object.values(g.staff)) for (const mv of s.moves ?? []) if (mv.date >= FROM && 'P123'.includes(grp(mv.to))) {
    if (rj(s.role) === 'coach') trM.push(`MOVE ${mv.date.slice(0, 10)} ${s.id} ${mv.from ? grp(mv.from) : '-'}>${grp(mv.to)} buyer ${mv.to}`);
    add(mv2, `${rj(s.role)} ${mv.from ? grp(mv.from) : '-'}>${grp(mv.to)}`); add(mv2, `${rj(s.role)} m${mv.date.slice(2, 7)}`); mvTo.add(`${s.id}/${mv.to}`);
    if (rj(s.role) === 'coach' && !bidByU.has(`${s.id}/${mv.to}`)) process.stderr.write(`UBUDT coach ${s.id} ${s.first} ${s.last} ${mv.date} ${mv.from}>${mv.to} ${mv.from ? grp(mv.from) : '-'}>${grp(mv.to)}\n`);
  }
  for (const s of Object.values(g.staff)) {
    const ms = (s.moves ?? []).filter((mv) => mv.date >= FROM);
    if (ms.length > 1) process.stderr.write(`FLERE ${rj(s.role)} ${s.id} ${s.first} ${s.last} ${ms.map((mv) => `${mv.date.slice(0, 10)} ${mv.from}(${mv.from ? grp(mv.from) : '-'})>${mv.to}(${grp(mv.to)})`).join(' | ')}\n`);
  }
  const bp: Record<string, number> = {};
  for (const [sid, j] of bidOnU) { add(bp, `${j} personer`); if ([...bidByU].some((x) => x.startsWith(sid + '/') && mvTo.has(x))) add(bp, `${j} skiftet til byder`); }
  const tr = [...trM, ...[...trU].map(([k2, f]) => `BID ${f.a.slice(0, 10)} ${k2} last ${f.b} due ${f.due.slice(0, 10)} ${f.sel}>${f.by}`)].sort((x, y) => x.slice(4, 14).localeCompare(y.slice(4, 14)));
  return { weeks, bids, div, moves, ans, mv2, bp, tr };
}

function report(o: Out, us: Out[]): void {
  console.log('stabsskifter (købere P/1/2/3):', 'o', JSON.stringify(o.moves), '| u', us.map((u) => JSON.stringify(u.moves)).join(' '));
  console.log('ja pr. vurdering (vores, P/1/2/3):', us.map((u) => Object.entries(u.ans ?? {}).map(([j, r]) => `${j} ${r.ja ?? 0}/${r.n ?? 0}=${Math.round(100 * (r.ja ?? 0) / Math.max(1, r.n ?? 0))}%`).join(' ')).join(' | '));
  const keys2 = (f: (x: Out) => Record<string, number> | undefined) => [...new Set([o, ...us].flatMap((x) => Object.keys(f(x) ?? {})))].sort();
  for (const k of keys2((x) => x.mv2)) console.log(`  skifte ${k.padEnd(14)} ${String(o.mv2?.[k] ?? 0).padStart(5)} | ${us.map((u) => String(u.mv2?.[k] ?? 0).padStart(5)).join(' ')}`);
  for (const k of keys2((x) => x.bp)) console.log(`  budt ${k.padEnd(22)} ${String(o.bp?.[k] ?? 0).padStart(5)} | ${us.map((u) => String(u.bp?.[k] ?? 0).padStart(5)).join(' ')}`);
  console.log('stabsbud (nye, købere P/1/2/3):', 'o', JSON.stringify(o.bids), '| u', us.map((u) => JSON.stringify(u.bids)).join(' '));
  const pc = (x: Out, d: string) => { const r = x.div?.[d] ?? {}; return `${(((r.coach ?? 0) + (r.ass ?? 0)) / Math.max(1, r.klubber ?? 0)).toFixed(2)}`; };
  console.log('trænere+assistenter pr. klub (sidste billede) P/1/2/3: o', ['P', '1', '2', '3'].map((d) => pc(o, d)).join('/'), '| u', us.map((u) => ['P', '1', '2', '3'].map((d) => pc(u, d)).join('/')).join(' '));
  for (const j of ['scout', 'coach']) {
    console.log(`\n== ${j}: snit pr. uge (o | u frø…)`);
    const keys = new Set<string>(); for (const x of [o, ...us]) for (const w of x.weeks) for (const k of Object.keys(w.r[j] ?? {})) keys.add(k);
    const avg = (x: Out, k: string) => x.weeks.reduce((a, w) => a + (w.r[j]?.[k] ?? 0), 0) / Math.max(1, x.weeks.length);
    for (const k of [...keys].sort()) console.log(`  ${k.padEnd(14)} ${avg(o, k).toFixed(1).padStart(10)} | ${us.map((u) => avg(u, k).toFixed(1).padStart(10)).join(' ')}`);
  }
}

if (process.argv[2] === '--report') report(JSON.parse(readFileSync(process.argv[3], 'utf8')), process.argv.slice(4).map((f) => JSON.parse(readFileSync(f, 'utf8'))));
else {
  const out = process.env.ONLY_ORACLE ? oracle() : await ours();
  writeFileSync(process.env.OUT!, JSON.stringify(out));
}
