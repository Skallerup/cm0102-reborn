// Kampdagens holdudtagelse (exact-matchday 12/12): spillets roleScore.ts (0x6e2f20) og pickTeam.ts assignSquad (0x6e2000) mod den oversatte
// funktion med oraklets rand på exe-rammen (exact-phase --phase 6b4360 --port <adr> [--shadow]).
//  0x6e2f20 roleScore (cdecl 15): arg0 staff, arg1 spillerpost (staff+0x61), arg2 kampspilleren (kun under kampen), arg3 pladsens positionsflag,
//           arg4 flag, arg5 klub, arg6 hold, arg7 manager, arg8 tærskel (−1 = ingen), arg9/arg10 instruktioner lo/hi, arg11 taktikbyte,
//           arg12 holdflag, arg13 angrebsflag, arg14 menneskets ferieliste. RoleInput læses af billedet som match_trace.c ps_ctx/ps_q_begin
//           (scripts/ps-trace-check.ts roleInputOf); datakaldene går til de oversatte funktioner (stille) med originalens this/argumenter.
//           Grene roleScore.ts ikke har (kampen arg2, flag 0x2000000/0x4000/0x100000, tærsklen uden liste, listen arg14) → null = oversat.
//  0x6e2000 assignSquad (cdecl 15): fordelingen af kandidaterne på pladserne; værdien hentes fra den oversatte 0x6e2f20 med de argumenter,
//           0x6e23b4–0x6e2406 skubber.
import type { CmCtx } from '../../src/game/cmMem';
import { GEN_THIS as GT0 } from '../../src/game/cmGen';
import { GEN_CT_THIS } from '../../src/game/cmGen/indexCt';
import { roleScore, type RoleInput } from '../../src/game/engine/grid/roleScore';
import { subDays_54c8e0 } from '../../src/game/cmContract';
import { assignSquad } from '../../src/game/engine/grid/pickTeam';
import type { PortAd } from './portAdapters';

const GEN_THIS = new Set([...GT0, ...GEN_CT_THIS]);
export const ASSIGN_STATS = { role: 0, roleNull: 0, assign: 0, assignNull: 0 };
const f64 = (m: CmCtx['m'], a: number) => { const dv = new DataView(new ArrayBuffer(8)); dv.setUint32(0, m.u32(a) >>> 0, true); dv.setUint32(4, m.u32(a + 4) >>> 0, true); return dv.getFloat64(0, true); };
const s8 = (v: number) => (v << 24) >> 24, s16 = (v: number) => (v << 16) >> 16;
const bytes = (m: CmCtx['m'], a: number, n: number) => Array.from({ length: n }, (_, k) => m.u8(a + k));

const f32 = (m: CmCtx['m'], a: number) => { const dv = new DataView(new ArrayBuffer(4)); dv.setUint32(0, m.u32(a) >>> 0, true); return dv.getFloat32(0, true); };
/** kampspilleren (engine+0x4796 + side·8920 + idx·0x1be) → SubPlayer + QualityContext som 0x6e3867–0x6e3926 / 0x6e50e1 / 0x6e5db3 læser dem:
 *  engine = +0x19e, side = +0x27, uret engine+0x8ed0, periodens slut +0x8ed4; "menneske" (base −2000 hele kampen): holdets manager
 *  engine+0x904d+0xd0·side er en menneskepost (id i [ae2364−16, ae2364), +0x5f) uden 0x5fd210 og (ingen assistent +0x904b, eller klubben
 *  (fixture engine+0x4792 +0x1c/+0x20) er landshold 0x53b900, eller 0x5fd480) */
