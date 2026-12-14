// Forkørslens kampe (trinnet 'matches' = MATCH_DAY 0x6b3c10/0x6b4360 i 0x5cc850 – cmPrerun.ts): de konkurrencekampe, originalen spiller fra
// databasens dato (1/1-2001) til spilstarten (14/7-2001). Kun den originale database i ægte tilstand (cmActive), startåret 2001.
//
// Målt i oraklet (fit1, frø 1, 3.9.60: Injury::record_match 0x62c080 = én linje pr. kamp; kun turneringer med kampe før dag 194):
//   390  VM-kvalifikation, Oceanien: 20 gruppekampe (dag 93 ×4, 96 ×2, 100 ×4, 103 ×2, 107 ×4, 113 ×2, 114 ×2) + en dobbeltkamp (dag 170 og 174)
//   407  Copa América: alle 18 gruppekampe (dag 184 ×1, 185 ×1, 186–193 ×2); slutspillet efter starten (dag 195–202) – cmIntlFinals.ts
//   330  Intertoto Cup: dag 173 ×20, 177 ×20, 180 ×16, 187 ×16 · 326 Champions League, 1. kvalifikationsrunde: dag 191 ×9  (cmEurope.ts)
//   U21 (401) begynder først dag 201; alle andre turneringer (ligaer, pokaler, de øvrige VM-zoner) har ingen kampe i forkørslen.
// Dagene er oraklets (doy, 0 = 1/1); Oceaniens grupper, par og dage er originalens (0x91fa80/0x6835c0/0x91e2e0/0x685640/0x5aa680, nedenfor). Landsholdenes
// fyldspillere er originalens 0x90dc66 (cmVirtual.ts – playNation).
// Kampene spilles med landskampsmotoren (international.ts playNation) med g.date sat til dagen.
// Resultaterne står i g.intl.results (kind 'wcq'/'copa'), g.intl.cont (Copa-tabellerne) og g.intl.ofcq (Oceaniens grupper og finale).
import type { GameState } from './types';
import { cmActive } from './cmPlayerData';
import { dayNum } from './cmFitness';
import { registerPrerun } from './cmPrerun';
import { compHooks } from './hooks';
import { intlState, playNation, type IntlRow, type OfcQual } from './international';
import { cmLeaguePairs } from './cmFixtures';
import { msvcQsort } from './engine/grid/subs';
import { rng, rand90cfc0Of } from './rng';
import { cmFinalsDay } from './cmIntlFinals';
import { cmDate } from './cmCalendar';

export const PRERUN_YEAR = 2001;
const OFC_FINAL_DAYS = [170, 174];
const OFC_NATIONS = ['Australia', 'New Zealand', 'Fiji', 'Solomon Islands', 'Papua New Guinea', 'Vanuatu', 'Tahiti', 'New Caledonia', 'Samoa', 'Tonga', 'Cook Islands', 'American Samoa'];

export const cmPrerunMatchesOn = (g: GameState) => cmActive(g) && !g.draft;

const row = (n: number): IntlRow => ({ n, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });
function book(t: Record<number, IntlRow>, a: number, b: number, hg: number, ag: number): void {
  const x = t[a], y = t[b];
  x.p++; y.p++; x.gf += hg; x.ga += ag; y.gf += ag; y.ga += hg;
  if (hg > ag) { x.w++; x.pts += 3; y.l++; } else if (hg < ag) { y.w++; y.pts += 3; x.l++; } else { x.d++; y.d++; x.pts++; y.pts++; }
}

