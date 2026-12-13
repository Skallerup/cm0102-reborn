// Originalens regens (PLAYER_REGEN, player_regen.cpp i cm0102.exe 3.9.68) – spil med originalens pensioneringsliste (cmRetireOn: enhver
// CM-database i ægte tilstand). Læst 21/11-2026:
//   • Puljen af spillerposter (PLAYER_REGEN +0x3c/+0x40, 16 bytes: +0 posten, +4 nationen, +8 anden nation, +0xc personen): HVER pensioneret
//     spiller lægger sin post i puljen – også den, der bliver stab (0x7a59e0 0x7a62c2 → add_player_data_to_pool 0x7a8350, uden kø-post).
//   • Køen (+0x10/+0x14, 12 bytes: +0 personen, +4 datoen): spillere uden ikke-spillerpost (0x7a64e2) og stabens pensioner (0x7a64c9 – ikke
//     porteret) → queue_staff_for_regen 0x7a87d0; sorteres efter (dato, person) til sidst i 0x7a59e0 (qsort 0x7ae240, 0x7a65a2).
//   • process_regen_queue 0x7a65d0 (0x5cda7a): så længe køens første post er forfalden og puljen ikke er tom → 0x7abac0 på køens person med
//     PULJENS FØRSTE post (FIFO): PA'en er postens uændret, positionerne/egenskaberne følger posten, nationen er postens.
//   • regenerate_as_youth_player 0x7abac0: nationen (0x7abcd4–0x7abd1d), anden nation (0x7abd20), alder/CA/omdømme ad to veje (0x7abe87 / 0x7ac3dd),
//     de store landes verdensomdømme (0x549ea0, 0x7ac6f6), fødselsdatoen (0x7ac73b), klubben (0x7ace65–0x7acf61): pick_best_club_for_player
//     0x7ad0e0 (score 0x7ad220) eller pick_club_from_nation_list 0x7ad590 (listerne 0x7acfc0 fra indlæsningen) → player_regen_sign_for_club
//     0x7a6f10; uden klub og under 20: omdømmet ≤ 1250, verdensomdømme 1 (0x7acf61).
//   • egenskaberne (25/11): puljepostens bytes arves, 13 slås om (0x7ac76e–0x7ace62, regenRecBytes); staffpostens er køpersonens (CmRegenQ.s).
// *Ikke porteret*: nyheden 0xbce til menneskets
// klub (0x7a8ba0), formandens yndling (0x547a10, 0x7acedb) og 0x547d90 i 0x7a6f10, værdien 0x4d0c60 ved underskriften (værdierne regnes dagligt),
// stabens pensioner (køens poster uden spillerpost); en spansk anden nation med rand(100) = 0 beholder pladsens gamle (her: ingen).
import type { Club, GameState, Player, RegenSeed } from './types';
import { cmRand } from './cmPlayerData';
import { nationLoaded } from './cmFinance';
import { linkedClub } from './cmBTeam';
import { nationEndMonth } from './cmContractEnd';
import { isHumanClub } from './humans';
import { npShown } from './cmStaffInit';
import { KEY_CLUB_GLOBALS } from './cmKeyIds';
import { squad } from './state';
// nation +0x88 (0x524d70): én optælling pr. spil, fælles med bestyrelsen (cmBoardGame.ts natPlayers – følger med gem via carry.ts)
import { natPlayers } from './cmN88';
import { chairOf, personKey } from './cmRelations';
import { CM_INT_OFFSETS } from './playerInit';
import { REC_KEYS } from './cmTraining';
import { ATTRS } from './attributes';

type Rand = (n: number) => number;
const ftol = Math.trunc;
const s16 = (v: number) => ((v & 0xffff) << 16) >> 16;
const dayNo = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);

/** køens post: forfaldsdagen og personen (den pensioneredes id) */
export interface CmRegenQ { due: string; id: number;
  /** stabens pension (0x7a64c9): id er staff-id'et, og personen står klubløs i g.staff til forfaldsdagen (Staff.cmRetQ) */
  st?: 1;
  /** personens egne egenskaber i staffposten (+0x57.. – adaptability, ambition, determination, loyalty, pressure, professionalism, sportsmanship,
   *  temperament: STAFF_ATTRS), som regen'en på hans post beholder (0x7abac0 skriver dem ikke) */
  s?: number[];
  /** personens plads i staff-tabellen (Player/Staff.cmMemId): regen'en tager hans post (0x7abac0) – 0x62b7b0's træk og 0x5d6aa0's vindue */
  mem?: number;
  /** personens præferencepost +0x65 (Player/Staff.cmRel): regen'en på hans plads beholder pegeren og indholdet (0x7abac0 rører den ikke –
   *  ph-7abac0-keep-snap 82-2002: 113/113 samme peger, 6 med indhold uændret; 0x7a6f10's yndlingsklub 0x547d90 lægges oven i) */
  rel?: number[];
  /** (spillerens pension, 0x7a6397–0x7a64e2) den pensionerede selv: originalen beholder personposten, til regen'en (0x7abac0) tager pladsen –
   *  staffState +0xb & 0xef | 0x20 (0x7a63d7), +0x3d = 16, +0x39 = 0, spillerposten +0x61 uændret. 0x839e60/0x83a780 (0x844300 ser kun +0x61)
   *  har ham derfor stadig på positionslisterne (oraklet ph-76b100-keep-snap 264-2001: Henrik Helveg 3095). Kun ønskelisternes hukommelse
   *  (cmSlMem.ts) ser ham – han er ikke i g.players. */
  p?: Player }
