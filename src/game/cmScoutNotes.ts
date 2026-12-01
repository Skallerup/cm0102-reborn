// Spejderens kampnoter for en overvåget klub (Scout → Club, PLAYER_SEARCH +0x170/+0x190) og personprofilens «Scout Report» (cm0102.exe 3.9.68).
//
//   0x7b5d84 PLAYER_SEARCH::scout_match  listen overvåger en klub (+0x190 ≥ 0, objektet +0x170 ≠ 0), og klubben er hjemme- eller udeholdet
//                                       (fixture +0xc/+0x10) → 0x7bd310(fixture, resultat) – før dagsvagten +0x1a5 og landets dækning; ikke efter
//                                       en «hurtig» kamp (resultat +0x4c, 0x7b5d79).
//   0x7bd310 (noterne)                  1) poster for personer, der ikke længere er i klubben (person +0x39 ≠ klubben), ryddes (id −1, +4/+0x1a0/
//                                       +0x1a1 = 0) – genererede personer (id ≥ [0xae2364]) røres ikke. 2) klubbens side i kampen; pr. plads 0..19:
//                                       id −1 eller +4 = −1 → over; plads > 10 uden indskiftning (+0x32 = 0xff) → over; genereret → over.
//                                       (0x7bd44a: klubbens manager +0xcf og 0x600a50 – kendskabet 0x5b09d0(…, 0) – cmKnow.ts, ikke her.)
//                                       0x7bd700(person, 1): posten (eller den første ledige); +4 (set i alt) + 1; ringen af 10 kampe: +0x1a1 antal,
//                                       +0x1a0 den ældste – fuld → den ældste overskrives og +0x1a0 rykker. Kampen (0x29 bytes):
//                                       +0 dag, +2 år, +4 modstanderen (negativ ved turneringen [0x9cf684]), +8/+9 egne/modstanderens mål,
//                                       +0xa fixture +8, +0xe 0x4afa80 (1 H, 2 A, 3 N), +0xf minutterne, +0x10..+0x27 resultatpostens tællere,
//                                       +0x28 1 startede, 5 startede og blev skiftet ud, 2 kom ind, 6 kom ind og blev skiftet ud.
//                                       Minutterne: starter – udvist (+0x34), ellers skiftet ud (+0x30), ellers kampens længde (+0x4d);
//                                       indskiftet – samme minus indskiftningen (+0x32).
//   0x7f8610 (personprofilen)           menneskets klub: den første af de ti lister, der overvåger personens klub og har objektet → 0x7bd700(person, 0)
//                                       (≠ 0 → ▸-menuens «Scout Report», 0x8751ca/0x875282/0x87538b, side 2 = 0x87bd49–0x87ccf2).
//   0x7bd830(k)                         den k'te kamp fra den ældste (+0x1a0 + k mod 10), k < +0x1a1.
//
// Tællerne +0x10..+0x27 (resultatposten 0x729ff0 ← MATCH_PLAYER): +0x10 mål (+0x21), +0x11 assists (+0x27), +0x12 mål imod (+0x22), +0x13 gule
// (+0x2c), +0x14 røde (+0x2d), +0x15 karakteren (+0x35), +0x16..+0x1f (+0x3e..+0x47 = MP +1..+9, +0x12: afleveringer, nåede, nøgleafleveringer,
// tacklinger, vundne, nøgletacklinger, hovedstød, vundne, nøglehovedstød, opsnapninger), +0x20 driblinger (+0x28), +0x21 skud (+0x25), +0x22 på
// mål (+0x26), +0x23 frispark begået (+0x29), +0x24 frispark fået (+0x2a), +0x25 offside (+0x2b), +0x26 straffespark (+0x23), +0x27 straffemål (+0x24).
// MP +3/+6/+9/+0x12/+0x14/+0x15/+0x13 (resultatposten +0x40/+0x43/+0x46/+0x47/+0x29/+0x2a/+0x2b, 0x72a8d1–0x72a9a3) kommer fra linjens `cmx`
// (gittermotoren, adapter.ts); kampe uden dem (zonemotoren) giver 0.
// Ingen tilfældige tal – noterne ændrer intet i spillet.
import type { Fixture, GameState, MatchReport, PlayerMatchLine, Staff } from './types';
import { isHumanClub } from './humans';
import { cmGenerated, ratingByte } from './cmPlayerData';

