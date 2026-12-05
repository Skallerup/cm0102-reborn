// Afgjorte pokal-/knockoutopgør som originalen (comp_util.cpp; ~/cm0102-engine/notes/agent-notes/cupresult-news-4b0b80.md):
//   Cup::process_fixture 0x51a6e0 (0x51af63) sætter holdpostens status (+0xa7 +5): rundetypen 0x8c (bronzekampen) → vinder 3 / taber 4,
//   ellers vinder 1 / taber 2, og kalder turneringens vt+0x40 for begge hold. Pokalklassernes vt+0x40 er 0x519690 (ikke ligaens 0x686670):
//   ingen nyhed ved venskabsturneringen (0x5c6710), vt+0x44 = −1 eller uden kamp; ellers NewsItem type 0x10 med pladserne klub, turnering,
//   status, adjektivklassen 0x4b0890(klub, kamp), vt+0x44's retur, kampens felter (0x4afeb0) og næste runde (rundeposten +0x6f, når
//   kampens runde +0x34 < antal runder +0x3c − 1 og den ≠ 0x8c; ellers −1). Udsendelsen: (status 1 og kampens +0x30 = 150 finalen) eller
//   (status 3 og +0x30 = 140) → 0x786860 (turneringens land +0x5d → 0x786520, verdensdel +0x59 → 0x786640, ellers alle 0x786780), ellers
//   klubbens manager 0x7861e0.
//   Visningen 0x77bc80 type 0x10 (0x77e2e2): kampen genskabes (0x4b0010) og turneringens vt+0x48 kalder overskriften 0x4b4420 og
//   brødteksten 0x4b0b80(klub, kamp, adjektiv, status, næste runde, tekst) – skabelonvalget er kørt i unicorn for alle indgange
//   (data/cmCupNews.ts). Sejr = status ∉ {2, 4, 0xff}.
import type { Competition, Fixture, GameState, Tie } from './types';
import { CM_CUP_BODY } from './data/cmCupNews';
import { cmCupRoundIds } from './cmFinance';
import { addNews, gs } from './state';
import { asOwner, forEachHuman, isHumanClub } from './humans';
import { compHooks } from './hooks';

/** club +0x80 (omdømmet) */
const rep80 = (g: GameState, c: number) => g.cmClubRep?.[c] ?? Math.round((g.clubs[c]?.rep ?? 0) * 100);
const idiv = (a: number, b: number) => Math.trunc(a / b);
const s8 = (v: number) => ((v & 0xff) << 24) >> 24;

/** 0x4b0890(klub, kamp): adjektivklassen ud fra omdømmet/500 (club +0x80, hjemme C og ude A, s8) og målforskellen d = hjemme − ude (samlet
 *  +0x4b/+0x4c, ellers efter forlænget +0x47/+0x48, ellers +0x43/+0x44). T = klubbens egen, O = modstanderens. Ingen tilfældighed.
 *  1 stor sejr, 2 excellent, 3 fine, 4 neutral, 5 disappointing, 6 shock, 7 very disappointing. */
export function cmCupAdj(home: boolean, repHome: number, repAway: number, hg: number, ag: number): number {
  const C = s8(idiv(repHome, 500)), A = s8(idiv(repAway, 500));
  const d = s8(hg - ag);
  const T = home ? C : A, O = home ? A : C;
  const m = home ? d : -d;   // klubbens målforskel
  if (m > 0) {
    // 0x4b0903 (hjemme) / 0x4b0a42 (ude): tærsklerne for "shock" er 8/2 hjemme og 13/7 ude
    const [t1, t3] = home ? [8, 2] : [13, 7];
    if (m < 3 && T < O - t1) return 6;
    if (m > 2 && T < O - t3) return 6;
    if (m > 4) return 1;
    if (m === 1) return T < O - 3 ? 2 : T < O ? 3 : 4;
    if (m === 2) return 4;
    return T < O ? 2 : 4;
  }
  if (m === 0) {
    // 0x4b0972 / 0x4b0ab3 (ens for begge)
    if (T < O - 16 || T - 15 > O) return 6;
    if (T < O - 11) return 2;
    if (T < O - 3) return 3;
    if (T - 5 > O) return 5;
    return T - 11 <= O ? 4 : 7;
  }
  // nederlag 0x4b09c8 / 0x4b0b01 (ens for begge)
  const n = -m;
  if (n < 3 && O < T - 7) return 6;
  if (n > 2) return O < T - 2 ? 6 : 4;
  if (n === 2) return 4;
  return T - 6 > O ? 7 : T - 2 > O ? 5 : 4;
}

