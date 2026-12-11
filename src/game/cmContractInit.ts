// Spilstartens kontrakter som i CM 01/02 – STAFF_CONTRACT::generate_initial_contract 0x85e960 (cm0102.exe 3.9.68, læst instruktion for
// instruktion 14/11-2026), kaldt for hver person med klub og job 0/8/0xb af CONTRACT_MANAGER::initialise_all_staff_contracts 0x4c7560
// (0x4c78a2) med personens værdi +0x52. En CM-database i ægte tilstand (cmLogic – den originale og 2026/27; beløbene via cmMoney.ts) – spillets egne data i stedet for hukommelsen.
//
// Kontrakten (80 bytes): +0xc ugeløn (£), +0x10 målbonus, +0x14 assistbonus, +0x18 clean sheet-bonus (−1 = ingen), +0x1c..+0x20 klausulerne
// (0x85f940's tekster: 0 Non Promotion, 1 Minimum Fee, 2 Non Playing, 3 Relegation, 4 Manager Job Release Clause), +0x21 klausulens beløb (£,
// fælles for alle – den sidst satte vinder), +0x35 bit 7 (klubstatus 2 = semiprofessionel → "Part Time Contract").
//
// Hvad funktionen gør (adresser i 0x85e960):
//   bl (0x85eaa2): trunc(klubbens omdømme +0x80 / 500) + 1 (0x10624dd3 + sar 5 = /500); semiprofessionel klub (+0x64 = 2): bl − 1 i [1, 4].
//      Landsholdsspillere (+0x22 ≠ 0): bl += ftol(nation +0x85 · 0,25 · landskampe · 0,125) i [1, 4] (uden land: 1).
//   lønnen (0x85eb69): databasens løn staff +0x4e, hvis den er sat og ≤ 15 · omdømmet (spillerpost +0xb) – ellers −1, som 0x83a1b0's
//      0x862720 fylder ud senere (cmWageFill.ts/cmWageGame.ts); bonusserne regnes da af standardlønnen 0x864550 på spillets data (cmWageGame.ts).
//   klausulerne (0x85edf4, kun med spillerpost):
//      Manager Job (+0x20) – alder > 32, omdømme > 3250, id % 3 = 0 og Prof + Determination + Ambition + id % 10 + alder − 28 > 45
//         (eller en ikke-spillerpost – spillets spillere har ingen);
//      Non Promotion (+0x1c, 0x85ee5b) – omdømme > 2750: rand(20) + 2·Amb − 3·Loy + omdømme/50 > 12·bl, ligaen (+0x43 = 2) har oprykning
//         (vtbl +0x98 = 0x684790): beløb = værdi + rand(værdi/4), mindst 250.000;
//      Non Playing (+0x1e, 0x85ef1a) – omdømme > 6500: omdømme/50 − 4·Loy − rand(20) > 14·bl: f = værdi + rand(værdi/4),
//         t = max(0,95·f + 150.000, 2·f) (> 12 mio. → 0,21·t + 9,5 mio.), beløb f + t, mindst 250.000;
//      Relegation (+0x1f, 0x85f014) – omdømme > 1750: omdømme/50 − 2·Loy + 3·Amb − rand(20) > 10·bl, ligaen har nedrykning (vtbl +0x9c =
//         0x6847b0): v = værdi − rand(værdi/2), mindst 50.000; Loy < 5 og Amb > 10 → ·0,5, Loy ≥ 5 og Amb > 10 → ·0,75, ellers Loy < 15 → ·0,85.
//      Minimum Fee (+0x1d) sættes aldrig her (0).
//   bonusserne (0x85f12d, w = lønnen i hele pund): b = trunc(w/20) − rand(trunc(w/40)) + 25 –
//      mål: angriber (+0x15) ≥ 15 · assist: midtbane/offensiv midtbane/angriber (+0x13/+0x14/+0x15) ≥ 15 · clean sheet: målmand (+0xf) = 20.
//   klubstatus 3 (amatør, 0x85f75e): ingen klausuler eller bonusser.
// Rækkefølgen af rand-kald er originalens (rand(20) og beløbet pr. klausul, så de tre bonusser); talrækken er spillets egen pr. spiller
// (cmRand – originalens globale rækkefølge over alle personer kan ikke genskabes uden hele hukommelsen).
// Ligaens op-/nedrykningsflag: 0x684790/0x6847b0 på ligaklassens +0xbe/+0xd9/+0xc1 (leagueOf); skjulte ligaer = ingen ligapost.
//   startdatoen +0x25 (0x85eba8–0x85ec92 / 0x85ecf8–0x85ed7f): ankomsten staff +0x3e, men året rykkes frem (initialStart_85e960 → Contract.cmStart).
import type { Contract, GameState, Player } from './types';
import { ageOn } from './dates';
import { ATTRS } from './attributes';
import { cmLeagueInfo } from './cmBoardGame';
import { CM_LEAGUE_FLAGS } from './cmFixtures';
import { cmContractOf, cmLogic, cmRand, clubRepMem, leagueClassHooks } from './cmPlayerData';
import { cmGbp } from './cmMoney';
import { contractLanguageNibble } from './cmLanguage';
import { cmStandardWages } from './cmWageGame';
import { contractClub } from './cmBTeam';

