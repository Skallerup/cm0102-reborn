// Next Match → Match Rules: afgørelsesreglerne (0x45e098–0x45e3d2) ud fra fixture +0x38-flaget – golden goal (0x80), forlænget (2), straffe (1),
// udebanemål (w30 % 10 = 4). Teksterne er exe-strengene 0x98f364–0x98f488.
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { tieRules } from '../src/ui/screens/NextMatchClassic';
import type { Fixture } from '../src/game/types';

let cup: string, home: number, away: number;
beforeAll(() => {
  const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  const arsenal = w.clubs.find((c) => c[1] === 'Arsenal')![0];
  createGame(w, { managerName: 'T', managerNation: eng, clubId: arsenal, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  cup = Object.values(g.comps).find((c) => c.type === 'cup')!.id;
  home = arsenal; away = w.clubs.find((c) => c[1] === 'Southampton')![0];
}, 120_000);

const fx = (w30: number, f38: number) => ({ comp: cup, home, away, round: 1, date: '2001-09-01', cm: { w30, b34: 0, b3a: 4, f38 } }) as unknown as Fixture;

describe('tieRules', () => {
  it('golden goal: forlænget med golden goal, derefter straffe', () => {
    expect(tieRules(gs(), fx(60, 0x83))).toEqual([
      'Golden goal extra time played if scores are level after ninety minutes', 'Penalty shoot-out if scores are still level']);
  });
  it('almindelig pokalkamp: forlænget og straffe', () => {
    expect(tieRules(gs(), fx(60, 3))).toEqual(['Extra time played if scores are level after ninety minutes', 'Penalty shoot-out if scores are still level']);
  });
  it('kun straffe: efter 90 minutter; ingen flag: ingen linjer', () => {
    expect(tieRules(gs(), fx(60, 1))).toEqual(['Penalty shoot-out if scores are level after ninety minutes']);
    expect(tieRules(gs(), fx(60, 0))).toEqual([]);
  });
  it('andet ben: udebanemål efter 90 minutter / efter forlænget', () => {
    expect(tieRules(gs(), fx(64, 0x0))[0]).toBe('Away goals used if scores are level after ninety minutes');
    expect(tieRules(gs(), fx(64, 0x4003))).toEqual([
      'Extra time played if scores are level after ninety minutes', 'Away goals used if scores are level after extra time', 'Penalty shoot-out if scores are still level']);
  });
});
