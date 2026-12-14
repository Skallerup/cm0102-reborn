// CM 01/02's priser (award/*.cpp i cm0102.exe 3.9.68, afkodet 14/11- og 18/11-2026) – den originale database i ægte tilstand (cmActive) og
// CM-databaser i ægte tilstand (cmLogic, nye spil). Noter: ~/cm0102-engine/notes/awards.md.
//
//   AWARD_MANAGER 0x413180/0x4135b0: ét NationAwards-objekt pr. land – KUN når landet er indlæst (nation +0x11c ≠ 0, Select League(s)):
//     Argentina, Belgien, Brasilien, Danmark, England, Finland, Frankrig, Tyskland, Holland, Irland, Italien, Japan, Norge, Portugal,
//     Skotland, Spanien, Sverige, USA, Polen, Grækenland, Kroatien, Australien, Nordirland, Tyrkiet, Rusland, Wales og Sydkorea.
//     Klassernes priser og regler er læst af exe'ens kode til data/cmNationAwards.json (scripts/build-cm-nation-awards.py):
//       vtbl[0] init: YEAR_AWARD 0x92fe80, TEAM_AWARD 0x8af520, MONTH_AWARD 0x766e10 (navn = staff_comp-nøglen, omdømmetal a3/a4, turnering,
//         spiller/manager, holdets opstilling 0x8afdc0, månederne); England og Italien uden de ekstra divisioner (nation +0x11c & 4).
//       vtbl[1] daily_update: Date(dag, måned 0–11, år, ugedag) 0x549f70 → de årlige priser; derefter NationAwards::daily_update 0x768310
//         (i morgen ny måned → vtbl[3] on_month_change og MONTH_RATINGS::reset 0x767f60).
//       vtbl[2] record_match_ratings: MONTH_RATINGS 0x767ee0 for landets kampe (0x5a96b0: kun ligakampe 0x4b0700; 0x7683a0: alle).
//       vtbl[4]: Team of the Week-priserne (0x769c70) – kaldt af Awards-skærmen 0x414cf0 (0x415300), når prisen vises.
//   Hjælperne:
//     0x768cf0 årets spiller af Comp_Stats 0x4a4dc0: art 0x11 snit (0x4a33df: karaktersum/kampe, kræver kampe ≥ ½ af klubbens), 2 mål, 12 kampens
//       spiller, 18 mål imod pr. kamp (stigende); posmaske 0x5481a0; filtre nationalitet =, klubland =, nationalitet ≠, begge =. De tre første med
//       starter ≥ trunc(ligakampe · f), f = 0,66 (0,1 for art 2/4/5) − 0,1 ad gangen; maxAlder: de unge først efter tre ældre (tælleren bliver).
//     0x769380 landets spiller af PlayerStats 0x7c1e30 (kategori 6, art 2: kategori 2) blandt alle spillere i spillende ligaer; værdi · trunc(trunc(
//       (trunc(klubomdømme/500) + 4·divisionens omdømme)/5)/2) (ikke art 2); kampe ≥ ftol(f · 25), f = 0,66 (0,01 for art 2/5) − 0,1; posmaske 4
//       uden libero (0x5481a0 & 2).
//     0x7683c0 + YEAR_RATINGS 0x931ae0: AWARD_MANAGER +0xc (udvalgte lande 0x414b40, nulstilles dag 364) / +0x10 (spillere med omdømme > 2000
//       0x414b20, dag 170). Efter hver kamp (0x9315d0/0x931690) for startopstillingen: karakteren · c (c = trunc(divisionens omdømme ·
//       trunc(klubomdømme/1000)/20) + trunc((klubomdømme − 5000)/1700), 1..20) fordelt på w8/wa/wc (/20, /60, /80; Europa /20, /20, /40),
//       kampe, mål, assists og kort. Kandidaterne: kampe ≥ 25 (15 i 2001 for +0xc), −5 ad gangen; sorteringen mode 0–5 (0x931f90 …).
//     0x7698f0 årets hold, 0x768940 årets manager (Staff_Records 0x86fab0), månedens manager 0x86f950, månedens spiller 0x767150/0x768130.
//   MONTH_AWARD 0x766e10: kun månederne i prisens vindue (England august–maj, Finland maj–oktober …) – set_winner 0x7671c0 finder ellers ingen plads.
//   MONTH_RATINGS 0x767ee0/0x767fa0: alle spillere, der spillede (startere og brugte indskiftere, ikke genererede id ≥ [0xae2364]): [staff,
//     klubbens division ved første kamp, sum af den viste karakter +0x35, kampe, alder +0x18]. find_best_player 0x768130: snit (< 3 kampe
//     sorteres sidst, 0x768200), mindstekravet 3, 2, 1, 0 kampe; division = posten og klubbens nuværende; maxAlder som ovenfor.
//   Staff_Records::record_match_result 0x868830: managerens point pr. kamp = trunc(vigtighed · trunc(modstanderens omdømme/1000) ·
//     turneringens omdømme (+0x69) · (X + 900/300/0) · 50 / 100000), X = 50·(mål + skud på mål) + 10·(skud ved siden) + 5·hjørnespark.
//     +0xce (månedens, kun klubbens liga) nulstilles den 1. (0x86dda0), +0xba (sæsonens) ved landets sæsonslut (0x86d6e0).
//   award_raise_winner_reputation 0x412f00, nyhederne 0x767330/0x767580 (måned), 0x9304f0/0x930880 (år), 0x8b0140/0x8b0370 (hold).
//
// Porteret (se funktionerne): vigtigheden 0x68a3e0, Team of the Week 0x769c70, klubbens +1000 (0x41310e), overskrifterne 0x767907/0x931070 (med
//   spillets id som staff-id) og månedsprisens brødtekst 0x767580 (plads 0xb/0xa-grenene, spillerordet 0x5461b0 → 0x5465a0 → 'player-boss').
//   Årsprisens brødtekst 0x930880 (12 varianter + 0xad5b68, spillerordet 0x5461b0/0x5465a0, sæsonteksten "%d"/"%d/%02d").
// Ikke porteret: utils_random(3) (0x90cfc0, plads 0xa i 0x767330/0x9304f0) trækkes af spillets hash, ikke originalens talrække; 0x930880's
//   fornavns-id % 10 = 0-gren (id'et gemmes ikke); International/European Awards (0x632e20/0x5836a0: kun databasens tidligere
//   vindere vises), landskampene i YEAR_RATINGS (0x931690's landsholdsgren) og Shortlist-kaldet 0x842c00. Prisen afgøres ved dagens start dagen efter.
import { drain, type DayGen } from './dayProgress';
import AW from './data/cmAwards.json';
import NA from './data/cmNationAwards.json';
import { ATTRS } from './attributes';
import { leagueRows, sortTable } from './competitions';
import { cmLeagueInfo } from './cmBoardGame';
import { CM_LEAGUE_FLAGS } from './cmFixtures';
import { rulesFor } from './leagues';
import { ageOn, addDays, day, month } from './dates';
import { asOwner, isHumanClub } from './humans';
import { addNews } from './state';
import { cmActive, cmLogic, cmRand, clubRepMem, curRep, repMemOf, statAvg } from './cmPlayerData';
import { msvcQsort } from './engine/grid/loop';
import { recipients_8d1da0 } from './cmNewsScope';
import { cmDate, nearestWeekday } from './cmCalendar';
import { renewalHooks, slOfferHooks } from './cmTableHooks';
import { hidOf } from './cmRelations';
import { posGroup } from './cmFutureMore';
import { naturalMask } from './engine/grid/aiTacticChoice';
import { cmAwardPlayerSlotsGen } from './cmMediaGame';
import type { Fixture, GameState, MatchReport, Player } from './types';

type AwardRow = [number, string, string, number, number];
const AWARDS = AW.awards as unknown as AwardRow[];
const HISTORY = AW.history as unknown as Record<string, [number, (string | null)[]][]>;
const lc = (s: string) => s.toLowerCase();
const BY_NAME = new Map<string, number>();
for (const a of AWARDS) if (!BY_NAME.has(lc(a[1]))) BY_NAME.set(lc(a[1]), a[0]);
export const cmAwardName = (id: number) => AWARDS[id]?.[1] ?? '';
/** prisens korte navn (View-menuens tekst: "Team of the Week", "Players Team of the Year") */
export const cmAwardShort = (id: number) => AWARDS[id]?.[2] || AWARDS[id]?.[1] || '';
/** databasens tidligere vindere (staff_comp_history.dat): [år, [1., 2., 3.]] */
export const cmAwardHistory = (id: number, g?: GameState) => (g?.cmAwHist ? g.cmAwHist[id] : HISTORY[String(id)]) ?? [];

// ---------------------------------------------------------------- landenes priser (data/cmNationAwards.json)

/** nøglens navne (kæden i index.cpp – det første navn, databasen har, vinder) */
type Name = string | string[];
type Call = (string | number | string[])[];
interface RawAw { k: 'Y' | 'T' | 'M'; n: Name; r: [number, number]; c: Name | -1; p?: number; v?: number; l?: number; m?: [number, number] }
interface RawNation { aw: RawAw[]; days: [number, number, number, Call[]][]; mon: Call[]; wk: number[]; ml: number }
const RAW = NA as unknown as { nations: Record<string, RawNation>; short: Record<string, string> };
const names = (n: Name) => (Array.isArray(n) ? n : [n]);
const awardIdOf = (n: Name) => { for (const x of names(n)) { const v = BY_NAME.get(lc(x)); if (v !== undefined) return v; } return -1; };

export type CmAwKind = 'month' | 'mgrMonth' | 'year' | 'mgrYear' | 'team' | 'week';
export interface CmAwDef {
  id: number; kind: CmAwKind; tier: number; age?: number; rep: [number, number];
  /** landet (nation.dat-navnet), pladsen i landets liste, turneringens navne (club_comp-nøglen), holdets opstilling 0x8afdc0, månedsvinduet (0–11) */
  nation: string; slot: number; comp?: string[]; layout?: number; months?: [number, number];
  /** (InternationalAwards/EuropeanAwards) prisens verdensdel (continent.dat-id; −1 = hele verden) – nyhederne 0x786640 / 0x786780 */
  cont?: number;
}

function buildDefs(nation: string, raw: RawNation): CmAwDef[] {
  const ages = new Map<number, number>();
  const age = (slot: unknown, a: unknown) => { if (typeof slot === 'number' && typeof a === 'number' && a >= 0) ages.set(slot, a); };
  for (const [, , , calls] of raw.days) for (const c of calls) {
    if (c[0] === 'P') age(c[2], c[3]); else if (c[0] === 'N') age(c[1], c[6]); else if (c[0] === 'R') age(c[1], c[9]);
  }
  for (const c of raw.mon) { if (c[0] === 'MP') age(c[1], c[2]); else if (c[0] === 'MB') age(c[2], c[3]); }
  const tiers: string[] = [];
  return raw.aw.map((a, slot): CmAwDef => {
    const comp = a.c === -1 ? undefined : names(a.c);
    if (comp && !tiers.includes(comp[0])) tiers.push(comp[0]);
    const kind: CmAwKind = a.k === 'M' ? (a.p ? 'month' : 'mgrMonth') : a.k === 'Y' ? (a.p ? 'year' : 'mgrYear') : raw.wk.includes(slot) ? 'week' : 'team';
    return {
      id: awardIdOf(a.n), kind, tier: comp ? tiers.indexOf(comp[0]) + 1 : 1, rep: a.r, nation, slot,
      ...(ages.has(slot) ? { age: ages.get(slot) } : {}), ...(comp ? { comp } : {}), ...(a.l !== undefined ? { layout: a.l } : {}), ...(a.m ? { months: a.m } : {}),
    };
  });
}
/** landenes priser i klassens rækkefølge (AWARD-objektets plads) */
export const NATION_AWARDS: Record<string, CmAwDef[]> = Object.fromEntries(Object.entries(RAW.nations).map(([n, r]) => [n, buildDefs(n, r)]));
/** EnglandAwards::init_awards 0x5788c0 (Conference-blokken udeladt) */
export const ENGLAND_AWARDS: CmAwDef[] = NATION_AWARDS.England;
/** InternationalAwards 0x632b30 og EuropeanAwards 0x583480 – kun databasens historik (afstemningerne er ikke porteret) */
export const INTL_AWARDS = ['FIFA World Player of the Year', 'World Footballer of the Year', 'European Footballer of the Year', 'South American Footballer of the Year',
  'African Footballer of the Year', 'European Goalkeeper of the Year', 'European Defender of the Year', 'European Midfielder of the Year', 'European Striker of the Year'].map(awardIdOf).filter((x) => x >= 0);
