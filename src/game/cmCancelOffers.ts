// TRANSFER_MANAGER::cancel_club_offers 0x8c4950(klub) – kaldt, når et menneske overtager klubben: reset_board_for_new_manager 0x694c80
// (0x69512a: klubbens nye manager +0xcf er et menneske, id ≥ [0xae2364] − 16 – spilstarten, jobskiftet og en ny manager i spillet),
// tilføj-manager-skærmen 0x6b28b0 (0x6b2c23) og pensioneringen 0x7aaeb0 (0x7aaf2d/0x7ab115: klubbens manager er et menneske – menneskene går
// aldrig på pension hos os, så den gren findes ikke her).
//
// 0x8c4950:
//  * 0x53b900(klub) ≠ 0 (landshold) → intet.
//  * 1) klubbens egne bud (+8 = klubben) i budtabellens rækkefølge, hvis tilstanden +0x2c ikke er 2/3/0x14/0x10/4 og ikke 0xf med +0x2e ≥ 3
//    (de lukkede) – samlet i en liste først; 0x13 (aftalt skifte, add_future_transfer 0x8cb9a0) springes over.
//  * 2) for hver af de højst 50 pladser i den samlede trup 0x541f90(klub, liste, 0) (egne, de udlejede og B-holdets/moderklubbens, kun rigtige
//    spillere < [0xae2364]): spillerens åbne bud 0x8c5cf0(spiller, liste, 0) – også andre klubbers bud på ham; 0x13 og kontrakttilbuddene
//    (+0x2f ≠ 0: forkontrakt/Bosman) springes over.
//  Hvert bud: +0x2c = 0x10, 0x8c6db0 (listeposten lukket), 0x84aeb0 på køberens ønskeliste og byttespillerne på kontraktklubbens (0x4cf5a0),
//  køberens kontrakttilbud på spilleren fjernes (0x4cca70) og +0x10 = 0, byttespillernes kontrakttilbud (0x4ccb30) og deres +4 = 0,
//  schedule_offer 0x8c6220(bud, 10, 0) (fjernet om 10 dage) og nyheden 0x8de790(bud, klub, 0xb).
//
// 0x8de790 → nyheden 0xfb0 (plads 0 kontraktklub / −1, 1 køber, 2 spiller, 6 klubben, 7 grunden 0xb, 8 leje +0x1f) til menneskene i handlen
// (0x8d1130(bud, 0x2f)) – med grunden 0xb ikke til klubben selv (0x8de93c). Teksten 0x8de980 (0x77bc80 0x782459): overskriften (flag 0,
// 0x8df7f5) efter køberens id (esi) og spillerens id (edi): køber % 3 = spiller % 4 → 0xa99a40 "deal vetoed", køber % 4 = spiller % 2 →
// 0xa99a08 "deal falls through", køber % 3 = spiller % 2 → 0xa999d8 "going nowhere", ellers 0xa99980 "move to <køber> cancelled"; lejen
// 0xa99928 "loan to <køber> cancelled". Brødteksten grund 0xb (0x8dea39): 0xa9b6bc/0xa9b608 (køb med/uden kontraktklub), 0xa9b52c/0xa9b47c (leje).
import { cmMarketOn } from './cmPlayerData';
import { clubSquadList } from './cmBTeam';
import { asOwner, isHumanClub } from './humans';
import { addNews, gs } from './state';
import { cmTmClose } from './transfers';
import type { GameState, Player, TransferOffer } from './types';

/** budtabellens åbne tilstande (ikke 2/3/0x14/0x10/4 og ikke 0xf med +0x2e ≥ 3) uden 0x13: buddene i g.offers, der lever */
const open = (o: TransferOffer) => o.status === 'pending' || o.status === 'countered' || o.status === 'negotiating';
/** build_bid's kontrakttilbud (+0x2f ≠ 0) til en spiller med kontrakt: tidsnibblen +0x30 er da 3/4/5 (0x8e75cb/0x8e76ec/0x8e7610 – et
 *  almindeligt bud har 0/1), menneskets forkontrakt (Bosman) og build_bid's tilbud til menneskets spiller (cm7) */
const contractOffer = (o: TransferOffer) => !!o.cm7 || !!o.preContract || (!o.loan && (o.cmTime ?? 0) >= 3);

const pname = (p: Player) => `${p.first} ${p.last}`.trim();

/** 0x8de790(bud, klub, 0xb): nyheden til menneskene i handlen (køberen og kontraktklubben/sælgeren) – ikke klubben, der fik ny manager */
function cancelNews(g: GameState, o: TransferOffer, p: Player, cid: number): void {
  const buyer = g.clubs[o.buyer];
  const home = p.loan?.from ?? p.club;
  const from = home ? g.clubs[home] : undefined;
  const club = g.clubs[cid];
  if (!buyer || !club) return;
  const head = o.loan ? 'loan' : o.buyer % 3 === p.id % 4 ? 'vetoed' : o.buyer % 4 === p.id % 2 ? 'falls' : o.buyer % 3 === p.id % 2 ? 'nowhere' : 'move';
  const params = { last: p.last || pname(p), player: pname(p), buyer: buyer.name, from: from?.name ?? '', club: club.name,
    body: `${o.loan ? 'loan' : 'move'}${from ? 'From' : ''}` };
  for (const c of new Set([o.buyer, o.seller, home])) {
    if (!c || c === cid || !isHumanClub(c)) continue;
    asOwner(c, () => addNews({ cat: 'transfer', key: `transfer.cmMgrCh.${head}`, params, link: { kind: 'player', id: p.id } }));
  }
}

/** ét bud (0x8c4a54–0x8c4baa / 0x8c4c5b–0x8c4db1) */
function cancelOffer(g: GameState, o: TransferOffer, cid: number): void {
  // 0x4cca70 / 0x4ccb30 og +0x10 = 0: køberens og byttespillernes kontrakttilbud og aftaler i buddet
  o.cmK = undefined; o.cmLoanH = undefined; o.cmLoan8 = undefined; o.cmSellWait = undefined; o.cmTalks = undefined; o.cmSwapTalks = undefined;
  // +0x2c = 0x10, 0x84aeb0 (køberen + byttespillerne) og schedule_offer 0x8c6220(bud, 10, 0)
  cmTmClose(o, 0x10, 10, 'collapsed', 0);
  const p = g.players[o.player];
  if (p) cancelNews(g, o, p, cid);
}

/** TRANSFER_MANAGER::cancel_club_offers 0x8c4950(klub) */
export function cmCancelClubOffers(g: GameState, cid: number): void {
  if (!cmMarketOn(g) || !g.clubs[cid]) return;
  // 1) klubbens egne bud (0x8c49c5–0x8c4a1f: listen først, så 0x8c4a42-løkken; 0x13 springes over)
  const mine = g.offers.filter((o) => o.buyer === cid && open(o));
  for (const o of mine) if (open(o)) cancelOffer(g, o, cid);
  // 2) buddene på spillerne i den samlede trup 0x541f90(klub, liste, 0) – højst 50 pladser
  for (const p of clubSquadList(g, cid, 0).slice(0, 50)) {
    const list = g.offers.filter((o) => o.player === p.id && open(o));   // 0x8c5cf0(spiller, liste, 0)
    for (const o of list) if (open(o) && !contractOffer(o)) cancelOffer(g, o, cid);
  }
}

/** takeOverClub (newgame.ts): 0x694c80 → 0x8c4950, når den nye manager er et menneske */
export function cmHumanTakesOver(cid: number): void {
  const g = gs();
  cmCancelClubOffers(g, cid);
}
