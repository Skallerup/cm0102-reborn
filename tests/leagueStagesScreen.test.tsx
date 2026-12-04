// Ligaskærmen (CM 01/02 Football League First Division, billede 4/12): Stages-fanen med Round-/Stage-menuerne og play-off-rækkerne med samlet resultat og "e". Render uden DOM.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => {
  const gl = globalThis as Record<string, unknown>;
  const store = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  gl.window ??= Object.assign(globalThis, { addEventListener: () => {}, removeEventListener: () => {}, location: { search: '', hash: '', pathname: '/' } });
  gl.localStorage ??= store; gl.sessionStorage ??= store;
  gl.document ??= { addEventListener: () => {}, documentElement: { dataset: {}, style: {} }, createElement: () => ({ style: {} }), head: { appendChild: () => {} }, body: {} };
});
const route = vi.hoisted(() => ({ current: { name: 'competitions', state: {} as Record<string, unknown> } }));
vi.mock('../src/ui/core', async (orig) => {
  const m = await orig<typeof import('../src/ui/core')>();
  const st = await import('../src/game/state');
  const useNav = () => ({ route: route.current, nav: () => {} });
  const useRouteState = <T,>(key: string, init: T) => { const s = route.current.state; if (!(key in s)) s[key] = init; return [s[key] as T, (v: T) => { s[key] = v; }] as const; };
  return { ...m, useRouteState, useGame: () => (st.hasGame() ? st.gs() : null), useNav };
});
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { setGame } from '../src/game/state';
import { LeagueStages } from '../src/ui/screens/LeagueStagesClassic';
import { defaultPlayoffRound, hasPlayoff, playoffOf, playoffRows } from '../src/game/cmPlayoffView';
import { setLang } from '../src/i18n';
import type { Competition, GameState } from '../src/game/types';

function mini() {
  const club = (id: number, name: string) => ({ id, name, short: name, nation: 0, league: 'CM8', stadium: 'x', manager: 0, colors: ['#800000', '#ffffff'] });
  const lg = { id: 'CM8', name: 'Football League First Division', type: 'league', nation: 0, tier: 2, clubs: [1, 2, 3, 4], table: [], ties: [], stage: '', finished: true, pending: 0 } as unknown as Competition;
  const po = { id: 'PO-CM8', name: 'Football League First Division Playoff', type: 'playoff', nation: 0, tier: 0, clubs: [1, 2, 3, 4], table: [], stage: 'SF', finished: true, pending: 0, meta: { cmPo: 'ENG_PO1', spec: { seeds: [['CM8', 6]] } },
    ties: [{ id: 1, a: 1, b: 2, legs: 2, stage: 'SF', winner: 2, fx: [1, 2] }, { id: 2, a: 3, b: 4, legs: 2, stage: 'SF', winner: 3, fx: [3, 4] }] } as unknown as Competition;
  const fx = (id: number, tieId: number, leg: number, home: number, away: number, hg: number, ag: number, et = false) => ({ id, comp: 'PO-CM8', date: `2002-05-${10 + id}`, home, away, tieId, leg, stage: 'SF', round: 1, result: { hg, ag, ...(et ? { et: true } : {}) } });
  const fixtures = Object.fromEntries([fx(1, 1, 1, 2, 1, 2, 2), fx(2, 1, 2, 1, 2, 1, 2, true), fx(3, 2, 1, 4, 3, 1, 0), fx(4, 2, 2, 3, 4, 3, 1)].map((f) => [f.id, f]));
  const g = { season: 2001, date: '2002-06-20', draft: false, options: { mode: 'authentic' }, userClub: 9, nations: [{ code: 'ENG', name: 'England' }], players: {}, staff: {}, reports: {}, fixtures, comps: { CM8: lg, 'PO-CM8': po },
    leagues: { CM8: { name: lg.name, nation: 0, tier: 2 } }, clubs: { 1: club(1, 'Sheff Wed'), 2: club(2, 'Walsall'), 3: club(3, 'Wolves'), 4: club(4, 'W.B.A.') } } as unknown as GameState;
  return { g, lg, po };
}

describe('Ligaens Stages-fane med play-off', () => {
  it('rækkerne: sidste kamps hjemme/ude og resultat, samlet mål over to kampe, "e" ved forlænget spilletid', () => {
    const { g, po, lg } = mini();
    expect(hasPlayoff(g, lg)).toBe(true);
    expect(playoffOf(g, lg)).toBe(po);
    const rows = playoffRows(g, po, 'SF');
    expect(rows.map((r) => [r.home, r.away, r.homeAgg, r.awayAgg, r.et])).toEqual([[1, 2, 3, 4, true], [3, 4, 3, 2, false]]);
    expect(rows[0].fixture!.result).toEqual({ hg: 1, ag: 2, et: true });
    expect(defaultPlayoffRound(po)).toBe('SF');
  });
  it('tegner Round/Stage-menuerne, overskriften og rækkerne som billedet', () => {
    setLang('en');
    const { g, lg } = mini();
    setGame(g);
    route.current = { name: 'competitions', state: {} };
    const html = renderToString(createElement(LeagueStages, { comp: lg }));
    for (const s of ['Round', 'Stage', 'Playoff Semi Final', 'Sheff Wed', 'Walsall', 'Wolves', 'W.B.A.', '1:2', '3:1', 'D1', 'cx-po-mark">e<']) expect(html, s).toContain(s);
  });
});
