// Fejlrapport #50: en positiv mediehistorie (cmbh.*) kunne få tom brødtekst. Ingen 0xbdd-type må give tom tekst på noget sprog.
import { describe, expect, it, vi } from 'vitest';
import { cmBddBody } from '../src/ui/cmMediaNews';
import { ensureLang, setLang } from '../src/i18n';
import type { GameState, NewsItem } from '../src/game/types';

const g = {
  clubs: { 1: { name: 'Everton', short: 'Everton', nation: 0, league: 'pl' }, 2: { name: 'AS Roma', short: 'Roma', nation: 1, league: 'pl' } },
  nations: [{ name: 'England', adj: 'English' }, { name: 'Italy', adj: 'Italian' }, { name: 'Brazil', adj: 'Brazilian' }, { name: 'Germany', adj: 'German' }],
  leagues: { pl: { name: 'English Premier Division' } }, userClub: 1, manager: { nation: 0 },
} as unknown as GameState;
const LANGS = ['en', 'da', 'sv', 'nb', 'de', 'fr', 'es', 'it', 'pt', 'tr'] as const;

describe('ingen 0xbdd-nyhed har tom brødtekst (alle sprog)', () => {
  for (const l of LANGS) it(l, async () => {
    await ensureLang(l); setLang(l);
    const base = { player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', m: 0x240, s0: 196, a18: 25, b22: 0, F: 0, mk: 1, club: 1, c4: 0 };
    const empty: string[] = [];
    const check = (p: Record<string, string | number>) => {
      const s = cmBddBody(g, { params: { ...base, ...p } } as unknown as NewsItem);
      if (!s.trim() || /[{}]|cmbb\.|cmbp\./.test(s)) empty.push(JSON.stringify(p));
    };
    for (const t of [0x2a, 0x2b, 0x2f, 0x31, 0x33])
      for (let v = 0; v < 9; v++) for (const club of [1, 2]) for (const F of [0, 0x40000]) check({ t, v, club, F });
    for (let v = 0; v < 9; v++) for (const gs of [[2, 0], [1, 1], [0, 3]]) for (const hc of [0, 1]) for (const sg of [0, 1]) for (const it of [0, 1]) for (const pen of [0, 1, 2, 3, 4])
      for (const nat of [{ cnat: 'Brazil', onat: 'Germany' }, { club: 1, opp: 2 }])
        check({ t: 0x34, v, g0: gs[0], g1: gs[1], hc, cl: hc ? 1 : -1, sg, it, pen, comp: 'FIFA World Cup', st: 0, rd: 0, ...nat });
    expect(empty.slice(0, 5), `${l}: ${empty.length} tomme`).toEqual([]);
  });
});

// Selve visningen: NewsBody (Inbox) skal vise teksten for pressehistorierne (før #50 returnerede den null for cmbh.*)
describe('NewsBody viser pressehistoriens tekst', () => {
  it('cmbh.a39774 (0x34) giver tekst', async () => {
    vi.resetModules();
    vi.stubGlobal('window', { addEventListener() {}, removeEventListener() {}, dispatchEvent() { return true; }, matchMedia: () => ({ matches: false }), location: { search: '', hash: '', href: '' } });
    vi.doMock('../src/game/state', async (orig) => ({ ...(await orig<Record<string, unknown>>()), gs: () => new Proxy(g, { get: (o, k) => (k in o ? (o as never)[k] : {}) }) }));
    const { renderToStaticMarkup } = await import('react-dom/server');
    const { createElement } = await import('react');
    const { NewsBody, newsBody } = await import('../src/ui/screens/common');
    await ensureLang('en'); setLang('en');
    const n = { key: 'cmbh.a39774', params: { t: 0x34, v: 0, g0: 2, g1: 0, hc: 0, cl: -1, player: 'Marc Vaughan', playerLast: 'Vaughan', m: 0x240, s0: 196, a18: 25, b22: 0, F: 0, cnat: 'Brazil', onat: 'Germany', comp: 'FIFA World Cup', st: 0, rd: 0 } } as unknown as NewsItem;
    expect(newsBody(n)).not.toBe('');
    expect(renderToStaticMarkup(createElement(NewsBody, { n }))).toContain('Vaughan');
  });
});
