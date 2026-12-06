// Klubskiftets historier fra 0x758200 (NewsItem 0xbe5/0xbe4): visningsteksterne 0x75b9c0/0x75d210 (src/ui/cmMediaNews.ts cmSaleBody). Strengvalget
// art × variant × stor klub (0xbe5) og variant 0..3 (0xbe4) er kørt af i unicorn (memu.py på k-2001-10-13, Everton = lokal, Roma = udenlandsk).
import { describe, expect, it } from 'vitest';
import { cmSaleBody } from '../src/ui/cmMediaNews';
import type { GameState, NewsItem } from '../src/game/types';

const g = {
  clubs: { 1: { name: 'Everton', short: 'Everton', nation: 0, stadium: 'Goodison Park' }, 2: { name: 'AS Roma', short: 'Roma', nation: 1, stadium: 'Olimpico' } },
  nations: [{ name: 'England', adj: 'English' }, { name: 'Italy', adj: 'Italian' }],
  userClub: 1, manager: { nation: 0 },
} as unknown as GameState;
const base = { player: 'Cláudio Abreu', playerLast: 'Abreu', tName: 'Bernardo', tLast: 'Bernardo', mgr: 'Walter Smith', mgrLast: 'Smith' };
const body = (p: Record<string, number>) => cmSaleBody(g, { key: 'cmbe.x', params: { ...base, ...p } } as unknown as NewsItem);

describe('0x75b9c0 (0xbe5, købet)', () => {
  it('art × stor klub × variant → unicorns strengvalg', () => {
    expect(body({ w: 0xbe5, kind: 1, big: 0, v: 0, club: 1, mk: 1, pm: 1 })).toMatch(/^Everton's acquisition of goalkeeper Cláudio Abreu has been greeted.*\n\nA national newspaper indicated .*boss Walter Smith that Everton is out/s);
    expect(body({ w: 0xbe5, kind: 1, big: 0, v: 1, club: 2, pm: 1 })).toBe('As AS Roma boss Walter Smith completed the transfer of goalkeeper Cláudio Abreu, delighted Roma fans gathered outside the ground to rejoice.');
    expect(body({ w: 0xbe5, kind: 1, big: 1, v: 1, club: 1 })).toMatch(/^Everton fans gathered outside of the club's ground as boss Walter Smith confirmed/);
    expect(body({ w: 0xbe5, kind: 2, big: 0, v: 0, club: 1 })).toMatch(/^Everton's acquisition of Cláudio Abreu has prompted Bernardo to herald/);
    expect(body({ w: 0xbe5, kind: 2, big: 0, v: 1, club: 1 })).toMatch(/new signing Cláudio Abreu is sure to spark at Goodison Park\.\n\nBernardo stressed .* move Everton up/s);
    expect(body({ w: 0xbe5, kind: 2, big: 1, v: 0, club: 2 })).toMatch(/^AS Roma player Bernardo has said everyone at Olimpico is pleased .*reinforces Roma's position/s);
    expect(body({ w: 0xbe5, kind: 2, big: 1, v: 1, club: 1 })).toBe('Everton player Bernardo has said everyone at Goodison Park is thrilled that Cláudio Abreu is joining the club.');
  });
});

describe('0x75d210 (0xbe4, salget)', () => {
  it('variant 0..3 → a59e14/a59f70/a5a080/a5a1ec', () => {
    expect(body({ w: 0xbe4, v: 0, sell: 1, buy: 2 })).toMatch(/^Several Everton players have declined to comment on their club's transfer of Cláudio Abreu to Roma\./);
    expect(body({ w: 0xbe4, v: 1, sell: 1, buy: 2 })).toBe("Manager Walter Smith's decision to let Cláudio Abreu move to AS Roma has sparked rumours of discontent amongst the remaining Everton players.");
    expect(body({ w: 0xbe4, v: 2, sell: 1, buy: 2 })).toMatch(/^AS Roma's acquisition of Everton star Cláudio Abreu has prompted former colleague Bernardo .* boss Smith's decision/);
    expect(body({ w: 0xbe4, v: 3, sell: 2, buy: 1 })).toBe('Worried AS Roma star Bernardo has told the press that he is unhappy that former colleague Cláudio Abreu has been transferred to Everton.');
  });
});