/** InternationalAwards::init 0x632b30 og EuropeanAwards::init 0x583480 (YEAR_AWARD 0x92fe80: navn, omdømmetal a3/a4; spillerpriser uden turnering).
 *  Verdensdelen (prisens +5, nyhedernes modtagere 0x9304f0) = staff_comp.dat-postens verdensdel (Afrika 0, Europa 2, Oceanien 4, Sydamerika 5). */
const intlDef = (nation: string, slot: number, n: string, rep: [number, number]): CmAwDef => {
  const id = awardIdOf(n);
  return { id, kind: 'year', tier: 1, rep, nation, slot, cont: AWARDS[id]?.[3] ?? -1 };
};
export const INTERNATIONAL_AWARDS: CmAwDef[] = [
  intlDef('International', 0, 'FIFA World Player of the Year', [9000, 8000]), intlDef('International', 1, 'World Footballer of the Year', [9000, 8000]),
  intlDef('International', 2, 'African Footballer of the Year', [7000, 5250]), intlDef('International', 3, 'European Footballer of the Year', [9000, 8000]),
  intlDef('International', 4, 'South American Footballer of the Year', [7000, 6000]), intlDef('International', 5, 'oceania player of the year', [5000, 3000]),
];
export const EUROPEAN_AWARDS: CmAwDef[] = ['Goalkeeper', 'Defender', 'Midfielder', 'Striker'].map((x, i) => intlDef('European', i, `European ${x} of the Year`, [8000, 7000]));
/** turneringens korte navn (club_comp.dat +0x38) – Awards-skærmens titel "{competition} Awards" (0x414d67) */
export const cmCompShort = (n: string) => RAW.short[n] ?? n;
/** prisens definition (landet og pladsen) ud fra staff_comp-id'et */
export function cmAwardDef(id: number): CmAwDef | undefined {
  for (const defs of [...Object.values(NATION_AWARDS), INTERNATIONAL_AWARDS, EUROPEAN_AWARDS]) { const d = defs.find((x) => x.id === id); if (d) return d; }
  return undefined;
}

// ---------------------------------------------------------------- spillets lande og turneringer

const NAT_CACHE = new WeakMap<GameState, Map<string, number>>();
/** nationens indeks i spillet (nation.dat-navnet) */
export function natIdx(g: GameState, name: string): number {
  let m = NAT_CACHE.get(g);
  if (!m) { m = new Map(g.nations.map((n, i) => [n.name, i] as [string, number]).reverse()); NAT_CACHE.set(g, m); }
  return m.get(name) ?? -1;
}
/** nation +0x11c: landet er indlæst (Select League(s) – g.activeNations; ældre spil: landet har en spilbar liga) */
function nationLoaded(g: GameState, n: number): boolean {
  if (n < 0) return false;
  if (g.activeNations?.length) return g.activeNations.includes(n);
  return Object.values(g.comps).some((x) => x.type === 'league' && g.leagues[x.id]?.nation === n && !g.leagues[x.id]?.hidden);
}
/** landene med et NationAwards-objekt i dette spil (AWARD_MANAGER 0x4135b0) */
export function cmAwardNations(g: GameState): string[] {
  return Object.keys(RAW.nations).filter((n) => nationLoaded(g, natIdx(g, n)));
}
/** turneringen har en pris i et indlæst land (0x414ac0) – turneringsskærmens Awards */
export const compHasAwards = (g: GameState, comp: string) => cmAwardNations(g).some((n) => NATION_AWARDS[n].some((x) => x.id >= 0 && compOf(g, x.comp) === comp));
const COMP_CACHE = new WeakMap<GameState, Map<string, string | null>>();
/** turneringens id i spillet ud fra nøglens navne – kun en turnering, der spilles ([0xadadfc][id] ≠ 0: ikke en skjult liga) */
export function compOf(g: GameState, n: Name | undefined): string | undefined {
  if (!n) return undefined;
  let m = COMP_CACHE.get(g);
  if (!m) { m = new Map(); COMP_CACHE.set(g, m); }
  const key = names(n).join('|');
  if (!m.has(key)) {
    let found: string | null = null;
    for (const x of names(n)) {
      const c = Object.values(g.comps).find((c) => lc(c.name) === lc(x) && !g.leagues[c.id]?.hidden);
      if (c) { found = c.id; break; }
    }
    m.set(key, found);
  }
  return m.get(key) ?? undefined;
}
const keyNation = (g: GameState, v: unknown) => (typeof v === 'string' ? natIdx(g, v) : -1);

// ---------------------------------------------------------------- tilstanden

/** `o` = posternes rækkefølge i MONTH_RATINGS-arrayet (0x767fa0 tilføjer bagest; 0x768130 sorterer det på stedet) – ældre gem uden: spiller-id */
type MR = { y: number; m: number; r: Record<number, [string, number, number, number]>; o?: number[] };
/** YEAR_RATINGS-posten (0x15 bytes): [spiller, nationalitet, +8, +0xa, +0xc, kampe +0xe, mål +0xf, assists +0x11, kort +0x13] */
export type YrEntry = [number, number, number, number, number, number, number, number, number];
/** en vinder: spiller-id (eller staff-id for en manager / −1 for menneskets klub), klubben og værdien (snit/point) */
export interface CmAwPlace { id: number; mgr?: boolean; club: number; name: string; v?: number }
export interface CmAwWin {
  a: number;            // staff_comp-id
  y: number;            // sæsonens startår
  m?: number;           // måned 1..12 (månedens priser)
  d: string;            // afgjort
  w: CmAwPlace[];
  /** holdpriserne: [spiller, klub, pladsmaske] */
  team?: [number, number, number][];
}
export interface CmAwState {
  /** (spil fra før 18/11-2026) Englands MONTH_RATINGS – flyttes til mrN.England */
  mr?: MR;
  /** MONTH_RATINGS pr. land: måned/år og [division, sum, kampe, alder] pr. spiller */
  mrN?: Record<string, MR>;
  /** Comp_Stats pr. liga: [kampe, indskiftninger, karaktersum, mål, klub, mål imod, kampens spiller] pr. spiller */
  cs: Record<string, Record<number, number[]>>;
  /** Staff_Records' managerpost pr. manager-nøgle: [+0xce månedens, +0xba sæsonens, +0x8e kampe] */
  mg: Record<string, [number, number, number]>;
  mgM: string;
  won: CmAwWin[];
  /** Team of the Week: ligakampenes poster [spiller, karakter, dato, klub, indskifter (1/0), kamp-id, startmaske] pr. liga (0x769c70 læser
   *  Match_Stats' kampposter; ældre spil har kun de tre første). Startmasken (kun startere fra gittermotoren) = kamppostens +0x35 + 2·række */
  wk?: Record<string, [number, number, string, number?, number?, number?, number?][]>;
  /** TEAM-prisens +0x1d (0x8aff00): datoen, ugens hold sidst blev regnet for, pr. pris-id */
  wkD?: Record<number, string>;
  /** YEAR_RATINGS: s = AWARD_MANAGER +0xc (udvalgte lande), r = +0x10 (omdømme > 2000) */
  yr?: { s: YrEntry[]; r: YrEntry[] };
  /** FIFA World Player-prisens AWARD_SHORTLIST (YEAR_AWARD +0x1f, 0x417440): [spiller, klub, værdi (f32)] i listens rækkefølge (navnesorteret
   *  0x418340) – fyldt 6/5 (0x4178a0), stemt om og tømt 6/6 (0x417c50/0x418320) */
  fifa?: [number, number, number][];
}

// (MODERN_PARITY 12) 2026/27 i ægte tilstand: nye spil får prisernes tilstand ved spilstarten (cmAwNewGame) – ældre 2026-spil og udvidet tilstand
// beholder spillets egne priser (awards.ts)
export function cmAwOn(g: GameState): boolean {
  return (cmActive(g) || (cmLogic(g) && !!g.cmAw)) && !g.draft;
}

/** (2026/27) spilstarten: AWARD_MANAGER 0x413180 og databasens tidligere vindere (world-cm.json `awHist`) for prisskærmens priser */
export function cmAwNewGame(g: GameState, hist: Record<number, [number, (string | null)[]][]> | undefined): void {
  if (g.draft) return;
  st(g);
  const ids = [...Object.values(NATION_AWARDS).flat().map((d) => d.id), ...INTL_AWARDS].filter((x) => x >= 0);
  g.cmAwHist = Object.fromEntries(ids.filter((x) => hist?.[x]).map((x) => [x, hist![x]]));
}

function st(g: GameState): CmAwState {
  const s = (g.cmAw ??= { mrN: {}, cs: {}, mg: {}, mgM: g.date.slice(0, 7), won: [] });
  if (!s.mrN) { s.mrN = s.mr ? { England: s.mr } : {}; delete s.mr; }
  return s;
}
const newMR = (g: GameState): MR => ({ y: +g.date.slice(0, 4), m: month(g.date), r: {}, o: [] });

/** de engelske ligaer (tier 1..4) i spillet */
export function englandLeagues(g: GameState): string[] {
  const out: string[] = [];
  for (const d of ENGLAND_AWARDS) if (d.kind === 'week') { const c = compOf(g, d.comp); if (c) out[d.tier - 1] = c; }
  return out;
}

/** managerens nøgle: databasens staff-id, menneskets klub som "h<klub>" */
function mgrKey(g: GameState, club: number): string | null {
  const c = g.clubs[club];
  if (!c) return null;
  if (c.manager === -1) return `h${club}`;
  return c.manager > 0 && g.staff[c.manager] ? `s${c.manager}` : null;
}
function mgrJoined(g: GameState, club: number): string {
  const c = g.clubs[club];
  if (c?.manager === -1) return g.manager.cmJoined ?? g.cmStart ?? g.date;
  const s = c ? g.staff[c.manager] : undefined;
  const car = s?.career?.filter((x) => x.club === club && !x.to).at(-1);
  return car?.from ?? s?.cmJoined ?? g.cmStart ?? '2001-07-14';
}
function mgrName(g: GameState, club: number): string {
  const c = g.clubs[club];
  if (c?.manager === -1) return g.manager.name;
  const s = c ? g.staff[c.manager] : undefined;
  return s ? `${s.first} ${s.last}`.trim() : '?';
}
const pname = (p: Player) => `${p.first} ${p.last}`.trim();
/** den viste karakter (MATCH_PLAYER +0x1b = trunc((+0x35 + 500)/1000), 1..10) */
const shownRating = (r: number) => Math.max(1, Math.min(10, Math.floor(r + 0.5)));
const compRepOf = (g: GameState, comp: string) => g.cmCompRep?.[+(/^CM(\d+)$/.exec(comp)?.[1] ?? -1)] ?? 0;

/** turneringerne med landenes priser i dette spil: Comp_Stats (årets spiller/hold), Team of the Week, MONTH_RATINGS (landet → kun ligaer?) */
interface Scope { stats: Set<string>; week: Set<string>; mr: Map<number, { nation: string; leagueOnly: boolean }> }
const SCOPE_CACHE = new WeakMap<GameState, { key: string; v: Scope }>();
function scopeOf(g: GameState): Scope {
  const key = `${g.activeNations?.join(',') ?? ''}|${Object.keys(g.comps).length}`;
  const c = SCOPE_CACHE.get(g);
  if (c && c.key === key) return c.v;
  const v: Scope = { stats: new Set(), week: new Set(), mr: new Map() };
  for (const n of cmAwardNations(g)) {
    const raw = RAW.nations[n];
    for (const d of NATION_AWARDS[n]) {
      const comp = compOf(g, d.comp);
      if (!comp) continue;
      if (d.kind === 'week') v.week.add(comp);
      else if (d.kind === 'year' || d.kind === 'team') v.stats.add(comp);
    }
    if (raw.mon.some((x) => x[0] === 'MP' || x[0] === 'MB')) v.mr.set(natIdx(g, n), { nation: n, leagueOnly: raw.ml === 1 });
  }
  SCOPE_CACHE.set(g, { key, v });
  return v;
}