/** £ → € som newgame.ts (databasens beløb er pund) */
export const GBP = 0.86;

const attr = (p: Player, k: string) => Math.round(p.attrs[ATTRS.indexOf(k as never)] || 10);
const tdiv = (a: number, b: number) => Math.trunc(a / b);
const ftol = (x: number) => Math.trunc(x);

/** inddata pr. person (alt i originalens enheder) */
export interface InitContractIn {
  id: number;
  age: number;
  /** spillerpost +0xb (0..10000) */
  rep: number;
  /** staff +0x52, værdien (£) */
  value: number;
  /** staff +0x4e, databasens ugeløn (£, 0 = ingen) */
  dbWage: number;
  /** 0x864550's standardløn (£) til bonusserne, når databasens løn ikke gælder (cmContractsNewGame regner den; ellers spillets løn) */
  fallbackWage: number;
  caps: number;
  /** nation +0x85 for spillerens land (null = intet land) */
  nation85: number | null;
  amb: number; loy: number; det: number; prof: number;
  /** spillerpostens +0xf..+0x15 (GK, SW, D, DM, M, AM, ST) */
  pos: number[];
  clubRep: number;
  /** klub +0x64: 1 professionel, 2 semiprofessionel, 3 amatør */
  status: number;
  /** klubbens liga: null = ingen ligapost ([0xadadfc][division] = 0 eller ikke en liga) */
  league: { promotion: boolean; relegation: boolean } | null;
}
export interface InitContractOut {
  /** +0xc: databasens løn (£) eller −1 (= ikke sat) */
  wage: number;
  goal: number; assist: number; cleanSheet: number;
  /** +0x1c..+0x20 */
  clauses: [number, number, number, number, number];
  fee: number;
  partTime: boolean;
}

/** 0x85e960 (spillerens del) – ren funktion */
export function initialContract_85e960(x: InitContractIn, rand: (n: number) => number): InitContractOut {
  const cl: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  let fee = 0;
  // 0x85eaa2: klubbens niveau (byte)
  let bl = (tdiv(x.clubRep, 500) + 1) << 24 >> 24;
  if (x.status === 2) { bl -= 1; if (bl < 1) bl = 1; else if (bl > 4) bl = 4; }
  if (x.caps) {
    let al: number;
    if (x.nation85 === null) al = 1;
    else { al = ftol(x.nation85 * 0.25 * (Math.min(255, x.caps) * 0.125)) << 24 >> 24; if (al > 4) al = 4; else if (al === 0) al = 1; }
    bl = (bl + al) << 24 >> 24;
  }
  const rep = x.rep << 16 >> 16;
  // 0x85eb69: databasens løn (flaget [esp+0x13] = 1, fordi 0x4c7560 giver værdien med)
  let wage = -1, w: number;
  if (x.dbWage && x.dbWage <= rep * 15) { wage = ftol(Math.fround(x.dbWage)); w = wage; } else w = Math.round(x.fallbackWage);
  // 0x85edf4: klausulerne
  if (x.age > 0x20 && rep > 0xcb2 && x.id % 3 === 0 && x.prof + x.det + x.amb + (x.id % 10) + x.age - 0x1c > 0x2d) cl[4] = 1;
  if (rep > 0xabe) {
    const r = rand(0x14) + 2 * x.amb - 3 * x.loy + tdiv(rep, 50);
    if (r > 12 * bl && x.league?.promotion) { let e = rand(tdiv(x.value, 4)) + x.value; if (e < 250000) e = 250000; cl[1] = 0; cl[0] = 1; fee = e; }
    else cl[0] = 0;
  }
  if (rep > 0x1964) {
    const r = rand(0x14);
    if (tdiv(rep, 50) - 4 * x.loy - r > 14 * bl) {
      const f = rand(tdiv(x.value, 4)) + x.value;
      let t = ftol(Math.max(f * 0.95 + 150000, 2 * f));
      if (t > 12000000) t = ftol(t * 0.21 + 9500000);
      let e = f + t; if (e < 250000) e = 250000;
      cl[1] = 0; cl[2] = 1; fee = e;
    }
  }
  if (rep > 0x6d6) {
    const r = rand(0x14);
    if (tdiv(rep, 50) - 2 * x.loy + 3 * x.amb - r > 10 * bl && x.league?.relegation) {
      let v = x.value - rand(tdiv(x.value, 2));
      if (v < 50000) v = 50000;
      const k = x.loy < 5 ? (x.amb > 10 ? 0.5 : 0.85) : x.amb > 10 ? 0.75 : x.loy < 15 ? 0.85 : 1;
      cl[1] = 0; cl[3] = 1; fee = k === 1 ? v : ftol(v * k);
    }
  }
  // 0x85f12d: bonusserne
  const bonus = () => tdiv(w, 20) - rand(tdiv(w, 40)) + 25;
  const goal = x.pos[6] >= 15 ? bonus() : -1;
  const assist = x.pos[4] >= 15 || x.pos[5] >= 15 || x.pos[6] >= 15 ? bonus() : -1;
  const cleanSheet = x.pos[0] === 20 ? bonus() : -1;
  // 0x85f751: klubstatus
  if (x.status === 3) return { wage, goal: -1, assist: -1, cleanSheet: -1, clauses: [0, 0, 0, 0, 0], fee: 0, partTime: false };
  return { wage, goal, assist, cleanSheet, clauses: cl, fee, partTime: x.status === 2 };
}

