// Turneringer: kalender, kampprogram, tabeller, pokaler, CL/UEFA og playoffs.
import { compHooks } from './hooks';
import { addDays, nthWeekday, weekday } from './dates';
import { CL_SPOTS, CONF_SPOTS, LEAGUE_RULES, UEFA_NATIONS, UEFA_SPOTS, inBreak, rulesFor } from './leagues';
import { rng, rand90cfc0Of } from './rng';
import { addNews, gs, indexFixture, newsRelevant } from './state';
import { cmLeagueNewsOn } from './cmLeagueNews';
import { asOwner, forEachHuman } from './humans';
import { cmCupDrawNews, cmCupDrawTodayNews } from './cmCupNews';
import { celebrateTrophy } from './fans';
import type { Competition, Fixture, GameState, MatchResultShort, TableRow, Tie } from './types';
import { econIncome } from './econ';
import { cmActive, cmRand } from './cmPlayerData';
import { CM_LEAGUE_CUT, cmCalendarOn, cmFaCupDate, cmFindNewDate, cmLeagueSchedule, cmPlaceFixture } from './cmCalendar';
import { cmEuroFinished, cmEuroResult } from './cmEurope';
import { CM_CUP_ENTRANTS, FA_ENTRANTS, cmCupDrawDate, cmCupHome, cmCupRoundFlags, cmCupRoundMatchFlags, cmSortRoundTeams, cmCupKey, cmCupRound, cmCupRoundShape, cmFaCupEntrants, cmFlagsOf, cmLeagueCupEntrants, cmLeagueCupStructure, LC_ENTRANTS, cmRandomizeRound, cmVansEntrants, cmSweGroups, cmSweGroupKey } from './cmCups';
import { cmMapFixtureTree } from './cmEuroDraw';
import { CM_CUP_TABLES } from './data/cmCupTables';
import { nation01 } from './cmFitness';
import { registerPrerun } from './cmPrerun';
import { cmWxPostponeDay } from './cmWeather';
import { CM_LEAGUE_FLAGS, cmLeaguePairs } from './cmFixtures';

// ---------- kalender ----------

export interface SeasonCalendar {
  saturdays: string[];
  tuesdays: string[];
  cupRounds: string[];
  cupFinal: string;
  // Ny UEFA-ligafase (2024/25-): 36 hold, samlet tabel, 8 (CL/EL) eller 6 (Conference) runder,
  // dernæst knockout-playoff (nr. 9-24) og almindelig knockout (1/8 → finale).
  cl: { league: string[]; po: string[]; r16: string[]; qf: string[]; sf: string[]; final: string };
  uefa: { league: string[]; po: string[]; r16: string[]; qf: string[]; sf: string[]; final: string };
  playoff: { sf: string[]; final: string; rel: string[] };
}

export function calendar(y: number): SeasonCalendar {
  const breaks = new Set([nthWeekday(y, 9, 6, 2), nthWeekday(y, 10, 6, 2), nthWeekday(y, 11, 6, 3), nthWeekday(y + 1, 3, 6, 4)]);
  const cupFinal = nthWeekday(y + 1, 5, 6, 2);
  const start = nthWeekday(y, 8, 6, 2);
  const end = nthWeekday(y + 1, 5, 6, 4);
  const saturdays: string[] = [];
  for (let d = start; d <= end; d = addDays(d, 7)) if (!breaks.has(d) && d !== cupFinal) saturdays.push(d);
  // Ekstra juleprogram (2. juledag + nytår) bruges når der er brug for det
  const g1 = nthWeekday(y, 9, 2, 3);
  // 8 ligafase-runder fra midten af september til slutningen af januar
  const leagueDays = [0, 14, 35, 49, 70, 84, 126, 133];
  const cl = {
    league: leagueDays.map((o) => addDays(g1, o)),
    po: [nthWeekday(y + 1, 2, 2, 2), addDays(nthWeekday(y + 1, 2, 2, 2), 7)],
    r16: [nthWeekday(y + 1, 3, 2, 1), addDays(nthWeekday(y + 1, 3, 2, 1), 21)],
    qf: [nthWeekday(y + 1, 4, 2, 1), addDays(nthWeekday(y + 1, 4, 2, 1), 7)],
    sf: [nthWeekday(y + 1, 4, 2, 4), addDays(nthWeekday(y + 1, 4, 2, 4), 7)],
    final: addDays(end, 7),
  };
  const thu = addDays(g1, 2);
  const uefa = {
    league: leagueDays.map((o) => addDays(thu, o)),
    po: [nthWeekday(y + 1, 2, 4, 2), addDays(nthWeekday(y + 1, 2, 4, 2), 7)],
    r16: [nthWeekday(y + 1, 3, 4, 1), addDays(nthWeekday(y + 1, 3, 4, 1), 21)],
    qf: [nthWeekday(y + 1, 4, 4, 1), addDays(nthWeekday(y + 1, 4, 4, 1), 7)],
    sf: [nthWeekday(y + 1, 4, 4, 4), addDays(nthWeekday(y + 1, 4, 4, 4), 7)],
    final: nthWeekday(y + 1, 5, 3, 3),
  };
  const cupRounds = [nthWeekday(y, 8, 3, -1), nthWeekday(y, 9, 3, 4), nthWeekday(y, 10, 3, -1), nthWeekday(y, 12, 3, 1), nthWeekday(y + 1, 1, 3, 3), nthWeekday(y + 1, 2, 3, -1), nthWeekday(y + 1, 4, 3, 3)];
  const busy = new Set([...cl.league, ...cl.po, ...cl.r16, ...cl.qf, ...cl.sf, ...cupRounds]);
  const busyWeeks = new Set([...busy].map((d) => addDays(d, -weekday(d))));
  const tuesdays: string[] = [];
  for (let d = nthWeekday(y, 9, 2, 1); d <= nthWeekday(y + 1, 4, 2, -1); d = addDays(d, 7)) {
    if (!busyWeeks.has(addDays(d, -weekday(d)))) tuesdays.push(d);
  }
  const playoff = { sf: [addDays(end, 4), addDays(end, 7)], final: addDays(end, 14), rel: [addDays(end, 5), addDays(end, 9)] };
  return { saturdays, tuesdays, cupRounds, cupFinal, cl, uefa, playoff };
}

/** Ligaens egne kampdage: tidligere sæsonstart (fx Danmark i juli) og ingen kampe i vinterpausen */
export function leagueCalendar(cal: SeasonCalendar, rules: { start?: string; winterBreak?: [string, string] }, season: number): SeasonCalendar {
  let saturdays = cal.saturdays.slice();
  if (rules.start && saturdays.length) {
    const extra: string[] = [];
    let d = `${season}-${rules.start}`;
    while (weekday(d) !== 6) d = addDays(d, 1);
    for (; d < saturdays[0]; d = addDays(d, 7)) extra.push(d);
    saturdays = [...extra, ...saturdays];
  }
  return {
    ...cal,
    saturdays: saturdays.filter((d) => !inBreak(d, rules.winterBreak)),
    tuesdays: cal.tuesdays.filter((d) => !inBreak(d, rules.winterBreak)),
  };
}

/** Vinterpausen i en nations bedste række (bruges også til pokalturneringen) */
function nationBreak(nation: number): [string, string] | undefined {
  const g = gs();
  const top = Object.entries(g.leagues).find(([, l]) => l.nation === nation && l.tier === 1);
  return top ? LEAGUE_RULES[top[0]]?.winterBreak : undefined;
}

/** Vælg n datoer jævnt fordelt fra en sorteret liste */
function spread(dates: string[], n: number): string[] {
  if (n >= dates.length) return dates.slice(0, n);
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(dates[Math.round((i * (dates.length - 1)) / Math.max(1, n - 1))]);
  return out;
}

export function leagueDates(cal: SeasonCalendar, rounds: number): string[] {
  if (rounds <= cal.saturdays.length) return spread(cal.saturdays, rounds);
  const extra = spread(cal.tuesdays, rounds - cal.saturdays.length);
  return [...cal.saturdays, ...extra].sort();
}

// ---------- kampprogram ----------

/** Cirkelmetoden – returnerer runder af [hjemme, ude] */
export function roundRobin(clubs: number[]): [number, number][][] {
  const teams = clubs.slice();
  if (teams.length % 2) teams.push(-1);
  const n = teams.length;
  const rounds: [number, number][][] = [];
  for (let r = 0; r < n - 1; r++) {
    const round: [number, number][] = [];
    for (let i = 0; i < n / 2; i++) {
      const a = teams[i], b = teams[n - 1 - i];
      if (a === -1 || b === -1) continue;
      round.push(r % 2 === 0 ? (i === 0 ? [a, b] : [b, a]) : i === 0 ? [b, a] : [a, b]);
    }
    rounds.push(round);
    teams.splice(1, 0, teams.pop()!);
  }
  return rounds;
}

export function multiRoundRobin(clubs: number[], times: number): [number, number][][] {
  const shuffled = rng.shuffle(clubs.slice());
  const base = roundRobin(shuffled);
  const out: [number, number][][] = [];
  for (let t = 0; t < times; t++) {
    for (const r of base) out.push(r.map(([h, a]) => (t % 2 === 0 ? [h, a] : [a, h]) as [number, number]));
  }
  return out;
}

export function newFixture(comp: string, date: string, home: number, away: number, round: number, extra: Partial<Fixture> = {}): Fixture {
  const g = gs();
  const f: Fixture = { id: g.nextId.fixture++, comp, date, home, away, round, ...extra };
  g.fixtures[f.id] = f;
  indexFixture(f.id, date);
  const c = g.comps[comp];
  if (c) c.pending++;
  if (f.tieId && c) c.ties.find((t) => t.id === f.tieId)?.fx.push(f.id);
  return f;
}

export function emptyRow(club: number): TableRow {
  return { club, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: '' };
}

export function sortTable(rows: TableRow[]): TableRow[] {
  const g = gs();
  return rows.sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf || (g.clubs[a.club]?.short ?? '').localeCompare(g.clubs[b.club]?.short ?? ''));
}

// ---------- sæsonopsætning ----------

export function setupLeague(id: string, name: string, nation: number, tier: number, clubs: number[], season: number) {
  const g = gs();
  const cut = cmCalendarOn(g) ? CM_LEAGUE_CUT[id] : undefined;
  const rules = cut ? { ...rulesFor(id, clubs.length), rounds: cut.rounds } : rulesFor(id, clubs.length);
  const cal = calendar(season);
  const comp: Competition = {
    id, name, type: 'league', nation, tier, clubs: clubs.slice(),
    table: clubs.map(emptyRow), ties: [], stage: 'regular', finished: false, pending: 0,
  };
  g.comps[id] = comp;
  // (19/11) originalens kampprogram (League::create_fixtures 0x6835c0, cmFixtures.ts): nye spil på alle databaser; ikke ligaerne med split
  // (Skotland/Danmarks grupper efter runde 33 – originalens etaper) eller en afkortet turnering (USA: UsaMls har sin egen 0x9086e0)
  if (g.cmPairs && !rules.split && !cut && clubs.length >= 2) { setupLeaguePort(comp, rules.rounds, season); return; }
  const rounds = multiRoundRobin(clubs, rules.rounds);
  if (cut) rounds.length = Math.min(rounds.length, cut.cut);
  let total = rounds.length;
  if (rules.split) {
    const per = clubs.length / rules.split.groups;
    total = rules.split.after + (per - 1) * rules.split.rounds;
    rounds.length = Math.min(rounds.length, rules.split.after);
  }
  // (runde 10A) originalens skema (create_schedule) for ligaen i den originale database i ægte tilstand – runde i = skemaets række i, og
  // add_fixture 0x5aa680 flytter en kamp, der støder sammen med en af holdenes andre kampe (to runder samme dag: PL 2/2-2002)
  const sched = cmCalendarOn(g) ? cmLeagueSchedule(id, season) : null;
  if (sched && sched.length === total) {
    comp.meta = { dates: sched.map((r) => r.date), cmSched: true, cmYear: season, cmLast: sched[sched.length - 1].date };
    rounds.forEach((r, i) => r.forEach(([h, a]) => cmPlaceFixture(g, newFixture(id, sched[i].date, h, a, i + 1, { slot: sched[i].slot }))));
    return;
  }
  const dates = leagueDates(leagueCalendar(cal, rules, season), total);
  comp.meta = { dates };
  rounds.forEach((r, i) => r.forEach(([h, a]) => newFixture(id, dates[i], h, a, i + 1)));
}

