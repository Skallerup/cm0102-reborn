// Ejerens fejl 3/12: "jeg kan fyre en træner uden at betale ham noget". Originalen:
//  - spillere, Release On A Free 0x8f8670 (@0x8f87c4): kontrakt type 2 og dage tilbage (0x85fa00) > 0 → trunc(ugeløn · dage / 7) = hele den
//    resterende løn, vil han væk (0x866f60) trunc(/4); betales af 0x8c1af0 som løn (pay_wages 0x599920);
//  - stab, Terminate Contract 0x4e53e0 → 0x8c1af0(staff, klub, 0, 0, 1): argumentet 1 springer betalingen over – ingen kompensation.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { releaseCost, releasePlayer } from '../src/game/transfers';
import { fireStaff } from '../src/game/staff';
import { daysBetween } from '../src/game/dates';

describe('kompensation ved fritstilling/afskedigelse (Silkeborg 1.7.01)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const silk = world.clubs.find((c) => c[1].startsWith('Silkeborg'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: silk, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();

  it('stab: Terminate Contract koster intet', () => {
    const coach = Object.values(g.staff).find((x) => x.club === silk && x.role === 'coach')!;
    const bal = g.clubs[silk].balance, w = g.clubs[silk].finance.wages, o = g.clubs[silk].finance.other;
    expect(fireStaff(coach.id)).toBe(0);
    expect(coach.club).toBe(0);
    expect(g.clubs[silk].balance).toBe(bal);
    expect(g.clubs[silk].finance.wages).toBe(w);
    expect(g.clubs[silk].finance.other).toBe(o);
  });

  it('spiller: hele den resterende løn (ugeløn · dage / 7), bogført som løn', () => {
    const p = Object.values(g.players).filter((x) => x.club === silk && x.contract && !x.cmContract?.b45).sort((a, b) => a.value - b.value)[0];
    const days = daysBetween(g.date, p.contract!.expires);
    expect(days).toBeGreaterThan(0);
    const pay = Math.trunc((p.contract!.wage * days) / 7);
    expect(releaseCost(p)).toBe(pay);
    const bal = g.clubs[silk].balance, w = g.clubs[silk].finance.wages;
    expect(releasePlayer(p.id)).toBe('ok');
    expect(g.clubs[silk].balance).toBe(bal - pay);
    expect(g.clubs[silk].finance.wages).toBe(w + pay);
  });
});