/** rundeklassen til 0x4b0b80: næste runde > 0 (R), −2 (N), ellers finalen (+0x30 rundet ned = 150 og etapen 0: F) eller X */
export function cmCupRoundClass(next: number, w30: number, w32: number): 'R' | 'N' | 'F' | 'X' {
  if (next > 0) return 'R';
  if (next === -2) return 'N';
  const r = w30 < 1000 ? w30 - (w30 % 10) : w30;
  return r === 150 && w32 === 0 ? 'F' : 'X';
}

/** 0x4b0b80's skabelon (i18n cmcup.b.<adr>) */
export function cmCupBodyKey(cls: string, code: number, win: boolean, agg: boolean, stad: boolean, adj: number): string {
  const c = [3, 4, 5, 6, 7, 8].includes(code) ? code : 0;
  const e = CM_CUP_BODY[`${cls}${c}${win ? 1 : 0}${agg ? 1 : 0}${stad ? 1 : 0}`];
  const id = Array.isArray(e) ? e[adj >= 0 && adj <= 8 ? adj : 0] : e;
  return `cmcup.b.${id}`;
}

export interface CupDecision {
  /** fixture +0x3d/+0x3e: 3 forlænget (0x686219 – også golden goal), 4 straffe / 5 shootout (+0x38 & 0x20, 0x686342), 6 udebanemål (0x51ebe0), 0 ellers */
  code: number;
  /** stillingen 0x4b0b80/0x4b0890 bruger: samlet (to ben), ellers efter forlænget/90 min – hjemmeholdets først */
  hg: number; ag: number; agg: boolean;
}

/** nyhederne for begge hold (0x519690 ×2 fra 0x51afd3/0x51aff8) – false, når kampen ikke har originalens koder (så spillets egne) */
export function cmCupTieNews(comp: Competition, tie: Tie, f: Fixture, dec: CupDecision): boolean {
  const g = gs();
  if (!f.cm || !tie.winner) return false;
  const ids = cmCupRoundIds(g, comp, f);
  if (!ids) return false;
  const round = f.cm.b34, n = ids.length;
  const w30 = f.cm.w30, w32 = f.cm.w32 ?? 0;
  const rt = w30 < 1000 ? w30 - (w30 % 10) : w30;
  const next = round < n - 1 && ids[round + 1] !== 0x8c ? ids[round + 1] : -1;
  const cls = cmCupRoundClass(next, w30, w32);
  const loser = tie.winner === tie.a ? tie.b : tie.a;
  const bronze = rt === 0x8c;
  // fixture +0x18: hjemmeklubbens stadion (neutral bane +0x3c: stadionet kendes ikke hos os → uden "at …")
  const home = g.clubs[f.home], away = g.clubs[f.away];
  const stadName = !f.cm.b3c && home?.stadium ? home.stadium : '';
  const city = g.cmCityNames?.[g.cmCrowd?.[f.home]?.[4] ?? -1] ?? '';
  const stad = stadName ? (city ? `${stadName}, ${city}` : stadName) : '';
  const fc = comp.name;
  for (const [club, status] of [[tie.winner, bronze ? 3 : 1], [loser, bronze ? 4 : 2]] as const) {
    const win = status !== 2 && status !== 4;
    const isHome = club === f.home;
    const adj = cmCupAdj(isHome, rep80(g, f.home), rep80(g, f.away), dec.hg, dec.ag);
    // [esp+0x2f] = +0x3d ≠ 0 ? +0x3d : +0x3e – vinderens afgørelseskode gælder begge holds tekst
    const body = cmCupBodyKey(cls, dec.code, win, dec.agg, !!stad, adj);
    const own = g.clubs[club], opp = g.clubs[club === f.home ? f.away : f.home];
    if (!own || !home || !away) continue;
    const item = () => addNews({ cat: 'match', key: win ? 'cmcup.win' : 'cmcup.lose', params: {
      fid: f.id, club: own.short, opp: opp?.short ?? '', x: dec.hg, y: dec.ag, fc, fs: w32, fr: rt, nr: next, stad, body }, link: { kind: 'comp', id: comp.id } });
    const wide = (status === 1 && rt === 150) || (status === 3 && rt === 0x8c);
    if (!wide) { asOwner(club, item); continue; }
    // 0x786860: turneringens land (+0x5d) → menneskene med klub eller landshold i landet; ellers (Europa) verdensdelen/alle
    forEachHuman(() => {
      const me = g.clubs[g.userClub];
      if (comp.nation < 0 || me?.nation === comp.nation || g.manager.national?.nation === comp.nation) item();
    });
  }
  return true;
}

compHooks.cupNews = cmCupTieNews;

