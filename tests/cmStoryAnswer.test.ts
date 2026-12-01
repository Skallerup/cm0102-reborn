// Medieporten trin 5o: menneskets svar på en pressehistorie ("Select Media Response" 0x7423c0, Ok 0x742de0 → 0x741020(staff, klub, type, svar),
// 0x786d30 → plads 0xa/0xd) – src/game/cmStoriesGame.ts cmStoryAnswer.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { addNews, gs } from '../src/game/state';
import { applyAction } from '../src/game/actions';
import { cmStoryOpen, storyStats } from '../src/game/cmStoriesGame';
import type { GameState } from '../src/game/types';

const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;

function start(cmStories: boolean): GameState {
  const c = world.clubs.find((x) => x[1] === 'Vejle Boldklub')!;
  createGame(world, { managerName: 'M S', managerNation: c[3] as number, clubId: c[0], activeNations: [c[3] as number], lang: 'en', masking: true, seed: 1, mode: 'authentic', cmStories });
  return gs();
}
const story = (g: GameState, pid: number, club: number, key = 'cmmh.a18c60', t = 0, extra: Record<string, number> = {}) => {
  addNews({ cat: 'general', key, params: { t, v: 0, club, ...extra }, link: { kind: 'player', id: pid } });
  return g.news[0];
};

describe('pressehistoriens svar (0x742de0 → 0x741020)', { timeout: 600_000 }, () => {
  it('menneskets klub: Respond åbner, svaret skrives i plads 0xa, 0x741020 kører uden stop, kun én gang', () => {
    const g = start(true);
    const squad = Object.values(g.players).filter((p) => p.club === g.userClub);
    const p = squad[0];
    const n = story(g, p.id, g.userClub!);
    expect(n.key).toBe('cmmh.a18c60');
    expect(cmStoryOpen(g, n)).toBe(true);
    const before = squad.map((q) => q.morale);
    const stops = Object.keys(storyStats.stops).filter((k) => k.startsWith('ans')).length;
    expect(applyAction({ t: 'cmStory', news: n.id, answer: 3 })).toBe('ok');
    expect(n.params!.ans).toBe(3);
    expect(cmStoryOpen(g, n)).toBe(false);
    expect(Object.keys(storyStats.stops).filter((k) => k.startsWith('ans')).length).toBe(stops);
    // No Comment (0x741020 standardgrenen): moralen flytter sig for spilleren/truppen
    expect(squad.some((q, i) => q.morale !== before[i])).toBe(true);
    expect(applyAction({ t: 'cmStory', news: n.id, answer: 1 })).toBe('error');
  });
  it('0xbdd (cmbh.): svaret i plads 0xd (s13); computerklubbens historie og ugyldige svar afvises', () => {
    const g = start(true);
    const p = Object.values(g.players).find((q) => q.club === g.userClub)!;
    const b = story(g, p.id, g.userClub!, 'cmbh.a39708', 0x2b, { own: 1, s13: 0 });
    expect(applyAction({ t: 'cmStory', news: b.id, answer: 4 })).toBe('error');
    expect(applyAction({ t: 'cmStory', news: b.id, answer: 1 })).toBe('ok');
    expect(b.params!.s13).toBe(1);
    const other = Object.values(g.players).find((q) => q.club && q.club !== g.userClub)!;
    const o = story(g, other.id, other.club!);
    expect(cmStoryOpen(g, o)).toBe(false);
    expect(applyAction({ t: 'cmStory', news: o.id, answer: 1 })).toBe('error');
  });
  it('uden g.cmStories: intet svar', () => {
    const g = start(false);
    const p = Object.values(g.players).find((q) => q.club === g.userClub)!;
    const n = story(g, p.id, g.userClub!);
    expect(cmStoryOpen(g, n)).toBe(false);
    expect(applyAction({ t: 'cmStory', news: n.id, answer: 1 })).toBe('error');
  });
});
