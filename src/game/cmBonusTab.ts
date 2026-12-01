// CM 01/02 Offer Contract → fanen Bonuses: tegningen 0x4e30f0 og klikkene 0x4e39c0 (kontraktskærmen 0x4deac0).
//   Løkken over bonustyperne 0..2 (0x85f830: 0 Goal Bonus +0x10, 1 Assist Bonus +0x14, 2 Clean Sheet Bonus +0x18) viser kun dem, 0x867aa0
//   tillader: en målmand (spillerpost +0xf = 20) kun Clean Sheet Bonus, alle andre Goal og Assist Bonus.
//   Loftet = trunc(Finance::get_max_wage 0x5968d0(spilleren, −1) / 10) for kravets klub; tilbuddets bonus klemmes til loftet ved tegningen (0x4e32d5).
//   Spillerens krav (kravets +0x10..) > −1 og ≤ loftet → "*" foran navnet og "(£x)" (0x98fb04 "(%s)", flag 0xA, over 8 tegn flag 9) til højre i
//   orange; fodnoten "* Requested by the player" (0x9afe40). Begge kun når 0x4d4660 = 1 (ikke porteret – antaget 1, som i de fleste grene).
//   Aktiv (tilbuddet > −1): hvidt navn (klik 0xe → remove_bonus 0x85f7f0), − (0x10) Cash::step_down 0x43f580(8), grå ved ≤ £5;
//   + (0xf) step_up 0x43f4e0(8), grå ved ≥ loftet; = (0x11) kravet, ellers kravets løn / 10, højst loftet; rullelisten (0x2a+) = trunc(k·loft/5), k = 1..5.
//   Inaktiv (−1): gråt navn og grå knapper (alle 0xd → set_bonus 0x85f7d0 med kravet, ellers tilbuddets løn / 10); værdien viser "(£krav)", når
//   kravet vises, ellers tilbuddets løn / 10.
import type { ContractClauses, GameState, Player } from './types';
import { cmBoardWageAllowGbp } from './cmBudget';
import { cmGbp } from './cmMoney';

export const CM_BONUS_KEYS = ['goalBonus', 'appBonus', 'cleanSheetBonus'] as const;
export type CmBonusKey = typeof CM_BONUS_KEYS[number];
/** 0x85f830's navne (Goal Bonus / Assist Bonus / Clean Sheet Bonus) */
export const CM_BONUS_LABEL = ['cl.neg.goalBonus', 'cl.neg.assistBonus', 'cl.neg.cleanSheetBonus'] as const;

/** 0x867aa0: målmanden (+0xf = 20) kun clean sheet (type 2), alle andre kun mål og assist */
export const cmBonusShown = (p: Player, type: number): boolean => ((p.pos?.[0] ?? 1) === 20 ? type === 2 : type !== 2);

/** loftet i £: trunc(0x5968d0(spilleren, −1) / 10) – null uden for ægte tilstand */
export function cmBonusMaxGbp(g: GameState, p: Player, clubId: number): number | null {
  const w = cmBoardWageAllowGbp(g, p, clubId, undefined, -1);
  return w === null ? null : Math.trunc(w / 10);
}

/** rullelisten 0x4e38a0: trunc(k · loftet / 5), k = 1..5 (£) */
export const cmBonusOptionsGbp = (maxGbp: number): number[] => [1, 2, 3, 4, 5].map((k) => Math.trunc((k * maxGbp) / 5));

/** Offer Contract 0x4e06e0: tilbuddet ved åbningen er en kopi af kravet 0x85fc50 – bonusserne, Signing On Fee og klausulerne (Minimum Fee
 *  +0x1d → `release`, de øvrige +0x1c..+0x20 bæres som cmClauses) med kravets beløb, i € uden afrunding */
