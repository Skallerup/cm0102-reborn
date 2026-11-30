// FIFA's nye transferregler (CM 01/02, cm0102.exe 3.9.68 – new_transfer_rule_screens.cpp):
//   – nyhedstype 0xfc1 (0x58a890 opretter, 0x58a900 teksterne) med param0: 1 = "FIFA announce transfer system change" (0x9c7034/0x9c71b4),
//     0 = "Clubs desperate to renew contracts" (0x9c7010/0x9c705c).
//   – den daglige 0x5cccd0 (0x5cdb2c): når [0x9b5980] (= 1 i exe'en) og [0xae233c] = 0: i dag > [0xae2330] (exe-konstanten 31/8-2001) →
//     [0xae233c] = 1, [0xa83608] = 5 (største kontraktlængde) og nyheden(1); ellers i dag = [0xae2330] − 25 dage (0x54c8e0(0x19) = 6/8-2001)
//     → nyheden(0). Forkørslen 0x5cc850 og Setup 0x82a9c0 (0x82cd83) gør det samme ved spilstarten: et spil, der starter efter 31/8-2001
//     (2026/27), får [0xae233c] = 1, [0xa83608] = 5 og nyheden(1) fra start.
//   – skærmen 0x77b850 ("Details" → 0x77b700): titel "Current Transfer Regulations" (nyheden(1)) / "Proposed Transfer Regulations" (nyheden(0)),
//     fanerne Overview / Transfer Windows / Young Players / Contract Protection (src/ui/screens/TransferRulesClassic.tsx).
// [0xae233c] selv er porteret som datoen (cmMem.ts cmAfter2330 – samme dato på alle databaser). Kontakten: GameState.cmFifa (sat ved nyt spil),
// så ældre spil hverken får nyhederne midt i et spil eller ændrede kontraktlængder.
import { addNews } from './state';
import { DATE_2330, cmAfter2330 } from './cmMem';
import { dayNum } from './cmFitness';
import type { GameState } from './types';

const isoOf = (n: number) => new Date(n * 86400000).toISOString().slice(0, 10);
/** [0xae2330] − 25 dage (0x54c8e0(0x19)): "Clubs desperate to renew contracts" */
export const FIFA_RUMOUR_DATE = isoOf(dayNum(DATE_2330) - 0x19);

/** nyhedsnøglerne (param0 = 1 / 0) */
export const FIFA_NEWS = { announce: 'cmfifa.announce', rumour: 'cmfifa.rumour' } as const;
export const isFifaNews = (key: string | undefined) => key === FIFA_NEWS.announce || key === FIFA_NEWS.rumour;

/** [0xa83608]: største kontraktlængde i år – 10 i exe'en, 5 fra det nye transfersystem (kun spil startet med kontakten) */
export function cmMaxContractYears(g: Pick<GameState, 'date' | 'cmFifa'>): number {
  return g.cmFifa !== undefined && cmAfter2330(g.date) === 1 ? 5 : 10;
}

/** 0x5cdb2c (dagligt) og 0x82cd83 (spilstarten): nyhederne om det nye transfersystem */
export function cmTransferRulesDay(g: GameState): void {
  if (g.cmFifa !== 0) return; // undefined = ældre spil, 1 = systemet er trådt i kraft
  const d = g.date.slice(0, 10);
  if (d > DATE_2330) {
    g.cmFifa = 1;
    addNews({ cat: 'transfer', key: FIFA_NEWS.announce, params: {} });
  } else if (d === FIFA_RUMOUR_DATE) {
    addNews({ cat: 'transfer', key: FIFA_NEWS.rumour, params: {} });
  }
}