// ---------------------------------------------------------------- efter hver kamp

/** AWARD_MANAGER::process_fixture 0x4134c0 (MONTH_RATINGS 0x767ee0, YEAR_RATINGS 0x9315d0) + Comp_Stats for ligaerne + Staff_Records 0x868830 */
export function cmAwardsAfterMatch(g: GameState, f: Fixture, rep: MatchReport): void {
  if (!cmAwOn(g) || f.comp === 'FRIENDLY') return;
  const comp = g.comps[f.comp];
  if (!comp) return;
  const s = st(g);
  const sc = scopeOf(g);
  const league = comp.type === 'league';
  // NationAwards vtbl[2] for turneringens land (comp +0x5d): MONTH_RATINGS (0x5a96b0: kun ligaer)
  const mrn = comp.nation >= 0 ? sc.mr.get(comp.nation) : undefined;
  const mr = mrn && (league || !mrn.leagueOnly) ? (s.mrN![mrn.nation] ??= newMR(g)) : undefined;
  const cs = league && sc.stats.has(f.comp) ? (s.cs[f.comp] ??= {}) : null;
  const week = league && sc.week.has(f.comp);
  const [hs, as] = rep.stats;
  for (const line of rep.players) {
    const p = g.players[line.id];
    if (!p || p.virtual) continue;
    const r = shownRating(line.rating);
    if (mr) {
      const e = mr.r[p.id];
      if (e) { e[1] += r; e[2]++; }
      else { mr.r[p.id] = [g.clubs[p.club]?.league ?? '', r, 1, ageOn(p.dob, g.date)]; mr.o?.push(p.id); }
    }
    if (week && (!line.sub || line.minutes > 0)) {
      const e: [number, number, string, number?, number?, number?, number?] = [p.id, r, f.date, line.team === 0 ? f.home : f.away, line.sub ? 1 : 0, f.id];
      if (!line.sub && line.pm !== undefined) e.push(line.pm);                       // kamppostens +0x35 + 2·række (startmasken, 0x729ff0)
      ((s.wk ??= {})[f.comp] ??= []).push(e);
    }
    if (cs) {
      const c = (cs[p.id] ??= [0, 0, 0, 0, p.club, 0, 0]);
      const keeper = !line.sub && (p.pos[0] ?? 0) >= 15;
      c[0]++; if (line.sub) c[1]++; c[2] += r; c[3] += line.goals; c[4] = p.club;
      c[5] = (c[5] ?? 0) + (line.cmr ? line.cmr[0] : keeper ? (line.team === 0 ? as.goals : hs.goals) : 0);
      c[6] = (c[6] ?? 0) + (rep.mom === p.id ? 1 : 0);
    }
  }
  yearRatings(g, s, f, rep);
  // Staff_Records::record_match_result 0x868830
  const compRep = compRepOf(g, f.comp);
  for (const [club, opp, me, them] of [[f.home, f.away, hs, as], [f.away, f.home, as, hs]] as const) {
    const k = mgrKey(g, club);
    if (!k) continue;
    const rec = (s.mg[k] ??= [0, 0, 0]);
    rec[2]++;
    const res = me.goals > them.goals ? 900 : me.goals === them.goals ? 300 : 0;
    const x = 50 * (me.goals + me.onTarget) + 10 * (me.shots - me.onTarget) + 5 * me.corners;
    if (!(league && g.clubs[club]?.league === f.comp)) continue;                            // +0xce/+0xba: kun klubbens liga (+0xca/+0xb6 føres ikke)
    const imp = leagueMatchImportance(g, f, club);
    const pts = Math.trunc((imp * Math.trunc(clubRepMem(g, opp) / 1000) * compRep * (x + res) * 50) / 100000);
    rec[0] += pts; rec[1] += pts;
  }
}

/** ligaklassens +0x51 (konstruktøren efter 0x682200; ellers Comp-basen 0x48c580's 20): Argentine Premier 0x404250 / Second 0x406bf0 og
 *  J-League 1 0x662b30 15, Australian NSL 0x410e90, Brazilian National First 0x429850 / Second 0x42be40 og MLS (usa_mls) 10. Etaperne
 *  (League_stage 0x68b100, argument 16): den skotske split 0x7f2d90 og Holland 0x5f6720 20. */
const CLASS_51: Record<string, number> = { CM63: 15, CM64: 15, CM69: 15, CM151: 10, CM65: 10, CM79: 10, CM31: 10 };
/** ligaklasser, hvis vt+0x8c sætter +0xc5 ≠ 1/2 (Belgien, Brasilien 1/2 og Rusland 3; Polen, Portugal, Spanien og Tyrkiet 1/2 4 – resten 1):
 *  pointlighed med førstepladsen/zonen afgør ikke 0x68a4d0 der */
const C5_NOT12 = new Set(['CM0', 'CM1', 'CM2', 'CM3', 'CM65', 'CM79', 'CM176', 'CM177', 'CM133', 'CM134', 'CM46', 'CM47', 'CM49', 'CM50', 'CM52', 'CM53',
  'CM55', 'CM56', 'CM174']);
/** League::get_match_importance 0x68a3e0 (Comp vt+0x54 via 0x48e190, fixture +0x42 → etapen): trunc((+0x51 − 10)/4) + 10; klubbens række i
 *  tabellen (+0xb1) og skemaets rækker +0xa9 > 10: runde ≤ 3 (fixture +0x34 = runden − 1 < 3) → +1; ellers status +0x37 = 0xff → +1 og
 *  0x68a4d0 (kun i sidste og næstsidste runde: +0x11 ≥ +0xa9 − 1), der sætter 20, når førstepladsen (+0xd9 & 1, toppens status ≠ 5), en plads
 *  i oprykningszonen (+0xbe + +0xbf) eller over nedrykningszonen (+0xc0 + +0xc1) kan nås af den første uafgjorte række efter zonen
 *  (dens point + c2 ≥ klubbens). Returværdien (målforskellen ved +0xc5) bruges ikke af 0x868830. Tabellen er efter kampen (vt+4 0x6b60ad før
 *  0x6b6161), statusserne fra den seneste 0x684cd0 (cmBoardGame.ts updateTablePositions). */
function leagueMatchImportance(g: GameState, f: Fixture, club: number): number {
  const comp = g.comps[f.comp];
  const b51 = f.stage ? 20 : CLASS_51[f.comp] ?? 20;
  let imp = Math.trunc((b51 - 10) / 4) + 10;
  if (!comp) return imp;
  const rows = f.stage ? sortTable((comp.groups?.[f.stage] ?? []).slice()) : leagueRows(comp);
  const n = rows.length;
  const me = rows.findIndex((r) => r.club === club);
  if (me < 0) return imp;
  const rules = g.customRules?.[f.comp] ?? rulesFor(f.comp, comp.clubs.length);
  const a9 = f.stage ? (n - 1) * (rules.split?.rounds ?? 1) : (n - 1) * (rules.rounds ?? 2);
  if (a9 <= 10) return imp;
  if (f.round - 1 < 3) return imp + 1;
  const status = (i: number) => g.cmBoard?.lt?.[rows[i].club]?.[2] ?? 0xff;
  if (status(me) !== 0xff) return imp;
  imp++;
  // 0x68a4d0
  const r = rows[me], c2 = 3;
  if (r.p < a9 - 1) return imp;
  const L = cmLeagueInfo(g, f.comp);
  if (!L) return imp;
  const d9 = CM_LEAGUE_FLAGS[f.comp] ?? 3;
  const be = L.promo, bf = L.playoff, c0 = 0, c1 = L.relegation;
  const c5stop = !C5_NOT12.has(f.comp);   // +0xc5 = 1/2: pointlighed → returværdien (målforskellen), 0x68a4d0 slutter
  if ((d9 & 1) && status(0) !== 5) {
    if (me > 0) {
      if (r.pts + c2 > rows[0].pts) return imp;
      if (r.pts + c2 === rows[0].pts && c5stop) return imp;
    } else if (n > 1) {
      return rows[1].pts + c2 >= r.pts ? 20 : imp;
    }
  }
  if (be !== 0 || bf !== 0) {
    const z = be + bf;
    if (me < z) {
      for (let i = z; i < n; i++) if (status(i) === 0xff) return rows[i].pts + c2 >= r.pts ? 20 : imp;
    } else {
      for (let i = 0; i < z; i++) if (status(i) === 0xff && (r.pts + c2 > rows[i].pts || (r.pts + c2 === rows[i].pts && c5stop))) return imp;
    }
  }
  if (c1 === 0 && c0 === 0) return imp;
  const top = n - (c0 + c1);
  if (me >= top) return imp;
  for (let i = top; i < n; i++) if (status(i) === 0xff) return rows[i].pts + c2 >= r.pts ? 20 : imp;
  return imp;
}

/** 0x414b40: de udvalgte lande – en dansk, fransk eller svensk spiller, eller en kamp i en belgisk, fransk, hollandsk eller svensk turnering */
function selectedNations(g: GameState, p: Player, compNation: number): boolean {
  const is = (v: number, n: string) => v >= 0 && v === natIdx(g, n);
  return is(p.nation, 'Denmark') || is(compNation, 'Belgium') || is(p.nation, 'France') || is(compNation, 'France') || is(compNation, 'Holland')
    || is(p.nation, 'Sweden') || is(compNation, 'Sweden');
}

const YR_IDX = new WeakMap<YrEntry[], Map<number, YrEntry>>();
/** YEAR_RATINGS::record 0x9315d0/0x931690 for begge hold: startopstillingen (de 11 første), ikke genererede spillere */
function yearRatings(g: GameState, s: CmAwState, f: Fixture, rep: MatchReport): void {
  const comp = g.comps[f.comp];
  const yr = (s.yr ??= { s: [], r: [] });
  const lvl = compRepOf(g, f.comp);
  for (const line of rep.players) {
    if (line.sub) continue;
    const p = g.players[line.id];
    if (!p || p.virtual || p.regen) continue;
    const club = line.team === 0 ? f.home : f.away;
    const crep = clubRepMem(g, club);
    let c = Math.trunc((lvl * Math.trunc(crep / 1000)) / 20) + Math.trunc((crep - 5000) / 1700);
    c = c < 1 ? 1 : c > 20 ? 20 : c;
    const x = shownRating(line.rating) * c;
    // turneringens art (+0x42): 2 = Europa, ellers liga/pokal
    const add = comp.type === 'continental' ? [Math.trunc(x / 20), Math.trunc(x / 20), Math.trunc(x / 40)] : [Math.trunc(x / 20), Math.trunc(x / 60), Math.trunc(x / 80)];
    const cards = (line.cmr ? line.cmr[7] + 2 * line.cmr[8] : line.yellow + (line.red ? 2 : 0));
    const put = (list: YrEntry[]) => {
      let idx = YR_IDX.get(list);
      if (!idx) { idx = new Map(list.map((q) => [q[0], q])); YR_IDX.set(list, idx); }
      let e = idx.get(p.id);
      if (!e) { e = [p.id, p.nation, 0, 0, 0, 0, 0, 0, 0]; list.push(e); idx.set(p.id, e); }
      e[2] += add[0]; e[3] += add[1]; e[4] += add[2]; e[5]++; e[6] += line.goals; e[7] += line.assists; e[8] += cards;
    };
    if (curRep(p) > 2000) put(yr.r);                                                   // 0x414b20
    if (selectedNations(g, p, comp.nation)) put(yr.s);                                 // 0x414b40
  }
}

// ---------------------------------------------------------------- dagligt

const doyOf = (iso: string) => Math.round((Date.parse(iso + 'T00:00:00Z') - Date.UTC(+iso.slice(0, 4), 0, 1)) / 86400000);

