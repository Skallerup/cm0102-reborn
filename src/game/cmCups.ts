// De nationale pokaler, Liga Cup (Worthington Cup) og Charity Shield efter originalens rundetabeller (kalender runde 10D, 13/11-2026) – kun den
// originale database i ægte tilstand (cmCalendarOn). Tabellerne: data/cmCupTables.ts (create_round_table pr. klasse kørt i unicorn,
// ~/cm0102-engine/tools/sched/gen_cups.py): EngFaCup 0x56f320, EngCcCup 0x56c570, EngCharity 0x56d640, ScoFaCup 0x7ed5d0, GerCup 0x5d8ee0,
// FraCup 0x5ba3f0, SpaCup 0x84d220, PorCup 0x7cdc40, BelFaCup 0x41d310, TurCup 0x8fc670, RusCup 0x7e9530, NorCup 0x78f2e0, SweCup 0x88cf40
// (stage 7), DenCup 0x550c70, CroCup 0x517740, PolCup 0x7c8040, KorFaCup 0x66a720, JapEmpCup 0x661ff0, BraCup 0x427700, UsaOpenCup 0x90b170
// og (22/11) de engelske divisioners play-off ENG_PO1/2/3 = League::create_schedule stage 0 (EngFirst 0x571980, EngSecond 0x5757a0, EngThird
// 0x5770e0 – competitions.ts setupCmPlayoff).
//
//   Rundeposten (cup-round-record §1/§3): kampdato +3 (0x521eb0), tidspunkt +6, runde-id +7 → fixture +0x30 (+3/+4 første/andet ben, +1/+2 omkamp
//   – Cup::process_fixture 0x51a150: "code + 1 to + 5 name the replays, legs and decider"), indeks +9 → +0x34, +0xb → +0x36, +0xd → +0x38 (første
//   kamp), +0xf (afgørende kamp: andet ben efter første / første omkamp), +0x11 (anden omkamp), +0x13 spillested (4 = neutral → +0x3c), +0x17 →
//   +0x3a, +0x20 omkampe, +0x21 ben, +0x22 dage til omkamp/andet ben. Kampflag (+0x38): 0x1 straffe, 0x2 forlænget, 0x4 ingen udebanemål, 0x4000
//   udebanemål først efter forlænget (League Cup).
//
// Spillets pokaler beholder deres egen lodtrækning og antal runder (potens af 2 med oversiddere); originalens runder tælles fra finalen (som FA Cup
// i runde 10A). Liga Cup'en har originalens deltagerstruktur (de 92 ligaklubber; de europæiske klubber fra 3. runde – tabellens byes-nøgle =
// antallet). IKKE porteret: lodtrækningsdatoerne (spillets lodtrækning sker, når forrige runde er afgjort), EngCcCup::collect_entrants'
// rækkefølge ud over division/placering, 0x4000-reglens udebanemål i forlænget spilletid (her: ingen udebanemål), pokalernes præmier.
import type { Club, Fixture, GameState } from './types';
import { CM_CUP_TABLES, type CmCupRound } from './data/cmCupTables';
import { cmCalendarOn, cmDate } from './cmCalendar';
import { nation01 } from './cmFitness';
import { clubRepMem } from './cmPlayerData';
import { msvcQsort } from './engine/grid/subs';
import { FA_TROPHY } from './data/cm0102';
import { KEY_COMP_GLOBALS } from './cmKeyIds';
import { linkedClub } from './cmBTeam';
import { gs } from './state';

export interface CmCupRoundInfo {
  date: string; slot: number; legs: number; gap: number; replays: number;
  /** fixture-koderne for første kamp (andet ben: w30 + 1 og f38dec) */
  cm: NonNullable<Fixture['cm']>;
  f0f: number; f11: number; neutral: boolean;
}

/** pokalens tabel-nøgle for et land ('ENG', 'SCO' …) – tabellernes land er id'et i den originale database (nation01) */
export function cmCupKey(g: GameState, nation: number): string | null {
  if (!cmCalendarOn(g)) return null;
  const n01 = nation01(nation);
  for (const [k, t] of Object.entries(CM_CUP_TABLES)) if (t.nation === n01 && !k.includes('_')) return k;
  return null;
}

function roundsOf(key: string, year: number): CmCupRound[] | null {
  const t = CM_CUP_TABLES[key];
  if (!t) return null;
  const rs = t.years?.[year] ?? t.rounds;
  return key === 'ENG' && cmCupModern() ? modernFaRounds(rs) : rs;
}

/** (5/12, fællesskabsønske #43) 2026/27-databasen: moderne FA Cup – ingen omkampe; uafgjort → forlænget spilletid + straffe fra 1. runde
 *  (rundeposten: kampflag +0x0d = 3, omkampe +0x20 = 0, dage +0x22 = 0). Databasens egenskab (world-cm.json cupModern → g.cmCupModern); originalens
 *  tabel for 01/02 er uændret. Liga Cup: originalens flag 3 kræver allerede en vinder uden omkamp; direkte straffe uden forlænget spilletid i de
 *  tidlige runder kan motoren ikke udtrykke (needsWinner spiller altid forlænget) – ikke porteret. */
function cmCupModern(): boolean {
  try { return !!gs().cmCupModern; } catch { return false; }
}
const modernMemo = new WeakMap<CmCupRound[], CmCupRound[]>();
function modernFaRounds(rs: CmCupRound[]): CmCupRound[] {
  let m = modernMemo.get(rs);
  if (!m) {
    m = rs.map((r) => (r[14] > 0 ? ([r[0], r[1], r[2], r[3], r[4], 3, r[6], r[7], r[8], r[9], r[10], r[11], r[12], r[13], 0, r[15], 0] as CmCupRound) : r));
    modernMemo.set(rs, m);
  }
  return m;
}

/** rundeposten for spillets runde `round` af `total` (sidste = finalen), talt fra finalen; `index` = den direkte runde (Liga Cup/Charity Shield) */
export function cmCupRound(key: string, year: number, round: number, total: number, direct = false): CmCupRoundInfo | null {
  const rs = roundsOf(key, year);
  if (!rs) return null;
  const r = rs[direct ? round - 1 : rs.length - 1 - (total - round)];
  if (!r) return null;
  const [, m, code, idx, b0b, f0d, f0f, f11, venue, b17, , , , , replays, legs, days] = r;
  void b0b;
  return {
    date: cmDate(m[0], m[1], year + m[2], m[3]), slot: m[4], legs: legs === 2 ? 2 : 1, gap: days, replays, f0f, f11, neutral: (venue & 4) !== 0,
    cm: { w30: legs === 2 ? code + 3 : code, b34: idx, b3a: b17, b3c: venue & 4 ? 1 : 0, f38: f0d, f38dec: legs === 2 ? f0f : undefined },
  };
}

/** Liga Cup'ens deltagerstruktur (EngCcCup 0x56c570, byes-nøglen = klubber i Europa): pr. runde [hold, kampe, nye, første nye] */
export function cmLeagueCupStructure(year: number, europeans: number): [number, number, number, number][] | null {
  const t = CM_CUP_TABLES.ENG_LC;
  const b = t?.byes?.[Math.min(europeans, Math.max(...Object.keys(t.byes ?? {}).map(Number)))];
  void year;
  return b ?? null;
}

/** kampflagene for en kamp (+0x38 efter rundens regler): kræver kampen en vinder (forlænget/straffe) – og gælder udebanemål */
export function cmFlagsOf(g: GameState, f: Fixture): number | null {
  const k = f.cm;
  if (!k) return null;
  if (f.leg === 2) {
    const tie = g.comps[f.comp]?.ties.find((t) => t.id === f.tieId);
    const f1 = tie?.fx.map((x) => g.fixtures[x]).find((x) => x?.leg === 1);
    return k.f38 | (f1?.result ? k.f38dec ?? 0 : 0);
  }
  return k.f38;
}