// ---------------------------------------------------------------- VM-kvalifikationen i Oceanien (turnering 390)
// WcOceaniaLeague (vtable 0x970d78): puljen 0x91fa80 (konstruktøren 0x91df90) = 10 pladser: Oceaniens landshold (verdensdelen [0x9cfa18]) i
// landetabellens rækkefølge uden New Caledonia [0x9cf530] og Papua New Guinea [0x9cf41c] (0x91fc89/0x91fc93), værterne og indehaveren (2002: ingen
// fra Oceanien), stop ved 10 – med et andet antal ingen turnering (0x91fce0); listen sorteres efter landsholdets omdømme club +0x80 (qsort 0x4b07d0).
// Gruppe A = ligaen selv, de lige pladser (init_group_table 0x91ec00 @0x91eca1); gruppe B = de ulige (create_second_group_stage 0x91f1a0).
// update_for_date 0x91f3d0: i år 2001 (0x91f486) laves kampene den første dag (forkørslens 1/1): League::create_fixtures 0x6835c0 for A (+0x44 = 0xff)
// og B (+0x44 = 0), ét ben, +0x40 = 2000 (cmFixtures.ts cmLeaguePairs – blandingen 0x686a70 med spillets frø og rand(30000) pr. gruppe).
// Finalen advance_stage 0x91f0d0 → 0x91f800: Cup_Stage(B's nr. 1, A's nr. 1) ude og hjemme, 20/6 og 24/6 (0x521eb0).
// Kampenes dage (ofcDates nedenfor): skemaet 0x91e2e0 + tv-pladserne + add_fixture 0x5aa680/0x5ab510 – som oraklets fixtures_2001.tmp
// (s1-3.9.60-e1: A [96, 93, 100, 107, 113], B [93, 107, 100, 103, 114] pr. række, +0x3a = 10, +0x24 = 105).
const OFC_LAST_DAY = OFC_FINAL_DAYS[1];
/** skemaet 0x91e2e0 → 0x68a160(s, række, dag, april, årstillæg 1, ugedag, tidspunkt, +0x40, 1): [dag, ugedag] pr. række (7/4 lør, 9/4 man, 11/4 ons,
 *  14/4 lør, 16/4 man; ugedag 0 = mandag) */
const OFC_SCHED: [number, number][] = [[7, 5], [9, 0], [11, 2], [14, 5], [16, 0]];
/** tv-pladserne 0x68a1c0(s, række, k, ugedag, tidspunkt k + 1, art 3, flag): gruppe A (+0x44 = 0xff, flag 0x80) lør/tir/fre/søn/tir, B (0x100)
 *  søn/ons/lør/man/ons – to pladser pr. række med samme ugedag */
const OFC_TV = [[5, 1, 4, 6, 1], [6, 2, 5, 0, 2]];

/** 0x54a2d0 på en dag i året 2001 (1/1-2001 er en mandag): den dag med ugedagen wd, der ligger højst 3 dage før eller efter */
const nearDoy = (d: number, wd: number) => { let x = wd - (d % 7); if (x > 3) x -= 7; if (x < -3) x += 7; return d + x; };

/** Kampenes dage for én gruppe (League::create_fixtures 0x6835c0 på 1/1-2001, FIXTURE_MANAGER-dagen 0):
 *  1. hver kamp på sin skemarækkes dag (0x68a160: Date(dag, april, 2001, ugedag)) → add_fixture(kampen, 1);
 *  2. 0x683e6d: for hver række med tv-art 3 move_fixtures_for_tv 0x685640(rækkens dag E): listen = rækkens kampe på E (0x5abd90, oprettelses-
 *     rækkefølgen); pr. tv-plads point 50 (100 for værtsnationens kamp – 390 har ingen vært), den første med flest; den flyttes til D = ugedagen
 *     nærmest E (0x5abc30) → add_fixture(kampen, 1);
 *  add_fixture 0x5aa680: højst 10 sammenstød pr. kald udefra; 0x5ad780(F, flag 0): et andet af holdenes kampe dagen før/samme dag/dagen efter
 *  (0x5adea5 – landsholdene har ingen andre kampe; stadionreglen 0x5adfbf gælder ikke 390 [0x9cf76c]) → kode = dens type 10 ≥ kampens 10 → kampen
 *  selv flyttes (0x5ab510) og lægges igen. 0x5ab510 type 10: vinduet [F − 3, F + 7], to gennemgange (anden med flag: også dag −2) × ugedagene
 *  ons, tir · lør, søn · man, tor, fre × cur i 4-dages skridt, så længe slut > cur: D = ugedagen nærmest cur, i dag + 2 ≤ D ≤ slut, uden sammenstød;
 *  ellers max(F, i dag) + 2. */
