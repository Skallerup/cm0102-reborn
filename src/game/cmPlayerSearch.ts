// Player Search' standardliste ("Famous players in your region" – kun overskriften, 0x80af18; Bosmans [0x9b5984] full_player_search ændrer
// teksten, ikke søgningen) – cm0102.exe 3.9.68. Listen bygges af 0x7afa70 (PLAYER_SEARCH, type 2; type 3 = Staff Search, cmStaff.ts):
//   for hver person i hukommelsen (indeks < [0xae2364]) med spillerpost (+0x61), hvis kontraktklub ikke er managerens (+0x39):
//     0x7afc3f  0x5407e0(person, manager, 0) ≥ 4000 (0xfa0) – omdømmet, managerens kendskab giver ("famous")
//     0x7afc5e  ellers 0x7f8d70(person, managerens klub, 0): klubben har en spejderanmodning på ham (cmScout.ts hasScoutRequest)
//     0x7afc6b  ellers samme region (nation +0x76) som managerens klub (+0x39 → +0x53; uden klub +0x24's land, ellers +0x1a) – spillerens land =
//               kontraktklubbens, ellers +0x24's (ikke ved +0x28 = 0xb), ellers nationaliteten – OG transferlistet (0x544520: +0x4e & 9),
//               lejelistet (0x544590: & 2) eller 0x76d9b0 (managerens klub er et landshold, han kan udtage) ("in your region")
//   0x7af600: ingen dubletter. Bagefter (0x7afec8–0x7b0005) lægges personerne fra managerens andre lister (Short List, spejderne) til via 0x7af870.
// 0x5407e0/0x5408c0 her på spillets data (samme regel som cmValue.ts' hukommelsesudgave, kun for menneskets manager: id ≥ [0xae2364] − 16 → 4).
import type { GameState, Player } from './types';
import { cmInMemory } from './cmRetire';
import { hasScoutRequest } from './cmScout';
import { keyNation } from './cmKeyNation';

const K = [0x9cf2e4, 0x9cf45c, 0x9cf510, 0x9cf3e4, 0x9cf2dc, 0x9cf224, 0x9cf3f4, 0x9cf360, 0x9cf4f0, 0x9cf434].map(keyNation);
const nm = (g: GameState, n: number) => (n >= 0 ? g.nations[n]?.name : undefined);

/** 0x53d980 (manager, land, 1): 1 = landet er ikke managerens (heller ikke via landegrupperne), 0 = det er. Menneskets manager har én nationalitet,
 *  og hans kontrakt er fra spilstarten (efter 1998) – grenen for [0x9cf434] (0x53dab6) giver derfor altid 1. */
function notHisNation(g: GameState, mgrNat: number, nat: number): number {
  if (nat < 0) return 1;
  if (nat === mgrNat) return 0;
  const id = nm(g, nat), pn = nm(g, mgrNat);
  if (K.slice(0, 5).includes(id!) && K.slice(0, 5).includes(pn!)) return 0;
  if ((id === K[5] || id === K[6]) && (pn === K[5] || pn === K[6])) return 0;
  if (id === K[7] && pn === K[8]) return 0;
  return 1;
}

/** 0x5407e0(spiller, menneskets manager, 0) via 0x5408c0 – spillerpostens omdømme +9/+0xb/+0xd (×50) */
export function cmSeenRep(g: GameState, p: Player): number {
  const rep = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
  const r = (i: number) => Math.round(rep[i] * 50);
  const mc = g.clubs[g.userClub];
  const mgrNat = g.manager.nation;
  const sc = p.club ? g.clubs[p.club] : undefined;
  let k = 4;
  if (sc && mc && (sc === mc || sc.nation === mc.nation)) k = 0;
  else if (p.nation === mgrNat || !notHisNation(g, mgrNat, p.nation)) k = 2;
  else if (sc && !notHisNation(g, mgrNat, sc.nation)) k = 3;
  const half = (v: number) => Math.trunc(v / 2);
  if (k === 4) return r(2);
  if (k === 2) return r(0);
  if (k === 0) return r(1);
  return half(r(2)) + half(r(0));
}

/** 0x7afa70 type 2: står spilleren i Player Search' liste (uden filtre)? */
export function cmPlayerInSearch(g: GameState, p: Player): boolean {
  if (p.virtual) return false;
  if (p.club && p.club === g.userClub) return false;
  if (!p.regen && !cmInMemory(g, p)) return false;
  if (cmSeenRep(g, p) >= 4000) return true;
  if (g.userClub > 0 && hasScoutRequest(g, p.id, g.userClub, false)) return true;
  const mc = g.clubs[g.userClub];
  const mn = mc ? mc.nation : g.manager.nation;
  const pn = p.club ? g.clubs[p.club]?.nation ?? p.nation : p.nation;
  const r76 = g.cmNation76;
  if (!r76 || (r76[pn] ?? 0) !== (r76[mn] ?? 0)) return false;
  const b4e = p.cmContract?.b4e ?? ((p.listed ? 1 : 0) | (p.loanListed ? 2 : 0));
  return (b4e & 0xb) !== 0;                                                  // 0x544520 (& 9) / 0x544590 (& 2); 0x76d9b0: kun landshold
}