/** setupLeague med originalens par (0x6835c0): runde k → skemarækken fra 0x68a030, kampene i originalens rækkefølge gennem add_fixture */
function setupLeaguePort(comp: Competition, legs: number, season: number) {
  const g = gs();
  const id = comp.id, n = comp.clubs.length, total = legs * (n + (n & 1) - 1);
  const sched = cmCalendarOn(g) ? cmLeagueSchedule(id, season) : null;
  // (20/11, Bosman 0.7.2 punkt 1) create_fixtures 0x6835c0 sammenligner ikke skemaets rækker (+0xa9) med runderne: runde k får rækken fra
  // 0x68a030 med rækketallet = skemaets (flag 3: rundt efter sidste række – runderne derefter genbruger de første rækkers datoer, og
  // add_fixture 0x5aa680 flytter dem; færre runder end rækker: de sidste rækker bliver ubrugte). Ligaklassens opsætning (fx 0x41e8b0 Belgien,
  // 0x5bc2b0 Frankrig, 0x641510 Italien) har et fast klubtal +0x3e og afviser/afkorter ligaen ved et andet tal i databasen – den kontrol er
  // ikke med (2026/27's klubtal: divisions-2026.json). Kun et spil med kalenderen (g.cmCal); den originale database har kun skemaer, der passer.
  const rows = sched && sched.length !== total && g.cmCal === 1 ? sched.length : total;
  const num = /^CM(\d+)$/.exec(id);
  const pairs = cmLeaguePairs({
    comp: num ? Number(num[1]) : -1, clubs: comp.clubs.slice().sort((a, b) => a - b), year: season, legs, rows,
    flags: CM_LEAGUE_FLAGS[id] ?? 3, seed: g.seed ?? 0,
    stadium: (c) => { const s = g.cmCrowd?.[c]?.[3]; return s !== undefined && s >= 0 ? s : undefined; },
    near: (s) => g.cmStadNear?.[s], rand: rand90cfc0Of(() => rng.next()),   // 0x90cfc0's regning (rng.ts)
  });
  // 0x68a030's prev + 1 (flag 0x40, ét ben eller under 8 klubber) går ikke rundt – en række ud over skemaet (originalen læser forbi tabellen)
  // → spillets kalender som før
  const useSched = !!sched && sched.length === rows && pairs.every((p) => p.row < rows);
  if (useSched) {
    comp.meta = { dates: sched!.map((r) => r.date), cmSched: true, cmYear: season, cmLast: sched![sched!.length - 1].date };
    for (const p of pairs) cmPlaceFixture(g, newFixture(id, sched![p.row].date, p.home, p.away, p.row + 1, { slot: sched![p.row].slot }));
    return;
  }
  const dates = leagueDates(leagueCalendar(calendar(season), rulesFor(id, n), season), total);
  comp.meta = { dates };
  for (const p of pairs) newFixture(id, dates[p.row], p.home, p.away, p.row + 1);
}

/** Fase 2 i split-ligaer (DK, Skotland, Østrig) */
function generateSplit(comp: Competition) {
  const rules = LEAGUE_RULES[comp.id];
  if (!rules?.split) return;
  const sorted = sortTable(comp.table.slice());
  const per = sorted.length / rules.split.groups;
  const dates = (comp.meta?.dates as string[]) ?? [];
  comp.groups = {};
  for (let gi = 0; gi < rules.split.groups; gi++) {
    const rows = sorted.slice(gi * per, (gi + 1) * per).map((r) => ({ ...r, pts: rules.split!.halvePoints ? Math.ceil(r.pts / 2) : r.pts }));
    const key = gi === 0 ? 'champ' : 'releg';
    comp.groups[key] = rows;
    const clubs = rows.map((r) => r.club);
    const rr = multiRoundRobin(clubs, rules.split.rounds);
    rr.forEach((round, i) => round.forEach(([h, a]) => newFixture(comp.id, dates[rules.split!.after + i] ?? dates[dates.length - 1], h, a, rules.split!.after + i + 1, { stage: key })));
  }
  comp.stage = 'split';
  comp.splitDone = true;
}

export function setupCup(nation: number, name: string, clubs: number[], season: number) {
  const g = gs();
  const id = `CUP-${nation}`;
  const cal = calendar(season);
  // (22/11) FA Cup'en som originalen (cmCups.ts cmFaCupEntrants): ingen kampe før deltagerne samles den 3/10 (cmFaCupDay)
  if (cmFaOn(g, nation)) {
    g.comps[id] = { id, name, type: 'cup', nation, tier: 0, clubs: [], table: [], ties: [], stage: '', finished: false, pending: 0,
      meta: { roundsTotal: 9, byes: [], round: 0, cmYear: season, cmCup: 'ENG', cmDirect: true, cmFa: 1, cmDraw: {} } };
    return;
  }
  // (3/12) landenes pokaler med porteret collect_entrants (cmCups.ts CM_CUP_ENTRANTS – DenCup 0x551240): listen samles ved sæsonens start
  // (vt+8, fx 0x551500), og runderne trækkes på lodtrækningsdatoerne som FA Cup'en (cmFaCupDay)
  const natKey = cmNatCupOn(g, nation);
  if (natKey) {
    // ved spilstart findes club.dat's divisioner (g.cmFinRaw/cmLowerDiv) først efter cmFinanceNewGame – så samles listen på første dag (cmFaCupDay)
    const seed: number[] = [];
    const ent = g.cmFinRaw ? CM_CUP_ENTRANTS[natKey](g, nation, cmCupEntrantsRand(g, natKey, season), seed, season) : null;
    let rounds = 0;
    while (cmCupRoundShape(natKey, season, rounds + 1)) rounds++;
    g.comps[id] = { id, name, type: 'cup', nation, tier: 0, clubs: ent?.filter((c) => c >= 0) ?? [], table: [], ties: [], stage: '', finished: false, pending: 0,
      meta: { roundsTotal: rounds, byes: [], round: 0, cmYear: season, cmCup: natKey, cmDirect: true, cmFa: 1, ...(ent ? { cmEnt: ent } : {}), ...(seed.length ? { cmSeed: seed } : {}), cmDraw: {} } };
    return;
  }
  const comp: Competition = { id, name, type: 'cup', nation, tier: 0, clubs: clubs.slice(), table: [], ties: [], stage: '', finished: false, pending: 0 };
  g.comps[id] = comp;
  const sorted = clubs.slice().sort((a, b) => g.clubs[b].rep - g.clubs[a].rep);
  let size = 1;
  while (size < sorted.length) size *= 2;
  const byes = size - sorted.length;
  const seeded = sorted.slice(0, byes);
  const rest = rng.shuffle(sorted.slice(byes));
  const roundsTotal = Math.log2(size);
  // (runde 10D) originalens rundetabel for landets pokal (cmCups.ts) – runderne talt fra finalen
  const cmCup = cmCupKey(g, nation);
  comp.meta = { roundsTotal, byes: seeded, round: 1, ...(cmCalendarOn(g) ? { cmYear: season } : {}), ...(cmCup ? { cmCup } : {}) };
  const firstPairs: [number, number][] = [];
  for (let i = 0; i + 1 < rest.length; i += 2) firstPairs.push([rest[i], rest[i + 1]]);
  if (firstPairs.length === 0) {
    // ingen første runde – direkte videre
    drawCupRound(comp, seeded, 2, cal);
    return;
  }
  createCupRound(comp, firstPairs, 1, cal);
}

/** (16/11) Datoen for pokalens første kamp i sæsonen `season` (som setupCup/createCupRound) – sæsonskiftet pr. land vælger pokalens år efter den */
export function cupFirstDate(nation: number, n: number, season: number): string {
  const g = gs();
  const natKey = cmFaOn(g, nation) ? 'ENG' : cmNatCupOn(g, nation);
  // SWE: gruppernes første runde (SWE_G1 – 27/7) før hovedturneringen
  const fa = natKey ? cmCupRound(natKey === 'SWE' ? 'SWE_G1' : natKey, season, 1, 1, true)?.date : undefined;
  if (fa) return fa;
  let size = 1;
  while (size < n) size *= 2;
  const round = n - (size - n) >= 2 ? 1 : 2, total = Math.log2(size);
  const key = cmCupKey(g, nation);
  const info = key ? cmCupRound(key, season, round, total, false) : null;
  const cmDay = info?.date ?? (cmCalendarOn(g) ? cmFaCupDate(nation, round, total, season) : null);
  if (cmDay) return cmDay;
  const cal = calendar(season);
  const idx = Math.max(0, cal.cupRounds.length - (total - 1) + (round - 1));
  return cupStageName(round, total) === 'F' ? cal.cupFinal : cal.cupRounds[Math.min(cal.cupRounds.length - 1, idx)];
}

/** (runde 10D) Liga Cup'en (Worthington Cup, EngCcCup 0x56c570): de 92 ligaklubber; de europæiske klubber fra 3. runde, 36 − 3·k (k = antal i
 *  Europa) fra 2. runde og resten i 1. runde (tabellens byes-nøgle). Rækkefølgen division → omdømme (*estimeret*: collect_entrants ikke læst). */
export function setupCmLeagueCup(season: number, inEurope: Set<number>) {
  const g = gs();
  const lgs = ['CM7', 'CM8', 'CM9', 'CM10'].map((id) => g.comps[id]);
  // England = 60 i den originale database (nation01 – 2026/27 og 3.9.65/3.9.68: 61)
  if (lgs.some((c) => !c || nation01(c.nation) !== 60)) return;
  const clubs = lgs.flatMap((c, i) => c.clubs.map((id) => ({ id, tier: i })));
  const euros = clubs.filter((c) => inEurope.has(c.id)).map((c) => c.id);
  // (3/12) EngCcCup::collect_entrants 0x56ccc0 (cmCups.ts cmLeagueCupEntrants) – runderne trækkes på lodtrækningsdatoerne af Cup::update_for_date
  // 0x51f890/draw_round 0x51c410 som landenes pokaler (cmFaCupDay): R1–R2 seedet (+0x0d = 0x403 → sort_round_teams 0x51d2d0), side a hjemme
  if (g.cmLcSeed === 1 && cmCalendarOn(g)) {
    const seed: number[] = [];
    const lc = cmLeagueCupEntrants(g, inEurope, seed);
    if (!lc || !cmLeagueCupStructure(season, lc.euros)) return;
    const comp: Competition = { id: 'LC-60', name: 'Worthington Cup', type: 'cup', nation: lgs[0].nation, tier: 0, clubs: lc.ent.slice(), table: [], ties: [], stage: '', finished: false, pending: 0,
      meta: { roundsTotal: 7, byes: [], round: 0, cmYear: season, cmCup: 'ENG_LC', cmDirect: true, cmFa: 1, cmEnt: lc.ent, cmSeed: seed, cmLcK: lc.euros,
        cmEntry: { 3: lc.ent.slice(LC_ENTRANTS - lc.euros) }, cmDraw: {} } };
    g.comps[comp.id] = comp;
    return;
  }
  const st = cmLeagueCupStructure(season, euros.length);
  if (!st || clubs.length !== 92) return;
  const rest = clubs.filter((c) => !inEurope.has(c.id)).sort((a, b) => a.tier - b.tier || g.clubs[b.id].rep - g.clubs[a.id].rep).map((c) => c.id);
  const r2 = rest.slice(0, st[1][2]);
  const r1 = rng.shuffle(rest.slice(st[1][2]));
  const comp: Competition = { id: 'LC-60', name: 'Worthington Cup', type: 'cup', nation: lgs[0].nation, tier: 0, clubs: clubs.map((c) => c.id), table: [], ties: [], stage: '', finished: false, pending: 0,
    meta: { roundsTotal: 7, byes: [], round: 1, cmYear: season, cmCup: 'ENG_LC', cmDirect: true, cmEntry: { 2: r2, 3: euros } } };
  g.comps[comp.id] = comp;
  const pairs: [number, number][] = [];
  for (let i = 0; i + 1 < r1.length; i += 2) pairs.push([r1[i], r1[i + 1]]);
  createCupRound(comp, pairs, 1, calendar(season));
}

/** (30/11) English Vans Trophy (EngAutoglassTrophy 0x56aa30 – cmCups.ts cmVansEntrants): spil startet med modulet (g.cmVans) og originalens
 *  kalender. meta.cmVt = sektionernes lister [Northern, Southern] (+0xa7 / underpokalens), meta.cmVtR = sidste trukne runde pr. sektion,
 *  meta.cmVtTies = kampene pr. sektion. Runderne trækkes på lodtrækningsdatoen (cmVansDay), finalen, når begge sektionsfinaler er afgjort. */
