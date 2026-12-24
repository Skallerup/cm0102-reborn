import { afterEach, expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { applyAction } from '../src/game/actions';
import { addDays } from '../src/game/dates';
import { cmContractsDaily, endDueLoansDaily } from '../src/game/season';
import { gs, loanedOut, setClub, setGame, squad, squadIds } from '../src/game/state';
import { completeTransfer, loanSuitors, recallLoan } from '../src/game/transfers';
import type { Player, TransferOffer } from '../src/game/types';

afterEach(() => setGame(null));

it.each(['world', 'world-original'])('%s: hjem før kontrakttab, uden tidligt optionskøb', db => {
  const world = readWorld(`public/data/${db}.json`);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const home = world.clubs.find(c => c[1] === 'Arsenal' && c[3] === eng)![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: home, activeNations: [eng], lang: 'en', masking: true, seed: 11, mode: 'authentic' });
  const g = gs(), parent = g.clubs[home];
  const end = addDays(g.date, 14), later = addDays(end, 2), early = addDays(end, -1);
  const available = () => squad(home).filter(p => !p.virtual && !p.loan && p.contract && !p.contract.futureClub);
  const p = available().find(x => loanSuitors(x.id).some(s => s.maxFee > 0))!;
  const s = loanSuitors(p.id).find(x => x.maxFee > 0)!;
  const away = g.clubs[s.club], share = s.maxShare, fee = Math.min(1000, s.maxFee);
  const action = { t: 'loanOut' as const, pid: p.id, club: away.id, share, fee };
  const money = () => [parent.balance, away.balance, parent.finance.transfersIn, away.finance.transfersOut];
  const before = money(), contract = p.contract!;
  contract.expires = g.date;
  expect(applyAction(action)).not.toBe('ok');
  expect(money()).toEqual(before);
  expect(p.club).toBe(home);
  expect(p.loan).toBeNull();

  contract.expires = end;
  const terms = { ...contract };
  expect(applyAction(action)).toBe('ok');
  expect(p.loan).toMatchObject({ from: home, until: end, share, fee });
  expect(money()).toEqual(before.map((v, i) => v + (i === 1 ? -fee : fee)));
  expect(loanedOut(g, home)).toContain(p);
  p.stats.apps++;

  const [short, old, orphan, buy, invalid] = available();
  function offer(x: Player, until: string, option?: number): TransferOffer {
    return { id: g.nextId.offer++, player: x.id, buyer: away.id, seller: home, fee: 0, loan: true,
      loanUntil: until, loanShare: 0.5, loanNoCup: true, loanNoAgainst: true, option,
      status: 'negotiating', created: g.date, respondBy: g.date };
  }
  short.contract!.expires = later;
  expect(completeTransfer(offer(short, early), 0, 0)).toBe(true);
  expect(short.loan).toMatchObject({ until: early, share: 0.5, noCup: true, noAgainst: true });

  // Samme købsbetingelser: kun den rettidige option må udnyttes.
  const price = 1000;
  away.transferBudget = 10 * price;
  invalid.contract!.expires = end;
  const bad = offer(invalid, later, price);
  expect(completeTransfer(bad, 0, 0)).toBe(false);
  expect(bad.status).toBe('withdrawn');
  expect(invalid.club).toBe(home);
  expect(completeTransfer(offer(invalid, later), 0, 0)).toBe(true);
  expect(invalid.loan?.until).toBe(end);
  for (const x of [buy, old, orphan]) {
    x.contract!.expires = later;
    expect(completeTransfer(offer(x, later, price), 0, 0)).toBe(true);
    x.history.push({ season: g.season, club: away.id, loan: true, apps: 12, avg: 7, goals: 0, assists: 0 });
  }
  // To tilstande fra ældre gem: fortsat udlejet ved udløb / allerede frigivet med restpost.
  const oldContract = old.contract!;
  oldContract.expires = end;
  setClub(orphan, 0);
  orphan.contract = null;
  const history = [...orphan.history];
  expect(recallLoan(orphan.id)).toBe('error');
  const paid = parent.finance.transfersIn;
  g.date = early;
  endDueLoansDaily();
  expect(short.club).toBe(home);
  expect(p.club).toBe(away.id);
  expect(old.club).toBe(away.id);
  g.date = end;
  cmContractsDaily();
  expect(p.history.at(-1)).toMatchObject({ club: away.id, loan: true, apps: 1 });
  expect(old.contract).toBe(oldContract);
  expect(parent.finance.transfersIn).toBe(paid);
  for (const x of [p, old, invalid]) {
    expect(x.loan).toBeNull();
    expect(x.club).toBe(home);
    expect(squadIds(home).filter(id => id === x.id)).toHaveLength(1);
    expect(squadIds(away.id)).not.toContain(x.id);
    expect(loanedOut(g, home)).not.toContain(x);
  }
  g.date = addDays(end, 1);
  cmContractsDaily();
  expect(p.club).toBe(home);
  expect(p.contract).toBe(contract);
  expect(p.contract).toEqual(terms);
  expect(buy.loan?.option).toBe(price);
  g.date = later;
  endDueLoansDaily();
  expect(buy.loan).toBeNull();
  expect(buy.club).toBe(away.id);
  expect(parent.finance.transfersIn).toBe(paid + price);
  expect(orphan.club).toBe(0);
  expect(orphan.loan).toBeNull();
  expect(orphan.contract).toBeNull();
  expect(orphan.history).toEqual(history);
  expect(squadIds(home)).not.toContain(orphan.id);
  expect(loanedOut(g, home)).not.toContain(orphan);
});