function ofcDates(ps: { row: number; home: number; away: number }[], gi: number): number[] {
  const day = ps.map((p) => dayNum(cmDate(OFC_SCHED[p.row][0], 3, PRERUN_YEAR, OFC_SCHED[p.row][1])) - dayNum(`${PRERUN_YEAR}-01-01`));
  const today = 0;
  const clash = (i: number, D: number, flag: boolean) => ps.some((o, j) => j !== i && (o.home === ps[i].home || o.home === ps[i].away || o.away === ps[i].home
    || o.away === ps[i].away) && (Math.abs(day[j] - D) <= 1 || (flag && day[j] === D - 2)));
  const findNewDate = (i: number) => {
    const F = day[i], start = F - 3, last = F + 7;
    for (let pass = 0; pass < 2; pass++) for (const grp of [[2, 1], [5, 6], [0, 3, 4]]) for (const wd of grp) {
      for (let cur = start; last > cur; cur += 4) {
        const D = nearDoy(cur, wd);
        if (today + 2 > D || D > last) continue;
        if (!clash(i, D, pass === 1)) { day[i] = D; return; }
      }
    }
    day[i] = Math.max(F, today) + 2;
  };
  let guard = 0;
  const place = (i: number, reset: boolean) => {
    if (reset) guard = 0;
    // 0x5aa935: koden (den anden kamps type 10) ≥ kampens 10 (+0x3a, oraklets fixtures_2001.tmp) → kampen selv flyttes og lægges igen
    if (guard < 10 && clash(i, day[i], false)) { guard++; findNewDate(i); place(i, false); }
  };
  ps.forEach((_, i) => place(i, true));
  OFC_SCHED.forEach(([d, wd], r) => {
    const E = dayNum(cmDate(d, 3, PRERUN_YEAR, wd)) - dayNum(`${PRERUN_YEAR}-01-01`);
    let list = ps.map((_, i) => i).filter((i) => ps[i].row === r && day[i] === E);
    for (let k = 0; k < 2 && list.length; k++) {
      const best = list[0];
      day[best] = nearDoy(E, OFC_TV[gi][r]);
      place(best, true);
      list = list.slice(1);
    }
  });
  return day;
}

/** puljen 0x91fa80 sorteret (0x4b07d0: omdømmet faldende, MSVC-qsort) – null = ikke 10 hold (0x91fce0: ingen turnering) */
function ofcPool(g: GameState): number[] | null {
  const byName = (nm: string) => g.nations.findIndex((n) => n.name === nm);
  const nz = byName('New Zealand');
  const oce = g.cmNationCont && nz >= 0 ? g.cmNationCont[nz] : undefined;
  const skip = new Set([byName('New Caledonia'), byName('Papua New Guinea')]);
  const list: number[] = [];
  g.nations.forEach((n, i) => {
    const inOce = oce !== undefined ? g.cmNationCont![i] === oce : OFC_NATIONS.includes(n.name);
    if (inOce && !skip.has(i) && list.length < 10) list.push(i);
  });
  if (list.length !== 10) return null;
  const rep = (n: number) => g.intl?.info?.[n]?.rep ?? g.cmNationRep?.[n] ?? 0;
  msvcQsort(list, (a, b) => rep(b) - rep(a));
  return list;
}

function ofcDraw(g: GameState): OfcQual | null {
  const pool = ofcPool(g);
  if (!pool) return null;
  const groups = [pool.filter((_, k) => !(k & 1)), pool.filter((_, k) => k & 1)];
  const fx: [number, number, number][] = [];
  groups.forEach((grp, gi) => {
    const ps = cmLeaguePairs({ comp: 390, clubs: grp, year: PRERUN_YEAR - 1, legs: 1, rows: 5, flags: 3, b44: gi - 1,
      seed: g.seed ?? 0, stadium: () => undefined, near: () => undefined, rand: rand90cfc0Of(() => rng.next()) });
    const days = ofcDates(ps, gi);
    ps.forEach((p, i) => fx.push([days[i], p.home, p.away]));
  });
  // dagens kampe: gruppe A før B, i oprettelsesrækkefølgen (stabil sortering)
  fx.sort((x, y) => x[0] - y[0]);
  const table: Record<number, IntlRow> = {};
  for (const n of pool) table[n] = row(n);
  return { year: PRERUN_YEAR, groups, table, final: [], fx };
}