export function setupCmVans(season: number) {
  const g = gs();
  if (g.cmVans !== 1 || !cmCalendarOn(g)) return;
  const nation = g.comps.CM9?.nation;
  if (nation === undefined || nation01(nation) !== 60) return;
  const ent = cmVansEntrants(g, nation, cmRand(g.seed ?? 0, 0x56b730, season));
  if (!ent) return;
  const comp: Competition = { id: 'VT-60', name: 'Vans Trophy', type: 'cup', nation, tier: 0, clubs: ent.slice(), table: [], ties: [], stage: '', finished: false, pending: 0,
    meta: { roundsTotal: 6, byes: [], round: 0, cmYear: season, cmCup: 'ENG_VT', cmDirect: true, cmVt: [ent.slice(28), ent.slice(0, 28)], cmVtR: [0, 0], cmVtTies: [[], []], cmDraw: {} } };
  g.comps[comp.id] = comp;
}

/** etapenavnene for ENG_VT's runder (runde-id 10, 20, 120 Quarter Final, 130 Semi Final, 150 sektionsfinalen) – finalen 'F' */
const VT_STAGES = ['R1', 'R2', 'QF', 'SF', 'AF'];

/** Vans Trophy'ens dag: hver sektion som Cup::update_for_date 0x51f890/draw_round 0x51c410 (som FA Cup'en, cmFaCupDay): rundens hold kendt på
 *  lodtrækningsdatoen → randomize_round_teams 0x51e220 (side a hjemme, 0x51e870(r, −1)); ellers i morgen (og senere runder med) */
export function cmVansDay(g: GameState): void {
  const comp = g.comps['VT-60'];
  const m = comp?.meta;
  if (!comp || !m?.cmVt || comp.finished) return;
  const year = m.cmYear as number, ent = m.cmVt as number[][], R = m.cmVtR as number[], T = m.cmVtTies as number[][], draws = m.cmDraw as Record<string, string>;
  for (let s = 0; s < 2; s++) {
    const r = R[s] + 1;
    if (r > VT_STAGES.length) continue;
    const due = draws[`${s}:${r}`] ?? cmCupDrawDate('ENG_VT', year, r);
    if (!due || g.date < due) continue;
    const prev = r > 1 ? comp.ties.filter((t) => T[s].includes(t.id) && t.stage === VT_STAGES[r - 2]) : [];
    if (prev.some((t) => !t.winner)) {
      const next = addDays(g.date, 1);
      draws[`${s}:${r}`] = next;
      for (let k = r + 1; k <= VT_STAGES.length; k++) if ((draws[`${s}:${k}`] ?? cmCupDrawDate('ENG_VT', year, k) ?? '') < next) draws[`${s}:${k}`] = next;
      continue;
    }
    const shape = cmCupRoundShape('ENG_VT', year, r);
    if (!shape) continue;
    const pool = [...prev.map((t) => t.winner!), ...ent[s].slice(shape[3], shape[3] + shape[2])].filter((c) => g.clubs[c]);
    const pairs = cmRandomizeRound(pool, Math.max(shape[1], Math.ceil(pool.length / 2)), cmRand(g.seed ?? 0, 0x51e220, year, r, 0x41d + s));
    const before = comp.ties.length;
    createCupRound(comp, pairs, r, calendar(g.season), { key: 'ENG_VT', idx: r, stage: VT_STAGES[r - 1], w32: 0x41d + s });
    T[s].push(...comp.ties.slice(before).map((t) => t.id));
    R[s] = r;
  }
}

/** EngAutoglassTrophy 0x56bce0: begge sektionsfinaler afgjort → finalen (stage 1, ENG_VT_F) mellem [Northern-vinderen, Southern-vinderen], trukket
 *  med det samme (0x51c410(0) → 0x51e220) */
function cmVansFinal(comp: Competition) {
  const g = gs();
  const m = comp.meta!, T = m.cmVtTies as number[][];
  if (comp.ties.some((t) => t.stage === 'F')) return;
  const w = [0, 1].map((s) => comp.ties.find((t) => T[s].includes(t.id) && t.stage === 'AF')?.winner);
  if (w[0] === undefined || w[1] === undefined) return;
  const year = m.cmYear as number;
  const pairs = cmRandomizeRound([w[0], w[1]], 1, cmRand(g.seed ?? 0, 0x51e220, year, 6));
  createCupRound(comp, pairs, 6, calendar(g.season), { key: 'ENG_VT_F', idx: 1, stage: 'F' });
}

/** (runde 10D) Charity Shield (EngCharity 0x56d640): mesteren mod pokalvinderen (pokalvinderen = mesteren → nr. 2); første sæson 2000/01's */
export function setupCmCharity(season: number, champion: number | undefined, cupWinner: number | undefined, runnerUp: number | undefined) {
  const g = gs();
  const b = cupWinner === champion ? runnerUp : cupWinner;
  if (champion === undefined || b === undefined || !g.clubs[champion] || !g.clubs[b]) return;
  const comp: Competition = { id: 'CS-60', name: 'Charity Shield', type: 'cup', nation: g.clubs[champion].nation, tier: 0, clubs: [champion, b], table: [], ties: [], stage: '', finished: false, pending: 0,
    meta: { roundsTotal: 1, byes: [], round: 1, cmYear: season, cmCup: 'ENG_CS', cmDirect: true } };
  g.comps[comp.id] = comp;
  createCupRound(comp, [[champion, b]], 1, calendar(season));
}

/**
 * Nationale supercup i udvidet tilstand med den originale database (spillerrapport #26/#27: Supertaça de Portugal): ligamesteren
 * mod pokalvinderen – og mod pokalfinalisten, hvis mesteren også vandt pokalen. Én kamp i starten af august.
 */
export function setupSuperCup(season: number, nation: number, name: string, champion: number | undefined, cupWinner: number | undefined, runnerUp: number | undefined) {
  const g = gs();
  const b = cupWinner === champion ? runnerUp : cupWinner;
  if (!champion || !b || champion === b || !g.clubs[champion] || !g.clubs[b]) return;
  const comp: Competition = { id: `SC-${nation}`, name, type: 'cup', nation, tier: 0, clubs: [champion, b], table: [], ties: [], stage: 'F', finished: false, pending: 0, meta: { roundsTotal: 1, byes: [], round: 1 } };
  g.comps[comp.id] = comp;
  const tie: Tie = { id: g.nextId.tie++, a: champion, b, legs: 1, stage: 'F', fx: [] };
  comp.ties.push(tie);
  newFixture(comp.id, addDays(calendar(season).saturdays[0], -7), champion, b, 1, { stage: 'F', tieId: tie.id, leg: 1 });
}

function cupStageName(round: number, total: number): string {
  const left = total - round;
  return left === 0 ? 'F' : left === 1 ? 'SF' : left === 2 ? 'QF' : `R${round}`;
}

/** en lodtrukket kamp, hvis ene (eller begge) side(r) er vinderen af en endnu uafgjort kamp i forrige runde: −(tie.id + 1) */
interface CmPend { k: number; h: number; aw: number; round: number; stage: string }
const cmPendOf = (tieId: number) => -(tieId + 1);

/** set_up_round 0x51c800/0x51cb90 for én kamp: add_fixture 0x5aa680, lodtrækningens nyhed (type 0x14) og ben 2. `k` = kampens plads i
 *  lodtrækningen (rundens +0xad-post – næste rundes hold tages i den rækkefølge) */
function cmCupTie(g: GameState, comp: Competition, h: number, aw: number, round: number, stage: string, info: NonNullable<ReturnType<typeof cmCupRound>>, date: string, k: number) {
  const tie: Tie = { id: g.nextId.tie++, a: h, b: aw, legs: info.legs, stage, fx: [], k };
  comp.ties.push(tie);
  const single = info.legs === 1 ? { reps: info.replays, days: info.gap, fRep: [info.f0f, info.f11], rep: 0 } : {};
  const f1 = newFixture(comp.id, date, h, aw, round, { stage, tieId: tie.id, leg: 1, slot: info.slot, cm: { ...info.cm, ...single } });
  cmPlaceFixture(g, f1);
  // set_up_round 0x51cb90: lodtrækningens nyhed (type 0x14) efter add_fixture (cmCupNews.ts)
  cmCupDrawNews(g, comp, f1, date, info.legs);
  if (info.legs === 2) cmPlaceFixture(g, newFixture(comp.id, addDays(date, info.gap), aw, h, round, { stage, tieId: tie.id, leg: 2, slot: info.slot, cm: { ...info.cm, w30: info.cm.w30 + 1 } }));
}

/** (4/12) en afgjort kamp udfylder sin plads i næste rundes allerede trukne kamp; kendes begge hold nu, sættes kampen op samme dag
 *  (oraklet: FA Cup R3 trækkes 9/12 på rundetabellens dato, mens R2's omkampe 19/12 mangler – kampene mod omkampsvinderne og deres
 *  0x14-nyhed kommer, når omkampen er spillet; Liga Cup R4 for Arsenal 4/11, den dag modstanderens R3-kamp blev afgjort) */
function cmCupPendResolve(comp: Competition, tie: Tie) {
  const m = comp.meta, pend = m?.cmPend as CmPend[] | undefined;
  if (!pend?.length || tie.winner === undefined) return;
  const g = gs(), ph = cmPendOf(tie.id);
  for (let i = 0; i < pend.length; i++) {
    const p = pend[i];
    if (p.h === ph) p.h = tie.winner;
    if (p.aw === ph) p.aw = tie.winner;
    if (p.h < 0 || p.aw < 0) continue;
    pend.splice(i--, 1);
    const info = cmCupRound(m!.cmCup as string, m!.cmYear as number, p.round, m!.roundsTotal as number, !!m!.cmDirect);
    if (info) cmCupTie(g, comp, p.h, p.aw, p.round, p.stage, info, info.date, p.k);
  }
}

/** `opt` (Vans Trophy): rundetabellens nøgle/runde, etapens navn og fixture +0x32 (sektionen) */
function createCupRound(comp: Competition, pairs: [number, number][], round: number, cal: SeasonCalendar, opt?: { key: string; idx: number; stage: string; w32?: number }) {
  const g = gs();
  const total = comp.meta!.roundsTotal as number;
  const stage = opt?.stage ?? cupStageName(round, total);
  const idx = Math.max(0, cal.cupRounds.length - (total - 1) + (round - 1));
  let date = stage === 'F' ? cal.cupFinal : cal.cupRounds[Math.min(cal.cupRounds.length - 1, idx)];
  // (runde 10A/10D) originalens rundepost (create_round_table pr. pokalklasse – cmCups.ts): dato, tidspunkt, ben, omkampe og fixture-koder
  const info = opt ? cmCupRound(opt.key, comp.meta!.cmYear as number, opt.idx, total, true)
    : typeof comp.meta?.cmCup === 'string' ? cmCupRound(comp.meta.cmCup, comp.meta.cmYear as number, round, total, !!comp.meta.cmDirect) : null;
  if (info && opt?.w32) info.cm = { ...info.cm, w32: opt.w32 };
  const cmDay = info?.date ?? (typeof comp.meta?.cmYear === 'number' ? cmFaCupDate(comp.nation, round, total, comp.meta.cmYear) : null);
  if (cmDay) date = cmDay;
  // pokalrunder i vinterpausen flyttes til første onsdag efter pausen
  const brk = comp.nation >= 0 ? nationBreak(comp.nation) : undefined;
  if (!cmDay && stage !== 'F' && inBreak(date, brk)) {
    while (inBreak(date, brk) || weekday(date) !== 3) date = addDays(date, 1);
    if (date >= cal.cupFinal) date = addDays(cal.cupFinal, -7);
  }
  comp.stage = stage;
  comp.meta!.round = round;
  for (const [k, [a, b]] of pairs.entries()) {
    // lavere rangeret hold får hjemmebane (FA Cup'en som originalen: lodtrækningens side a – set_home_teams_for_round 0x51e870)
    // landenes pokaler: rundens +0x0b & 1 → divisionernes +0x69 (cmCupHomeFirst – 0x522360). En ukendt side (cmPendOf) kun med +0x0b & 1 = 0.
    const fk = opt?.key ?? (comp.meta?.cmCup as string), fr = opt ? opt.idx : round;
    const homeA = comp.meta?.cmFa ? !(cmCupRoundFlags(fk, comp.meta.cmYear as number, fr) & 1) || cmCupHome(g, comp.meta.cmCup as string, a, b) : g.clubs[a].rep < g.clubs[b].rep;
    const [h, aw] = homeA ? [a, b] : [b, a];
    if (info) {
      // en side er vinderen af en uafgjort kamp fra forrige runde: kampen sættes op, når den er afgjort (cmCupPendResolve)
      if (h < 0 || aw < 0) { ((comp.meta!.cmPend ??= []) as CmPend[]).push({ k, h, aw, round, stage }); continue; }
      cmCupTie(g, comp, h, aw, round, stage, info, date, k);
      continue;
    }
    const tie: Tie = { id: g.nextId.tie++, a: h, b: aw, legs: 1, stage, fx: [] };
    comp.ties.push(tie);
    const f = newFixture(comp.id, date, h, aw, round, { stage, tieId: tie.id, leg: 1, ...(cmDay ? { slot: 1 } : {}) });
    if (cmDay) cmPlaceFixture(g, f);
  }
}