// ------------------------------------------------------------------------------------------------ FA Cup'en som originalen (22/11)
// EngFaCup (eng_fa_cup.cpp) i spil startet med modulet (g.cmCupPort – newgame.ts): 9 runder fra 4. kvalifikationsrunde (rundetabellen ENG,
// create_round_table 0x56f320), 152 deltagere inkl. ikke-ligaklubberne. EngFaCup::update_for_date 0x570550: den 3/10 (Date(3, 9, år) –
// 0x570667) hvert år: listen +0xa7, rundetabellen og kamptræet frigives, +0x45 = 1, collect_entrants 0x56fab0, set_up_rounds (+0x8c) og
// map_fixture_tree (+0x94). Cup::draw_round 0x51c410 trækker en runde på dens lodtrækningsdato (+0x00), når alle rundens hold kendes – ellers
// flyttes datoen én dag (og senere runders datoer med, 0x51c557); ikke-seedet (+0x0d & 0x400 = 0) og uden landsregel (+0x0b & 4 = 0) →
// randomize_round_teams 0x51e220 og set_home_teams_for_round 0x51e870(r, −1) (FA Cup: +0x0b = 0 og +0x24 = −1 → ingen ombytning: side a er
// hjemme). Omkampene (+0x20 = 1, +0x22 = 10 dage) som de øvrige pokaler (competitions.ts resolveTie).
// IKKE porteret: map_fixture_tree 0x518790's pladser i træet – rundens hold samles i rækkefølgen [forrige rundes vindere i kampenes
// rækkefølge, de nye deltagere fra +0x1e] før randomize_round_teams (som blander dem alle); lodtrækningsnyheden 0x51c6cf.

