// Landstrænere, ledige jobs og landsholdstrupper i oraklet pr. dato (gammel vs -keep). DATES=2001-08-01,...
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const D = '/Users/martinskallerup/cm0102-engine/oracle/daysnap/';
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dates = (process.env.DATES ?? '2001-07-14,2001-08-01,2001-09-05,2001-11-14').split(',');
const dayIso = (d: number, y: number) => { const t = new Date(Date.UTC(y, 0, 1) + d * 864e5); return t.toISOString().slice(0, 10); };
function view(m: SparseMem) {
  const S = m.u32(0xae23bc), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const nat = new Map<number, { nation: string; coach: string; sel: string; end: string; sizes: string }>();
  for (let i = Math.floor(nc / 2); i < nc; i++) {
    const c = C + 0x245 * i, np = m.u32(c + 0x53), nn = str(m, np + 4, 51);
    if (str(m, c + 4, 51) !== nn) continue; // A-holdet har nationens navn
    const mg = m.u32(c + 0xcf); const id = mg ? (mg - S) / 0x6e : -1;
    const nm = mg ? (str(m, m.u32(mg + 0xc)) || (str(m, m.u32(mg + 4)) + ' ' + str(m, m.u32(mg + 8)))) : '-';
    const sl = np + 0x32; // A-trupsposten
    nat.set(i, { nation: nn, coach: nm, sel: `${m.s16(sl)}/${m.s16(sl + 2)}`, end: `${m.s16(sl + 8)}/${m.s16(sl + 10)}`, sizes: `${m.u8(sl + 0x10)}/${m.u8(sl + 0x11)}` });
  }
  const ks = [...nat.keys()].sort((a, b) => a - b); for (const k of ks.slice(ks.length / 2)) nat.delete(k); // første halvdel = A-holdene, anden = U21
  const MM = m.u32(0xb67a44), L = m.u32(MM + 8), cnt = L ? m.s16(L) : 0; const vac: number[] = []; let nd = m.u32(L + 2);
  for (let k = 0; k < cnt && nd; k++) { const e = m.u32(nd); vac.push(m.s32(e + 0xe)); nd = m.u32(nd + 6); }
  return { nc, nat, vac, C };
}
const idxs: Record<string, ReturnType<typeof readDaySnapIndex>> = { old: readDaySnapIndex(D + 's1-3.9.60-e1'), keep: readDaySnapIndex(D + 's1-3.9.60-e1-keep') };
for (const iso of dates) {
  const v: Record<string, ReturnType<typeof view>> = {};
  for (const k of ['old', 'keep']) { const ix = idxs[k]!; v[k] = view(loadDaySnap(ix, ix.snaps.find((x) => x.iso === iso)!)); }
  const natIds = (x: ReturnType<typeof view>) => x.vac.filter((id) => x.nat.has(id));
  const coached = (x: ReturnType<typeof view>) => [...x.nat.values()].filter((n) => n.coach !== '-').length;
  console.log(`\n== ${iso}: A-hold ${v.old.nat.size}/${v.keep.nat.size}; med træner ${coached(v.old)}/${coached(v.keep)}; ledige job i alt ${v.old.vac.length}/${v.keep.vac.length}; heraf landshold ${natIds(v.old).length}/${natIds(v.keep).length}`);
  let dc = 0, ds = 0; const ex: string[] = [];
  for (const [i, a] of v.old.nat) { const b = v.keep.nat.get(i); if (!b) continue; if (a.coach !== b.coach) { dc++; if (ex.length < 6) ex.push(`${a.nation}: ${a.coach} | ${b.coach}`); } if (a.sel !== b.sel || a.end !== b.end || a.sizes !== b.sizes) ds++; }
  console.log(`  trænerforskel ${dc}, truppostforskel ${ds}`, ex.join(' ; '));
  const only = (p: number[], q: number[]) => p.filter((x) => !q.includes(x));
  const nameOf = (x: ReturnType<typeof view>, id: number) => x.nat.get(id)?.nation ?? `klub${id}`;
  console.log('  ledige kun i gammel:', only(v.old.vac, v.keep.vac).length, only(v.old.vac, v.keep.vac).slice(0, 8).map((i) => nameOf(v.old, i)).join(','), '| kun i keep:', only(v.keep.vac, v.old.vac).length, only(v.keep.vac, v.old.vac).slice(0, 8).map((i) => nameOf(v.keep, i)).join(','));
}