function matchAt(c: CmCtx, p: number, call: (adr: number, ecx: number, ...x: number[]) => number): NonNullable<RoleInput['match']> {
  const m = c.m, u = (x: number) => x >>> 0, e = u(m.u32(p + 0x19e)), side = s8(m.u8(p + 0x27)), st = u(m.u32(p + 0x69));
  const post = st ? u(m.u32(st + 0x61)) : 0, inj = u(m.u32(p + 0x55));
  let human = false;
  const hb = e + 0xd0 * side, mgr = u(m.u32(hb + 0x904d));
  if (mgr) {
    const id = m.s32(mgr), top = m.s32(0xae2364), so = u(m.u32(0xb63c98));
    if (id >= top - 16 && id < top && m.u8(mgr + 0x5f) && !call(0x5fd210, so, mgr)) {
      human = !m.u8(hb + 0x904b) || !!c.call(0x53b900, u(m.u32(u(m.u32(e + 0x4792)) + (side ? 0x20 : 0x1c)))) || !!call(0x5fd480, so, mgr);
    }
  }
  return {
    p: { id: st ? m.u32(st) : 0, idx: s8(m.u8(p)), slot: s8(m.u8(p + 0x19)), prevSlot: s8(m.u8(p + 0x1a)), condition: f32(m, p + 0x4d),
      pendingCondition: f32(m, p + 0x59), rating: m.s16(p + 0x35), gkRating: post ? s8(m.u8(post + 0xf)) : 0, mustLeave: !!m.u8(p + 0x1c),
      treat: !!m.u8(p + 0x1d), substituted: !!m.u8(p + 0x1e), minuteOn: s8(m.u8(p + 0x1f)), minuteOff: s8(m.u8(p + 0x20)),
      minuteInjured: s8(m.u8(p + 0x22)), injuredBy: inj ? inj : null },
    ctx: { clock: m.s16(e + 0x8ed0), periodEnd: m.s16(e + 0x8ed4), humanControlled: human },
  };
}

