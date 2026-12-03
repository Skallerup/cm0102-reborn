// TRANSFER_MANAGER-tabellen [0xde1f54] pr. tilstand +0x2c hvert 14. dag – oraklet (SIDE=o, dagsbilleder) eller os (SIDE=u, buildSlMem + g.offers)
//   SIDE=o [SEED=1] [DIR=<daysnap>] npx tsx scripts/tm-offer-census.ts
//   SIDE=u WORLD=<world-dbs2-oraclekeep.json> SEED=1 [UNTIL=2003-03-09] npx tsx scripts/tm-offer-census.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmMem } from '../src/game/cmMem';
const SIDE = process.env.SIDE ?? 'o', SEED = +(process.env.SEED ?? 1), UNTIL = process.env.UNTIL ?? '2003-03-09', FROM = process.env.FROM ?? '2002-07-14';
const dates: string[] = []; for (let t = Date.parse(FROM); t <= Date.parse(UNTIL); t += 14 * 864e5) dates.push(new Date(t).toISOString().slice(0, 10));
function census(m: CmMem, iso: string): string {
  const tm = m.u32(0xde1f54), tab = m.u32(tm), size = m.s32(tm + 4), cnt = m.s32(tm + 8), st: Record<string, number> = {}, age: Record<string, Record<string, number>> = {};
  const now = Date.parse(iso); let nn = 0;
  for (let i = 0; i < size; i++) {
    const o = m.u32(tab + 4 * i); if (!o) continue; nn++;
    const s = m.u8(o + 0x2c).toString(16); st[s] = (st[s] ?? 0) + 1;
    const y = m.u16(o + 0x14), d = m.s16(o + 0x12); const a = y > 1990 && y < 2010 ? Math.floor((now - Date.UTC(y, 0, 1 + d)) / 864e5) : -1;
    const b = a < 0 ? '?' : a < 10 ? '<10' : a < 30 ? '<30' : a < 90 ? '<90' : '90+'; (age[s] ??= {})[b] = (age[s][b] ?? 0) + 1;
  }
  return `${iso} size ${size} cnt ${cnt} nonnull ${nn} st ${JSON.stringify(st)} age ${JSON.stringify(age)}`;
}
if (SIDE === 'o') {
  const ix = readDaySnapIndex(process.env.DIR ?? `${homedir()}/cm0102-engine/oracle/daysnap/s${SEED}-3.9.60-y23-e14`)!;
  for (const d of dates) { const s = ix.snaps.find((x) => x.iso === d); if (s) console.log('O', census(loadDaySnap(ix, s) as unknown as CmMem, d)); }
} else {
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const WF = process.env.WORLD!; const w = JSON.parse(readFileSync(WF, 'utf8'));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const advance = (g: any, until: string) => {
    g.manager.holiday = {};
    while (g.date < until) {
      if (!g.userClub) { const offer = g.jobOffers.find((id: number) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  for (const d of dates) {
    const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: d, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7-holiday-2', advance });
    const gs: Record<string, number> = {}; for (const o of g.offers) { const k = o.status + (o.cmFut ? '+fut' : '') + (o.loan ? '+loan' : ''); gs[k] = (gs[k] ?? 0) + 1; }
    const kept: Record<string, number> = {}; for (const k of g.cmTmKept ?? []) kept[k.st.toString(16)] = (kept[k.st.toString(16)] ?? 0) + 1;
    const SM = buildSlMem(g);
    console.log('U', census(SM.m, d), 'g.offers', g.offers.length, JSON.stringify(gs), 'kept', JSON.stringify(kept));
  }
}
