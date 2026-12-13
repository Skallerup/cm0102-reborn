// (exact-know 13/12) Kendskabets daglige opdatering 0x5afce0 → 0x5b0260 (→ 0x5b06e0 gulvet) i skygge mod spillets cmKnow (cmKnowDaily/floorLevel_5b06e0).
//   npx tsx scripts/know-shadow.ts <før-billede.bin> [--ex 12]
// Før-billedet: fasen ligger i dagsløkken lige efter 0x5d6aa0 (0x5cdb0f → 0x5cdb14 kun [0x9cc270]/[0xae2a60]-tjekket → 0x5cdb27), så
// oracle/runs/ph-5d6aa0-keep-snap/post-5d6aa0-<dag>-<år>.bin ER før-billedet for 0x5afce0. Fasen har 0 rand (PHASE-MAP), så den mekanisk
// oversatte 0x5afce0 (src/game/cmGen/indexCt, x86ts) kørt på før-billedet = oraklets efter-billede for kendskabstabellen.
// Pr. menneskeligt kendskabsobjekt ([0xae2a60] → 16 pegere; +0 tabellen 9 B/person, +4 managerens staff) og pr. staff med spillerpost (+0x61):
//   (a) gulvet: f_5b06e0(manager, staff) mod spillets floorLevel_5b06e0 med inddata læst af billedet
//   (b) hele dagen: tabellens niveau efter f_5afce0 mod spillets cmKnowDaily-regel (glemsel > 540 dage, så gulvet) på før-tabellen
// Staff uden spillerpost (trænere m.fl.) har ingen kendskabsværdi i spillet (g.knowledge er pr. spiller) – tælles for sig.
import { loadSnap } from './ct-snap';
import type { CmCtx } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl } from '../src/game/cmGen/x86';
import { floorLevel_5b06e0 } from '../src/game/cmKnow';
import { linkedClub } from '../src/game/cmBTeam';
import { addDays } from '../src/game/dates';
import type { GameState, Player } from '../src/game/types';