// cmNonLeague.ts' hjælpere (ikke importeret: cmNonLeague → cmFinance/cmBoardGame giver en importcyklus fra competitions.ts)
const s16 = (v: number) => (v << 16) >> 16;
const leagueId = (g: GameState, name: string): string | null => { for (const [id, l] of Object.entries(g.leagues)) if (l.name === name && !l.hidden) return id; return null; };
/** klubbens division +0x57 (= cmNonLeague.divOf) */
const divOf = (g: GameState, c: Club): number => { const m = /^CM(\d+)$/.exec(c.league); return m && !g.leagues[c.league]?.hidden ? +m[1] : g.cmFinRaw?.[c.id]?.[0] ?? -1; };
/** "English Conference" [0x9cf69c] (= cmNonLeague.cmConfDiv) */
function cmConfDiv(g: GameState): number {
  if (g.cmConfDiv !== undefined) return g.cmConfDiv;
  const third = leagueId(g, 'English Third Division');
  if (!third) return -1;
  const n = g.leagues[third].nation;
  return Object.values(g.clubs).some((c) => c.nation === n && g.leagues[c.league]?.hidden && g.cmFinRaw?.[c.id]?.[0] === 93) ? 93 : -1;
}
/** 0x4afbd0 (= cmNonLeague.pickByRep) */
function pickByRep(g: GameState, arr: Club[], k: number, rand: (n: number) => number): void {
  if (arr.length < k || k < 1) return;
  msvcQsort(arr, (x, y) => s16(clubRepMem(g, y.id)) - s16(clubRepMem(g, x.id)));
  const m = Math.min(3 * k, arr.length);
  for (let n = 0; n < m; n++) { const i = rand(m), j = rand(m); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
}

/** FA Cup'ens antal deltagere (+0x3e = 0x98, 0x56fbc1) */
export const FA_ENTRANTS = 152;
const ENG_DIVS = ['English Premier Division', 'English First Division', 'English Second Division', 'English Third Division'];

/** EngFaCup::collect_entrants 0x56fab0 → +0xa7 (klub-id'erne i listens rækkefølge). `nation` = Englands id i spillet, `year` = +0x40. Klubberne i
 *  klubtabellens rækkefølge (id'erne stiger som originalens 0xae23b4); divisionen +0x57 = cmNonLeague.divOf (club.dat's division for klubber
 *  uden kørende liga).
 *   - 0x56faf4–0x56fb85: FIFA Club World Championship [0x9cf7bc] i samme år → op til 2 engelske deltagere (+0xb3 – de springes over i
 *     divisionerne og lægges sidst). Spillet har ingen den turnering: altid 0 (rundetabellen ENG er lavet med +0xb3 = +0xb4 = 0).
 *   - FA Trophy [0x9cf6a0]: nation +0x11c & 4 (Conference kører – aldrig hos os) eller år 2001 → vinder/nr. 2 fra historikken
 *     (comp_util_get_latest_placed_club 0x4afd80, sted 0/1 – world-filens compHist 'cup:English FA Trophy', seneste år); ellers "vinderen" =
 *     klub 0, hvis den er i Conference (løkken 0x56fc81 går aldrig videre fra klub 0 – originalens fejl), og ingen nr. 2.
 *   - alle klubber: division ∈ {A Lower Division [0x9cf764], Premier, First, Second, Third} → springes over; Conference [0x9cf69c] → C;
 *     ellers landet England (+0x53) og højst 300 → A ("andre").
 *   - vinderen/nr. 2: i Conference → fjernes fra C (byttes med den sidste) og C's kvote 22 − 1; uden for ligaerne → fjernes fra A (findes
 *     den ikke: A's sidste → A[0] / A[1], 0x56fe91/0x56ff84) og A's kvote 38 − 1.
 *   - C: rand(n − 2) ↔ C[n − 1], rand(n − 2) ↔ C[n − 2] (0x56ffa7); A: 0x4afbd0(A, n, kvote) (qsort efter omdømme + min(3·kvote, n) ombytninger)
 *   - listen: A[0..kvote), C[0..kvote), vinderen, nr. 2, Third (ikke vinderen/nr. 2), Second, First (+ 60 ombytninger rand(24) ↔ rand(24)
 *     blandt de sidste 24, 0x570249), Premier – hver til listen har 152. */
export function cmFaCupEntrants(g: GameState, nation: number, year: number, rand: (n: number) => number): number[] {
  const ids = ENG_DIVS.map((n) => { const id = leagueId(g, n); return id ? +(/^CM(\d+)$/.exec(id)?.[1] ?? -1) : -1; });
  const [prm, first, second, third] = ids;
  const conf = cmConfDiv(g), lower = g.cmLowerDiv ?? -1;
  const skip = new Set([lower, prm, first, second, third]);
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const div = (c: Club | undefined) => (c ? divOf(g, c) : -1);
  let w: Club | undefined, ru: Club | undefined;
  if (year === 2001) {
    const h = g.cmCompHist?.[`cup:${FA_TROPHY}`]?.[0];
    if (h) { w = g.clubs[h[1]]; ru = h[2] >= 0 ? g.clubs[h[2]] : undefined; }
  } else {
    const c0 = g.clubs[0];
    if (c0 && div(c0) === conf) w = c0;
  }
  const A: Club[] = [], C: Club[] = [];
  for (const c of clubs) {
    const d = div(c);
    if (d < 0 || skip.has(d)) continue;
    if (d === conf) C.push(c);
    else if (c.nation === nation && A.length < 300) A.push(c);
  }
  let qC = 0x16, qA = 0x26;
  const remove = (arr: Club[], c: Club, at: number): void => {
    let found = false;
    for (let i = 0; i < arr.length; i++) if (arr[i] === c) { arr[i] = arr[arr.length - 1]; arr.pop(); found = true; }
    if (!found && arr.length) { const last = arr.pop()!; if (at < arr.length) arr[at] = last; else arr.push(last); }
  };
  const isConf = (c: Club) => div(c) === conf;
  const isOther = (c: Club) => { const d = div(c); return d >= 0 && !skip.has(d) && d !== conf; };
  if (w && isConf(w)) { const i = C.indexOf(w); if (i >= 0) { C[i] = C[C.length - 1]; C.pop(); } qC = 0x15; }
  else if (w && isOther(w)) { remove(A, w, 0); qA = 0x25; }
  if (ru && isConf(ru)) { const i = C.indexOf(ru); if (i >= 0) { C[i] = C[C.length - 1]; C.pop(); } qC--; }
  else if (ru && isOther(ru)) { remove(A, ru, 1); qA--; }
  // 0x56ffa7: to tilfældige Conference-klubber byttes om på de to sidste pladser
  const n = C.length;
  if (n >= 2) {
    const r1 = rand(n - 2), r2 = rand(n - 2);
    let t = C[r1]; C[r1] = C[n - 1]; C[n - 1] = t;
    t = C[r2]; C[r2] = C[n - 2]; C[n - 2] = t;
  }
  pickByRep(g, A, qA, rand);
  const out: number[] = [];
  for (const c of A.slice(0, Math.max(0, qA))) out.push(c.id);
  for (const c of C.slice(0, Math.max(0, qC))) out.push(c.id);
  if (w) out.push(w.id);
  if (ru) out.push(ru.id);
  const addDiv = (d: number, not: (Club | undefined)[]) => {
    for (const c of clubs) {
      if (out.length >= FA_ENTRANTS) return;
      if (div(c) === d && !not.includes(c)) out.push(c.id);
    }
  };
  addDiv(third, [w, ru]);
  addDiv(second, []);
  addDiv(first, []);
  for (let k = 0; k < 60 && out.length >= 24; k++) {
    const a = rand(24), b = rand(24);
    const i = out.length - 1 - a, j = out.length - 1 - b;
    const t = out[i]; out[i] = out[j]; out[j] = t;
  }
  addDiv(prm, []);
  return out;
}

// ------------------------------------------------------------------------------------------------ English Vans Trophy (30/11)
// EngAutoglassTrophy (vtabel 0x969894, ctor 0x56aa30 – spil startet med modulet g.cmVans): to sektioner med samme rundetabel ENG_VT
// (create_round_table 0x56ade0): Northern = trofæet selv (stage −1, +0x32 = 0x41d, listen +0xa7 = +0xb2[28..55] – 0x56b3c0) og Southern =
// underpokalen 0x56bab0 (Cup 0x522e00, stage 0, +0x32 = 0x41e, +0xb2[0..27]); R1 24 hold (de 24 første), R2 + de 4 sidste (plads 24–27),
// kvartfinale, semifinale og sektionsfinalen over to kampe. advance_stage 0x56bc50 → 0x56bce0: finalen (stage 1 = ENG_VT_F, neutral bane)
// mellem de to sektionsvindere ([nord, syd]) trækkes med det samme (0x51c410). Puljen: trofæets +0x28 = 400.000 (0x56ab77), men rundernes
// præmier +0x60/+0x64 er 0, og finalepokalen (0x522e00-argumentet +0x28 = 0) deler en tom pulje – ingen præmiepenge.

/** Vans Trophy'ens deltagere (+0xb6 = 56) */
export const VT_ENTRANTS = 56;

/** EngAutoglassTrophy::collect_entrants 0x56b730 → +0xb2 (56 klub-id'er: [0..27] = Southern, [28..55] = Northern) eller null (≠ 56 – ctor'en
 *  fejler, ingen turnering). Klubberne i klubtabellens rækkefølge (id'erne stiger som 0xae23b4):
 *   (1) division +0x57 ∈ {Second [0x9cf5c4], Third [0x9cf5c8]};
 *   (2) den første klub i Conference [0x9cf69c] med sidste sæsons division +0x5b = Third (nedrykkeren R – cmClubStat[2]);
 *   (3) Conference kører (nation +0x11c & 4 – aldrig hos os, cmFaCupEntrants): Conference-klubber med +0x57 = +0x5b = Conference efter placering
 *       +0x5f (≤ 6, derefter 7, 8 …), til listen er fuld; ellers T = op til 30 Conference-klubber ≠ R; T < 56 − n → klubber med nation England
 *       (+0x53) og uden division eller ≠ A Lower [0x9cf764] blandt klubberne uden landsholdene (0..[0xae235c] − 2·[0xae2350]) – stadig til 30;
 *       0x4afbd0(T, |T|, 56 − n) og T[0..56 − n) tilføjes;
 *   (4) n = 56 → qsort(alle, 0x53fd40: stadionets by +0x69 → +0x38 → breddegrad +0x23 stigende, uden by 0.0), derefter hver halvdel med
 *       0x4b0810 (omdømme +0x80 stigende). */
export function cmVansEntrants(g: GameState, nation: number, rand: (n: number) => number): number[] | null {
  const second = leagueId(g, ENG_DIVS[2]), third = leagueId(g, ENG_DIVS[3]);
  if (!second || !third) return null;
  const d2 = +(/^CM(\d+)$/.exec(second)?.[1] ?? -1), d3 = +(/^CM(\d+)$/.exec(third)?.[1] ?? -1);
  const conf = cmConfDiv(g), lower = g.cmLowerDiv ?? -1;
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const out: Club[] = [];
  for (const c of clubs) {
    const d = divOf(g, c);
    if (d >= 0 && (d === d2 || d === d3)) out.push(c);
    if (out.length === VT_ENTRANTS) break;
  }
  let R: Club | undefined;
  if (out.length < VT_ENTRANTS) {
    const last = (c: Club): number => { const s = g.cmClubStat?.[c.id]; return s && s.length > 2 ? s[2]! : -1; };
    R = clubs.find((c) => conf >= 0 && divOf(g, c) === conf && last(c) === d3);
    if (R) out.push(R);
  }
  // (3) Conference kører ikke (nation +0x11c & 4 = 0)
  const T: Club[] = [];
  for (const c of clubs) {
    if (conf >= 0 && divOf(g, c) === conf && c !== R) T.push(c);
    if (T.length === 30) break;
  }
  if (T.length < VT_ENTRANTS - out.length) {
    for (const c of clubs) {
      if (T.length === 30) break;
      if (c.nation !== nation) continue;
      const d = divOf(g, c);
      if (d < 0 || d !== lower) T.push(c);
    }
  }
  const k = VT_ENTRANTS - out.length;
  pickByRep(g, T, k, rand);
  for (let i = 0; i < k && i < T.length; i++) out.push(T[i]);
  if (out.length !== VT_ENTRANTS) return null;
  const lat = (c: Club): number => { const ci = g.cmCrowd?.[c.id]?.[4], src = g.cmCities; return ci !== undefined && ci >= 0 && src && 2 * ci < src.length ? src[2 * ci] : 0; };
  msvcQsort(out, (a, b) => { const x = lat(a), y = lat(b); return x < y ? -1 : x > y ? 1 : 0; });
  const half = VT_ENTRANTS >> 1;
  const byRep = (x: Club, y: Club) => s16(clubRepMem(g, x.id)) - s16(clubRepMem(g, y.id));
  const lo = out.slice(0, half), hi = out.slice(half);
  msvcQsort(lo, byRep); msvcQsort(hi, byRep);
  return [...lo, ...hi].map((c) => c.id);
}

/** Cup::randomize_round_teams 0x51e220 for en runde med `ties` kampe (rundens +0x1a): rundens pladser (kamp k: plads 2k = side a, 2k+1 = side b)
 *  kopieres til en liste – et hold, og dets plads i kampen bliver ledig (0xfffe, 0x51e3ae); en tom plads (−1: en uafgjort kamps vinder fra forrige
 *  runde) bliver en tom post (0xffff, 0x51e3b6), og PLADSEN BLIVER STÅENDE i kampen (exact-vt14 14/12: ledig = 0xfffe, 0x51e577/0x51e5b9 –
 *  oraklet FA Cup R2 18/11-01: R1's 6 omkampe står på deres plads, 88 rand). Listen blandes (for hver post i: rand(n) ↔ i, 0x51e491), tomme
 *  poster springes over (0x51e529), og hvert hold får en tilfældig kamp: start rand(ties), videre fremad (rundt), første gennemgang kun kampe
 *  uden lodtrukket hold (begge sider < 0: ledig eller tom), så kampe med en ledig side (gennemgangen bliver stående, 0x51e60f); begge sider
 *  ledige → rand(2) ≠ 0 = side a. `teams[s]` = plads s; null = tom plads, et negativt tal = en omkampsvinder (cmPendOf), der står på pladsen og
 *  kommer med i kampen (sættes op, når omkampen er afgjort); pladser ud over listen (manglende deltagere, 2026/27) er ledige. Resultatet [a, b] pr. kamp (set_home_teams_for_round: a hjemme) og `alone` =
 *  hold, hvis kamp har en tom side uden omkamp (set_up_round 0x51cb90 laver ingen kamp, 0x522950). */
export function cmRandomizeRound(teams: readonly (number | null)[], ties: number, rand: (n: number) => number, alone: number[] = []): [number, number][] {
  if (teams.length > 2 * ties) throw new Error('cmRandomizeRound: ingen ledig plads');
  const L: (number | null)[] = teams.map((c) => (c === null || c < 0 ? null : c));
  while (L.length < 2 * ties) L.push(null);
  for (let i = 0; i < L.length; i++) { const j = rand(L.length); const t = L[j]; L[j] = L[i]; L[i] = t; }
  // undefined = ledig plads (0xfffe); null = tom plads (−1); negativ = omkampsvinderens plads
  // pladser ud over listen (databasen mangler deltagere – 2026/27) er ledige som før
  const slot = (s: number): number | null | undefined => { const c = s < teams.length ? teams[s] : undefined; return c === null || (c !== undefined && c < 0) ? c : undefined; };
  const A: (number | null | undefined)[] = Array.from({ length: ties }, (_, k) => slot(2 * k)), B: (number | null | undefined)[] = Array.from({ length: ties }, (_, k) => slot(2 * k + 1));
  let pass = 0;
  for (const club of L) {
    if (club === null) continue;
    const start = rand(ties);
    let k = start;
    for (;;) {
      // første gennemgang: kampe uden et lodtrukket hold (begge sider < 0: ledig −2 eller tom −1, 0x51e5ab/0x51e5b4), så alle (0x51e577)
      const aFree = A[k] === undefined, bFree = B[k] === undefined;
      const noTeam = !((A[k] ?? -1) >= 0) && !((B[k] ?? -1) >= 0);
      if ((pass === 1 || noTeam) && (aFree || bFree)) {
        if (aFree && (!bFree || rand(2) !== 0)) A[k] = club; else B[k] = club;
        break;
      }
      k = k + 1 >= ties ? 0 : k + 1;
      if (k === start) {
        if (pass) throw new Error('cmRandomizeRound: ingen ledig plads');
        pass = 1;
      }
    }
  }
  const out: [number, number][] = [];
  for (let k = 0; k < ties; k++) {
    const a = A[k] ?? null, b = B[k] ?? null;
    if (a !== null && b !== null) out.push([a, b]);
    else if (a !== null || b !== null) alone.push((a ?? b)!);
  }
  return out;
}

/** rundens lodtrækningsdato (+0x00/+0x02: dag, årstillæg – 0x521e60) */
export function cmCupDrawDate(key: string, year: number, round: number): string | null {
  const r = roundsOf(key, year)?.[round - 1];
  if (!r) return null;
  const d = r[0];
  return cmDate(d[0], d[1], year + d[2], d[3]);
}

/** rundens [hold, kampe, nye, første nye] (+0x18/+0x1a/+0x1c/+0x1e) */
export function cmCupRoundShape(key: string, year: number, round: number): [number, number, number, number] | null {
  const r = roundsOf(key, year)?.[round - 1];
  return r ? [r[10], r[11], r[12], r[13]] : null;
}

// ------------------------------------------------------------------------------------------------ de øvrige landes pokaler (3/12-2026)
// DenCup (vtabel 0x969590): vt+8 0x551500 (ny sæson: listen +0xa7, rundetabellen +0xa3 og kamptræet +0xad frigives, +0x40 år + 1,
// collect_entrants 0x551240, set_up_rounds +0x8c, map_fixture_tree +0x94) – runderne trækkes derefter af Cup::update_for_date 0x51f890 /
// draw_round 0x51c410 som FA Cup'en (competitions.ts cmFaCupDay): ikke-seedet (+0x0d & 0x400 = 0), +0x0b & 4 = 0 → randomize_round_teams
// 0x51e220; +0x0b & 1 (DEN runde 1–6) → set_home_teams_for_round 0x51e870 spørger vt+0x90 = 0x522360 (cmCupHomeFirst).

/** divisionens id fra ligaens navn – kørende eller skjult (comp.dat-id'et i 'CM<id>'/'HCM<id>'); −1 uden */
function divIdByName(g: GameState, name: string): number {
  for (const [id, l] of Object.entries(g.leagues)) { const m = /^H?CM(\d+)$/.exec(id); if (m && l.name === name) return +m[1]; }
  return -1;
}

/** DenCup's antal deltagere (+0x3e = 0x5c, 0x551254) */
export const DEN_ENTRANTS = 92;

/** DenCup::collect_entrants 0x551240 → +0xa7 (klub-id'erne i listens rækkefølge; `nation` = Danmarks id i spillet). Klubberne i klubtabellens
 *  rækkefølge (id'erne stiger som 0xae23b4), fire gennemløb:
 *   (1) division +0x57 = "A Lower Division" [0x9cf764] og land +0x53 = [0x9cf2c0] (Danmark) – højst 48 (0x120 / 6 bytes, 0x55131c);
 *   (2) division = Danish Second Division [0x9cf5b4] og land Danmark; (3) Danish First Division [0x9cf5b0]; (4) Danish Premier Division
 *   [0x9cf5ac] (de to sidste uden landstjek) – hvert gennemløb til listen har 92. Svar 1, når der er 92; ellers 0 – ctor'en/vt+8 tjekker kun
 *  for −1 (ingen hukommelse), så pokalen spilles med de deltagere, der er (tomme pladser = oversiddere, cmRandomizeRound). */
export function cmDenCupEntrants(g: GameState, nation: number): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const out: number[] = [];
  const pass = (div: number, own: boolean, cap: number) => {
    if (div < 0) return;
    for (const c of clubs) if (out.length < cap && divOf(g, c) === div && (!own || c.nation === nation)) out.push(c.id);
  };
  pass(g.cmLowerDiv ?? -1, true, 48);
  pass(divIdByName(g, 'Danish Second Division'), true, DEN_ENTRANTS);
  pass(divIdByName(g, 'Danish First Division'), false, DEN_ENTRANTS);
  pass(divIdByName(g, 'Danish Premier Division'), false, DEN_ENTRANTS);
  return out;
}

