import { expect, it } from 'vitest';
import { makePlayer, type SubPos } from '../src/game/data/generate';
import { GridSim } from '../src/game/engine/grid/adapter';
import { MatchSim, type EngineTeam } from '../src/game/engine/match';
import { Rng } from '../src/game/rng';
import { autoSelect, newTactic } from '../src/game/tactics';

function team(club: number): EngineTeam {
  const positions: SubPos[] = ['GK', 'RB', 'LB', 'CB', 'CB', 'RM', 'LM', 'CM', 'CM', 'CF', 'CF', 'GK', 'CB', 'CM', 'CF', 'DM'];
  const players = positions.map((sub, i) => makePlayer({
    id: club * 100 + i, club, sub, first: 'Test', last: `${club}-${i}`, nation: 0, dob: '2000-01-01',
    date: '2026-07-01', foot: 'R', height: 180, ca: 120, seed: 11,
  }));
  return { club, tactic: autoSelect(newTactic('4-4-2'), players), players: new Map(players.map(p => [p.id, p])) };
}

it('skud og hjørnespark fungerer uden Array.at som på ældre tv-browsere', () => {
  const sim = new MatchSim(team(1), team(2), { commentary: false }, new Rng(11));
  // Kun kampens egen liste: ingen ændring af testmiljøets Array.prototype.
  Object.defineProperty(sim.corners, 'at', { value: undefined });
  const report = sim.runToEnd();
  expect(report.shots.length).toBeGreaterThan(0);
  expect(sim.corners.length).toBeGreaterThan(0);
  expect(report.stats[0].corners + report.stats[1].corners).toBe(sim.corners.length);
});

it.each([['zone', MatchSim], ['gitter', GridSim]] as const)('%s: banen viser kun det seneste skud i det aktuelle minut uden Array.at', (_, Engine) => {
  const shots: { m: number; t: number; zone: number; outcome: string }[] = [];
  Object.defineProperty(shots, 'at', { value: undefined });
  const sim = Object.assign(Object.create(Engine.prototype), {
    minute: 15, shots, teams: [], g: { m: { ballX: 0, ballY: 0, gp: [] } },
  }) as MatchSim | GridSim;
  expect(sim.pitch().shot).toBeNull();
  shots.push({ m: 15, t: 0, zone: 2, outcome: 'off' }, { m: 15, t: 1, zone: 4, outcome: 'goal' });
  expect(sim.pitch().shot).toEqual({ team: 1, zone: 4, outcome: 'goal' });
  sim.minute++;
  expect(sim.pitch().shot).toBeNull();
});