/** AWARD_MANAGER::process_date 0x413540 (kaldes ved dagens start; gårsdagen er originalens dag) */
export function cmAwardsDaily(g: GameState): void { drain(cmAwardsDailyGen(g)); }
/** (13/12) som generator: yield mellem landene og prisopkaldene (månedens priser 1/9-01: ~3 s i ét stræk) – samme rækkefølge og tal */
export function* cmAwardsDailyGen(g: GameState): DayGen {
  if (!cmAwOn(g)) return;
  const s = st(g);
  const y = addDays(g.date, -1);
  const yy = +y.slice(0, 4);
  for (const n of cmAwardNations(g)) {
    yield;
    const raw = RAW.nations[n];
    const defs = NATION_AWARDS[n];
    // vtbl[1] daily_update: Date-tjekkene
    for (const [d, m, wd, calls] of raw.days) if (cmDate(d, m, yy, wd) === y) for (const c of calls) { yield* yearCallGen(g, s, defs, c); yield; }
    // NationAwards::daily_update 0x768310: i morgen er en ny måned → on_month_change og MONTH_RATINGS::reset
    if (day(g.date) === 1) {
      const mr = s.mrN![n];
      if (raw.mon.length) yield* monthAwardsGen(g, s, n, defs, raw.mon, month(y), yy);
      if (mr) s.mrN![n] = newMR(g);
    }
  }
  yield* intlAwardsDailyGen(g, s, y);
  // Staff_Records::daily_update 0x86dda0: månedens point nulstilles ved en ny måned
  if (s.mgM !== g.date.slice(0, 7)) { for (const r of Object.values(s.mg)) r[0] = 0; s.mgM = g.date.slice(0, 7); }
  // YEAR_RATINGS::daily 0x931aa0: dagen i året = +0xc → tømmes (+0xc: 364, +0x10: Date(20, 5) = 170)
  if (s.yr) { const dy = doyOf(y); if (dy === 364) s.yr.s = []; if (dy === 170) s.yr.r = []; }
  // Team of the Week regnes ikke her: eneste kalder af update_team_of_the_week (NationAwards vtbl+0x10, England 0x579af0) er prisskærmen
  // 0x414c20 @0x415300 – cmTeamOfWeekView. Posterne ældre end 0x769c70's grænse (i dag − 100 dage, en uge mere for ugedagen) ryddes.
  if (s.wk) { const old = addDays(g.date, -110); for (const k of Object.keys(s.wk)) s.wk[k] = s.wk[k].filter((e) => e[2] >= old); }
}

/** Ved landets sæsonskifte: Comp_Stats og Team of the Week-kampene for turneringerne og managernes sæsonpoint (end_season_for_nation 0x86d6e0) */
export function cmAwardsRollover(g: GameState, inComp?: (id: string) => boolean, inClub?: (cid: number) => boolean): void {
  if (!cmAwOn(g) || !g.cmAw) return;
  const s = g.cmAw;
  for (const id of Object.keys(s.cs)) if (!inComp || inComp(id)) delete s.cs[id];
  if (s.wk) for (const id of Object.keys(s.wk)) if (!inComp || inComp(id)) delete s.wk[id];
  const inScope = (k: string) => {
    if (!inClub) return true;
    if (k.startsWith('h')) return inClub(+k.slice(1));
    const sid = +k.slice(1);
    const club = Object.values(g.clubs).find((c) => c.manager === sid);
    return club ? inClub(club.id) : true;
  };
  for (const [k, r] of Object.entries(s.mg)) if (inScope(k)) { r[1] = 0; r[2] = 0; }
  if (s.won.length > 1500) s.won = s.won.slice(-1500);
}

const seasonOfDate = (d: string) => (month(d) >= 7 ? +d.slice(0, 4) : +d.slice(0, 4) - 1);

/** de årlige kald under et Date-tjek (vtbl[1]) */
function* yearCallGen(g: GameState, s: CmAwState, defs: CmAwDef[], c: Call): DayGen {
  const [op] = c;
  const nat = (v: unknown) => keyNation(g, v);
  if (op === 'P') {
    const [, comp, slot, maxAge, posmask, stat, f7, f8, f9, f10] = c as [string, Name, number, number, number, number, unknown, unknown, unknown, unknown];
    const cid = compOf(g, comp);
    if (cid) yield* yearPlayerAwardGen(g, s, cid, defs[slot], maxAge, posmask, stat, [nat(f7), nat(f8), nat(f9), nat(f10)]);
  } else if (op === 'T') {
    const cid = compOf(g, c[1] as Name);
    if (cid) yield* teamOfSeasonGen(g, s, cid, defs[c[2] as number]);
  } else if (op === 'MY') {
    const cid = compOf(g, c[1] as Name);
    if (cid) yield* managerOfYearGen(g, s, cid, defs[c[2] as number]);
  } else if (op === 'N') {
    const [, slot, a, b, cc, d, maxAge, posmask, stat] = c as [string, number, unknown, unknown, unknown, unknown, number, number, number];
    yield* nationPlayerAwardGen(g, defs[slot], [nat(a), nat(b), nat(cc), nat(d)], maxAge, posmask, stat);
  } else if (op === 'R') {
    const [, slot, obj, a4, a5, a6, a7, a8, mode, maxAge] = c as [string, number, number, unknown, unknown, unknown, unknown, unknown, number, number];
    yield* ratingsAwardGen(g, s, defs[slot], obj === 0x10 ? 'r' : 's', [nat(a4), nat(a5), nat(a6), nat(a7)], typeof a8 === 'string' || Array.isArray(a8) ? compOf(g, a8 as Name) ?? null : undefined, mode, maxAge);
  }
}

/** vtbl[3] on_month_change: månedens manager (0x86f950 → 0x7671c0) og spiller (0x767150 / 0x768130 → 0x7671c0) */
function* monthAwardsGen(g: GameState, s: CmAwState, nation: string, defs: CmAwDef[], calls: Call[], m: number, yr: number): DayGen {
  const mr = s.mrN![nation];
  for (const c of calls) {
    yield;
    if (c[0] === 'MM') {
      // Staff_Records::find_manager_of_the_month 0x86f950
      const comp = compOf(g, c[1] as Name);
      const def = defs[c[2] as number];
      if (!comp || !inWindow(def, m)) continue;
      const cands = leagueRows(g.comps[comp]).map((r) => { const k = mgrKey(g, r.club); return { club: r.club, ok: !!k, joined: k ? mgrJoined(g, r.club) : '', pts: k ? s.mg[k]?.[0] ?? 0 : 0 }; });
      const { club: bestClub, pts: best } = pickManagerOfMonth(cands, addDays(g.date, -1 - 14));
      if (bestClub) yield* awardGen(g, def, comp, [{ id: g.clubs[bestClub].manager, mgr: true, club: bestClub, name: mgrName(g, bestClub), v: best }], m, yr);
    } else if (c[0] === 'MP' || c[0] === 'MB') {
      // 0x767150(MONTH_RATINGS, maxAlder): prisens turnering (+9) → 0x768130, klubben = spillerens; 0x768130 + 0x7671c0(staff, 0, …) med klub 0
      const def = defs[(c[0] === 'MP' ? c[1] : c[2]) as number];
      const comp = compOf(g, c[0] === 'MP' ? def.comp : (c[1] as Name));
      if (!comp || !mr || !inWindow(def, m)) continue;
      const pid = bestRated(g, { mr }, comp, (c[0] === 'MP' ? c[2] : c[3]) as number);
      const p = pid ? g.players[pid] : undefined;
      if (p) yield* awardGen(g, def, comp, [{ id: p.id, club: c[0] === 'MP' ? p.club : 0, name: pname(p), v: mr.r[p.id][1] / mr.r[p.id][2] }], m, yr);
    }
  }
}
/** Staff_Records::find_manager_of_the_month 0x86f950: ligaens rækker i rækkefølge (+0xb1), klubbens manager (+0xcf) med klub (+0x39),
 *  ankommet (+0x3e/+0x40) senest i dag − 2 uger (0x54cab0(2)), Staff_Records +0xce (månedens point) > bedste hidtil (første ved lige) */
export function pickManagerOfMonth(cands: { club: number; ok: boolean; joined: string; pts: number }[], twoWeeksAgo: string): { club: number; pts: number } {
  let pts = 0, club = 0;
  for (const c of cands) if (c.ok && c.joined <= twoWeeksAgo && c.pts > pts) { pts = c.pts; club = c.club; }
  return { club, pts };
}
/** MONTH_AWARD 0x766e10: pladserne fra (fra-måned, år) til (til-måned, år) – kun månederne i vinduet har en plads (0x7671c0) */
function inWindow(def: CmAwDef, m: number): boolean {
  const [a, b] = def.months ?? [7, 4];
  const i = m - 1;
  return a <= b ? i >= a && i <= b : i >= a || i <= b;
}

/** MONTH_RATINGS::find_best_player 0x768130 */
export function bestRated(g: GameState, s: { mr?: MR }, comp: string, maxAge: number): number {
  const mr = s.mr;
  if (!mr) return 0;
  const order = mr.o ??= Object.keys(mr.r).map(Number);
  const rows = order.map((pid) => ({ pid, e: mr.r[pid] }));
  // qsort(array, n, 0xc, 0x768200) på selve arrayet: a < 3 kampe → b ≥ 3 ? 1 : 0; b < 3 → −1; ellers snittet (x87 fidiv) faldende, lige = 0
  // (msvcQsort – lige poster bliver, hvor qsort efterlader dem; den næste pris samme dag sorterer den nye rækkefølge)
  msvcQsort(rows, (a, b) => {
    if (a.e[2] < 3) return b.e[2] >= 3 ? 1 : 0;
    if (b.e[2] < 3) return -1;
    const x = a.e[1] * b.e[2], y = b.e[1] * a.e[2];   // sum/kampe – krydsprodukt: sum < 2^15, kampe < 2^7, eksakt som x87
    return x > y ? -1 : x < y ? 1 : 0;
  });
  for (let i = 0; i < rows.length; i++) order[i] = rows[i].pid;
  let older = 0;
  for (let min = 3; min >= 0; min--) {
    for (const { pid, e } of rows) {
      if (comp && e[0] !== comp) continue;
      if (e[2] < min) continue;
      if (maxAge >= 0) { if (e[3] > maxAge) { older++; continue; } if (older < 3) continue; }
      const p = g.players[pid];
      if (comp && (!p || g.clubs[p.club]?.league !== comp)) continue;
      return pid;
    }
  }
  return 0;
}

/** Comp_Stats' sorterede tabel 0x4a4dc0 (værdien 0x4a3250): 0x11 snit for spillere med kampe ≥ ½ af klubbens, 2 mål, 12 kampens spiller,
 *  18 mål imod pr. kamp; sorteret 0x4ad250 (18 stigende, ellers faldende); nul bagest tages ud. Rækkefølgen ved lige værdi er *estimeret*
 *  (spiller-id): 0x4a4dc0 sorterer Comp_Stats' array på stedet og kun ved skift af statistik (+0x25) – arrayets rækkefølge har spillet ikke */
function statTable(g: GameState, s: CmAwState, comp: string, stat: number) {
  const played = new Map(leagueRows(g.comps[comp]).map((r) => [r.club, r.p]));
  const out: { pid: number; v: number; starts: number; apps: number }[] = [];
  for (const [pid, c] of Object.entries(s.cs[comp] ?? {})) {
    let v = 0;
    if (stat === 0x11) { const team = played.get(c[4]) ?? 0; v = c[0] === 0 || team * 0.5 > c[0] ? 0 : c[2] / c[0]; }
    else if (stat === 2) v = c[3];
    else if (stat === 12) v = c[6] ?? 0;
    else if (stat === 18) v = c[0] ? (c[5] ?? 0) / c[0] : 0;
    out.push({ pid: +pid, v, starts: c[0] - c[1], apps: c[0] });
  }
  out.sort(stat === 18 ? (a, b) => a.v - b.v || a.pid - b.pid : (a, b) => b.v - a.v || a.pid - b.pid);
  while (out.length && out[out.length - 1].v === 0) out.pop();
  return out;
}
/** ligaens kampe pr. hold (comp +0x3e − 1) · +0x3c (dobbelt turnering) */
const leagueGames = (g: GameState, comp: string) => Math.max(0, (g.comps[comp]?.clubs.length ?? 0) - 1) * 2;

/** filtrene i 0x768cf0 (+0x2ac … +0x2b8): nationalitet =, klubland =, nationalitet ≠, klubland = og nationalitet = */
function passFilters(g: GameState, p: Player, f: number[]): boolean {
  const cn = g.clubs[p.club]?.nation ?? -1;
  if (f[0] >= 0 && p.nation !== f[0]) return false;
  if (f[1] >= 0 && cn !== f[1]) return false;
  if (f[2] >= 0 && p.nation === f[2]) return false;
  if (f[3] >= 0 && (cn !== f[3] || p.nation !== f[3])) return false;
  return true;
}