/** 0x6e2f20 af billedet → RoleInput (null: grenen er ikke porteret) */
export function roleInputAt(c: CmCtx, a: number[]): RoleInput | null {
  const m = c.m, u = (x: number) => x >>> 0;
  const st = u(a[0]), post = u(a[1]), club = u(a[5]), team = u(a[6]), mgr = u(a[7]), flags = a[4] | 0, list = u(a[14]);
  if (!st || !post) return null;
  if (list || (a[8] | 0) > -1 || flags & (0x2000000 | 0x4000 | 0x100000)) return null;
  // thiscall: this først (cmCtx.call-konventionen); cdecl uden
  const call = (adr: number, ecx: number, ...x: number[]) => GEN_THIS.has(adr) ? c.call(adr, ecx, ...x) : c.call(adr, ...x);
  const id = m.u32(st), sc = u(m.u32(st + 0x39)), nat = u(m.u32(st + 0x1a)), nat2 = u(m.u32(st + 0x1e)), cn = club ? u(m.u32(club + 0x53)) : 0;
  const same = !!sc && !!club && u(m.u32(sc + 0x53)) === cn;
  const J = team ? u(m.u32(team + 0x1b)) : mgr ? mgr : club ? u(m.u32(club + 0xcf)) : 0;
  const np = team ? u(m.u32(team + 0x1f)) : mgr ? u(m.u32(mgr + 0x69)) : J ? u(m.u32(J + 0x69)) : 0;
  const so = u(m.u32(0xb74350)), d18 = so ? f64(m, so + 0x18) : 0, L = d18 ? f64(m, so + 0x10) / d18 : 6.8;
  const e1050 = u(m.u32(0xae1050)), e3d28 = u(m.u32(0xb63d28)), e1f54 = u(m.u32(0xde1f54));
  const today = { day: m.s16(0xae2c90), year: m.u16(0xae2c92) };
  const ya = subDays_54c8e0(m, 0xae2c90, 365);
  const ct = e1050 ? u(call(0x4cf5f0, e1050, st, club)) : 0;
  const contract2 = () => { const c2 = e1050 ? u(call(0x4cf5a0, e1050, st)) : 0; if (!c2) return 0; const i = m.u32(c2 + 4); return u(m.u32(0xae23b4) + i + 0x244 * i); };
  const pk = (o: number) => team ? u(m.u32(team + o)) === st : false;
  const mp = u(a[2]);
  return {
    match: mp ? matchAt(c, mp, call) : undefined,
    id, age: s8(m.u8(st + 0x18)), atClub: sc === club, joined: { day: m.s16(st + 0x3e), year: m.u16(st + 0x40) }, realPlayer: id < m.u32(0xae2364),
    rec: bytes(m, post, 0x46),
    pos: a[3] & 0xffff, att: a[13] & 0xffff, lo: a[9] | 0, hi: a[10] | 0, tb: a[11] & 0xff, tf: a[12] | 0, flags,
    mgrJoined: mgr ? { day: m.s16(mgr + 0x3e), year: m.u16(mgr + 0x40) } : null, today, yearAgo: { day: s16(ya.d), year: s16(ya.y) },
    captain: pk(0x3b), setPiece: pk(6) ? 1 : pk(0xa) ? 2 : pk(0xe) ? 3 : 0,
    nationRep: nat ? m.s16(nat + 0x8e) : 0, nationOfClub: !!cn && (nat === cn || nat2 === cn), nationFlag11c: cn ? m.u8(cn + 0x11c) !== 0 : false,
    hasClub: club !== 0,
    // 0x6e602f–0x6e608e ([esp+0x50] = flag & 4, 0x6e3a17): rigtige spillere – uden klub (+0x39) og +9 < 5000 −30, ellers klubbens turnering
    // (+0x57) +0x69 → (… − 16)·5 (landsholdenes udtagelse 0x76c120, flag 0x814/0x2100914). Før 12/12 manglede den her (port +1000 for alle)
    tail: flags & 4 ? { caps: m.u8(st + 0x22), hasClub: !!sc, leagueRep: sc && m.u32(sc + 0x57) ? m.s16(u(m.u32(sc + 0x57)) + 0x69) : null } : undefined,
    mgrBlock: { np: np ? bytes(m, np, 0x48) : null, j59: J ? s8(m.u8(J + 0x59)) : 0, b59: s8(m.u8(st + 0x59)), b5b: s8(m.u8(st + 0x5b)),
      rel: { d30: c.call(0x547d30, st, club) !== 0, d60: c.call(0x547d60, st, club) !== 0, m840: c.call(0x547840, st, mgr) !== 0, m810: c.call(0x547810, st, mgr) !== 0 } },
    data: {
      contract: ct ? { b44: s8(m.u8(ct + 0x44)), b45: m.u32(ct + 0x45) >>> 0, b4f: m.u8(ct + 0x4f), b3e: s8(m.u8(ct + 0x3e)), b3f: s8(m.u8(ct + 0x3f)) } : null,
      condition: e3d28 ? s16(call(0x62c590, e3d28, st, 0)) : -99,
      load: () => s16(call(0x62c3d0, e3d28, id)),
      injury: () => { const p = u(call(0x62ed70, e3d28, st)); return p ? { w28: m.s16(p + 0x28), w2c: m.s16(p + 0x2c) } : null; },
      form: () => s8(call(0x7c1950, so, post)),
      repSeen: s16(c.call(0x5407e0, st, J, 0)),
      // x86ts regner 0x6e86d0 for thiscall uden argumenter (push ecx = lokal plads) – this 0 først, så de 5 stakargumenter går igennem
      judge: (kind, hint) => s16(call(0x6e86d0, 0, J, st, club, kind, hint)),
      contractClubIsOwn: () => contract2() === club,
      avg: (cat, kind, def) => { const dv = new DataView(new ArrayBuffer(4)); dv.setFloat32(0, def, true); return call(0x7c1e30, so, post, cat, kind, dv.getUint32(0, true)); },
      leagueAvg: L,
      sameNation: !!sc && same,
      history: () => {
        const p = u(call(0x8c7260, e1f54, st)); if (!p) return null;
        const ok = e1f54 ? call(0x8c7560, e1f54, st, contract2(), 1) !== 0 : false;
        return { w4: m.u16(p + 4), w6: m.u16(p + 6), ok };
      },
    },
  };
}