/** comp.dat-id'et i en nøgleglobal ([0x9cf548..0x9cfa04] – cmKeyIds.ts), −1 uden */
const keyComp = (addr: number): number => KEY_COMP.get(addr) ?? -1;
const KEY_COMP = new Map(KEY_COMP_GLOBALS);

/** ScoFaCup's antal deltagere (+0x3e = 0x32, 0x7edb08) */
export const SCO_ENTRANTS = 50;

/** ScoFaCup::collect_entrants 0x7edaf0 → +0xa7 (klub-id'erne i listens rækkefølge; `nation` = Skotlands id i spillet). Klubberne i
 *  klubtabellens rækkefølge (id'erne stiger som 0xae23b4); T = lokal tabel (højst 30, 0x7edb9f/0x7edc1d):
 *   (1) land +0x53 = Skotland [0x9cf45c], ikke landshold (0x53b900) og division +0x57 = "A Lower Division" [0x9cf764] → T;
 *       0x4afbd0(T, |T|, 8) (qsort efter omdømme + min(24, |T|) ombytninger) og |T| = 8 (0x7edc19);
 *   (2) division = Scottish Third [0x9cf5e8] eller Second [0x9cf5e4] → T (fra plads 8, højst 30);
 *   0x4afb40(T, |T|): 3·|T| ombytninger rand(|T|) ↔ rand(|T|); listen = T;
 *   (3) Scottish First Division [0x9cf5e0] til 50; 20 ombytninger: i = n − rand(10) − 1, j = n − rand(10) − 1 (0x7edd2c);
 *   (4) Scottish Premier Division [0x9cf5dc] til 50. Svar 1, når der er 50 (rundetabellen SCO: R1 16, R2 + 12, R3 + 22). */