/** én kamp (0x29 bytes) */
export interface CmScoutNote {
  /** +0/+2 kampens dato */
  d: string;
  /** +4 modstanderen */
  opp: number;
  /** +8/+9 */
  gf: number; ga: number;
  /** +0xa fixture */
  fx: number;
  /** +0xe 1 H, 2 A, 3 N */
  v: number;
  /** +0xf */
  min: number;
  /** +0x10..+0x27 (24 tællere) */
  s: number[];
  /** +0x28 */
  st: number;
}
/** posten (0x1a2 bytes): +0 personen, +4 set i alt, ringen +6 (10 × 0x29), +0x1a0 den ældste, +0x1a1 antal */
export interface CmScoutNoteEntry { pid: number; n: number; m: (CmScoutNote | null)[]; h: number; c: number }
/** objektet +0x170: +0 klubben, 50 poster */
export interface CmScoutNoteList { club: number; e: (CmScoutNoteEntry | null)[] }

const ENTRIES = 50;

/** listens overvågede klub (+0x190) – Scout → Club */
const watchedClub = (s: Staff): number => (s.assignment?.kind === 'club' ? Number(s.assignment.target) : -1);

function listOf(g: GameState, s: Staff, club: number): CmScoutNoteList {
  const all = (g.cmScoutNotes ??= {});
  let l = all[s.id];
  if (!l || l.club !== club) l = all[s.id] = { club, e: new Array(ENTRIES).fill(null) };
  return l;
}

/** 0x7bd700(person, create) */
export function cmScoutNoteEntry(l: CmScoutNoteList, pid: number, create: boolean): CmScoutNoteEntry | null {
  let free = -1;
  for (let i = 0; i < ENTRIES; i++) {
    const e = l.e[i];
    if (e && e.pid === pid) return e;
    if (create && free < 0 && !e) free = i;
  }
  if (!create || free < 0) return null;                                       // 0x7bd7c1: fuld – fejlmeddelelsen, ingen post
  return (l.e[free] = { pid, n: 0, m: new Array(10).fill(null), h: 0, c: 0 });
}

/** 0x7bd830(k): den k'te kamp fra den ældste */
export function cmScoutNoteAt(e: CmScoutNoteEntry, k: number): CmScoutNote | null {
  if (k >= e.c) return null;
  let i = e.h + k;
  if (i >= 10) i -= 10;
  return e.m[i];
}

/** resultatpostens tællere +0x10..+0x27 af kampens linje */
function counters(l: PlayerMatchLine): number[] {
  const r = l.cmr;                                                              // [mål imod, straffe, straffemål, assists, skud, på mål, driblinger, gule, røde]
  const x = l.cmx;                                                               // [nøgleafl., nøgletackl., nøglehovedst., opsnapn., begået, fået, offside]
  const b = (v: number | undefined) => (v ?? 0) & 0xff;
  return [
    b(l.goals), b(l.assists), b(r?.[0]), b(r ? r[7] : l.yellow), b(r ? r[8] : l.red ? 1 : 0), ratingByte(l.rating),
    b(l.passes), b(l.passesOk), b(x?.[0]), b(l.tckA), b(l.tackles), b(x?.[1]), b(l.hea), b(l.heaW), b(x?.[2]), b(x?.[3]),
    b(r?.[6]), b(r ? r[4] : l.shots), b(r ? r[5] : l.on), b(x?.[4]), b(x?.[5]), b(x?.[6]), b(r?.[1]), b(r?.[2]),
  ];
}

