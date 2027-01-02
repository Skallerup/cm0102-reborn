// Originalens dommerpuljer ved spilstarten (0x79bf60 – src/game/cmOfficials.ts): filteret pr. land, ranges pr. turnering og fallback uden data.
import { describe, expect, it } from 'vitest';
import { buildCmOfficials, cmOfficialsSeasonStart, cmPickOfficial, officialOf, officialsForComp, officialsForNation, OF } from '../src/game/cmOfficials';
import type { NameTab } from '../src/game/cmNames';
import type { GameState } from '../src/game/types';

/** en fuldt udfyldt post (ingen tilfældige felter): nøgle 100·b28 + w22 */
const row = (nat: number, b28: number, w22: number, last = 'X'): NonNullable<GameState['officials']>[number] =>
  ['A', last, nat, 10, 10, 0, 1, 1970, 100, 100, w22, 10, 10, b28, 10, 10];

function game(officials: NonNullable<GameState['officials']>, comps: GameState['comps'], active: number[]): GameState {
  return { seed: 7, nations: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], officials, comps, activeNations: active,
    cmNationRep: [10, 10, 0], cmNationCont: [1, 1, -1], cmCompRep: { 1: 5, 2: 3 }, names: {} } as unknown as GameState;
}
const league = (id: number, nation: number, teams: number) =>
  ({ id: `CM${id}`, type: 'league', nation, tier: 1, clubs: Array.from({ length: teams }, (_, i) => i) }) as unknown as GameState['comps'][string];

describe('cmOfficials 0x79bf60', () => {
  it('genbruger navnelisterne for alle nye dommere uden at blande databaser', () => {
    const g = game([row(0, 10, 50)], { CM1: league(1, 0, 20) }, [0]);
    for (const prefix of ['A', 'B']) {
      let reads = 0;
      const table = (name: string): NameTab => {
        const text = Array(16).fill(name).join('|');
        const tab: NameTab = [text, Array(16).fill(1), [0, 16, 0, 0]];
        Object.defineProperty(tab, 0, { get() { reads++; return text; } });
        return tab;
      };
      const names539 = { first: table(prefix + '1'), second: table(prefix + '2') };
      const refs = buildCmOfficials(g, { names539 })!.recs.filter(x => x[OF.last] !== 'X');
      expect(refs).toHaveLength(24); // 19 fra landets liste og 5 fra hele tabellen
      expect(refs.every(x => x[OF.first] === prefix + '1' && x[OF.last] === prefix + '2')).toBe(true);
      expect(reads).toBeLessThanOrEqual(4); // højst tomhedstjek og opdeling pr. tabel
    }
  });

  it('ikke-valgt land: gruppens første post smides væk, derefter 6 (0x79bffa)', () => {
    // land 0 er første gruppe (beholdes fra første post), land 1 mister sin bedste
    const rows = [row(0, 10, 50), ...Array.from({ length: 9 }, (_, i) => row(1, 10, 100 - i, `L${i}`))];
    const r = buildCmOfficials(game(rows, {}, []))!;
    const n1 = r.recs.filter((x) => x[OF.nation] === 1 && x[OF.last].startsWith('L'));
    // land 0 (1 post < 5) får nye – 0x79c5c0 sorterer hele tabellen stigende (0x79d480)
    expect(n1.map((x) => x[OF.last])).toEqual(['L6', 'L5', 'L4', 'L3', 'L2', 'L1']);
  });

  it('valgt land: 61, ranges pr. liga efter omdømme (+0x69) stigende, delt ligeligt', () => {
    const rows = Array.from({ length: 70 }, (_, i) => row(0, 15, 150 - i));
    const r = buildCmOfficials(game(rows, { CM1: league(1, 0, 20), CM2: league(2, 0, 24) }, [0]))!;
    const n = officialsForNation({ cmRefs: r } as GameState, 0)!;
    expect(n.count).toBe(61);                 // behov (24/2 + 10)·2 = 44 < 61 → ingen nye
    const c2 = officialsForComp({ cmRefs: r } as GameState, 'CM2', 0)!, c1 = officialsForComp({ cmRefs: r } as GameState, 1, 0)!;
    expect(c2).toEqual({ start: n.start, count: 30 });       // CM2 har lavest omdømme → første halvdel
    expect(c1).toEqual({ start: n.start + 30, count: 30 });
  });

  it('for få: 0x79c5c0 genererer op til behovet; land uden kontinent (+0x71) får ingen', () => {
    const r = buildCmOfficials(game([row(0, 10, 50)], { CM1: league(1, 0, 20), CM9: league(9, 2, 20) }, [0]))!;
    expect(officialsForNation({ cmRefs: r } as GameState, 0)!.count).toBe(20);
    expect(r.recs.filter((x) => x[OF.nation] === 0).length).toBe(20);
    expect(r.recs.filter((x) => x[OF.nation] === 2).length).toBe(0);
    // land 1 uden turneringer og < 5: min(+0x8e, 5) = 5 nye
    expect(r.recs.filter((x) => x[OF.nation] === 1).length).toBe(5);
    // udfyldte felter ligger i originalens intervaller
    for (const x of r.recs) for (const k of [OF.b24, OF.b25, OF.b26, OF.b27, OF.b28, OF.b29, OF.b2a]) expect(x[k]).toBeGreaterThanOrEqual(1);
  });

  it('gamle 6-felts poster (gemte spil) fyldes ud og er deterministiske', () => {
    const old = [['A', 'B', 0, 12, 0, 1669], ['C', 'D', 0, 0, 0, -2]] as NonNullable<GameState['officials']>;
    const a = buildCmOfficials(game(old, {}, [0]))!, b = buildCmOfficials(game(old, {}, [0]))!;
    expect(a).toEqual(b);
    expect(a.recs.every((x) => x[OF.year] >= 1960 && x[OF.year] < 1970)).toBe(true);
    expect(buildCmOfficials({ ...game([], {}, []), officials: undefined } as GameState)).toBeNull();
  });
});