export function cmScoCupEntrants(g: GameState, nation: number, rand: (n: number) => number): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const lower = g.cmLowerDiv ?? -1;
  const [prm, first, second, third] = [0x9cf5dc, 0x9cf5e0, 0x9cf5e4, 0x9cf5e8].map(keyComp);
  let T: Club[] = [];
  for (const c of clubs) {
    if (T.length >= 30) break;
    if (lower >= 0 && c.nation === nation && divOf(g, c) === lower) T.push(c);
  }
  pickByRep(g, T, 8, rand);
  T = T.slice(0, 8);
  for (const c of clubs) {
    if (T.length >= 30) break;
    const d = divOf(g, c);
    if (d >= 0 && (d === third || d === second)) T.push(c);
  }
  const n = T.length;
  for (let k = 0; k < 3 * n; k++) { const a = rand(n), b = rand(n); const t = T[a]; T[a] = T[b]; T[b] = t; }
  const out = T.map((c) => c.id);
  const addDiv = (d: number) => { if (d >= 0) for (const c of clubs) { if (out.length >= SCO_ENTRANTS) return; if (divOf(g, c) === d) out.push(c.id); } };
  addDiv(first);
  const cnt = out.length;
  for (let k = 0; k < 20; k++) {
    const i = ((cnt - rand(10) - 1) << 24) >> 24, j = ((cnt - rand(10) - 1) << 24) >> 24;
    if (i < 0 || j < 0) continue;
    const t = out[i]; out[i] = out[j]; out[j] = t;
  }
  addDiv(prm);
  return out;
}

/** PorCup's antal deltagere (+0x3e = 0xa4, 0x7ce234) */
export const POR_ENTRANTS = 164;

/** PorCup::collect_entrants 0x7ce220 → +0xa7 (`nation` = Portugals id i spillet). Klubberne i klubtabellens rækkefølge, B-hold (0x540a50(klub,
 *  &ud, 1) ≠ 0 og ud = 0 – cmBTeam.linkedClub) springes over i (1) og (2):
 *   (1) division +0x57 ∈ {II B South [0x9cf61c], II B Central [0x9cf618], II B North [0x9cf614], [0x9cf7c0]} – højst 128 (0x300 / 6);
 *   (2) division = [0x9cf620] eller (A Lower [0x9cf764] og land +0x53 = Portugal [0x9cf434]) – stadig højst 128;
 *   (3) Second League [0x9cf610] og (4) Premier League [0x9cf60c] til 164; til sidst én ombytning: listen[n − 1] ↔ listen[n − rand(18) − 1]
 *   (0x7ce4e9). Rundetabellen POR: R1 128 (plads 0–127), R2 + 18 (128–145), R3 + 17, R4 + 1 (163). */
export function cmPorCupEntrants(g: GameState, nation: number, rand: (n: number) => number): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const lower = g.cmLowerDiv ?? -1;
  const [prm, second, bNorth, bCentral, bSouth, d51, d106] = [0x9cf60c, 0x9cf610, 0x9cf614, 0x9cf618, 0x9cf61c, 0x9cf620, 0x9cf7c0].map(keyComp);
  const bTeam = (c: Club) => linkedClub(g, c.id)?.first === false;
  const out: number[] = [];
  for (const c of clubs) {
    const d = divOf(g, c);
    if (d >= 0 && (d === bSouth || d === bCentral || d === bNorth || d === d106) && out.length < 128 && !bTeam(c)) out.push(c.id);
  }
  for (const c of clubs) {
    const d = divOf(g, c);
    if (d >= 0 && (d === d51 || (d === lower && c.nation === nation)) && out.length < 128 && !bTeam(c)) out.push(c.id);
  }
  for (const d of [second, prm]) {
    if (d < 0) continue;
    for (const c of clubs) { if (out.length >= POR_ENTRANTS) break; if (divOf(g, c) === d) out.push(c.id); }
  }
  const n = out.length;
  const j = n - rand(18) - 1;
  if (n > 0 && j >= 0) { const t = out[n - 1]; out[n - 1] = out[j]; out[j] = t; }
  return out;
}

/** de pokaler, hvis collect_entrants er porteret (nøgle → klassens liste) – resten bruger setupCup's egen lodtrækning. `rand` = pokalens egen
 *  talrække (cmCupEntrantsRand) */
export const CM_CUP_ENTRANTS: Record<string, (g: GameState, nation: number, rand: (n: number) => number, seed?: number[], year?: number) => number[]> = {
  DEN: cmDenCupEntrants, SCO: cmScoCupEntrants, POR: cmPorCupEntrants, GER: (g, n, r, s) => cmGerCupEntrants(g, n, r, s),
  FRA: (g, n, _r, _s, y) => cmFraCupEntrants(g, n, y ?? 2001), SWE: cmSweCupEntrants, NOR: (g, n, _r, s) => cmNorCupEntrants(g, n, s),
};
// NOR (3/12): NorCup's konstruktør 0x78f020 (fra Norges opsætning 0x836050 på databasens dato 1/1) får spilstartens år [0xdd6eca] (2001) – R1
// trækkes 4/4 (kampe 2/5). Forkørslen 0x5cc850 kører 0x51f890 og dagens kampe hver dag fra 1/1, så R1–R4 trækkes og spilles før en start i juli
// (competitions.ts cmNatCupPrerun); en kamp med passeret dato flyttes af add_fixture 0x5aa680 → 0x5ab510. Næste sæson: vt+8 0x78fb90 (år + 1,
// 0x78f890, rundetabellen vt+0x8c) = setupCup ved Norges sæsonskifte.

/** EngCcCup's antal deltagere (+0x3e = 0x5c, 0x56ccd4) */
export const LC_ENTRANTS = 92;

/** EngCcCup::collect_entrants 0x56ccc0 (fra update_for_date vt+0x14 0x56caf0, når +0x45 = 0 og årets +0x439 = +0x40) → +0xa7 (6 byte pr. post:
 *  klub, +4 seedningen, +5 = 0) og +0xb2 (antal i Europa, højst 12). Klubberne i klubtabellens rækkefølge, kun klubber uden europæisk
 *  turnering (+0x1db = −1 – `inEurope` er dem med):
 *   (1) Third [0x9cf5c8] og (2) Second [0x9cf5c4]: +4 = 0;
 *   (3) First [0x9cf5c0]: sidste sæsons division +0x5b = Premier → 0x46 − placering +0x5f, = First → 0x28 − placering, ellers 0;
 *   (4) Premier [0x9cf5bc]: +0x5b = Premier → 0x78 − placering, = First → 0x64 − placering, ellers 0;
 *   (5) klubber i en af de fire divisioner med +0x1db ≠ −1: +4 = 0x78, +0xb2 + 1.
 *  qsort(92, 6, 0x5221c0: +4 (signed byte) stigende, derefter omdømme +0x80 stigende) – msvc-qsort; derefter +4 efter den nuværende division
 *  +0x57: Premier 1, First 2, ellers 3 (0x56d0a8). Svar 0 (ingen turnering), når listen ikke har 92. create_round_table 0x56c570: R1 = posterne
 *  [0, 56 + 2k), R2 nye [56 + 2k, 92 − k) (36 − 3k), R3 nye [92 − k, 92); R1–R2 +0x0d = 0x403 (seedet: sort_round_teams 0x51d2d0), R3– 3/0x203. */