/** klubstatus +0x64 efter Finance::init_for_club (cmFinance.ts) – uden den: club.dat +100 */
function statusOf(g: GameState, club: number): number {
  return g.cmFin?.[club]?.status ?? g.cmClubStat?.[club]?.[0] ?? 1;
}

/** ligaposten for klubbens liga: 0x684790 (vtbl +0x98) has_automatic_promotion = +0xbe ≠ 0 og +0xd9 & 2; 0x6847b0 (vtbl +0x9c)
 *  has_relegation = +0xc1 ≠ 0. Zonerne +0xbe/+0xc1 er ligaklassens (cmBoardGame.ts leagueInfo – ENG_ZONES, ellers reglerne med cmCalendar.ts
 *  CM_ZONE_RULES – samme kilde som bestyrelsen og tabellen 0x684cd0), +0xd9 klassens flag (cmFixtures.ts CM_LEAGUE_FLAGS, ellers
 *  League-konstruktøren 0x682200's 3). Databaseuafhængigt: ligaklassen er turneringens CM-id/navn. */
export function leagueOf(g: GameState, club: number): InitContractIn['league'] {
  const c = g.clubs[club];
  const comp = c && g.comps[c.league];
  if (!comp || comp.type !== 'league' || g.leagues[c.league]?.hidden) return null;
  if (NO_CLASS.has(g.nations[g.leagues[c.league]?.nation ?? -1]?.name ?? '')) return null;
  const L = cmLeagueInfo(g, c.league);
  if (!L) return null;
  const d9 = CM_LEAGUE_FLAGS[c.league] ?? 3;
  const ov = CLASS_VT[c.league];
  const c1 = CLASS_C1[c.league] ?? L.relegation;
  return { promotion: ov?.[0] ?? (L.promo !== 0 && (d9 & 2) !== 0), relegation: ov?.[1] ?? c1 !== 0 };
}
leagueClassHooks.promotion = (g, club) => leagueOf(g, club)?.promotion ?? false;
/** ligaklassernes egen +0xc1 (vt+0x8c-opsætningen; klassen = fabrikken 0x830520's konstruktør for navnets plads i 0x60efd0) for rækker,
 *  hvor spillets regler ikke har nedrykningen (rækken under køres ikke): Serie B 0x6468a0 (4), Danish First Division 0x5523b0 (3), Danish
 *  Second Division 0x554b60 (4), Scottish Third Division 0x7f4f20 (0 – kun +0xbe = 2), German Second 0x5df3e0 (4), Dutch First (Toto) 0x5f6340
 *  (0 – +0xbe = 1, +0x20 = −1), Norwegian First 0x790b00 (4), Portuguese Second League 0x7d16a0 (3), French Second 0x5bf0a0 (2 når +0x40 =
 *  2001, ellers 3), Spanish Second 0x855cc0 (4) */
