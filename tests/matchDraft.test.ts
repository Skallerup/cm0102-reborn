import { expect, it } from 'vitest';
import { newTactic } from '../src/game/tactics';
import { draftAfterSub, matchDraft } from '../src/ui/matchDraft';

it('OK uden nye valg sender ingen taktik, men et særskilt valg i højre side tæller', () => {
  const live = { ...newTactic('4-4-2'), corners: 7, freeKicks: 8 };
  const dialog = { ...structuredClone(live), cornersR: 7, freeKicksR: 8, takers2: [0, 0, 0, 0] };
  expect(matchDraft(live, dialog)).toBeNull();
  expect(matchDraft(live, { ...dialog, cornersR: 0 })?.cornersR).toBe(0);
  expect(matchDraft(live, { ...dialog, takers2: [0, 9, 0, 0] })?.takers2?.[1]).toBe(9);
});

it('to flyttede spillere skiftes ud i samme pause: begge afløsere har én plads og kladden kan stadig annulleres', () => {
  const live = { ...newTactic('4-4-2'), lineup: [1,2,3,4,5,6,7,8,9,10,11], bench: [12,13,14] };
  const draft = structuredClone(live);
  draft.lineup[4] = 7; draft.lineup[6] = 5;
  draft.team.mentality = 3;
  const first = { ...live, lineup: [1,2,3,4,12,6,7,8,9,10,11], bench: [13,14] };
  const second = { ...live, lineup: [1,2,3,4,12,6,13,8,9,10,11], bench: [14] };
  const next = draftAfterSub(draft, first, 5, 12);
  const final = draftAfterSub(next, second, 7, 13);
  expect(final?.lineup).toEqual([1,2,3,4,13,6,12,8,9,10,11]);
  expect(final?.bench).toEqual([14]);
  expect(final?.team.mentality).toBe(3);
  expect(second.lineup[4]).toBe(12);
  expect(second.team.mentality).toBe(2);
  expect(draftAfterSub(null, first, 5, 12)).toBeNull();
});