export function cmLeagueCupEntrants(g: GameState, inEurope: Set<number>, seed: number[] = []): { ent: number[]; euros: number } | null {
  const [prem, first, second, third] = ENG_DIVS.map((n) => { const id = leagueId(g, n); const m = id ? /^CM(\d+)$/.exec(id) : null; return m ? +m[1] : -2; });
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const last = (c: Club): [number, number] => { const s = g.cmClubStat?.[c.id]; return s && s.length > 3 ? [s[2]!, s[3]!] : [-1, 0]; };
  const E: { c: number; f: number }[] = [];
  let euros = 0;
  const pass = (div: number, f: (c: Club) => number) => {
    for (const c of clubs) { if (E.length === LC_ENTRANTS) return; if (divOf(g, c) === div && !inEurope.has(c.id)) E.push({ c: c.id, f: (f(c) << 24) >> 24 }); }
  };
  pass(third, () => 0);
  pass(second, () => 0);
  pass(first, (c) => { const [d, p] = last(c); return d === prem ? 0x46 - p : d === first ? 0x28 - p : 0; });
  pass(prem, (c) => { const [d, p] = last(c); return d === prem ? 0x78 - p : d === first ? 0x64 - p : 0; });
  for (const c of clubs) {
    if (E.length === LC_ENTRANTS) break;
    const d = divOf(g, c);
    if ((d === prem || d === first || d === second || d === third) && inEurope.has(c.id)) { E.push({ c: c.id, f: 0x78 }); euros++; }
  }
  msvcQsort(E, (x, y) => x.f - y.f || s16(clubRepMem(g, x.c)) - s16(clubRepMem(g, y.c)));
  if (E.length !== LC_ENTRANTS) return null;
  for (const e of E) { const d = divOf(g, g.clubs[e.c]); seed.push(d === prem ? 1 : d === first ? 2 : 3); }
  return { ent: E.map((e) => e.c), euros: Math.min(euros, 12) };
}

/** GerCup's antal deltagere (+0x3e = 0x40, 0x5d9385) */
export const GER_ENTRANTS = 64;

/** GerCup::collect_entrants 0x5d9370 → +0xa7 (klub-id'erne i listens rækkefølge, −1 = tom post) og postens +4 (seedningen – `seed`, samme
 *  rækkefølge; +5 = 0). `nation` = Tysklands id i spillet. Klubberne i klubtabellens rækkefølge:
 *   (1) uden landsholdene: division +0x57 ≠ 0 og ((+0x60 ≠ 0 og division = [0x9cf564] (105)) eller (land +0x53 = Tyskland [0x9cf314] og division =
 *       A Lower [0x9cf764])), ikke B-hold (0x540a50(klub, &ud, 1) ≠ 0 og ud = 0 – cmBTeam.linkedClub): sidste sæsons division +0x5b = 2. BL
 *       [0x9cf550] og færre end 4 sådanne (0x5d9516: ebp < 0x18) → listen med +4 = 2; ellers T (højst 700). +0x60 findes ikke i world-filen, og
 *       ingen klub har division 105 – den gren er altid falsk her.
 *   (2) 0x4afbd0(T, |T|, 24); T[0..] → listen med +4 = 2, til den har 28 (0xa8 / 6) – hver kopieret T-plads nulstilles (0x5d95f4); den næste
 *       løkke (0x5d95fc) kopierer T forfra igen til 28 (de nulstillede pladser → tomme poster, kun når T er for kort).
 *   (3) 2. BL [0x9cf550] til 64: +4 = 2, når +0x5b ≠ 0 og hverken 2. BL eller 1. BL [0x9cf54c] (oprykkere), ellers 1.
 *   (4) 1. BL [0x9cf54c] til 64: +4 = 1. Svar 1, når der er 64. Rundetabellen GER: R1 64 (32 kampe), R1–R3 seedet (+0x0d = 0x403). */
export function cmGerCupEntrants(g: GameState, nation: number, rand: (n: number) => number, seed: number[] = []): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const lower = g.cmLowerDiv ?? -1;
  const [bl1, bl2] = [0x9cf54c, 0x9cf550].map(keyComp);
  const last = (c: Club): number => { const s = g.cmClubStat?.[c.id]; return s && s.length > 2 ? s[2]! : -1; };
  const bTeam = (c: Club) => linkedClub(g, c.id)?.first === false;
  const out: number[] = [];
  const put = (cid: number, f: number) => { out.push(cid); seed.push(f); };
  const T: (Club | null)[] = [];
  let rel = 0;
  for (const c of clubs) {
    const d = divOf(g, c);
    if (d < 0 || lower < 0 || c.nation !== nation || d !== lower || bTeam(c)) continue;
    if (bl2 >= 0 && last(c) === bl2 && rel < 4) { put(c.id, 2); rel++; } else if (T.length < 700) T.push(c);
  }
  const nT = T.length;
  pickByRep(g, T as Club[], 24, rand);
  for (let i = 0; i < nT && out.length < 28; i++) { put(T[i]!.id, 2); T[i] = null; }
  for (let i = 0; i < nT && out.length < 28; i++) put(T[i]?.id ?? -1, 2);
  if (bl2 >= 0) for (const c of clubs) {
    if (out.length >= GER_ENTRANTS) break;
    if (divOf(g, c) !== bl2) continue;
    const l = last(c);
    put(c.id, l >= 0 && l !== bl2 && l !== bl1 ? 2 : 1);
  }
  if (bl1 >= 0) for (const c of clubs) { if (out.length >= GER_ENTRANTS) break; if (divOf(g, c) === bl1) put(c.id, 1); }
  return out;
}

/** GerCup vt+0x90 = 0x5d9930(a, b): præcis den ene i 1. BL [0x9cf54c] eller 2. BL [0x9cf550] → den anden (amatøren) svares (b → siderne
 *  byttes i set_home_teams_for_round 0x51e870); begge eller ingen → 0. Svar true = side a hjemme. */
export function cmGerCupHomeFirst(g: GameState, a: number, b: number): boolean {
  const [bl1, bl2] = [0x9cf54c, 0x9cf550].map(keyComp);
  const pro = (cid: number) => { const c = g.clubs[cid]; const d = c ? divOf(g, c) : -1; return d >= 0 && (d === bl1 || d === bl2); };
  return !(pro(a) && !pro(b));
}

/** NorCup's antal deltagere (+0x3e = 0x80, 0x78f8a8) */
export const NOR_ENTRANTS = 128;

/** NorCup::collect_entrants 0x78f890 → +0xa7 og postens +4 (`seed`). `nation` = Norges id i spillet. Klubberne i klubtabellens rækkefølge; klubber,
 *  hvis korte navn (+0x38) indeholder "2" (strstr 0x945a60 med 0xa6973c – reserveholdene), springes over:
 *   (1) land +0x53 ≠ 0 og division +0x57 ∈ {[0x9cf6c4..0x9cf6e0] (2. divisions grupper), First [0x9cf6c0], Premier [0x9cf6bc]} – +4 = 1 for
 *       Premier, ellers 0 (en klub med pokalen selv som division får division 0 – 0x78f94b; kan ikke ske her);
 *   (2) land ≠ 0 og division = [0x9cf738] – +4 = 0; (3) uden landsholdene: land = Norge [0x9cf408] og ingen division – +4 = 0;
 *   hvert gennemløb til 128. Svar 1, når der er 128. Rundetabellen NOR: R1 128 (64 kampe), R1–R2 seedet (+0x0d = 0x403). */
