// Skygge (exact-retiresl, 13/12): pensioneringens ønskelistedel 0x7a59e0 @0x7a5c37–0x7a5c76 – præcis de tre trin, spillets cmShortlistGame.cmSlRetired
// kører (0x843e10(staff, klub, 4, 2) når staff +0x39 ≠ 0, 0x842b00(staff, 0), klubbens trupplan-tæller [slm+0xdc] + 9·klub + 8 = 100), på oraklets
// billede før fasen 0x7a59e0 for dagens pensionerede i køens rækkefølge – sammenlignet med oraklets billede efter fasen: parrene (slm +0, +0x10),
// alle klubbers 40 pladser à 0x25 og tællerne. Rand fra fasens log (kun kaldesteder i Shortlist_Manager 0x839000–0x847000, i rækkefølge).
//   npx tsx scripts/retire-sl-shadow.ts <snap-mappe> <dag> <år>        (ph-7a59e0-keep-snap: 29 2002, 189 2002, 192 2002)
// Pensionerede = rækkens +0xb bit 0x20 ny i efter-billedet; køen PLAYER_REGEN [0xb7434c] +4/+8 (0x1a B, +0 staff-nr.) giver rækkefølgen.
// SABOTAGE=1: springer kaldene over (skal give afvigelser, når dagens pensionerede har par/pladser).
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';
import type { CmCtx } from '../src/game/cmMem';
import { G } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl } from '../src/game/cmGen/x86';

