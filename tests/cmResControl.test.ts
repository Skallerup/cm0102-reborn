// "Control Reserve Team" (HUMAN_MANAGER +0x9a05 – 0x5fd480/0x5fd590) i reservekampene: setupTeam 0x6db8cc → menneskets egen udtagelse 0x6dbb80
// (pladserne fra reserveudtagelsen, en spiller der ikke kan spille lades tom) i stedet for assistentens 0x600e90 → pick_team, der kun tager
// spillere uden for førsteholdet (sim.ts rsvOwn/rsvCands). Original DB, ægte tilstand, Man Utd (reservehold – 0x542740).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { prepareMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { RSV_COMP, rsvClearSelection, rsvControlled, rsvCtrlFlag, rsvDefaultTactic, rsvSenior } from '../src/game/cmReserveMatches';
import type { Fixture, GameState } from '../src/game/types';

describe('Control Reserve Team: reservekampens udtagelse', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
  const ars = world.clubs.find((c) => c[2] === 'Arsenal')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs() as GameState;
  const f: Fixture = { id: -1000000777, comp: RSV_COMP, date: g.date, home: mu, away: ars, round: 0 };
  const lineupOf = () => {
    g.fixtures[f.id] = f;
    try { return prepareMatch(f).home.tactic.lineup.filter(Boolean); } finally { delete g.fixtures[f.id]; }
  };
  const ok = (p: { injury?: unknown; banned: number }) => !p.injury && !(p.banned > 0);
  // reserveudtagelsen med to seniorer øverst – assistenten (pick_team for menneskets klub) tager aldrig seniorer
  const seniors = squad(mu).filter((p) => rsvSenior(p) && ok(p)).slice(0, 2).map((p) => p.id);
  const res = rsvDefaultTactic(g, mu);
  g.resTactic = { ...res, lineup: [...seniors, ...res.lineup.slice(2)], bench: res.bench.filter((id) => !seniors.includes(id)) };

  it('uden kontrol: assistenten udtager blandt spillerne uden for førsteholdet', () => {
    expect(rsvControlled(g, mu)).toBe(false);
    const xi = lineupOf();
    expect(xi.length).toBe(11);
    for (const id of seniors) expect(xi).not.toContain(id);
  });

  it('med kontrol (0x6dbb80): menneskets egen reserveudtagelse – også seniorerne i den', () => {
    expect(applyAction({ t: 'ctrlRes', on: true })).toBe('ok');
    expect(rsvControlled(g, mu)).toBe(true);
    expect(rsvControlled(g, ars)).toBe(false);
    expect(lineupOf()).toEqual(g.resTactic!.lineup.filter(Boolean));
  });

  it('0x6dbb80: en spiller i udtagelsen, der ikke kan spille (her: ikke længere i klubben), lades tom – intet fyldes op', () => {
    const p = g.players[g.resTactic!.lineup[0]];
    p.club = ars;
    try {
      const xi = lineupOf();
      expect(xi).not.toContain(p.id);
      expect(xi.length).toBe(10);
    } finally { p.club = mu; }
    applyAction({ t: 'ctrlRes', on: false });
  });

  it('på ferie (0x600a50(klub, 0, 1, 0, 0) = 0): assistenten udtager og skifter, selv med kontrol; flaget 0x5fd480 er stadig sat', () => {
    applyAction({ t: 'ctrlRes', on: true });
    g.manager.holiday = { days: 7 } as never;
    try {
      expect(rsvCtrlFlag(g, mu)).toBe(true);
      expect(rsvControlled(g, mu)).toBe(false);
      for (const id of seniors) expect(lineupOf()).not.toContain(id);
    } finally { delete (g.manager as { holiday?: unknown }).holiday; applyAction({ t: 'ctrlRes', on: false }); }
  });

  it('0x896fe0(klub, 1, 0, 0) efter kampen: reserveudtagelsen tømmes kun uden kontrol', () => {
    const keep = g.resTactic;
    applyAction({ t: 'ctrlRes', on: true });
    rsvClearSelection(g, mu);
    expect(g.resTactic).toBe(keep);
    applyAction({ t: 'ctrlRes', on: false });
    rsvClearSelection(g, ars);
    expect(g.resTactic).toBe(keep);
    rsvClearSelection(g, mu);
    expect(g.resTactic).toBeUndefined();
    g.resTactic = keep;
  });
});