describe('cmOfficials 0x79c7b0 / 0x79cee0', () => {
  const setup = () => {
    const rows = Array.from({ length: 70 }, (_, i) => row(0, 15, 150 - i));
    const g = game(rows, { CM1: league(1, 0, 20), CM2: league(2, 0, 24) }, [0]);
    g.cmRefs = buildCmOfficials(g)!;
    return g;
  };
  const draws = (xs: number[]) => { let i = 0; return (n: number) => { const v = xs[i++] ?? 0; return n <= 0 ? 0 : v % n; }; };

  it('liga: start + rand(antal − 1) i turneringens range; venskab: hjemmeholdets lands dommere', () => {
    const g = setup();
    const c1 = officialsForComp(g, 1, 0)!;
    expect(cmPickOfficial(g, { kind: 'comp', compId: 1, compNation: 0, compCont: -1, home: 0, away: 0 }, draws([7]))).toBe(c1.start + 7);
    // sidste i range trækkes aldrig direkte (rand(antal − 1))
    expect(cmPickOfficial(g, { kind: 'comp', compId: 1, compNation: 0, compCont: -1, home: 0, away: 0 }, draws([c1.count - 1]))).toBe(c1.start);
    const n = officialsForNation(g, 0)!;
    expect(cmPickOfficial(g, { kind: 'friendly', compId: -1, compNation: -1, compCont: -1, home: 0, away: 0 }, draws([3]))).toBe(n.start + 3);
    expect(cmPickOfficial(g, { bg: true, kind: 'comp', compId: 1, compNation: 0, compCont: -1, home: 0, away: 0 }, draws([3]))).toBeNull();
  });

  it('kontinental: et land i verdensdelen, som ingen af holdene er fra – den øverste fjerdedel ([0x969530] −0,75, [0x9689e0] 0,25)', () => {
    const g = setup();
    // land 1 (kontinent 1) har 5 dommere; hjemme = land 0 → n0 = 0 springes over → land 1
    const n1 = officialsForNation(g, 1)!;
    const idx = cmPickOfficial(g, { kind: 'cont', compId: 326, compNation: -1, compCont: 1, home: 0, away: 2 }, draws([0, 0]));
    expect(n1.count).toBe(5);
    expect(idx).toBe(n1.start + Math.floor(5 * 0.75));     // antal' = floor(5·0,25) = 1 → start
    expect(officialOf(g, idx)!.discipline).toBeGreaterThan(0);
  });

  it('sæsonstarten: over 45 år udskiftes altid, statistikken følger ikke med; yngre røres ikke', () => {
    const g = setup();
    const c1 = officialsForComp(g, 1, 0)!;
    const old = g.cmRefs!.recs[c1.start], young = g.cmRefs!.recs[c1.start + 1];
    old[OF.year] = 1950; young[OF.year] = 1975;
    const keep = [...young];
    cmOfficialsSeasonStart(g, '2002-07-01');
    expect(old[OF.year]).toBeGreaterThanOrEqual(2002 - 27);
    expect(old[OF.year]).toBeLessThan(2002 - 27 + 5);
    expect(old[OF.b25]).toBeGreaterThanOrEqual(0);
    expect(old[OF.b25]).toBeLessThanOrEqual(20);
    expect(young).toEqual(keep);
  });
});
