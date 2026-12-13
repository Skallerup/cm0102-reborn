// Spillerpostens positionsbytes +0xf..+0x19 ved spilstarten (daysnap e1-keep 14/7-01) mod spillets p.pos/p.side efter createGame (samme frø), og
// – med DAY=<iso> – hvor mange der har ændret sig i oraklet fra start til dagen.   npx tsx scripts/_posbytes-start.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { repairPositions } from '../src/game/playerInit';
const dir = process.env.DAYSNAP ?? `${homedir()}/cm0102-engine/oracle/daysnap/s1-3.9.60-e1-keep`;
const ix = readDaySnapIndex(dir)!;
const m = loadDaySnap(ix, ix.snaps[0]);
const S = m.u32(0xae23bc) >>> 0;
const w = JSON.parse(readFileSync(process.env.WORLD ?? `${homedir()}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const G0 = gs() as any;
const ob = (mm: typeof m, id: number) => { const r = mm.u32(S + 0x6e * id + 0x61); return r ? Array.from({ length: 11 }, (_, i) => (mm.u8(r + 0xf + i) << 24) >> 24) : null; };
const str = (a: number) => { let t = ''; if (!a) return t; for (let i = 0; i < 40; i++) { const c = m.u8(a + i); if (!c) break; t += String.fromCharCode(c); } return t; };
const oinfo = (id: number) => { const st = S + 0x6e * id, r = m.u32(st + 0x61); return `${str(m.u32(st + 4))} ${str(m.u32(st + 8))} ca ${m.s16(r + 5)} dob ${m.u16(st + 0x14)}/${m.u16(st + 0x16)}`; };
const ub = (p: any) => [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1]];
const cat = new Map<string, [number, number]>(); const catEx = new Map<string, string[]>();
let eq = 0, ne = 0, nm = 0, caNe = 0; const ex: string[] = [];
for (const p of Object.values(G0.players) as any[]) {
  if (p.cmMemId === undefined) { nm++; continue; }
  const o = ob(m, p.cmMemId); if (!o) continue;
  { const r = w.ratings[p.id]; const k = r ? `rd ${r.rd !== undefined ? 1 : 0} pos0 ${r.pos.every((x: number) => !x) ? 1 : 0} side0 ${r.side.every((x: number) => !x) ? 1 : 0}` : 'ingen rating';
    const d = o.join() !== ub(p).join(); const c = cat.get(k) ?? [0, 0]; c[d ? 1 : 0]++; cat.set(k, c);
    if (d) { const e = catEx.get(k) ?? catEx.set(k, []).get(k)!; if (e.length < (k === process.env.CAT ? 14 : 3)) e.push(`${p.cmMemId} ${p.first} ${p.last} orakel [${o}] os [${ub(p)}] db ${JSON.stringify([r?.pos, r?.side])} ca ${p.ca}/${m.s16(m.u32(S + 0x6e * p.cmMemId + 0x61) + 5)}`); } }
  if (o.join() === ub(p).join()) eq++; else { ne++; if (m.s16(m.u32(S + 0x6e * p.cmMemId + 0x61) + 5) !== p.ca) caNe++; if (ex.length < +(process.env.EX ?? 10)) ex.push(`${p.cmMemId} ${p.first} ${p.last} orakel [${o}] os [${ub(p)}] ca ${p.ca} dob ${p.dob} | orakel ${oinfo(p.cmMemId)}`); }
}
console.log(`start: ens ${eq}, forskellige ${ne} (heraf CA forskellig ${caNe}), uden cmMemId ${nm}`); for (const e of ex) console.log('  ' + e);
for (const [k, [a, b]] of cat) { console.log(`  ${k}: ens ${a} forskellige ${b}`); for (const e of catEx.get(k) ?? []) console.log('     ' + e); }
{ // deterministiske: repairPositions (sub_535a80 0x536f01) på databasens værdier uden et eneste rand-træk → skal være = oraklet
  let det = 0, detNe = 0, rnd = 0, rndNe = 0; const dex: string[] = [];
  for (const p of Object.values(G0.players) as any[]) {
    const r = w.ratings[p.id]; if (p.cmMemId === undefined || !r || r.rd !== undefined) continue;
    const o = ob(m, p.cmMemId); if (!o) continue;
    const pos11 = [...r.pos, r.side[2], r.side[0], r.side[1]]; let used = false;
    repairPositions(pos11, () => { used = true; return 0; });
    if (used) { rnd++; if (o.join() !== ub(p).join()) rndNe++; continue; }
    det++; if (o.join() !== pos11.join()) { detNe++; if (dex.length < 8) dex.push(`${p.cmMemId} ${p.first} ${p.last} orakel [${o}] port [${pos11}] os [${ub(p)}]`); }
  }
  console.log(`uden rand-træk: ${det}, heraf ≠ oraklet ${detNe}; med rand-træk ${rnd}, heraf ≠ ${rndNe}`); for (const e of dex) console.log('  ' + e);
}
if (process.env.DAY) {
  const sn = ix.snaps.find((s: any) => s.iso === process.env.DAY)!; const m2 = loadDaySnap(ix, sn);
  let ch = 0, tot = 0; for (let id = 0; id < m.s32(0xae2364); id++) { const a = ob(m, id), b = ob(m2, id); if (!a || !b) continue; tot++; if (a.join() !== b.join()) ch++; }
  console.log(`oraklet ${ix.snaps[0].iso} → ${process.env.DAY}: ændret ${ch} af ${tot}`);
}
