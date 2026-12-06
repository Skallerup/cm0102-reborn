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
import { addDays } from '../src/game/dates';
import { act } from '../src/game/actions';
import { processOffers } from '../src/game/transfers';
import { termsOf } from '../src/game/cmTransferBid';
import { setLang, t } from '../src/i18n';
import { newsBody, newsParams } from '../src/ui/screens/common';
import { IncomingBidPanel, bidRouteKey } from '../src/ui/screens/TransferStatusClassic';
import type { TransferOffer } from '../src/game/types';

describe('bud på egen spiller: Back og beløbet i nyheden', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const vejle = world.clubs.find((c) => c[1].startsWith('Vejle'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: vejle, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  setLang('en');

  it('rutetilstanden bevarer bytteoversigten og vilkårene, når man går ind på en spiller og tilbage', () => {
    const p = squad(vejle).sort((a, b) => b.ca - a.ca)[0];
    const buyer = Object.values(g.clubs).find((c) => c.nation !== g.clubs[vejle].nation && c.rep > 60)!;
    const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: buyer.id, seller: vejle, fee: Math.max(100_000, p.value), loan: false, status: 'pending', created: g.date, respondBy: addDays(g.date, 5), maxFee: p.value * 3 };
    g.offers.push(o);
    // rute 1 (Inbox): Respond + byttevisningen + de valgte vilkår lagt i rutens tilstand (som Back-stakken beholder)
    const terms = { ...termsOf(o), fee: o.fee * 2 };
    route.current = { name: 'inbox', state: { [`${bidRouteKey(o)}exch`]: true, [`${bidRouteKey(o)}terms`]: terms } };
    const html = renderToString(createElement(IncomingBidPanel, { offer: o, onClose: () => {} }));
    expect(html).toContain(t('cl.bid.addTitle', { player: p.last }));   // byttelisten – ikke budskærmen
    // uden rutetilstanden (før rettelsen: lokal useState) starter panelet på budskærmen
    route.current = { name: 'inbox', state: {} };
    expect(renderToString(createElement(IncomingBidPanel, { offer: o, onClose: () => {} }))).not.toContain(t('cl.bid.addTitle', { player: p.last }));
    // vilkårene (beløbet) står i rutetilstanden og overlever en ny tegning
    const st = route.current.state as Record<string, { fee: number }>;
    renderToString(createElement(IncomingBidPanel, { offer: o, onClose: () => {} }));
    expect(st[`${bidRouteKey(o)}terms`].fee).toBe(o.fee);
    g.offers = g.offers.filter((x) => x !== o);
  });

  it('nyheden om buddet viser det aktuelle beløb efter et forhøjet bud', () => {
    const p = squad(vejle).sort((a, b) => b.ca - a.ca)[0];
    const buyer = Object.values(g.clubs).find((c) => c.nation !== g.clubs[vejle].nation && c.rep > 60)!;
    const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: buyer.id, seller: vejle, fee: Math.max(100_000, p.value), loan: false, status: 'pending', created: g.date, respondBy: addDays(g.date, 5), maxFee: p.value * 3 };
    g.offers.push(o);
    const first = o.fee;
    g.news.unshift({ id: g.nextId.news++, date: g.date, read: false, cat: 'transfer', key: 'transfer.incomingBid', params: { club: buyer.name, player: `${p.first} ${p.last}`, fee: first }, link: { kind: 'offer', id: o.id } });
    const item = g.news[0];
    const terms = { ...termsOf(o), fee: o.fee * 2 };
    act({ t: 'respond', pid: p.id, buyer: buyer.id, action: 'counter', terms, changed: true });
    const d0 = g.date;
    g.date = addDays(d0, 2); processOffers();
    g.date = d0;
    if (o.status === 'pending') {
      expect(o.fee).toBeGreaterThan(first);
      expect(newsParams(item).fee).toBe(o.fee);
      const nu = g.news.find((n) => n.key === 'transfer.aiFinalOffer' && n.link?.id === o.id)!;
      expect(newsParams(nu).fee).toBe(o.fee);
      expect(newsBody(nu)).not.toBe('');
    }
    // buddet er uændret = nyhedens beløb uændret
    o.fee = first;
    expect(newsParams(item).fee).toBe(first);
  });
});
