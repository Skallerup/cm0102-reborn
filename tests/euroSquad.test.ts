// European Squad som i CM 01/02 (målt i originalen 9/11-2026): 31/8 "… to register players for next phase" med Respond; kun de
// tilmeldte (højst 25) kan spille i turneringen, og beskeden får "25 players were registered."
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';
import { RES_SKIP } from '../src/game/cmReserves';
import { euroClickable, euroComp, euroDue, euroRegistered, euroScreenList, euroSubmitCheck, euroToggle } from '../src/game/euroSquad';
import { cmEuroRegAuto } from '../src/game/cmEuroReg';
import { newsBody, newsTitle } from '../src/ui/screens/common';

const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');

describe('European Squad', () => {
  it('0x85b020/0x47a9e0 (originalens logik): nyheden på fasedagen, +0x6d som computerens klubber, kun de tilmeldte spiller i Europa', () => {
    createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Manchester United')![0], activeNations: [eng], lang: 'en', masking: true, seed: 9, mode: 'authentic' });
    RES_SKIP.on = true; // reservekampene påvirker hverken tilmeldingen eller kalenderen
    const g = gs();
    const run = (stop: () => boolean) => { for (let i = 0; i < 400 && !stop(); i++) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); } };
    run(() => g.news.some((x) => x.key === 'eur.cmReq') || g.date >= '2001-09-02');
    expect(euroComp(g.userClub)).toBeTruthy();
    const n = g.news.find((x) => x.key === 'eur.cmReq')!;
    // fasedagene 0x9058e0: fase 1 fre 3/8-01, fase 2 fre 31/8-01. NB: CL 0x586660 springer i fase 1 holdposter med status 7 over (ikke porteret
    // – cmEuroRegDaily tager alle CL-hold); originalen (ejerens måling 9/11) gav Man Utd nyheden 31/8 "first group stage" med 25.
    const stage = Number(n.params.stage);
    expect(n.date).toBe(stage === 1 ? '2001-08-03' : '2001-08-31');
    expect(n.params).toMatchObject({ club: 'Man Utd', n: 25, cnt: 0, cl: 1 });
    expect(newsBody(n)).toMatch(stage === 1 ? /Man Utd have been requested to register a maximum of 25 players to be eligible for the qualifying phase of the .*Champions/
      : /Man Utd may register 25 players to be eligible for the first group stage of the .*Champions/);
    expect(newsTitle(n)).toBe(stage === 1 ? 'Man Utd to register players for qualifying phase' : 'Man Utd to register players for next phase');
    expect(euroDue(g.userClub)).toBe(true);
    const list = euroScreenList(g, g.userClub);
    // Auto = 0x85aae0(klub, fase, 1): 11 + 14 pladser som "In" (1)
    const auto = cmEuroRegAuto(g, g.userClub, stage, new Map(list.map((p) => [p.id, p.cmEuroReg ?? 0])));
    const ins = list.filter((p) => auto.get(p.id) === 1).map((p) => p.id);
    expect(ins.length).toBe(25);
    const beckham = list.find((p) => p.last === 'Beckham')!;
    const adds = ins.filter((id) => id !== beckham.id);
    expect(applyAction({ t: 'euroSquadCm', adds, removes: [] })).toBe('ok');
    expect(euroDue(g.userClub)).toBe(false);
    expect(n.params.done).toBe(adds.length);
    expect(newsBody(n)).toMatch(new RegExp(`${adds.length} players were registered\\.$`));
    expect(list.filter((p) => p.cmEuroReg === 2).length).toBe(adds.length);
    expect(beckham.cmEuroReg).toBeUndefined();
    expect(euroRegistered(g.userClub)?.has(beckham.id)).toBe(false);
    // første europæiske kamp: Beckham spiller ikke (EUROPE_RULES 0x5832e0 læser samme +0x6d)
    const comp = euroComp(g.userClub)!.id;
    const played = () => Object.values(g.fixtures).find((f) => f.comp === comp && f.result && (f.home === g.userClub || f.away === g.userClub));
    // fase 2 (31/8) efter fase 1: ny anmodning – svaret uden nye spillere (ellers tilmelder nødløsningen på kampdagen som computeren)
    run(() => { if (euroDue(g.userClub)) expect(applyAction({ t: 'euroSquadCm', adds: [], removes: [] })).toBe('ok'); return !!played(); });
    expect(beckham.cmEuroReg).toBeUndefined();
    const f = played()!;
    const rep = g.reports[f.id];
    expect(rep).toBeTruthy();
    expect(rep.players.some((l) => l.id === beckham.id && l.minutes > 0)).toBe(false);
  }, 600_000);

  it('0x47a9e0: klik, klikbarhed og Submit-reglerne', () => {
    expect([0, 1, 2, 4].map(euroToggle)).toEqual([1, 0, 4, 2]);
    expect(euroClickable(0, 25, 25, 2, 0)).toBe(false);            // fuld liste: tomme felter kan ikke klikkes
    expect(euroClickable(0, 24, 25, 2, 0)).toBe(true);
    expect(euroClickable(2, 20, 25, 2, 0)).toBe(false);            // tilmeldte kan kun afmeldes i fase 3 …
    expect(euroClickable(2, 20, 25, 3, 1)).toBe(true);
    expect(euroClickable(2, 20, 25, 3, 2)).toBe(false);            // … højst 2
    expect(euroClickable(8, 0, 25, 2, 0)).toBe(false);             // "Ine"
    expect(euroSubmitCheck(20, 30, 2, 0)).toBeNull();
    expect(euroSubmitCheck(19, 30, 2, 0)).toBe('min20');
    expect(euroSubmitCheck(17, 18, 1, 0)).toBe('notAll');
    expect(euroSubmitCheck(18, 18, 1, 0)).toBeNull();
    expect(euroSubmitCheck(5, 30, 2, 20)).toBeNull();              // fase ≠ 1 med tilmeldte: bekræft
  });

  it('en ikke-kvalificeret klub får ingen anmodning (og en hængende ryddes)', () => {
    const club = w.clubs.find((c) => c[1] === 'Crewe Alexandra' || c[1] === 'Wigan Athletic')![0];
    createGame(w, { managerName: 'T', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 9, mode: 'authentic' });
    RES_SKIP.on = true;
    const g = gs();
    expect(euroComp(g.userClub)).toBeUndefined();
    g.clubs[g.userClub].euroDue = g.season;
    expect(euroDue(g.userClub)).toBe(false);
    const run = (stop: () => boolean) => { for (let i = 0; i < 400 && !stop(); i++) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); } };
    run(() => g.date >= '2002-02-02');
    expect(g.news.some((x) => x.key === 'eur.request' || x.key === 'eur.cmReq')).toBe(false);
  }, 600_000);
});
