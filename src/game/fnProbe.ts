// fnreplay (docs/FNREPLAY.md, scripts/fnreplay.ts): en port melder sit svar for ét kald af originalens funktion (adressen + felter med spillets
// id'er), når afspilleren lytter. Uden lytter (null – altid i spillet) sker intet; meldingen ændrer aldrig spillets tilstand eller tilfældige tal.
export const FNP: { on: ((adr: number, d: Record<string, number>) => void) | null } = { on: null };
