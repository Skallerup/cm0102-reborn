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
import { BidPanel, IncomingBidPanel, bidRouteKey } from '../src/ui/screens/TransferStatusClassic';
import type { TransferOffer } from '../src/game/types';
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
  // Ejerens fund 6/12: "X har givet et sidste bud … Jeg har trykket ja, men der sker ikke noget" (væk efter genindlæsning). Samme bud (id) kommer
  // igen som endeligt bud efter menneskets modbud (0x8c0810); rutetilstanden fra modbudsrunden ("Negotiate?" + de ændrede vilkår) stod tilbage,
  // så det sidste bud åbnede i "Negotiate?", og Ja sendte et modbud, som et endeligt bud ignorerer. Hver runde har sin egen tilstand.
  it('det sidste bud åbner frisk (ikke i forrige rundes "Negotiate?")', () => {
    const p = squad(vejle)[0];
    const buyer = Object.values(g.clubs).find((c) => c.id !== vejle && c.league === g.clubs[vejle].league)!;
    const o = { id: 990001, player: p.id, buyer: buyer.id, seller: vejle, fee: 1_000_000, status: 'pending', date: g.date } as unknown as TransferOffer;
    g.offers.push(o);
    try {
      const k1 = bidRouteKey(o);
      // modbudsrunden: mennesket ændrede beløbet og svarede Ja på "Negotiate?" (panelet lukket uden at rydde i den gamle kode)
      route.current = { name: 'inbox', state: { [`${k1}ask`]: 'counter', [`${k1}terms`]: { fee: 2_000_000 } } };
      o.fee = 1_500_000; o.final = true;   // computerens endelige bud på samme bud
      expect(bidRouteKey(o)).not.toBe(k1);
      const html = renderToString(createElement(IncomingBidPanel, { offer: o, onClose: () => {} }));
      expect(html).not.toContain(t('cl.bid.negotiateQ', { player: `${p.first} ${p.last}`.trim() }));
      expect(html).toContain(`>${t('cl.bid.accept')}<`);
      expect(html).not.toMatch(/disabled=""[^>]*>Accept</);
    } finally { g.offers = g.offers.filter((x) => x.id !== o.id); }
  });
});