function drawCupRound(comp: Competition, clubs: number[], round: number, cal: SeasonCalendar) {
  const list = rng.shuffle(clubs.slice());
  const pairs: [number, number][] = [];
  for (let i = 0; i + 1 < list.length; i += 2) pairs.push([list[i], list[i + 1]]);
  createCupRound(comp, pairs, round, cal);
}

/** (22/11) FA Cup'en som originalen: spil startet med modulet (g.cmCupPort), originalens kalender og Englands pokal (rundetabellen ENG) */
export function cmFaOn(g: GameState, nation: number): boolean {
  return g.cmCupPort === 1 && cmCalendarOn(g) && cmCupKey(g, nation) === 'ENG';
}

/** pokalens egen talrække til collect_entrants (frø, klassens create_round_table-adresse, år – som FA Cup'ens cmRand(…, 0x56fab0, år)) */
function cmCupEntrantsRand(g: GameState, key: string, year: number): (n: number) => number {
  return cmRand(g.seed ?? 0, CM_CUP_TABLES[key]?.fn ?? 0, year);
}

/** (3/12) landets pokal med porteret deltagerliste (cmCups.ts CM_CUP_ENTRANTS): spil startet med modulet (g.cmNatCups) og originalens kalender →
 *  tabel-nøglen, ellers null */
export function cmNatCupOn(g: GameState, nation: number): string | null {
  if (g.cmNatCups !== 1 || !cmCalendarOn(g)) return null;
  const key = cmCupKey(g, nation);
  return key && key !== 'ENG' && CM_CUP_ENTRANTS[key] ? key : null;
}

/** (22/11) FA Cup'ens dag (EngFaCup::update_for_date 0x570550 + Cup::update_for_date 0x51f890 – cmCups.ts):
 *   - 3/10 i pokalens år: deltagerne (collect_entrants 0x56fab0) → comp.clubs/meta.cmEnt
 *   - rundens lodtrækningsdato (+0x00): alle rundens hold kendt (forrige rundes kampe afgjort) → randomize_round_teams 0x51e220 og rundens
 *     kampe; ellers lodtrækningen i morgen, og senere runders datoer flyttes med, når de ligger før (Cup::draw_round 0x51c4e9–0x51c5cf). */
export function cmFaCupDay(g: GameState): void {
  for (const comp of Object.values(g.comps)) cmFaCupCompDay(g, comp);
}

/** (3/12) forkørslen 0x5cc850 for landenes pokaler med porteret deltagerliste, hvis første lodtrækning ligger før spilstarten (Norge: R1 trækkes
 *  4/4, kampe 2/5): pokalen oprettes på databasens dato 1/1 (NorCup's konstruktør 0x78f020 samler 0x78f890 og bygger træet 0x518790 med
 *  spilstartens år [0xdd6eca]), og forkørslen kører dag for dag MATCH_DAY (dagens kampe) og vt+0x14 = Cup::update_for_date 0x51f890 – runderne
 *  trækkes og spilles altså på deres egne datoer før starten (R1–R4 i 2001; R5 trækkes 28/6 med kampe 1/8). En kamp, hvis dato alligevel er
 *  passeret, når den lægges, flyttes af add_fixture 0x5aa680 (0x5aa6c1–0x5aa729: uspillet +0x43 = −1 og dato ≤ i dag → 0x5ab510 – cmCalendar.ts).
 *  Kampene spilles som forkørslens øvrige (sim.ts playOverdue – tæller ikke for menneskelige managere). `start` = spillets startdato. */
export function cmNatCupPrerun(g: GameState, start: string): void {
  if (!compHooks.playOverdue || natPrerunDone.has(g)) return;
  const saved = g.date;
  try {
    for (const comp of Object.values(g.comps)) {
      const m = comp.meta, key = m?.cmCup as string | undefined;
      if (!m?.cmFa || comp.finished || !key || key === 'ENG' || key === 'SWE' || !CM_CUP_ENTRANTS[key]) continue;
      const first = cmCupDrawDate(key, m.cmYear as number, 1);
      if (!first || first >= start) continue;
      for (let d = first; d < start; d = addDays(d, 1)) {
        compHooks.playOverdue([comp.id], addDays(d, 1));
        g.date = d;
        cmFaCupCompDay(g, comp);
        g.date = saved;
      }
    }
  } finally { g.date = saved; }
}

/** (3/12) landenes turneringer i selve forkørslen 0x5cc850 (cmPrerun.ts – nyt spil med konditionsmodulet): pr. dag MATCH_DAY 0x6b3c10/0x6b4360 =
 *  dagens kampe i alle ligaer og pokaler (forårsligaerne Norge/Sverige/Japan/USA/Rusland …, pokalerne i Rusland, Brasilien, USA, Kroatien …) og
 *  turneringernes vt+0x14 = Cup::update_for_date 0x51f890 for pokalerne med porteret deltagerliste (Norge – som cmNatCupPrerun). Skader,
 *  karantæner og træthed fra kampene bliver og heles af forkørslens Injury 0x62b7b0 (trinnet 'injury') dag for dag – som Europas kampe
 *  (cmEurope.ts cmEuroPlayDay). Før (16/11) blev de spillet samlet ved starten med tilbagerulning (newgame.ts cmPlayStartOverdue – nu kun
 *  reserven, når forkørslen ikke kører). Kampene tæller ikke for menneskelige managere (sim.ts playOverdue). */
const natPrerunDone = new WeakSet<GameState>();
const natPrerunIds = new WeakMap<GameState, string[]>();
registerPrerun('matches', (g, _day, iso, slot) => {
  if (slot !== 0 || !compHooks.playOverdue || !cmCalendarOn(g) || g.draft) return;
  natPrerunDone.add(g);
  let ids = natPrerunIds.get(g);
  if (!ids) natPrerunIds.set(g, ids = Object.values(g.comps).filter((c) => c.nation >= 0).map((c) => c.id));
  const keep = g.date;
  g.date = iso;
  // MATCH_DAY 0x6b3d20: vejrudsættelserne 0x923630 (cmWeather.ts – ingen nyhed før spilstarten, 0x923cc0)
  try { cmWxPostponeDay(g, iso, false); compHooks.playOverdue(ids, addDays(iso, 1), true); } finally { g.date = keep; }
});
registerPrerun('comps0', (g, _day, iso, slot) => {
  if (slot !== 0 || !natPrerunDone.has(g)) return;
  const keep = g.date;
  try {
    for (const comp of Object.values(g.comps)) {
      const m = comp.meta, key = m?.cmCup as string | undefined;
      if (!m?.cmFa || comp.finished || !key || key === 'ENG' || key === 'SWE' || !CM_CUP_ENTRANTS[key]) continue;
      const first = cmCupDrawDate(key, m.cmYear as number, 1);
      if (!first || first > iso) continue;
      g.date = iso;
      cmFaCupCompDay(g, comp);
      g.date = keep;
    }
  } finally { g.date = keep; }
});

/** cmFaCupDay for én pokal (Cup::update_for_date 0x51f890 – vt+0x14) */
function cmFaCupCompDay(g: GameState, comp: Competition): void {
  {
    const m = comp.meta;
    if (!m?.cmFa || comp.finished) return;
    const year = m.cmYear as number, key = (m.cmCup as string | undefined) ?? 'ENG';
    if (!m.cmEnt && key !== 'ENG') {
      const seed: number[] = [];
      m.cmEnt = CM_CUP_ENTRANTS[key]?.(g, comp.nation, cmCupEntrantsRand(g, key, year), seed, year) ?? [];
      if (seed.length) m.cmSeed = seed;
      comp.clubs = (m.cmEnt as number[]).filter((c) => c >= 0);
    }
    if (key === 'SWE') { cmSweCupDay(g, comp); return; }
    if (!m.cmEnt) {
      if (g.date < `${year}-10-03`) return;
      const ent = cmFaCupEntrants(g, comp.nation, year, cmRand(g.seed ?? 0, 0x56fab0, year));
      m.cmEnt = ent;
      comp.clubs = ent.slice();
      if (ent.length !== FA_ENTRANTS) console.warn(`FA Cup ${year}: ${ent.length} deltagere (originalen ${FA_ENTRANTS})`);
    }
    const r = (m.round as number) + 1;
    if (r > (m.roundsTotal as number)) return;
    const draws = m.cmDraw as Record<number, string>;
    const due = draws[r] ?? cmCupDrawDate(key, year, r);
    if (!due || g.date < due) return;
    // forrige rundes kampe i lodtrækningens rækkefølge (en kamp mod en omkampsvinder sættes først op senere – cmCupPendResolve)
    const prev = r > 1 ? comp.ties.filter((t) => t.stage === comp.stage).sort((x, y) => (x.k ?? 0) - (y.k ?? 0)) : [];
    // (4/12) Cup::update_for_date 0x51f890 trækker runden på rundetabellens dato (+0x00), også når forrige runde ikke er færdigspillet:
    // en uafgjort kamps vinder er en tom plads i lodtrækningen, og kampen mod den sættes op, når den er afgjort (oraklet: FA Cup R3 9/12 med
    // R2's omkampe 19/12; Liga Cup R4 4/11 og 1/11 med R3-kampe 7/11). Ikke porteret (som før: lodtrækningen venter til dagen efter): seedet
    // runde (0x400 – 0x51d2d0 bruger holdenes seedning), hjemmebane efter divisionen (+0x0b & 1 – 0x522360), forrige runde endnu ikke sat op
    // (cmPend) og runder uden fuldt antal hold (meta.cmFaBye).
    const pendPrev = ((m.cmPend as CmPend[] | undefined) ?? []).length > 0;
    const open = prev.some((t) => !t.winner) && (pendPrev || !!(cmCupRoundMatchFlags(key, year, r) & 0x400) || !!(cmCupRoundFlags(key, year, r) & 1)
      || !!(m.cmFaBye as number[] | undefined)?.length);
    // draw_round 0x51c4e9–0x51c5cf: lodtrækningen i morgen, senere runders datoer flyttes med, når de ligger før
    const postpone = () => {
      const next = addDays(g.date, 1);
      draws[r] = next;
      for (let k = r + 1; k <= (m.roundsTotal as number); k++) if ((draws[k] ?? cmCupDrawDate(key, year, k) ?? '') < next) draws[k] = next;
    };
    if (open || pendPrev) { postpone(); return; }
    // Liga Cup'en: rundens hold/kampe/nye efter antallet i Europa (create_round_table 0x56c570 – +0xb2)
    const shape = key === 'ENG_LC' ? cmLeagueCupStructure(year, (m.cmLcK as number | undefined) ?? 0)?.[r - 1] ?? null : cmCupRoundShape(key, year, r);
    if (!shape) return;
    const ent = m.cmEnt as number[];
    // rundens faste antal kampe (+0x1a); mangler databasen deltagere (2026/27), går hold uden modstander videre (meta.cmFaBye)
    const bye = (m.cmFaBye as number[] | undefined) ?? [];
    const pool = [...prev.map((t) => t.winner ?? cmPendOf(t.id)), ...bye, ...ent.slice(shape[3], shape[3] + shape[2])].filter((c) => c < 0 || g.clubs[c]);
    const alone: number[] = [];
    const ties = Math.max(shape[1], Math.ceil(pool.length / 2));
    if (pool.length !== 2 * ties && pool.some((c) => c < 0)) { postpone(); return; }
    // draw_round 0x51c4c7: +0x0d & 0x400 → sort_round_teams 0x51d2d0 (seedet – GER R1–R3); ellers randomize_round_teams 0x51e220
    // (+0x0b & 4 → 0x51d9f0 er ikke porteret – ingen af de porterede landes runder har den)
    const seed = m.cmSeed as number[] | undefined;
    const f0d = cmCupRoundMatchFlags(key, year, r);
    // (5/12, 14/12) +0x0d & 0x200 (Liga Cup R4/QF/SF): ingen lodtrækning (0x51c5e4 springer 0x51e220 over) – parringen er kamptræet, som
    // Cup_Stage 0x522e00 bygger ved oprettelsen: de hjemlige pokaler kalder den med arg 11 = 0 (Liga Cup'en 0x56bb94, Cup 0x514e14/0x5162a4/
    // 0x5173c4 …) → map_fixture_tree 0x518790 (cmEuroDraw.cmMapFixtureTree) over hele rundetabellen. Kun runder uden nye hold (+0x1c = 0) og
    // uden oversiddere, når forrige runde har tabellens antal kampe.
    const tree = f0d & 0x200 && shape[2] === 0 && !bye.length && pool.length === prev.length && pool.length === 2 * ties ? cmCupTreeShape(key, year, m) : null;
    const pairs = tree && tree.ties[r - 1] === ties && tree.ties[r - 2] === pool.length
      ? cmTreePairs(pool, r, tree.ties, tree.flags, cmRand(g.seed ?? 0, 0x518790, year, 0))
      : f0d & 0x400
      ? cmSortRoundTeams(pool, ties, (c) => { const i = ent.indexOf(c); return i >= 0 ? seed?.[i] ?? 0 : 0; }, cmRand(g.seed ?? 0, 0x51d2d0, year, r),
        !!(cmCupRoundFlags(key, year, r) & 4), (c) => g.clubs[c]?.nation, alone)
      : cmRandomizeRound(pool, ties, cmRand(g.seed ?? 0, 0x51e220, year, r), alone);
    if (alone.length || bye.length) m.cmFaBye = alone;
    // draw_round 0x51c647: nyheden 0x27 til de menneskelige hold, der stadig er med (en uafgjort kamps to hold for dens tomme plads)
    if (ties >= 2 && !(f0d & 0x200)) {
      const info = cmCupRound(key, year, r, m.roundsTotal as number, !!m.cmDirect);
      const still = pool.flatMap((c) => (c >= 0 ? [c] : prev.filter((t) => cmPendOf(t.id) === c).flatMap((t) => [t.a, t.b])));
      if (info) cmCupDrawTodayNews(g, comp, still, info.cm.w30, 0, false);
    }
    createCupRound(comp, pairs, r, calendar(g.season));
  }
}

