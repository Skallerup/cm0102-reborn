// 0x5ce2d0 @0x5d11aa–0x5d1322: spilleren uden trupstatus (0) mister +0x44 −20 pr. dag, når managerens ankomst + ventetiden er nået – i
// menneskets klub desuden nyheden 0xbc1 (0x4d9840 → teksten 0x4d9a90: "<Owen> seeks assurances" / "<Michael Owen> is seeking immediate
// assurances regarding his future.").
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { cmContractOf, squadSt0Wait_5d11aa } from '../src/game/cmPlayerData';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { en } from '../src/i18n/en';
import { act } from '../src/game/actions';
import { cmAssureOpen } from '../src/game/cmTransferList';
import { newsBody, newsTitle } from '../src/ui/screens/common';
import { newsMustRespond } from '../src/ui/screens/newsRespond';

describe('0x5d11aa + nyheden 0xbc1 (0x4d9840) i menneskets klub', { timeout: 120_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original-3968.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const bolton = world.clubs.find((c) => c[1] === 'Bolton Wanderers')![0];

  it('nye spil: cmSquadSt0 = 2; ventetiden nået → +0x44 −20 og nyheden hver dag; ikke nået → intet', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: bolton, activeNations: [eng], lang: 'en', masking: true, seed: 5, mode: 'authentic' });
    const g = gs();
    expect(g.cmSquadSt0).toBe(2);
    const p = squad(bolton)[0];
    const c = cmContractOf(p);
    c.b44 = 0; c.b4f = 0; c.b4e = 0;
    // managerens ankomst i dag: ventetiden (≥ 10 + id % 33 dage) er ikke nået
    g.manager!.cmJoined = g.date;
    const n0 = g.news.length;
    squadSt0Wait_5d11aa(g, p, c, bolton);
    expect(c.b44).toBe(0);
    expect(g.news.length).toBe(n0);
    // ankomst for et år siden (> 120 + 32 dage): −20 og nyheden – også næste dag (ingen spærre i 0x4d9840/0x785d40)
    g.manager!.cmJoined = `${Number(g.date.slice(0, 4)) - 1}${g.date.slice(4)}`;
    squadSt0Wait_5d11aa(g, p, c, bolton);
    squadSt0Wait_5d11aa(g, p, c, bolton);
    expect(c.b44).toBe(-40);
    const news = g.news.filter((x) => x.key === 'cm.assure');
    expect(news.length).toBe(2);
    expect(news[0].params).toMatchObject({ player: `${p.first} ${p.last}`.trim(), last: p.last });
    expect(news[0].link).toEqual({ kind: 'player', id: p.id });
    // ubesvaret: Respond (0x78345f) og svar påkrævet (0x782b70 = 2); kun første afsnit
    const n = news[0];
    expect(cmAssureOpen(g, n)).toBe(true);
    expect(newsMustRespond(g, n)).toBe(true);
    expect(newsTitle(n)).toBe(`${p.last} seeks assurances`);
    expect(newsBody(n)).toBe(`${p.first} ${p.last} is seeking immediate assurances regarding his future.`.trim());
    // Respond → Set Staff Transfer Status OK (0x8f7f42): squad player (4), ikke listet → plads 6 = 1, 7 = 4, 9 = +0x4e, ud 0 (ingen reaktion)
    expect(act({ t: 'cmTransferStatus', pid: p.id, status: 4, price: null, listed: false, loan: false, request: false, news: n.id })).toBe('ok');
    expect(n.params).toMatchObject({ ans: 1, st: 4, f9: 0, ud: 0 });
    expect(cmAssureOpen(g, n)).toBe(false);
    expect(newsBody(n)).toBe(`${p.first} ${p.last} is seeking immediate assurances regarding his future.\n\nHe has been told he is considered a squad player.`);
    // statussen er sat → 0x5d11aa rammer ikke længere (trupstatus ≠ 0): ingen ny nyhed (cmContractDaily-betingelsen statusCode = 0)
    expect(((p.cmContract!.b4f ?? 0) >> 4) & 0xf).toBe(4);
    expect(en['cm.assure']).toBe('{last} seeks assurances');
    expect(en['cm.assure.body']).toBe('{player} is seeking immediate assurances regarding his future.');
  });
});
