// Originalens hjemve-/tilpasningsklager i den daglige staff-opdatering 0x5ce2d0 (game_daily_staff_update), 0x5d304e–0x5d3362 – kontraktens
// +0x45 0x20000 (kan ikke falde til i et land med en anden kultur, nation +0x75) og 0x20 (kan ikke tilpasse sig – sproget), og udeblivelsen
// (AWOL 0x419840) for en utilfreds, illoyal spiller med navn. Grenen køres, når sprogindlæringen 0x5d2fb3 ikke sker i dag (kontraktens +0x4f
// lave nibble ≥ 10 eller rand ≠ 0 – cmLanguage.ts languageDay).
//   esi = kontrakten, ebp = staff, edi = [esp+0x1c] = kontraktens klub, [esp+0x40] = staff +0x61 (spillerposten), [esp+0x5c] = 0x548da0(staff,
//   klub) (den beundrede holdkammerat – cmFutureMore.ts admiredOf, beregnet 0x5ce4bb).
//   0x5d304e: klubbens land (+0x53) ≠ hans land (+0x1a) og ≠ hans andet land (+0x1e), Adaptability (+0x56) < 10 og rand(30) = 0, ellers intet.
//   d = dage siden kontraktens start (+0x25 dag/+0x27 år: (år − år′)·365 + dag − dag′).
//   0x5d30b2: (verdensomdømme +0xd > 7000 og klubbens verdensdel (nation +0x71) = hans) eller (hans verdensdel findes og ≠ Europa [0x9cfa10]) →
//   d = d/2 (cdq/sar – trunkeret); den beundrede holdkammerat har hans land → d = ftol(d·0,8).
//   0x5d311d: nation +0x75 forskellig: d > 50·(Professionalism + Loyalty + 16) + 20·(Adaptability − alder) + id % 200 → uden 0x20000 og 0x20:
//   +0x44 −5 og 0x867700(0x20000); ellers intet. (Ved d ≤ grænsen videre til 0x5d31ce.)
//   0x5d31ce: 50 < d < 500 og nibble²·15 + +0x44·1,5 − d < −150: uden 0x20 → +0x44 −50 og 0x867700(0x20); med 0x20 → +0x44 −10, og hvis han
//   ikke er udeblevet (0x418f60), intet aftalt skifte (0x8cca10), Loyalty < 5, rand(12) = 0, rand(Pressure) = 0, nuværende omdømme +0xb > 3250
//   og +0x44 < −50 → 0x419840(staff, 0, 0) (cmFine.ts goAwol).
//   0x5d332a (ellers): nibble ≥ 4, 0x20 og ikke udeblevet → 0x8674e0(0x20).
// Kun spil startet med modulet (g.cmHomesick – databaseuafhængig kontakt, nye spil med originalens bestyrelsesdata: nation +0x75/+0x71).
import type { GameState, Player } from './types';
import { ATTRS } from './attributes';
import { admiredHook, cmFlagClear, cmFlagSet, clubRepMem, curRep, homesickHook, type CmContract } from './cmPlayerData';
import { adaptOf } from './cmLanguage';
import { admiredOf, type FutX } from './cmFutureMore';
import { goAwol } from './cmFine';

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
const clamp100 = (v: number) => (v > 100 ? 100 : v < -100 ? -100 : v);
const sh = (p: Player, k: string) => p.attrs[ATTRS.indexOf(k as never)] || 10;
const dayNum = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);
/** Date +0 dag i året, +2 år */
const doy = (iso: string): [number, number] => { const y = +iso.slice(0, 4); return [dayNum(iso) - dayNum(`${y}-01-01`), y]; };

