// CM 01/02 "Select Media Response" (0x7423c0, Ok 0x742de0) – fælles for rygterne (0xfbc, cmRumours.ts) og pressehistorierne (0xbd0 'cmmh.' /
// 0xbdd 'cmbh.', cmStoriesGame.ts cmStoryAnswer). Teksten: switch 0x7425b8 på typen (tabel 0x742d58/0x742cc4, standard 0x742a83 = a36cf8), hver
// med "\n\nChoose your response to them" (type 0x23: "… to the press"); svarmulighederne 0x735160 (tools/media/opts735160.py): standard Defend/
// Criticise Player, 0xa/0x21/0x22 Deny/Admit rift, 0x28–0x34 Build up/Play down praise, 0x1f Deny/Confirm rumour, 3 = No Comment.
import type { GameState, NewsItem } from '../../game/types';
import type { Action } from '../../game/actions';
import { cmRumourOpen } from '../../game/cmRumours';
import { cmStoryOpen } from '../../game/cmStoriesGame';
import { t } from '../../i18n';
import { possessiveName } from './common';

/** 0x7425b8: dialogens tekst pr. historietype (exe-strengens adresse) */
const SEL: Record<number, string> = {
  7: 'a3704c', 9: 'a374e4', 0xa: 'a36d60', 0xc: 'a375c8', 0xd: 'a36f5c', 0x1e: 'a373e4', 0x20: 'a37374', 0x21: 'a37264', 0x22: 'a371e8',
  0x23: 'a36fc4', 0x2b: 'a3766c',
};
/** 0x735160: svar 1/2 pr. type */
function opts(typ: number): [string, string] {
  if (typ === 0xa || typ === 0x21 || typ === 0x22) return ['a27670', 'a2767c'];
  if (typ >= 0x28 && typ <= 0x34) return ['a2764c', 'a2765c'];
  return ['a2740c', 'a2741c'];
}

export interface MediaResponse { text: string; ask: string; options: string[]; action: (ans: number) => Action }

export function mediaResponseOpen(g: GameState, n: NewsItem | undefined): boolean {
  return cmRumourOpen(g, n) || cmStoryOpen(g, n);
}

export function mediaResponse(g: GameState, n: NewsItem): MediaResponse | undefined {
  if (cmRumourOpen(g, n)) {
    const p = g.players[Number(n.params.pid)];
    if (!p) return undefined;
    return {
      text: t('cm.rum.sel.text', { player: `${p.first} ${p.last}`.trim() }), ask: t('cm.rum.sel.ask'),
      options: [1, 2, 3].map((k) => t(`cm.rum.sel.${k}`)), action: (answer) => ({ t: 'cmRumour', news: n.id, answer }),
    };
  }
  if (!cmStoryOpen(g, n)) return undefined;
  const p = g.players[Number(n.link?.id)];
  if (!p) return undefined;
  const typ = Number(n.params.t), player = `${p.first} ${p.last}`.trim();
  return {
    text: t(`cm.sto.sel.${SEL[typ] ?? 'a36cf8'}`, { player, playerS: possessiveName(player) }),
    ask: t(typ === 0x23 ? 'cm.sto.sel.press' : 'cm.rum.sel.ask'),
    options: [...opts(typ).map((k) => t(`cm.sto.opt.${k}`)), t('cm.rum.sel.3')], action: (answer) => ({ t: 'cmStory', news: n.id, answer }),
  };
}