/** 0x768cf0 nation_awards_award_player_of_year */
function* yearPlayerAwardGen(g: GameState, s: CmAwState, comp: string, def: CmAwDef, maxAge: number, posmask: number, stat: number, filt: number[]): DayGen {
  const games = leagueGames(g, comp);
  const table = statTable(g, s, comp, stat);
  const picked: number[] = [];
  let older = 0;
  for (let f = Math.fround(stat === 2 || stat === 4 || stat === 5 ? 0.1 : 0.66); f > 0 && picked.length < 3; f = Math.fround(f - 0.1)) {
    const min = Math.trunc(games * f);
    for (const r of table) {
      const p = g.players[r.pid];
      if (!p || picked.includes(p.id) || r.starts < min) continue;
      if (posmask !== 0 && !(posGroup(p) & posmask & 0xffff)) continue;
      if (!passFilters(g, p, filt)) continue;
      if (maxAge >= 0) { if (ageOn(p.dob, g.date) > maxAge) { older++; continue; } if (older < 3) continue; }
      picked.push(p.id);
      if (picked.length === 3) break;
    }
  }
  if (picked.length < 3) return;
  yield* awardGen(g, def, '', picked.map((pid) => { const p = g.players[pid]; return { id: pid, club: p.club, name: pname(p), v: table.find((r) => r.pid === pid)!.v }; }));
}

/** 0x769380 (landets spiller af PlayerStats): klubland =, nationalitet =, nationalitet ≠, nationalitet = eller klubland = */
function* nationPlayerAwardGen(g: GameState, def: CmAwDef, filt: number[], maxAge: number, posmask: number, stat: number): DayGen {
  const cat = stat === 2 ? 2 : 6;
  const rows: { p: Player; v: number; apps: number }[] = [];
  for (const p of Object.values(g.players)) {
    if (p.virtual || p.regen) continue;
    const club = p.club ? g.clubs[p.club] : undefined;
    // klubbens division skal spilles ([0xadadfc][+0x57] ≠ 0); uden klub tjekkes intet
    if (club && (!g.comps[club.league] || g.leagues[club.league]?.hidden)) continue;
    const cn = club?.nation ?? -1;
    if (filt[0] >= 0 && (!club || cn !== filt[0])) continue;
    if (filt[1] >= 0 && p.nation !== filt[1]) continue;
    if (filt[2] >= 0 && p.nation === filt[2]) continue;
    if (filt[3] >= 0 && p.nation !== filt[3] && (!club || cn !== filt[3])) continue;
    let v = Math.fround(statAvg(p, cat, stat, 6.5));
    if (stat === 2 && v === 0) continue;
    const apps = Math.trunc(statAvg(p, cat, 1, 6.5));
    if (stat === 3) v = apps > 0 ? Math.fround(v / apps) : 0;
    if (stat !== 2) {
      const x = club && g.comps[club.league] ? Math.trunc((Math.trunc(clubRepMem(g, club.id) / 500) + 4 * compRepOf(g, club.league)) / 5) : 1;
      v = Math.fround(v * Math.trunc(x / 2));
    }
    rows.push({ p, v, apps });
  }
  rows.sort(stat === 3 ? (a, b) => a.v - b.v || a.p.id - b.p.id : (a, b) => b.v - a.v || a.p.id - b.p.id);
  const picked: { p: Player; v: number }[] = [];
  let older = 0;
  for (let f = Math.fround(stat === 5 || stat === 2 ? 0.01 : 0.66); f > 0 && picked.length < 3; f = Math.fround(f - 0.1)) {
    const min = Math.trunc(f * 25);
    for (const r of rows) {
      if (posmask !== 0) {
        const m = posGroup(r.p);
        if (!(m & posmask & 0xffff)) continue;
        if (posmask === 4 && m & 2) continue;
      }
      if (picked.some((x) => x.p === r.p) || r.apps < min) continue;
      if (maxAge >= 0) { if (ageOn(r.p.dob, g.date) > maxAge) { older++; continue; } if (older < 3) continue; }
      picked.push(r);
      if (picked.length === 3) break;
    }
  }
  if (picked.length < 3) return;
  yield* awardGen(g, def, '', picked.map(({ p, v }) => ({ id: p.id, club: p.club, name: pname(p), v })));
}

/** 0x7683c0 + YEAR_RATINGS::collect 0x931ae0: tre vindere af årets karakterer (landenes priser har ingen shortlist; FIFA-prisens se fifaShortlist) */
function* ratingsAwardGen(g: GameState, s: CmAwState, def: CmAwDef, obj: 's' | 'r', filt: number[], division: string | null | undefined, mode: number, maxAge: number): DayGen {
  const picked = collectRatings(g, s, obj, filt, division, mode, maxAge, 3);
  if (!picked) return;
  yield* awardGen(g, def, '', picked.map((e) => { const p = g.players[e[0]]; return { id: e[0], club: p?.club ?? 0, name: p ? pname(p) : '?' }; }));
}
/** YEAR_RATINGS::collect 0x931ae0(ud, n, …): de n første efter sorteringen med mindst 25 kampe (−5 ad gangen, til n er fundet); null = færre end n */
function collectRatings(g: GameState, s: CmAwState, obj: 's' | 'r', filt: number[], division: string | null | undefined, mode: number, maxAge: number, n: number): YrEntry[] | null {
  // qsort(+0xc/+0x10, n, 0x15, 0x931f90…) på selve listen (0x931b83) – lige poster bliver, hvor qsort efterlader dem
  const sorted = s.yr?.[obj] ?? [];
  msvcQsort(sorted, (a, b) => yrCompare(g, a, b, mode));
  let min = (+addDays(g.date, -1).slice(0, 4) === 2001 && obj === 's') ? 15 : 25;
  const picked: YrEntry[] = [];
  for (; min > 0 && picked.length < n; min -= 5) {
    for (const e of sorted) {
      if (picked.length >= n) break;
      if (((e[5] << 24) >> 24) < min || picked.includes(e)) continue;
      const p = g.players[e[0]];
      const cn = p && p.club ? g.clubs[p.club]?.nation ?? -1 : -1;
      if (filt[0] >= 0 && e[1] !== filt[0]) continue;
      if (filt[1] >= 0 && cn !== filt[1]) continue;
      if (filt[2] >= 0 && e[1] === filt[2]) continue;
      if (filt[3] >= 0 && (cn !== filt[3] || e[1] !== filt[3])) continue;
      if (maxAge >= 0 && p && ageOn(p.dob, g.date) > maxAge) continue;
      if (division !== undefined && (!p || g.clubs[p.club]?.league !== division)) continue;
      picked.push(e);
    }
  }
  return picked.length < n ? null : picked;
}
/** YEAR_RATINGS' sortering 0x931f90 / 0x9320e0 / 0x932230 / 0x9323b0 / 0x932500 / 0x932590 (højeste først; < 3 kampe bagest) */
function yrCompare(g: GameState, a: YrEntry, b: YrEntry, mode: number): number {
  if (((a[5] << 24) >> 24) < 3) return ((b[5] << 24) >> 24) >= 3 ? 1 : 0;   // byte +0xe (signed)
  if (((b[5] << 24) >> 24) < 3) return -1;
  const x = yrScore(g, a, mode), y = yrScore(g, b, mode);
  return x > y ? -1 : x < y ? 1 : 0;                                       // lige = 0 (0x9320cd)
}
function yrScore(g: GameState, e: YrEntry, mode: number): number {
  const f32 = Math.fround;
  const p = g.players[e[0]];
  const [, , w8, wa, wc, n, wf, w11, w13] = e;
  const posMul = (v: number) => (!p ? v : (p.pos[6] ?? 0) > 14 ? f32(v * f32(1.2)) : (p.pos[5] ?? 0) > 14 ? f32(v * f32(1.05)) : v);
  const ca = p?.ca ?? 0;
  if (mode <= 2) {
    const S = mode === 0 ? 2 * w8 + wa + wc + wf : mode === 1 ? 2 * wa + w8 + wc + wf : 2 * wc + wa + w8 + wf;
    let v = posMul(S / n + 2 * (n * 0.02));
    if (mode === 2 && p) v = f32(f32(v * ca) * f32(0.00625));
    return v;
  }
  if (mode === 4) return w13 / n;
  const S = 5 * wf + 3 * w11 + wc;
  let v = S / n;
  if (mode === 3) {
    if (p?.club && g.clubs[p.club]) v = f32(f32(v * clubRepMem(g, p.club)) * f32(0.0002));
    if (p) v = f32(f32(v * ca) * f32(0.02));
    return v;
  }
  // mode 5: (omdømme · 0,0002 + 4) og halveret, hvis Determination, Loyalty eller Sportsmanship (staff +0x58/+0x59/+0x5c) er under 10
  if (p) v = v * (curRep(p) * f32(0.0002) + 4);
  const at = (k: string) => (p ? Math.round(p.attrs[ATTRS.indexOf(k as never)] || 10) : 10);
  if (p && (at('determination') < 10 || at('loyalty') < 10 || at('sportsmanship') < 10)) v = f32(v * f32(0.5));
  return v;
}

/** InternationalAwards::daily_update 0x632e20 og EuropeanAwards::daily_update 0x5836a0 (begge intet i år 2001: [dato +2] = 0x7d1):
 *   Date(6, 4) 0x7683c0(FIFA World Player, +0x10, mode 2) – prisen har en afstemning (AWARD_SHORTLIST 0x4178a0/0x417a20, 0x1c "invited to vote");
 *   Date(6, 5) 0x768b20(FIFA World Player – afstemningens tre første 0x417c50) og 0x7683c0(World Footballer, +0x10, alle −1, mode 3, alder −1);
 *   Date(16, 5) 0x768720(pris, +0x10, verdensdel, posmaske 0, mode 1) for Afrika/Europa/Sydamerika/Oceanien og EuropeanAwards
 *   0x768720(pris, +0x10, Europa, posmaske 1/6/0x38/0x40, mode 1, liste) – listen 0x68d020 udelukker de forrige prisers vindere (0x68d0d0).
 *   FIFA World Player: shortlisten 6/5 (fifaShortlist) og afstemningen 6/6 (fifaVote). */
function* intlAwardsDailyGen(g: GameState, s: CmAwState, y: string): DayGen {
  if (+y.slice(0, 4) === 2001) return;
  const md = y.slice(5);
  if (md === '05-06') fifaShortlist(g, s, INTERNATIONAL_AWARDS[0]);
  if (md === '06-06') yield* fifaVoteGen(g, s, INTERNATIONAL_AWARDS[0], y);
  if (md === '06-06') yield* ratingsAwardGen(g, s, INTERNATIONAL_AWARDS[1], 'r', [-1, -1, -1, -1], undefined, 3, -1);
  if (md !== '06-16') return;
  for (const i of [2, 3, 4, 5]) yield* continentAwardGen(g, s, INTERNATIONAL_AWARDS[i], 0, 1);
  const excl = new Set<number>();
  for (const [i, pm] of [1, 6, 0x38, 0x40].entries()) yield* continentAwardGen(g, s, EUROPEAN_AWARDS[i], pm, 1, excl);
}

/** 0x7683c0 med shortlist (YEAR_AWARD +0x1f ≠ 0 – kun FIFA World Player: AWARD_SHORTLIST-parametrene 0x632bd4 tilstand 5, −1/−1/−1, plads 10):
 *  0x931ae0(ud, 10, +0x10, −1 ×5, sortering 2, −1) – færre end 10 → intet (listen urørt); ellers 0x418320 (tøm) og 0x4178a0(spiller, klub +0x39,
 *  +0xc / kampe +0xe som f32 – sorteringsargumentet 2 vælger feltet) for hver; 0x417a20 sorterer listen efter navnet (0x418340: 0x53dba0 tilstand 4
 *  "Efternavn, F" / kaldenavnet, 0x90c1d0) og sender 0x1c "invited to vote" kun til menneskelige landstrænere (staff +0x24 ≠ 0 – ikke i spillet). */
