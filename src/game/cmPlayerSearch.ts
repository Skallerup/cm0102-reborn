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
import { langGet, langKey } from './cmLanguage';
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

// ---------- Filtrene i "Filters for Player Search" (0x807450 – filteret; dialogen 0x813140, rækken Include Squad 0x817c40–0x817f54) ----------

/** 0x807450 0x807566: managerens hjemland – klubbens land (+0x39 → +0x53), ellers landsholdets, ellers nationaliteten (+0x1a) */
export const cmSearchHome = (g: GameState): number => g.clubs[g.userClub]?.nation ?? g.manager.nation;

/** 0x53cee0: sprogenes navne (L = 1..64) – exe-strengene "<navn><%s - COMMENT - language>" */
export const CM_LANG_NAMES = ['', 'Albanian', 'Arabic', 'Bulgarian', 'Chinese', 'Croatian', 'Czech', 'Dutch', 'English', 'Finnish', 'French', 'German',
  'Greek', 'Hebrew', 'Hungarian', 'Italian', 'Japanese', 'Korean', 'Polish', 'Portuguese', 'Romanian', 'Russian', 'Norwegian', 'Serbian', 'Spanish',
  'Turkish', 'Burmese', 'Malay', 'Persian', 'Slovak', 'Swedish', 'Icelandic', 'Danish', 'Afrikaans', 'Albanian', 'Amharic', 'Armenian', 'Azeri',
  'Bangla', 'Estonian', 'Georgian', 'Hindi', 'Javanese', 'Khmer', 'Kyrgyz', 'Lao', 'Latvian', 'Letzburgesch', 'Lithuanian', 'Macedonian', 'Malagasy',
  'Maltese', 'Sinhalese', 'Slovenian', 'Somali', 'Swahili', 'Tajik', 'Tamil', 'Thai', 'Uzbek', 'Vietnamese', 'Mongol', 'Bosnian', 'Ukrainian', 'Zulu'];
/** ISO-koder til de andre sprogs visning (Intl.DisplayNames) – samme rækkefølge som CM_LANG_NAMES */
export const CM_LANG_ISO = ['', 'sq', 'ar', 'bg', 'zh', 'hr', 'cs', 'nl', 'en', 'fi', 'fr', 'de', 'el', 'he', 'hu', 'it', 'ja', 'ko', 'pl', 'pt', 'ro', 'ru',
  'no', 'sr', 'es', 'tr', 'my', 'ms', 'fa', 'sk', 'sv', 'is', 'da', 'af', 'sq', 'am', 'hy', 'az', 'bn', 'et', 'ka', 'hi', 'jv', 'km', 'ky', 'lo', 'lv',
  'lb', 'lt', 'mk', 'mg', 'mt', 'si', 'sl', 'so', 'sw', 'tg', 'ta', 'th', 'uz', 'vi', 'mn', 'bs', 'uk', 'zu'];

/** 0x815572–0x8157d1: dialogens sprogvalg = hjemlandets sprog +0x77 (altid), +0x78 og +0x79 (når 1..64) – filterets [+0x1d] = 1/2/3 */
export function cmSearchLanguages(g: GameState): number[] {
  const lang = g.nations[cmSearchHome(g)]?.lang ?? [];
  return lang.slice(0, 3).filter((L, i) => i === 0 || (L >= 1 && L <= 64));
}

/** 0x807871–0x8078f0: 0x7c6830(spiller, 0, L, 1) ≥ 4 – uden klub springes kontraktens nibble og klubbens sprog over: hovedsproget (+0x77) i
 *  spillerens land eller anden nationalitet → 10, ellers sprogtabellen (0 uden post) */
export function cmSearchLanguageOk(g: GameState, p: Player, L: number): boolean {
  const nat = g.nations[p.nation], nat2 = p.cmNation2 !== undefined ? g.nations[p.cmNation2] : undefined;
  const fl = nat?.lang?.[0] === L || nat2?.lang?.[0] === L ? 10 : langGet(g, langKey(p), L) ?? 0;
  return fl >= 4;
}

/** Contract-rækken (0x807b24–0x807bdb, kontrakten 0x4cf5a0): Expired (filter hi 1) = ingen kontrakt eller 0x85fa20 (type 1, "Rolling");
 *  Expiring (hi 2) = klub og kontrakt, ikke 0x85fa20 og 0x85fa00 (dage til udløbet) < 365; Unprotected (lo 0x80000000) = kontrakt og
 *  0x868210 = 0 (beskyttelsesperioden er forbi – cmApproachSign.ts) */
export function cmSearchContractOk(g: GameState, p: Player, kind: 'free' | 'expiring' | 'unprotected', isProtected: (g: GameState, p: Player) => boolean): boolean {
  const k = p.contract;
  const rolling = !!k && (k.cmType ?? 2) === 1;
  if (kind === 'free') return !k || rolling;
  if (kind === 'expiring') {
    if (!p.club || !k || rolling) return false;
    const ms = Date.parse(k.expires.slice(0, 10)) - Date.parse(g.date.slice(0, 10));
    return Math.round(ms / 86_400_000) < 365;
  }
  return !!k && !isProtected(g, p);
}

/** 0x7b0e40: Include Squad lægger managerens trup til listen (No = hi 0x4000000 → ingen). Klubben har reservehold (0x542740): Senior (hi
 *  0x10000000) springer reserveholdets spillere over (+0x5e & 2), Reserve (hi 0x20000000) førsteholdets (+0x5e & 1); har klubben et B-hold
 *  (0x540a50) – truppen 0x541f90 tager begge – udelukker Senior B-holdets spillere og Reserve moderklubbens. Yes (hi 0x8000000) = alle. */
export function cmSearchSquadOk(g: GameState, p: Player, part: '' | 'senior' | 'reserve', hasReserveTeam: boolean, bTeam: number | null): boolean {
  if (hasReserveTeam) {
    if (p.club !== g.userClub) return false;
    if (part === 'senior') return !p.reserves;
    if (part === 'reserve') return !!p.reserves;
    return true;
  }
  if (p.club !== g.userClub && (bTeam === null || p.club !== bTeam)) return false;
  if (bTeam === null) return true;                                          // 0x7b0f3f: uden reserve- og B-hold → hele truppen
  if (part === 'senior') return p.club !== bTeam;
  if (part === 'reserve') return p.club === bTeam;
  return true;
}
