// Pressehistoriens del B (0x72fbe1, src/ui/cmMediaNews.ts cmMediaReplyKey/cmMediaReply): seerens svar under historien – svar 1 0x730dbe,
// 2 0x730a0e, 3 a1ba14; type 0 svar 1 = blokken 0x730dcb/0x73112f (variant, kvalitetsmasken plads 0x12, plads 0x10, alderen plads 0x11).
// Strengvalget er kørt af i unicorn (hele exe'en på dagsbilledet k-2001-10-13, ~/cm0102-engine/tools/media/run72d270h.py): type 0 – variant
// {0,3,5,8,9} × maske × plads 0x10 × alder × svar × lokal – 1328 tilfælde lig porten (variant 8: emulatoren stopper i del A, før del B).
import { describe, expect, it } from 'vitest';
import { cmMediaReplyKey, cmMediaStoryBody } from '../src/ui/cmMediaNews';
import { en } from '../src/i18n/en';
import type { GameState, NewsItem } from '../src/game/types';

const mk = (cmStories: boolean, userClub = 1) => ({
  clubs: { 1: { name: 'Everton', short: 'Everton', nation: 0 }, 2: { name: 'AS Roma', short: 'Roma', nation: 1 }, 3: { name: 'Arsenal', short: 'Arsenal', nation: 0 } },
  nations: [{ name: 'England', adj: 'English' }, { name: 'Italy', adj: 'Italian' }],
  userClub, manager: { nation: 0 }, ...(cmStories ? { cmStories: 1 } : {}),
}) as unknown as GameState;
const body = (g: GameState, p: Record<string, string | number>) =>
  cmMediaStoryBody(g, { params: { player: 'Paolo Di Canio', playerLast: 'Di Canio', mgr: 'Walter Smith', mgrLast: 'Smith', mk: 1, v: 0, club: 1, ...p } } as unknown as NewsItem);
const reply = (s: string) => s.split('\n\n').pop();

describe('pressehistoriens svartekst 0x72fbe1 (del B)', () => {
  it('tre typer × tre svar: exe-strengene med navnet (kaldenavn/efternavn) og klubben', () => {
    const g = mk(true);
    const want: Record<number, string[]> = {
      2: ['You have asked the press to give Di Canio more time to settle at the club.',
        "You have admitted to reporters that you are unhappy with Di Canio's contribution."],
      7: ['You have indicated that Di Canio is very mature for his age and can cope easily with the pressure.',
        'You have confirmed that Di Canio is having trouble coping with the pressure of first team football and may require a rest.'],
      0x21: ['You have told the press that there are no problems between you and Di Canio.',
        'You have told the press that there are differences of opinion between you and Di Canio, but this matter will not affect your ability to work together.'],
      4: ['You have issued a press release indicating that Di Canio still has a lot to offer Everton',
        'You have issued a press release admitting that  Di Canio faces a battle to keep his place in the Everton side.'],
    };
    for (const [t, [a1, a2]] of Object.entries(want)) {
      expect(reply(body(g, { t: Number(t), ans: 1, s0e: 1 }))).toBe(a1);
      expect(reply(body(g, { t: Number(t), ans: 2, s0e: 1 }))).toBe(a2);
      expect(reply(body(g, { t: Number(t), ans: 3, s0e: 1 }))).toBe('You have decided to ignore this news report.');
      expect(body(g, { t: Number(t) })).toBe(body(mk(false), { t: Number(t), ans: 1 }));
    }
    // type 4 svar 2: plads 0xe = 0 → "force his way into"
    expect(reply(body(g, { t: 4, ans: 2, s0e: 0 }))).toBe('You have issued a press release admitting that  Di Canio faces a battle to force his way into the Everton side.');
  });
  it('kun seerens klub (plads 0x17) og kun med g.cmStories', () => {
    for (const t of [2, 0x21]) {
      const a = body(mk(true), { t });
      expect(body(mk(true, 3), { t, ans: 1 })).toBe(a);
      expect(body(mk(false), { t, ans: 1 })).toBe(a);
      expect(body(mk(true, 0), { t, ans: 1 })).not.toContain('You have');
      expect(body(mk(true), { t, ans: 1 })).not.toBe(a);
    }
  });
  it('type 0 svar 1 (0x730dcb): variant, masken, plads 0x10 og alderen – unicorn-tilfælde', () => {
    // [variant, maske, plads 0x10, alder, lokal] → streng
    const cases: [number, number, number, number, boolean, string][] = [
      [0, 0, 1, 20, true, 'a1af60'], [3, 0, 1, 20, true, 'a1ab6c'], [5, 0, 4, 27, true, 'a1b0d0'], [8, 0, 4, 27, true, 'a1b074'],
      [8, 0x800000, 4, 27, true, 'a1b14c'], [8, 0, 4, 25, true, 'a1b008'], [8, 0, 4, 20, true, 'a1aefc'], [9, 0, 5, 20, true, 'a1aefc'],
      [9, 0, 6, 20, true, 'a1ae98'], [9, 0, 7, 20, true, 'a1b0d0'], [9, 0, 0, 20, true, 'a1b0d0'],
      [8, 8, 1, 20, true, 'a1afa4'], [8, 2, 1, 20, true, 'a1afa4'], [8, 2, 1, 20, false, 'a1af60'], [8, 1, 1, 20, true, 'a1af60'],
      [0, 8, 1, 20, true, 'a1af60'],
    ];
    for (const [v, f, s10, age, local, k] of cases) expect(cmMediaReplyKey(0, 1, v, f, s10, age, -1, local), `${v}/${f}/${s10}/${age}/${local}`).toBe(k);
    // svar 2: a1b958 ved variant > 7 og "coping"-bittene, ellers a1b9b4
    expect(cmMediaReplyKey(0, 2, 8, 8, 1, 20, -1, true)).toBe('a1b958');
    expect(cmMediaReplyKey(0, 2, 8, 1 | 8, 1, 20, -1, true)).toBe('a1b9b4');
    expect(cmMediaReplyKey(0, 2, 5, 8, 1, 20, -1, true)).toBe('a1b9b4');
    const g = mk(true);
    expect(reply(body(g, { t: 0, v: 8, ans: 1, f: 0, s10: 4, s11: 27 }))).toBe('You have told the press that Di Canio is a useful squad member.');
    expect(reply(body(g, { t: 0, v: 9, ans: 1, f: 0, s10: 4, s11: 27 }))).toBe("You have told the press that you require players of Di Canio's calibre to give the squad depth.");
  });
  it('alle svarstrenge findes på engelsk, uden rester af pladsholdere', () => {
    const g = mk(true);
    for (const t of [0, 2, 4, 7, 9, 0xc, 0xd, 0xe, 0x1e, 0x20, 0x21, 0x22, 0x23])
      for (const ans of [1, 2, 3])
        for (const [v, f, s10, s11] of [[0, 0, 1, 20], [8, 8, 4, 27], [9, 0x800000, 4, 27], [8, 0, 4, 24], [4, 0, 6, 20], [3, 0, 1, 20]]) {
          const k = cmMediaReplyKey(t, ans, v, f, s10, s11, 0, true);
          expect(en[`cmmn.${k}`], `${t}/${ans}/${k}`).toBeTruthy();
          expect(reply(body(g, { t, v, ans, f, s10, s11, s0e: 0 })), `${t}/${ans}`).toMatch(/^You have [^{}<>]+$/);
        }
  });
});
