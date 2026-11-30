// Pressehistorien (0x72d270 del A, src/ui/cmMediaNews.ts): faste pladser → forventet engelsk tekst. Strengvalget pr. type × variant ×
// lokal/udenlandsk er kørt af i unicorn (hele exe'en på dagsbilledet k-2001-10-13, Everton = lokal for en engelsk manager, Roma = udenlandsk).
import { describe, expect, it } from 'vitest';
import { CM_MEDIA_STORY, cmMediaStoryBody, cmMediaTypeName } from '../src/ui/cmMediaNews';
import { en } from '../src/i18n/en';
import type { GameState, NewsItem } from '../src/game/types';

const g = {
  clubs: { 1: { name: 'Everton', short: 'Everton', nation: 0 }, 2: { name: 'AS Roma', short: 'Roma', nation: 1 }, 3: { name: 'Arsenal', short: 'Arsenal', nation: 0 } },
  nations: [{ name: 'England', adj: 'English' }, { name: 'Italy', adj: 'Italian' }],
  userClub: 1, manager: { nation: 0 },
} as unknown as GameState;
const story = (p: Record<string, string | number>) => cmMediaStoryBody(g, { params: { player: 'Marc Vaughan', playerLast: 'Vaughan', mgr: 'Walter Smith', mgrLast: 'Smith', mk: 1, ...p } } as unknown as NewsItem);

describe('pressehistorien 0x72d270 del A', () => {
  it('alle strenge findes på engelsk, og ingen pladsholder står tilbage', () => {
    for (const [t, tab] of Object.entries(CM_MEDIA_STORY))
      for (let v = 0; v < tab.length + 2; v++)
        for (const club of [1, 2]) {
          for (const k of tab[Math.min(v, tab.length - 1)]) expect(en[`cmmn.${k}`], k).toBeTruthy();
          const s = story({ t: Number(t), v, club, rival: 3, rivalMgr: 'Arsène Wenger' });
          expect(s, `${t}/${v}/${club}`).not.toMatch(/[{}<>]|cmmn\./);
        }
  });
  it('medietypens navn: lokalt ordet, udenlandsk med nationaliteten', () => {
    expect(cmMediaTypeName(g, 1, 1, true)).toBe('national newspaper');
    expect(cmMediaTypeName(g, 1, 2, false)).toBe('Italian national newspaper');
    expect(cmMediaTypeName(g, 3, 1, true)).toBe('national radio station');
    expect(cmMediaTypeName(g, 3, 2, false)).toBe('Italian radio station');
    expect(cmMediaTypeName(g, 7, 2, false)).toBe('Italian website');
    expect(cmMediaTypeName(g, 0, 1, true)).toBe('website');
    expect(cmMediaTypeName(g, 1, 1, true, 'The Sun')).toBe('The Sun');
  });
  it('type 0xe (målmandens form): lokal og udenlandsk variant 0', () => {
    expect(story({ t: 0xe, v: 0, club: 1 })).toBe("A national newspaper has run a column indicating that Marc Vaughan's inconsistent form is costing Everton dearly.");
    expect(story({ t: 0xe, v: 0, club: 2 })).toBe("An Italian national newspaper has run a column indicating that Marc Vaughan's inconsistent form is costing Roma dearly.");
    expect(story({ t: 0xe, v: 9, club: 2 })).toBe("A media pundit has questioned whether Roma's Marc Vaughan can still command the respect of his teammates after his recent erratic displays.");
  });
  it('type 2 (pladsen i truppen) med medietypen og a/an', () => {
    expect(story({ t: 2, v: 3, club: 1 })).toBe("A national newspaper has raised doubts over Marc Vaughan's claims for a place in the Everton squad.");
    expect(story({ t: 2, v: 0, club: 2, mk: 5 })).toBe("An Italian magazine has raised doubts over Marc Vaughan's claims for a place in the Roma squad.");
  });
  it('type 9 (dårligt køb): rivalen og hans manager', () => {
    expect(story({ t: 9, v: 0, club: 2, rival: 3, rivalMgr: 'Arsène Wenger' })).toBe('Arsenal boss Arsène Wenger has been quoted in the Italian press as saying that while he believes Marc Vaughan to be a quality player, he cannot see him doing the business under the current regime at Roma.');
    expect(story({ t: 9, v: 1, club: 1, rival: 3, rivalMgr: 'Arsène Wenger' })).toBe("Arsenal supremo Arsène Wenger is quoted as being 'highly amused' at Everton's recent purchase of Marc Vaughan.");
  });
  it('type 0x22 og 0x21 (manageren): navn og efternavn', () => {
    expect(story({ t: 0x22, v: 1, club: 1 })).toBe('Everton manager Walter Smith has come under fire from one of his own players.\n\nMarc Vaughan claims he does not believe Smith has what it takes to motivate the players and needs to improve his communication skills.');
    expect(story({ t: 0x21, v: 2, club: 1 })).toBe('Marc Vaughan has blamed his recent dip in form on manager Walter Smith.\n\nVaughan said that he would never find his best form while Smith remained at the club.');
  });
  it('type 0: ni varianter, standardgrenen ved negativ/stor variant', () => {
    expect(story({ t: 0, v: 5, club: 2 })).toBe("A radio debate raged in Italy over the reason Roma's manager Walter Smith persists in playing Marc Vaughan when it is obvious that he isn't producing the goods on the pitch.");
    expect(story({ t: 0, v: 8, club: 1 })).toBe("A national newspaper has suggested that Marc Vaughan's poor movement is leaving the Everton midfield short of attacking outlets.");
    expect(story({ t: 0, v: -1, club: 1 })).toBe(story({ t: 0, v: 8, club: 1 }));
    expect(story({ t: 0x20, v: 0, club: 1 })).toMatch(/^An Everton supporters' club spokesman/);
  });
});
