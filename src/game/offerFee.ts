import type { TransferOffer } from './types';

/** Svaret under et bud på menneskets spiller (0x8d3520 @0x8d4e54–0x8d5034): buddets tilstand +0x2c læst ved visningen – 1 (menneskets modbud,
 *  add_transfer_negotiation 0x8be9d0) "have decided to negotiate the offer", 5 "have accepted", 2 "have rejected", ellers intet. Exe'en har
 *  ingen "have asked for {beløb}"-linje: den gamle tekst viste modbuddets beløb – 0, når kravet var et bytte (ejerens fund 4/12, Disley).
 *  Tom streng = ingen linje. */
export function offerAnswerKey(o: TransferOffer): string {
  return o.status === 'rejected' ? 'transfer.ans.rejected' : o.status === 'countered' ? 'transfer.ans.negotiate'
    : o.status === 'negotiating' || o.status === 'accepted' || o.status === 'completed' ? 'transfer.ans.accepted' : '';
}

/** Buddets tilstand +0x2c i TRANSFER_MANAGER's tabel, som 0x8d3520/0x8e19c0 læser den ved visningen (bud-id = plads 6/7): det åbne bud
 *  (samme tal som cmShortlistGame.ts writeOffers) eller det lukkede, originalen endnu har (cmTmKept); undefined = ikke i tabellen */
export function cmOfferState(g: { offers: TransferOffer[]; cmTmKept?: { id: number; st: number }[] }, id: number): number | undefined {
  const o = g.offers.find((x) => x.id === id);
  if (o?.status === 'accepted' && o.cmFut) return 0x13;
  if (o && (o.status === 'pending' || o.status === 'negotiating' || o.status === 'countered')) {
    return o.cmDelay ? 0x12 : o.status === 'pending' ? 0 : o.status === 'countered' ? (o.cmAi ? 1 : 2) : o.cmK ? (o.loan ? 8 : 7) : 5;
  }
  return g.cmTmKept?.find((k) => k.id === id)?.st;
}
