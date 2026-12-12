// Spillerfejl 27/11: (a) efter et køb stod en anden klubs bud på spilleren stadig som aktivt; (b) to accepterede bud på samme spiller solgte
// ham to gange. Originalens bud har ingen sælger – sælgeren er altid spillerens kontraktklub (0x4cf5a0 i 0x8c63a0/0x8c9390/0x8c47d0), så
// buddene følger spilleren (offerLive.ts): et computerbud til den gamle klub er nu et bud til mennesket; bud til mennesket på en spiller, han
// har solgt, er ikke længere hans at svare på.
import { readFileSync } from 'node:fs';
import { afterAll, describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { completeTransfer, playerInterest, processOffers, respondToOffer } from '../src/game/transfers';
import { act } from '../src/game/actions';
import { cmConfirmOpen, cmConfirmScreen } from '../src/game/cmTransferTalks';
import { newsMustRespond } from '../src/ui/screens/newsRespond';
import { dropStaleOffers, offerLive } from '../src/game/offerLive';
import { isHumanClub } from '../src/game/humans';
import { repairStaleOffers } from '../src/game/save';
import type { Player, TransferOffer } from '../src/game/types';
import { SL_ON, cmMoveCheckNow } from '../src/game/cmShortlistGame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { addDays } from '../src/game/dates';

describe('bud på en spiller, der skifter klub (3.9.68, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  const bid = (p: Player, buyer: number, seller: number, extra: Partial<TransferOffer> = {}): TransferOffer => {
    const g = gs();
    const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer, seller, fee: Math.round(p.value / 2), loan: false, status: 'pending', created: g.date, respondBy: g.date, final: true, ...extra };
    g.offers.push(o);
    return o;
  };
  // 0x8c0080: accepteret → tilstand 5; køberens kontrakt i næste dagsbehandling og spillerens svar på beslutningsdagen 0x4cd230 (1–5 dage)
  const acceptAndWait = (o: TransferOffer) => {
    const g = gs();
    respondToOffer(o.id, 'accept', undefined, undefined, undefined, {});
    expect(o.cmSell).toBeUndefined();
    expect(o.cmSellWait).toBeTruthy();
    expect(g.news.some((n) => n.key === 'transfer.cmAgrees' && n.link?.id === o.id)).toBe(false);
    processOffers();
    const due = o.cmSellWait!.due!;
    const days = Math.round((Date.parse(due) - Date.parse(g.date)) / 86400000);
    expect(days).toBeGreaterThanOrEqual(1);
    expect(days).toBeLessThanOrEqual(5);
    g.date = due;
    processOffers();
    expect(o.cmSellWait).toBeUndefined();
  };

  it('mennesket accepterer to bud: spilleren sælges kun én gang, det andet bud trækkes', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 6, mode: 'authentic' });
    const g = gs();
    const buyers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    const p = squad(mu).sort((a, b) => b.ca - a.ca).slice(12, 30).find((q) => buyers.filter((b) => playerInterest(q, b) === 'yes').length >= 2)!;
    const [b1, b2] = buyers.filter((b) => playerInterest(p, b) === 'yes');
    const o1 = bid(p, b1.id, mu), o2 = bid(p, b2.id, mu);
    const bal = g.clubs[mu].balance;
    acceptAndWait(o1);
    // 0x8c2f50: computerens køber har bekræftet, menneskets sælger skal bekræfte (Confirm Transfer Offer "Sell X to Y for Z?")
    expect(o1.cmSell?.state).toBe(1);
    expect(p.club).toBe(mu);
    expect(cmConfirmOpen(g, o1)).toBe(true);
    expect(cmConfirmScreen(g, o1)).toMatchObject({ code: 0, key: 'cm.confirm.sellFee', params: { club: g.clubs[b1.id].short || g.clubs[b1.id].name } });
    const agree = g.news.find((n) => n.key === 'transfer.cmAgrees' && n.link?.kind === 'offer' && n.link.id === o1.id)!;
    expect(agree).toBeTruthy();
    expect(newsMustRespond(g, agree)).toBe(true);
    expect(act({ t: 'cmConfirm', offer: o1.id, answer: 'yes' })).toBe('completed');
    // skiftet først i dagsbehandlingen efter Continue (0x8c3310 → 0x8c6220(bud, 0, 1) → 0x8c34e0)
    expect(p.club).toBe(mu);
    expect(cmConfirmOpen(g, o1)).toBe(false);
    processOffers();
    expect(o1.status).toBe('completed');
    expect(p.club).toBe(b1.id);
    const got = g.clubs[mu].balance - bal;
    expect(got).toBeGreaterThan(0);
    // det andet bud var til menneskets klub – det faldt allerede, da spilleren aftalte vilkår med b1 (0x8c2f50 lukker ALLE andre bud i gruppen,
    // tilstand 0xf – rettet 6/12, før kun computerens bud, og det blev først trukket ved skiftet): kan ikke accepteres
    expect(o2.status).toBe('collapsed');
    respondToOffer(o2.id, 'accept', undefined, undefined, undefined, {});
    expect(p.club).toBe(b1.id);
    expect(g.clubs[mu].balance - bal).toBe(got);
    // et bud med forældet sælger gennemføres aldrig (vagten i completeTransfer)
    const o3 = bid(p, b2.id, mu, { status: 'negotiating' });
    expect(completeTransfer(o3, 1000, 2)).toBe(false);
    expect(p.club).toBe(b1.id);
    expect(squad(b2.id).some((q) => q.id === p.id)).toBe(false);
    expect(squad(mu).some((q) => q.id === p.id)).toBe(false);
  });

  it('mennesket køber: et andet klubs ventende bud følger spilleren og er nu et bud til mennesket; forhandlinger med den gamle klub falder', () => {
    const g = gs();
    const sellers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    const s = sellers[3];
    const q = squad(s.id).filter((x) => !x.loan).sort((a, b) => b.ca - a.ca)[2];
    const other = sellers.find((c) => c.id !== s.id)!, third = sellers.find((c) => c.id !== s.id && c.id !== other.id)!;
    const x = bid(q, other.id, s.id, { cmAi: true, cmTime: 0, respondBy: g.date });
    const y = bid(q, third.id, s.id, { cmAi: true, status: 'countered' });
    const mine = bid(q, mu, s.id, { status: 'negotiating' });
    expect(completeTransfer(mine, 1000, 3)).toBe(true);
    expect(q.club).toBe(mu);
    expect(x.status).toBe('pending');
    expect(x.seller).toBe(mu);
    expect(x.cmAi).toBeUndefined();
    expect(offerLive(g, x)).toBe(true);
    expect(y.status).toBe('collapsed');
    // mennesket kan svare på det (afvise)
    respondToOffer(x.id, 'reject', undefined, undefined, undefined, { reject: 'none' });
    expect(x.status).toBe('rejected');
    expect(q.club).toBe(mu);
  });

  it('indlæsning: forældede bud med et menneske som part trækkes (én gang)', () => {
    const g = gs();
    const s = Object.values(g.clubs).find((c) => c.id !== mu && c.league === g.clubs[mu].league)!;
    const q = squad(s.id)[0];
    const [c1, c2] = Object.values(g.clubs).filter((c) => c.id !== mu && c.id !== s.id);
    const stale = bid(q, c1.id, mu);   // bud til menneskets klub på en spiller, der ikke er hans
    const aiOnly = bid(q, c1.id, c2.id, { cmAi: true });
    expect(offerLive(g, stale)).toBe(false);
    g.fixes = (g.fixes ?? []).filter((f) => f !== 'staleOffers');
    repairStaleOffers(g);
    expect(stale.status).toBe('withdrawn');
    expect(aiOnly.status).toBe('pending');   // rene computerbud: på svardagen svarer den nye klub (cmAiAiDue, 0x8c63a0)
    expect(dropStaleOffers(g, isHumanClub)).toBe(0);
  });
  it('menneskets sælger siger No til bekræftelsen: buddet trækkes (0x8bfcb0), spilleren bliver', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 6, mode: 'authentic' });
    const g = gs();
    const buyers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    const p = squad(mu).sort((a, b) => b.ca - a.ca).slice(12, 30).find((q) => buyers.some((b) => playerInterest(q, b) === 'yes'))!;
    const b = buyers.find((x) => playerInterest(p, x) === 'yes')!;
    const o = bid(p, b.id, mu);
    acceptAndWait(o);
    expect(o.cmSell?.state).toBe(1);
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'delay' })).toBe('delayed');
    expect(cmConfirmOpen(g, o)).toBe(false);
    processOffers();
    expect(o.status).toBe('negotiating');
    g.date = o.cmSell!.delayUntil!;
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'no' })).toBe('withdrawn');
    processOffers();
    expect(o.status).toBe('withdrawn');
    expect(p.club).toBe(mu);
  });
});

