// staff +0x3e/+0x40 (kom til klubben) ved spilstart 14/7-01: oraklet (daysnap s1) mod vores Player.joined
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame } from '../src/game/newgame';
import { gs } from '../src/game/state';
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps[0]);
const S = m.u32(0xae23bc), n = m.s32(0xae2364);
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const eng = w.nations.findIndex((x: any) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c: any) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const iso = (doy: number, y: number) => new Date(Date.UTC(y, 0, 1) + doy * 864e5).toISOString().slice(0, 10);
const hist = new Map<string, number>(); const ex: string[] = [];
let same = 0, diff = 0;
const U = new Map<string, any[]>();
for (const p of Object.values(g.players) as any[]) { const k = `${p.dob?.slice(0, 10)}|${p.nation}`; (U.get(k) ?? U.set(k, []).get(k)!).push(p); }
let unm = 0;
for (let id = 0; id < n; id++) {
  const a = S + 0x6e * id;
  if (!m.u32(a + 0x61)) continue;   // kun spillere
  const nat = m.u32(a + 0x1a), key = `${iso(m.u16(a + 0x10), m.s16(a + 0x12))}|${nat ? m.s32(nat) : -1}`;
  const c = U.get(key); if (!c || c.length !== 1) { unm++; continue; }
  const p = c[0];
  const oj = iso(m.u16(a + 0x3e), m.s16(a + 0x40));
  const uj = (p.joined ?? p.cmJoined ?? '').slice(0, 10);
  const dob = iso(m.u16(a + 0x10), m.s16(a + 0x12));
  if (oj === uj) { same++; continue; }
  diff++;
  const rj = w.ratings?.[p.id]?.j ?? '-'; const k = `${uj.slice(0, 4)}(raw ${rj === '1996-01-02' ? rj : rj.slice(0, 1) === '-' ? '-' : rj < '1970' ? '<1970' : 'x'})->${oj}`; hist.set(k, (hist.get(k) ?? 0) + 1);
  if ((!process.env.ONLY || k.includes(process.env.ONLY)) && ex.length < Number(process.env.EX ?? 25)) ex.push(`${id} ${p.first ?? ''} ${p.last} dob ${dob} club ${g.clubs[p.club]?.name} nat ${g.nations[p.nation]?.name} | u ${uj} o ${oj}`);
}
console.log('umatchede', unm, 'ens', same, 'forskellige', diff);
console.log([...hist].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, v]) => `${k}: ${v}`).join('\n'));
console.log(ex.join('\n'));