function roleAd(c: CmCtx, _ecx: number, a: number[]): number | null {
  const ri = roleInputAt(c, a);
  if (!ri) { ASSIGN_STATS.roleNull++; return null; }
  ASSIGN_STATS.role++;
  const v = roleScore(ri);
  if (process.env.ROLELOG && (a[4] >>> 0) === parseInt(process.env.ROLELOG, 16)) console.log(`RL ${(a[0] >>> 0).toString(16)} pos ${(a[3] & 0xffff).toString(16)} hold ${(a[6] >>> 0).toString(16)} mgr ${(a[7] >>> 0).toString(16)} mp ${(a[2] >>> 0).toString(16)} → ${v}`);
  // ROLEDBG=<staff hex>,<plads hex>: indgangen og varianter (anfører/dødbold/kontrakt) for det kald
  const dbg = process.env.ROLEDBG?.split(',').map((x) => parseInt(x, 16));
  if (dbg && (a[0] >>> 0) === dbg[0] && (a[3] & 0xffff) === dbg[1]) {
    const { rec: _r, data: d, mgrBlock: mb, ...rest } = ri;
    console.log(`ROLEDBG v ${v} (${(v >>> 0).toString(16)}) ${JSON.stringify(rest)} mb ${JSON.stringify({ ...mb, np: !!mb?.np })} C ${JSON.stringify(d.contract)} cond ${d.condition} rep ${d.repSeen} L ${d.leagueAvg} sn ${d.sameNation} form ${d.form()} load ${d.load()} inj ${JSON.stringify(d.injury())} own ${d.contractClubIsOwn()} hist ${JSON.stringify(d.history())} j2 ${d.judge(2, 100)}`);
    console.log(`ROLEDBG anfører ${roleScore({ ...ri, captain: !ri.captain })} uden kontrakt ${roleScore({ ...ri, data: { ...d, contract: null } })} ikke atClub ${roleScore({ ...ri, atClub: !ri.atClub })}`);
  }
  return v;
}

/** 0x6e2000 (cdecl 15): spillets pickTeam.ts assignSquad med værdien fra den oversatte 0x6e2f20. Argumenterne til 0x6e2f20 som 0x6e23b4–0x6e2406:
 *  (staff[i], staff+0x61, kampspiller[i], pos[j], flag, klub, hold, manager, −1, instr[j] lo/hi, tb[j], tf, att[j], ferieliste). Kampspilleren:
 *  holdet (arg8, holdblokken engine+0x9032+0xd0·side) +0x23 = 20 kampspillere à 0x1be, den med +0x69 = staff (0x6e216a–0x6e21bf). Ferielisten: flag 0x400000 og klubbens +0xcf en
 *  menneskepost med +0x5f → 0x5fed50 (0x6e21c1). Bænken (0x6e2ade–0x6e2b50): rekursionen med de ubrugte, pos/att/ud fra k, instr/tb fra 0 (sic),
 *  flag | 0x200 (kampspilleren slås op igen af holdet). Tomme arrays (instr/tb/att 0) = nuller (0x6e2042–0x6e20d8). Returnerer 1 (0: n < 1 eller k + ekstra = 0). */