export function cmNorCupEntrants(g: GameState, nation: number, seed: number[] = []): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const prm = keyComp(0x9cf6bc), d346 = keyComp(0x9cf738);
  const set1 = new Set([0x9cf6c4, 0x9cf6c8, 0x9cf6cc, 0x9cf6d0, 0x9cf6d4, 0x9cf6d8, 0x9cf6dc, 0x9cf6e0, 0x9cf6c0, 0x9cf6bc].map(keyComp).filter((d) => d >= 0));
  const two = (c: Club) => (c.short ?? c.name).includes('2');
  const out: number[] = [];
  const put = (cid: number, f: number) => { out.push(cid); seed.push(f); };
  for (const c of clubs) { const d = divOf(g, c); if (d >= 0 && set1.has(d) && out.length < NOR_ENTRANTS && c.nation >= 0 && !two(c)) put(c.id, d === prm ? 1 : 0); }
  for (const c of clubs) { if (out.length >= NOR_ENTRANTS) break; const d = divOf(g, c); if (c.nation >= 0 && d >= 0 && d === d346 && !two(c)) put(c.id, 0); }
  for (const c of clubs) { if (out.length >= NOR_ENTRANTS) break; if (c.nation === nation && divOf(g, c) < 0 && !two(c)) put(c.id, 0); }
  return out;
}

/** SweCup's antal deltagere (+0xb6 = 0xf4, 0x88da33) */
export const SWE_ENTRANTS = 244;

/** SweCup::collect_entrants 0x88da20 → +0xb2 (244 pladser, −1 = tom). Klubberne i klubtabellens rækkefølge:
 *   (1) division +0x57 = [0x9cf7c8] (uden loft); (2) land +0x53 = Sverige [0x9cf4a8] og division = [0x9cf6ac] – til 214 (244 − 30);
 *   (3) division = First [0x9cf5f0] til 244; 0x4afb40(de sidste 16 indsatte, 16) – 3·16 ombytninger rand(16) ↔ rand(16);
 *   (4) division = Premier [0x9cf5ec] til 244; qsort(de første 232, 0x53fd40: stadionets by → breddegrad stigende, tom = lige).
 *   Derefter 8 bidder i en ny liste (0x88dc57): bid k lige = 30 (de næste 28 ikke-tomme forfra + 2 af de 12 sidste), ulige = 31 (30 + 1);
 *   de 12 sidste trækkes med 232 + rand(12) til en ikke-tom plads og lægges bagfra i bidden. Selve pokalen (stage −1) får de første 30
 *   (0x88d5a0), undergrupperne stage 0..6 (0x88dda0: lige 31, ulige 30) de næste. */
export function cmSweCupEntrants(g: GameState, nation: number, rand: (n: number) => number): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const [d108, d97, first, prm] = [0x9cf7c8, 0x9cf6ac, 0x9cf5f0, 0x9cf5ec].map(keyComp);
  const L: (Club | null)[] = [];
  for (const c of clubs) { if (L.length >= SWE_ENTRANTS) break; const d = divOf(g, c); if (d >= 0 && d === d108) L.push(c); }
  for (const c of clubs) { const d = divOf(g, c); if (c.nation === nation && d >= 0 && d === d97 && L.length < SWE_ENTRANTS - 30) L.push(c); }
  for (const c of clubs) { const d = divOf(g, c); if (d >= 0 && d === first && L.length < SWE_ENTRANTS) L.push(c); }
  // 0x4afb40(&liste[n − 16], 16)
  const n0 = L.length - 16;
  for (let k = 0; k < 48; k++) { const i = n0 + rand(16), j = n0 + rand(16); if (i >= 0 && j >= 0) { const t = L[i]; L[i] = L[j]; L[j] = t; } }
  for (const c of clubs) { const d = divOf(g, c); if (d >= 0 && d === prm && L.length < SWE_ENTRANTS) L.push(c); }
  while (L.length < SWE_ENTRANTS) L.push(null);
  const lat = (c: Club): number => { const ci = g.cmCrowd?.[c.id]?.[4], src = g.cmCities; return ci !== undefined && ci >= 0 && src && 2 * ci < src.length ? src[2 * ci] : 0; };
  const head = L.slice(0, 232);
  msvcQsort(head, (a, b) => { if (!a || !b) return 0; const x = lat(a), y = lat(b); return x < y ? -1 : x > y ? 1 : 0; });
  for (let i = 0; i < 232; i++) L[i] = head[i];
  const out: number[] = new Array(SWE_ENTRANTS).fill(-1);
  let pos = 0;
  for (let k = 0; k < 8; k++) {
    const size = k % 2 === 0 ? 30 : 31, top = k % 2 === 0 ? 2 : 1;
    for (let c = 0, i = 0; c < size - top && i < SWE_ENTRANTS; i++) { const x = L[i]; if (x) { out[pos + c++] = x.id; L[i] = null; } }
    for (let t = top, e = size; t > 0 && L.slice(232).some((x) => x); t--, e--) {
      let j = 232 + rand(12);
      while (!L[j]) j = 232 + rand(12);
      out[pos + e - 1] = L[j]!.id; L[j] = null;
    }
    pos += size;
  }
  return out;
}

/** SWE's grupper som originalen (vt+8 0x88d690): gruppe 0 = selve pokalen (stage −1, de første 30 – tabellen SWE_G1), gruppe 1..7 =
 *  under-pokalerne stage 0..6 (0x88dda0 – lige stage 31 = SWE_G0, ulige 30 = SWE_G1) med de næste ikke-tomme fra listen */
export function cmSweGroups(ent: number[]): number[][] {
  const G = [ent.slice(0, 30)];
  const rest = ent.slice(30).filter((c) => c >= 0);
  for (let s = 0, p = 0; s < 7; s++) { const n = s % 2 === 0 ? 31 : 30; G.push(rest.slice(p, p + n)); p += n; }
  return G;
}
/** gruppens rundetabel (stage −1 og ulige = 28 + 2, lige = 30 + 1 – SweCup::create_round_table 0x88cf40) */
export const cmSweGroupKey = (group: number): string => (group > 0 && (group - 1) % 2 === 0 ? 'SWE_G0' : 'SWE_G1');

/** FraCup's antal deltagere (+0x3e = 0xde, 0x5baa64) */
export const FRA_ENTRANTS = 222;

/** FraCup::collect_entrants 0x5baa50 (vtabel 0x96a864; fra vt+8 0x5bae50) → +0xa7 (klub-id'erne i listens rækkefølge; +4/+5 = 0). `nation` =
 *  Frankrigs id i spillet, `year` = pokalens år +0x40. Klubberne i klubtabellens rækkefølge; amatørgrænsen L = 184 i 2001 (+0x40 = 0x7d1),
 *  ellers 182 (0x5bab7f: 0xb8 − 2·(år ≠ 2001)):
 *   (1) division +0x57 = National [0x9cf5d4] – uden grænse;
 *   (2) division = A Lower [0x9cf764] og reservedivisionen +0x60 = CFA [0x9cf5d8] (sat af Nationals nedrykning 0x5bc957 – club.dat's +0x60
 *       ligger ikke i world-filen, og spillet nedrykker ikke til A Lower med +0x60 – grenen er tom her), til L;
 *   (3) land +0x53 = Frankrig [0x9cf300], division = A Lower og +0x60 = 0, til L;
 *   (4) uden landsholdene (de sidste 2·[0xae2350] klubber – her: klubber uden club.dat-post i cmFinRaw): land = Frankrig og ingen division, til L;
 *   (5) Second [0x9cf5d0] og (6) First [0x9cf5cc] til 222. Svar 1, når der er 222 – ellers 0, og pokalen spilles med de deltagere, der er (tomme
 *  pladser = oversiddere). Rundetabellen FRA (0x5ba3f0): R1 [0, 40), R2 nye [40, 204), R4 nye [204, 222); fra R2 +0x0b & 1 → vt+0x90 0x5bb030. */
