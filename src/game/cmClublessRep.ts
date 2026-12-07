// Klubløse spilleres omdømme (cm0102.exe 3.9.68, staff-dagen 0x5ce2d0, blokken 0x5d3539–0x5d366b).
//
// 0x5ce2d0 gennemgår hver dag staff-tabellen. En spiller uden kontraktklub ([esp+0x1c] = 0 – kontrakten 0x4cf5a0 → klubben, ellers staff +0x39
// for job 5/0xc) behandles kun på dag id % 365, +120 og +240 (0x5ce412–0x5ce449), når hans nuværende omdømme (spillerpost +0xb) er mindst 4750
// (0x5ce47b), eller når (id % 7) + dagen = 0 (0x5ce483–0x5ce496). Efter spillerdelen (kontrakt-grenen springes over: esi = 0 → 0x5d352d) kommer:
//   days = (år − staff +0x40)·365 − staff +0x3e + dagen i året          (dage siden han blev klubløs / kom til klubben)
//   thr  = 2·landskampe (staff +0x22, u8) + 60
//   days > thr og days < 525 (0x20d) og spillerpost:
//     r = rand(days − thr); rand(30) < landskampe → r = r/2 (mod nul)
//     r > 0: +0xb = ftol(max(12,5·CA, +0xb − r)); +9 = ftol(max(12,5·CA, +0xb' − r)); +0xd = max(5·CA, +0xb' − r)
// Konstanten [0x96afc8] = 12,5. Oraklet (s1-3.9.60-e1): spillere over 4750 i nuværende omdømme falder dagligt (fx 5500/5500/50 → 5414/5457/5414),
// de øvrige tre gange om året – derfor de mange klubløse med +9 = +0xd i ejerens gem (Player Search-gabet 7/12).
import type { GameState, Player } from './types';
import { cmBodyOn, cmGenerated, cmRand, repMemOf } from './cmPlayerData';
import { cmInMemory, pairOf } from './cmRetire';
import { dayNum } from './cmFitness';

const s16 = (v: number) => (v << 16) >> 16;
const ftol = (v: number) => Math.trunc(v);
/** staff +0x3e/+0x40 for en klubløs: datoen han blev klubløs (0x53c190), ellers databasens dato (klubløse: 1/1 i indlæsningsåret) */
const joinedPair = (g: GameState, p: Player) => pairOf(p.cmFreeSince ?? p.joined ?? p.cmJoined ?? g.date);

/** 0x5d3539–0x5d366b for én klubløs spiller (days = dage siden staff +0x3e/+0x40, caps = staff +0x22) */
export function applyStep(p: Player, days: number, caps: number, rand: (n: number) => number): boolean {
  const thr = 2 * caps + 60;
  if (days <= thr || days >= 525) return false;                                  // 0x5d3577 / 0x5d3585
  let r = s16(rand(days - thr));                                                 // 0x5d3596
  if (caps > rand(30)) r = s16(Math.trunc(r / 2));                               // 0x5d35a1–0x5d35bc
  if (r <= 0) return false;                                                      // 0x5d35c0
  const ca = s16(p.ca ?? 0);
  const mem = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
  const b0 = s16(Math.round(mem[1] * 50));
  const lo = ca * 12.5;                                                          // [0x96afc8]
  const b = s16(ftol(lo <= b0 - r ? b0 - r : lo));                               // 0x5d35cc–0x5d3613
  const h = s16(ftol(lo <= b - r ? b - r : lo));                                 // 0x5d3617–0x5d3654
  const d = s16(5 * ca > b - r ? 5 * ca : b - r);                                // 0x5d3658–0x5d366b
  p.cmRepMem = [repMemOf(h), repMemOf(b), repMemOf(d)];
  return true;
}

/** 0x5ce2d0's blok for spillere uden kontraktklub (dagligt, sim.ts newDay efter stabens gren). Egen talrække pr. spiller og dag. */
export function cmClublessRepDaily(g: GameState): void {
  if (!cmBodyOn(g) || g.draft) return;
  const d = new Date(`${g.date}T00:00:00Z`), y = d.getUTCFullYear();
  const doy = Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000);
  const day = dayNum(g.date);
  for (const p of Object.values(g.players)) {
    if (p.club || cmGenerated(g, p)) continue;                                    // [esp+0x1c] = 0
    if (p.nation === undefined || p.nation < 0) continue;                        // 0x5ce33c: staff +0x1a
    if (!p.cmRepMem && !p.cmRep) continue;                                       // spillerposten +0x61
    const a = p.id % 365, b = (a + 120) % 365, c = (b + 120) % 365;             // 0x5ce412–0x5ce449
    const cur = Math.round((p.cmRepMem ?? p.cmRep!)[1] * 50);
    if (doy !== a && doy !== b && doy !== c && cur < 0x128e && (p.id % 7) + doy !== 0) continue;
    if (!cmInMemory(g, p)) continue;                                             // kun personerne i originalens hukommelse
    const jp = joinedPair(g, p);
    const days = (y - Math.floor(jp / 1000)) * 365 - (jp % 1000) + doy;
    applyStep(p, days, (p.caps ?? 0) & 0xff, cmRand(g.seed ?? 0, p.id, day, 0x5d3539));
  }
}