const args = process.argv.slice(2);
const EX = +(args[args.indexOf('--ex') + 1] || 12);
const m = loadSnap(args[0]);
const missing = new Map<number, number>();
const c = { m, rand: () => { throw new Error('rand i 0x5afce0 (fasen har 0 rand)'); }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
for (const [k, g] of Object.entries({ ...GEN, ...GEN_CT })) registerImpl(+k, g as Parameters<typeof registerImpl>[1], true);

const s16 = (a: number) => m.s16(a), u32 = (a: number) => m.u32(a) >>> 0;
const isoAt = (a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
const today = isoAt(0xae2c90);
const N = m.s32(0xae2364), SB = u32(0xae23bc);
// id'er: klub/land = postens +0 (+1, så 0 = ingen som i spillet)
const idOf = (p: number) => (p ? m.s32(p) + 1 : 0);
const g = { date: today, dbKind: 'cm0102', dbYear: 2001, season: 2001, clubs: {} as Record<number, { id: number; name: string; nation?: number; league?: string }>, nations: {} as Record<number, { name: string }>,
  cmNationRep: {} as Record<number, number>, knowledge: {}, options: { mode: 'authentic' } } as unknown as GameState;
/** postens navn (første streng fra +4, som cn.ts) – B-holdsparrene (cmBTeam.ts links) slås op på klub- og landenavn */
const nameAt = (p: number): string => { let s = ''; for (let o = 4; o < 60; o++) { const b = m.u8(p + o); if (!b) { if (s.length > 2) break; s = ''; continue; } s += String.fromCharCode(b); } return Buffer.from(s, 'latin1').toString('latin1'); };
const nat = (np: number) => { if (!np) return undefined; const id = idOf(np); (g.cmNationRep as Record<number, number>)[id] = s16(np + 0x8e); (g.nations as Record<number, unknown>)[id] ??= { name: nameAt(np) }; return id; };
const divIds = new Map<number, number>();
const club = (cp: number) => {
  if (!cp) return 0;
  const id = idOf(cp), dv = u32(cp + 0x57);
  if (!g.clubs[id]) {
    let d = divIds.get(dv); if (d === undefined && dv) { d = divIds.size; divIds.set(dv, d); }
    (g.clubs as Record<number, unknown>)[id] = { id, name: nameAt(cp), nation: nat(u32(cp + 0x53)), league: dv ? `CM${d}` : undefined };
  }
  return id;
};
const st = (i: number) => SB + 0x6e * i;
for (let i = 0, NC = m.s32(0xae235c); i < NC; i++) club((u32(0xae23b4) + 0x245 * i) >>> 0);
if (process.env.KNOWDBG) console.log('klubber', Object.keys(g.clubs).length, 'Schalke', JSON.stringify(Object.values(g.clubs).find((c) => /Schalke/.test(c.name))), 'link', JSON.stringify(linkedClub(g, 1649)), Object.values(g.clubs).filter((c) => /Schalke/.test(c.name)).map((c) => c.id + ':' + c.name).join(','), 'land', JSON.stringify(g.nations[Object.values(g.clubs).find((c) => /Schalke/.test(c.name))?.nation ?? 0]));
function playerOf(s: number): Player {
  const pl = u32(s + 0x61), cl = club(u32(s + 0x39));
  return {
    id: m.s32(s), club: cl || undefined, nation: nat(u32(s + 0x1a)), caps: m.u8(s + 0x22), dob: isoAt(s + 0x10),
    cmRepMem: [0, s16(pl + 0xb) / 50, s16(pl + 0xd) / 50],
  } as unknown as Player;
}
// kontraktens klub (0x4cf5a0 → +4 klub-id): oversat kald på billedet
const f4cf5a0 = (GEN as Record<number, (c: CmCtx, e: number, a: number[]) => number>)[0x4cf5a0] ?? (GEN_CT as Record<number, (c: CmCtx, e: number, a: number[]) => number>)[0x4cf5a0];
const f5b06e0 = GEN_CT[0x5b06e0], f5afce0 = GEN_CT[0x5afce0];
const arr = u32(0xae2a60);
console.log(`dato ${today}, staff ${N}, masking [0x9cc270]=${m.u8(0x9cc270)}, [0xae2a60]=${arr.toString(16)}`);
const objs: { o: number; tbl: number; mgr: number; pre: Uint8Array }[] = [];
for (let k = 0; k < 16; k++) { const o = u32(arr + 4 * k); if (o && u32(o + 4)) { const tbl = u32(o); const pre = new Uint8Array(9 * N); for (let i = 0; i < 9 * N; i++) pre[i] = m.u8(tbl + i); objs.push({ o, tbl, mgr: u32(o + 4), pre }); } }
type Sh = { pl: number; staff: number; floorEq: number; floorNe: number; dayEq: number; dayNe: number; changed: number; ex: string[]; hist: Record<string, number> };
for (const ob of objs) {
  const ms = ob.mgr;
  if (process.env.KNOWNOCLUB) m.w32(ms + 0x39, 0);
  if (process.env.KNOWCLUB) m.w32(ms + 0x39, (u32(0xae23b4) + 0x245 * (+process.env.KNOWCLUB - 1)) >>> 0);   // KNOWCLUB=<id+1>: managerens klub (fx 1649 Schalke – B-hold-partneren)   // kontrol af grenen 'manager uden klub' (0x5b0800/0x5b0840/0x5b086a): oraklets manager har en klub
  const mc = club(u32(ms + 0x39));
  const M = { nat: nat(u32(ms + 0x1a)) ?? -1, club: mc, nt: u32(ms + 0x24) ? -2 : -1 };
  console.log(`manager staff ${m.s32(ms)} klub ${mc} land ${M.nat} +0x24 ${u32(ms + 0x24).toString(16)}`);
  const S: Sh = { pl: 0, staff: 0, floorEq: 0, floorNe: 0, dayEq: 0, dayNe: 0, changed: 0, ex: [], hist: {} };
  const exeFloor: number[] = [], portDay: number[] = [];
  const limit = addDays(today, -0x21c);
  for (let i = 0; i < N; i++) {
    const s = st(i);
    if (!u32(s + 0x61)) { S.staff++; exeFloor.push(-1); portDay.push(-1); continue; }
    S.pl++;
    const p = playerOf(s);
    const kp = f4cf5a0(c, u32(0xae1050), [s]) >>> 0;
    const kc = kp ? club((u32(0xae23b4) + 0x245 * m.s32(kp + 4)) >>> 0) : 0;   // 0x5b0815: [0xae23b4] + 0x245·id (lea 9·, shl 4, +1, ·4)
    if (kc && kc !== (p.club ?? 0)) (p as { loan?: { from: number } }).loan = { from: kc };
    if (!kc && p.club) (p as { loan?: { from: number } }).loan = { from: 0 };
    const ef = f5b06e0(c, 0, [ms, s]) & 0xff;
    const pf = floorLevel_5b06e0(g, M, p) + (process.env.KNOWSAB && p.id % 97 === 0 ? 1 : 0);
    exeFloor.push(ef);
    const key = `${ef}/${pf}`;
    if (ef === pf) S.floorEq++; else { S.floorNe++; S.hist[key] = (S.hist[key] ?? 0) + 1; if (S.ex.length < EX) S.ex.push(`gulv staff ${p.id}: exe ${ef} spil ${pf} (klub ${p.club ?? 0} kontrakt ${kc} land ${p.nation} caps ${p.caps} rep ${s16(u32(s + 0x61) + 0xb)}/${s16(u32(s + 0x61) + 0xd)} alder +0x18 ${m.u8(s + 0x18)} dob ${p.dob} div ${p.club ? g.clubs[p.club]?.league : '-'} / mgr ${g.clubs[mc]?.league})`); }
    // spillets dagsregel på før-tabellen
    const lv0 = ob.pre[9 * i], seen = isoAt(ob.tbl + 9 * i + 1);
    let lv = lv0;
    if (lv !== 0 && seen < limit) lv--;
    if (lv < pf) lv = pf;
    portDay.push(lv);
  }
  f5afce0(c, arr, []);
  for (let i = 0; i < N; i++) {
    if (portDay[i] < 0) continue;
    const post = m.u8(ob.tbl + 9 * i);
    if (post !== ob.pre[9 * i]) S.changed++;
    if (post === portDay[i]) S.dayEq++; else { S.dayNe++; if (S.ex.length < 2 * EX) S.ex.push(`dag staff ${m.s32(st(i))}: før ${ob.pre[9 * i]} exe ${post} spil ${portDay[i]} (gulv exe ${exeFloor[i]})`); }
  }
  const fd = [0, 0, 0, 0]; for (const f of exeFloor) if (f >= 0) fd[f]++;
  const td = [0, 0, 0, 0]; for (let i = 0; i < N; i++) if (portDay[i] >= 0) td[ob.pre[9 * i]]++;
  console.log(`gulv exe 0/1/2/3: ${fd.join('/')}, tabellen før 0/1/2/3: ${td.join('/')}`);
  console.log(`KNOW 0x5afce0: spillere ${S.pl} (staff uden spillerpost ${S.staff}); gulv ens ${S.floorEq} afv ${S.floorNe} ${JSON.stringify(S.hist)}; dag ens ${S.dayEq} afv ${S.dayNe}; ændret af exe ${S.changed}`);
  for (const e of S.ex) console.log('  ' + e);
}
if (missing.size) console.log('ikke oversat:', [...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' '));