/** Cup_Stage's rundetabel til kamptræet: kampe (+0x1a) og +0x0d pr. runde (Liga Cup'en efter antallet i Europa – create_round_table 0x56c570) */
function cmCupTreeShape(key: string, year: number, m: Record<string, unknown>): { ties: number[]; flags: number[] } | null {
  const n = m.roundsTotal as number;
  const ties: number[] = [], flags: number[] = [];
  for (let k = 1; k <= n; k++) {
    const sh = key === 'ENG_LC' ? cmLeagueCupStructure(year, (m.cmLcK as number | undefined) ?? 0)?.[k - 1] : cmCupRoundShape(key, year, k);
    if (!sh) return null;
    ties.push(sh[1]); flags.push(cmCupRoundMatchFlags(key, year, k));
  }
  // en runde med flere kampe end næste rundes pladser fylder 0x518790 videre i runden efter (0x518fb1) – ikke porteret, ingen tabel gør det
  return ties.every((t, k) => k === 0 || ties[k - 1] <= 2 * t) ? { ties, flags } : null;
}

/** runde r (1-baseret) med fast parring (+0x0d & 0x200) efter kamptræet map_fixture_tree 0x518790 (cmMapFixtureTree, hele tabellen med én
 *  talrække som ved Cup_Stage-oprettelsen): forrige rundes kamp t's vinder (`pool[t]`) står på træets plads – næste rundes 0x200 → kamp t/2,
 *  siden efter rand(2) (optaget → den anden). Side a er hjemme (set_home_teams_for_round 0x51e870 med +0x0b = 0 bytter ikke). */
export function cmTreePairs(pool: number[], r: number, ties: readonly number[], flags: readonly number[], rand: (n: number) => number): [number, number][] {
  const links = cmMapFixtureTree(ties, flags, rand)[r - 2];
  const out = Array.from({ length: ties[r - 1] }, () => [-1, -1] as [number, number]);
  pool.forEach((c, t) => { const l = links[t]; out[l.tie][l.a ? 0 : 1] = c; });
  return out;
}

/** etapenavnene for SWE's hovedrunder (runde-id 30, 40, 50, 120, 130, 150) */
const SWE_STAGES = ['R3', 'R4', 'R5', 'QF', 'SF', 'F'];

/** (3/12) Svenska Cupen (SweCup 0x88cf40, vtabel 0x970044): 8 grupper (cmCups.ts cmSweGroups – gruppe 0 = pokalen selv, stage −1; 1..7 =
 *  under-pokalerne 0x88dda0, stage 0..6) med hver sin rundetabel (SWE_G0/SWE_G1: R1 15/7 → 27/7, R2 28/7 → 27/8, etapen +0x32 = 0x463 +
 *  gruppe = "Group 1".."Group 8"), trukket af Cup::update_for_date 0x51f890 som de øvrige pokaler; når grupperne er afgjort, samler 0x88e060
 *  de overlevende (+0xa7 post +5 = 1) gruppe for gruppe i listens rækkefølge (64) til hovedturneringen (stage 7 = SWE-tabellen, R1 29/8 → 25/9).
 *  meta.cmSwG = grupperne, cmSwR = sidste trukne runde pr. gruppe, cmSwT = kampene pr. gruppe, cmSwB = hold uden modstander, cmSwM = hovedrunden. */
function cmSweCupDay(g: GameState, comp: Competition): void {
  const m = comp.meta!;
  const year = m.cmYear as number, draws = m.cmDraw as Record<string, string>;
  if (!m.cmSwG) { m.cmSwG = cmSweGroups(m.cmEnt as number[]); m.cmSwR = new Array(8).fill(0); m.cmSwT = [0, 1, 2, 3, 4, 5, 6, 7].map(() => []); m.cmSwB = [0, 1, 2, 3, 4, 5, 6, 7].map(() => []); m.cmSwM = 0; }
  const G = m.cmSwG as number[][], R = m.cmSwR as number[], T = m.cmSwT as number[][], B = m.cmSwB as number[][];
  const postpone = (k: string, later: string[]) => { const next = addDays(g.date, 1); draws[k] = next; for (const l of later) if ((draws[l] ?? '') < next) draws[l] = next; };
  for (let s = 0; s < 8; s++) {
    const r = R[s] + 1;
    if (r > 2) continue;
    const tbl = cmSweGroupKey(s);
    const due = draws[`${s}:${r}`] ?? cmCupDrawDate(tbl, year, r);
    if (!due || g.date < due) continue;
    const prev = r > 1 ? comp.ties.filter((t) => T[s].includes(t.id) && t.stage === 'Q1') : [];
    if (prev.some((t) => !t.winner)) { postpone(`${s}:${r}`, r < 2 ? [`${s}:2`] : []); continue; }
    const shape = cmCupRoundShape(tbl, year, r);
    if (!shape) continue;
    const pool = [...prev.map((t) => t.winner!), ...B[s], ...G[s].slice(shape[3], shape[3] + shape[2])].filter((c) => g.clubs[c]);
    const alone: number[] = [];
    const pairs = cmRandomizeRound(pool, Math.max(shape[1], Math.ceil(pool.length / 2)), cmRand(g.seed ?? 0, 0x51e220, year, r, 0x463 + s), alone);
    B[s] = alone;
    const before = comp.ties.length;
    createCupRound(comp, pairs, r, calendar(g.season), { key: tbl, idx: r, stage: r === 1 ? 'Q1' : 'Q2', w32: 0x463 + s });
    T[s].push(...comp.ties.slice(before).map((t) => t.id));
    R[s] = r;
  }
  const r = (m.cmSwM as number) + 1;
  if (r > SWE_STAGES.length) return;
  const due = draws[r] ?? cmCupDrawDate('SWE', year, r);
  if (!due || g.date < due) return;
  const prev = r > 1 ? comp.ties.filter((t) => !T.some((x) => x.includes(t.id)) && t.stage === SWE_STAGES[r - 2]) : comp.ties.filter((t) => T.some((x) => x.includes(t.id)));
  if (R.some((x) => x < 2) || prev.some((t) => !t.winner)) { postpone(String(r), SWE_STAGES.map((_, i) => String(i + 1)).slice(r)); return; }
  const shape = cmCupRoundShape('SWE', year, r);
  if (!shape) return;
  // 0x88e060: gruppe −1, 0..6 – de overlevende i listens rækkefølge
  const pool = r === 1
    ? G.flatMap((grp, s) => { const w = new Set([...comp.ties.filter((t) => T[s].includes(t.id) && t.stage === 'Q2').map((t) => t.winner!), ...B[s]]); return grp.filter((c) => w.has(c)); }).slice(0, shape[0])
    : [...prev.map((t) => t.winner!), ...((m.cmFaBye as number[] | undefined) ?? [])];
  const alone: number[] = [];
  const pairs = cmRandomizeRound(pool.filter((c) => g.clubs[c]), Math.max(shape[1], Math.ceil(pool.length / 2)), cmRand(g.seed ?? 0, 0x51e220, year, r), alone);
  m.cmFaBye = alone;
  createCupRound(comp, pairs, r + 2, calendar(g.season), { key: 'SWE', idx: r, stage: SWE_STAGES[r - 1] });
  m.cmSwM = r;
}

// ---------- europæiske turneringer ----------

export function nationRanking(): number[] {
  const g = gs();
  const byNation = new Map<number, number[]>();
  for (const c of Object.values(g.clubs)) {
    if (g.leagues[c.league]?.tier !== 1) continue;
    if (!UEFA_NATIONS.has(g.nations[c.nation]?.name)) continue;
    if (!byNation.has(c.nation)) byNation.set(c.nation, []);
    byNation.get(c.nation)!.push(c.rep);
  }
  const score = (reps: number[]) => reps.sort((a, b) => b - a).slice(0, 5).reduce((s, v) => s + v, 0);
  return [...byNation.entries()].sort((a, b) => score(b[1]) - score(a[1])).map(([n]) => n);
}

function tier1League(nation: number): string | undefined {
  const g = gs();
  return Object.entries(g.leagues).find(([, l]) => l.nation === nation && l.tier === 1)?.[0];
}

/** Find europæiske deltagere – bruger sluttabeller hvis ligaen blev spillet, ellers reputation */
export function europeanQualifiers(prevTables: Record<string, number[]>, cupWinners: Record<number, number> = {}): { cl: number[]; uefa: number[]; conf: number[] } {
  const g = gs();
  const ranking = nationRanking();
  const cl: number[] = [];
  const uefa: number[] = [];
  const conf: number[] = [];
  ranking.forEach((nation, r) => {
    const lg = tier1League(nation);
    if (!lg) return;
    const order = prevTables[lg] ?? Object.values(g.clubs).filter((c) => c.league === lg).sort((a, b) => b.rep - a.rep).map((c) => c.id);
    const nCL = CL_SPOTS[r] ?? 0;
    const nU = UEFA_SPOTS[r] ?? 0;
    const nC = CONF_SPOTS[r] ?? 0;
    const taken = new Set<number>();
    const take = (arr: number[], n: number) => { for (const c of order) { if (n <= 0) break; if (!taken.has(c)) { arr.push(c); taken.add(c); n--; } } };
    take(cl, nCL);
    // pokalvinderen får en plads i UEFA Cup (er han allerede med, går pladsen videre i tabellen)
    const cup = cupWinners[nation];
    if (cup !== undefined && !taken.has(cup) && g.clubs[cup]) { uefa.push(cup); taken.add(cup); take(uefa, nU); }
    else take(uefa, nU + (cup !== undefined ? 1 : 0)); // pokalvinderen var allerede med: pladsen går videre i tabellen
    take(conf, nC);
  });
  const fill = (arr: number[], n: number, exclude: Set<number>) => {
    if (arr.length > n) arr.length = n;
    if (arr.length < n) {
      const extra = Object.values(g.clubs)
        .filter((c) => !exclude.has(c.id) && !arr.includes(c.id) && UEFA_NATIONS.has(g.nations[c.nation]?.name) && g.leagues[c.league]?.tier === 1)
        .sort((a, b) => b.rep - a.rep);
      for (const c of extra) {
        if (arr.length >= n) break;
        arr.push(c.id);
      }
    }
  };
  // for mange: de lavest rangerede ryger et trin ned – som taberne af kvalifikationen i virkeligheden (CL → Europa League →
  // Conference League). Før blev de bare skåret fra: Serbiens mester (Røde Stjerne) var helt ude af Europa i 2026/27, mens
  // nr. 2 (Partizan) spillede Europa League (brugerønske #12)
  const spill = (from: number[], to: number[]) => { if (from.length > 36) to.unshift(...from.splice(36)); };
  spill(cl, uefa);
  spill(uefa, conf);
  // Ny ligafase: 36 hold i hver turnering
  fill(cl, 36, new Set());
  fill(uefa, 36, new Set(cl));
  fill(conf, 36, new Set([...cl, ...uefa]));
  return { cl, uefa, conf };
}

export function setupChampionsLeague(clubs: number[], season: number) {
  setupEuroLeaguePhase('CL', 'Champions League', clubs, season, 8);
}

// turneringen hedder UEFA Cup i den originale 2001-database og Europa League fra 2009
export function setupUefaCup(clubs: number[], season: number, id = 'UEFA', name = season >= 2009 ? 'Europa League' : 'UEFA Cup', matchdays = 8) {
  setupEuroLeaguePhase(id, name, clubs, season, matchdays);
}

