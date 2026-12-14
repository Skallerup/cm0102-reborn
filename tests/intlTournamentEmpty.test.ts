// International ▸ Tournament uden en igangværende slutrunde (fx 19.7.2026 på 2026/27) må ikke være en tom side: originalens "Group Stage".
// Landskampe åbnes som samme kampskærm som en ligakamp (PlayedMatchClassic), også uden kamprapport (venskabskamp/kvalifikation) – og alle
// landskampslister linker dertil via rute-id'et fra intlMatchKey.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => {
  const gl = globalThis as Record<string, unknown>;
  const store = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  gl.window ??= Object.assign(globalThis, { addEventListener: () => {}, removeEventListener: () => {}, location: { search: '', hash: '', pathname: '/' } });
  gl.localStorage ??= store; gl.sessionStorage ??= store;
  gl.document ??= { addEventListener: () => {}, documentElement: { dataset: {}, style: {} }, createElement: () => ({ style: {} }), head: { appendChild: () => {} }, body: {} };
});
vi.mock('../src/ui/core', async (orig) => {
  const m = await orig<typeof import('../src/ui/core')>();
  const st = await import('../src/game/state');
  return { ...m, useGame: () => (st.hasGame() ? st.gs() : null), useNav: () => ({ nav: () => {}, back: () => {}, route: { name: 'international' } }), useRouteState: (_k: string, d: unknown) => [d, () => {}] };
});
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { setGame } from '../src/game/state';
import type { GameState } from '../src/game/types';

import { ClassicInternational, nextMajor } from '../src/ui/screens/International';

function mini(date: string): GameState {
  return {
    season: 2026, date, draft: false, options: { mode: 'authentic' }, userClub: 1, offers: [], news: [], fixtures: {}, comps: {}, leagues: {}, clubs: { 1: { id: 1, name: 'X', short: 'X', nation: 0, league: 'x', colors: ['#800000', '#fff'] } },
    nations: [{ code: 'ENG', name: 'England' }], players: {}, staff: {}, reports: {}, manager: {}, intl: { results: [], history: [] },
  } as unknown as GameState;
}

describe('International ▸ Tournament uden slutrunde', () => {
  it('næste VM/EM', () => {
    expect(nextMajor('2026-07-19')).toBe('euro'); // 2028
    expect(nextMajor('2026-03-01')).toBe('wc');
    expect(nextMajor('2001-07-19')).toBe('wc'); // 2002
    expect(nextMajor('2002-07-01')).toBe('euro'); // 2004
  });
  for (const d of ['2026-07-19', '2001-07-19']) {
    it(`viser Group Stage, ikke en tom side (${d})`, () => {
      setGame(mini(d));
      const html = renderToString(createElement(ClassicInternational, { tab: 'tournament', setTab: () => {} }));
      expect(html).toContain('cx-subtitle');
      expect(html).toContain('Group Stage');
    });
  }
});