export function cmOfferStart(g: GameState, clubId: number, want: { bonusGbp?: [number, number, number]; signOn?: number; clauses?: number[]; clauseFee?: number } | null | undefined): ContractClauses {
  const out = cmBonusStart(g, clubId, want?.bonusGbp);
  if (!want) return out;
  if (want.signOn && want.signOn > 0) out.signOn = want.signOn;
  const cl = want.clauses ?? [];
  if (cl[1]) out.release = want.clauseFee || undefined;
  else if (cl.some((v) => v)) { out.cmClauses = cl.slice(0, 5); if (want.clauseFee) out.cmClauseFee = want.clauseFee; }
  return out;
}

/** Skærmens tilbud ved åbningen: kravets bonusser (tilbuddet er en kopi af kravet), i € */
export function cmBonusStart(g: GameState, clubId: number, reqGbp: [number, number, number] | undefined): ContractClauses {
  const k = cmGbp(g, clubId);
  const out: ContractClauses = {};
  if (!reqGbp) return out;
  CM_BONUS_KEYS.forEach((key, i) => { if (reqGbp[i] > -1) out[key] = reqGbp[i] / k; });
  return out;
}

/** én række på fanen (beløb i €; `k` = € → £ for kravets klub) */
export interface CmBonusRow {
  key: CmBonusKey; type: number; label: string;
  /** tilbuddet > −1 (hvidt navn) */
  on: boolean;
  /** den viste værdi (aktiv: tilbuddet klemt til loftet; inaktiv: tilbuddets løn / 10) */
  value: number;
  /** spillerens krav, når det vises ("*" og "(£x)") – ellers null */
  req: number | null;
  /** rullelisten */
  options: number[];
  downOff: boolean; upOff: boolean;
  /** klik på den inaktive række (0xd): kravet, ellers tilbuddets løn / 10 – højst loftet (tegningen klemmer) */
  activate: number;
  /** = (0x11): kravet, ellers kravets løn / 10 – højst loftet */
  reset: number;
  /** loftet (€) – + og rullelisten klemmes hertil */
  max: number;
}

/** rækkerne på fanen Bonuses (0x4e30f0) – `cl` er tilbuddets klausuler (€), `reqGbp` kravets bonusser i £, `maxGbp` loftet,
 *  `wage`/`demandWage` tilbuddets og kravets ugeløn (€) */
export function cmBonusRows(p: Player, cl: ContractClauses, reqGbp: [number, number, number] | undefined, maxGbp: number, k: number,
  wage: number, demandWage: number): CmBonusRow[] {
  const gbp = (eur: number) => Math.round(eur * k);
  const eur = (v: number) => v / k;
  const wage10 = Math.trunc(gbp(wage) / 10), dWage10 = Math.trunc(gbp(demandWage) / 10);
  const rows: CmBonusRow[] = [];
  CM_BONUS_KEYS.forEach((key, type) => {
    if (!cmBonusShown(p, type)) return;
    const r = reqGbp?.[type] ?? -1;
    const req = r > -1 && r <= maxGbp ? r : null;
    const cur = cl[key];
    const on = cur !== undefined && cur > 0;
    const v = on ? Math.min(gbp(cur), maxGbp) : wage10;
    rows.push({
      key, type, label: CM_BONUS_LABEL[type], on, value: eur(v), req: req === null ? null : eur(req),
      options: cmBonusOptionsGbp(maxGbp).map(eur),
      downOff: !on || v <= 5, upOff: !on || v >= maxGbp,
      activate: eur(Math.min(r > -1 ? r : wage10, maxGbp)),
      reset: eur(Math.min(r > -1 ? r : dWage10, maxGbp)),
      max: eur(maxGbp),
    });
  });
  return rows;
}

/** tilbuddets bonusser klemt til loftet (tegningen 0x4e32d5 skriver loftet tilbage i tilbuddet) – kun de viste typer */
export function cmBonusClamp(p: Player, cl: ContractClauses, maxGbp: number, k: number): ContractClauses {
  const out = { ...cl };
  CM_BONUS_KEYS.forEach((key, type) => {
    const v = out[key];
    if (cmBonusShown(p, type) && v !== undefined && Math.round(v * k) > maxGbp) out[key] = maxGbp / k;
  });
  return out;
}