/** de personlige egenskaber, der står i staffposten (data/cm0102.ts' 'S') – resten står i spillerposten (puljens) */
export const STAFF_ATTRS = ['adaptability', 'ambition', 'determination', 'loyalty', 'pressure', 'professionalism', 'sportsmanship', 'temperament'] as const;

/** 0x7a8350 / 0x7a87d0 (+0x3c): spillerposten i puljen; 0x7a87d0 (+0x10): kø-posten (kun uden ikke-spillerpost) */
export function cmRegenRetired(g: GameState, seed: RegenSeed, toQueue: boolean, due: string, id: number, s?: number[], mem?: number, rel?: number[], p?: Player): void {
  if (seed.pa > 0) (g.cmRegenPool ??= []).push(seed);
  if (toQueue) (g.cmRegenQ ??= []).push({ due, id, ...(s ? { s } : {}), ...(mem !== undefined ? { mem } : {}), ...(rel?.some(Boolean) ? { rel: rel.slice() } : {}), ...(p ? { p } : {}) });
}
/** 0x7a65a2: qsort 0x7ae240 – datoen, så personen */
export function cmRegenSortQueue(g: GameState): void {
  g.cmRegenQ?.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : a.id - b.id));
}
/** 0x7a65d0: de forfaldne kø-poster med puljens første post (FIFO). Forfalden = i dag EFTER køens dato (0x7a660b → 0x456770: 1 kun når i dag >
 *  datoen, år så dag – som pensionslistens 0x7a5a57) – posten fra i dag + 1 + rand(65) bliver regen dagen efter, en under 30 år dagen efter pensionen */