export function homesickDay(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, age: number, mates?: FutX['mates']): void {
  const club = g.clubs[p.club];
  if (!club) return;
  const cn = club.nation;
  if (cn === p.nation || cn === p.cmNation2) return;                           // 0x5d3054 / 0x5d305c
  const adapt = s8(adaptOf(p));
  if (adapt >= 10) return;                                                     // 0x5d3065
  if (rand(0x1e) !== 0) return;                                                // 0x5d306f
  const start = p.contract?.cmStart ?? p.joined ?? p.cmJoined;
  const [td, ty] = doy(g.date);
  let d = 0;
  if (start) { const [sd, sy] = doy(start); d = (ty - sy) * 365 - sd + td; }    // 0x5d3081–0x5d30b0 (u16 år, s16 dag)
  const rep = p.cmRepMem ?? p.cmRep;
  const world = rep ? Math.round(rep[2] * 50) : curRep(p), cur = rep ? Math.round(rep[1] * 50) : curRep(p);
  const cont = (n: number) => (n >= 0 ? g.cmNationCont?.[n] ?? -1 : -1);
  const pc = cont(p.nation);
  if ((s16(world) > 0x1b58 && cont(cn) === pc) || (pc >= 0 && pc !== (g.cmEurope ?? -1))) d = Math.trunc(d / 2);   // 0x5d30b2–0x5d30f0
  const A = admiredOf({ ...admX(g, p, c, age), mates });                        // [esp+0x5c] (0x5ce4bb)
  if (A && A.nation === p.nation) d = Math.trunc(d * 0.8);                     // 0x5d30fc: 0x9689b0 = 0,8
  const n75 = (n: number) => g.cmNationBoard?.[n]?.[0] ?? 0;
  if (n75(p.nation) !== n75(cn)) {                                             // 0x5d311d
    const prof = s8(sh(p, 'professionalism')), loy = s8(sh(p, 'loyalty'));
    const lim = 50 * (prof + loy + 16) + 20 * (adapt - age) + (p.id % 200);
    if (d > lim) {
      if (c.b45 & 0x20000 || c.b45 & 0x20) return;                             // 0x5d315f
      c.b44 = clamp100(s8(c.b44) - 5);
      cmFlagSet(c, 0x20000);                                                   // 0x5d3190/0x5d31ac/0x5d31c4
      return;
    }
  }
  const nib = (c.b4f ?? 0) & 0xf;
  // 0x5d31ce: 0x968940 = 1,5, 0x96afd0 = −150
  if (d > 0x32 && d < 0x1f4 && nib * nib * 15 + s8(c.b44) * 1.5 - d < -150) {
    if (!(c.b45 & 0x20)) {
      c.b44 = clamp100(s8(c.b44) - 50);
      cmFlagSet(c, 0x20);                                                      // 0x5d323f/0x5d3258/0x5d326e
      return;
    }
    c.b44 = clamp100(s8(c.b44) - 10);                                          // 0x5d3278
    if (p.injury?.key === 'awol') return;                                      // 0x418f60(staff, 0)
    if (p.contract?.futureClub) return;                                        // 0x8cca10(staff, 0)
    if (s8(sh(p, 'loyalty')) >= 5) return;                                     // 0x5d32c3
    if (rand(0xc) !== 0) return;
    if (rand(s8(sh(p, 'pressure'))) !== 0) return;                             // 0x5d32df: +0x5a
    if (s16(cur) <= 0xcb2) return;                                             // 0x5d32ff: spillerposten +0xb
    if (s8(c.b44) >= -50) return;                                              // 0x5d330b
    goAwol(g, p, rand, 0);                                                     // 0x5d3320: 0x419840(staff, 0, 0)
    return;
  }
  // 0x5d332a
  if (nib >= 4 && c.b45 & 0x20 && p.injury?.key !== 'awol') cmFlagClear(c, 0x20);
}

/** det 0x548da0 læser (cmFutureMore.ts admiredOf): Loyalty, Ambition, dage i klubben, klubbens omdømme og alderen */
function admX(g: GameState, p: Player, c: CmContract, age: number): FutX {
  const j = p.joined ?? p.cmJoined;
  return {
    g, p, c, club: g.clubs[p.club], age, loy: sh(p, 'loyalty'), amb: sh(p, 'ambition'),
    daysJoined: j ? dayNum(g.date) - dayNum(j) : 10000, crep: clubRepMem(g, p.club),
  } as FutX;
}

homesickHook.f = homesickDay;
admiredHook.f = (g, p, c, age, mates) => admiredOf({ ...admX(g, p, c, age), mates });