function fifaShortlist(g: GameState, s: CmAwState, def: CmAwDef): void {
  if (def.id < 0) return;
  const c = collectRatings(g, s, 'r', [-1, -1, -1, -1], undefined, 2, -1, 10);
  if (!c) return;
  const list: [number, number, number][] = c.map((e) => [e[0], g.players[e[0]]?.club ?? 0, Math.fround(e[4] / ((e[5] << 24) >> 24))]);
  msvcQsort(list, (a, b) => nameCmp(nameKey4(g.players[a[0]]), nameKey4(g.players[b[0]])));
  s.fifa = list;
}
/** 0x53dba0(staff, …, 4): "Efternavn, F" (0x9b7408 "%s, %c"), ellers det navn, der findes (kaldenavnet +0xc: spillerne har kun first/last) */
const nameKey4 = (p: Player | undefined) => (!p ? '' : p.first && p.last ? `${p.last}, ${p.first[0]}` : p.last || p.first || '');
/** 0x90c1d0(a, b, 1, 0): tegn for tegn efter tegntabellen 0xaa2154 (store/små bogstaver ens) – her toLowerCase */
function nameCmp(a: string, b: string): number {
  const x = a.toLowerCase(), y = b.toLowerCase();
  return x < y ? -1 : x > y ? 1 : 0;
}
/** 0x768b20 → AWARD_SHORTLIST::vote 0x417c50(ud, 3): listen sorteres efter værdien (0x4183f0, højeste først; MSVC-qsort 0x945333), tilstand 5:
 *  [0xae2350] (landene) stemmer hver rand(i) 0x90cfc0 (i = 0, 1, … listens længde − 1, forfra; rand(0) = 0) → +1 stemme på den plads; derefter
 *  efter stemmerne (0x418420) og de tre første vinder (0x9302f0, nyheden til alle); listen tømmes (0x418320). Klubben = spillerens nu (+0x39). */
function* fifaVoteGen(g: GameState, s: CmAwState, def: CmAwDef, y: string): DayGen {
  const list = s.fifa;
  if (!list?.length || def.id < 0) return;
  delete s.fifa;
  const e = list.map(([pid, , v]) => ({ pid, v, n: 0 }));
  msvcQsort(e, (a, b) => (a.v > b.v ? -1 : b.v > a.v ? 1 : 0));
  const rand = cmRand(g.seed ?? 0, +y.replace(/-/g, ''), 0x417c50);
  let i = 0;
  for (let k = 0; k < g.nations.length; k++) {
    e[rand(i)].n++;
    if (++i >= e.length) i = 0;
  }
  msvcQsort(e, (a, b) => b.n - a.n);
  if (e.length < 3) return;
  yield* awardGen(g, def, '', e.slice(0, 3).map(({ pid }) => { const p = g.players[pid]; return { id: pid, club: p?.club ?? 0, name: p ? pname(p) : '?' }; }));
}

/** 0x768720 + YEAR_RATINGS::collect_candidates 0x931d50(ud, 3, verdensdel, posmaske, mode, liste): YEAR_RATINGS +0x10 sorteret efter mode (0x931f90..),
 *  mindst 25 kampe (−5 ad gangen, til 3 er fundet), nationalitetens verdensdel = prisens (Sydamerika [0x9cfa1c]: også klubbens land), posmasken
 *  0x5481a0 (kun med spillerpost), ikke på listen; de tre vindere kommer på listen (0x68d0d0) */
function* continentAwardGen(g: GameState, s: CmAwState, def: CmAwDef, posmask: number, mode: number, excl?: Set<number>): DayGen {
  if (def.id < 0) return;
  const cont = def.cont ?? -1;
  const sorted = s.yr?.r ?? [];
  msvcQsort(sorted, (a, b) => yrCompare(g, a, b, mode));                  // på stedet (0x931dd8)
  const picked: YrEntry[] = [];
  for (let min = 25; min > 0 && picked.length < 3; min -= 5) {
    for (const e of sorted) {
      if (picked.length >= 3) break;
      if (((e[5] << 24) >> 24) < min || picked.includes(e)) continue;
      const p = g.players[e[0]];
      if (cont !== -1) {
        if (cont === CONT_SA) { const c = p?.club ? g.clubs[p.club] : undefined; if (!c || contOfNation(g, c.nation) !== cont) continue; }
        if (e[1] > -1 && contOfNation(g, e[1]) !== cont) continue;
      }
      if (posmask && p && !(posGroup(p) & posmask & 0xffff)) continue;
      if (excl?.has(e[0])) continue;
      picked.push(e);
    }
  }
  if (picked.length < 3) return;
  for (const e of picked) excl?.add(e[0]);
  yield* awardGen(g, def, '', picked.map((e) => { const p = g.players[e[0]]; return { id: e[0], club: p?.club ?? 0, name: p ? pname(p) : '?' }; }));
}
/** continent.dat-id'erne (Afrika 0, Asien 1, Europa 2, Nord- og Mellemamerika 3, Oceanien 4, Sydamerika 5) – nation +0x71 */
const CONT_SA = 5;
const contOfNation = (g: GameState, n: number | undefined) => (n !== undefined && n >= 0 ? g.cmNationCont?.[n] ?? -1 : -1);
const ownerTest = (club: number, fn: () => boolean) => { let r = false; asOwner(club, () => { r = fn(); }); return r; };

/** 0x768940 nation_awards_award_manager_of_year (0x86fab0) */
function* managerOfYearGen(g: GameState, s: CmAwState, comp: string, def: CmAwDef): DayGen {
  const weeks28 = addDays(g.date, -1 - 28 * 7);
  const rows = leagueRows(g.comps[comp]).map((r) => r.club)
    .map((club) => ({ club, k: mgrKey(g, club) }))
    .sort((a, b) => (b.k ? s.mg[b.k]?.[1] ?? 0 : -1) - (a.k ? s.mg[a.k]?.[1] ?? 0 : -1));
  const pick: CmAwPlace[] = [];
  for (const { club, k } of rows) {
    if (pick.length >= 3) break;
    if (!k || mgrJoined(g, club) >= weeks28 || !(s.mg[k]?.[2])) continue;
    pick.push({ id: g.clubs[club].manager, mgr: true, club, name: mgrName(g, club), v: s.mg[k][1] });
  }
  if (pick.length === 3) yield* awardGen(g, def, comp, pick);
}

// ---------------------------------------------------------------- holdene (TEAM_AWARD)

/** TEAM_AWARD::init_slot_positions 0x8afdc0: de elleve pladser for opstillingen +0x25c (0, 1, 2, ellers 3) og udskifterne (+0x253 = 3) */
const LAYOUTS: number[][] = [
  [1, 0x804, 0x84, 0x204, 0x204, 0x210, 0x810, 0x210, 0x240, 0x240, 0x90],
  [1, 0x804, 0x84, 0x204, 0x204, 0x90, 0x210, 0x810, 0xc0, 0x240, 0x840],
  [1, 0x808, 0x88, 0x204, 0x204, 2, 0x210, 0x210, 0x240, 0x240, 0x210],
  [1, 0x804, 0x84, 2, 0x204, 0x208, 0x90, 0x810, 0x220, 0x240, 0x840],
];
const SUBS = [1, 0x40, 4];
export const teamSlots = (layout = 0) => [...LAYOUTS[layout >= 0 && layout <= 2 ? layout : 3], ...SUBS];
/** opstilling 0 (4-4-2) + tre udskiftere */
export const TEAM_SLOTS = teamSlots(0);

/** 0x5b7d20 + udvidelsen i 0x8afaeb–0x8afb39 */
export function awardMask(p: Player): number {
  // spillerpostens +0x0f..+0x19: positionerne og siderne +0x17 højre (side[2]), +0x18 venstre (side[0]), +0x19 midt (side[1])
  return expandMask(naturalMask([...p.pos.slice(0, 8), p.side?.[2] ?? 1, p.side?.[0] ?? 1, p.side?.[1] ?? 1]));
}
/** add_candidate 0x8afaeb–0x8afb39: masken udvides (også en medgivet) */
function expandMask(m: number): number {
  if (m & 2) m |= 4;
  if (m & 8) m |= 0x10;
  if (m & 0x20) m |= 0x10;
  if (m & 0x40 && (m & 0x80 || m & 0x800)) m |= 0x200;
  return m;
}

/** TEAM_AWARD::add_candidate 0x8afa40 – true, når holdet er fuldt */
export function addCandidate(team: (number | null)[], masks: Map<number, number>, pid: number, mask: number, slots: number[] = TEAM_SLOTS): boolean {
  if (team.includes(pid)) return team.every((x) => x !== null);
  masks.set(pid, mask);
  const fits = (slot: number, m: number) => (slots[slot] & m) === slots[slot];
  const free = slots.findIndex((_, i) => team[i] === null && fits(i, mask));
  if (free >= 0) team[free] = pid;
  else {
    // en anden spiller på en plads, han passer til, flyttes til en ledig plads, han også passer til
    outer: for (let j = 0; j < slots.length; j++) {
      const o = team[j];
      if (o === null || !fits(j, mask)) continue;
      const om = masks.get(o) ?? 0;
      for (let k = 0; k < slots.length; k++) if (team[k] === null && fits(k, om)) { team[k] = o; team[j] = pid; break outer; }
    }
  }
  return team.every((x) => x !== null);
}

/** 0x7698f0 NationAwards::award_team_of_season */
function* teamOfSeasonGen(g: GameState, s: CmAwState, comp: string, def: CmAwDef): DayGen {
  const games = leagueGames(g, comp);
  const table = statTable(g, s, comp, 0x11);
  const slots = teamSlots(def.layout);
  const team: (number | null)[] = slots.map(() => null);
  const masks = new Map<number, number>();
  let full = false;
  for (let f = Math.fround(0.66); !full && f > 0; f = Math.fround(f - 0.1)) {
    const min = Math.trunc(games * f);
    for (const r of table) {
      const p = g.players[r.pid];
      if (!p || r.starts <= min) continue;
      if (addCandidate(team, masks, p.id, awardMask(p), slots)) { full = true; break; }
    }
  }
  const ids = team.filter((x): x is number => x !== null);
  if (!ids.length) return;
  yield* awardGen(g, def, comp, [], undefined, undefined, team.map((pid, i) => [pid ?? 0, pid ? g.players[pid]?.club ?? 0 : 0, slots[i]]));
}

/** 0x769c70 Team of the Week: ligaens kampe torsdag–søndag, karaktererne faldende */
/** 0x5481a0: indskifterens pladsmaske – positionerne med 20 (spillerpostens +0x0f..+0x19), ellers den første med mindst 15 */
export function subMask(p: Player): number {
  const b = (o: number) => o <= 0x16 ? (p.pos[o - 0xf] ?? 1) : (o === 0x17 ? p.side?.[2] : o === 0x18 ? p.side?.[0] : p.side?.[1]) ?? 1;
  if (b(0xf) === 20) return 1;
  let m = 0;
  if (b(0x18) === 20) m = b(0x19) > 10 ? 0x180 : 0x80;
  if (b(0x17) === 20) { m |= 0x800; if (b(0x19) > 10) m |= 0x400; }
  if (b(0x19) === 20) m |= 0x700;
  if (b(0x10) === 20) m |= 2;
  if (b(0x11) === 20) m |= 4;
  if (b(0x12) === 20) m |= 0x18;
  if (b(0x13) === 20) m |= 0x38;
  if (b(0x14) === 20) m |= 0x30;
  if (b(0x15) === 20) { m |= 0x40; if (b(0x14) !== 20 && b(0x13) !== 20 && b(0x12) !== 20 && b(0x11) !== 20 && b(0x10) !== 20) m |= 0x700; }
  if (m) return m;
  if (b(0x10) >= 15) return 2;
  if (b(0x11) >= 15) return 4;
  if (b(0x12) >= 15) return 0x18;
  if (b(0x13) >= 15) return 0x38;
  if (b(0x14) >= 15) return 0x30;
  if (b(0x15) >= 15) return b(0x14) === 20 || b(0x13) === 20 || b(0x12) === 20 || b(0x11) === 20 || b(0x10) === 20 ? 0x40 : 0x740;
  return 0x10;
}

