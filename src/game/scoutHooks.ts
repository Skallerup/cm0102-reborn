import type { Club, Player } from './types';

/** Bladmodul (ingen runtime-imports): transfers.ts registrerer sine funktioner her ved indlæsning, scouting.ts kalder dem.
 *  Lå før som `let` i scouting.ts – i en importcirkel (scouting → … → transfers) gav det TDZ ('askingPriceSafe' before initialization). */
export const scoutHooks: {
  askingPrice: (p: Player) => number;
  interest: (p: Player, c: Club) => string;
  /** Transfer-realisme for brugerens klub (0 realistisk, 1 måske, 2 urealistisk) */
  realism: (p: Player) => number;
} = { askingPrice: (p) => p.value, interest: () => 'yes', realism: () => 0 };

export function registerAskingPrice(fn: (p: Player) => number, interest?: (p: Player, c: Club) => string, realism?: (p: Player) => number) {
  scoutHooks.askingPrice = fn;
  if (interest) scoutHooks.interest = interest;
  if (realism) scoutHooks.realism = realism;
}
