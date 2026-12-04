// Ejerens fund 4/12: (1) Back fra en spiller i bytteoversigten (Respond på et bud på egen spiller) skal føre ét skridt tilbage til bytteoversigten –
// Inbox' Respond og budpanelets visning/vilkår ligger i rutetilstanden (useRouteState), som følger historikken; (2) nyheden om et bud på menneskets
// spiller viser buddets aktuelle beløb (0x8d3520 læser buddet levende), også efter at computeren har hævet buddet efter menneskets modbud.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => {
  const gl = globalThis as Record<string, unknown>;
  const store = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  gl.window ??= Object.assign(globalThis, { addEventListener: () => {}, removeEventListener: () => {}, location: { search: '', hash: '', pathname: '/' } });
  gl.localStorage ??= store; gl.sessionStorage ??= store;
  gl.document ??= { addEventListener: () => {}, documentElement: { dataset: {}, style: {} }, createElement: () => ({ style: {} }), head: { appendChild: () => {} }, body: {} };
});
const route = vi.hoisted(() => ({ current: { name: 'inbox', state: {} as Record<string, unknown> } }));
vi.mock('../src/ui/core', async (orig) => {
  const m = await orig<typeof import('../src/ui/core')>();
  const st = await import('../src/game/state');
  const useNav = () => ({ route: route.current, nav: () => {} });
  const useRouteState = <T,>(key: string, init: T | (() => T)) => { const s = route.current.state; if (!(key in s)) s[key] = typeof init === 'function' ? (init as () => T)() : init; return [s[key] as T, (v: T) => { s[key] = v; }] as const; };
  return { ...m, useRouteState, useGame: () => (st.hasGame() ? st.gs() : null), useNav };
});
// serverrendering uden getServerSnapshot: læs butikkerne direkte
vi.mock('react', async (orig) => { const m = await orig<typeof import('react')>(); return { ...m, default: m, useSyncExternalStore: (_s: unknown, get: () => unknown) => get() }; });
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { setLang, t } from '../src/i18n';
import { BidPanel } from '../src/ui/screens/TransferStatusClassic';
import { ClassicNegotiation } from '../src/ui/screens/NegotiationClassic';

describe('forhandlingspaneler: valgene ligger i rutetilstanden (Back går ét skridt)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const vejle = world.clubs.find((c) => c[1].startsWith('Vejle'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: vejle, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  setLang('en');

  it('eget bud: byttevisningen og vilkårene ligger i rutetilstanden', () => {
    const p = Object.values(g.players).find((x) => x.club !== vejle && x.club > 0 && g.clubs[x.club])!;
    route.current = { name: 'player', state: {} };
    const plain = renderToString(createElement(BidPanel, { p, loan: false, onClose: () => {}, onSent: () => {} }));
    expect(plain).not.toContain(t('cl.bid.addTitle', { player: p.last }));
    const st = route.current.state as Record<string, { fee: number }>;
    expect(st[`mybid${p.id}.terms`]).toBeTruthy();   // vilkårene bor i rutetilstanden
    route.current = { name: 'player', state: { [`mybid${p.id}.exch`]: true, [`mybid${p.id}.terms`]: st[`mybid${p.id}.terms`] } };
    expect(renderToString(createElement(BidPanel, { p, loan: false, onClose: () => {}, onSent: () => {} }))).toContain(t('cl.bid.addTitle', { player: p.last }));
  });

  it('lejebud og kontraktforhandling: valgene bevares i rutetilstanden', () => {
    const p = squad(vejle)[0];
    route.current = { name: 'player', state: {} };
    renderToString(createElement(ClassicNegotiation, { renewPid: p.id, onClose: () => {} }));
    const keys = Object.keys(route.current.state);
    expect(keys.some((k) => k.endsWith('.wage'))).toBe(true);
    expect(keys.some((k) => k.endsWith('.cl'))).toBe(true);
    // et valgt løn overlever en ny tegning
    const wk = keys.find((k) => k.endsWith('.wage'))!;
    route.current.state[wk] = 777_000;
    renderToString(createElement(ClassicNegotiation, { renewPid: p.id, onClose: () => {} }));
    expect(route.current.state[wk]).toBe(777_000);
  });
});
