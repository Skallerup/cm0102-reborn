// Pressehistoriens del B (0x72fbe1, src/ui/cmMediaNews.ts cmMediaReplyKey/cmMediaReply): seerens svar under historien – svar 1 0x730dbe,
// 2 0x730a0e, 3 a1ba14; type 0 svar 1 = blokken 0x730dcb/0x73112f (variant, kvalitetsmasken plads 0x12, plads 0x10, alderen plads 0x11).
// Strengvalget er kørt af i unicorn (hele exe'en på dagsbilledet k-2001-10-13, ~/cm0102-engine/tools/media/run72d270h.py): type 0 – variant
// {0,3,5,8,9} × maske × plads 0x10 × alder × svar × lokal – 1328 tilfælde lig porten (variant 8: emulatoren stopper i del A, før del B).
import { describe, expect, it } from 'vitest';
import { cmMediaMgrReplyKey, cmMediaReplyKey, cmMediaStoryBody } from '../src/ui/cmMediaNews';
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
      // en anden klubs seer (userClub 3) får del C (managerens svar), ikke del B – se 'del C' nedenfor
      expect(body(mk(true, 3), { t, ans: 1 })).not.toContain('You have');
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

// Del C (0x731421): seeren er ikke historiens klub (plads 0x17 ≠ [0xb74c26]) → klubbens managers svar (plads 0xa fra 0x735870): 1 → 0x73185c,
// 2 → 0x731445, ellers intet. Kørt af i unicorn (run72d270h.py, seer 908, plads 0x17 = 1593): type 0 – variant {0,3,9} × maske × plads 0x10
// × alder × lokal (616 ens; 176 med variant 9 ufuldstændige – emulatoren skriver ingen del A-tekst), de 12 andre typer × svar 1–3 × lokal
// (72/72 ens; del B's 12 typer også 72/72).
describe('pressehistoriens managersvar 0x731421 (del C)', () => {
  it('typerne × svar: exe-strengene med managerens navn (+0x1c0), kaldenavn/efternavn (+0x6b0), spilleren og klubben', () => {
    const g = mk(true, 3);
    const want: Record<number, [string, string]> = {
      2: ['Manager Walter Smith asked the press to give Di Canio more time to settle at the club.', 'Walter Smith is said to be losing patience with him.'],
      4: ['Manager Walter Smith issued a press release indicating that Di Canio still has a lot to offer Everton.',
        'Manager Walter Smith admitted that Di Canio may no longer have the ability to force his way into the Everton side.'],
      7: ['Everton manager Walter Smith said that Di Canio is very mature for his age and can easily cope with the pressure.',
        'Everton boss Walter Smith admitted that Di Canio is having trouble coping with the pressures of first team football and may require resting.'],
      0xc: ['Walter Smith told the press that Di Canio is a model professional who would never dream of letting the club down.',
        "Manager Walter Smith has admitted his disappointment with Di Canio's attitude recently."],
      0xe: ['His manager Walter Smith told the press that he has faith in his goalkeeper.', "Manager Walter Smith agreed that the player's recent form has been questionable."],
      0x1e: ['Manager Walter Smith asked the press to be more tolerant of the player.', 'His manager Walter Smith indicated that the matter will be dealt with internally.'],
      0x21: ['Smith told the press that there are no problems between himself and Di Canio.',
        'Smith told the press that although there are differences between himself and Di Canio, they are both professionals and their ability to work together will not be affected.'],
    };
    for (const [t, [a1, a2]] of Object.entries(want)) {
      expect(reply(body(g, { t: Number(t), ans: 1 }))).toBe(a1);
      expect(reply(body(g, { t: Number(t), ans: 2 }))).toBe(a2);
      // svar 3 / intet svar → ingen tekst; uden g.cmStories → ingen tekst
      expect(body(g, { t: Number(t), ans: 3 })).toBe(body(g, { t: Number(t) }));
      expect(body(mk(false, 3), { t: Number(t), ans: 1 })).toBe(body(g, { t: Number(t) }));
    }
    expect(cmMediaMgrReplyKey(0x23, 1, 0, 0, 0, 0, true)).toBe('');
    expect(cmMediaMgrReplyKey(0x23, 2, 0, 0, 0, 0, true)).toBe('');
  });
  it('type 0 (0x73185c/0x731445): variant, masken, plads 0x10 og alderen', () => {
    // [variant, maske, plads 0x10, alder, lokal] → streng (svar 1)
    const cases: [number, number, number, number, boolean, string][] = [
      [0, 0, 1, 20, true, 'a19c1c'], [0, 0, 2, 20, true, 'a19b94'], [0, 0, 3, 20, true, 'a19b94'], [3, 0, 1, 20, true, 'a19644'],
      [0, 0, 4, 27, true, 'a1996c'], [9, 0, 4, 27, true, 'a19a70'], [9, 0x800000, 4, 27, true, 'a19b10'], [0, 0, 4, 25, true, 'a198d8'],
      [0, 0, 4, 20, true, 'a1984c'], [0, 0, 5, 20, true, 'a1984c'], [0, 0, 6, 20, true, 'a197c4'], [0, 0, 7, 20, true, 'a19a70'], [0, 0, 0, 20, true, 'a19a70'],
      [9, 8, 1, 20, true, 'a199ec'], [9, 2, 1, 20, true, 'a199ec'], [9, 2, 1, 20, false, 'a19c1c'], [9, 1, 1, 20, true, 'a19c1c'], [0, 8, 1, 20, true, 'a19c1c'],
    ];
    for (const [v, f, s10, age, local, k] of cases) expect(cmMediaMgrReplyKey(0, 1, v, f, s10, age, local), `${v}/${f}/${s10}/${age}/${local}`).toBe(k);
    expect(cmMediaMgrReplyKey(0, 2, 9, 8, 1, 20, true)).toBe('a1a5ec');
    expect(cmMediaMgrReplyKey(0, 2, 9, 1 | 8, 1, 20, true)).toBe('a1a65c');
    expect(cmMediaMgrReplyKey(0, 2, 3, 8, 1, 20, true)).toBe('a1a65c');
    expect(cmMediaMgrReplyKey(0, 3, 0, 0, 1, 20, true)).toBe('');
    expect(reply(body(mk(true, 3), { t: 0, v: 9, ans: 1, f: 0, s10: 4, s11: 27 })))
      .toBe("Manager Walter Smith told the press that he requires players of Di Canio's calibre to give the squad depth.");
  });
  it('alle managersvar findes på engelsk, uden rester af pladsholdere', () => {
    const g = mk(true, 3);
    for (const t of [0, 2, 4, 7, 9, 0xc, 0xd, 0xe, 0x1e, 0x20, 0x21, 0x22])
      for (const ans of [1, 2])
        for (const [v, f, s10, s11] of [[0, 0, 1, 20], [8, 8, 4, 27], [9, 0x800000, 4, 27], [8, 0, 4, 24], [4, 0, 6, 20], [3, 0, 1, 20]]) {
          const k = cmMediaMgrReplyKey(t, ans, v, f, s10, s11, true);
          expect(en[`cmmn.${k}`], `${t}/${ans}/${k}`).toBeTruthy();
          expect(reply(body(g, { t, v, ans, f, s10, s11 })), `${t}/${ans}`).toMatch(/^[^{}<>]+$/);
        }
  });
});