/**
 * Ny UEFA-ligafase: 36 hold i én samlet tabel. Hvert hold spiller `matchdays` kampe (8 i CL/EL,
 * 6 i Conference) mod forskellige modstandere. Efter ligafasen går nr. 1-8 direkte i 1/8-finalen,
 * nr. 9-24 i en knockout-playoff, og nr. 25-36 er ude. Kampprogrammet er de første runder af en
 * cirkelmetode-turnering (hver modstander mødes højst én gang, hjemme/ude balanceres).
 */
function setupEuroLeaguePhase(id: string, name: string, clubs: number[], season: number, matchdays: number) {
  const g = gs();
  const cal = calendar(season);
  const dates = id === 'CL' ? cal.cl.league : cal.uefa.league;
  const comp: Competition = { id, name, type: 'continental', nation: -1, tier: 0, clubs: clubs.slice(), table: clubs.map(emptyRow), ties: [], stage: 'league', finished: false, pending: 0, meta: { matchdays } };
  g.comps[id] = comp;
  const n = Math.min(matchdays, Math.max(2, clubs.length - 1), dates.length);
  const rounds = roundRobin(rng.shuffle(clubs.slice()));
  for (let i = 0; i < n; i++) {
    for (const [h, a] of rounds[i]) newFixture(id, dates[i], h, a, i + 1, { stage: 'LP' });
  }
}

function createTwoLegRound(comp: Competition, pairs: [number, number][], stage: string, dates: string[]) {
  const g = gs();
  comp.stage = stage;
  for (const [a, b] of pairs) {
    if (a === undefined || b === undefined) continue;
    const tie: Tie = { id: g.nextId.tie++, a, b, legs: 2, stage, fx: [] };
    comp.ties.push(tie);
    newFixture(comp.id, dates[0], a, b, 1, { stage, tieId: tie.id, leg: 1 });
    newFixture(comp.id, dates[1], b, a, 2, { stage, tieId: tie.id, leg: 2 });
  }
}

function createFinal(comp: Competition, a: number, b: number, date: string, extra: Partial<Fixture> = {}): Fixture {
  const g = gs();
  const tie: Tie = { id: g.nextId.tie++, a, b, legs: 1, stage: 'F', fx: [] };
  comp.ties.push(tie);
  comp.stage = 'F';
  const f = newFixture(comp.id, date, a, b, 1, { stage: 'F', tieId: tie.id, leg: 1, ...extra });
  // "[klub] through to final"
  for (const [me, opp] of [[a, b], [b, a]]) asOwner(me, () => addNews({ cat: 'match', key: 'comp.final', params: { club: g.clubs[me]?.name ?? '', comp: comp.name, opp: g.clubs[opp]?.name ?? '', date }, link: { kind: 'comp', id: comp.id } }));
  return f;
}

// ---------- playoffs ----------

export function setupPlayoff(id: string, spec: { seeds: [string, number][]; format: 'semis' | 'final2'; winnerTo: string; loserTo?: string; cm?: string }, season: number) {
  const g = gs();
  const cal = calendar(season);
  if (spec.cm) { setupCmPlayoff(id, spec as typeof spec & { cm: string }, season, cal); return; }
  const clubs: number[] = [];
  for (const [lg, pos] of spec.seeds) {
    const comp = g.comps[lg];
    if (!comp) return;
    const table = comp.tier > 1 ? promotionOrder(comp) : finalOrder(comp);
    const club = table[pos - 1];
    if (club) clubs.push(club);
  }
  if (clubs.length < 2) return;
  for (const c of clubs) asOwner(c, () => addNews({ cat: 'match', key: 'comp.playoffReached', params: { club: g.clubs[c]?.name ?? '', comp: g.comps[spec.seeds[0][0]].name }, link: { kind: 'comp', id } }));
  const comp: Competition = { id, name: `Playoff ${g.comps[spec.seeds[0][0]].name}`, type: 'playoff', nation: g.comps[spec.seeds[0][0]].nation, tier: 0, clubs, table: [], ties: [], stage: '', finished: false, playoffFor: spec.winnerTo, meta: { spec }, pending: 0 };
  g.comps[id] = comp;
  if (spec.format === 'final2') {
    createTwoLegRound(comp, [[clubs[1], clubs[0]]], 'F2', cal.playoff.rel);
  } else {
    createTwoLegRound(comp, [[clubs[1], clubs[0]], [clubs[3], clubs[2]]], 'SF', cal.playoff.sf);
  }
}

/** (22/11) Originalens play-off for de engelske divisioner (cmCalendar.ts cmPlayoffRules): 0x573080/0x5783c0 lægger deltagerne fra tabellen +0xb1
 *  (tabellens rækkefølge, `spec.seeds`) i en Cup 0x522e00 med rundetabellen create_schedule(stage 0) (data/cmCupTables.ts ENG_PO1/2/3: semifinale
 *  2 ben, +0xd 0x204 = ingen udebanemål, +0xf 3 = forlænget/straffe i andet ben, 4 dage imellem; finale 1 kamp på neutral bane, +0xd 3).
 *  Pladserne 0x518790 (0x519265–0x519509): semifinalen har +0xd & 0x200 (ingen lodtrækning) – deltager j søger fra kamp 0, og for hver kamp
 *  rand(2) (0x90cfc0): ≠ 0 → hjemmepladsen først, 0 → udepladsen først (den første ledige; fuld kamp → næste). Ingen nyheder ved oprettelsen
 *  (0x51c410's lodtrækningsnyhed 0x27 kun uden 0x200). Turneringen er ligaen selv i originalen (fixture +0 = ligaens id – gameInputs.ts). */
function setupCmPlayoff(id: string, spec: { seeds: [string, number][]; winnerTo: string; cm: string }, season: number, cal: SeasonCalendar) {
  const g = gs();
  const lg = g.comps[spec.seeds[0][0]];
  if (!lg) return;
  const order = finalOrder(lg);
  const clubs = spec.seeds.map(([, pos]) => order[pos - 1]).filter((c): c is number => c !== undefined);
  if (clubs.length < 4) return;
  const sf = cmCupRound(spec.cm, season, 1, 2, true), fi = cmCupRound(spec.cm, season, 2, 2, true);
  if (!sf || !fi) return;
  // originalens datoer med originalens kalender; ellers spillets (udvidet tilstand), og aldrig i fortiden
  const own = cmCalendarOn(g) && sf.date > g.date;
  const d1 = own ? sf.date : cal.playoff.sf[0], d2 = own ? addDays(sf.date, sf.gap) : cal.playoff.sf[1];
  const comp: Competition = { id, name: `${lg.name} Playoff`, type: 'playoff', nation: lg.nation, tier: 0, clubs, table: [], ties: [], stage: 'SF', finished: false,
    playoffFor: spec.winnerTo, meta: { spec, cmPo: spec.cm, cmYear: season, roundsTotal: 2, finalDate: own ? fi.date : cal.playoff.final }, pending: 0 };
  g.comps[id] = comp;
  // 0x518790: pladserne (hjemme, ude) pr. kamp
  const r = cmRand(g.seed ?? 0, 0x518790, Date.parse(g.date + 'T00:00:00Z') / 86400000);
  const slots: [number, number][] = [[-1, -1], [-1, -1]];
  for (const c of clubs) {
    for (let t = 0; ; t = (t + 1) % slots.length) {
      const T = slots[t], home = r(2) !== 0;
      const k: number = home ? (T[0] < 0 ? 0 : T[1] < 0 ? 1 : -1) : (T[1] < 0 ? 1 : T[0] < 0 ? 0 : -1);
      if (k >= 0) { T[k] = c; break; }
    }
  }
  const codes = { ...sf.cm, w32: 160 };
  for (const [h, a] of slots) {
    const tie: Tie = { id: g.nextId.tie++, a: h, b: a, legs: 2, stage: 'SF', fx: [] };
    comp.ties.push(tie);
    const f1 = newFixture(id, d1, h, a, 1, { stage: 'SF', tieId: tie.id, leg: 1, slot: sf.slot, cm: codes });
    const f2 = newFixture(id, d2, a, h, 1, { stage: 'SF', tieId: tie.id, leg: 2, slot: sf.slot, cm: { ...codes, w30: codes.w30 + 1 } });
    if (cmCalendarOn(g)) { cmPlaceFixture(g, f1); cmPlaceFixture(g, f2); }
  }
}

/** (22/11) play-off-finalen (rundetabellens anden post): Cup::draw_round 0x51c410 → 0x51e220 (lodtrækning – ingen 0x200); én kamp på neutral
 *  bane (+0x3c = 1), forlænget/straffe (+0x38 = 3), originalens dato/tidspunkt. IKKE porteret: lodtrækningsdatoen (her: når semifinalerne er
 *  afgjort) og lodtrækningsnyheden 0x27. */
function cmPlayoffFinal(comp: Competition, winners: number[], cal: SeasonCalendar) {
  const g = gs();
  const fi = cmCupRound(comp.meta!.cmPo as string, comp.meta!.cmYear as number, 2, 2, true);
  const r = cmRand(g.seed ?? 0, 0x51e220, Date.parse(g.date + 'T00:00:00Z') / 86400000);
  const [a, b] = r(2) ? [winners[1], winners[0]] : [winners[0], winners[1]];
  const date = (comp.meta?.finalDate as string | undefined) ?? cal.playoff.final;
  const f = createFinal(comp, a, b, date > g.date ? date : addDays(g.date, 2), fi ? { slot: fi.slot, cm: { ...fi.cm, w32: 160 } } : {});
  if (cmCalendarOn(g)) cmPlaceFixture(g, f);
}

/** Reservehold (fx "Real Sociedad B") må ikke rykke op i samme liga som førsteholdet */
export function isReserveTeam(clubId: number): boolean {
  return /\s(B|II)$/.test(gs().clubs[clubId]?.name ?? '');
}

/** Rækkefølgen for oprykning: som finalOrder, men uden reservehold */
export function promotionOrder(comp: Competition): number[] {
  return finalOrder(comp).filter((c) => !isReserveTeam(c));
}

/**
 * Ligatabellen i rigtig rækkefølge: i en split-liga står hele mesterskabsspillet over nedrykningsspillet,
 * uanset point (rækkerne har sæsonens samlede tal). Bruges til placeringer og visning.
 */
export function leagueRows(comp: Competition): TableRow[] {
  if (comp.type === 'league' && comp.groups && comp.splitDone) {
    const byClub = new Map(comp.table.map((r) => [r.club, r]));
    return finalOrder(comp).map((c) => byClub.get(c)).filter((r): r is TableRow => !!r);
  }
  return sortTable(comp.table.slice());
}

/** Ligaens endelige rækkefølge (respekterer split-grupper) */
export function finalOrder(comp: Competition): number[] {
  if (comp.groups && comp.type === 'league') {
    const champ = sortTable(comp.groups.champ ?? []).map((r) => r.club);
    const releg = sortTable(comp.groups.releg ?? []).map((r) => r.club);
    return [...champ, ...releg];
  }
  return sortTable(comp.table.slice()).map((r) => r.club);
}

// ---------- resultater ----------

function applyRow(row: TableRow, gf: number, ga: number) {
  row.p++;
  row.gf += gf;
  row.ga += ga;
  const res = gf > ga ? 'W' : gf === ga ? 'D' : 'L';
  if (res === 'W') { row.w++; row.pts += 3; } else if (res === 'D') { row.d++; row.pts++; } else row.l++;
  row.form = (row.form + res).slice(-5);
}

/** F535: én tom plads i et gemt spil. Brug kun resultaterne, hvis de også
 *  forklarer alle de eksisterende rækker. Ingen gæt ved split eller pointfradrag. */
export function repairBlankLeagueRows(g: GameState): void {
  for (const comp of Object.values(g.comps)) {
    if (comp.type !== 'league' || comp.finished || comp.groups || comp.splitDone || comp.stage !== 'regular') continue;
    const { clubs, table } = comp;
    if (table.length !== clubs.length || !table.some(r => !r || !clubs.includes(r.club))) continue;
    const missing = new Set(clubs);
    if (missing.size !== clubs.length || rulesFor(comp.id, clubs.length).split || clubs.some(id => !g.clubs[id])) continue;
    let blank = -1;
    const valid = table.every((r, i) => {
      if (r && missing.delete(r.club)) return true;
      if (blank !== -1 || (r && (clubs.includes(r.club) || r.p || r.w || r.d || r.l || r.gf || r.ga || r.pts || r.form))) return false;
      blank = i;
      return true;
    });
    if (!valid || blank < 0 || missing.size !== 1) continue;
    const [id] = missing;
    const rows = new Map(clubs.map(c => [c, emptyRow(c)]));
    const games = Object.values(g.fixtures).filter(f => f.comp === comp.id && f.result)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.slot ?? 1) - (b.slot ?? 1) || a.id - b.id);
    const seen = new Set<number>();
    for (const f of games) {
      const h = rows.get(f.home), a = rows.get(f.away), { hg, ag } = f.result!;
      if (!h || !a || h === a || f.pp || f.stage || seen.has(f.id) ||
          !Number.isSafeInteger(hg) || !Number.isSafeInteger(ag) || hg < 0 || ag < 0) break;
      seen.add(f.id);
      applyRow(h, hg, ag);
      applyRow(a, ag, hg);
    }
    const row = rows.get(id)!;
    if (!row.p || seen.size !== games.length) continue;
    const fields = ['p', 'w', 'd', 'l', 'gf', 'ga', 'pts', 'form'] as const;
    if (table.every((r, i) => i === blank || fields.every(k => r[k] === rows.get(r.club)![k]))) table[blank] = row;
  }
}

