// CM 01/02: forløbet efter et accepteret transferbud (cmTransferTalks.ts): 0x8c0080 → "<X> transfer offer accepted" + "Offer contract to <X>",
// Offer Contract (0x4cc490) → svaret efter 1–5 dage (0x4cd230/0x4ce4e0) → "accepts"/"rejects" (0xfa4), runderne og fristerne (0x8c28c0, 0x8c6708).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, loanedOut, squad, setClub } from '../src/game/state';
import { act } from '../src/game/actions';
import { processOffers } from '../src/game/transfers';
import { addDays, daysBetween } from '../src/game/dates';
import { cmAcceptBid, cmAgreed, cmConfirmOpen, cmConfirmScreen, cmTalksDemand, cmTalksOpen, cmTalksSent, cmWhy } from '../src/game/cmTransferTalks';
import { cmCheckOffer, cmInWindow, cmWindowOpen, CM_WINDOWS } from '../src/game/cmOfferCheck';
import type { Player, TransferOffer } from '../src/game/types';

describe('accepteret bud → Offer Contract (3.9.60, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];

  /** Man Utds spillerliste er fuld (50) i databasen – 0x8cd450 afviser et køb uden plads, så de svageste frigives til testen */
  function makeRoom(n = 45) {
    const sq = squad(mu).sort((a, b) => a.ca - b.ca);
    for (const x of sq.slice(0, Math.max(0, sq.length - n))) setClub(x, 0);
  }

  /** et bud fra Man Utd, sælgeren accepterer – den første spiller, der vil tale med Man Utd */
  function accepted(skip = 0): { o: TransferOffer; p: Player; from: number } {
    const g = gs();
    const sellers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    let n = 0;
    for (const s of sellers) {
      for (const p of squad(s.id).sort((a, b) => b.ca - a.ca).slice(4, 8)) {
        const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: mu, seller: s.id, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date };
        g.offers.push(o);
        const from = g.nextId.news;
        cmAcceptBid(o, p);
        if (o.status === 'negotiating' && n++ >= skip) return { o, p, from };
      }
    }
    throw new Error('ingen spiller ville tale med Man Utd');
  }

  it('Offer Contract: Cancel (0x4e039a → 0x8ef1e0 "Cancel transfer bid" → 0x8bfcb0) trækker buddet tilbage; Back lukker kun', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const { o, p } = accepted();
    expect(cmTalksOpen(g, o)).toBe(true);
    // Back (esc 0x1b) ændrer intet – skærmen lukkes af UI'et uden handling
    expect(o.status).toBe('negotiating');
    expect(act<string>({ t: 'withdraw', pid: p.id })).toBe('ok');
    expect(o.status).toBe('withdrawn');
    expect(cmTalksOpen(g, o)).toBe(false);
    expect(p.club).not.toBe(mu);
  });

  it('to nyheder samme dag, knappen åbner kun et åbent tilbud, ingen frist', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    // spilstarten: truppen som originalens liste club+0xd7 (øjebliksbillede pre-194-2001: Man Utd 48, Arsenal 48, Liverpool 41, Bolton 37) –
    // ingen opdigtede positionsfyld (før 50 hos Man Utd), så 0x8cd450 ikke afviser det første køb
    const cnt = (n: string) => squad(Object.values(g.clubs).find((c) => c.name === n)!.id).length;
    expect(cnt('Manchester United')).toBeLessThanOrEqual(48);
    expect(cnt('Arsenal')).toBeLessThanOrEqual(48);
    expect(cnt('Liverpool')).toBeLessThanOrEqual(42);
    expect(cnt('Bolton Wanderers')).toBeLessThanOrEqual(38);
    {
      const tp = squad(Object.values(g.clubs).find((c) => c.name === 'Arsenal')!.id)[0];
      const to: TransferOffer = { id: -1, player: tp.id, buyer: mu, seller: tp.club, fee: 0, loan: false, status: 'pending', created: g.date, respondBy: g.date };
      expect(cmCheckOffer(g, to).reason).not.toBe(4);
    }
    const { o, p, from } = accepted();
    const fresh = g.news.filter((x) => x.id >= from).reverse();
    const keys = fresh.map((x) => x.key);
    expect(keys).toContain('transfer.cmAccepted');
    expect(keys).toContain('transfer.cmTalks');
    const acc = fresh.find((x) => x.key === 'transfer.cmAccepted')!, talk = fresh.find((x) => x.key === 'transfer.cmTalks')!;
    expect(acc.date).toBe(talk.date);
    expect(acc.params).toMatchObject({ last: p.last, buyer: g.clubs[mu].short, seller: g.clubs[o.seller].short });
    expect(talk.link).toEqual({ kind: 'offer', id: o.id });
    expect(cmTalksOpen(g, o)).toBe(true);
    // ingen frist for at tilbyde (tilstand 9 forfalder ikke): et halvt år senere er tilbuddet stadig åbent
    const d0 = g.date;
    g.date = addDays(d0, 180);
    processOffers();
    expect(o.status).toBe('negotiating');
    g.date = d0;
  });

  it('kravet (0x85fc50) og et godt tilbud: svaret efter 1–5 dage, "accepts", handlen gennemføres', () => {
    const g = gs();
    const { o, p } = accepted(1);
    const want = cmTalksDemand(o)!;
    expect(want.wage).toBeGreaterThan(0);
    g.clubs[mu].wageBudget += want.wage * 10;
    const years = Math.max(1, Number(want.expires.slice(0, 4)) - Number(g.date.slice(0, 4)));
    expect(act({ t: 'negotiate', pid: p.id, wage: Math.round(want.wage * 1.5), years, clauses: { signOn: want.signOn } })).toBe('cmSent');
    const due = o.cmTalks!.due!;
    const wait = daysBetween(g.date, due);
    expect(wait).toBeGreaterThanOrEqual(1);
    expect(wait).toBeLessThanOrEqual(5);
    const from = g.nextId.news;
    g.date = due;
    processOffers();
    const agrees = g.news.filter((x) => x.id >= from).reverse().find((x) => x.key === 'transfer.cmAgrees')!;
    expect(agrees.link).toEqual({ kind: 'offer', id: o.id });
    // "Confirm Transfer Offer" (0x8f2ec0): handlen gennemføres først med Yes
    expect(o.cmTalks!.state).toBe(5);
    expect(p.club).not.toBe(mu);
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(cmTalksOpen(g, o)).toBe(false);
    makeRoom();
    g.clubs[mu].transferBudget = o.fee + 1;
    const sc = cmConfirmScreen(g, o);
    expect(sc.code).toBe(0);
    expect(sc.key).toBe(o.fee > 0 ? 'cm.confirm.fee' : 'cm.confirm.free');
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('completed');
    expect(p.club).not.toBe(mu);   // endnu ikke hos klubben – først efter Continue
    expect(cmTalksSent(g, p.id)).toBeTruthy();   // og Offer Contract står ikke i Action-menuen
    processOffers();   // Yes: skiftet sker først i næste dagsbehandling (ejerens fund 29/11)
    expect(p.club).toBe(mu);
    expect(o.status).toBe('completed');
  });

  it('Confirm Transfer Offer: Delay udsætter en uge (nyheden kommer igen), No/Cancel trækker buddet tilbage, for lidt penge = Delay Transfer Offer', () => {
    const g = gs();
    const { o, p } = accepted(3);
    cmAgreed(o, p, { wage: 1000, years: 2 }, () => { throw new Error('skal ikke gennemføres'); });
    expect(o.cmTalks!.state).toBe(5);
    g.clubs[mu].transferBudget = 0;
    if (o.fee > 0) {
      expect(cmConfirmScreen(g, o).code).toBe(1);
      expect(cmConfirmScreen(g, o).key).toBe('cm.confirm.funds');
      expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('refused');
    }
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'delay' })).toBe('delayed');
    expect(cmConfirmOpen(g, o)).toBe(false);
    const d0 = g.date, n0 = g.nextId.news;
    g.date = addDays(d0, 6);
    processOffers();
    expect(cmConfirmOpen(g, o)).toBe(false);
    // et bud fra en anden klub, kommet i ugen: 0x8c2f50 igen (0x8c63a0 tilstand 0x12, +0x10 = 2) lader det falde (0xf)
    const other = Object.values(g.clubs).find((c) => c.id !== mu && c.id !== o.seller)!;
    const o2 = { ...o, id: o.id + 100000, buyer: other.id, status: 'pending', cmTalks: undefined } as TransferOffer;
    g.offers.push(o2);
    g.date = addDays(d0, 7);
    processOffers();
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(o2.status).toBe('collapsed');
    g.offers = g.offers.filter((x) => x !== o2);
    expect(g.news.filter((x) => x.id >= n0).some((x) => x.key === 'transfer.cmAgrees')).toBe(true);
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'no' })).toBe('withdrawn');
    expect(o.status).toBe('withdrawn');
    expect(p.club).not.toBe(mu);
    g.date = d0;
  });

  it('Confirm Transfer Offer 0x8cfc90: penge (grund 3, 1,1 × budgettet), trupplads (4), udlændingegrænse (0x14) og transfervindue (9) → Delay/Transfer Cancelled', () => {
    const g = gs();
    const { o, p } = accepted(5);
    cmAgreed(o, p, { wage: 1000, years: 2 }, () => { throw new Error('skal ikke gennemføres'); });
    makeRoom();
    const buyer = g.clubs[mu];
    const budget = buyer.transferBudget, nation = buyer.nation;
    try {
      // penge: op til 1,1 × budgettet er i orden (værdien = beløb + klausuler)
      buyer.transferBudget = Math.ceil(o.fee / 1.1) + 1;
      expect(cmCheckOffer(g, o)).toEqual({ code: 0, reason: 0 });
      buyer.transferBudget = Math.floor(o.fee / 1.1) - 2;
      expect(cmCheckOffer(g, o)).toEqual({ code: 1, reason: 3 });
      buyer.transferBudget = o.fee * 2;
      // trupplads: 50 spillere i klubben + den nye → Delay (grund 4); byttespillere frigør pladser
      const extra: Player[] = [];
      const base = squad(mu).length;
      for (let i = base; i < 50; i++) { const c = { ...p, id: g.nextId.player++, club: mu } as Player; g.players[c.id] = c; extra.push(c); }
      // (pladserne tælles via squad(), så spillerne skal ind i indekset)
      for (const c of extra) setClub(c, mu);
      expect(squad(mu).length).toBe(50);
      expect(cmCheckOffer(g, o)).toEqual({ code: 1, reason: 4 });
      o.swap = [squad(mu)[0].id];
      expect(cmCheckOffer(g, o).code).toBe(0);
      o.swap = undefined;
      for (const c of extra) { setClub(c, 0); delete g.players[c.id]; }
      expect(cmCheckOffer(g, o).code).toBe(0);
      // 0x8cd450 tæller listen +0xd7, hvor de udlejede stadig står: 47 i klubben + 3 udlejede + den nye = 51 → grund 4
      const out = loanedOut(g, mu).length;
      expect(out).toBeGreaterThan(0);
      const fill: Player[] = [];
      for (let i = squad(mu).length + out; i < 50; i++) { const c = { ...p, id: g.nextId.player++, club: mu } as Player; g.players[c.id] = c; setClub(c, mu); fill.push(c); }
      expect(cmCheckOffer(g, o)).toEqual({ code: 1, reason: 4 });
      // spilleren står allerede i køberens liste (lejet/prøvekontrakt hos køberen, 0x8cd5ae): tilgangen 0 → ingen kontrol
      const club0 = p.club;
      setClub(p, mu);
      expect(cmCheckOffer(g, o).reason).not.toBe(4);
      setClub(p, club0);
      for (const c of fill) { setClub(c, 0); delete g.players[c.id]; }
      // en normal trup (35) får aldrig grund 4
      const keep = squad(mu).sort((a, b) => a.ca - b.ca).slice(0, squad(mu).length - 35);
      for (const x of keep) setClub(x, 0);
      expect(squad(mu).length).toBe(35);
      expect(cmCheckOffer(g, o).code).toBe(0);
      for (const x of keep) setClub(x, mu);
      // udlændingegrænsen: England 50 (aldrig); Brasilien 3 – Man Utd som brasiliansk klub er udlænding-tjek, ikke andet
      const br = g.nations.findIndex((n) => n.name === 'Brazil');
      buyer.nation = br;
      const foreign = squad(mu).filter((x) => x.nation !== br && x.cmNation2 !== br).length;
      expect(foreign).toBeGreaterThan(3);
      p.nation = (br + 1) % g.nations.length;
      p.cmNation2 = undefined;
      const res = cmCheckOffer(g, o);
      expect(res).toEqual({ code: 2, reason: 0x14 });
      expect(cmConfirmScreen(g, o).key).toBe('cm.confirm.foreign');
      expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('refused');
      expect(act({ t: 'cmConfirm', offer: o.id, answer: 'no' })).toBe('refused');
      expect(o.status).toBe('negotiating');
      buyer.nation = nation;
    } finally {
      buyer.nation = nation;
      buyer.transferBudget = budget;
    }
  });

  it('transfervinduerne 2001/02 (0x8e8c40): England 2/6 (nærmeste tirsdag) – 26/3 (nærmeste fredag), vindue uden for = grund 9, Danmark altid åbent', () => {
    const g = gs();
    const eng = CM_WINDOWS.England[0];
    // 0x54a2d0: ugedag 0 = mandag, datoen flyttes til den nærmeste dag med ugedagen (±3) – oraklets spids af handler 4/6-02, 3/6-03, 1/6-04
    expect(cmInWindow(eng, '2001-07-14')).toBe(true);
    expect(cmInWindow(eng, '2002-03-29')).toBe(true);   // 26/3 2002 er tirsdag → fredag 29/3
    expect(cmInWindow(eng, '2002-03-30')).toBe(false);
    expect(cmInWindow(eng, '2002-05-15')).toBe(false);
    expect(cmInWindow(eng, '2001-06-04')).toBe(false);   // 2/6 2001 er lørdag → tirsdag 5/6
    expect(cmInWindow(eng, '2001-06-05')).toBe(true);
    expect(cmInWindow(eng, '2002-06-03')).toBe(false);   // søndag 2/6 → tirsdag 4/6
    expect(cmInWindow(eng, '2002-06-04')).toBe(true);
    expect(cmInWindow(eng, '2004-05-31')).toBe(false);   // onsdag 2/6 → tirsdag 1/6
    expect(cmInWindow(eng, '2004-06-01')).toBe(true);
    const mc = g.clubs[mu];
    expect(cmWindowOpen(g, mc, '2002-04-10')).toBe(false);
    const nation = mc.nation;
    mc.nation = g.nations.findIndex((n) => n.name === 'Denmark');
    expect(cmWindowOpen(g, mc, '2002-04-10')).toBe(true);
    mc.nation = nation;
    const { o, p } = accepted(6);
    cmAgreed(o, p, { wage: 1000, years: 2 }, () => { throw new Error('skal ikke gennemføres'); });
    makeRoom();
    const d0 = g.date, budget = mc.transferBudget;
    try {
      mc.transferBudget = o.fee * 2;
      g.date = '2002-04-10';
      expect(cmCheckOffer(g, o)).toEqual({ code: 2, reason: 9 });
      expect(cmConfirmScreen(g, o).key).toBe('');
      expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('refused');
    } finally { g.date = d0; mc.transferBudget = budget; }
  });

  it('forlængelse (#59): ingen flyttegrunde hos kontraktklubben, men spilleren kan stadig ville vente', () => {
    const g = gs();
    const p = squad(mu).find((x) => x.contract && !x.loan)!;
    expect(cmWhy(g, p, mu, 8)).toEqual([]);
    expect(cmWhy(g, p, mu, 0x20 | 0x8000 | 0x20000000)).toEqual([]);
    expect(cmWhy(g, p, mu, 0x80000000 | 8)).toEqual(['wait']);
    const other = Object.values(g.clubs).find((c) => c.id !== mu && c.league === g.clubs[mu].league)!;
    const onLoan = { ...p, club: other.id, loan: { from: mu, until: '2002-06-30' } };
    expect(cmWhy(g, onLoan, mu, 8)).toEqual([]);
    expect(cmWhy(g, onLoan, other.id, 8)).toHaveLength(1);
  });

  it('spillerens grunde til at afvise skiftet (0x8e4ae0): højst to, i originalens rækkefølge', () => {
    const g = gs();
    const { p } = accepted(4);
    const cn = g.clubs[p.club!].short || g.clubs[p.club!].name;
    expect(cmWhy(g, p, mu, 0x80000000 | 8)).toEqual(['wait']);
    expect(cmWhy(g, p, mu, 8 | 0x20)).toEqual([`hard:${cn}`]);
    expect(cmWhy(g, p, mu, 0x20)).toEqual([`rival:${cn}`]);
    expect(cmWhy(g, p, mu, 0x400 | 0x1000)).toEqual([`happy:${cn}`]);
    expect(cmWhy(g, p, mu, 0x100000 | 0x20000000)).toEqual([`recent:${cn}`, 'longterm']);
    expect(cmWhy(g, p, mu, 0x20000000 | 0x2000000 | 0x10000).length).toBeLessThanOrEqual(2);
    expect(cmWhy(g, p, mu, 1)).toEqual([]);
  });

  it('en afvisning gemmer grundene i nyheden (why) – ellers den korte tekst', () => {
    const g = gs();
    const sellers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    let hit = 0, why = 0;
    for (const s of sellers) {
      for (const p of squad(s.id).sort((a, b) => b.ca - a.ca).slice(0, 3)) {
        const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: mu, seller: s.id, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date };
        g.offers.push(o);
        const from = g.nextId.news;
        cmAcceptBid(o, p);
        if (o.status !== 'collapsed') continue;
        hit++;
        const n = g.news.filter((x) => x.id >= from).find((x) => x.key === 'transfer.cmRejectsMove')!;
        if (typeof n.params.why === 'string') { why++; expect(n.params.why.split('|').length).toBeLessThanOrEqual(2); }
      }
      if (hit >= 6) break;
    }
    expect(hit).toBeGreaterThan(0);
    expect(why, `${hit} afvisninger`).toBeGreaterThan(0);
  });

  it('et for lavt tilbud: "rejects" (type 4 – aldrig "willing to negotiate", 0x8d971f), +10 dage, så runder 3 og +10 dage, så lukket', () => {
    const g = gs();
    const { o, p } = accepted(2);
    expect(act({ t: 'negotiate', pid: p.id, wage: 50, years: 1 })).toBe('cmSent');
    const from = g.nextId.news;
    g.date = o.cmTalks!.due!;
    processOffers();
    const rej = g.news.filter((x) => x.id >= from).reverse().find((x) => x.key === 'transfer.cmRejects')!;
    expect(rej.params.again).toBeUndefined(); // 0x8c28c0 sender type 4; "However…" kun ved type 3
    expect(o.cmTalks).toMatchObject({ rounds: 1, state: 4 });
    expect(o.status).toBe('negotiating');
    expect(cmTalksOpen(g, o)).toBe(true);
    g.date = addDays(g.date, 10);
    processOffers();
    expect(o.cmTalks!.rounds).toBe(3);
    expect(o.status).toBe('negotiating');
    g.date = addDays(g.date, 10);
    processOffers();
    expect(o.status).toBe('collapsed');
  });
});
