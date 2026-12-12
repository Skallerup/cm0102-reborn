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
import type { PortAd } from './portAdapters';

const GEN_THIS = new Set([...GT0, ...GEN_CT_THIS]);
export const ASSIGN_STATS = { role: 0, roleNull: 0, assign: 0, assignNull: 0 };
const f64 = (m: CmCtx['m'], a: number) => { const dv = new DataView(new ArrayBuffer(8)); dv.setUint32(0, m.u32(a) >>> 0, true); dv.setUint32(4, m.u32(a + 4) >>> 0, true); return dv.getFloat64(0, true); };
const s8 = (v: number) => (v << 24) >> 24, s16 = (v: number) => (v << 16) >> 16;
const bytes = (m: CmCtx['m'], a: number, n: number) => Array.from({ length: n }, (_, k) => m.u8(a + k));

/** 0x6e2f20 af billedet → RoleInput (null: grenen er ikke porteret) */
export function roleInputAt(c: CmCtx, a: number[]): RoleInput | null {
  const m = c.m, u = (x: number) => x >>> 0;
  const st = u(a[0]), post = u(a[1]), club = u(a[5]), team = u(a[6]), mgr = u(a[7]), flags = a[4] | 0, list = u(a[14]);
  if (!st || !post) return null;
  if (u(a[2]) || list || (a[8] | 0) > -1 || flags & (0x2000000 | 0x4000 | 0x100000)) return null;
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
  return {
    id, age: s8(m.u8(st + 0x18)), atClub: sc === club, joined: { day: m.s16(st + 0x3e), year: m.u16(st + 0x40) }, realPlayer: id < m.u32(0xae2364),
    rec: bytes(m, post, 0x46),
    pos: a[3] & 0xffff, att: a[13] & 0xffff, lo: a[9] | 0, hi: a[10] | 0, tb: a[11] & 0xff, tf: a[12] | 0, flags,
    mgrJoined: mgr ? { day: m.s16(mgr + 0x3e), year: m.u16(mgr + 0x40) } : null, today, yearAgo: { day: s16(ya.d), year: s16(ya.y) },
    captain: pk(0x3b), setPiece: pk(6) ? 1 : pk(0xa) ? 2 : pk(0xe) ? 3 : 0,
    nationRep: nat ? m.s16(nat + 0x8e) : 0, nationOfClub: !!cn && (nat === cn || nat2 === cn), nationFlag11c: cn ? m.u8(cn + 0x11c) !== 0 : false,
    hasClub: club !== 0,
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
  // ROLEDBG=<staff hex>,<plads hex>: indgangen og varianter (anfører/dødbold/kontrakt) for det kald
  const dbg = process.env.ROLEDBG?.split(',').map((x) => parseInt(x, 16));
  if (dbg && (a[0] >>> 0) === dbg[0] && (a[3] & 0xffff) === dbg[1]) {
    const { rec: _r, data: d, mgrBlock: mb, ...rest } = ri;
    console.log(`ROLEDBG v ${v} (${(v >>> 0).toString(16)}) ${JSON.stringify(rest)} mb ${JSON.stringify({ ...mb, np: !!mb?.np })} C ${JSON.stringify(d.contract)} cond ${d.condition} rep ${d.repSeen} L ${d.leagueAvg} sn ${d.sameNation} form ${d.form()} load ${d.load()} inj ${JSON.stringify(d.injury())} own ${d.contractClubIsOwn()} hist ${JSON.stringify(d.history())} j2 ${d.judge(2, 100)}`);
    console.log(`ROLEDBG anfører ${roleScore({ ...ri, captain: !ri.captain })} uden kontrakt ${roleScore({ ...ri, data: { ...d, contract: null } })} ikke atClub ${roleScore({ ...ri, atClub: !ri.atClub })}`);
  }
  return v;
}

export function assignAdapters(closure: Set<number>): PortAd[] {
  if (!closure.has(0x6e2f20)) return [];
  return [
    { adr: 0x6e2f20, name: 'roleScore.roleScore (0x6e2f20 af billedet)', pure: true, f: roleAd as PortAd['f'] },
  ];
}
