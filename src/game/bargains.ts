// CM Reborns "Populære spillere": en beregnet liste over billige superspillere (kun visning – rører ikke spillets tilstand).
// Billige talenter = unge med høj PA i forhold til prisen (spillets egen udbudspris, transfers.askingPrice); gratis/udløbende = klubløse
// og spillere, hvis kontrakt udløber inden for et halvt år. PA/CA vises aldrig – kun klub, alder og pris.
import { ageOn, daysBetween } from './dates';
import { econ } from './econ';
import { askingPrice } from './transfers';
import { gs } from './state';
import type { Player } from './types';

export interface Bargain { p: Player; age: number; price: number; free: boolean }

/** potentialet som tal: originalen gemmer en negativ PA (−95/−10 …) som "tilfældig ved spilstart" – spillet har allerede trukket den (cmStaffInit),
 *  men er PA < 1 alligevel, bruges CA */
export const effPa = (p: Player): number => (p.pa >= 1 ? p.pa : p.ca);

const price = (p: Player): number => { const a = askingPrice(p); return a > 0 ? a : p.value; };

/** kun spillere, man faktisk kan hente: i de spillede lande (eller klubløse), ikke pensionerede/udlånte væk */
function pool(): Player[] {
  const g = gs();
  return Object.values(g.players).filter((p) => !p.cmRetire && (p.club === 0 ? true : g.activeNations.includes(g.clubs[p.club]?.nation ?? -1)));
}

export function bargainLists(skip: ReadonlySet<number> = new Set(), nCheap = 40, nFree = 25): { cheap: Bargain[]; free: Bargain[] } {
  const g = gs();
  const all = pool().filter((p) => !skip.has(p.id));
  const cap = 2_500_000 * econ();
  const aged = all.map((p) => ({ p, age: ageOn(p.dob, g.date), price: 0, free: false }));
  // billige talenter: ≤ 21 år, brugbare i dag (CA mindst 40 % af PA), pris under loftet; flest PA først, derefter billigst
  const cheapAll = aged.filter((x) => x.age <= 21 && x.p.club > 0 && x.p.ca >= 0.4 * effPa(x.p) && effPa(x.p) >= 120);
  const cheap: Bargain[] = [];
  for (const x of cheapAll.sort((a, b) => effPa(b.p) - effPa(a.p))) {
    x.price = price(x.p);
    if (x.price <= cap) { cheap.push(x); if (cheap.length >= nCheap) break; }
  }
  const taken = new Set(cheap.map((b) => b.p.id));
  // gratis/udløbende: klubløs eller kontrakt ud inden for 180 dage; unge efter PA, ældre efter CA – de bedste først
  const soon = (p: Player) => p.club === 0 || (!!p.contract && daysBetween(g.date, p.contract.expires) <= 180);
  const freeAll = aged.filter((x) => !taken.has(x.p.id) && x.age <= 30 && x.p.ca >= 80 && soon(x.p));
  const score = (x: { p: Player; age: number }) => x.p.ca + (x.age <= 23 ? 0.5 * Math.max(0, effPa(x.p) - x.p.ca) : 0);
  const byScore = freeAll.sort((a, b) => score(b) - score(a));
  const nLoose = Math.ceil(nFree * 0.6); // højst 60 % klubløse, resten kontrakter, der udløber – så begge slags er med
  const loose = byScore.filter((x) => x.p.club === 0), expiring = byScore.filter((x) => x.p.club > 0);
  const pick = [...loose.slice(0, Math.max(nLoose, nFree - expiring.length)), ...expiring.slice(0, nFree - Math.min(loose.length, Math.max(nLoose, nFree - expiring.length)))];
  const free = pick.sort((a, b) => score(b) - score(a)).slice(0, nFree).map((x) => ({ ...x, price: x.p.club === 0 ? 0 : price(x.p), free: true }));
  return { cheap, free };
}
