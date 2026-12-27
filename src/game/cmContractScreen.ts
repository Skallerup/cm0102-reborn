// Offer Contract-skærmens udløbsrække (CM 01/02 0x4e06e0 bygger, 0x4e2280 handlingerne, cm0102.exe 3.9.68): udløbet er måned/år (skærmparameter
// 0xb/0xc, måned 0..11), grænsen 9/0xa er hans nuværende udløb, når han er ansat i klubben (0x4defb7), ellers i dag + 32 dage (0x4df000).
// Kontraktens start (+0x25) er i dag.

/** [år, måned 0..11] */
export type YM = [number, number];
export const ymOf = (iso: string): YM => [Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1];

/** id 9 (+): år = i år + 1 og måned ≥ grænsens måned, eller senere år → et år frem; ellers en måned frem */
export function expUp([y, m]: YM, today: YM, min: YM): YM {
  if ((y === today[0] + 1 && m >= min[1]) || y > today[0] + 1) return [y + 1, m];
  return m + 1 > 11 ? [y + 1, 0] : [y, m + 1];
}
/** + er grå, når året − [0xa83608] ≥ i år (0x4e1ae0: 10, fra FIFA's nye transfersystem 5 – cmTransferRules.ts cmMaxContractYears) */
export const expUpOff = ([y]: YM, today: YM, max = 10): boolean => y - max >= today[0];

/** id 10 (−): år = startåret + 1 og måned efter startmåneden, eller senere år → et år tilbage; ellers en måned tilbage */
export function expDown([y, m]: YM, start: YM): YM {
  if ((y === start[0] + 1 && m > start[1]) || y > start[0] + 1) return [y - 1, m];
  return m - 1 < 0 ? [y - 1, 11] : [y, m - 1];
}
/** − er grå, når det næste er på/før grænsen (0x4e2bf4); ved udløbet én måned efter starten bliver − handlingen 0x1d (ikke porteret – grå her) */
export function expDownOff(cur: YM, start: YM, min: YM): boolean {
  const [y, m] = expDown(cur, start);
  if (y < min[0] || (y === min[0] && m <= min[1])) return true;
  return (cur[0] === start[0] && cur[1] === start[1] + 1) || (cur[0] === start[0] + 1 && cur[1] === 0 && start[1] === 11);
}

/** udløbsdatoen (0x4e0180): dag = startdagen, højst 28 */
export function expIso([y, m]: YM, today: string): string {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(Math.min(28, Number(today.slice(8, 10)))).padStart(2, '0')}`;
}

/** Spillerens ugeløn ved åbning og ved "=". Kun krav over loftet rundes ned til et helt 50-trin i spillets enheder. */
export function negWageStart(demand: number, allow: number | null): number {
  return allow !== null && demand > allow ? Math.floor(allow / 50) * 50 : demand;
}

/** Stab: et tilladt løntrin kan være lig loftet på skærmen, men højere før visningsafrunding. */
export function negStaffWage(wage: number, allow: number | null): number {
  return allow === null ? wage : Math.min(wage, allow);
}

/** Kontraktskærmens rullelister (Offer Contract 0x4e06e0, spillere og stab; listerne bygges i 0x4e1d19 / 0x4e1e3b, valget skriver 0x4e2280 id 7/8 → +0xc og id 25 → +8).
 *  Løn: otte trin i × loftet/8 (skærmparameter 0x18 = "Your board will allow wages up to", ×0,125 ved 0x968fd0, i = 1..8), kun når det første trin er over £100.
 *  Signing On Fee: otte trin i × loftet/7 (i = 0..7; loftet = skærmparameter 0x15, højst £3.000.000), kun når trin 1 − trin 0 er over £1000.
 *  Beløbene er i exe'ens pund; k = pund pr. spilenhed (cmGbp), så listen kan vises og gemmes i spillets valuta. */
export function negWageOptions(allow: number, k = 1): number[] {
  const p = allow * k;
  const xs = Array.from({ length: 8 }, (_, i) => Math.trunc((i + 1) * p * 0.125));
  return xs[0] > 100 ? [...new Set(xs.map((v) => Math.round(v / k)))] : [];
}
export function negSignOnOptions(max: number, k = 1): number[] {
  const c = Math.min(max * k, 3_000_000);
  const xs = Array.from({ length: 8 }, (_, i) => Math.trunc((i * c) / 7));
  return xs[1] - xs[0] > 1000 ? [...new Set(xs.map((v) => Math.round(v / k)))] : [];
}

/** Fanen Clauses' beløb (+0x21, Minimum Fee = frikøbsklausulen) i Offer Contract 0x4deac0: rullelisten er en fast tabel på ni pund-beløb
 *  (stakken ved 0x4df5e3: 0, 100.000, 250.000, 500.000, 1M, 2,5M, 5M, 10M, 15M), fyldt ved 0x4dfd8b. Beløb under mindsteværdien vises, men kan
 *  ikke vælges (0x4e0180 – listepunkt uden id); de øvrige har id 0x26 (0x415640). Mindsteværdien er skærmvariabel 0x17 (spillerens krævede
 *  mindstepris), når kravet har Minimum Fee (+0x1d = 1), ellers £5 (0x4df8e4). + er grå ved beløb ≥ £50.000.000 (0x4df9f9). k = pund pr. spilenhed. */
export const NEG_RELEASE_GBP = [0, 100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 15_000_000] as const;
export function negReleaseOptions(k = 1, minGbp = 5): { v: number; off: boolean }[] {
  return NEG_RELEASE_GBP.map((g) => ({ v: g / k, off: g < minGbp }));
}
