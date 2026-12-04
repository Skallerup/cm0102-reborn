// MATCH_DAY 0x6b4553: en reservekamp er menneskets egen kamp, når han styrer reserverne (0x600a50(klub, 0, fixture+0x44, mgr, 0) – 0x5fd480 ≠ 0
// og ikke på ferie) → 0x765480(mgr)+0xe2 = kampen, 0x4542f0(mgr, reserve = 1): dagsløkken stopper (g.pendingFixture), kampen spilles på
// kampskærmen med menneskets udskiftninger og efterbehandles som baggrundens reservekampe (0x6b5f00). Uden kontrol/på ferie: i baggrunden.
import { describe, expect, it, vi } from 'vitest';
// kampdagsskærmens modul (MatchDayClassic): kun dataene (matchDayComps) – UI-modulerne bagved læser window ved indlæsning (ingen DOM i vitest)
vi.mock('../src/ui/screens/PlayedMatchClassic', () => ({ PlayedMatchClassic: () => null }));
vi.mock('../src/ui/classic', () => ({ CxLink: () => null, clubRoute: () => ({}), compAbbr: (s: string) => s }));
vi.mock('../src/ui/screens/common', () => ({ Head: () => null }));
vi.mock('../src/ui/screens/Competitions', () => ({ ordinal: String }));
vi.mock('../src/ui/screens/Fixtures', () => ({ stageLabel: () => '' }));
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { continueGame, createLiveMatch, finishUserMatch, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { addDays } from '../src/game/dates';
import { RSV_COMP } from '../src/game/cmReserveMatches';
import { matchDayComps } from '../src/ui/screens/MatchDayClassic';
import type { GameState } from '../src/game/types';

describe('styret reservekamp stopper dagsløkken (MATCH_DAY 0x6b4553)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
  const ars = world.clubs.find((c) => c[2] === 'Arsenal')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs() as GameState;
  let nextId = -1000000900;
  /** en reservekamp i morgen; spil frem til den dag (eller til dagsløkken stopper). Menneskets førsteholdskampe undervejs (fx en
   *  venskabskamp, hvis datoer følger frøet/startdataene) spilles hurtigt og tæller ikke – testen måler kun reservekampen. */
  const toRsvDay = () => {
    const id = nextId--;
    const date = addDays(g.date, 1);
    g.cmRsv!.fx.push({ id, date, home: mu, away: ars });
    const step = () => {
      let r = continueGame();
      for (let k = 0; k < 4 && r.match && r.match !== id && g.fixtures[r.match]?.comp !== RSV_COMP; k++) { quickPlayUserMatch(); r = continueGame(); }
      return r;
    };
    let r = step();
    for (let i = 0; i < 4 && !r.match && g.date < date; i++) r = step();
    if (!r.match && g.date === date && !g.dayDone) r = step();
    return { id, r };
  };

  it('uden kontrol: reservekampen spilles i baggrunden – dagsløkken stopper ikke', () => {
    expect(g.cmRsv).toBeTruthy();
    const { id, r } = toRsvDay();
    expect(r.match).toBeUndefined();
    expect(g.pendingFixture).toBeFalsy();
    expect(g.fixtures[id]).toBeUndefined();
    expect(g.cmRsv!.last?.[mu]?.id).toBe(id);
  });

  it('med kontrol: kampen bliver menneskets (pendingFixture, comp Reserve), han skifter selv, efterbehandlingen som i baggrunden', () => {
    expect(applyAction({ t: 'ctrlRes', on: true })).toBe('ok');
    const { id, r } = toRsvDay();
    expect(r.match).toBe(id);
    expect(g.pendingFixture).toBe(id);
    const f = g.fixtures[id];
    expect(f.comp).toBe(RSV_COMP);
    expect(g.dayDone).toBeFalsy();
    // ejerens fejl 4/12 ("Kampprogram / Aftenens kamp: Runde 0, Man Utd v Tottenham, FPL – ingen turnering"): reservekampen hører ikke til
    // nogen turnering – kampdagsskærmen viser kun turneringernes kampe, reservekampen åbner direkte på reservesiden (0x4542f0 reserve = 1)
    const md = matchDayComps(g, id);
    expect(md.comps).not.toContain(RSV_COMP);
    expect(md.today.some((x) => x.id === id)).toBe(false);
    // kampskærmen: menneskets side uden computerens udskiftninger (genvalget 0x6c57b1 med 0x5fd480 ≠ 0)
    const live = createLiveMatch(f);
    const rep = live.runToEnd();
    finishUserMatch(rep);
    expect(g.pendingFixture).toBeNull();
    expect(g.dayDone).toBe(true);
    expect(g.cmRsv!.last?.[mu]?.id).toBe(id);
    expect(g.fixtures[id].result).toEqual(expect.objectContaining({ hg: rep.stats[0].goals, ag: rep.stats[1].goals }));
    // næste dag: kampen ligger kun i reservevisningen (g.cmRsv), ikke i g.fixtures/g.reports
    continueGame();
    expect(g.fixtures[id]).toBeUndefined();
    expect(g.reports[id]).toBeUndefined();
  });

  it('på ferie (0x600a50 b = 0): assistenten – kampen spilles i baggrunden', () => {
    g.manager.holiday = { days: 7 } as never;
    try {
      const { id, r } = toRsvDay();
      expect(r.match).toBeUndefined();
      expect(g.fixtures[id]).toBeUndefined();
      expect(g.cmRsv!.last?.[mu]?.id).toBe(id);
    } finally { delete (g.manager as { holiday?: unknown }).holiday; applyAction({ t: 'ctrlRes', on: false }); }
  });
});
