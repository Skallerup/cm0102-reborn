import { A } from '../../game/attributes';
import type { Player } from '../../game/types';
import { t } from '../../i18n';

// Fælles for trup, træning og søgning. 0x5428a0's egenskabs-id'er (1 Acceleration … 31 Work Rate).
const ATTR_ID: Record<number, string> = {
  1: 'acceleration', 2: 'aggression', 3: 'agility', 4: 'anticipation', 5: 'balance', 6: 'bravery', 7: 'creativity', 8: 'crossing', 9: 'decisions',
  10: 'determination', 11: 'dribbling', 12: 'finishing', 13: 'flair', 14: 'handling', 15: 'heading', 16: 'influence', 17: 'jumping', 18: 'longShots',
  19: 'marking', 20: 'offTheBall', 21: 'pace', 22: 'passing', 23: 'positioning', 24: 'reflexes', 25: 'setPieces', 26: 'stamina', 27: 'strength',
  28: 'tackling', 29: 'teamwork', 30: 'technique', 31: 'workRate',
};
/** 0xa8d08c (Physical), 0xa8d0bc (Mental – sic: Reflexes står i tabellen), 0xa8d098 (Goalkeeping), 0xa8d0a4 (Defensive), 0xa8d0b0 (Attacking);
 *  0x8b784f sorterer kolonnerne efter navn */
const VIEW_IDS: Record<string, number[]> = {
  phys: [1, 3, 5, 15, 17, 21, 26, 27, 30],
  ment: [2, 4, 6, 9, 10, 16, 24, 29, 31],
  gk: [1, 3, 14, 17, 21, 22, 23, 24, 27],
  def: [1, 15, 17, 19, 21, 23, 26, 27, 28],
  att: [7, 8, 11, 13, 20, 22, 25, 12, 18],
};
export const attrLabel = (k: string) => (k === 'setPieces' ? t('cl.fl.setPieces') : t(`attr.${k}`));
/** "Set Pieces" = den bedste af frispark/hjørner/straffe (*estimeret*) */
export const attrVal = (p: Player, k: string) => Math.round(k === 'setPieces' ? Math.max(p.attrs[A.freeKicks], p.attrs[A.corners], p.attrs[A.penalties]) : p.attrs[A[k as keyof typeof A]]);
export const ATTR_GROUPS = ['phys', 'ment', 'gk', 'def', 'att'] as const;
export const groupLabel = (k: string) => t(`cl.ts.v${k === 'phys' ? 'Phys' : k === 'ment' ? 'Ment' : k === 'gk' ? 'Gk' : k === 'def' ? 'Def' : 'Att'}`);
export const groupAttrs = (view: string): string[] => (VIEW_IDS[view] ?? VIEW_IDS.phys).map((id) => ATTR_ID[id]).sort((a, b) => attrLabel(a).localeCompare(attrLabel(b)));