export function cmFraCupEntrants(g: GameState, nation: number, year: number): number[] {
  const clubs = Object.values(g.clubs).sort((a, b) => a.id - b.id);
  const [d1, d2, nat] = [0x9cf5cc, 0x9cf5d0, 0x9cf5d4].map(keyComp);
  const lower = g.cmLowerDiv ?? -1;
  const cap = year === 2001 ? 0xb8 : 0xb6;
  const out: number[] = [];
  if (nat >= 0) for (const c of clubs) if (divOf(g, c) === nat) out.push(c.id);
  if (lower >= 0) for (const c of clubs) { if (out.length >= FRA_ENTRANTS) break; if (c.nation === nation && divOf(g, c) === lower && out.length < cap) out.push(c.id); }
  for (const c of clubs) {
    if (out.length >= FRA_ENTRANTS) break;
    if (c.nation === nation && divOf(g, c) < 0 && g.cmFinRaw?.[c.id] !== undefined && out.length < cap) out.push(c.id);
  }
  for (const d of [d2, d1]) if (d >= 0) for (const c of clubs) { if (out.length >= FRA_ENTRANTS) break; if (divOf(g, c) === d) out.push(c.id); }
  return out;
}

/** FraCup vt+0x90 = 0x5bb030(a, b) (set_home_teams_for_round 0x51e870 med +0x0b & 1; svaret b → siderne byttes): a uden division → 0;
 *  a i First [0x9cf5cc]: b uden division eller b hverken i First eller Second [0x9cf5d0] → b; a i Second: b uden division eller b's division
 *  +0x69 < Nationals [0x9cf5d4] +0x69 → b; a i National: b uden division eller b's +0x69 < CFA's [0x9cf5d8] +0x69 → b; ellers 0.
 *  Svar true = side a hjemme. */
export function cmFraCupHomeFirst(g: GameState, a: number, b: number): boolean {
  const [d1, d2, nat, cfa] = [0x9cf5cc, 0x9cf5d0, 0x9cf5d4, 0x9cf5d8].map(keyComp);
  const div = (cid: number) => { const c = g.clubs[cid]; return c ? divOf(g, c) : -1; };
  const rep = (d: number) => s16(g.cmCompRep?.[d] ?? 0);
  const da = div(a), db = div(b);
  if (da < 0) return true;
  if (da === d1) return !(db < 0 || (db !== d1 && db !== d2));
  if (da === d2) return !(db < 0 || rep(db) < rep(nat));
  if (da === nat) return !(db < 0 || rep(db) < rep(cfa));
  return true;
}

/** Cup::sort_round_teams 0x51d2d0 (rundens +0x0d & 0x400 – den seedede lodtrækning; draw_round 0x51c4df). `teams` = rundens pladser i kampenes
 *  rækkefølge (a, b, a, b …; uden plads = tom), `flag(klub)` = deltagerpostens +4 (seedningen, signed byte):
 *   - 0x51d3ee: for hver kamp k og side a, b en post {hold, link, flag}; tom side → flag 0xff, og siden forbliver tom (−1), ellers −2 (ledig).
 *   - qsort(poster, 7, 0x51ebc0: flag faldende) – msvc-qsort.
 *   - hver post (stop ved den første med flag 0xff): start = rand(kampe), k = start; gennemgang 0 (0x51d709) kun kampe, hvor ingen side har et
 *     hold; gennemgang 1 (0x51d5af – bliver stående for resten af posterne) enhver kamp med en ledig side; landsreglen (+0x0b & 4, kun i
 *     gennemgang 1): ikke mod en klub fra samme land (+0x53) – efter en hel runde i gennemgang 1 slås den fra (0x51d762); en hel runde mere = fejl
 *     (0x51d94d). Side a ledig → kandidat; side b ledig og a-kandidat → rand(2) ≠ 0 = side a, ellers side b; kun a → side a; ellers næste kamp
 *     (rundt). Hjemmebanen sættes bagefter af set_home_teams_for_round 0x51e870.
 *  Resultatet [a, b] pr. kamp og `alone` = hold uden modstander (en tom side). */
export function cmSortRoundTeams(teams: number[], ties: number, flag: (club: number) => number, rand: (n: number) => number,
  sep: boolean, nationOf: (club: number) => number | undefined, alone: number[] = []): [number, number][] {
  if (teams.length > 2 * ties) throw new Error('cmSortRoundTeams: ingen ledig plads');
  const EMPTY = -1, FREE = -2;
  const A: number[] = new Array(ties).fill(EMPTY), B: number[] = new Array(ties).fill(EMPTY);
  const E: { t: number; f: number }[] = [];
  for (let k = 0; k < ties; k++) for (let s = 0; s < 2; s++) {
    const t = teams[2 * k + s];
    if (t === undefined) { E.push({ t: EMPTY, f: -1 }); continue; }
    E.push({ t, f: ((flag(t) & 0xff) << 24) >> 24 });
    if (s === 0) A[k] = FREE; else B[k] = FREE;
  }
  msvcQsort(E, (x, y) => y.f - x.f);
  const same = (x: number, y: number) => { const a = nationOf(x), b = nationOf(y); return a !== undefined && b !== undefined && a === b; };
  let pass = 0;
  for (const e of E) {
    if (e.f === -1) break;
    const start = rand(ties);
    let k = start;
    for (;;) {
      let side = 0, aSel = false;
      if (pass) {
        if (A[k] === FREE && !(sep && B[k] >= 0 && same(e.t, B[k]))) aSel = true;
        if (B[k] === FREE) {
          if (aSel && rand(2) !== 0) side = 1;
          else if (sep && A[k] >= 0 && same(e.t, A[k])) side = aSel ? 1 : 0;
          else side = 2;
        } else side = aSel ? 1 : 0;
      } else if (A[k] < 0 && B[k] < 0) {
        if (A[k] === FREE) aSel = true;
        if (B[k] === FREE) side = aSel && rand(2) !== 0 ? 1 : 2;
        else side = aSel ? 1 : 0;
      }
      if (side === 1) { A[k] = e.t; break; }
      if (side === 2) { B[k] = e.t; break; }
      k = k + 1 >= ties ? 0 : k + 1;
      if (k === start) {
        if (!pass) pass = 1;
        else if (sep) sep = false;
        else throw new Error('cmSortRoundTeams: ingen ledig plads');
      }
    }
  }
  const out: [number, number][] = [];
  for (let k = 0; k < ties; k++) {
    if (A[k] >= 0 && B[k] >= 0) out.push([A[k], B[k]]);
    else if (A[k] >= 0 || B[k] >= 0) alone.push(A[k] >= 0 ? A[k] : B[k]);
  }
  return out;
}

/** rundens +0x0d (kampflagene – 0x400 = seedet lodtrækning, 0x51c4c7) */
export function cmCupRoundMatchFlags(key: string, year: number, round: number): number {
  return roundsOf(key, year)?.[round - 1]?.[5] ?? 0;
}

/** set_home_teams_for_round 0x51e870 med +0x0b & 1 → klassens vt+0x90: GerCup 0x5d9930, FraCup 0x5bb030, ellers Cup 0x522360 (cmCupHomeFirst) */
export function cmCupHome(g: GameState, key: string, a: number, b: number): boolean {
  return key === 'GER' ? cmGerCupHomeFirst(g, a, b) : key === 'FRA' ? cmFraCupHomeFirst(g, a, b) : cmCupHomeFirst(g, a, b);
}

/** rundens +0x0b (b0b – 0x51e8b2) */
export function cmCupRoundFlags(key: string, year: number, round: number): number {
  return roundsOf(key, year)?.[round - 1]?.[4] ?? 0;
}

/** set_home_teams_for_round 0x51e870 med +0x0b & 1: vt+0x90 = Cup 0x522360(a, b) sammenligner divisionernes +0x69 (word – cmCompRep; uden
 *  division 0): a's < b's → a, lige → 0, ellers b; svaret b → siderne byttes (b hjemme). Svar true = side a hjemme. */
export function cmCupHomeFirst(g: GameState, a: number, b: number): boolean {
  const rep = (cid: number) => { const c = g.clubs[cid]; const d = c ? divOf(g, c) : -1; return d >= 0 ? s16(g.cmCompRep?.[d] ?? 0) : 0; };
  return rep(a) <= rep(b);
}