/** 0x769c70 NationAwards::update_team_of_the_week(comp, award) – kaldes af prisskærmen 0x414c20 @0x415300 (vtbl+0x10, England 0x579af0),
 *  når TEAM-ugeprisen vises. Grænsen L = max(i dag − 100, prisens +0x1d); cur = mandagen nærmest i dag (0x54a2d0(0)). Så længe L < cur:
 *  turneringens kampe i [cur − 3, cur] (0x5acbe0); ≥ 2 kampe → alle kampenes spillere (begge hold, startere og de indskiftere, der kom på;
 *  en kamp uden post nulstiller tællingen); > 20 spillere → færdig, ellers en uge tilbage (0x54cab0(1)) og tælle videre. Ingen spillere →
 *  intet ændres. Ellers qsort efter karakter (0x76a460, VC6), holdet tømmes (0x8afd90), add_candidate for alle (startere: kampens pladsmaske
 *  +0x404, indskiftere 0x5481a0) og set_dates (0x8aff00: +0x1d = cur). Ingen tilfældighed, ingen nyhed, intet omdømme. */
function teamOfWeek(g: GameState, s: CmAwState, comp: string, def: CmAwDef): void {
  const today = g.date;
  const seen = s.wkD?.[def.id];
  const minus100 = addDays(today, -100);
  const L = seen && seen > minus100 ? seen : minus100;
  let cur = nearestWeekday(today, 0);
  const all = s.wk?.[comp] ?? [];
  let lines: { pid: number; r: number; mask: number }[] = [];
  const fx = Object.values(g.fixtures).filter((f) => f.comp === comp && f.date >= addDays(cur, -3 - 7 * 16) && f.date <= cur);
  while (L < cur) {
    const from = addDays(cur, -3);
    const games = fx.filter((f) => f.date >= from && f.date <= cur);
    if (games.length > 1) {
      // en kamp uden kamppost (fixture +8 = −1: ikke spillet) → tællingen nulstilles, og ugen før prøves (0x76a0e0)
      if (games.some((f) => !f.result)) lines = [];
      else {
        const ids = new Set(games.map((f) => f.id));
        for (const e of all) {
          if (e[2] < from || e[2] > cur || (e[5] !== undefined && !ids.has(e[5]))) continue;
          const p = g.players[e[0]];
          if (!p || p.virtual) continue;
          // startere: kampposten +0x404 = holdblok +0x35 + 2·række (starttaktikkens pladsmaske, 0x729ff0); ældre gemte spil og kampe uden
          // gittermotoren har den ikke → spillerens maske (0x5b7d20) som før
          lines.push({ pid: p.id, r: e[1], mask: e[4] ? expandMask(subMask(p)) : e[6] !== undefined ? expandMask(e[6]) : awardMask(p) });
        }
        if (lines.length > 20) break;
      }
    }
    cur = addDays(cur, -7);
  }
  if (!lines.length) return;
  lines = lines.slice();
  msvcQsort(lines, (a, b) => b.r - a.r);
  const slots = teamSlots(def.layout);
  const team: (number | null)[] = slots.map(() => null);
  const masks = new Map<number, number>();
  // en flyttet beboers maske regnes af spilleren (0x8afbf4: 0x5b7d20), ikke den medgivne
  for (const l of lines) { const p = g.players[l.pid]; if (p) { addCandidate(team, masks, p.id, l.mask, slots); masks.set(p.id, awardMask(p)); } }
  if (!team.some((x) => x !== null)) return;
  (s.wkD ??= {})[def.id] = cur;
  const prev = s.won.findIndex((w) => w.a === def.id);
  const win: CmAwWin = { a: def.id, y: seasonOfDate(cur), d: cur, w: [], team: team.map((pid, i) => [pid ?? 0, pid ? g.players[pid]?.club ?? 0 : 0, slots[i]]) };
  if (prev >= 0) s.won.splice(prev, 1);
  s.won.push(win);                                                                     // kun den seneste uge gemmes
}

/** Prisskærmen 0x414c20: før en TEAM-ugepris tegnes, regnes ugens hold (0x415300 → 0x769c70). Uden tilfældighed – kaldet igen samme dag
 *  ændrer intet (L = +0x1d = cur). */
export function cmTeamOfWeekView(g: GameState, awardId: number): void {
  if (!cmAwOn(g) || !g.cmAw) return;
  for (const n of cmAwardNations(g)) for (const d of NATION_AWARDS[n]) if (d.id === awardId && d.kind === 'week') { const c = compOf(g, d.comp); if (c) teamOfWeek(g, g.cmAw, c, d); }
}

// ---------------------------------------------------------------- vinderen

/** 0x412f00 spillergrenen (a5 ≠ 0, +0x61): [+9, +0xb, +0xd] i mem-skala 0..10000; same = den overdragne klubs land (+0x53) = spillerens (+0x1a) */
export function winnerRepPlayer([r9, rb, rd]: [number, number, number], a3: number, a4: number, same: boolean): [number, number, number] {
  const clamp = (v: number) => Math.min(10000, v);
  rd = Math.max(clamp(rd + Math.trunc(a4 * 0.05)), a4);
  r9 = same ? Math.max(clamp(r9 + Math.trunc(a3 * 0.1)), a3) : Math.max(clamp(r9 + Math.trunc((a3 + a4) * 0.025)), Math.trunc(a3 / 2) + Math.trunc(a4 / 2));
  rb = Math.max(clamp(rb + Math.trunc(a3 * 0.1)), a3);
  return [r9, rb, rd];
}
/** 0x412f00 managergrenen (a5 = 0, +0x69): [+8, +0xa, +0xc] */
export function winnerRepStaff(cur: [number, number, number], a3: number, a4: number, same: boolean): [number, number, number] {
  return [same ? Math.max(cur[0], a3) : Math.max(cur[0], Math.trunc(a3 / 2) + Math.trunc(a4 / 2)), Math.max(cur[1], a3), Math.max(cur[2], a4)];
}

/** Staff_Records::add_month_award_record 0x86c8c0 @0x86cb62 / add_year_award_record 0x86c390 @0x86c63b (efter forlængelsestilbuddet):
 *  kontraktens +0x45 (klagerne) = 0, Loyalty (+0x59) > 15, Professionalism (+0x5b) > 10 og rand(Loyalty) > 5 → 0x58a070(staff, klub, pris):
 *  NewsItem 0xbe3 "<player> acknowledges his manager's contribution". Portene i 0x58a070: staff +0x61/+0x1a, klubbens +0x53, +0x69→+0x38,
 *  +0xcf og prisen; klub 0 (MB-priserne) → intet. Pladserne: 0 staff, 1–3 navnet, 4 klubben, 5 = 2 når spillerpostens +0xb > 0x1c52 ellers 1,
 *  6–9 klubbens manager, 10 prisen. 0x7861e0(item, klub) når kun en menneskelig manager. Teksten 0x58a210 (via 0x77bc80 @0x781ed8): overskrift
 *  0x9c6bc0, brødtekst 0x9c6c0c med avisen 0x9c6b8c (plads 5 = 1, lokal) / 0x9c6b50 (national) – src/ui/screens/common.tsx. */
function thanksNews_58a070(g: GameState, p: Player, club: number, award: string): void {
  if (p.cmContract?.b45) return;
  const loy = hidOf(p, 'loyalty');
  if (loy <= 15 || hidOf(p, 'professionalism') <= 10) return;
  if (cmRand(g.seed ?? 0, +g.date.replace(/-/g, ''), p.id, 0x86cb86)(loy) <= 5) return;
  const c = club ? g.clubs[club] : undefined;
  if (!c || !c.nation || !c.league || !p.nation || !award || !(isHumanClub(club) || club === g.userClub)) return;
  const k = curRep(p) > 0x1c52 ? 2 : 1;
  asOwner(club, () => addNews({ cat: 'general', key: 'cmbe3.9c6bc0', params: { player: pname(p), playerLast: p.last || pname(p), club: c.name, mgr: mgrName(g, club), k, award }, link: { kind: 'player', id: p.id } }));
}

/** 0x412f00 award_raise_winner_reputation (mem-skala 0..10000) */
/** (14/12) generator: ønskelisternes tilbudskørsel (0x842c00, buildSlMemGen) yielder – ~250–500 ms pr. pris på 2026/27 */
function* raiseRepGen(g: GameState, w: CmAwPlace, rep: [number, number]): DayGen {
  const [a3, a4] = rep;
  if (!w.mgr) {
    const p = g.players[w.id];
    if (!p) return;
    const base = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
    // 0x412f61: den OVERDRAGNE klubs land (+0x53) mod spillerens (+0x1a); klub 0 (månedens bedste spiller, 0x768130 → 0x7671c0(staff, 0))
    // → altid den anden formel
    const same = !!w.club && g.clubs[w.club]?.nation === p.nation;
    const [r9, rb, rd] = winnerRepPlayer(base.map((x) => Math.trunc(x * 50)) as [number, number, number], a3, a4, same);
    p.cmRepMem = [repMemOf(r9), repMemOf(rb), repMemOf(rd)];
    // 0x413052–0x413069: [[0xde1f54]+0x856] (Shortlist_Manager) ≠ 0 → 0x842c00(staff, 1) – klubberne overvejer prisvinderen (ønskelisterne
    // i deres egen hukommelse, cmShortlistGame.ts cmSlOfferInline; selv porten tjekker cmShortlistOn). Exact-awards 13/12: oraklet 8 kald/642 rand 31/8-2001
    if (slOfferHooks.inlineGen) yield* slOfferHooks.inlineGen(g, [[p.id, 1]]); else slOfferHooks.inline?.(g, [[p.id, 1]]);
    return;
  }
  // manageren: +0xc ≥ a4, +8 ≥ a3 (samme land) ellers a3/2 + a4/2, +0xa ≥ a3
  const c = g.clubs[w.club];
  const human = c?.manager === -1;
  const s = human ? undefined : g.staff[w.id];
  const cur = human ? g.manager.cmRep : s?.cmRep;
  if (!cur) return;
  const nat = human ? g.manager.nation : s!.nation;
  const next = winnerRepStaff(cur as [number, number, number], a3, a4, !!c && c.nation === nat);
  if (human) g.manager.cmRep = next; else s!.cmRep = next;
  // klubbens bestyrelse (0x412f00 @0x413112): rec+6 = klem(rec+6 + 1000, 1, 10000), gulv 6500 – [0xb67a44] + 0x49·klub
  const R = c ? g.cmBoard?.rec[c.id] : undefined;
  if (R) {
    let v = (((R.w6 + 1000) << 16) >> 16);
    v = v > 10000 ? 10000 : v < 1 ? 1 : v;
    R.w6 = v < 6500 ? 6500 : v;
  }
}

const hsh = (a: number, b: number) => { let x = (a * 0x9e3779b1 + b * 0x85ebca6b) >>> 0; x ^= x >>> 15; x = Math.imul(x, 0x2c1b3c6d) >>> 0; return (x ^ (x >>> 12)) >>> 0; };
export function posWord(p: Player | undefined): string {
  if (!p) return 'player';
  const m = awardMask(p);
  return m & 1 ? 'gk' : m & 0x40 ? 'st' : m & 0x38 ? 'mid' : m & 6 ? 'def' : 'player';
}

