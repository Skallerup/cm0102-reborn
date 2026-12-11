// Kontrol (mem-clubs 11/12): oraklets klubtabel [0xae23b4] (antal [0xae235c], 0x245 pr. post, +0 club.dat-id, +4 navn) 14/7-01 mod spillets
// klubber (newgame memKeep, England valgt). Udskriver antal og de manglende/ekstra klubber med land, division og omdømme (OUT=fil.json).
//   WORLD=<world-dbs2-oraclekeep-mem.json> npx tsx scripts/mem-clubs-check.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import type { SparseMem } from '../src/game/cmMem';

const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const O = loadDaySnap(ix, ix.snaps.find((s) => s.iso === '2001-07-14')!);
const str = (m: SparseMem, a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = O.u32(0xae23b4), nc = O.s32(0xae235c);
// +0 er det nye (fortløbende) indeks – parring på navnet (navnebrødre i rækkefølge); landsholdene (de sidste 2·213? – navn = landets) tælles med
const oNames: string[] = [];
for (let i = 0; i < nc; i++) oNames.push(str(O, C + 0x245 * i + 4));
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep-mem.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const wc = new Map<number, any[]>(w.clubs.map((c: any[]) => [c[0], c]));
const nat = (i: number) => w.nations[i]?.name ?? i;
const ours = new Set(Object.keys(g.clubs).map(Number));
// alle world-klubber efter navn (stigende id)
const byName = new Map<string, number[]>();
for (const c of [...w.clubs].sort((a: any, b: any) => a[0] - b[0])) (byName.get(c[1]) ?? byName.set(c[1], []).get(c[1])!).push(c[0]);
const nats = new Set(w.nations.map((x: any) => x.name));
const orc = new Map<number, string>(); const unk: string[] = [];
const left = new Map([...byName].map(([k, v]) => [k, [...v]]));
// først navnebrødre, der er hos os (samme navn ⇒ vælg det id, vi også har), ellers det første
for (const nm of oNames) { const l = left.get(nm); if (!l?.length) { if (!nats.has(nm)) unk.push(nm); continue; } const k = l.findIndex((id) => ours.has(id)); const id = l.splice(k >= 0 ? k : 0, 1)[0]; orc.set(id, nm); }
const onlyO = [...orc.keys()].filter((id) => !ours.has(id)), onlyU = [...ours].filter((id) => !orc.has(id));
const both = [...ours].filter((id) => orc.has(id));
console.log(`oraklet ${nc} (parret ${orc.size}, ukendt navn ${unk.length}: ${unk.join(' | ')}), vores ${ours.size}, fælles ${both.length}, kun oraklet ${onlyO.length}, kun vores ${onlyU.length}`);
const row = (id: number) => { const c = wc.get(id); const cm = w.cmRaw?.clubMem?.[id]; return { id, name: orc.get(id) ?? c?.[1], nation: c ? nat(c[3]) : '?', league: c?.[4], rep: w.cmRaw?.clubRep?.[id], mem: cm === undefined ? null : cm }; };
const by = (l: number[]) => { const m: Record<string, number> = {}; for (const id of l) { const k = String(row(id).nation); m[k] = (m[k] ?? 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => `${k}:${v}`).join(' '); };
console.log('kun oraklet pr. land:', by(onlyO));
console.log('kun vores pr. land:', by(onlyU));
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify({ onlyO: onlyO.map(row), onlyU: onlyU.map(row) }, null, 1));
