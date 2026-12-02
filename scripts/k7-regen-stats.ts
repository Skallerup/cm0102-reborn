// K7 klubløse (2/12): spillerposternes nummer +0 mod [0xae236c] og statistikposterne (0x7c1e30) for unge spillere – oraklets dagsbillede (SIDE=o)
// og spillets hukommelse buildSlMem (SIDE=u) – måleværktøj
//   D=2002-08-11 npx tsx scripts/k7-regen-stats.ts
//   SIDE=u WORLD=<world-dbs2-oraclekeep.json> SEED=1 D=2002-08-11 npx tsx scripts/k7-regen-stats.ts
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type CmMem } from '../src/game/cmMem';
const D = process.env.D ?? '2002-08-11', SIDE = process.env.SIDE ?? 'o', SEED = +(process.env.SEED ?? 1);
let m!: CmMem;
if (SIDE === 'o') {
  const dir = process.env.DIR ?? `${homedir()}/cm0102-engine/oracle/daysnap/s1-3.9.60-e1-augsep02`;
  const ix = readDaySnapIndex(dir)!;
  m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === D)!) as unknown as CmMem;
} else {
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const WF = process.env.WORLD!;
  const w = JSON.parse(readFileSync(WF, 'utf8'));
  const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
  const { applyAction } = await import('../src/game/actions');
  const advance = (g: any, until: string) => {
    g.manager.holiday = {};
    while (g.date < until) {
      if (!g.userClub) { const offer = g.jobOffers.find((id: number) => g.clubs[id]?.manager === 0); if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id }); }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  const g = loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', date: D, seed: SEED, mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7-holiday-2', advance });
  // spillets egen side: 0x7c1e30 går gennem cmPlayerData.ts statAvg (cmGeneratedNow → 0, ellers Player.cmStats) – kun engelsk indlæste (spilleren i hukommelsen)
  const { cmGeneratedNow } = await import('../src/game/cmPlayerData');
  const { cmInMemory } = await import('../src/game/cmRetire');
  const yrB = (yr: number) => (yr >= 1985 ? 'u18' : yr >= 1983 ? '18-19' : yr >= 1980 ? '20-22' : '23+');
  const h: Record<string, number> = {};
  for (const p of Object.values(g.players) as any[]) {
    if (p.virtual || !cmInMemory(g, p)) continue;
    const yr = +p.dob.slice(0, 4); if (yr < 1980) continue;
    const free = !p.club;
    const k = cmGeneratedNow(p) ? `gen(${p.regen ? (p.regenOf === undefined ? 'regen uden regenOf' : 'regen') : '?'})` : Object.keys(p.cmStats ?? {}).length ? 'stat+' : 'stat0';
    h[`${free ? 'free' : 'kontr'} ${yrB(yr)} ${k}${p.regen && !cmGeneratedNow(p) ? ' regen' : ''}`] = (h[`${free ? 'free' : 'kontr'} ${yrB(yr)} ${k}${p.regen && !cmGeneratedNow(p) ? ' regen' : ''}`] ?? 0) + 1;
  }
  for (const k of Object.keys(h).sort()) console.log(' ', k.padEnd(36), h[k]);
  process.exit(0);
}
const S = m.u32(0xae23bc), nS = m.s32(0xae2364), nP = m.s32(0xae236c), so = m.u32(0xb74350), tab = m.u32(so + 0x30);
console.log(SIDE, 'dato', D, 'staff', nS, '[0xae236c]', nP);
const h: Record<string, number> = {};
const inc = (k: string) => { h[k] = (h[k] ?? 0) + 1; };
const yrB = (yr: number) => (yr >= 1985 ? 'u18' : yr >= 1983 ? '18-19' : yr >= 1980 ? '20-22' : '23+');
for (let id = 0; id < nS + 4000; id++) {
  const st = S + 0x6e * id, post = m.u32(st + 0x61); if (!post) continue;
  const pn = m.s32(post), yr = m.u16(st + 0x12), free = !getContract(m, st);
  if (id >= nS || pn >= nP) { inc(`gen ${id >= nS ? 'sid>=' : 'sid<'} ${pn >= nP ? 'post>=' : 'post<'} ${free ? 'free' : 'kontr'} ${yrB(yr)}`); continue; }
  if (yr < 1980) continue;
  const t = tab + 39 * pn; let any = 0, cats = ''; for (let k = 0; k < 6; k++) if (m.s32(t + 4 * k) >= 0) { any++; cats += k + 1; }
  inc(`${free ? 'free' : 'kontr'} ${yrB(yr)} ${any ? 'stat+' : 'stat0'}`);
  if (any) inc(`  kat ${free ? 'free' : 'kontr'} ${cats}`);
}
for (const k of Object.keys(h).sort()) console.log(' ', k.padEnd(36), h[k]);