/** NewsItem type 0x14 – lodtrækningen: Cup::set_up_round 0x51cb90 (0x51cf5d–0x51d0e0; rundens +0x0d & 0x100 = 0), omkampen i process_fixture
 *  0x51a150 (0x51bb92–0x51bcfb) og den senere datering 0x51ebe0 (+0x0d & 0x100) – lige efter add_fixture 0x5aa680, når hjemme- eller udeholdet
 *  har en menneskelig manager (0x7875e0). Pladserne: 0 turneringen, 1 etapen (+0x3a), 2 rundens id (+7), 5 to ben (+0x21 = 2), 6 stadionet
 *  (fixture +4), 7/8 kampdatoen (dag/år), 3 = hjemmeholdet, hvis det er et menneskes, ellers udeholdet, 4 = det andet hold. Leveres til begge
 *  klubber (0x7861e0 – kun menneskene får den). Teksten 0x77bc80 type 0x14 (0x77e6f4): overskriften a6776c "{kampens navn} draw" (0x4bfa30
 *  form 3), brødteksten a67958 "{hold} will play {hold} in the {kampens navn}." (form 2, korte navne +0x38) + stadion/dato (a678cc/a67854 med
 *  stadion, a677f8/a677a8 uden; "first leg" ved to ben; datoen 0x54ba20 med ugedag og år). Stadionet: by-posten +0x38 findes, og navnet ≠ byens
 *  og ≠ "Unknown" → "navn, by" (sprog 0: '%s, %s'), ellers byens navn (uden by: stadionets). Neutral bane (+0x3c): stadionet kendes ikke hos
 *  os → uden "at …" (som cmCupTieNews). */
export function cmCupDrawNews(g: GameState, comp: Competition, f: Fixture, date: string, legs: number): void {
  const H = isHumanClub(f.home);
  if (!H && !isHumanClub(f.away)) return;
  const home = g.clubs[f.home], away = g.clubs[f.away];
  if (!home || !away) return;
  const own = H ? home : away, opp = H ? away : home;
  const w30 = f.cm?.w30 ?? 0, rt = w30 < 1000 ? w30 - (w30 % 10) : w30;
  const sn = !f.cm?.b3c && home.stadium ? home.stadium : '';
  const city = g.cmCityNames?.[g.cmCrowd?.[f.home]?.[4] ?? -1] ?? '';
  const stad = !sn ? '' : !city ? sn : sn !== city && sn !== 'Unknown' ? `${sn}, ${city}` : city;
  const params = { club: own.short, opp: opp.short, fc: comp.name, fs: f.cm?.w32 ?? 0, fr: rt, d1: date, stad, legs: legs === 2 ? 1 : 0 };
  for (const c of [f.home, f.away]) {
    if (isHumanClub(c)) asOwner(c, () => addNews({ cat: 'match', key: 'cmcup.draw', params: { ...params }, link: { kind: 'comp', id: comp.id } }));
  }
}

/** NewsItem type 0x27 – "draw today": Cup::draw_round 0x51c410 (0x51c647–0x51c7d3) efter lodtrækningen, når rundens kampe +0x1a ≥ 2, rundens
 *  +0x0d & 0x200 = 0 (fast parring – ingen lodtrækning) og turneringen hverken er en slutrunde (0x76d940) eller en venskabsturnering (0x5c6710).
 *  Pladserne: 0 turneringen, 1 etapen (+0x3a), 2 rundens id (+7), 4 +0x44, 5 runden, 6 0, 7 = (+0xab + 1 < +0xac – en tidligere trukket runde
 *  er endnu ikke sat op), 3 = klubben. Modtagerne: turneringens første Σ(+0x1c, runde 0..r) deltagere (+0xa7 – de hold, der er kommet med til og
 *  med runden) med +5 = 0 (ikke ude) og en menneskelig manager (0x7875e0); hver får sin egen (0x7861e0). Teksten 0x77bc80 type 0x27 (0x77f20c):
 *  overskriften a67414 "{kampens navn} draw today" (0x4bfa30 form 2), brødteksten med form 1: plads 7 ≠ 0 → a674f4 "The draw for the {navn} is
 *  made today.", ellers a67458 "{klubbens korte navn +0x38} have been entered into the draw for the {navn} which is decided today."
 *  Oraklet frø 1 (Arsenal): 27/9 Liga Cup R3 og 9/12 FA Cup R3, tidspunkt 1 (PM), plads 7 = 0; ingen ved R4/QF/SF (0x200) og CL QF (0x200). */
export function cmCupDrawTodayNews(g: GameState, comp: Competition, clubs: number[], w30: number, w32: number, early: boolean): void {
  const rt = w30 < 1000 ? w30 - (w30 % 10) : w30;
  for (const c of new Set(clubs)) {
    if (c < 0 || !g.clubs[c] || !isHumanClub(c)) continue;
    asOwner(c, () => addNews({ cat: 'match', key: 'cmcup.today', params: { club: g.clubs[c].short, fc: comp.name, fs: w32, fr: rt, early: early ? 1 : 0 },
      link: { kind: 'comp', id: comp.id } }));
  }
}