const CLASS_C1: Record<string, number> = { CM25: 4, CM5: 3, CM6: 4, CM37: 0, CM17: 4, CM23: 0, CM316: 4, CM47: 3, CM12: 2, CM53: 4 };
/** ligaklassens +0xc1 (nedrykningspladser) for ligaen `lid` – som leagueOf */
export const leagueC1 = (g: GameState, lid: string): number => CLASS_C1[lid] ?? cmLeagueInfo(g, lid)?.relegation ?? 0;
/** klasser, der selv overskriver vt+0x98/+0x9c: Argentine Premier 0x967324 (+0x9c = 0x404480 → 1), Argentine Second 0x9673d8 (+0x98 og +0x9c
 *  = 0x404480 → 1) */
const CLASS_VT: Record<string, [boolean | undefined, boolean | undefined]> = { CM63: [undefined, true], CM64: [true, true] };
/** lande uden ligaklasse i exe'en (0x60efd0 kender ikke navnene / fabrikken 0x830520 bygger ingen – Kroatien): klubbens turnering har intet
 *  objekt i [0xadadfc], så 0x85eecd springer begge klausuler over */
const NO_CLASS = new Set(['Mexico', 'Austria', 'Switzerland', 'Czech Republic', 'Croatia']);

/** spillerens inddata af spillets data */
export function initContractInput(g: GameState, p: Player, dbWageGbp: number): InitContractIn | null {
  const own = p.loan?.from ?? p.club;
  if (!own || !g.clubs[own] || !p.contract) return null;
  // 0x85ea42–0x85ea69: står han i et B-hold (0x540a50(klub, &ud, 1) ≠ 0 og ud = 0), er kontraktens klub (+4, 0x85eaf3) moderklubben – og
  // dens omdømme +0x80, status +0x64, liga og værdien 0x4d0c60(staff, klub) gælder (sproget 0x85ea0e læses før skiftet: B-holdets)
  const club = contractClub(g, own);
  const repMem = (p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[1] * 50;
  // staff +0x18 (alderen) som ved 0x4c7560: dagens dato [0xae2c90] er indlæsningsdagen 1/1 – forkørslens 0x53ab90 tæller den først op bagefter
  // (oraklet 14/7-01: Ceri Hughes f. 26/2-71 er 29 → start 1997 uændret; A. Rogers f. 3/1-77 er 23 → 1999)
  return {
    id: p.id, age: ageOn(p.dob, `${g.date.slice(0, 4)}-01-01`), rep: repMem, value: ftol((p.value ?? 0) * cmGbp(g, club)), dbWage: dbWageGbp,
    fallbackWage: (p.contract.wage ?? 0) * cmGbp(g, club), caps: p.caps ?? 0,
    nation85: p.nation !== undefined && p.nation >= 0 && g.nations[p.nation] ? g.cmNation85?.[p.nation] ?? 0 : null,
    amb: attr(p, 'ambition'), loy: attr(p, 'loyalty'), det: attr(p, 'determination'), prof: attr(p, 'professionalism'),
    pos: p.pos.slice(0, 7), clubRep: clubRepMem(g, club), status: statusOf(g, club), league: leagueOf(g, club),
  };
}

/** resultatet ind i spillets kontrakt (beløbene i €) */
export function applyInitialContract(c: Contract, o: InitContractOut, gbp = GBP): void {
  const eur = (v: number) => Math.max(0, Math.round(v / gbp));
  c.goalBonus = o.goal > 0 ? eur(o.goal) : undefined;
  c.cmAssistBonus = o.assist > 0 ? eur(o.assist) : undefined;
  c.cleanSheetBonus = o.cleanSheet > 0 ? eur(o.cleanSheet) : undefined;
  c.appBonus = undefined;
  c.cmClauses = o.clauses.some((v) => v) ? o.clauses.slice() : undefined;
  c.cmClauseFee = o.clauses.some((v) => v) && o.fee > 0 ? eur(o.fee) : undefined;
  if (o.partTime) c.partTime = true;
  c.cmBonusGbp = o.goal > 0 || o.assist > 0 || o.cleanSheet > 0 ? [o.goal, o.assist, o.cleanSheet] : undefined;
}

/** 0x85e960's start (0x85e9a6–0x85ea3f) for kontraktens bytes: +0x4f høj nibble = 2 (trupstatus 2 for alle – trupplanen 0x83a1b0 skriver
 *  den bagefter for klubberne, den når), +0x4e = 4, +0x44/+0x45/+0x3e/+0x3f = 0; den lave nibble = min(10, 0x7c6830(staff, klub, sprog))
 *  med klub og klubbens land (ellers uændret). +0x3d skrives ikke (0x85e410 heller ikke): pladsen er ny (0x4c7560/0x4c79a0), og oraklets Bosman-
 *  runtime nulstiller den som frisk hukommelse (layout-rettelserne 0x4c75ae/0x4c7a0c) – moralen starter på 0. */
export function initContractBytes(g: GameState, p: Player): void {
  const c = cmContractOf(p);
  const club = p.loan?.from ?? p.club;
  const lo = club && g.clubs[club] && g.nations[g.clubs[club].nation] ? contractLanguageNibble(g, p, club) & 0xf : (c.b4f ?? 0) & 0xf;
  c.b4f = 0x20 | lo;
  c.b3d = 0; c.b4e = 4; c.b44 = 0; c.b45 = 0; c.b3e = 0; c.b3f = 0;
}

const leapY = (y: number) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const doyOf = (iso: string): [number, number] => { const y = +iso.slice(0, 4); return [Math.round((Date.UTC(y, +iso.slice(5, 7) - 1, +iso.slice(8, 10)) - Date.UTC(y, 0, 1)) / 864e5), y]; };
const isoOfDoy = (d: number, y: number) => new Date(Date.UTC(y, 0, 1) + Math.min(d, leapY(y) ? 365 : 364) * 864e5).toISOString().slice(0, 10);

/** 0x85e960's startdato +0x25/+0x27 ved spilstarten. To datoer: spilstarten [0xdd6ec8] (`today`, 14/7) og dagens dato [0xae2c90], som ved
 *  0x4c7560 er databasens indlæsningsdag 1/1 i startåret (forkørslen 0x5cc850 kører først bagefter – oraklet 14/7-01: alle 815 uden databaseløn
 *  med ankomst 1/1–9/6-2001 har start 10/7-2000, ingen med ankomst i 2000). +0x25 = ankomsten staff +0x3e (dagen i året bliver), år = hele år
 *  siden 1/1 (0x54cc30: [0xae2c90] − ankomsten, et år lånt, når dagen i året er mindre). Databasens løn (grenen 0x85eba8, f = staff +0x4e):
 *  f > 32.500 og år > 1 → spilstartens år [0xdd6eca]; ellers f > 21.250 og spillerpostens +0x11 (forsvar) = 20 → spilstartens år; ellers (alder
 *  < 24 eller > 29) og år > 2 → [0xae2c92] − 2; ellers år > 3 → [0xae2c92] − 3. Uden databasens løn (0x85ec97, standardlønnen 0x864550): ankomsten
 *  før 1/1 (0x85ecf8) → ankomsten, år > 2 → [0xae2c92] − 1; ellers (0x85ed6d) den faste Date(10, 6, 2000) fra 0x85e999 = 10/7-2000 (i 2026/27
 *  med databasens forskudte ur: år + startår − 2001). Ingen ankomstdato → null (spillets ankomst gælder som før). */
export function initialStart_85e960(today: string, joined: string | undefined, db: { wage: number; defender: number } | null, age: number): string | null {
  if (!joined) return null;
  const sy = +today.slice(0, 4), cy = sy; // [0xdd6eca] og [0xae2c92] (1/1 i startåret)
  const [jd, jy] = doyOf(joined);
  const before = jy < cy; // ankomsten før [0xae2c90] = 1/1 (dag 0)
  if (!before && !db) return `${2000 + sy - 2001}-07-10`;
  const years = before ? cy - jy - (jd > 0 ? 1 : 0) : 0;
  let y = jy;
  if (db) {
    const f = Math.fround(db.wage);
    if (f > 32500 && years > 1) y = sy;
    else if (f > 21250 && db.defender === 20) y = sy;
    else if ((age < 24 || age > 29) && years > 2) y = cy - 2;
    else if (years > 3) y = cy - 3;
  } else if (years > 2) y = cy - 1;
  return y === jy ? joined.slice(0, 10) : isoOfDoy(jd, y);
}

/** nyt spil: alle databasens spillere med klub og kontrakt (kun cmLogic). `dbWage`: spiller-id → databasens ugeløn (£).
 *  `unset` = spillerne med +0xc = −1 (databasens løn mangler eller er over 15 · omdømmet) – 0x83a1b0 fylder dem ud efter trupplanen
 *  (cmWageGame.ts cmWageFillNewGame). Deres bonusser regnes af standardlønnen 0x864550(staff, klub, 0, −1, 0xb, 0) som i 0x85eca3. */
export function cmContractsNewGame(g: GameState, dbWage: Map<number, number>, seed: number): { n: number; dbRejected: number; unset: Set<number> } {
  const unset = new Set<number>();
  if (!cmLogic(g) || g.draft) return { n: 0, dbRejected: 0, unset };
  let n = 0, dbRejected = 0;
  const todo: [Player, InitContractIn][] = [];
  for (const p of Object.values(g.players)) {
    if (p.regen || !p.contract) continue;
    const x = initContractInput(g, p, dbWage.get(p.id) ?? 0);
    if (!x) continue;
    if (!(x.dbWage && x.dbWage <= (x.rep << 16 >> 16) * 15)) unset.add(p.id);
    todo.push([p, x]);
  }
  const std = cmStandardWages(g, todo.filter(([p]) => unset.has(p.id)).map(([p]) => p), unset);
  for (const [p, x] of todo) {
    if (unset.has(p.id) && std.has(p.id)) x.fallbackWage = std.get(p.id)!;
    const o = initialContract_85e960(x, cmRand(seed, p.id, 0x85e960));
    if (x.dbWage && o.wage < 0) dbRejected++;
    const k = cmGbp(g, contractClub(g, p.loan?.from ?? p.club));
    applyInitialContract(p.contract!, o, k);
    // 0x85eaf3: kontrakten +4 = moderklubben for en spiller i et B-hold (oraklet 1/1-01 efter indlæsningen: Roberto/Celta B, kontrakt Celta) –
    // lønnen betales af kontraktens klub (cmFinance.ts), og trupplanen 0x83cb40 rykker ham op (0x4cc0b0 → 0x4cbd20, cmSquadPlanGame.ts)
    if (!p.loan && p.club && contractClub(g, p.club) !== p.club) p.cmCon = contractClub(g, p.club);
    // (28/11, MODERN_PARITY) 0x85e960's løn +0xc = databasens ugeløn (staff.dat, £) – som den originale database (newgame.ts dbWage). 2026/27
    // beholdt spillets moderne løn pr. spiller, så kun lønsummen fulgte databasen (cmGbp er ligaens median): klubbens højeste løn +0x10 og
    // lønloftet +0x14 (Swansea £6,6k mod oraklets £22k, Brentford £34k mod £65k), som ønskelisternes mål og tilbud regner med, afveg.
    // De afviste (−1) udfylder 0x83a1b0 (cmWageFillNewGame). Den originale database har ingen g.cmGbp – uændret.
    if (g.cmGbp && o.wage >= 0) p.contract!.wage = Math.max(0, Math.round(o.wage / k));
    // 0x85eba8/0x85ecf8: startdatoen +0x25 (før: ankomsten – en ældre ankomst gav aldrig 0x866620's bonus for en ny kontrakt, så for mange
    // ville have ny kontrakt (+0x45 bit 2) og blev ikke beholdt i trupplanen 0x83e89d)
    const st = initialStart_85e960(g.date.slice(0, 10), p.joined ?? p.cmJoined, unset.has(p.id) ? null : { wage: x.dbWage, defender: x.pos[2] ?? 0 }, x.age);
    if (st) p.contract!.cmStart = st;
    initContractBytes(g, p);
    n++;
  }
  return { n, dbRejected, unset };
}

/** CONTRACT_MANAGER::update_after_match 0x4ca6d0: betales holdets bonusser i denne kamp? Venskabskampe (fixture +0x3a = 1, 0x4ca7bc): kun mod
 *  en klub med omdømme ≥ max(1,25 · eget, eget + 1500); reserveturneringen [0x9cf684] og landshold (0x53b900) aldrig. Spillets klubkampe
 *  har ingen 0x5c6710-turneringer (de landsholdsturneringer, den udelukker, spilles ikke gennem applyMatchResult). */
export function cmBonusPaid(g: GameState, f: { comp: string; home: number; away: number }, team: number): boolean {
  if (g.comps[f.comp]) return true;
  const own = clubRepMem(g, team === 0 ? f.home : f.away), opp = clubRepMem(g, team === 0 ? f.away : f.home);
  return !(Math.max(own * 1.25, own + 1500) > opp);
}
