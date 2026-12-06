// K7l: klubbens manager/assistent/trænerpladser (udviklingens 0x5d4384-inddata) i oraklet 14/7 mod vores (som cmDevelop.ts clubOf); WORLD=<world-dbs2.json> npx tsx scripts/k7-coach-cmp.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { displayFromX } from '../src/game/playerInit';
import { coachSlots } from '../src/game/cmCoachSlots';
const s8 = (v: number) => (v << 24) >> 24;
const kc = (sl: ({ ca: number; b10: number; b22: number } | null)[], age: number) => { let K = 1, ed: any = null; for (let k = 0; k < 6; k++) { if (sl[k]) ed = sl[k]; if (!ed) continue; const bl = displayFromX(ed.ca + 2 * s8(ed.b10)); const x = age < 20 ? (bl + 2 * s8(ed.b22)) * 0.33 : age < 23 ? (s8(ed.b22) + 2 * bl) * 0.33 : bl; K *= x * 0.018796992481203006 + 0.875; } return K; };
const KO: number[][] = [], KU: number[][] = [];
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, process.env.D ? ix.snaps.find((s) => s.iso === process.env.D)! : ix.snaps[0]);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const pn = (st: number) => st ? (str(m.u32(st + 0xc)) || `${str(m.u32(st + 4))} ${str(m.u32(st + 8))}`) : '-';
const npv = (st: number) => { const np = st ? m.u32(st + 0x69) : 0; return np ? `${m.s16(np + 4)}:${m.u8(np + 0x10)}/${m.u8(np + 0x22)}` : ''; };
const LG = ['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division'];
const O = new Map<string, string[]>();
for (let i = 0; i < nc; i++) {
  const a = C + 0x245 * i, cn = str(a + 4, 51), dv = m.u32(a + 0x57);
  if (!dv || !LG.includes(str(dv + 4, 51))) continue;
  const sl = [0xd3, 0x19f, 0x1a3, 0x1a7, 0x1ab, 0x1af].map((o) => m.u32(a + o));
  const rec = (st: number) => { const np = st ? m.u32(st + 0x69) : 0; return np ? { ca: m.s16(np + 4), b10: m.u8(np + 0x10), b22: m.u8(np + 0x22) } : null; };
  const mg = rec(m.u32(a + 0xcf));
  KO.push([kc(sl.map(rec), 19), kc(sl.map(rec), 21), kc(sl.map(rec), 25), mg ? s8(mg.b22) : -99, s8(m.u8(a + 0x7f))]);
  O.set(cn, [pn(m.u32(a + 0xcf)) + ' ' + npv(m.u32(a + 0xcf)), ...sl.map((s) => pn(s) + (s ? ' ' + npv(s) : ''))]);
}
if (process.env.ONLY_O) { console.log("O", "Kcoach 19/21/25", [0, 1, 2].map((j) => (KO.reduce((a, x) => a + x[j], 0) / KO.length).toFixed(4)).join(" "), "trænere", KO.length, O.size, [...O.values()].reduce((a, o) => a + o.slice(2).filter((x) => x !== "-").length, 0), "assist", [...O.values()].filter((o) => o[1] !== "-").length, "mgr", [...O.values()].filter((o) => !o[0].startsWith("-")).length); process.exit(0); }
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const nm = (s: { first: string; last: string; cmNp?: number[] } | undefined) => s ? `${s.first} ${s.last}`.trim() + (s.cmNp ? ` ${s.ca}:${s.cmNp[0x10 - 0xe]}/${s.cmNp[0x22 - 0xe]}` : '') : '-';
let diff = 0, nAsst = [0, 0], nCo = [0, 0];
for (const c of Object.values(g.clubs)) {
  const o = O.get(c.name); if (!o) continue;
  const inMem = (s: any) => (s && (!g.cmStaffMem || s.cmMem) ? s : undefined);
  const st = Object.values(g.staff).filter((s) => s.club === c.id && inMem(s));
  const mgr = inMem(g.staff[c.manager ?? -1]);
  const asst = st.find((s) => s.role === 'assistant');
  const co = st.filter((s) => s.role === 'coach').slice(0, 5);
  const r = (x: any) => x?.cmNp && x.ca ? { ca: x.ca, b10: x.cmNp[2], b22: x.cmNp[0x14] } : null;
  const sl = process.env.SLOTS && g.cmCoachSlot ? coachSlots(g, c.id) : null;
  const ul = sl ? sl.map((x) => r(x)) : [r(asst), ...[0, 1, 2, 3, 4].map((k) => r(co[k]))];
  KU.push([kc(ul, 19), kc(ul, 21), kc(ul, 25), r(mgr) ? s8(r(mgr)!.b22) : -99, c.facilities | 0]);
  const u = sl ? [nm(mgr), ...sl.map((x) => nm(x ?? undefined))] : [nm(mgr), nm(asst), ...[0, 1, 2, 3, 4].map((k) => nm(co[k]))];
  if (o[1] !== '-') nAsst[0]++; if (asst) nAsst[1]++;
  nCo[0] += o.slice(2).filter((x) => x !== '-').length; nCo[1] += co.length;
  const os = [...o].sort().join('|'), us = [...u].sort().join('|');
  if (os !== us) { diff++; if (diff <= +(process.env.N ?? 40)) console.log(c.name, '\n  O:', o.join(', '), '\n  U:', u.join(', ')); }
}
const mean = (A: number[][], j: number) => (A.map((x) => x[j]).filter((v) => v > -99).reduce((a, b) => a + b, 0) / A.filter((x) => x[j] > -99).length).toFixed(4);
for (const [n, A] of [['O', KO], ['U', KU]] as const) console.log(n, 'Kcoach 19/21/25', mean(A, 0), mean(A, 1), mean(A, 2), 'mgr22', mean(A, 3), 'fac', mean(A, 4), 'uden mgr', A.filter((x) => x[3] === -99).length);
console.log('klubber', O.size, 'afviger', diff, 'assistenter O/U', nAsst, 'trænere O/U', nCo);
