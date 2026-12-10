// 0x62b7b0's træk rand([0xae2364]) (0x62b8bf) peger direkte ind i staff-tabellen [0xae23bc] + 0x6e·idx: hukommelsens staff-id-rækkefølge.
// Kontrol (injury-order 11/12): oraklets staff-indeks for hver person (navn + fødselsår) mod spillets Player/Staff.cmMemId (cmMemNumber),
// på dagsbilledet 14/7-01 og på trækkene i fasebillederne 0x62b7b0 (log R-linjerne ved 0x62b8c4).
//   WORLD=<world-dbs2-oraclekeep.json> npx tsx scripts/inj-order-check.ts [mappe med pre-62b7b0-<dag>-<år>.bin + log]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { loadSnap } from './ct-snap';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import type { SparseMem } from '../src/game/cmMem';

const PH = process.argv[2] ?? `${process.env.HOME}/cm0102-engine/oracle/runs/ph-62b7b0-snap`;
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const O = loadDaySnap(ix, ix.snaps.find((s) => s.iso === '2001-07-14')!);
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const str = (m: SparseMem, a: number) => { let s = ''; if (!a) return s; for (let i = 0; i < 60; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
const norm = (s: string) => s.normalize('NFD').replace(/[^A-Za-z]/g, '').toLowerCase();
const okey = (m: SparseMem, st: number) => `${norm(str(m, m.u32(st + 4)))}|${norm(str(m, m.u32(st + 8)))}|${m.u16(st + 0x12)}`;
// spillets personer med plads: nøgle → cmMemId
const ours = new Map<string, number[]>(); const who = new Map<number, string>();
const put = (k: string, id: number, nm: string) => { (ours.get(k) ?? ours.set(k, []).get(k)!).push(id); who.set(id, nm); };
let nP = 0, nS = 0;
for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) { nP++; put(`${norm(p.first)}|${norm(p.last)}|${p.dob.slice(0, 4)}`, p.cmMemId, `P ${p.first} ${p.last}`); }
for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined) { nS++; put(`${norm(s.first ?? '')}|${norm(s.last)}|${(s.dob ?? '').slice(0, 4)}`, s.cmMemId, `S ${s.first} ${s.last}`); }
const N = O.s32(0xae2364), sb = O.u32(0xae23bc);
console.log(`[0xae2364] oraklet ${N}, vores cmMemN ${g.cmMemN}; vores pladser: ${nP} spillere + ${nS} stab`);
if (process.env.DUMP) {
  const [a, z] = process.env.DUMP.split('-').map(Number);
  const byId = new Map<number, string>();
  for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) byId.set(p.cmMemId, `P${p.id} ${p.first} ${p.last} ${p.dob.slice(0, 4)}${p.cmMem === 1 ? '' : ' (nat)'}`);
  for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined) byId.set(s.cmMemId, `S${s.id} cmId ${s.cmId} ${s.first} ${s.last} ${(s.dob ?? '').slice(0, 4)}`);
  for (let k = a; k <= z; k++) { const st = sb + 0x6e * k; console.log(`${k}\t${O.s32(st)} ${O.u32(st + 0x61) ? 'sp' : 'np'} ${okey(O, st)}\t| ${byId.get(k) ?? '-'}`); }
}
// rækkefølgen: begge lister i databasens rækkefølge – flet dem på fornavn|efternavn (fremad op til 40) og tæl ekstra/manglende personer
{
  const nm = (k: string) => k.slice(0, k.lastIndexOf('|'));
  const our: [string, string][] = new Array(g.cmMemN! - 16).fill(['', '']);
  for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) our[p.cmMemId] = [`${norm(p.first)}|${norm(p.last)}`, `sp${p.cmMem === 1 ? '' : '(nat)'} P${p.id}`];
  for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined) our[s.cmMemId] = [`${norm(s.first ?? '')}|${norm(s.last)}`, `np S${s.id}`];
  const orc = Array.from({ length: N - 16 }, (_, k) => [nm(okey(O, sb + 0x6e * k)), O.u32(sb + 0x6e * k + 0x61) ? 'sp' : 'np']);
  let i = 0, j = 0, both = 0; const extra = new Map<string, number>(), miss = new Map<string, number>(); const exs: string[] = [];
  while (i < our.length && j < orc.length) {
    if (our[i][0] === orc[j][0]) { both++; i++; j++; continue; }
    let a = -1, b = -1;
    for (let d = 1; d < 40 && a < 0; d++) if (i + d < our.length && our[i + d][0] === orc[j][0]) a = d;
    for (let d = 1; d < 40 && b < 0; d++) if (j + d < orc.length && orc[j + d][0] === our[i][0]) b = d;
    if (a > 0 && (b < 0 || a <= b)) { for (let d = 0; d < a; d++) { const t = our[i + d][1].split(' ')[0]; extra.set(t, (extra.get(t) ?? 0) + 1); if (exs.length < 10) exs.push(`ekstra hos os ${i + d}: ${our[i + d].join(' ')}`); } i += a; }
    else if (b > 0) { for (let d = 0; d < b; d++) { miss.set(orc[j + d][1], (miss.get(orc[j + d][1]) ?? 0) + 1); if (exs.length < 10) exs.push(`mangler hos os (orakel ${j + d}): ${orc[j + d].join(' ')}`); } j += b; }
    else { i++; j++; }
  }
  console.log(`fletning: fælles ${both}, ekstra hos os ${[...extra].map(([k, v]) => `${k} ${v}`).join(', ')}, mangler hos os ${[...miss].map(([k, v]) => `${k} ${v}`).join(', ')}`);
  console.log('  ' + exs.join('\n  '));
}
// 14/7: hver oraklets post k → vores cmMemId for samme person
let same = 0, diff = 0, none = 0, amb = 0; const ex: string[] = []; const hist = new Map<number, number>();
for (let k = 0; k < N; k++) {
  const st = sb + 0x6e * k, L = ours.get(okey(O, st));
  if (!L) { none++; continue; } if (L.length !== 1) { amb++; continue; }
  if (L[0] === k) same++; else { diff++; const d = L[0] - k; hist.set(Math.sign(d) * Math.min(1000, 10 ** Math.ceil(Math.log10(Math.abs(d) + 1))), (hist.get(Math.sign(d) * Math.min(1000, 10 ** Math.ceil(Math.log10(Math.abs(d) + 1)))) ?? 0) + 1); if (ex.length < 8) ex.push(`${k}→${L[0]} ${who.get(L[0])} (+0x61 ${O.u32(st + 0x61) ? 'sp' : 'np'})`); }
}
console.log(`14/7: ens ${same}, forskudt ${diff}, uden modpart ${none}, tvetydig ${amb}; forskydning ${[...hist].sort((a, b) => a[0] - b[0]).map(([a, b]) => `${a}:${b}`).join(' ')}`);
if (ex.length) console.log('  ' + ex.join('\n  '));
// fasedagene: trækkene
for (const f of readdirSync(PH).filter((x) => /^log-62b7b0-.*\.txt$/.test(x))) {
  const tag = f.slice(11, -4), M = loadSnap(join(PH, `pre-62b7b0-${tag}.bin`));
  const n = M.s32(0xae2364), b = M.u32(0xae23bc);
  const draws = readFileSync(join(PH, f), 'utf8').split('\n').filter((l) => l.startsWith(`R ${n} 62b8c4 = `)).map((l) => +l.split(' = ')[1]);
  let hit = 0, np = 0, miss = 0, wrong = 0; const wx: string[] = [];
  for (const i of draws) {
    const st = b + 0x6e * i;
    const L = ours.get(okey(M, st));
    const isP = !!M.u32(st + 0x61);
    if (!L || L.length !== 1) { miss++; if (wx.length < 6) wx.push(`${i} ${isP ? 'sp' : 'np'} ${str(M, M.u32(st + 4))} ${str(M, M.u32(st + 8))} – ingen entydig modpart`); continue; }
    if (L[0] === i) { if (isP) hit++; else np++; } else { wrong++; if (wx.length < 6) wx.push(`${i}→${L[0]} ${who.get(L[0])}`); }
  }
  console.log(`${tag}: [0xae2364] ${n}, træk ${draws.length}: samme person ${hit} spillere + ${np} ikke-spillere, anden plads ${wrong}, uden modpart ${miss}`);
  if (wx.length) console.log('  ' + wx.join('\n  '));
}