/** award som generator (dayProgress.ts): forlængelsestilbuddet (CONTRACT_MANAGER, ~250–450 ms pr. månedens pris) yielder undervejs */
function* awardGen(g: GameState, def: CmAwDef, comp: string, w: CmAwPlace[], m?: number, yr?: number, team?: [number, number, number][]): DayGen {
  const s = st(g);
  const crosses = (def.months ?? [7, 4])[0] > (def.months ?? [7, 4])[1];
  const season = yr !== undefined && m !== undefined ? (crosses ? (m - 1 >= def.months![0] ? yr : yr - 1) : yr) : seasonOfDate(addDays(g.date, -1));
  const win: CmAwWin = { a: def.id, y: season, d: addDays(g.date, -1), w, ...(m !== undefined ? { m } : {}), ...(team ? { team } : {}) };
  s.won.push(win);
  const name = cmAwardName(def.id);
  // vinderen 0x412f00(a3, a4); årets priser (YEAR_AWARD 0x9302f0) også 2.- og 3.-pladsen med ftol(a·0,75) [0x969040] @0x930405 og
  // ftol(a·0,5) [0x968968] @0x93049f – for managere dermed også klubbens +1000 på bestyrelsens tillid
  const yearly = def.kind === 'year' || def.kind === 'mgrYear';
  for (const [i, x] of w.slice(0, yearly ? 3 : 1).entries()) {
    const f = [1, 0.75, 0.5][i];
    yield* raiseRepGen(g, x, i === 0 ? def.rep : [Math.trunc(def.rep[0] * f), Math.trunc(def.rep[1] * f)]);
  }
  if (team) for (const [pid, club] of team) if (pid) { yield* raiseRepGen(g, { id: pid, club, name: '' }, def.rep); yield; }
  // Staff_Records::add_month_award_record 0x86c8c0 (set_winner 0x7671c0 – vinderen) / add_year_award_record 0x86c390 (0x9302f0 – de tre
  // pladser): spillere (ikke job 5/12) med kontrakt (ikke type 5) får forlængelsestilbuddet 0x86cb5d/0x86c62d (cmContractRenewals)
  if (!team && (def.kind === 'month' || def.kind === 'year')) {
    const ps = w.slice(0, def.kind === 'month' ? 1 : 3).map((x) => (x.mgr ? undefined : g.players[x.id])).filter((p): p is Player => !!p?.contract && p.contract.cmType !== 5);
    if (ps.length) { if (renewalHooks.offerGen) { yield; yield* renewalHooks.offerGen(g, ps); yield; } else renewalHooks.offer?.(g, ps); }
    // dernæst (0x86cb62 / 0x86c632 – årets kun 1.-pladsen, bl = 1): nyheden 0xbe3 for vinderen (originalen: tilbud og nyhed pr. plads; nyheden
    // læser intet, tilbuddet skriver)
    const p0 = w[0] && !w[0].mgr ? ps.find((p) => p.id === w[0].id) : undefined;
    if (p0) thanksNews_58a070(g, p0, w[0].club, name);
  }
  const humans = Object.values(g.clubs).filter((c) => isHumanClub(c.id) || c.id === g.userClub).map((c) => c.id);
  const nat = natIdx(g, def.nation);
  // YEAR_AWARD::send_news 0x9304f0: turneringen 0x7862d0, landet 0x7863f0, verdensdelen 0x786640 (klubbens eller managerens land), ellers alle
  // 0x786780; for de internationale priser dertil klubberne fra 0x8d1da0(vinderen, 0xda) uden for området (cmNewsScope.recipients_8d1da0)
  const cont = def.cont;
  const p0 = w[0] && !w[0].mgr ? g.players[w[0].id] : undefined;
  const extra = cont !== undefined && cont >= 0 && p0
    ? recipients_8d1da0(g, p0, 0xda, humans, (c) => { let n = -1; asOwner(c, () => { n = g.manager.nation ?? -1; }); return n; },
      (c) => ownerTest(c, () => (g.shortlist ?? []).includes(p0.id)))
    : [];
  const inScope = (club: number) => (comp ? g.clubs[club]?.league === comp
    : cont === undefined ? (g.clubs[club]?.nation ?? -2) === nat
    : cont < 0 || contOfNation(g, g.clubs[club]?.nation) === cont || ownerTest(club, () => contOfNation(g, g.manager.nation) === cont)
      || extra.includes(club));
  const date = addDays(g.date, -1);
  const seasonTxt = `${season}/${String(season + 1).slice(2)}`;
  // YEAR_AWARD 0x930aa4: prisens +0x1d (sæsonen krydser nytår) → "%d/%02d" 0x988070, ellers "%d" 0x98806c (overskrift og brødtekst)
  const yearTxt = crosses ? seasonTxt : String(season);
  // menneskets egne managerpriser i managerens historik (Staff_Records::add_month_award_record 0x86c8c0 / add_year_award_record 0x86c390)
  if ((def.kind === 'mgrMonth' || def.kind === 'mgrYear') && w[0] && g.clubs[w[0].club]?.manager === -1) {
    asOwner(w[0].club, () => g.manager.trophies.push({ season, comp: m !== undefined ? `${name} (${monthName(m)} ${yr})` : name, club: w[0].club }));
  }
  if (team) {
    // TEAM_AWARD::send_club_news 0x8b0140: klubberne med spillere på holdet
    const byClub = new Map<number, number[]>();
    for (const [pid, club] of team) if (pid && club) byClub.set(club, [...(byClub.get(club) ?? []), pid]);
    for (const [club, pids] of byClub) {
      if (!humans.includes(club)) continue;
      const nm = pids.map((pid) => pname(g.players[pid]));
      const v = pids.length >= 4 ? 'n' : String(pids.length);
      asOwner(club, () => addNews({ cat: 'award', key: `cmaw.team.${v}`, date, params: { award: name, short: AWARDS[def.id]?.[2] ?? name, season: seasonTxt, p1: nm[0], p2: nm[1] ?? '', p3: nm[2] ?? '', num: pids.length, club: g.clubs[club].short ?? g.clubs[club].name }, link: { kind: 'awards', id: def.id } }));
    }
    return;
  }
  const first = w[0];
  if (!first) return;
  const p = first.mgr ? undefined : g.players[first.id];
  const club = g.clubs[first.club];
  const params: Record<string, string | number> = {
    award: name, short: AWARDS[def.id]?.[2] ?? name, player: first.name, last: first.name.split(' ').at(-1) ?? first.name, club: club?.short ?? club?.name ?? '', season: m !== undefined ? seasonTxt : yearTxt,
    pos: first.mgr ? 'manager' : posWord(p), r2: w[1]?.name ?? '', r3: w[2]?.name ?? '',
  };
  let key: string;
  if (m !== undefined) {
    params.mon = m;
    // 0x767907: (staff / (måned + 1)) % 6 – her spillerens/managerens id i spillet
    key = `cmaw.mh.${Math.trunc(Math.max(0, first.id) / m) % 6}`;
    // 0x767580 @0x7676ba: uden klub (plads 6 = −1) → 0xa5ad8c "for the month of"; plads 0xb (ingen spillerpost: manageren) eller plads 0xa =
    // utils_random(3) (0x90cfc0, @0x767440 – her spillets hash) = 0 → 0xa5ae44; 1 → 0xa5b004, ellers 0xa5af10 (plads 9 = 0x420e9 altid)
    const r = first.mgr || !club ? 0 : hsh(first.id, m + yr! * 12) % 3;
    params.body = !club ? 'nc' : r === 0 ? 'c' : r === 1 ? 'w' : 't';
    // spillerordet i 0xa5b004/0xa5af10: 0x5461b0(plads 0xc = 0x5b7d20-masken) i bufferen, så 0x5465a0(staff, maske, plads 0xd = 0x546ab0 F)
    // ovenpå (beskrivelsen, ellers står positionsordet), og plads 0xe (jobbet +0x3d = 0xc) → sprintf 'player-boss' 0xa5b0f8 til sidst
    // (teksten laves ved visningen – common.tsx: positionWord / cmPlayerDesc, som mediernes 0xbdd)
    if (p && club && r !== 0) {
      params.pm = naturalMask([...p.pos.slice(0, 8), p.side?.[2] ?? 1, p.side?.[0] ?? 1, p.side?.[1] ?? 1]);
      const q = yield* cmAwardPlayerSlotsGen(g, p, club.id);
      if (q) Object.assign(params, { s0: q.sid, F: q.F, a18: q.a18, b22: q.b22, ...(q.boss ? { boss: 1 } : {}) });
    }
  } else {
    // 0x930880 overskrift (arg3 = 0): send_news 0x9304f0's pladser 6 = vinderens staff (+0xe), 11 = toerens staff (+0x26, −1 uden),
    // 20 = vinderens staff +0x69 (ikke-spillerposten) som byte. 0x931070: (trunc(plads11 / max(1, byte)) + plads6) % 6 (C-rest), 0–4 =
    // tabellen 0x93134c, ellers 0xad59e4 "{award} award decided" – den også for prisen [0x9cfae8] (French Most Unpopular Player of the
    // Year, 0x611ba6 / 0x93105a). Spillere har ingen ikke-spillerpost (byte 0 → 1); for managere er byten adressens laveste byte (heapen –
    // findes ikke uden for exe'en), her 1. Staff-id = spillerens/managerens id i spillet (som 0x767907).
    const q = (w[1] ? Math.max(0, w[1].id) : -1) + Math.max(0, first.id);
    const h = q % 6;
    key = `cmaw.yh.${name === 'French Most Unpopular Player of the Year' || h < 0 || h > 4 ? 5 : h}`;
    // 0x930880 brødtekst (arg3 ≠ 0): sæsonteksten (prisens +0x1d ≠ 0 → "%d/%02d" (år − b1d, år % 100), ellers "%d" – også overskriftens) står
    // ovenfor. 0x930b0f: ikke-spillerpost (plads 20 ≠ 0: manageren) eller French Most Unpopular [0x9cfae8] → 0xad5b68 'f' (kun toeren).
    // Ikke porteret: plads 3 = vinderens fornavns-id (staff +4 → +0x33) % 10 = 0 → også 'f' – fornavnenes id'er gemmes ikke i spillet.
    // Ellers plads 17 (treerens staff) > −1 → tre, ellers to; plads 0x13 = utils_random(3) (her spillets hash): 0 'c', 1 'w', 2 'p';
    // plads 7 (vinderens klub) = −1 → varianten uden klub ('n'). Spillerordet: 0x5461b0(plads 0x15 = 0x5b7d20-masken) i bufferen (0x9309e7);
    // 0x5465a0(staff, maske, plads 0x16 = 0x546ab0 F) ovenpå kun i 3wn/3cn/2p/2wn/2cn (0x930ca7/0x930d6e/0x930df5/0x930f1a/0x930fd1)
    const r = hsh(first.id, season) % 3;
    const n3 = w.length >= 3, nc = !club;
    if (first.mgr || name === 'French Most Unpopular Player of the Year') params.body = 'f';
    else {
      const v = 'cwp'[r];
      params.body = `${n3 ? 3 : 2}${v}${nc ? 'n' : ''}`;
      if (p) {
        params.pm = naturalMask([...p.pos.slice(0, 8), p.side?.[2] ?? 1, p.side?.[0] ?? 1, p.side?.[1] ?? 1]);
        const desc = nc ? v !== 'p' : !n3 && v === 'p';
        const q = desc ? yield* cmAwardPlayerSlotsGen(g, p, club?.id ?? 0) : null;
        if (q) Object.assign(params, { s0: q.sid, F: q.F, a18: q.a18, b22: q.b22 });
      }
    }
  }
  for (const c of humans) if (inScope(c)) asOwner(c, () => addNews({ cat: 'award', key, date, params, link: { kind: 'awards', id: def.id } }));
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = (m: number) => MONTHS_EN[m - 1] ?? '';

// ---------------------------------------------------------------- til skærmen

/** prisen, skærmen åbnes med (route-tilstanden awId / awComp / awNat / awScope), ellers menneskets lands første pris */
export function awardsStart(g: GameState, st: Record<string, unknown> | undefined): { nation: string | null; id: number } {
  const loaded = cmAwardNations(g);
  const first = (n: string) => NATION_AWARDS[n].find((d) => d.id >= 0)?.id ?? -1;
  if (st?.awScope === 'intl') return { nation: null, id: INTL_AWARDS[0] };
  if (typeof st?.awId === 'number') {
    const d = cmAwardDef(st.awId);
    if (d && loaded.includes(d.nation)) return { nation: d.nation, id: d.id };
    if (INTL_AWARDS.includes(st.awId)) return { nation: null, id: st.awId };
  }
  if (typeof st?.awComp === 'string') {
    for (const n of loaded) { const d = NATION_AWARDS[n].find((x) => x.id >= 0 && compOf(g, x.comp) === st.awComp); if (d) return { nation: n, id: d.id }; }
  }
  if (typeof st?.awNat === 'string' && loaded.includes(st.awNat)) return { nation: st.awNat, id: first(st.awNat) };
  const own = g.nations[g.clubs[g.userClub]?.nation ?? -1]?.name;
  const nation = own && loaded.includes(own) ? own : loaded[0];
  return nation ? { nation, id: first(nation) } : { nation: null, id: INTL_AWARDS[0] };
}

/** prisens vindere i spillet (nyeste først) */
export function cmAwardWins(g: GameState, awardId: number): CmAwWin[] {
  return (g.cmAw?.won ?? []).filter((w) => w.a === awardId).slice().reverse();
}
