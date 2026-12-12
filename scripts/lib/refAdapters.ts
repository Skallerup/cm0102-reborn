// Kampens dommer 0x79c7b0(fixture, short* ud) (thiscall, ecx = OfficialsManager [0xb74340]) – kaldt fra MATCH_DAY-konstruktøren 0x6b3c10
// @0x6b3d87 for hver uspillet kamp: spillets cmOfficials.cmPickOfficial af billedet (exact-phase --phase 6b3c10 --port 79c7b0).
// Billedet → spillets former: nationstabellen mgr+0xc (0x102 B pr. nation: +4 antal, +8 første, +0x10 antal udsnit (word), +0x12 + 16·i
// {start, antal, behov, compId}) → g.cmRefs.nat[n] = [antal, første, (compId, start, antal)…]; nationerne [0xae23a8] (0x122 B, +0x71 verdensdel)
// → g.cmNationCont; [0xae2350] = antal nationer; mgr+4 = antal dommere. Kampen: +0 id (−2 → intet), +0x14 turneringen (+0 id, +0x59 verdensdel,
// +0x5d nation), +0x1c/+0x20 hjemme/ude (+0x53 nation). Venskab = den oversatte 0x5c6710 (ecx [0xae2c74]); comp-info [0xadadfc][id] +0x42 ∈ {2,4}
// = kontinental/landshold. Optaget-flagene (mgr+8) tælles: spillet udelader løkken (intet i exe'en sætter dem).
import type { CmCtx } from '../../src/game/cmMem';
import type { GameState } from '../../src/game/types';
import { cmPickOfficial, type RefFixture } from '../../src/game/cmOfficials';
import { implGet } from '../../src/game/cmGen/x86';
import type { PortAd } from './portAdapters';

export const REF_STATS = { n: 0, busy: 0, kinds: {} as Record<string, number> };
process.on('exit', () => { if (REF_STATS.n) console.log(`REF 0x79c7b0: ${REF_STATS.n} kald (${Object.entries(REF_STATS.kinds).map(([k, v]) => `${k} ${v}`).join(', ')}), optaget-flag sat i valgt post ${REF_STATS.busy}`); });

function refAd(c: CmCtx, ecx: number, a: number[]): number {
  const m = c.m, mgr = ecx >>> 0, fx = a[0] >>> 0, out = a[1] >>> 0;
  if (m.s32(fx) === -2) return 0;
  const N = m.s32(0xae2350), NB = m.u32(0xae23a8) >>> 0, T = m.u32(mgr + 0xc) >>> 0;
  const id = (p: number) => (p ? m.s32(p >>> 0) : -1);
  const natOf = (club: number) => id(m.u32((club >>> 0) + 0x53));
  const nat: Record<number, number[]> = {}, cont: number[] = [];
  for (let n = 0; n < N; n++) {
    const t = T + 0x102 * n, row = [m.s32(t + 4), m.s32(t + 8)];
    for (let i = 0, k = m.s16(t + 0x10); i < k; i++) { const r = t + 0x12 + 16 * i; row.push(m.s32(r + 0xc), m.s32(r), m.s32(r + 4)); }
    nat[n] = row;
    cont.push(id(m.u32(NB + 0x122 * n + 0x71)));
  }
  const comp = m.u32(fx + 0x14) >>> 0, home = m.u32(fx + 0x1c) >>> 0, away = m.u32(fx + 0x20) >>> 0;
  let kind: RefFixture['kind'] = 'none';
  if (comp) {
    if (implGet(0x5c6710)!(c, m.u32(0xae2c74), [comp]) !== 0) kind = 'friendly';
    else { const ci = m.u32((m.u32(0xadadfc) >>> 0) + 4 * m.s32(comp)) >>> 0; if (ci) { const k = m.s8(ci + 0x42); kind = k === 2 || k === 4 ? 'cont' : 'comp'; } }
  }
  REF_STATS.n++; REF_STATS.kinds[kind] = (REF_STATS.kinds[kind] ?? 0) + 1;
  const x: RefFixture = { kind, compId: comp ? m.s32(comp) : -1, compNation: comp ? id(m.u32(comp + 0x5d)) : -1, compCont: comp ? id(m.u32(comp + 0x59)) : -1,
    home: natOf(home), away: natOf(away) };
  const g = { cmRefs: { recs: { length: m.s32(mgr + 4) }, nat }, nations: { length: N }, cmNationCont: cont } as unknown as GameState;
  const idx = cmPickOfficial(g, x, (n) => c.rand(n));
  if (idx === null) return 0;
  if (m.u8((m.u32(mgr + 8) >>> 0) + m.s32((m.u32(0xae23e8) >>> 0) + 0x2b * idx))) REF_STATS.busy++;
  m.w16(out, idx + (process.env.REFSAB === "1" ? 1 : 0));   // REFSAB=1: kontrollen – en anden dommer skal fanges
  return (idx & ~0xff) | 1;
}

export function refAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x79c7b0) ? [{ adr: 0x79c7b0, name: 'cmOfficials.cmPickOfficial (0x79c7b0 af billedet)', f: refAd as PortAd['f'] }] : [];
}
