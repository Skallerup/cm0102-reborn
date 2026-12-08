// Squad Numbers-beskeden som i CM 01/02 (målt i originalen 9/11-2026): 4/8 "… squad numbers to be decided" med Respond,
// Submit sætter numrene og giver "The list has been submitted."; svarer manageren ikke, sendes listen før første kamp.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs, setClub, squad } from '../src/game/state';
import { squadNumbersDue } from '../src/game/squadNumbers';

const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
const start = (seed: number) => createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Manchester United')![0], activeNations: [eng], lang: 'en', masking: true, seed, mode: 'authentic' });
const until = (stop: () => boolean) => { for (let i = 0; i < 400 && !stop(); i++) { const r = continueGame(); if (r.match !== undefined) quickPlayUserMatch(); } };

describe('Squad Numbers-beskeden', () => {
  it('spilstarten uddeler ingen numre: databasens byte uændret (0 og dubletter), klubskifte beholder nummeret (oraklet 14/7-01 + sæsonen s1)', () => {
    start(7);
    const g = gs();
    const F = Object.fromEntries(w.playerFields.map((f, i) => [f, i]));
    let n = 0, zero = 0;
    for (const r of w.players) {
      const p = g.players[r[F.id] as number];
      if (!p || p.virtual) continue;
      const db = Number(r[F.number] ?? 0) || 0;
      expect(p.number ?? 0).toBe(db);
      n++; if (!db) zero++;
    }
    expect(n).toBeGreaterThan(1000);
    expect(zero).toBeGreaterThan(100);
    const beck = squad(g.userClub).find((p) => p.last === 'Beckham')!;
    const other = Object.values(g.clubs).find((c) => c.id !== g.userClub && squad(c.id).some((p) => p.number === beck.number))!.id;
    setClub(beck, other);
    expect(beck.number).toBe(7);
  }, 600_000);
  it('kommer den 4/8, og Submit sætter numrene', () => {
    start(7);
    const g = gs();
    until(() => g.date >= '2001-08-04');
    const n = g.news.find((x) => x.key === 'sqn.request');
    expect(n?.date).toBe('2001-08-04');
    expect(n?.params.club).toBe('Man Utd');
    expect(squadNumbersDue(g.userClub)).toBe(true);
    const sq = squad(g.userClub);
    const keane = sq.find((p) => p.last === 'Keane')!, veron = sq.find((p) => p.last === 'Verón')!;
    // Keane får 4, Verón intet nummer (som i målingen) – dubletter afvises
    expect(applyAction({ t: 'squadNumbers', nums: { [keane.id]: 4, [veron.id]: 4 } })).toBe('error');
    expect(applyAction({ t: 'squadNumbers', nums: { [keane.id]: 4, [veron.id]: 0 } })).toBe('ok');
    expect(keane.number).toBe(4);
    expect(veron.number).toBeUndefined();
    expect(squadNumbersDue(g.userClub)).toBe(false);
    expect(n?.params.done).toBe(1);
    const nums = squad(g.userClub).map((p) => p.number).filter(Boolean);
    expect(new Set(nums).size).toBe(nums.length);
  }, 600_000);
  it('sendes automatisk, hvis klubben skal spille, før der er svaret', () => {
    start(8);
    const g = gs();
    // første TÆLLENDE kamp efter beskeden 4/8 (forsæsonens venskabskampe/turné spilles før – menneskets klub er med i forkørslen)
    until(() => g.date > '2001-08-04' && Object.values(g.fixtures).some((f) => f.result && f.date > '2001-08-04' && !f.comp.startsWith('FR') && (f.home === g.userClub || f.away === g.userClub)));
    expect(squadNumbersDue(g.userClub)).toBe(false);
    expect(g.news.find((x) => x.key === 'sqn.request')?.params.done).toBe(1);
  }, 600_000);
});
