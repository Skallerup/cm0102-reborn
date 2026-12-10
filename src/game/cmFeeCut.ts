// CM 01/02 TRANSFER_MANAGER 0x8e4f20 (kaldt af finalise_transfer 0x8c9390 @0x8c94fd, før klubskiftet 0x8c9720 skubber historikken): nyheden 0xfc3
// "<klub> get cut of <spiller>'s transfer fee" (tekster 0x8e51d0: overskrift 0xa9e2bc, brødtekst 0xa9e1cc).
//
// 0x8c94ec: kun når buddets gebyr +0x1b ≠ 0 og personen ikke har en stabspost (staff +0x69 = 0). 0x8e4f20:
//  - staff +0x18 (alderen) < 23 → intet;
//  - år i alt = Σ u8→s8 år over klubhistorikkens 5 pladser (+0xe klub ≠ −1, +0x12 år; kun de lave 16 bit bruges), 0 → 1;
//  - for hver plads med en klub: andel = trunc(trunc(gebyr/10) / år i alt) · max(år, 1). Andelen bogføres med add_sold 0x599800 på
//    finansposten for buddets klub +8 (KØBEREN – 0x5a0590(club[bid+8]); saldo + og Sold-blokkene +0x78/+0x118) – for alle pladser;
//  - er andelen > 11 · omdømme(+0x80) − 10000 for den tidligere klub, leveres nyheden (0x7861e0) til den klub (kun et menneske ser den).
//    Parametrene: 0 staff, 1–3 navne, 4 buddets klub (købet "to"), 5 andelen, 6 den tidligere klub, 7 kontraktklubben (sælgeren "from", ellers −1).
import type { Club, GameState, Player } from './types';
import { addNews } from './state';
import { asOwner } from './humans';
import { clubRepMem, cmMarketOn } from './cmPlayerData';
import { bookBlock, K as CMK } from './cmFinance';
import { cmGbp } from './cmMoney';

const s8 = (x: number) => (x << 24) >> 24;
const s16 = (x: number) => (x << 16) >> 16;
/** staff +0x18 (alderen i hele år) */
const ageOf = (p: Player, today: string) => { const y = Number(today.slice(0, 4)) - Number(p.dob.slice(0, 4)); return today.slice(5) < p.dob.slice(5) ? y - 1 : y; };

/** 0x8e4f20 – kaldes med spilleren FØR klubskiftet (historikken har endnu ikke den gamle klub). `feeEur` = buddets gebyr (spillets €). */
export function cmFeeCut(g: GameState, p: Player, buyer: Club, seller: Club | undefined, feeEur: number, pname: (p: Player) => string): void {
  if (!cmMarketOn(g) || !feeEur) return;
  const fee = Math.round(feeEur * cmGbp(g, buyer.id));   // +0x1b (£)
  if (!fee || ageOf(p, g.date) < 23) return;
  const h = p.cmClubHist ?? [];
  let tot = 0;
  for (let i = 0; i + 1 < h.length; i += 2) if (h[i] !== -1) tot += s8(h[i + 1]);
  tot = s16(tot);
  if (tot === 0) tot = 1;
  const tenth = Math.trunc(fee / 10);
  const gbp = cmGbp(g, buyer.id);
  for (let i = 0; i + 1 < h.length; i += 2) {
    const cid = h[i];
    if (cid === -1) continue;
    const y = s8(h[i + 1]) < 1 ? 1 : s8(h[i + 1]);
    const share = Math.imul(Math.trunc(tenth / tot), y);
    // add_sold 0x599800 på KØBERENS finanspost (0x5a0590(club[bid+8]))
    const eur = share / gbp;
    buyer.balance += eur;
    buyer.finance.transfersIn = (buyer.finance.transfersIn ?? 0) + eur;
    bookBlock(g, buyer, CMK.sold, share);
    const rep = s16(clubRepMem(g, cid));
    if (share <= rep * 11 - 10000) continue;
    const club = g.clubs[cid];
    if (!club) continue;
    const params = { club: club.name, player: pname(p), last: p.last || pname(p), amount: eur, seller: seller?.name ?? '', buyer: buyer.name };
    asOwner(cid, () => addNews({ cat: 'transfer', key: 'transfer.cmFeeCut', params, link: { kind: 'player', id: p.id } }));
  }
}
