// De udfyldte egenskaber ved spilstarten 14/7-01 (sub_535a80 0x537640: skabelonen): snit pr. egenskab blandt spillere, hvis databaseværdi
// mangler (0), oraklet (daysnap sN) mod vores nye spil med samme frø. Kun de 23 ikke-omregnede (de 18 tekniske står som interne i oraklets billede).
//   SEED=1 [DAYSNAP=<mappe>] [WORLD=<fil>] npx tsx scripts/_fill-start.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { ATTRS } from '../src/game/attributes';
const seed = Number(process.env.SEED ?? 1);
const dir = process.env.DAYSNAP ?? `${homedir()}/cm0102-engine/oracle/daysnap/${seed === 1 ? 's1-3.9.60-e1' : `s${seed}-3.9.60-e14`}`;
const ix = readDaySnapIndex(dir)!;
const m = loadDaySnap(ix, ix.snaps[0]);
const S = m.u32(0xae23bc), n = m.s32(0xae2364);
const WF = process.env.WORLD ?? `${homedir()}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
const g = gs();
// spillerpostens offset (0x53a610); determination = staffposten +0x58 (negativt tal = staffposten)
const OFF: [string, number][] = [['flair', 0x28], ['corners', 0x22], ['freeKicks', 0x29], ['technique', 0x40], ['strength', 0x3d], ['stamina', 0x3c], ['pace', 0x36],
  ['jumping', 0x2e], ['influence', 0x2f], ['dirtiness', 0x25], ['balance', 0x1f], ['bravery', 0x20], ['consistency', 0x21], ['acceleration', 0x1b], ['aggression', 0x1c],
  ['agility', 0x1d], ['importantMatches', 0x2c], ['injuryProneness', 0x2d], ['versatility', 0x42], ['teamwork', 0x3f], ['workRate', 0x44], ['naturalFitness', 0x34], ['determination', -0x58]];
const iso = (doy: number, y: number) => new Date(Date.UTC(y, 0, 1) + doy * 864e5).toISOString().slice(0, 10);
const U = new Map<string, any[]>();
for (const p of Object.values(g.players) as any[]) { const k = `${p.dob?.slice(0, 10)}|${p.nation}`; (U.get(k) ?? U.set(k, []).get(k)!).push(p); }
const s8 = (a: number) => (m.u8(a) << 24) >> 24;
type Acc = { n: number; o: number; u: number; oh: number[]; uh: number[] };
const acc = new Map<string, Acc>(OFF.map(([k]) => [k, { n: 0, o: 0, u: 0, oh: Array(21).fill(0), uh: Array(21).fill(0) }]));
let matched = 0, filledP = 0;
for (let id = 0; id < n; id++) {
  const a = S + 0x6e * id, rec = m.u32(a + 0x61);
  if (!rec) continue;
  const nat = m.u32(a + 0x1a), key = `${iso(m.u16(a + 0x10), m.s16(a + 0x12))}|${nat ? m.s32(nat) : -1}`;
  const c = U.get(key); if (!c || c.length !== 1) continue;
  const p = c[0], rt = w.ratings?.[p.id]; if (!rt) continue;
  matched++;
  let any = false;
  for (const [k, off] of OFF) {
    const i = ATTRS.indexOf(k as any); if ((rt.attrs[i] ?? 0) >= 1) continue;
    const o = off < 0 ? s8(a - off) : s8(rec + off), u = Math.round(p.attrs[i]);
    const x = acc.get(k)!; x.n++; x.o += o; x.u += u; x.oh[Math.max(0, Math.min(20, o))]++; x.uh[Math.max(0, Math.min(20, u))]++; any = true;
  }
  if (any) filledP++;
}
console.log(`frø ${seed}: parret ${matched}, med udfyldte ${filledP}`);
let so = 0, su = 0, sn = 0;
for (const [k, x] of acc) {
  if (!x.n) continue;
  so += x.o; su += x.u; sn += x.n;
  console.log(`${k.padEnd(17)} n ${String(x.n).padStart(5)}  o ${(x.o / x.n).toFixed(2)}  u ${(x.u / x.n).toFixed(2)}  Δ ${((x.u - x.o) / x.n).toFixed(2)}` +
    (k === 'naturalFitness' || k === 'stamina' || k === 'determination' ? `\n   o ${x.oh.slice(1).join(',')}\n   u ${x.uh.slice(1).join(',')}` : ''));
}
console.log(`alle: n ${sn} o ${(so / sn).toFixed(3)} u ${(su / sn).toFixed(3)}`);