function ofcDay(g: GameState, doy: number): void {
  const st = intlState();
  if (!st.ofcq) { const q = ofcDraw(g); if (!q) return; st.ofcq = q; }
  const q = st.ofcq;
  if (q.fx) {
    for (const [d, a, b] of q.fx) {
      if (d !== doy) continue;
      const r = playNation(a, b, 'wcq', 'G');
      book(q.table, a, b, r.hg, r.ag);
    }
  }
  const fi = OFC_FINAL_DAYS.indexOf(doy);
  if (fi >= 0) {
    if (!q.final.length) {
      const top = q.groups.map((grp) => grp.slice().sort((x, y) => q.table[y].pts - q.table[x].pts || (q.table[y].gf - q.table[y].ga) - (q.table[x].gf - q.table[x].ga) || q.table[y].gf - q.table[x].gf)[0]);
      if (top.length < 2) return;
      // 0x91f800: listen [B's nr. 1, A's nr. 1] – B hjemme i første kamp (oraklet: New Zealand–Australien 20/6)
      q.final.push({ stage: 'F1', a: top[1], b: top[0] }, { stage: 'F2', a: top[0], b: top[1] });
    }
    const tie = q.final[fi];
    // returkampen: forlænget/straffe kun ved samlet lige og lige mange udebanemål (hjemme i 2. kamp = t1.b)
    const f1 = q.final[0];
    const r = playNation(tie.a, tie.b, 'wcq', tie.stage, fi === 1 && ((hg: number, ag: number) => (f1.hg ?? 0) + ag === (f1.ag ?? 0) + hg && ag === (f1.ag ?? 0)));
    tie.hg = r.hg; tie.ag = r.ag; tie.pens = !!r.pens;
    if (fi === 1) {
      const [t1, t2] = q.final;
      const a = (t1.hg ?? 0) + (t2.ag ?? 0), b = (t1.ag ?? 0) + (t2.hg ?? 0);
      q.winner = a !== b ? (a > b ? t1.a : t1.b) : r.pens ? (r.pens[0] > r.pens[1] ? t2.a : t2.b) : (t2.ag ?? 0) > (t1.ag ?? 0) ? t1.a : t1.b;
      t1.winner = t2.winner = q.winner;
    }
  }
}

// ---------------------------------------------------------------- trinnet

/** forkørslens dag: g.date sættes til dagen under kampene (landskampene, 0x62c080 og resultaterne læser den) */
export function cmPrerunMatchDay(g: GameState, day: number, iso: string): void {
  if (!cmPrerunMatchesOn(g) || +iso.slice(0, 4) !== PRERUN_YEAR) return;
  const doy = day - dayNum(`${PRERUN_YEAR}-01-01`);
  const keep = g.date;
  g.date = iso;
  try {
    if (doy >= 0 && doy <= OFC_LAST_DAY) ofcDay(g, doy);
    cmFinalsDay(g, true);                                                  // Copa América 2001 (cmIntlFinals.ts)
    compHooks.euroPrerunDay?.(g, iso);
    // den sidste forkørselsdag: Europas kampe før starten er spillet (cmEuroCatchUp i slutningen af createGame har intet at gøre)
    if (compHooks.euroPrerunDay && day === dayNum(g.cmFitStart ?? keep) - 1) g.cmEuroCatchUp = false;
  } finally {
    g.date = keep;
  }
}
registerPrerun('matches', (g, day, iso, slot) => { if (slot === 0) cmPrerunMatchDay(g, day, iso); });