const [dir, day, year] = process.argv.slice(2);
const tag = `7a59e0-${day}-${year}`;
const m = loadSnap(join(dir, `pre-${tag}.bin`)), mp = loadSnap(join(dir, `post-${tag}.bin`));
type M = typeof m;
const R = readFileSync(join(dir, `log-${tag}.txt`), 'utf8').split('\n').filter((l) => l.startsWith('R ')).map((l) => l.split(' '));
const RS = R.filter((r) => { const a = parseInt(r[2], 16); return a >= 0x839000 && a < 0x847000; }).map((r) => +r[4]);
let ri = 0;
const missing = new Map<number, number>();
const c = { m, rand: (n: number) => { if (ri >= RS.length) throw new Error(`rand(${n}) ud over loggens ${RS.length}`); return RS[ri++]; },
  call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
for (const [k, f] of Object.entries({ ...GEN, ...GEN_CT })) registerImpl(+k, f as Parameters<typeof registerImpl>[1], true);
const gen = GEN as Record<number, (c: CmCtx, e: number, a: number[]) => number>;

const NST = m.s32(0xae2364), RW = m.u32(0xae2d0c), RWp = mp.u32(0xae2d0c);
const gone = new Set(Array.from({ length: NST }, (_, i) => i).filter((i) => !(m.u8(RW + 79 * i + 0xb) & 0x20) && (mp.u8(RWp + 79 * i + 0xb) & 0x20)));
const PR = m.u32(0xb7434c), Q = m.u32(PR + 4), nq = m.s32(PR + 8);
// aflyst (0x7a5b35 m.fl. – ud af køen uden blokken): spiller før og efter (+0x61 ≠ 0) uden ny bit 0x20
const pr61 = (x: M, id: number) => x.s32(x.u32(0xae23bc) + 0x6e * id + 0x61);
const cancelled = (id: number) => pr61(m, id) !== 0 && pr61(mp, id) !== 0 && !gone.has(id);
const PRp = mp.u32(0xb7434c), inPost = new Set(Array.from({ length: mp.s32(PRp + 8) }, (_, i) => mp.s32(mp.u32(PRp + 4) + 0x1a * i)));
// ALL=0: kun de pensionerede med bit 0x20; ellers alle poster, fasen tog ud af køen (også dem, der bliver stab, og ren stab – blokken er fælles)
const order = Array.from({ length: nq }, (_, i) => m.s32(Q + 0x1a * i)).filter((id) => (process.env.ALL === '0' ? gone.has(id) : !inPost.has(id) && !cancelled(id)));
const slm = m.u32(m.u32(0xde1f54) + 0x856) >>> 0, STAFF = m.u32(G.STAFF) >>> 0;
const NN = m.s32(0xae2350), NCL = m.s32(0xae235c) - 2 * NN;
const ents = (x: M) => x.u32(x.u32(x.u32(x.u32(0xde1f54) + 0x856) + 0xdc));
const want = new Set(order);
function scan(x: M) {
  const A = x.u32(slm), n = x.s32(slm + 0x10), E = x.u32(slm + 0xdc);
  const pairs: string[] = [], slots: string[] = [], cnt: number[] = [];
  for (let i = 0; i < n; i++) pairs.push(`${x.s32(A + 8 * i)}@${x.s32(A + 8 * i + 4)}`);
  for (let cl = 0; cl < NCL; cl++) {
    cnt.push(x.u8(E + 9 * cl + 8));
    const b = x.u32(E + 9 * cl);
    if (b) for (let s = 0; s < 40; s++) { const a = b + 0x25 * s; let h = ''; for (let k = 0; k < 0x25; k += 1) h += x.u8(a + k).toString(16).padStart(2, '0'); slots.push(`${cl}/${s}:${h}`); }
  }
  return { pairs, slots, cnt };
}
void ents;
const a0 = scan(m), b = scan(mp);
const mine = (x: ReturnType<typeof scan>) => x.pairs.filter((p) => want.has(+p.split('@')[0])).length;
console.log(`${tag}: pensionerede ${order.length} (par med dem før ${mine(a0)} → oraklet efter ${mine(b)}); rand i ønskelisten ${RS.length} af ${R.length}`);
for (const id of order) {
  const st = (STAFF + 0x6e * id) >>> 0, club = m.u32(st + 0x39) >>> 0;
  if (process.env.SABOTAGE) continue;
  // NPONLY=1: ren stab (+0x61 = 0) kun tælleren – som spillets cmStaffRetire.settleStaff (cmPlanKick); kaldene er no-ops for dem, hvis afvigelserne er de samme
  const np = process.env.NPONLY && pr61(m, id) === 0;
  if (club && !np) gen[0x843e10](c, slm, [st, club, 4, 2]);
  if (!np) gen[0x842b00](c, slm, [st, 0]);
  if (club) m.w8((m.u32(slm + 0xdc) + 9 * m.s32(club) + 8) >>> 0, 100);
}
const a = scan(m);
const diff = (x: string[], y: string[]) => { let d = 0, first = -1; for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) { d++; if (first < 0) first = i; } return { d, first }; };
const dp = diff(a.pairs, b.pairs), ds = diff(a.slots, b.slots);
const dc = a.cnt.map((v, i) => (v !== b.cnt[i] ? i : -1)).filter((i) => i >= 0);
const ch = (x: ReturnType<typeof scan>, y: ReturnType<typeof scan>) => diff(x.slots, y.slots).d + diff(x.pairs, y.pairs).d + x.cnt.filter((v, i) => v !== y.cnt[i]).length;
console.log(`  oraklet ændrede i fasen: ${ch(a0, b)} poster (par ${a0.pairs.length} → ${b.pairs.length}); skyggen: ${ch(a0, a)}`);
console.log(`  afvigelser skygge/oraklet: par ${dp.d} (antal ${a.pairs.length}/${b.pairs.length}${dp.first >= 0 ? `, første #${dp.first} ${a.pairs[dp.first]} ≠ ${b.pairs[dp.first]}` : ''}), pladser ${ds.d}${ds.first >= 0 ? ` (første ${a.slots[ds.first]?.slice(0, 40)} ≠ ${b.slots[ds.first]?.slice(0, 40)})` : ''}, tællere ${dc.length}${dc.length ? ` (klub ${dc.slice(0, 5).join(',')}: ${dc.slice(0, 5).map((i) => `${a.cnt[i]}/${b.cnt[i]}`).join(' ')})` : ''}; rand brugt ${ri}/${RS.length}`);
console.log(`  c.call: ${[...missing].map(([k, n]) => `${k.toString(16)}×${n}`).join(' ') || '-'}`);
if (process.env.DUMP) { const d0 = diff(a0.slots, b.slots); void d0; for (let i = 0; i < b.slots.length; i++) if (a0.slots[i] !== b.slots[i] && a.slots[i] !== b.slots[i]) console.log(`  ${a0.slots[i]}\n→ ${b.slots[i]}\n  skygge ${a.slots[i]}`); }
