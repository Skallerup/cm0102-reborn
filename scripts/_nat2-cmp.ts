// staff +0x1e (andet statsborgerskab) 12/4-02 (efter naturaliseringen 0x8c5880 dag 100): oraklet (daysnap s1) mod vores Player.cmNation2 (frø SEED)
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 npx tsx scripts/_nat2-cmp.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { loadOrCreate } from './lib/snapshot';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
const D = process.env.D ?? '2002-04-12', SEED = Number(process.env.SEED ?? 1);
const WF = process.env.WORLD ?? `${process.env.HOME}/cm0102-engine/oracle/world-dbs2-oraclekeep.json`;
const w = JSON.parse(readFileSync(WF, 'utf8'));
const advance = (g: any, until: string) => {
  g.manager.holiday = {};
  while (g.date < until) {
    if (!g.userClub) { const offer = g.jobOffers.find((id: number) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
  }
};
const g: any = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7-holiday-2', advance });
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const iso = (doy: number, y: number) => new Date(Date.UTC(y, 0, 1) + doy * 864e5).toISOString().slice(0, 10);
const snapAt = (d: string) => loadDaySnap(ix, ix.snaps.find((s) => s.iso === d)!);
const m0 = snapAt('2001-07-14'), m = snapAt(D);
const S0 = m0.u32(0xae23bc), S = m.u32(0xae23bc), n = m.s32(0xae2364);
const U = new Map<string, any[]>();
for (const p of Object.values(g.players) as any[]) { const k = `${p.dob?.slice(0, 10)}|${p.nation}`; (U.get(k) ?? U.set(k, []).get(k)!).push(p); }
const n2 = (mm: typeof m, a: number) => { const q = mm.u32(a + 0x1e); return q ? mm.s32(q) : -1; };
let both = 0, oOnly = 0, uOnly = 0, unm = 0; const lo: string[] = [], lu: string[] = [];
for (let id = 0; id < n; id++) {
  const a = S + 0x6e * id, a0 = S0 + 0x6e * id;
  if (!m.u32(a + 0x61)) continue;
  const nat = m.u32(a + 0x1a), key = `${iso(m.u16(a + 0x10), m.s16(a + 0x12))}|${nat ? m.s32(nat) : -1}`;
  const c = U.get(key); if (!c || c.length !== 1) { unm++; continue; }
  const p = c[0];
  const oNew = n2(m, a) >= 0 && n2(m, a) !== n2(m0, a0);       // fået ved naturaliseringen (eller arbejdstilladelsen) i sæsonen
  const uNew = (p.cmNation2 ?? -1) >= 0 && p.cmNation2 !== (w.ratings?.[p.id]?.n2 ?? -1);
  const nm = `${p.first ?? ''} ${p.last} (${g.nations[p.nation]?.name}, ${g.clubs[p.club]?.name}) j ${p.cmJoined}`;
  if (oNew && uNew) both++; else if (oNew) { oOnly++; lo.push(nm); } else if (uNew) { uOnly++; lu.push(nm); }
}
console.log(`dato ${g.date.slice(0, 10)} frø ${SEED} umatchede ${unm}: nyt andet statsborgerskab begge ${both}, kun O ${oOnly}, kun os ${uOnly}`);
console.log('kun O:', lo.slice(0, 30).join('; '));
console.log('kun os:', lu.slice(0, 40).join('; '));