/** Registrér resultat i turneringen og håndtér videre runder */
export function recordResult(f: Fixture, res: MatchResultShort) {
  const g = gs();
  f.result = res;
  const comp = g.comps[f.comp];
  if (!comp) return;
  comp.pending--;
  if (comp.type === 'league') {
    const tableList = f.stage && comp.groups?.[f.stage] ? comp.groups[f.stage] : comp.table;
    const h = tableList.find((r) => r.club === f.home);
    const a = tableList.find((r) => r.club === f.away);
    if (h) applyRow(h, res.hg, res.ag);
    if (a) applyRow(a, res.ag, res.hg);
    // også i samlet tabel ved split, så sæsonens totaler kan vises
    if (f.stage && comp.groups?.[f.stage]) {
      const th = comp.table.find((r) => r.club === f.home);
      const ta = comp.table.find((r) => r.club === f.away);
      if (th) applyRow(th, res.hg, res.ag);
      if (ta) applyRow(ta, res.ag, res.hg);
    }
    checkLeagueProgress(comp);
    return;
  }
  // (runde 10C) Europa i originalens format: landets point; lodtrækningerne sker på deres dato (cmEurope.ts cmEuroDay)
  if (comp.meta?.cmEuro) { cmEuroResult(f); compHooks.cupFixture?.(comp, f); }
  // ny ligafase (samlet tabel)
  if (comp.type === 'continental' && f.stage === 'LP') {
    const h = comp.table.find((r) => r.club === f.home);
    const a = comp.table.find((r) => r.club === f.away);
    if (h) applyRow(h, res.hg, res.ag);
    if (a) applyRow(a, res.ag, res.hg);
    checkLeaguePhaseDone(comp);
    return;
  }
  // gammelt gruppespil (fra gem før ligafasen)
  if (comp.type === 'continental' && f.stage?.startsWith('G')) {
    const key = f.stage.slice(1);
    const rows = comp.groups![key];
    const h = rows.find((r) => r.club === f.home);
    const a = rows.find((r) => r.club === f.away);
    if (h) applyRow(h, res.hg, res.ag);
    if (a) applyRow(a, res.ag, res.hg);
    checkGroupsDone(comp);
    return;
  }
  if (f.tieId) resolveTie(comp, f);
}

function checkLeagueProgress(comp: Competition) {
  const g = gs();
  if (comp.pending > 0) return;
  // draft-liga: mester og evt. slutspil
  if (comp.meta?.draft) {
    comp.finished = true;
    comp.winner = finalOrder(comp)[0];
    compHooks.draftLeagueDone?.(comp);
    return;
  }
  const rules = LEAGUE_RULES[comp.id];
  if (rules?.split && !comp.splitDone) {
    generateSplit(comp);
    // kun til managere, hvis klub spiller i ligaen
    if (!cmActive(g)) forEachHuman(() => { if (g.clubs[g.userClub]?.league === comp.id) addNews({ cat: 'general', key: 'news.split', params: { comp: comp.name } }); });
    return;
  }
  comp.finished = true;
  const order = finalOrder(comp);
  comp.winner = order[0];
  compHooks.leagueDone?.(comp, order);
  // originalen: mesterskabet meldes, når 0x684cd0 sætter status 5 (cmLeagueNews.ts) – ikke ved sæsonslut
  if (!cmLeagueNewsOn(g, comp.id)) forEachHuman(() => { if (newsRelevant(...comp.clubs)) addNews({ cat: 'general', key: 'news.champions', params: { club: g.clubs[order[0]].name, comp: comp.name }, link: { kind: 'comp', id: comp.id } }); });
  celebrateTrophy(order[0], comp.name, 'league');
  if (rules?.playoff) {
    // Playoffs startes når alle involverede ligaer er færdige
    const leagues = [...new Set(rules.playoff.seeds.map((s) => s[0]))];
    if (leagues.every((l) => g.comps[l]?.finished)) setupPlayoff(`PO-${comp.id}`, rules.playoff, g.season);
  }
  // Ligaer der er "seed" i en anden ligas playoff (fx L2 3. plads i L1-playoff)
  for (const [lid, r] of Object.entries(LEAGUE_RULES)) {
    if (lid === comp.id || !r.playoff) continue;
    if (!r.playoff.seeds.some((s) => s[0] === comp.id)) continue;
    const leagues = [...new Set(r.playoff.seeds.map((s) => s[0]))];
    if (leagues.every((l) => g.comps[l]?.finished) && !g.comps[`PO-${lid}`]) setupPlayoff(`PO-${lid}`, r.playoff, g.season);
  }
}

/**
 * Ligafasen er slut: nr. 1-8 går direkte i 1/8-finalen (gemmes til senere), nr. 9-24 spiller en
 * knockout-playoff (seedet 9-16 mod useedet 17-24, to kampe), og nr. 25-36 er ude.
 */
function checkLeaguePhaseDone(comp: Competition) {
  const g = gs();
  if (comp.pending > 0 || comp.stage !== 'league') return;
  const order = sortTable(comp.table.slice()).map((r) => r.club);
  comp.meta = { ...(comp.meta ?? {}), directR16: order.slice(0, 8) };
  // ligafasen slut: nr. 1-8 videre direkte, 9-24 i playoff, resten ude
  order.forEach((club, i) => asOwner(club, () => addNews({ cat: 'match', key: i < 24 ? 'comp.groupThrough' : 'comp.groupOut', params: { club: g.clubs[club]?.name ?? '', comp: comp.name, pos: i + 1 }, link: { kind: 'comp', id: comp.id } })));
  comp.winner = undefined;
  const cal = calendar(g.season);
  const poDates = comp.id === 'CL' ? cal.cl.po : cal.uefa.po;
  const seeded = order.slice(8, 16);
  const unseeded = order.slice(16, 24);
  // seedet hold hjemme i den afgørende 2. kamp
  const pairs: [number, number][] = seeded
    .map((s, i) => [unseeded[7 - i], s] as [number, number])
    .filter(([u, s]) => u !== undefined && s !== undefined);
  if (!pairs.length) {
    // for få hold (lille verden): spring playoff over og lad nr. 1-? gå videre
    createKnockout(comp, order.slice(0, Math.max(2, Math.min(8, order.length))), 'R16', cal.cl.r16);
    return;
  }
  createTwoLegRound(comp, pairs, 'KPO', poDates);
}

/** Lav en knockout-runde ved at parre en liste af hold to og to (bruges som reserve) */
function createKnockout(comp: Competition, clubs: number[], stage: string, dates: string[]) {
  const list = clubs.slice();
  const pairs: [number, number][] = [];
  for (let i = 0; i + 1 < list.length; i += 2) pairs.push([list[i], list[i + 1]]);
  if (pairs.length === 1) { createFinal(comp, pairs[0][0], pairs[0][1], comp.id === 'CL' ? calendar(gs().season).cl.final : calendar(gs().season).uefa.final); return; }
  createTwoLegRound(comp, pairs, stage, dates);
}

function checkGroupsDone(comp: Competition) {
  const g = gs();
  if (comp.pending > 0 || comp.meta?.cmEuro) return;
  const winners: number[] = [];
  const runners: number[] = [];
  const groupOf = new Map<number, string>();
  for (const [key, rows] of Object.entries(comp.groups!)) {
    const s = sortTable(rows.slice());
    winners.push(s[0].club);
    runners.push(s[1].club);
    s.forEach((r, i) => asOwner(r.club, () => addNews({ cat: 'match', key: i < 2 ? 'comp.groupThrough' : 'comp.groupOut', params: { club: g.clubs[r.club]?.name ?? '', comp: comp.name, pos: i + 1 }, link: { kind: 'comp', id: comp.id } })));
    groupOf.set(s[0].club, key);
    groupOf.set(s[1].club, key);
  }
  const cal = calendar(g.season);
  // Vinder møder toer fra anden gruppe
  const r = rng.shuffle(runners.slice());
  const pairs: [number, number][] = [];
  for (const w of rng.shuffle(winners.slice())) {
    let idx = r.findIndex((x) => groupOf.get(x) !== groupOf.get(w));
    if (idx < 0) idx = 0;
    pairs.push([r.splice(idx, 1)[0], w]);
  }
  createTwoLegRound(comp, pairs, 'R16', cal.cl.r16);
}

/** Afgør om en kamp (på resultatet hg-ag) skal have en vinder fundet i forlænget/straffe */
/** Anden kamp i en dobbeltkamp: mål fra første kamp set fra denne kamps hjemme- og udehold (til motorens taktik) */
export function aggregateFor(f: Fixture): { prior: [number, number]; awayGoals: boolean } | undefined {
  const g = gs();
  if (!f.tieId || f.leg !== 2) return undefined;
  const tie = g.comps[f.comp]?.ties.find((t) => t.id === f.tieId);
  const first = tie?.fx.map((id) => g.fixtures[id]).find((x) => x?.leg === 1);
  if (!first?.result) return undefined;
  // første kamp: hjemme = tie.a (= denne kamps udehold)
  const flags = cmFlagsOf(g, f);
  return { prior: [first.result.ag, first.result.hg], awayGoals: !(flags !== null && flags & 0x4004) };
}

export function needsWinnerFn(f: Fixture): ((hg: number, ag: number, goals90?: [number, number]) => boolean) | undefined {
  const g = gs();
  if (!f.tieId) return undefined;
  const comp = g.comps[f.comp];
  const tie = comp?.ties.find((t) => t.id === f.tieId);
  if (!tie) return undefined;
  // (runde 10D) originalens kampflag: kun +0x38 & 3 (forlænget/straffe) kræver en vinder – ellers omkamp (Cup::process_fixture 0x51a6e0)
  const flags = cmFlagsOf(g, f);
  if (flags !== null && tie.legs === 1) return flags & 3 ? (hg, ag) => hg === ag : undefined;
  if (flags !== null && f.leg === 2 && !(flags & 3)) return undefined;
  if (tie.legs === 1) return (hg, ag) => hg === ag;
  if (f.leg !== 2) return undefined;
  const first = tie.fx.map((id) => g.fixtures[id]).find((x) => x?.leg === 1);
  if (!first?.result) return undefined;
  // første kamp: hjemme = tie.a. Anden: hjemme = tie.b
  const a1 = first.result.hg, b1 = first.result.ag;
  return (hg, ag, goals90) => {
    const aggA = a1 + ag, aggB = b1 + hg;
    if (aggA !== aggB) return false;
    // udebanemål (originalen: +0x38 & 0x4 = ingen udebanemål, 0x4000 = først efter forlænget – her ingen)
    if (flags !== null && flags & 0x4004) return true;
    return (goals90 ? goals90[1] : ag) === b1;   // udebanemål: kun mål inden for 90 minutter (0x51f2f0, Bosman F414)
  };
}

