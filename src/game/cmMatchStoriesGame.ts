// Efterkampsfunktionen 0x6b74a0 (cm0102.exe 3.9.68, kaldt fra MATCH_DAY 0x6b5f00 efter 0x6b6cc0; noten ~/cm0102-engine/notes/6b74a0-match-stories.md)
// UDEN mediekæden: for hver post i [0xb67dc8] (kamprapporten 0x6d1cc0's liste: init_matchs historieposter + begivenhederne 0xa/0xb) sættes/ryddes
// kontraktens klager. Mediets kald 0x759610 (0x82), 0x72c1f0 (0x13/0xa/øvrige), 0x733a60 + [0xb67a44] (0x1e), 0x735840 (0xa: false) og 0x7daf50 (0xb)
// er ikke porteret – deres egne tal trækkes ikke. Talrækken: originalens ene pulje (0x90cfc0) efter 0x6b6cc0; her en egen række pr. kamp
// cmRand(frø, dag, 0x6b74a0, hjemme, ude) som 0x6b6cc0 (cmStoriesGame.ts).
import type { Fixture, GameState, Player } from './types';
import { cmFlagClear, cmFlagSet, cmRand, curRep, postHooks, withFlagCtx, type CmContract } from './cmPlayerData';
import { addDisPerson, hidOf, managerStaff } from './cmRelations';
import { natOfClub } from './cmVirtual';
import { isHumanClub } from './humans';
import { ageOn } from './dates';

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
const dayNumOf = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);

/** 0x4cf5f0(staff, klub): spillerens kontrakt med klubben (lejeklubben: lejekontrakten) – null = ingen */
function contractWith(p: Player, club: number): CmContract | null {
  if (p.club !== club) return null;
  return (p.loan ? p.loan.cmK ?? null : p.cmContract ?? null) as CmContract | null;
}

/** 0x6b74a0(fixture): posterne i rækkefølge */
export function afterMatchStories6b74a0(g: GameState, f: Fixture, items: { staff: number; club: number; d8: number; type: number }[]): void {
  const rand = cmRand(g.seed, dayNumOf(g.date), 0x6b74a0, f.home, f.away);
  for (const it of items) {
    const club = it.club;
    if ((club !== f.home && club !== f.away) || natOfClub(club) !== null) continue;          // 0x6b74fe–0x6b7516
    const type = s16(it.type);
    if (type === 0x82 || type === 0xb) continue;                                              // 0x759610 / 0x7daf50 (medierne – ikke porteret)
    const p = g.players[it.staff];
    if (!p) continue;
    const K = contractWith(p, club);
    if (!K) continue;
    const prof = s8(hidOf(p, 'professionalism')), pres = s8(hidOf(p, 'pressure'));
    withFlagCtx(g, p, rand, () => {
      if (type === 0x13) {
        const b40 = K.b40 ?? 0;
        if (it.d8 === 0) {                                                                    // 0x6b759c–0x6b75c7
          if (b40 & 0x40) K.b40 = b40 & ~0x40;                                                // 0x8676d0(0x40)
          if (K.b45 & 0x2000000) cmFlagClear(K, 0x2000000);                                   // 0x8674e0
        } else if ((b40 & 0x40 && prof < 6) || rand(prof) === 0) {                            // 0x6b75cc–0x6b75ea
          // 0x72c1f0(staff, klub, 0x13, fixture, 0) (medierne)
          if (!(K.b45 & 0x2000000)) cmFlagSet(K, 0x2000000);                                  // 0x6b7602–0x6b7618
        } else if (!(b40 & 0x40)) K.b40 = (b40 | 0x40) >>> 0;                                 // 0x867560(0x40) (transferønsket: som 0x867700 – ikke her)
      } else if (type === 0xa) {
        cmFlagSet(K, 0x4000000);                                                              // 0x6b767d
        const r1 = rand(s8(hidOf(p, 'temperament'))), r2 = rand(5);                         // 0x6b7692 / 0x6b769b
        // 0x735840(staff) (medierne) = false
        if (r1 < r2 || (K.b45 >>> 0) !== 0x4000000) {
          if (rand(2000) + 4500 < s16(curRep(p))) { /* 0x72c1f0(staff, klub, 0xa, fixture, 0) (medierne) */ }
        }
      } else if (type === 0x1e) {
        const r1 = rand(pres), r2 = rand(10);                                                 // 0x6b7758 / 0x6b7761
        if (r1 < r2) cmFlagSet(K, 0x40000);                                                   // 0x6b7776
        // 0x733a60(post, fixture) (medierne); 0x600a50(klub, 1, 1, 0, 0) = 0 og managerens np +0x14 > 15 → 0x547af0(manager, staff, 1)
        const m = isHumanClub(club) ? null : managerStaff(g, club);
        if (m?.cmNp && s8(m.cmNp[0x14 - 0x0e]) > 15) addDisPerson(m, p.id, true, rand);
      } else {
        const age = s8(ageOn(p.dob, g.date));                                                 // staff +0x18
        const r1 = rand(pres);
        const r2 = rand(age < 24 && prof < 15 ? 15 : age < 32 ? 8 : 6);                      // 0x6b78f5–0x6b7940
        if (r1 < r2) cmFlagSet(K, 0x40000);                                                   // 0x6b7955
        // 0x72c1f0(staff, klub, type, fixture, 0) (medierne)
      }
    });
  }
}
postHooks.stories = afterMatchStories6b74a0;
