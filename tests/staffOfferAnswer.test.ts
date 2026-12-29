// Ejerens fund 18/11 (Per Benjaminsen, AaB): i originalen er Offer Contract aktiv, også når personen "has no interest in negotiating terms for
// this position." – 0x4e06e0's grene mødes i 0x4e11b5 (loftet, rækkerne og Offer altid), og svaret afgøres af resolve_contract_offers 0x4ce4e0
// (cmContractGame.ts cmStaffContractAnswer): point = værdi(tilbud)/værdi(krav) − loyalitet; ≥ 0,9 → f = max(x, 3,15); ja når f·point > 2,75.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmStaffContractAnswer, cmStaffOfferCheck } from '../src/game/cmContractGame';
import { cmOfferStaff, cmStaffConfirmOpen, cmStaffConfirmScreen, cmStaffDelayOpen, cmStaffOfferWithdrawable, cmStaffOffersDaily, JOB_CODE } from '../src/game/cmStaff';
import { applyAction, applyActionAs } from '../src/game/actions';
import { activate, emptySlot, enableMultiplayer, withHuman } from '../src/game/humans';
import { addDays } from '../src/game/dates';
import { STAFF_LIMITS } from '../src/game/staff';

describe('svaret på kontrakttilbud til stab uden interesse (0x4ce4e0) – Vejle 1.7.01, ægte tilstand', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const vejle = world.clubs.find((c) => c[1].startsWith('Vejle'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: vejle, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const exp = '2003-06-30';

  it('Augusto Terzi (krav 250.000 – over 1,5 × loftet): et tilbud på loftet afvises, kravet selv ville blive accepteret (point 1 ≥ 0,9 → 3,15 > 2,75)', () => {
    const s = Object.values(g.staff).find((x) => x.first === 'Augusto' && x.last === 'Terzi')!;
    const chk = cmStaffOfferCheck(g, s, vejle, JOB_CODE.physio)!;
    expect(chk.interested).toBe(false);
    const low = cmStaffContractAnswer(g, s, vejle, JOB_CODE.physio, { wage: chk.allow, signOn: 0, expires: exp })!;
    expect(low.score).toBe(0);
    expect(low.accept).toBe(false);
    const full = cmStaffContractAnswer(g, s, vejle, JOB_CODE.physio, { wage: chk.wage, signOn: 0, expires: exp })!;
    expect(full.score).toBeGreaterThanOrEqual(0.9);
    expect(full.accept).toBe(true);
  });

  it('Offer → svaret næste dag (cmStaffOffersDaily): loftet giver "rejects", kravet giver "accepts"', () => {
    const s = Object.values(g.staff).find((x) => x.first === 'Augusto' && x.last === 'Terzi')!;
    const chk = cmStaffOfferCheck(g, s, vejle, JOB_CODE.physio)!;
    const send = (wage: number) => {
      expect(cmOfferStaff(g, { staff: s.id, role: 'physio', wage, years: 2, signOn: 0 })).toBe('ok');
      g.cmStaffOffers![g.cmStaffOffers!.length - 1].date = '2001-06-30';
      cmStaffOffersDaily(g);
    };
    send(chk.allow);
    expect(g.news[0]?.key).toBe('cm.staffRejectsFree');
    expect(s.club).toBe(0);
    // plads til ham (ellers Delay Transfer Offer)
    for (const x of Object.values(g.staff).filter((y) => y.club === vejle && y.role === 'physio').slice(STAFF_LIMITS.physio - 1)) x.club = 0;
    send(chk.wage);
    // 0x4ce4e0 ja → 0x8c2180: nyheden "<X> accepts {Club} offer" (0x8d8e90) og Confirm Transfer Offer (0x8f2ec0) – han er IKKE skiftet endnu
    const n = g.news[0];
    expect(n?.key).toBe('cm.staffAgrees');
    expect(s.club).toBe(0);
    expect(cmStaffConfirmOpen(g, n)).toBe(true);
    const sc = cmStaffConfirmScreen(g, n.id)!;
    expect(sc.code).toBe(0);
    expect(sc.key).toBe('cm.confirm.noClub');   // "Sign X?" (0xaa0390 – uden kontraktklub)
    expect(cmStaffOfferWithdrawable(g, s.id)).toBe(true);
    // Yes → stadig ikke ansat; Withdraw væk fra Action-menuen
    expect(applyAction({ t: 'staffConfirm', news: n.id, answer: 'yes' })).toBe('ok');
    expect(s.club).toBe(0);
    expect(cmStaffConfirmOpen(g, n)).toBe(false);
    expect(cmStaffOfferWithdrawable(g, s.id)).toBe(false);
    expect(applyAction({ t: 'cmStaffWithdraw', id: s.id })).toBe('error');
    // næste dagsskift (0x8c34e0): ansat + transfernyheden 0x8dbef0
    const from = g.nextId.news;
    cmStaffOffersDaily(g);
    expect(s.club).toBe(vejle);
    expect(s.role).toBe('physio');
    expect(g.news.filter((x) => x.id >= from).map((x) => x.key)).toContain(`cm.stm.${s.id % 4}`);
    expect(g.cmStaffOffers?.some((o) => o.staff === s.id)).toBe(false);
  });

  it('No på Confirm Transfer Offer annullerer tilbuddet', () => {
    const s = Object.values(g.staff).find((x) => !x.club && x.role === 'physio' && !x.cmExtra && x.id !== Object.values(g.staff).find((y) => y.last === 'Terzi')?.id)!;
    for (const x of Object.values(g.staff).filter((y) => y.club === vejle && y.role === 'physio')) x.club = 0;
    const chk = cmStaffOfferCheck(g, s, vejle, JOB_CODE.physio);
    if (!chk) return;
    expect(cmOfferStaff(g, { staff: s.id, role: 'physio', wage: chk.wage * 3, years: 2, signOn: 0 })).toBe('ok');
    g.cmStaffOffers![g.cmStaffOffers!.length - 1].date = '2001-06-30';
    cmStaffOffersDaily(g);
    const n = g.news[0];
    if (n?.key !== 'cm.staffAgrees') return;   // (han kan sige nej – testen gælder kun bekræftelsen)
    expect(applyAction({ t: 'staffConfirm', news: n.id, answer: 'no' })).toBe('ok');
    expect(g.cmStaffOffers?.some((o) => o.staff === s.id)).toBe(false);
    cmStaffOffersDaily(g);
    expect(s.club).toBe(0);
  });

  it('hot-seat: kun køberen kan svare, også når en anden manager afvikler dagen', () => {
    const game = createGame(world, { managerName: 'A', managerNation: dk, clubId: vejle, activeNations: [dk], lang: 'fr', masking: true, seed: 3, mode: 'authentic' });
    const s = Object.values(game.staff).find((x) => x.first === 'Augusto' && x.last === 'Terzi')!;
    const wage = cmStaffOfferCheck(game, s, vejle, JOB_CODE.physio)!.wage;
    const others = Object.values(game.staff).filter((x) => x.role === 'physio' && x.id !== s.id);
    for (const x of others) if (x.club === vejle) x.club = 0;
    const team = others.filter((x) => !x.club).slice(0, STAFF_LIMITS.physio);
    expect(team).toHaveLength(STAFF_LIMITS.physio);
    for (const x of team) x.club = vejle;
    enableMultiplayer('buyer', 'A');
    const other = Object.values(game.clubs).find((c) => c.id && c.id !== vejle && c.nation === dk)!;
    game.humans!.push({ ...emptySlot('other', 'B', dk), userClub: other.id });
    expect(cmOfferStaff(game, { staff: s.id, role: 'physio', wage, years: 2, signOn: 0 })).toBe('ok');
    game.cmStaffOffers![0].date = addDays(game.date, -1);
    activate('other');
    cmStaffOffersDaily(game);
    expect(game.active).toBe('other');
    expect(game.news).toHaveLength(0);
    const [delay, accepted] = withHuman('buyer', () => game.news);
    expect(delay.key).toBe('cm.staffNoRoom');
    expect(accepted.key).toBe('cm.staffAgrees');
    expect(cmStaffDelayOpen(game, delay)).toBe(false);
    applyAction({ t: 'staffDelay', news: delay.id, delay: false });
    expect(withHuman('buyer', () => cmStaffDelayOpen(game, delay))).toBe(true);
    applyActionAs('buyer', { t: 'staffDelay', news: delay.id, delay: true });
    team[0].club = 0;
    game.date = addDays(game.date, 7);
    cmStaffOffersDaily(game);
    expect(game.news).toHaveLength(0);
    expect(applyAction({ t: 'staffConfirm', news: accepted.id, answer: 'yes' })).toBe('refused');
    expect(applyActionAs('buyer', { t: 'staffConfirm', news: accepted.id, answer: 'yes' })).toBe('ok');
    expect(s.club).toBe(0);
    game.date = addDays(game.date, 1);
    cmStaffOffersDaily(game);
    expect(s.club).toBe(vejle);
    expect(game.active).toBe('other');
  });
});
