// Kontrol af den vedvarende værdihukommelse (src/game/cmValuePersist.ts): spil frem til slutdatoen og regn hver ulige dag +0x52 for computerens
// spillere uden for de valgte lande både via den vedvarende hukommelse og en frisk bygget (cmValueMem) – fejler ved første forskel. Skriver tiderne.
//   npx tsx scripts/value-mem-check.ts [slut = 2002-06-30] [frø = 1] [klub = Wrexham]
import { readWorld } from './lib/world';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { cachedCreateGame } from '../tests/helpers/gameCache';
import { cmValueMem, cmValueAt } from '../src/game/cmValueGame';
import { cmValuesPersist, PERSIST_STATS, persistMemOf } from '../src/game/cmValuePersist';
import { isHumanClub } from '../src/game/humans';
import { getContract, clubAt } from '../src/game/cmMem';
import { seenRep_5407e0, playerValue_4d0c60 } from '../src/game/cmValue';
import { humanClub_600a50 } from '../src/game/cmWageGame';
import { createHash } from 'node:crypto';
import type { Player } from '../src/game/types';

const until = process.argv[2] ?? '2002-06-30', seed = Number(process.argv[3] ?? 1), clubName = process.argv[4] ?? 'Wrexham';
const world = readWorld(process.env.WORLD ?? 'public/data/world-original.json');
const eng = world.nations.findIndex((x) => x.name === 'England');
cachedCreateGame(createGame, world as WorldData, { managerName: 'Lab', managerNation: eng, clubId: world.clubs.find((c) => c[1] === clubName)![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
gs().options.engine = 'original';
const doy = (iso: string) => { const y = +iso.slice(0, 4); return Math.round((Date.parse(iso.slice(0, 10) + 'T00:00:00Z') - Date.UTC(y, 0, 1)) / 86400000); };
function dumpDiff(p: Player, F: ReturnType<typeof cmValueMem>) {
  const Pm = persistMemOf(gs())!; const cid = p.loan?.from ?? p.club;
  const cmp = (nm: string, a: number, b: number, n: number) => { const d: string[] = []; for (let i = 0; i < n; i++) { const x = Pm.c.m.u8(a + i), y = F.c.m.u8(b + i); if (x !== y) d.push(`+${i.toString(16)}:${x}/${y}`); } console.log(nm, d.join(' ') || 'ens'); };
  const sp = Pm.W.staffOf(p), sf = F.W.staffOf(p);
  cmp('staff', sp, sf, 0x6e); cmp('prec', Pm.c.m.u32(sp + 0x61), F.c.m.u32(sf + 0x61), 0x50);
  cmp('kontrakt', Pm.W.contractOf(p), F.W.contractOf(p), 80); cmp('klub', Pm.W.clubOf(cid), F.W.clubOf(cid), 0x245); cmp('fin', Pm.W.finOf(cid), F.W.finOf(cid), 0x167);
  const mp = Pm.c.m.u32(Pm.W.clubOf(cid) + 0xcf), mf = F.c.m.u32(F.W.clubOf(cid) + 0xcf);
  if (mp && mf) { cmp('manager', mp, mf, 0x6e); cmp('mgr np', Pm.c.m.u32(mp + 0x69), F.c.m.u32(mf + 0x69), 0x30); } else console.log('manager', mp, mf);
  const dp = Pm.c.m.u32(Pm.W.clubOf(cid) + 0x57), df = F.c.m.u32(F.W.clubOf(cid) + 0x57); cmp('div', dp, df, 0x80);
  const np = Pm.c.m.u32(sp + 0x1a), nf = F.c.m.u32(sf + 0x1a); cmp('nat', np, nf, 0x200);
  for (const a of [0xae2c90, 0xae233c, 0xae2364]) console.log(a.toString(16), Pm.c.m.u32(a), F.c.m.u32(a));
  const trace = (M: ReturnType<typeof cmValueMem>, st: number) => {
    const m = M.c.m as unknown as Record<string, (a: number) => number>, log: string[] = [];
    const orig: Record<string, (a: number) => number> = {};
    for (const k of ['u8', 's8', 'u16', 's16', 'u32', 's32', 'f32', 'f64']) { if (!m[k]) continue; orig[k] = m[k]; m[k] = function (this: unknown, a: number) { const v = orig[k].call(this, a); log.push(`${k} ${(a >>> 0).toString(16)} = ${v}`); return v; }; }
    const oc = M.c.call; M.c.call = (adr: number, ...a: number[]) => { const v = oc(adr, ...a); log.push(`call ${adr.toString(16)} (${a.join(',')}) = ${v}`); return v; };
    const v = cmValueAt(M, st); log.push('= ' + v);
    M.c.call = oc;
    for (const k in orig) delete m[k];
    return log;
  };
  const parts = (M: ReturnType<typeof cmValueMem>, st: number) => { const m = M.c.m, k = getContract(m, st), club = clubAt(m, m.s32(k + 4)), mg = m.u32(club + 0xcf); return { R: seenRep_5407e0(M.c, st, mg, 0), hc: humanClub_600a50(M.c, club), pv: [-1, 100, 200].map((J) => playerValue_4d0c60(M.c, st, club, 0, J, 0)) }; };
  console.log('dele P', JSON.stringify(parts(Pm, sp)), 'F', JSON.stringify(parts(F, sf)));
  const la = trace(Pm, sp), lb = trace(F, sf);
  console.log('læsninger', la.length, lb.length, 'nu', cmValueAt(Pm, sp), cmValueAt(F, sf));
  let n = 0; for (let k = 0; k < la.length && n < 25; k++) if (la[k] !== lb[k]) { n++; console.log('  ', k, 'P', la[k], ' | F', lb[k]); }
}
let tP = 0, tF = 0, days = 0, nP = 0, maxP = 0;
const all = createHash('sha256');
while (gs().date < until) {
  const g = gs();
  if (doy(g.date) % 2 !== 0) {
    const act = new Set(g.activeNations ?? []);
    const ps: Player[] = [];
    for (const p of Object.values(g.players)) {
      if (!p.club || !p.contract || p.virtual) continue;
      const h = p.loan?.from ?? p.club;
      if (!isHumanClub(h) && !act.has(g.clubs[h]?.nation ?? -1)) ps.push(p);
    }
    const t0 = performance.now();
    const v = cmValuesPersist(g, ps);
    const t1 = performance.now();
    const F = cmValueMem(g, new Set(ps.map((p) => p.loan?.from ?? p.club)));
    const f = new Map<number, number>();
    for (const p of ps) { const st = F.W.staffOf(p); if (st) f.set(p.id, cmValueAt(F, st)); }
    const t2 = performance.now();
    for (const p of ps) if (v.get(p.id) !== f.get(p.id)) { console.log(`AFVIGELSE ${g.date} spiller ${p.id} klub ${p.loan?.from ?? p.club}: vedvarende ${v.get(p.id)} frisk ${f.get(p.id)}`); dumpDiff(p, F); process.exit(1); }
    const hh = createHash('sha256'); for (const p of ps) hh.update(`${p.id}:${f.get(p.id)}\n`); all.update(hh.digest('hex'));
    if (days > 0) { tP += t1 - t0; tF += t2 - t1; nP += ps.length; maxP = Math.max(maxP, t1 - t0); }
    days++;
  }
  const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch();
  if (gs().date.endsWith('-01')) console.log(gs().date, 'ok', JSON.stringify(PERSIST_STATS), `vedvarende ${(tP / Math.max(1, days - 1)).toFixed(0)} ms frisk ${(tF / Math.max(1, days - 1)).toFixed(0)} ms`);
}
console.log(`OK ${days} ulige dage, ${(nP / Math.max(1, days - 1)).toFixed(0)} spillere/dag · vedvarende ${(tP / Math.max(1, days - 1)).toFixed(1)} ms (maks ${maxP.toFixed(0)}) · frisk ${(tF / Math.max(1, days - 1)).toFixed(1)} ms · ${JSON.stringify(PERSIST_STATS)} · hash ${all.digest('hex').slice(0, 12)}`);