/** 0x7bd310: noterne for den overvågede klubs spillere i kampen */
export function cmScoutClubNotes(g: GameState, s: Staff, f: Fixture, rep: MatchReport): void {
  const club = watchedClub(s);
  const l = listOf(g, s, club);
  // 1) poster for personer, der ikke længere er i klubben
  for (let i = 0; i < ENTRIES; i++) {
    const e = l.e[i];
    if (!e) continue;
    const p = g.players[e.pid];
    if (p && cmGenerated(g, p)) continue;
    if (p && p.club === club) continue;
    l.e[i] = null;
  }
  const side = f.home === club ? 0 : 1;                                         // 0x7bd3a2: hjemmeholdet først
  const opp = side === 0 ? f.away : f.home;
  const gf = side === 0 ? rep.stats[0].goals : rep.stats[1].goals;
  const ga = side === 0 ? rep.stats[1].goals : rep.stats[0].goals;
  const hg = f.result?.hg, ag = f.result?.ag;
  const own = hg != null && ag != null ? (side === 0 ? hg : ag) : gf;
  const their = hg != null && ag != null ? (side === 0 ? ag : hg) : ga;
  // 0x4afa80: fixture +0x18 (særskilt bane) – vores kampe kender kun den neutrale bane (+0x3c)
  const venue = f.cm?.b3c ? 3 : side === 0 ? 1 : 2;
  const offIds = new Set(rep.events.filter((ev) => ev.k === 'sub' && ev.t === side && ev.p2 != null).map((ev) => ev.p2!));
  for (const ln of rep.players) {
    if (ln.team !== side) continue;
    if (ln.sub && !(ln.minutes > 0)) continue;                                  // plads > 10 uden indskiftning
    const p = g.players[ln.id];
    if (!p || p.virtual || cmGenerated(g, p)) continue;
    const e = cmScoutNoteEntry(l, p.id, true);
    if (!e) continue;
    e.n = (e.n + 1) & 0xffff;
    let slot: number;
    if (e.c === 10) { slot = e.h; e.h = e.h + 1 === 10 ? 0 : e.h + 1; }
    else { slot = e.h + e.c; if (slot >= 10) slot -= 10; e.c++; }
    const st = ln.sub ? (offIds.has(ln.id) && !ln.red ? 6 : 2) : (offIds.has(ln.id) && !ln.red ? 5 : 1);
    e.m[slot] = { d: f.date, opp, gf: own, ga: their, fx: f.id, v: venue, min: Math.max(0, ln.minutes | 0), s: counters(ln), st };
  }
}

/** (hastighed) dagens spejdere, der overvåger en klub – kun et opslag, genberegnes hver dag (ingen tilstand) */
let watchCache: { g: GameState; date: string; list: Staff[] } | null = null;
/** opgaven skiftede (scouting.ts startScoutAssignment) */
export const cmScoutNotesReset = (): void => { watchCache = null; };
function watchers(g: GameState): Staff[] {
  if (watchCache && watchCache.g === g && watchCache.date === g.date) return watchCache.list;
  const list = Object.values(g.staff).filter((s) => s.role === 'scout' && s.assignment?.kind === 'club');
  watchCache = { g, date: g.date, list };
  return list;
}

/** 0x7b5d84: menneskeklubbernes lister, der overvåger en af kampens klubber */
export function cmScoutNotesMatch(g: GameState, f: Fixture, rep: MatchReport, lists: (club: number) => Staff[]): void {
  if (rep.cmQuick || !rep.players?.length) return;
  for (const s of watchers(g)) {
    if (s.assignment?.kind !== 'club') continue;
    const c = watchedClub(s);
    if (c !== f.home && c !== f.away) continue;
    if (!isHumanClub(s.club) || !lists(s.club).includes(s)) continue;
    cmScoutClubNotes(g, s, f, rep);
  }
}

/** 0x7f8610: menneskets klubs spejdernoter om personen (posten eller null) */
export function cmScoutReportOf(g: GameState, pid: number, club = g.userClub, lists?: Staff[]): CmScoutNoteEntry | null {
  const p = g.players[pid];
  if (!p || p.club == null || p.club < 0 || !g.cmScoutNotes) return null;
  for (const s of lists ?? []) {
    if (s.club !== club || watchedClub(s) !== p.club) continue;
    const l = g.cmScoutNotes[s.id];
    if (!l || l.club !== p.club) continue;
    return cmScoutNoteEntry(l, pid, false);
  }
  return null;
}