export function cmRegenDue(g: GameState): { q: CmRegenQ; rec: RegenSeed; key: number }[] {
  const Q = g.cmRegenQ, P = g.cmRegenPool, out: { q: CmRegenQ; rec: RegenSeed; key: number }[] = [];
  while (Q?.length && Q[0].due < g.date && P?.length) {
    const q = Q.shift()!;
    let key = q.id;                                       // personens nøgle (cmRelations.personKey): spillerens id / stabens cmId
    if (q.st) {
      // 0x7abac0 0x7abad2–0x7abaf1: staffState +0xb & 0x30 = 0 eller en klub (+0x39) har ansat ham imens → flagene ryddes (0x7acfb0, & 0xcf),
      // puljens post bliver (0x7a8470 kaldes ikke); ellers tager regen'en hans plads (personen forsvinder)
      const s = g.staff[q.id];
      if (!s || !s.cmRetQ || s.club) { if (s) s.cmRetQ = undefined; continue; }
      if (s.cmRel?.some(Boolean)) q.rel = s.cmRel.slice();
      key = personKey(s);
      delete g.staff[q.id];
    }
    out.push({ q, rec: P.shift()!, key });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ landene/klubberne
const nationId = (g: GameState, name: string) => g.nations.findIndex((n) => n.name === name);
const keyIds = new WeakMap<GameState, Record<string, number>>();
function K(g: GameState): Record<string, number> {
  let k = keyIds.get(g);
  if (!k) {
    k = {};
    for (const n of ['England', 'Scotland', 'Wales', 'Northern Ireland', 'Republic of Ireland', 'Australia', 'New Zealand', 'Italy', 'Ukraine',
      'Portugal', 'Spain', 'Pays Basque', 'Saudi Arabia', 'Turkey', 'France', 'Germany', 'Holland']) k[n] = nationId(g, n);
    keyIds.set(g, k);
  }
  return k;
}
const clubKeys = new WeakMap<GameState, Map<number, number>>();
/** de faste klub-id'er ([0x9d00a4] …, cmKeyIds.ts) – adressen → spillets klub-id (−1 = ikke i spillet) */
export function clubKey(g: GameState, adr: number): number {
  let m = clubKeys.get(g);
  if (!m) {
    m = new Map();
    const byName = new Map<string, number>();
    for (const c of Object.values(g.clubs)) if (!byName.has(c.name)) byName.set(c.name, c.id);
    for (const [a, nm] of KEY_CLUB_GLOBALS) m.set(a, byName.get(nm) ?? -1);
    clubKeys.set(g, m);
  }
  return m.get(adr) ?? -1;
}
/** 0x53d7f0: Spaniens 23 klubber (PL23 i cmClubLinks.ts) */
const PL23 = [0x9d0120, 0x9d0134, 0x9d02e4, 0x9d02e8, 0x9d02ec, 0x9d02f0, 0x9d02f4, 0x9d02f8, 0x9d02fc, 0x9d0304, 0x9d0308, 0x9d030c, 0x9d0310,
  0x9d0314, 0x9d0318, 0x9d031c, 0x9d0320, 0x9d0324, 0x9d0328, 0x9d032c, 0x9d0330, 0x9d0334, 0x9d0338];
const BASQUE_CLUBS = [0x9d0120, 0x9d0134, 0x9d0128, 0x9d01a0, 0x9d0124];   // Bilbao, Bilbao B, Real Sociedad, Real Sociedad B, Alavés

/** 0x7ad0e0/0x7ad590's klubinddata (klub = klubtabellens id) – adskilt, så skyggen (scripts/regen-shadow.ts) kan give hukommelsens */
export interface RegenClubEnv {
  /** de faste lande (0x9cf2e4 …) */
  k: Record<string, number>;
  /** 0x7ad0e0: klubtabellen i rækkefølge ([0xae23b4], [0xae235c] − 2·[0xae2350]) */
  ids(): number[];
  /** 0x7acfc0: landets klubliste (PLAYER_REGEN [+0][land]) */
  list(n: number): number[];
  exists(c: number): boolean;
  /** +0x53 */ nation(c: number): number;
  /** +0x80 */ rep(c: number): number;
  /** +0x7f (s8) */ fac(c: number): number;
  /** 0x53c590(klub, 0, 0) (s8) */ squadN(c: number): number;
  /** 0x540a50(klub, &f, 1) ≠ 0 og f = 0: reserveholdet */ reserve(c: number): boolean;
  /** +0x57 ≠ 0 og divisionens turnering findes ([0xadadfc]) */ divComp(c: number): boolean;
  /** +0x57 = Turkish Premier Division ([0x9cf8d8]) */ turkTop(c: number): boolean;
  /** 0x600a50(klub, 1, 1, 0, 0) */ human(c: number): boolean;
  /** [0xae2d14] + 6·klub + 4 (s8) */ mood(c: number): number;
  /** +0xcf → +0x69: ikke-spillerpostens +0x22 og 0x544410(+0x18) */ mgr(c: number): { b22: number; jp: number } | undefined;
  /** klubbens id = en af de faste klubber ([0x9d0120] …) */ is(c: number, ...adr: number[]): boolean;
}

/** 0x53d980(person, land, 1) for en person med nation n og anden nation n2 uden kontrakt: 0 = landet er hans (også via landegrupperne) */
export function notOfNation(k: Record<string, number>, n: number, n2: number, nat: number): number {
  if (nat < 0) return 1;
  if (n === nat || (n2 >= 0 && n2 === nat)) return 0;
  const UK = [k.England, k.Scotland, k.Wales, k['Northern Ireland'], k['Republic of Ireland']];
  if (UK.includes(nat) && (UK.includes(n) || (n2 >= 0 && UK.includes(n2)))) return 0;
  if (n >= 0 && (nat === k.Australia || nat === k['New Zealand']) && (n === k.Australia || n === k['New Zealand'])) return 0;
  if (nat === k.Italy && n === k.Ukraine) return 0;
  return 1;                                                    // Portugal (0x53dab6): uden kontrakt → 1
}

/** club +0x80 (omdømmet i hukommelsen) */
const repOf = (g: GameState, c: Club) => g.cmClubRep?.[c.id] ?? Math.round(c.rep * 100);
/** club +0x57 ≠ 0 og divisionens turnering findes ([0xadadfc]) */
function divComp(g: GameState, c: Club): boolean {
  const comp = g.comps[c.league];
  return !!comp && comp.type === 'league' && !g.leagues[c.league]?.hidden;
}
const hasDivision = (g: GameState, c: Club) => (g.cmFinRaw?.[c.id]?.[0] ?? (c.league ? 0 : -1)) >= 0;
/** club +0xd7 (50 pladser) / 0x53c590: truppens spillere */
const squadCount = (_g: GameState, c: Club) => squad(c.id).filter((p) => !p.virtual).length;

/** 0x8ce990 can_club_bid_for_player for en ny klubløs regen (ingen bud, lister eller handler endnu): Saudi-Arabien, de spanske/baskiske og de
 *  tyrkiske regler */
export function regenCanSign(e: RegenClubEnv, r: RegenView, c: number): boolean {
  const k = e.k, nat = e.nation(c);
  if (r.nation === k['Saudi Arabia'] && nat !== r.nation) return false;                         // 0x8ce9ce
  if (nat === k.Spain && e.is(c, ...PL23) && notOfNation(k, r.nation, r.n2, k['Pays Basque'])) return false;   // 0x8ceba4
  if (nat === k.Turkey && !e.turkTop(c) && notOfNation(k, r.nation, r.n2, nat)) return false;
  if (e.is(c, 0x9d0128, 0x9d01a0) && r.nation === k.Spain && r.n2 !== k['Pays Basque']) return false;     // 0x8ceca9
  return true;
}

export interface RegenView { nation: number; n2: number; pa: number; ca: number; rep: [number, number, number] }

/** 0x7ad220(regen, klub, truppens størrelse): klubbens score for regen'en (rand af en 16-bit sum) */
function scoreClub(e: RegenClubEnv, r: RegenView, c: number, squadN: number, rand: Rand): number {
  const rep = e.rep(c), cur = r.rep[1], fac = e.fac(c);
  let s = rep - Math.abs(cur - rep) - Math.abs(s16(r.pa * 50) - rep) - Math.abs(s16(r.ca * 50) - rep) + 5000;
  if (r.pa > rand(20) + 100) {
    if (fac === 20) s += ftol(rep / 2) + 7000;
    else if (rand(fac) > rand(20)) s += ftol(rep / 2) + (fac + 100) * 50;
  }
  const human = e.human(c);
  if (r.pa > 50 && e.divComp(c)) {
    if (human && r.pa > 120) { const mood = e.mood(c); if (mood < 0) s += 500; else if (mood === 0) s += 250; }
    if (rep > 5750) s += squadN < 40 ? 1000 : squadN < 45 ? 750 : 250;
    else if (rep > 4250) s += squadN < 35 ? 750 : squadN < 40 ? 500 : 250;
    else s += 250;
  }
  const mgr = e.mgr(c);
  if (mgr && !human) {
    const b22 = mgr.b22;
    s += (b22 - 10) * 30;
    const jp = mgr.jp;
    if (r.pa > rand(75) + 100) s += (jp - 10) * 60;
    if (jp + b22 + fac > 40 && rep > 4250 && r.pa > 80) { if (s16(s) < s16(rep)) s = rep; else s += 250; }
  } else if (human) {
    s += 200;
    if (r.pa > 120) { if (fac === 20 && s16(s) < s16(rep)) s = rep; s += fac * 25; }
  }
  const k = e.k, nat = e.nation(c);
  if (r.nation === nat) s += 1000;
  if (e.is(c, 0x9d0430, 0x9d0434, 0x9d043c)) {                     // Swansea, Cardiff, Wrexham
    if (r.nation === k.Wales) s += 1000; else if (r.nation === k.England) s -= 750;
  }
  // 0x7ad527: en SKOTSK klub ([0x9cf45c]) – walisisk/engelsk regen −750, skotsk +1000 (oven i +1000 for landet). Før stod England her
  // (engelske regens fik −750 hos alle engelske klubber): skyggen ph-7abac0-keep-snap 82-2002 46/175 klubrand forskudt 750
  if (nat === k.Scotland) {
    if (r.nation === k.Wales || r.nation === k.England) s -= 750;
    else if (r.nation === k.Scotland) s += 1000;
  }
  return rand(s16(s));
}

const idsCache = new WeakMap<GameState, number[]>();
/** klubberne i id-rækkefølgen (klubtabellen) */
function clubIds(g: GameState): number[] {
  let v = idsCache.get(g);
  if (!v) { v = Object.keys(g.clubs).map(Number).sort((a, b) => a - b); idsCache.set(g, v); }
  return v;
}

/** 0x7ad0e0: den bedste klub (score > −25000) blandt klubberne i regen'ens land (0x53d980), ikke B-hold, under 50 i truppen */
export function regenPickBest(e: RegenClubEnv, r: RegenView, rand: Rand): number | undefined {
  let best: number | undefined, top = -25000;
  for (const c of e.ids()) {
    if (!e.exists(c) || notOfNation(e.k, r.nation, r.n2, e.nation(c))) continue;
    if (e.reserve(c)) continue;                                                            // 0x540a50: reserveholdet
    if (r.n2 === e.k['Pays Basque'] && !e.is(c, ...BASQUE_CLUBS)) continue;
    const n = e.squadN(c);
    if (!regenCanSign(e, r, c) || n >= 50) continue;
    const v = s16(scoreClub(e, r, c, n, rand));
    if (v > top) { best = c; top = v; }
  }
  return best;
}

const lists = new WeakMap<GameState, Record<number, number[]>>();
/** 0x7acfc0: landenes klublister – klubber med division i lande med verdensdel (+0x71); i de indlæste lande kun med omdømme +0x80 ≤ 2 */
function buildLists(g: GameState): Record<number, number[]> {
  const m: Record<number, number[]> = {};
  const mls = [clubKey(g, 0x9d00a4), clubKey(g, 0x9d00a8)];
  for (const c of Object.values(g.clubs).sort((a, b) => a.id - b.id)) {
    if (c.nation < 0 || (g.cmNationCont?.[c.nation] ?? 0) < 0) continue;
    if (!hasDivision(g, c)) continue;
    if (nationLoaded(g, c.nation) && s16(repOf(g, c)) > 2) continue;
    if (mls.includes(c.id)) continue;
    (m[c.nation] ??= []).push(c.id);
  }
  return m;
}
/** PLAYER_REGEN 0x7a5380 (0x7a54cf) bygger listerne ved indlæsningen – i create_game 0x829b67 lige efter klubdataenes udfyldning 0x82992b
 *  (cmFinance.ts cmClubDataFill_829960), så de følger klubbernes omdømme på det tidspunkt (cmRetire.ts cmRetireInit). Gemmes i spillet. */
export function cmRegenListsInit(g: GameState): void { g.cmRegenLists = buildLists(g); }
function nationList(g: GameState, n: number): number[] {
  // spil fra før 23/11 uden de gemte lister: som før – bygget ved første regen
  let m = g.cmRegenLists;
  if (!m) { m = lists.get(g); if (!m) { m = buildLists(g); lists.set(g, m); } }
  return m[n] ?? [];
}

/** 0x7ad590: klubben fra landets liste (Wales/Irland – og Nordirland med rand(5) < 2 – bruger Englands) med højst rand(score) */
export function regenPickFromList(e: RegenClubEnv, r: RegenView, rand: Rand): number | undefined {
  const k = e.k;
  let n = r.nation;
  if (n === k.Wales || n === k['Republic of Ireland'] || (n === k['Northern Ireland'] && rand(5) < 2)) n = k.England;
  let best: number | undefined, top = -25000;
  for (const c of e.list(n)) {
    if (!e.exists(c)) continue;
    if (r.n2 === k['Pays Basque'] && !e.is(c, ...BASQUE_CLUBS)) continue;
    if (!regenCanSign(e, r, c) || e.squadN(c) >= 50) continue;
    const rep = e.rep(c);
    const v = s16(rand(s16(rep - Math.abs(r.rep[1] - rep) - Math.abs(r.pa * 50 - rep) - Math.abs(r.ca * 50 - rep) + 5000)));
    if (v > top) { best = c; top = v; }
  }
  return best;
}

/** spillets klubinddata (GameState) */
const genvs = new WeakMap<GameState, RegenClubEnv>();
function gameClubEnv(g: GameState): RegenClubEnv {
  let e = genvs.get(g);
  if (e) return e;
  const C = (c: number) => g.clubs[c];
  e = {
    k: K(g), ids: () => clubIds(g), list: (n) => nationList(g, n), exists: (c) => !!C(c),
    nation: (c) => C(c).nation, rep: (c) => repOf(g, C(c)), fac: (c) => s16(C(c).facilities << 24 >> 24),
    squadN: (c) => squadCount(g, C(c)),
    reserve: (c) => { const l = linkedClub(g, c); return !!l && !l.first; },
    divComp: (c) => divComp(g, C(c)), turkTop: (c) => g.comps[C(c).league]?.name === 'Turkish Premier Division',
    human: (c) => isHumanClub(c), mood: (c) => (g.cmClubMood?.[c] ?? 0) << 24 >> 24,
    mgr: (c) => {
      const cl = C(c), st = cl.manager > 0 ? g.staff[cl.manager] : undefined;
      if (!st?.cmNp) return undefined;
      return { b22: st.cmNp[0x22 - 0x0e] << 24 >> 24, jp: npShown(st, 0x18) ?? 10 };
    },
    is: (c, ...adr) => adr.some((a) => clubKey(g, a) === c),
  };
  genvs.set(g, e);
  return e;
}

// ------------------------------------------------------------------------------------------------ 0x7abac0
export interface CmRegenPlan { nation: number; n2: number; age: number; dob: string; ca: number; rep: [number, number, number]; club?: Club; contractEnd?: string;
  /** 0x7a6f98: rand(4) = 0 → 0x547d90(regen, klub, 0) – klubben bliver hans yndlingsklub */
  favClub?: boolean;
  /** 0x7acefa: rand(100) < formandens Interference → 0x547a10(formand, regen, 0) – regen'en bliver formandens yndlingsperson */
  chairFav?: boolean;
  /** 0x7ac76e–0x7ace62: spillerpostens nye bytes (offset → s8) – regenRecBytes */
  rb: Record<number, number> }

/** 0x7abac0 for spillerposten rec på personen id: alt undtagen egenskaberne og selve personen (season.ts) */
/** 0x7abac0's inddata fra landene (nationens post [0xae23a8] + 0x122·n): +0x88 spillere (0x524d70), +0x11c indlæst, +0x71 verdensdel; de faste
 *  lande (0x9cf488 Spanien, 0x9cf424 Baskerlandet, 0x549ea0's store seks) – adskilt, så skyggen (scripts/regen-shadow.ts) kan give hukommelsens */
export interface RegenEnv { year: number; nNations: number; cont(n: number): boolean; n88(n: number): number; loaded(n: number): boolean; k: Record<string, number> }
export interface RegenPre { nation: number; n2: number; pa: number; age: number; dob: string; ca: number; home: number; cur: number; world: number; loaded: boolean;
  rb: Record<number, number> }

/** 0x7abac0 0x7abcd4–0x7ace62: alt før klubben (nationen, anden nation, alder/CA/omdømme, fødselsdatoen, de 13 bytes) */
export function regenPreClub(env: RegenEnv, rec: RegenSeed, rand: Rand, recByte: (o: number) => number = (o) => seedRecByte(rec, o)): RegenPre {
  const year = env.year;
  const cont = (n: number) => n >= 0 && env.cont(n);
  // 0x7abcd4: nationen – et lille land (+0x88 < 100) bytter med rand(4) = 0 til et tilfældigt lille land med verdensdel
  let nation = rec.nation;
  if (env.n88(nation) < 100 && rand(4) === 0) {
    const j = rand(env.nNations);
    if (cont(j) && env.n88(j) < 100) nation = j;
  }
  // 0x7abd20: anden nation – Baskerlandet altid, ellers rand(3) = 0
  const k = env.k;
  let n2 = -1;
  const r2 = rec.n2 ?? -1;
  if (r2 > 0 && r2 < env.nNations && !(nation === k.Spain && rand(100) === 0) && (r2 === k['Pays Basque'] || rand(3) === 0)) n2 = r2;
  const pa = rec.pa;
  const loaded = env.loaded(nation);
  const n88 = env.n88(nation);
  const [GK, SW, D, , , , F] = rec.pos;
  let age: number, ca: number, home: number, cur: number, world: number;
  if (!loaded && n88 < 350) {
    // 0x7abea0: sti 1 (et ikke indlæst land med under 350 spillere)
    age = rand(n88) < rand(1000) ? rand(5) + 23 : rand(7) + 17;
    ca = age > 20 ? ftol(rand(ftol(pa * 0.55)) + pa * 0.25) : ftol(rand(ftol(pa * 0.6)) + pa * 0.25);
    home = rand(750) + ca * 30 + 250;
    if (pa > 140 && ca > 100 && home < 6500 && age > 18 && age < 22 && rand(4) !== 0) home = ftol(home * 1.2);
    if (age <= 18) world = ca < 140 ? rand(200) + ca * 5 + 1 : rand(200) + (ca + 25) * 10;
    else if (ca < 120) world = rand(200) + ca * 15 + 1;
    else if (age > 21 && ca > 120) world = rand(200) + (ca + 10) * 25;
    else world = ca < 140 ? rand(200) + ca * 20 + 1 : rand(200) + ca * 20 + 250;
    if (home < 2250) world = rand(5) + 1;
    if (home < world) { home = world + 10; world = 1; }
    cur = rand(50) + home;
    if (age > 23) {
      if (home < 6000) home = ftol(home * 1.35);
      if (cur < 6000) cur = ftol(cur * 1.35);
    } else if (age < 20) {
      if (ca < ftol(pa * 0.5) && rand(4) !== 0) ca = ftol(pa * 0.5);
      if (ca > 120 && rand(age < 18 ? 150 : 50) !== 0) ca = 120;
    } else {
      if (home < 5750) home = ftol(home * 1.25);
      if (cur < 5750) cur = ftol(cur * 1.25);
      if (ca < ftol(pa * 0.6) && rand(4) !== 0) ca = ftol(pa * 0.6);
      if (ca > 140 && rand(50) !== 0) ca = 140;
    }
  } else {
    // 0x7ac3dd: sti 2 – CA efter positionen, alderen efter rand(10000)
    ca = F === 20 ? ftol(rand(ftol(pa * 0.6)) + pa * 0.3) : D === 20 || SW === 20 ? ftol(rand(ftol(pa * 0.55)) + pa * 0.25)
      : GK === 20 ? ftol(rand(ftol(pa * 0.5)) + pa * 0.25) : ftol(rand(ftol(pa * 0.6)) + pa * 0.25);
    if (rand(250) !== 0) { home = rand(750) + ca * 20 + 250; world = rand(20) + ca * 5 + 1; }
    else { home = rand(750) + ca * 15 + 125; world = 1; }
    if (home < world) { home = world + 10; world = 1; }
    cur = rand(50) + home;
    const x = rand(10000);
    const cap = (lim: number, odds: number) => { if (ca > lim && rand(odds) !== 0) ca = lim; };
    if (x === 0) { age = rand(4) + 15; if (age === 15) cap(80, 250); else cap(100, 150); }
    else if (x < 5000) { age = rand(3) + 16; if (age < 18) cap(80, 250); else cap(100, 150); }
    else if (x > 9975) age = rand(6) + 21;
    else { age = rand(4) + 17; if (age === 17) cap(90, 250); else cap(110, 150); }
  }
  // 0x7ac6f6: uden for de store lande (0x549ea0: England, Frankrig, Tyskland, Italien, Spanien, Holland) – verdensomdømmet ned
  if (![k.England, k.France, k.Germany, k.Italy, k.Spain, k.Holland].includes(nation)) {
    if (age < 25 && ca < 120) world = 1; else world = ftol(world * 0.65);
  }
  // 0x7ac73b: fødselsåret = i år − alder, dagen rand(365)
  const dob = new Date(Date.UTC(year - age, 0, 1 + rand(365))).toISOString().slice(0, 10);
  // 0x7ac76e–0x7ace62: puljepostens egenskaber – 13 bytes slås om (efter fødselsdatoen, før klubben)
  const rb = regenRecBytes(rec, age, rand, recByte);
  return { nation, n2, pa, age, dob, ca, home, cur, world, loaded, rb };
}

/** 0x7ace65–0x7acf5c: klubben – under 19 i et indlæst land med rand(4) ≠ 0 den bedste (0x7ad0e0), ellers (ikke indlæst og rand(15) ≠ 0, eller
 *  rand(10) = 0) landets liste (0x7ad590) */
export function regenClub(e: RegenClubEnv, age: number, loaded: boolean, view: RegenView, rand: Rand, path?: { best?: boolean }): number | undefined {
  if (age < 19 && loaded && rand(4) !== 0) { if (path) path.best = true; return regenPickBest(e, view, rand); }
  if ((!loaded && rand(15) !== 0) || rand(10) === 0) return regenPickFromList(e, view, rand);
  return undefined;
}

/** player_regen_sign_for_club 0x7a6f10's rand (efter værdien 0x4d0c60 og 0x540980, ingen rand): rand(4) = 0 → yndlingsklubben 0x547d90 (0x7a6f98);
 *  staff +0x46 = under 19 (staff +0x18) om 2 år, ellers om 1 + rand(6) år (0x7a7020); dagen rand(28) + 1 (0x7a6fed/0x7a7040) i landets
 *  sæsonslutmåned (0x4d45f0). Før manglede rand(4) – dato-randene var forskudt ét træk (skyggen ph-7abac0-keep-snap 113/113 med klub) */
export function regenSign(age: number, year: number, rand: Rand): { fav: boolean; y: number; day: number } {
  const fav = rand(4) === 0;
  const y = age < 19 ? year + 2 : year + rand(6) + 1;
  return { fav, y, day: rand(28) + 1 };
}

export function cmRegenPlan(g: GameState, rec: RegenSeed, id: number): CmRegenPlan {
  const rand = cmRand(g.seed ?? 0, dayNo(g.date), id, 0x7abac0);
  const year = +g.date.slice(0, 4);
  const env: RegenEnv = { year, nNations: g.nations.length, cont: (n) => (g.cmNationCont?.[n] ?? 0) >= 0, n88: (n) => natPlayers(g, n),
    loaded: (n) => nationLoaded(g, n), k: K(g) };
  const pre = regenPreClub(env, rec, rand);
  const { nation, n2, pa, age, dob, ca, loaded, rb } = pre;
  let { home, cur, world } = pre;
  const view: RegenView = { nation, n2, pa, ca, rep: [home, s16(cur), world] };
  // 0x7ace65: klubben
  const path: { best?: boolean } = {};
  const cid = regenClub(gameClubEnv(g), age, loaded, view, rand, path);
  const club: Club | undefined = cid === undefined ? undefined : g.clubs[cid];
  let contractEnd: string | undefined, favClub = false, chairFav = false;
  if (club) {
    const sg = regenSign(age, year, rand);
    favClub = sg.fav;
    // 0x7acedb–0x7acf16 (kun 0x7ad0e0-grenen, efter 0x7a6f10 og 0x7a8ba0): PA (spillerpost +7) > 80 og klubbens formand (+0xbf) med ikke-
    // spillerpost (+0x69): rand(100) < hans Interference (np +0x16) → 0x547a10(formand, regen, 0) – regen'en bliver formandens yndling
    if (path.best && pa > 0x50 && chairOf(g, club.id) && g.cmChair?.[club.id]) chairFav = rand(100) < (((g.cmChair[club.id][0] & 0xff) << 24) >> 24);
    const y = sg.y, day = sg.day;
    const month = nationEndMonth(g.nations[club.nation]?.name);
    const staffEnd = `${y}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;   // staff +0x46 (0x7a7061)
    // 0x7a7078 add_staff_contract 0x4c7950 → generate_initial_contract 0x85e960: staff +0x4e (databasens løn) er 0 for en regen (0x7a6f76) →
    // grenen 0x85ec97: er spillets start [0xdd6ec8] før i dag (0x85ecda), bliver udløbet i dag + 1 år (0x85edc0: +0x2f = år + 1, +0x2d = dagens
    // dagnummer) – ellers staff +0x46 (0x85ed82). Målt i oraklet (s1-3.9.60-e1): alle regens efter starten udløber dag-for-dag et år senere.
    const start = g.cmFitStart ?? g.date;
    const end = start < g.date ? (() => { const doy = dayNo(g.date) - dayNo(`${year}-01-01`); return new Date(Date.UTC(year + 1, 0, 1 + doy)).toISOString().slice(0, 10); })() : staffEnd;
    // 0x7a70ff: computerklubber højst dag 0 om 5 år (kontraktens +0x2f)
    contractEnd = !isHumanClub(club.id) && +end.slice(0, 4) > year + 5 ? `${year + 5}-01-01` : end;
  } else if (age < 20) {
    // 0x7acf61: klubløs og under 20
    if (cur > 1250) cur = 1250;
    if (home > 1250) home = 1250;
    world = 1;
  }
  return { nation, n2, age, dob, ca, rep: [home, cur, world], club, contractEnd, rb, ...(favClub ? { favClub } : {}), ...(chairFav ? { chairFav } : {}) };
}

/** puljepostens egenskabsbyte (s8): de interne fra cmInt, ellers den viste */
function seedRecByte(rec: RegenSeed, o: number): number {
  const j = (CM_INT_OFFSETS as readonly number[]).indexOf(o);
  const k = REC_KEYS.find((x) => x[0] === o)?.[1];
  const v = j >= 0 && rec.cmInt ? rec.cmInt[j] : k ? rec.attrs[ATTRS.indexOf(k as never)] ?? 0 : 0;
  return ((Math.round(v) & 0xff) << 24) >> 24;
}
/** spillerpostens byte (s8) for puljens post: positionerne +0xf..+0x16, siderne +0x17/+0x18/+0x19 (som playerRecordInto) */
function seedPosByte(rec: RegenSeed, o: number): number {
  const v = o <= 0x16 ? rec.pos[o - 0xf] : o === 0x17 ? rec.side[2] : o === 0x18 ? rec.side[0] : rec.side[1];
  return ((Math.round(v ?? 0) & 0xff) << 24) >> 24;
}

/** regenerate_as_youth_player 0x7abac0, 0x7ac76e–0x7ace62: de 13 bytes i puljens spillerpost, regen'en får nye – de øvrige (også de interne og
 *  personens egne +0x57..) beholdes. `cur(o)` = postens nuværende byte (s8). Bytes: 0x1b acceleration, 0x1d agility, 0x1e anticipation (intern),
 *  0x21 consistency, 0x24 decisions (intern), 0x2c important matches, 0x2e jumping, 0x2f influence, 0x34 natural fitness, 0x36 pace,
 *  0x3c stamina, 0x3d strength, 0x44 work rate. Byte-aritmetik som originalen (8 bit med fortegn). */
export function regenRecBytes(rec: RegenSeed, age: number, rand: Rand, cur?: (o: number) => number): Record<number, number> {
  const B: Record<number, number> = {};
  const P = (o: number) => seedPosByte(rec, o);
  const get = (o: number) => (o in B ? B[o] : cur ? cur(o) : 0);
  const set = (o: number, v: number) => { B[o] = ((v & 0xff) << 24) >> 24; };
  const add = (o: number, v: number) => set(o, get(o) + v);
  const pa = s16(rec.pa);
  // 0x7ac774: acceleration – PA > 100 og angriber/offensiv midtbane (≥ 15)
  if (pa > 100 && (P(0x15) >= 15 || P(0x14) >= 15)) {
    if (rand(3) !== 0) set(0x1b, rand(0xb) + 10);
    else if (rand(3) !== 0) set(0x1b, rand(0x10) + 5);
    else set(0x1b, rand(7) + 0xe);
  } else if (rand(4) !== 0) set(0x1b, rand(0xa) + 8);
  else set(0x1b, rand(0x10) + 5);
  { const a = get(0x1b); if (a > 15) add(0x1b, -rand(5)); else if (a < 5) add(0x1b, rand(0xa)); else if (a < 10) add(0x1b, rand(8)); }
  // 0x7ac83a: pace efter accelerationen
  { const a = get(0x1b);
    if (a > 15) set(0x36, rand(0xb) + 10);
    else if (a > 10) set(0x36, rand(0xa) + 8);
    else if (a < 5) set(0x36, rand(0xa) + 1);
    else if (rand(4) !== 0) set(0x36, rand(0x10) + 5);
    else set(0x36, rand(0xa) + 5); }
  // 0x7ac8b0: agility – målmand (+0xf = 20) med rand(5) ≠ 0 efter PA, ellers rand(20) + 1 rettet mod midten
  if (P(0xf) === 20 && rand(5) !== 0) {
    if (pa > rand(0x14) + 100) set(0x1d, rand(0xb) + 10); else set(0x1d, rand(0x10) + 5);
  } else {
    set(0x1d, rand(0x14) + 1);
    const a = get(0x1d);
    if (a > 15) add(0x1d, -rand(6)); else if (a < 5) add(0x1d, rand(6));
  }
  // 0x7ac94f: jumping – forsvarere (+0x11) og (+0x12/+0x13 med +0x19) 0, med side +0x19 5; målmand/angriber 0; ellers −5
  { let c = -5;
    if (P(0x11) >= 15) c = P(0x19) >= 15 ? 5 : 0;
    else if ((P(0x13) >= 15 || P(0x12) >= 15) && P(0x19) >= 15) c = 0;
    else if (P(0xf) >= 15 || P(0x15) >= 15) c = 0;
    const x = rand(c * 3);
    set(0x2e, x + rand(0x14));
    const a = get(0x2e);
    set(0x2e, a < 1 ? 1 : a > 0x14 ? 0x14 : a); }
  // 0x7ac9c7: natural fitness
  set(0x34, rand(0x14) + 1);
  { const a = get(0x34); if (a > 15) add(0x34, -rand(6)); else if (a < 8) add(0x34, rand(0xa)); }
  // 0x7aca13: work rate
  set(0x44, rand(0x14) + 1);
  { const a = get(0x44);
    if (a > 15 && rand(3) !== 0) add(0x44, -rand(5));
    else if (a < 5) add(0x44, rand(0xa));
    else if (a < 10) add(0x44, rand(5)); }
  // 0x7aca82: stamina efter alderen
  if (age < 18) {
    set(0x3c, rand(0x14) + 1);
    const a = get(0x3c); if (a > 15) add(0x3c, -rand(8)); else if (a < 5) add(0x3c, rand(8)); else if (a < 10) add(0x3c, rand(6));
  } else if (age < 24) {
    set(0x3c, rand(0x12) + 3);
    const a = get(0x3c); if (a > 15) add(0x3c, -rand(5)); else if (a < 5) add(0x3c, rand(0xa)); else if (a < 10) add(0x3c, rand(5));
  } else {
    set(0x3c, rand(0xf) + 6);
    const a = get(0x3c); if (a > 15) add(0x3c, -rand(3)); else if (a < 10) add(0x3c, rand(8));
  }
  if (get(0x3c) < 10 && get(0x44) > 15) add(0x3c, rand(5));
  // 0x7acb84: strength efter alderen
  if (age < 18) {
    set(0x3d, rand(0x14) + 1);
    const a = get(0x3d); if (a > 15) add(0x3d, -rand(0xa)); else if (a < 5) add(0x3d, rand(6));
  } else if (age < 24) {
    set(0x3d, rand(0x14) + 1);
    const a = get(0x3d); if (a > 15) add(0x3d, -rand(8)); else if (a < 5) add(0x3d, rand(8));
  } else {
    set(0x3d, rand(0x14) + 1);
    const a = get(0x3d); if (a > 15) add(0x3d, -rand(5)); else if (a < 5) add(0x3d, rand(0xa));
  }
  if ((P(0x11) === 20 || P(0x12) === 20) && get(0x3d) < 10) add(0x3d, rand(5));
  if (get(0x2e) > 15 && get(0x3d) < 10) add(0x3d, rand(5));
  // 0x7acc9b: de mentale efter alderen
  if (age < 24) {
    if (age < 18) {
      add(0x1e, -rand(0x28)); add(0x24, -rand(0x28));
      { const a = get(0x2c); if (a > 15) add(0x2c, -rand(8)); else if (a > 10) add(0x2c, -rand(5)); }
      { const a = get(0x2f); if (a > 15) add(0x2f, -rand(0xa)); else if (a > 10) add(0x2f, -rand(8)); }
    } else {
      add(0x1e, -rand(0x14)); add(0x24, -rand(0x14));
      if (get(0x2c) > 15) add(0x2c, -rand(5));
      { const a = get(0x2f); if (a > 15) add(0x2f, -rand(8)); else if (a > 10) add(0x2f, -rand(5)); }
    }
    if (get(0x2f) > 15) add(0x2f, -rand(8));
  } else if (age > 0x19 && age < 0x1d) {
    if (get(0x3d) < 5) add(0x3d, rand(8));
    if (get(0x21) < 5) add(0x21, rand(8));
    if (get(0x3c) < 5) add(0x3c, rand(8));
    add(0x1e, -rand(0xa)); add(0x24, -rand(0xa));
    if (get(0x2c) < 5) add(0x2c, rand(8));
    { const a = get(0x2f); if (a > 15) add(0x2f, -rand(5)); else if (a > 10) add(0x2f, -rand(3)); }
  }
  return B;
}

/** omdømmet i hukommelsen (+9/+0xb/+0xd) → Player.cmRepMem (÷50) */
export const repMem = (r: [number, number, number]): [number, number, number] => [r[0] / 50, r[1] / 50, r[2] / 50];