// 0x8c1e40/0x4ce4e0 med ønskelisterne (SL_ON – vitest kører ellers uden, CM_SL=0): menneskets accepterede salg får køberens kontrakttilbud
// (0x4cda70) og spillerens beslutning; afslag → handle_player_rejected_terms 0x8c28c0 ("X rejects Y"), intet tilbud → 0x8bfcb0. Buddene kommer
// fra spillet selv (0x84a020 – menneskets transferlistede spillere står på computerklubbernes ønskelister), så parret (spiller, køber) er ægte.
describe('menneskets accepterede salg: spillerens kontraktbeslutning (ønskelisterne til)', { timeout: 900_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  const prev = SL_ON.on;
  afterAll(() => { SL_ON.on = prev; });
  const pending = () => gs().offers.filter((o) => o.seller === mu && !o.loan && o.status === 'pending' && !isHumanClub(o.buyer));
  const paired = (o: TransferOffer) => (gs().cmSlPairs ?? []).some(([pid, cid]) => pid === o.player && cid === o.buyer);
  let bids: TransferOffer[] = [];

  it('spillets egne bud på menneskets transferlistede spillere kommer fra køberens ønskeliste', () => {
    SL_ON.on = true;
    // (2/12) frø 4: med 0x844660 (0x83a730) afviser frø 5s andet bud spilleren selv (vilje 0x8c0080 → transfer.playerRefusedMove) – testen skal bruge to bud, spillerne siger ja til
    // (4/12) frø 5 igen: med klubløkken efter pensioneringerne (sim.ts, 0x5cccd0 @0x5cdcdf efter 0x7a59e0) er frø 4s første bud et, spilleren selv afviser
    // (4/12, staff-jobs r34) frø 6: med den levende skabelonpulje 0x538200 (stabens egenskaber ved start) står frø 5s andet bud stadig i forhandling efter testens 6 dage (RNG)
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 6, mode: 'authentic' });
    for (const p of squad(mu).sort((a, b) => b.ca - a.ca).slice(8, 30)) act({ t: 'listed', pid: p.id });
    // menneskets kampe spilles (ellers står continueGame stille på første kamp, og buddene skal nå frem inden – RNG-afhængigt)
    // (7/12) ét bud pr. spiller: med klubløses omdømme (0x5d3539) bød to klubber på samme spiller – når den ene aftale går igennem, lukkes den anden uden "rejects"
    // (12/12) kun bud, hvor spilleren vil flytte (0x8c0080's vilje-kontrol, cmMoveCheckNow ≥ 0,75) – ellers afviser han selv flytningen ("X rejects the move") og testens accept-/afslagsforløb bliver et andet (frøet flyttede sig med 0x7757d0 ntAway, v0.48.124)
    const willing = (o: TransferOffer) => (cmMoveCheckNow(gs(), o.player, o.buyer)?.x ?? 1) >= 0.75;
    const distinct = () => pending().filter((o, i, all) => willing(o) && all.findIndex((x) => x.player === o.player && willing(x)) === i);
    for (let d = 0; d < 20 && distinct().length < 2; d++) if (continueGame().match !== undefined) quickPlayUserMatch();
    bids = distinct();
    expect(bids.length).toBeGreaterThanOrEqual(2);
    for (const o of bids) expect(paired(o)).toBe(true);
  });

  it('accept: køberens kontrakt i næste dagsbehandling, spilleren siger ja på beslutningsdagen ("X accepts")', () => {
    const g = gs();
    const [a, b] = bids;
    // (7/12) de andre bud på de to spillere afvises først – et ventende bud udsætter beslutningen 2 dage ad gangen (0x8cd150)
    for (const o of pending()) if (o !== a && o !== b && (o.player === a.player || o.player === b.player)) respondToOffer(o.id, 'reject', undefined, undefined, undefined, {});
    respondToOffer(a.id, 'accept', undefined, undefined, undefined, {});
    respondToOffer(b.id, 'accept', undefined, undefined, undefined, {});
    processOffers();
    for (const o of [a, b]) {
      expect(o.status).toBe('negotiating');
      expect(o.cmSellWait?.due).toBeTruthy();
      expect(o.cmSellWait?.k?.length).toBe(0x50);
    }
    // b: en nærig kontrakt – lønnen (CONTRACT +0xc) sat til £1 → 0x4ce4e0 giver 0 point (under 2,75) → afslag
    const k = b.cmSellWait!.k!;
    k[0xc] = 1; k[0xd] = 0; k[0xe] = 0; k[0xf] = 0;
    g.date = [a.cmSellWait!.due!, b.cmSellWait!.due!].sort()[0];
    for (let i = 0; i < 6 && (a.cmSellWait || b.cmSellWait); i++) { processOffers(); if (a.cmSellWait || b.cmSellWait) g.date = addDays(g.date, 1); }
    expect(a.cmSell?.state).toBe(1);
    expect(g.news.some((n) => n.key === 'transfer.cmAgrees' && n.link?.kind === 'offer' && n.link.id === a.id)).toBe(true);
  });

  it('afslag: "X rejects Y" til sælgeren, buddet lukket (0x8c28c0, tilstand 0xf), spilleren bliver', () => {
    const g = gs();
    const b = bids[1], p = g.players[b.player];
    expect(b.status).toBe('collapsed');
    expect(b.cmSell).toBeUndefined();
    expect(p.club).toBe(mu);
    const n = g.news.find((x) => x.key === 'transfer.cmRejects' && x.link?.kind === 'player' && x.link.id === p.id);
    expect(n).toBeTruthy();
    expect(n!.params).toMatchObject({ last: p.last || expect.any(String), buyer: g.clubs[b.buyer].short ?? g.clubs[b.buyer].name });
  });

  it('bud uden ønskelistepar: 0x4cda70 giver intet tilbud → buddet trækkes (0x8bfcb0, "aiWithdrew")', () => {
    const g = gs();
    const buyers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    const p = squad(mu).find((q) => !g.offers.some((o) => o.player === q.id) && !q.loan)!;
    const buyer = buyers.find((c) => !(g.cmSlPairs ?? []).some(([pid, cid]) => pid === p.id && cid === c.id))!;
    const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: buyer.id, seller: mu, fee: Math.round(p.value / 2), loan: false, status: 'pending', created: g.date, respondBy: addDays(g.date, 5) };
    g.offers.push(o);
    respondToOffer(o.id, 'accept', undefined, undefined, undefined, {});
    processOffers();
    expect(o.status).toBe('withdrawn');
    expect(o.cmSellWait).toBeUndefined();
    expect(p.club).toBe(mu);
    expect(g.news.some((x) => x.key === 'transfer.aiWithdrew' && x.params?.player === `${p.first} ${p.last}`.trim())).toBe(true);
  });

  it('accept_transfer_bid 0x8c0080 for menneskets sælger: viljen 0x846920 (ikke spillets skøn) – under 0,75 "rejects move" med grundene', () => {
    const g = gs();
    const free = squad(mu).filter((q) => !g.offers.some((o) => o.player === q.id) && !q.loan);
    // (hver vilje bygger en hukommelse – få kald) de mindste klubber (afslag) og de største (ja) uden for menneskets
    const byRep = Object.values(g.clubs).filter((c) => c.id !== mu && !isHumanClub(c.id) && c.rep > 0).sort((a, b) => a.rep - b.rep);
    const clubs = [...byRep.slice(0, 3), ...byRep.slice(-3)];
    // et par, som originalens vilje afviser, og et, den godtager, men spillets eget skøn (playerInterest) afviste
    let no: [Player, number] | undefined, yes: [Player, number] | undefined;
    for (const p of free.sort((a, b) => b.ca - a.ca).slice(0, 3)) for (const c of clubs) {
      if (no && yes) break;
      const mv = cmMoveCheckNow(g, p.id, c.id);
      if (!mv) continue;
      if (!no && mv.x < 0.75) no = [p, c.id];
      if (!yes && mv.x >= 0.75 && playerInterest(p, c) !== 'yes') yes = [p, c.id];
    }
    expect(no).toBeTruthy();
    const mk = (p: Player, buyer: number): TransferOffer => {
      const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer, seller: mu, fee: Math.round(p.value / 2), loan: false, status: 'pending', created: g.date, respondBy: addDays(g.date, 5) };
      g.offers.push(o);
      return o;
    };
    const o = mk(no![0], no![1]);
    respondToOffer(o.id, 'accept', undefined, undefined, undefined, {});
    expect(o.status).toBe('collapsed');
    expect(o.cmSellWait).toBeUndefined();
    expect(no![0].club).toBe(mu);
    expect(g.news.some((x) => x.key === 'transfer.cmRejectsMove' && x.link?.id === no![0].id)).toBe(true);
    expect(g.news.some((x) => x.key === 'transfer.playerRefusedMove' && x.params?.player === `${no![0].first} ${no![0].last}`.trim())).toBe(false);
    if (yes) {
      const o2 = mk(yes[0], yes[1]);
      respondToOffer(o2.id, 'accept', undefined, undefined, undefined, {});
      expect(o2.status).toBe('negotiating');
    }
  });
});
