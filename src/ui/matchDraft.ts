import type { Tactic } from '../game/types';

// Holdinstruktionerne udfylder også felter, der kun var implicitte i taktikken.
// Et OK uden ændringer må ikke bestille en ny taktik ved næste spilstop.
function instructions({ freeKicksR, cornersR, takers2, team, ...rest }: Tactic) {
  return JSON.stringify({
    ...rest, team: { ...team, playmaker: team.playmaker || undefined },
    freeKicksR: freeKicksR ?? rest.freeKicks, cornersR: cornersR ?? rest.corners,
    takers2: takers2?.some(Boolean) ? takers2 : undefined,
  });
}

export function matchDraft(current: Tactic, next: Tactic): Tactic | null {
  return instructions(current) === instructions(next) ? null : next;
}

// En godkendt udskiftning gælder straks, også hvis resten af kladden annulleres.
// Reserven skal overtage den flyttede spillers plads i kladden, ikke hans gamle.
export function draftAfterSub(draft: Tactic | null, current: Tactic, out: number, inn: number): Tactic | null {
  if (!draft) return null;
  return matchDraft(current, { ...draft, lineup: draft.lineup.map(id => id === out ? inn : id), bench: current.bench.slice() });
}