function resolveTie(comp: Competition, f: Fixture) {
  const g = gs();
  const tie = comp.ties.find((t) => t.id === f.tieId);
  if (!tie) return;
  const res = f.result!;
  // (runde 10D) uafgjort uden forlænget/straffe: omkamp efter +0x22 dage med +0x0f/+0x11's flag (Cup::process_fixture 0x51a6e0–0x51a803)
  if (tie.legs === 1 && f.cm && res.hg === res.ag && !res.pens && (f.cm.reps ?? 0) > (f.cm.rep ?? 0)) {
    const n = (f.cm.rep ?? 0) + 1;
    const fr = newFixture(comp.id, addDays(f.date, f.cm.days || 10), f.away, f.home, f.round, { stage: f.stage, tieId: tie.id, leg: 1, slot: f.slot,
      cm: { ...f.cm, w30: f.cm.w30 - (f.cm.rep ?? 0) + n, f38: f.cm.fRep?.[n - 1] ?? 3, rep: n } });
    // 0x51a830–0x51a8b2: kampdato + 0x22 dage, så altid find_new_fixture_date 0x5ab510 (oraklet: lørdag 13/10 → onsdag 24/10)
    cmFindNewDate(g, fr);
    // 0x51aab9–0x51aecc: derefter add_fixture 0x5aa680(omkampen, 1) – den flytter klubbernes kampe med lavere type på datoen (0x5ab510 godtager
    // en dato med en ligakamp, når omkampens type er højere). Uden det blev ligakampen stående samme dag, og menneskets ene kamp blev aldrig
    // spillet (20/11: FA Cup-omkampen Man Utd–West Ham lørdag 2/3-02 oven i Sunderland–Man Utd → 37/38 ligakampe)
    cmPlaceFixture(g, fr);
    // 0x51bb92–0x51bcfb: omkampens nyhed (type 0x14, cmCupNews.ts)
    cmCupDrawNews(g, comp, fr, fr.date, 1);
    return;
  }
  // fixture +0x3d/+0x3e (vinderens afgørelseskode – pokalnyheden 0x4b0b80): 3 forlænget (0x686219), 4 straffe / 5 shootout (+0x38 & 0x20,
  // 0x686342), 6 udebanemål (0x51ebe0); stillingen samlet (+0x4b/+0x4c, hjemmeholdet i denne kamp først) ved to ben
  const pensCode = ((cmFlagsOf(g, f) ?? 0) & 0x20) ? 5 : 4;
  const dec = { code: 0, hg: res.hg, ag: res.ag, agg: false };
  if (tie.legs === 1) {
    if (res.hg !== res.ag) { tie.winner = res.hg > res.ag ? f.home : f.away; if (res.et) dec.code = 3; }
    else if (res.pens) { tie.winner = res.pens[0] > res.pens[1] ? f.home : f.away; dec.code = pensCode; }
    else tie.winner = rng.chance(0.5) ? f.home : f.away;
  } else {
    if (f.leg !== 2) return;
    const first = tie.fx.map((id) => g.fixtures[id]).find((x) => x?.leg === 1);
    if (!first?.result) return;
    const aggA = first.result.hg + res.ag;
    const aggB = first.result.ag + res.hg;
    Object.assign(dec, { hg: aggB, ag: aggA, agg: true });
    const noAway = (cmFlagsOf(g, f) ?? 0) & 0x4004;
    if (aggA !== aggB) { tie.winner = aggA > aggB ? tie.a : tie.b; if (res.et) dec.code = 3; }
    else if (!noAway && (res.ag90 ?? res.ag) !== first.result.ag) { tie.winner = (res.ag90 ?? res.ag) > first.result.ag ? tie.a : tie.b; dec.code = 6; }
    else if (res.pens) { tie.winner = res.pens[0] > res.pens[1] ? f.home : f.away; dec.code = pensCode; }
    else tie.winner = rng.chance(0.5) ? tie.a : tie.b;
  }
  if (tie.winner) compHooks.cupTieDone?.(comp, f, tie.winner, tie.winner === tie.a ? tie.b : tie.a);
  // 0x519690 (type 0x10) for begge hold, når kampen har originalens koder; ellers spillets egne nyheder
  const cmNews = !!compHooks.cupNews?.(comp, tie, f, dec);
  if (!cmNews) tieNews(comp, tie);
  cmCupPendResolve(comp, tie);
  // med originalens nyhed er finalevinderens nyhed (status 1, +0x30 = 150 → 0x786860) allerede sendt – ingen ekstra news.cupWin
  cupWinSent = cmNews;
  advance(comp, tie.stage);
  cupWinSent = false;
}

/** sat, mens advance() kører efter originalens pokalnyhed (cmCupNews.ts) – så sendes news.cupWin ikke også */
let cupWinSent = false;

/** spillets egne nyheder for kampe uden originalens koder (f.cm): "[klub] through to next round in …", "[klub] knocked out of …" */
function tieNews(comp: Competition, tie: Tie) {
  const g = gs();
  if (!tie.winner) return;
  const loser = tie.winner === tie.a ? tie.b : tie.a;
  const euro = comp.type === 'continental';
  const final = tie.stage === 'F' || tie.stage === 'F2';
  if (!final) asOwner(tie.winner, () => addNews({ cat: 'match', key: euro ? 'comp.throughEurope' : 'comp.through', params: { club: g.clubs[tie.winner!].name, comp: comp.name, opp: g.clubs[loser]?.name ?? '', round: tie.stage }, link: { kind: 'comp', id: comp.id } }));
  asOwner(loser, () => addNews({ cat: 'match', key: final ? (comp.type === 'playoff' ? 'comp.playoffLost' : 'comp.lostFinal') : 'comp.out', params: { club: g.clubs[loser]?.name ?? '', comp: comp.name, opp: g.clubs[tie.winner!]?.name ?? '', round: tie.stage }, link: { kind: 'comp', id: comp.id } }));
}

/** Brødteksten til pokalvinder-nyheden (comp_util.cpp 0x4b0b80, 0x99f324 ff.): "have won the X with a 2-1 win over Y." (to ben: "aggregate win"), ellers "have won the X championship." (0x98acec) */
function finalBodyParams(tie: Tie, winner: number, loser: number): Record<string, string | number> {
  const g = gs();
  const fxs = tie.fx.map((id) => g.fixtures[id]).filter((f) => f?.result);
  let w = 0, l = 0;
  for (const f of fxs) { const r = f.result!; const wg = f.home === winner ? r.hg : r.ag, lg = f.home === winner ? r.ag : r.hg; w += wg; l += lg; }
  if (!fxs.length || w <= l) return { body: 'plain' };
  return { body: fxs.length > 1 ? 'agg' : 'win', a: w, b: l, opp: g.clubs[loser].name };
}

function advance(comp: Competition, stage: string) {
  const g = gs();
  const stageTies = comp.ties.filter((t) => t.stage === stage);
  if (stageTies.some((t) => !t.winner)) return;
  const winners = stageTies.map((t) => t.winner!);
  const cal = calendar(g.season);
  // Europas turneringer slutter kun med finalen (UEFA Cup'ens playoff-runde 160 har én kamp – cmEurope.ts)
  if (stage === 'F' || stage === 'F2' || winners.length === 1 && comp.type !== 'cup' && !comp.meta?.cmEuro) {
    comp.finished = true;
    comp.winner = winners[0];
    const runnerUp = stageTies[0].a === winners[0] ? stageTies[0].b : stageTies[0].a;
    comp.meta = { ...(comp.meta ?? {}), runnerUp };
    if (!cupWinSent) forEachHuman(() => { if (comp.type === 'continental' || newsRelevant(...comp.clubs)) addNews({ cat: 'general', key: comp.type === 'playoff' ? 'news.playoffWin' : 'news.cupWin', params: { club: g.clubs[winners[0]].name, comp: comp.name, ...finalBodyParams(stageTies[0], winners[0], runnerUp) }, link: { kind: 'comp', id: comp.id } }); });
    if (comp.type !== 'playoff') celebrateTrophy(winners[0], comp.name, comp.type === 'continental' ? 'europe' : 'cup');
    if (comp.meta?.cmEuro) cmEuroFinished(comp);
    return;
  }
  // (runde 10C) næste runde trækkes på sin dato (cmEurope.ts); FA Cup'en på rundens lodtrækningsdato (cmFaCupDay)
  if (comp.meta?.cmVt) { if (stage === 'AF') cmVansFinal(comp); return; }
  if (comp.meta?.cmEuro || comp.meta?.cmFa) return;
  if (comp.type === 'cup') {
    const round = (comp.meta!.round as number) + 1;
    const byes = (comp.meta!.byes as number[]) ?? [];
    // (runde 10D) Liga Cup: rundens nye hold efter originalens tabel (cmEntry)
    const entry = (comp.meta!.cmEntry as Record<number, number[]> | undefined)?.[round] ?? [];
    const pool = [...(round === 2 ? [...winners, ...byes] : winners), ...entry];
    comp.meta!.byes = [];
    if (pool.length === 2 && !comp.meta!.cmCup) {
      createFinal(comp, pool[0], pool[1], cal.cupFinal);
      comp.meta!.round = round;
      return;
    }
    drawCupRound(comp, pool, round, cal);
    return;
  }
  if (comp.type === 'playoff') {
    if (winners.length === 2 && comp.meta?.cmPo) cmPlayoffFinal(comp, winners, cal);
    else if (winners.length === 2) createFinal(comp, winners[0], winners[1], (comp.meta?.finalDate as string | undefined) ?? cal.playoff.final);
    return;
  }
  // kontinental
  const isCL = comp.id === 'CL';
  // knockout-playoff slut: de 8 vindere møder de 8 direkte kvalificerede (nr. 1-8) i 1/8-finalen
  if (stage === 'KPO') {
    const direct = rng.shuffle(((comp.meta?.directR16 as number[]) ?? []).slice());
    const poWinners = rng.shuffle(winners.slice());
    // direkte kvalificeret (seedet) hjemme i den afgørende 2. kamp
    const r16: [number, number][] = direct
      .map((s, i) => [poWinners[i], s] as [number, number])
      .filter(([w, s]) => w !== undefined && s !== undefined);
    createTwoLegRound(comp, r16, 'R16', isCL ? cal.cl.r16 : cal.uefa.r16);
    return;
  }
  const list = rng.shuffle(winners.slice());
  const pairs: [number, number][] = [];
  for (let i = 0; i + 1 < list.length; i += 2) pairs.push([list[i], list[i + 1]]);
  if (list.length === 2) {
    createFinal(comp, list[0], list[1], isCL ? cal.cl.final : cal.uefa.final);
    return;
  }
  const next = list.length === 8 ? 'QF' : 'SF';
  const dates = isCL ? (next === 'QF' ? cal.cl.qf : cal.cl.sf) : next === 'QF' ? cal.uefa.qf : cal.uefa.sf;
  createTwoLegRound(comp, pairs, next, dates);
}

export function compPrize(compId: string, stage: string): number {
  if (compId === 'CL') return econIncome() * (({ LP: 2_100_000, G: 2_500_000, KPO: 1_000_000, R16: 11_000_000, QF: 12_500_000, SF: 15_000_000, F: 18_000_000 } as Record<string, number>)[stage] ?? 0);
  if (compId === 'UEFA') return econIncome() * (({ LP: 630_000, R32: 1_000_000, KPO: 300_000, R16: 1_500_000, QF: 2_500_000, SF: 4_000_000, F: 6_000_000 } as Record<string, number>)[stage] ?? 0);
  if (compId === 'UECL') return econIncome() * (({ LP: 400_000, R32: 500_000, KPO: 200_000, R16: 800_000, QF: 1_200_000, SF: 2_000_000, F: 3_000_000 } as Record<string, number>)[stage] ?? 0);
  return 0;
}

/**
 * Ældre gem fra før Conference League: tilføj turneringen til den igangværende sæson, hvis den
 * første runde ikke er spillet endnu. Sidste sæsons slutstillinger findes i klubbernes historik.
 */
export function addMissingConference(): boolean {
  const g = gs();
  if (g.comps.UECL || !g.comps.UEFA || g.humans?.some((h) => !h.bot && h.pid !== g.active)) return false;
  const cal = calendar(g.season);
  if (g.date >= cal.uefa.league[0]) return false;
  const prevTables: Record<string, number[]> = {};
  for (const c of Object.values(g.clubs)) {
    const h = c.history.find((x) => x.season === g.season - 1);
    if (!h || g.leagues[h.league]?.tier !== 1) continue;
    (prevTables[h.league] ??= [])[h.pos - 1] = c.id;
  }
  for (const k of Object.keys(prevTables)) prevTables[k] = prevTables[k].filter((x) => x !== undefined);
  const cupWinners: Record<number, number> = {};
  for (const c of g.seasonHistory.at(-1)?.comps ?? []) if (c.id.startsWith('CUP-') && c.winner) cupWinners[Number(c.id.slice(4))] = c.winner;
  // allerede kvalificerede (CL/UEFA) bevares; Conference League fyldes efter de nye regler
  const inEurope = new Set([...g.comps.CL?.clubs ?? [], ...g.comps.UEFA.clubs]);
  const conf = europeanQualifiers(prevTables, cupWinners).conf.filter((id) => !inEurope.has(id));
  if (conf.length < 36) {
    const extra = Object.values(g.clubs).filter((c) => !inEurope.has(c.id) && !conf.includes(c.id) && UEFA_NATIONS.has(g.nations[c.nation]?.name) && g.leagues[c.league]?.tier === 1).sort((a, b) => b.rep - a.rep);
    for (const c of extra) { if (conf.length >= 36) break; conf.push(c.id); }
  }
  setupUefaCup(conf.slice(0, 36), g.season, 'UECL', 'Conference League', 6);
  return true;
}