function assignAd(c: CmCtx, _ecx: number, a: number[]): number | null {
  const m = c.m, u = (x: number) => x >>> 0;
  const staffA = u(a[0]), n = s8(a[1]), posA = u(a[2]), k = s8(a[3]), extra = s8(a[4]), outA = u(a[5]), flags = a[6] | 0;
  const club = u(a[7]), team = u(a[8]), mgr = u(a[9]), hold = u(a[10]) /* altid 0 (0x6e2b0c) */, instrA = u(a[11]), tbA = u(a[12]), tf = a[13] | 0, attA = u(a[14]);
  const tot = k + extra;
  const SH = !!process.env.ASHADOW;
  const theirs = Array.from({ length: Math.max(tot, 0) }, (_, j) => u(m.u32(outA + 4 * j)));
  if (!SH) for (let j = 0; j < tot; j++) m.w32(outA + 4 * j, 0);
  if (n < 1) { ASSIGN_STATS.assign++; return 0; }
  const call = (adr: number, ecx: number, ...x: number[]) => GEN_THIS.has(adr) ? c.call(adr, ecx, ...x) : c.call(adr, ...x);
  const holiday = (): number => {
    if (!(flags & 0x400000) || !club) return 0;
    const p = u(m.u32(club + 0xcf)); if (!p) return 0;
    const id = m.s32(p), top = m.s32(0xae2364);
    if (id < top - 16 || id >= top || !m.u8(p + 0x5f)) return 0;
    return u(call(0x5fed50, u(m.u32(0xb63c98)), p));
  };
  const list = holiday();
  if (k === 0 && extra === 0) { ASSIGN_STATS.assign++; return 0; }
  const staff = Array.from({ length: n }, (_, i) => u(m.u32(staffA + 4 * i)));
  const mp = staff.map((st) => {
    if (!team) return 0;
    const base = u(m.u32(team + 0x23));
    for (let q = 0; q < 20; q++) if (u(m.u32(base + q * 0x1be + 0x69)) === st) return base + q * 0x1be;
    return 0;
  });
  const sc = (i: number, mpi: number, pj: number, fl: number, ij: number, list2: number) => c.call(0x6e2f20, staff[i], staff[i] ? u(m.u32(staff[i] + 0x61)) : 0, mpi,
    m.u16(posA + 2 * pj), fl, club, team, mgr, -1, instrA ? m.u32(instrA + 8 * ij) : 0, instrA ? m.u32(instrA + 8 * ij + 4) : 0, tbA ? m.u8(tbA + ij) : 0, tf,
    attA ? m.u16(attA + 2 * pj) : 0, list2) | 0;
  let list2: number | null = null;
  const out = assignSquad(n, k, extra, (j, i) => sc(i, mp[i], j, flags, j, list),
    (j, i) => { if (list2 === null) list2 = holiday(); return sc(i, mp[i], k + j, flags | 0x200, j, list2); },
    (i) => staff[i] ? s8(m.u8(u(m.u32(staff[i] + 0x61)) + 0xf)) : 0, (j) => (m.u16(posA + 2 * j) & 1) === 1);
  ASSIGN_STATS.assign++;
  // ASHADOW=1 (med --shadow): den oversatte har skrevet ud[] – sammenlign i stedet for at skrive
  if (SH) {
    const ours = out.map((x) => x === null ? 0 : staff[x]);
    if (theirs.join() !== ours.join()) {
      ASSIGN_STATS.assignNull++;
      if (ASSIGN_STATS.assignNull <= 4) {
        const ix = (st: number) => st ? staff.indexOf(st) : -1;
        console.log(`ASSIGN afv #${ASSIGN_STATS.assign} n ${n} k ${k} ekstra ${extra} flag ${(flags >>> 0).toString(16)} hold ${hold.toString(16)} list ${list.toString(16)}\n  oversat ${theirs.map(ix).join(" ")} rå ${theirs.slice(0, 4).map((x) => x.toString(16)).join(" ")} staff0 ${staff.slice(0, 3).map((x) => x.toString(16)).join(" ")} ud ${outA.toString(16)}\n  spillet ${ours.map(ix).join(' ')}`);
        if (tot <= 3) for (let j = 0; j < tot; j++) console.log(`  plads ${j} pos ${m.u16(posA + 2 * j).toString(16)} att ${attA ? m.u16(attA + 2 * j).toString(16) : '-'} tb ${tbA ? m.u8(tbA + j) : '-'} instr ${instrA ? m.u32(instrA + 8 * j).toString(16) : '-'} tf ${tf} hold/team/mgr/klub ${hold.toString(16)} ${team.toString(16)} ${mgr.toString(16)} ${club.toString(16)}: ${staff.map((_, i) => sc(i, mp[i], j, flags, j, list)).join(' ')}`);
        if (tot <= 3) { const rev: number[] = []; for (let i = n - 1; i >= 0; i--) for (let j = tot - 1; j >= 0; j--) rev.push(sc(i, mp[i], j, flags, j, list)); console.log(`  omvendt: ${rev.reverse().join(' ')}`); }
        for (let j = 0; j < tot; j++) if (theirs[j] !== ours[j]) {
          const a1 = ix(theirs[j]), b1 = ix(ours[j]);
          console.log(`  plads ${j} pos ${m.u16(posA + 2 * j).toString(16)}: oversat i${a1} v ${a1 >= 0 ? sc(a1, mp[a1], j, j < k ? flags : flags | 0x200, j < k ? j : j - k, list) : '-'} / spillet i${b1} v ${b1 >= 0 ? sc(b1, mp[b1], j, j < k ? flags : flags | 0x200, j < k ? j : j - k, list) : '-'}`);
        }
      }
    }
    return 1;
  }
  out.forEach((x, j) => m.w32(outA + 4 * j, x === null ? 0 : staff[x]));
  return 1;
}

export function assignAdapters(closure: Set<number>): PortAd[] {
  const r: PortAd[] = [];
  if (closure.has(0x6e2f20)) r.push({ adr: 0x6e2f20, name: 'roleScore.roleScore (0x6e2f20 af billedet)', pure: true, f: roleAd as PortAd['f'] });
  if (closure.has(0x6e2000)) r.push({ adr: 0x6e2000, name: 'pickTeam.assignSquad (0x6e2000, værdien oversat)', pure: !!process.env.ASHADOW, f: assignAd as PortAd['f'] });
  return r;
}
