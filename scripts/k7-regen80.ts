// K7 runde 5: dag 80 i oraklet – poster, hvor en regen har overtaget (navn/fødsel skiftet) mellem A og B: gammel/ny CA, PA, alder, klub.
//   A=2002-03-21 B=2002-03-28 [WORLD=<world-dbs2.json> SEED=1] npx tsx scripts/k7-regen80.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import type { Player } from '../src/game/types';
const A = process.env.A ?? '2002-03-21', B = process.env.B ?? '2002-03-28';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
type R = { key: string; ca: number; pa: number; yob: number; club: number };
function recs(m: SparseMem): R[] {
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), out: R[] = [];
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    const key = `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}|${m.s16(st + 0x10)}/${m.u16(st + 0x12)}`;
    out.push({ key, ca: pr ? m.s16(pr + 5) : -1, pa: pr ? m.s16(pr + 7) : -1, yob: m.u16(st + 0x12), club: m.u32(st + 0x39) ? 1 : 0 });
  }
  return out;
}
let a: R[], b: R[];
if (process.env.WORLD) {
  // vores (WORLD=<world-dbs2.json> [SEED=1]): regen'en får et nyt id med regenOf = den pensioneredes – stilles på den gamle posts plads
  const w = JSON.parse(readFileSync(process.env.WORLD, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
  gs().manager.holiday = {};
  const go = (iso: string) => { let k = 0; while ((gs().date < iso || !gs().dayDone || gs().pendingFixture) && k++ < 20000) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); } };
  const mine = (p: Player): R => ({ key: `${p.first} ${p.last}|${p.dob}`, ca: p.ca, pa: p.pa, yob: +p.dob.slice(0, 4), club: p.club ? 1 : 0 });
  go(A); const before = new Map(Object.values(gs().players).filter((p) => !p.virtual).map((p) => [p.id, mine(p)]));
  go(B); a = []; b = [];
  for (const p of Object.values(gs().players)) if (p.regenOf != null && !before.has(p.id) && before.has(p.regenOf)) { a.push(before.get(p.regenOf)!); b.push(mine(p)); }
} else {
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
  a = recs(loadDaySnap(ix, ix.snaps.find((e) => e.iso === A)!)); b = recs(loadDaySnap(ix, ix.snaps.find((e) => e.iso === B)!));
}
let n = 0, oc = 0, nc = 0, op = 0, np = 0, cl = 0;
const ages = new Map<number, number>(), cab = new Map<number, number>();
for (let i = 0; i < Math.min(a.length, b.length); i++) {
  if (a[i].key === b[i].key || a[i].ca < 0 || b[i].ca < 0) continue;
  n++; oc += a[i].ca; nc += b[i].ca; op += a[i].pa; np += b[i].pa; cl += b[i].club;
  const ag = 2002 - b[i].yob; ages.set(ag, (ages.get(ag) ?? 0) + 1);
  const k = Math.floor(b[i].ca / 10) * 10; cab.set(k, (cab.get(k) ?? 0) + 1);
}
console.log(`${A}→${B}: overtagne poster ${n}, gl CA ${(oc / n).toFixed(1)} PA ${(op / n).toFixed(1)} → ny CA ${(nc / n).toFixed(1)} PA ${(np / n).toFixed(1)}, med klub ${cl}`);
console.log('alder', [...ages].sort((x, y) => x[0] - y[0]).map(([k, v]) => `${k}:${v}`).join(' '));
console.log('ny CA', [...cab].sort((x, y) => x[0] - y[0]).map(([k, v]) => `${k}:${v}`).join(' '));
// DETAIL=1: de overtagne med ny CA < 10 (ny CA/PA, alder, klub)
if (process.env.DETAIL) {
  const rows: string[] = [];
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i].key === b[i].key || a[i].ca < 0 || b[i].ca < 0 || b[i].ca >= 10) continue;
    rows.push(`${b[i].ca}/${b[i].pa} ${2002 - b[i].yob}${b[i].club ? 'k' : ''}`);
  }
  console.log(rows.join('  '));
}
// PA-fordelingen (gl/ny) i bånd af 10
{
  const h = (sel: (i: number) => number) => { const m = new Map<number, number>(); for (let i = 0; i < Math.min(a.length, b.length); i++) { if (a[i].key === b[i].key || a[i].ca < 0 || b[i].ca < 0) continue; const k = Math.floor(sel(i) / 10) * 10; m.set(k, (m.get(k) ?? 0) + 1); } return [...m].sort((x, y) => x[0] - y[0]).map(([k, v]) => `${k}:${v}`).join(' '); };
  console.log('gl PA', h((i) => a[i].pa)); console.log('ny PA', h((i) => b[i].pa));
}
