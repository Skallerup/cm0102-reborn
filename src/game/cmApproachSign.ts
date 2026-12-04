// CM 01/02 spillerskærmens Action-menu (0x870650): "Approach To Sign" (0xa854ac, kommando 0xf, 0x872b30) for en spiller med kontrakt hos en
// anden klub – menneskets forkontrakt. Betingelserne 0x87291c–0x872b2a (cm0102.exe 3.9.68):
//   esi = 1, når spillerens kontrakt (0x4cf5a0) ligger i et udløbsbånd (get_expiry_band 0x867d30 ≠ 0: type 1, udløbet, eller type 2 med udløb
//   senest [0xae1090] = i dag + 182 dage) – eller FIFA-reglerne gælder ([0xae233c] = 1) og 0x868210 svarer 0 (beskyttelsesperioden er forbi) –
//   og kontraktens klub ikke styres af et menneske (0x600c90(klub, 1)). Menupunktet kræver for en spiller med klub (+0x39) esi og
//   TRANSFER_MANAGER 0x8d0a70 ≠ 0 (kontraktklubbens land 0x544670), igen at kontraktens klub ikke er menneskets (0x872a50–0x872ae8), at manageren
//   har en klub, og at spilleren ikke har meldt sit karrierestop (0x7a7eb0 ≠ 2). Der er INTET datokrav (januar–juni) og intet krav om, at
//   kontrakten udløber ved sæsonens slutning: 182 dage før udløbet kan mennesket byde – som computerens ønskelister (tidsnibble 4/3, cmTime).
// Handlingen 0xf (0x8891e1) → can_club_bid_for_player 0x8ce990 → Offer Contract 0x4dd0f0 (startPreContract → cmTransferTalks.ts).
import { ageOn, addDays } from './dates';
import { cmAfter2330, DATE_2330 } from './cmMem';
import { keyNation } from './cmKeyNation';
import { isHumanClub } from './humans';
import type { GameState, Player } from './types';

/** [0xae1090]: CONTRACT_MANAGER's faste dato i dag + 182 (fixedDates_4c7ac0) */
const BAND_DAYS = 182;

/** dag i året (0-baseret) og år – Date +0/+2 */
function doy(iso: string): [number, number] {
  const y = +iso.slice(0, 4);
  return [Math.round((Date.parse(iso.slice(0, 10)) - Date.parse(`${y}-01-01`)) / 864e5), y];
}

/** get_expiry_band 0x867d30 ≠ 0: type 1 → 0xe; udløbet (+0x2d ikke efter i dag, 0x456740) → 0xe; type ≠ 2 → 0; udløb efter i dag + 182 → 0;
 *  ellers båndene 1..13 */
export function cmExpiryBandOn(g: GameState, p: Player): boolean {
  const k = p.contract;
  if (!k) return false;
  const type = k.cmType ?? 2, today = g.date.slice(0, 10), exp = k.expires.slice(0, 10);
  if (type === 1 || exp <= today) return true;
  if (type !== 2) return false;
  return exp <= addDays(today, BAND_DAYS);
}

/** 0x868210 (kontrakten): 1 = beskyttet – FIFA-reglerne gælder ikke ([0xae233c] ≠ 1), kontrakten startede (+0x25) før [0xae2330] (31/8-2001),
 *  eller der er gået færre hele år (0x54cc30: år minus lån, når dagen i året er mindre) siden starten end 3 (alder ved starten 0x53ab90 < 28)
 *  eller 2; ellers 0 */
export function cmContractProtected(g: GameState, p: Player): boolean {
  if (!cmAfter2330(g.date)) return true;
  const k = p.contract;
  const st = (k?.cmStart ?? p.joined ?? p.cmJoined)?.slice(0, 10);
  if (!st || st < DATE_2330) return true;
  const [td, ty] = doy(g.date), [sd, sy] = doy(st);
  const years = ty - sy - (td < sd ? 1 : 0);
  const lim = ageOn(p.dob, st) < 28 ? 3 : 2;
  return years < lim;
}

/** 0x544670 (kontraktklubbens land): [0xae233c] = 1 → 1; Brasilien [0x9cf260] → 1; Europa ([0x9cfa10]) undtagen fire lande → 1; ellers 0 */
function nationOk(g: GameState, nation: number | undefined): boolean {
  if (cmAfter2330(g.date)) return true;
  if (nation === undefined || !g.nations[nation]) return true;
  const name = g.nations[nation].name;
  if (name === keyNation(0x9cf260)) return true;
  if ([0x9cf430, 0x9cf4dc, 0x9cf2ac, 0x9cf448].some((a) => keyNation(a) === name)) return false;
  const cont = g.cmNationCont?.[nation];
  return cont === undefined || g.cmEurope === undefined || cont === g.cmEurope;
}

/** Action-menuens Approach To Sign (0x8729e8–0x872b30) for menneskets klub `club` */
export function cmApproachToSign(g: GameState, p: Player, club = g.userClub): boolean {
  if (!club || !g.clubs[club] || !p.contract || !p.club) return false;
  const k = p.contract;
  if ((k.cmType ?? 2) === 5) return false;                  // prøvetiden: Offer Trial/Offer Contract (cmTrial.ts)
  const home = p.loan?.from ?? p.club;                      // kontraktens klub (0x4cf5a0 +4)
  if (!g.clubs[home] || home === club || isHumanClub(home)) return false;   // 0x600c90(klub, 1)
  if (!(cmExpiryBandOn(g, p) || !cmContractProtected(g, p))) return false;   // esi
  if (!nationOk(g, g.clubs[home].nation)) return false;     // 0x8d0a70
  return true;
}
