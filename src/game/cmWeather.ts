// Originalens vejr (weather.cpp, Weather-objektet [0xde2f74]) – kun den originale database i ægte tilstand.
//
//   * Weather::load_config 0x922810 (create_game 0x828110, databasens dato): klimaområderne fra weather.cfg (0x922c40/0x922d20 – 44 områder,
//     fire perioder: startdag, 5 vind-, 5 nedbørs- og 7 varmetærskler; data/cmWeather.json, scripts/build-cm-weather.py) og fire bytes pr. by:
//     b0..b2 = ftol((rand(100) + rand(100)) · 0,5), b3 = rand(3) (0x922b06–0x922b96).
//   * Weather::update_city_weather 0x922ee0 – dagligt i tidspunkt 2 (forkørslen 0x5cca3b og hoveddagsløkken 0x5cd9aa, efter dagens kampe):
//     b = ftol((rand(100) + b) · 0,5), klemt til 0..100, for b0, b1, b2; rand(10) = 0 → b3 = rand(3).
//   * Weather::get_match_weather 0x923010 (init_match 0x6b8042 → engine+0x4756, Next Match 0x45e834): byen = stadionets (fixture+0x18 → +0x38),
//     ellers hjemmeklubbens stadion (+0x69) eller landets hovedstad (+0x53 → +0x7a); området = byens +0x34 (ellers byens lands hovedstads, ellers
//     0); perioden efter kampens dag (fixture+0x2a); rekorden [vind 0..4 (b2 mod W), nedbør 0/1/2/3/5 (b1 mod P), temperatur (varmebåndet af b2
//     mod H → 0x9232c0), byens b3] og under 0 °C sne/slud/hagl 6..9.
//   * Weather::get_temperature 0x9232c0: båndet · dagen modulo 6/7/8 + basis (−5 … 35), aftenkampe (fixture+0x3f = 2) koldere.
//   * Weather::get_pitch_condition 0x923970 (init_match 0x6b8055 → engine+1): banen af nedbør, temperatur, kapacitet (stadium +0x3c),
//     overdækning (+0x4c), undersoil heating (+0x4d) og fixturens hash (dag + udehold + hjemmehold + turnering) % 20.
//   * weather_format_description 0x9233a0 og pitch_condition_text 0x923b60: teksterne på kampskærmen og Next Match.
// Talrækken: originalens rand (0x90cfc0) trækkes af en egen deterministisk talrække (cmRand af spillets frø, dagen og adressen) – byernes
// tilstand er uafhængig af hinanden, så kun de byer, spillets klubber spiller i, føres.
//   * Weather::check_postponement 0x923630 fra MATCH_DAY 0x6b3c10 (0x6b3d20): udsatte kampe (kode & 1) med nyheden 0x923cc0/0x923dd0 og
//     ny dato 0x5ab510 + add_fixture 0x5aa680(kopi, 1) – cmWxPostponeDay.
//   * init_match's andet kald 0x6b806a (cmAbandonCode): kode & 3 = 2 → afbrydelsens minut engine+0xf638 = rand(2) ? rand(25) + 15 :
//     rand(30) + 50 af kampens talrække (gridMatch.ts; ryddet ved normal/fugtig/tør bane), stoppet i run_match_steps 0x6b9e98, og efter kampen
//     0x6b6021: nyheden 0x924050 + kopien på en ny dato (cmAbandoned).
import WX from './data/cmWeather.json';
import type { Fixture, GameState } from './types';
import { clubRepMem, cmActive, cmLogic, cmRand } from './cmPlayerData';
import { registerPrerun } from './cmPrerun';
import { clubSeason, seasonRow } from './cmFitness';
import { wealthBand } from './cmFinance';
import { cmGbp } from './cmMoney';
import { cmFindNewDate, cmPlaceFixture } from './cmCalendar';
import { addNews, fixturesOn } from './state';
import { asOwner } from './humans';

type Period = number[];   // [startdag, W0..W4, P0..P4, H0..H6]
const REGIONS = (WX as unknown as { regions: [number, string, Period[]][] }).regions;
const VERSIONS = (WX as unknown as { versions: Record<string, Record<string, [number, number, number, number, number]>> }).versions;

/** kampens vejr som originalens 4-byte rekord: [vind 0..4, nedbør 0..9, temperatur °C, byens vind 0..2] */
export type CmWeatherRec = [number, number, number, number];

// (MODERN_PARITY 12) 2026/27 i ægte tilstand: nye spil får opdateringens egne tabeller (g.cmWxTab fra world-cm.json – dens weather.cfg og byerne),
// som cm0102.exe læser med "October 2026 Data Update" i Data-mappen; ældre 2026-spil (uden tabellen) og udvidet tilstand er uændrede
export const cmWxOn = (g: GameState): boolean => (cmActive(g) || (cmLogic(g) && !!g.cmWxTab)) && !g.draft;

const dayNum = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86400000);
const doyOf = (iso: string) => { const y = +iso.slice(0, 4); return dayNum(iso) - Math.round(Date.UTC(y, 0, 1) / 86400000); };
const ftolHalf = (x: number) => Math.trunc(x * 0.5);
const pack = (b: number[]) => (b[0] & 0xff) | ((b[1] & 0xff) << 8) | ((b[2] & 0xff) << 16) | ((b[3] & 0xff) << 24);
const unpack = (v: number) => [v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >>> 24) & 0xff];

function clubTable(g: GameState): Record<string, [number, number, number, number, number]> {
  return g.cmWxTab?.c ?? VERSIONS[g.dbVersion ?? '3.9.60'] ?? VERSIONS['3.9.60'];
}
const regionsOf = (g: GameState) => g.cmWxTab?.r ?? REGIONS;
/** byerne, spillets klubber spiller i (stigende id – fast rækkefølge for talrækken) */
function cities(g: GameState): number[] {
  const t = clubTable(g), s = new Set<number>();
  for (const id of Object.keys(g.clubs)) { const e = t[id]; if (e) s.add(e[0]); }
  return [...s].sort((a, b) => a - b);
}

/** 0x922810 0x922b06–0x922b96: byernes fire bytes ved spillets oprettelse */
export function cmWxInit(g: GameState, day: number): void {
  const rand = cmRand(g.seed ?? 0, 0x922810);
  const c: Record<number, number> = {};
  for (const id of cities(g)) {
    const b0 = ftolHalf(rand(100) + rand(100)), b1 = ftolHalf(rand(100) + rand(100)), b2 = ftolHalf(rand(100) + rand(100));
    c[id] = pack([b0, b1, b2, rand(3)]);
  }
  g.cmWx = { d: day, c };
}

/** 0x922ee0 for dagen `day` (dagnummer) – én gang pr. dag */
export function cmWxUpdate(g: GameState, day: number): void {
  if (!g.cmWx) cmWxInit(g, day - 1);
  const W = g.cmWx!;
  if (day <= W.d) return;
  cmWxStep(W.c, cities(g), cmRand(g.seed ?? 0, day, 0x922ee0));
  W.d = day;
}

/** 0x922f00–0x923002: byernes løkke (byerne `ids` i rækkefølge, tilstanden c[by] = de fire bytes) – eksporteret til exact-phase'
 *  weatherAdapters (billede → c, oraklets rand-strøm over alle byer [0xae2354]) */
export function cmWxStep(c: Record<number, number>, ids: number[], rand: (n: number) => number): void {
  for (const id of ids) {
    const b = unpack(c[id] ?? 0);
    for (let k = 0; k < 3; k++) b[k] = Math.max(0, Math.min(100, ftolHalf(rand(100) + b[k])));   // 0x922f00–0x922fd8
    if (rand(10) === 0) b[3] = rand(3);                                                            // 0x922fdb–0x922ff6
    c[id] = pack(b);
  }
}

/** hoveddagsløkken 0x5cccd0 (tidspunkt 2, efter dagens kampe): vejret for dagen, der lige er spillet */
export function cmWxDaily(g: GameState): void {
  if (cmWxOn(g)) cmWxUpdate(g, dayNum(g.date));
}
// forkørslen 0x5cc850 (tidspunkt 2): 0x922ee0 hver dag fra databasens dato til spillets start
registerPrerun('weather', (g, day) => { if (cmWxOn(g)) { if (!g.cmWx) cmWxInit(g, day - 1); cmWxUpdate(g, day); } });

/** 0x9232c0 Weather::get_temperature(båndet, fixture) */
export function cmTemperature(band: number, doy: number, evening: boolean): number {
  const x = doy * band;
  let t: number;
  switch (band) {
    case 0: t = (x % 6) + 1; break;
    case 1: t = (x % 6) - 5; break;
    case 2: t = (x % 7) + 7; break;
    case 3: t = (x % 8) + 14; break;
    case 4: t = (x % 7) + 22; break;
    case 5: t = (x % 6) + 29; break;
    case 6: t = (x % 6) + 35; break;
    default: t = -100;
  }
  if (evening) t = t < 10 ? t - 2 : Math.trunc(t * 0.8);                                         // fixture+0x3f = 2 (0x92334c–0x923377)
  return t;
}

/** hjemmeholdets by/område/stadion (scripts/build-cm-weather.py) – null: ingen by */
function venue(g: GameState, f: Fixture) { return clubTable(g)[f.home] ?? null; }

/** 0x923010 Weather::get_match_weather(rekord, fixture) med byernes tilstand nu. Stadionet er hjemmeholdets – også på neutral bane, hvor
 *  originalen bruger kampens stadion fixture+0x18 (spillets kampe har ikke et; *estimeret*). */
export function cmMatchWeather(g: GameState, f: Fixture): CmWeatherRec {
  const doy = doyOf(f.date), evening = (f.slot ?? 1) === 2;
  const v = venue(g, f);
  const reg = regionsOf(g)[v ? v[1] : 0][2];
  // 0x9230f3–0x923118: perioden (vinter før forårets startdag)
  const s = doy < reg[0][0] ? 3 : doy < reg[1][0] ? 0 : doy < reg[2][0] ? 1 : doy < reg[3][0] ? 2 : 3;
  if (!v) return [0, 0, cmTemperature(2, doy, evening), 0];                                       // 0x92311f: ingen by
  if (!g.cmWx) cmWxInit(g, dayNum(g.date));
  const b = unpack(g.cmWx!.c[v[0]] ?? 0).map((x) => (x << 24) >> 24);                            // signerede bytes (jge)
  const P = reg[s];
  const W = P.slice(1, 6), Pr = P.slice(6, 11), H = P.slice(11, 18);
  const wind = b[2] < W[0] ? 0 : b[2] < W[1] ? 1 : b[2] < W[2] ? 2 : b[2] < W[3] ? 3 : b[2] < W[4] ? 4 : 0;
  let precip = b[1] < Pr[0] ? 0 : b[1] < Pr[1] ? 1 : b[1] < Pr[2] ? 2 : b[1] < Pr[3] ? 3 : b[1] < Pr[4] ? 5 : 0;
  // 0x9231a2–0x923237: varmebåndet (sic: under H0 = bånd 1, under H1 = bånd 0), ellers 3
  const band = b[2] < H[0] ? 1 : b[2] < H[1] ? 0 : b[2] < H[2] ? 2 : b[2] < H[3] ? 3 : b[2] < H[4] ? 4 : b[2] < H[5] ? 5 : b[2] < H[6] ? 6 : 3;
  const temp = cmTemperature(band, doy, evening);
  const cw = b[3];
  if (temp < 0) {                                                                                  // 0x923248–0x9232ab: frost
    if (precip === 1) precip = 6;
    else if (precip === 2 || precip === 3) precip = cw === 0 ? 6 : cw === 1 ? 7 : 8;
    else if (precip === 5) precip = cw === 0 ? 8 : cw === 1 ? 7 : 9;
  }
  return [wind, precip, temp, cw];
}

let compIdx: (g: GameState, comp: string) => number = (_g, comp) => { const m = /^CM(\d+)$/.exec(comp); return m ? +m[1] : -1; };
/** turneringens id i originalen (gameInputs.ts CM_COMP_ID) – sat af kampmotorens indgange */
export function setCmWxCompId(fn: (g: GameState, comp: string) => number): void { compIdx = fn; }

/** 0x923970 Weather::get_pitch_condition(rekord, fixture): 0 Normal, 1 Muddy, 2 Damp, 4 Dry, 8 Water-logged, 0x10 Frozen, 0x20 Snowy, 0x40 Hard */
export function cmPitchCondition(g: GameState, f: Fixture, rec: CmWeatherRec): number {
  const v = venue(g, f);
  if (!v || v[3] !== 0) return 0;                                                                  // intet stadion / overdækket (+0x4c)
  const cap = v[2], heat = v[4] !== 0;
  // 0x923994–0x9239ae: (dag + udehold +0x10 + hjemmehold +0xc + turnering +0) % 20 – klubbernes indeks = databasens id
  const h = (doyOf(f.date) + f.away + f.home + compIdx(g, f.comp)) % 20;
  const [, p, T] = rec;
  const mild = T >= 1 && T < 29;
  if (p === 5 && mild) return heat ? (cap > 27500 ? 2 : 1) : (cap <= 17500 ? 8 : 1);
  if (p === 1 && mild) return heat ? (cap > 27500 ? (h >= 4 ? 0 : 2) : (h >= 6 ? 0 : 2)) : 2;
  if ((p === 2 || p === 3) && mild) return heat ? (cap > 27500 ? (h !== 0 ? 0 : 2) : (h >= 4 ? 0 : 2)) : (h >= 3 ? 0 : 2);
  if (p === 4 && mild) return heat ? (cap > 27500 ? (h >= 3 ? 0 : 2) : 2) : (cap > 17500 ? 2 : 1);
  if (T < 1 && (p === 1 || p === 8)) return heat ? 2 : cap > 45000 ? 2 : cap <= 12500 ? 0x10 : 1;
  if (p === 9) return heat ? (cap > 30000 ? 2 : 1) : (cap <= 20000 ? 0x20 : 1);
  if (p === 0 && T >= 29) return cap <= 35000 ? 0x40 : 4;
  return 0;
}

/** kampens vejr og bane: gemt ved kampstarten (Fixture.wx), ellers regnet af byernes tilstand nu (udsigten) */
export function cmFixtureWeather(g: GameState, f: Fixture): { rec: CmWeatherRec; pitch: number } {
  if (f.wx) return { rec: [f.wx[0], f.wx[1], f.wx[2], f.wx[3]], pitch: f.wx[4] };
  const rec = cmMatchWeather(g, f);
  return { rec, pitch: cmPitchCondition(g, f, rec) };
}

/** init_match 0x6b8042/0x6b8055: vejret og banen fastlægges ved kampstarten (på kampdagen) og gemmes på kampen */
export function cmWxFix(g: GameState, f: Fixture): void {
  if (!cmWxOn(g) || f.wx || f.date > g.date) return;
  const { rec, pitch } = cmFixtureWeather(g, f);
  f.wx = [...rec, pitch];
}

// ---------------------------------------------------------------- teksterne (0x9233a0 / 0x923b60)

const WIND_KEYS = ['', 'cmwx.w1', 'cmwx.w2', 'cmwx.w3', 'cmwx.w4'];
const PRECIP_KEYS = ['cmwx.p0', 'cmwx.p1', 'cmwx.p2', 'cmwx.p3', '', 'cmwx.p5', 'cmwx.p6', 'cmwx.p7', 'cmwx.p8', 'cmwx.p9'];
const PITCH_KEYS: Record<number, string> = { 0: 'pitch.normal', 1: 'pitch.muddy', 2: 'pitch.damp', 4: 'pitch.dry', 8: 'pitch.waterlogged', 0x10: 'pitch.frozen', 0x20: 'pitch.snowy', 0x40: 'pitch.hard' };

/** 0x9233a0 weather_format_description: "Breezy, Wet, 12°C" (vindstille: kun nedbør – tørt hedder "Dry" – og temperaturen) */
export function cmWeatherText(rec: CmWeatherRec, t: (k: string, p?: Record<string, string | number>) => string): string {
  const wind = WIND_KEYS[rec[0]] ? t(WIND_KEYS[rec[0]]) : '';
  const pk = PRECIP_KEYS[rec[1]] ?? '';
  const precip = rec[1] === 0 ? (wind ? '' : t('cmwx.p0')) : pk ? t(pk) : '';
  const temp = t('cmwx.temp', { n: rec[2] });
  return wind ? (precip ? `${wind}, ${precip}, ${temp}` : `${wind}, ${temp}`) : `${precip}, ${temp}`;
}

/** 0x923b60 pitch_condition_text */
export function cmPitchText(pitch: number, t: (k: string) => string): string { return t(PITCH_KEYS[pitch] ?? 'pitch.normal'); }

// ---------------------------------------------------------------- udsatte kampe (0x923630 / 0x923cc0)

/** 0x923630 Weather::check_postponement(fixture) → koden: 0 spilles, 9 udsat (vandlidende bane, bit 8), 5 udsat (vejret, bit 4),
 *  6 afbrydes (vejret), 0x12 afbrydes (lyset, bit 0x10). MATCH_DAY udsætter ved bit 0; init_match bruger kun & 3 = 2 (ikke porteret).
 *  `rand` = originalens 0x90cfc0 (her kampens egen talrække som resten af vejret). */
export function cmCheckPostponement(g: GameState, f: Fixture, rand: (n: number) => number): number {
  const v = venue(g, f), home = g.clubs[f.home];
  // 0x923639–0x923686: stadion +0x18 med by +0x38 og kapacitet +0x3c, turnering +0x14 = hjemmeholdets division (+0x1c → +0x57), ikke overdækket +0x4c
  if (!v || !v[0] || !v[2] || !home || g.comps[f.comp]?.type !== 'league' || home.league !== f.comp || v[3] !== 0) return 0;
  // 0x669360(hjemmeholdet) → landets række i 0xb63d60: +0x39 slutdagen (dag i året), +0x3b året; uden række række 0 (dag 180)
  const today = dayNum(g.date), T = doyOf(g.date), Y = +g.date.slice(0, 4);
  const row = seasonRow(home.nation);
  const endDay = row ? row[1] : 180;
  const endIso = row ? new Date(clubSeason(home.nation, today)[2] * 86400000).toISOString().slice(0, 10) : null;
  // (række 0's år = sæsonens startår, som cmContractGame.ts' sæsontabel)
  const endYear = endIso ? +endIso.slice(0, 4) : g.season;
  // 0x92368c–0x9236e8: ikke i sæsonens sidste 60 dage (slutdag ≤ 60: ikke efter dag 340 i slutåret)
  if (endYear === Y && (endDay > 60 ? endDay - 60 < T : T > 340)) return 0;
  // 0x9236ea–0x92373f: aftenkamp (+0x3f = 2) med klubbens finanspost 0x5a0590: velstanden 0x5986b0 −2 → rand(1000), −1 → +0x166 > 15 ? rand(2500)
  // : rand(5000), ellers rand(5000); 0 → lyset svigter (0x12)
  const fin = g.cmFin?.[f.home];
  if ((f.slot ?? 1) === 2 && fin) {
    const band = wealthBand(Math.round((home.balance ?? 0) * cmGbp(g, f.home)), (clubRepMem(g, f.home) << 16) >> 16);
    const n = band === -2 ? 1000 : band === -1 && fin.s166 > 15 ? 2500 : 5000;
    if (rand(n) === 0) return 0x12;
  }
  // 0x923741: kampens vejr 0x923010 [vind, nedbør, temperatur, byens vind]
  const [wind, precip, temp] = cmMatchWeather(g, f);
  const cap = v[2], heat = v[4] !== 0, pro = (g.cmFin?.[f.home]?.status ?? g.cmClubStat?.[f.home]?.[0] ?? 1) === 1;   // club +0x64 = 1
  if (precip === 5) {                                                                              // 0x923752: kraftig regn
    if (temp >= 14 || temp < 1 || heat || cap > 20000) return 0;
    const n = cap > 12500 ? 250 : cap > 5000 ? (pro ? 150 : 30) : pro ? 50 : 10;
    return rand(n) === 0 ? 9 : 0;
  }
  if (precip === 8) {                                                                              // 0x9237db
    if (heat || cap > 15000) return 0;
    if (cap > 7500 && pro) return rand(4) !== 0 ? 5 : rand(4) === 0 ? 6 : 0;
    if (cap > 7500 || pro) return rand(30) === 0 ? 6 : rand(15) !== 0 ? 5 : 0;
    return rand(25) !== 0 ? 5 : rand(3) !== 0 ? 6 : 0;
  }
  if (precip === 9) {                                                                              // 0x923878
    if (wind === 4) {
      if (heat && rand(10) !== 0) return 0;
      if (cap > 10000) return rand(20) !== 0 ? 5 : rand(10) === 0 ? 6 : 0;
      return rand(50) === 0 ? 6 : rand(8) !== 0 ? 5 : 0;
    }
    if (heat && rand(20) !== 0) return 0;
    if (cap > 10000) return rand(10) === 0 ? 5 : rand(4) === 0 ? 6 : 0;
    return rand(50) === 0 ? 6 : rand(4) !== 0 ? 5 : 0;
  }
  return 0;
}

/** MATCH_DAY 0x6b3c10 (0x6b3d06–0x6b3d76) for dagen `iso`: hver uspillet kamp (tidspunkt 0, 1, 2) → 0x923630; bit 0 → kampen udsættes:
 *  nyheden 0x923cc0 (type 2, kun fra spilstarten – `news` = 0 i forkørslen – til begge klubbers manager), ny dato 0x5ab510 og add_fixture 0x5aa680(kampen, 1).
 *  Originalen beholder den gamle post med +0x43 = 0xfe ("P-P", 0x7d7263) og lægger en kopi ind med den nye dato: her bliver kampen kopien
 *  (samme id), og den gamle post gemmes i g.cmPP (kun til visningen – MATCH_DAY 0x6b3d11 og resultaterne springer 0xfe over). */
export function cmWxPostponeDay(g: GameState, iso = g.date, news = true): number {
  if (!cmWxOn(g)) return 0;
  const day = dayNum(iso);
  let n = 0;
  for (const slot of [0, 1, 2]) {
    for (const id of [...fixturesOn(iso)]) {
      const f = g.fixtures[id];
      if (!f || f.result || f.date !== iso || (f.slot ?? 1) !== slot || f.wx) continue;
      const code = cmCheckPostponement(g, f, cmRand(g.seed ?? 0, day, 0x923630, f.id));
      if (!(code & 1)) continue;
      n++;
      if (news) cmPostponedNews(g, f, code);
      cmPPAdd(g, f, iso);
      cmFindNewDate(g, f);
      cmPlaceFixture(g, f);
    }
  }
  return n;
}

/** init_match 0x6b805d–0x6b8089: Weather::check_postponement 0x923630 igen (på kampdagen) → kode & 3 i fixture +0x4d bit 12–13; 2 (koderne
 *  6/0x12) = kampen kan afbrydes. Talrækken: kampens egen vejrrække som MATCH_DAY's kald (adressen 0x6b806a) */
export function cmAbandonCode(g: GameState, f: Fixture): number {
  if (!cmWxOn(g)) return 0;
  return cmCheckPostponement(g, f, cmRand(g.seed ?? 0, dayNum(g.date), 0x6b806a, f.id)) & 3;
}

/** 0x6b6021–0x6b6096 (MATCH_DAY efter kampen, fixture +0x43 = 0xfd): nyheden 0x924050(kampen, kode & 3 = 2 → altid "match abandoned"), den
 *  gamle post beholdes (+0x43 = 0xfd) og kopien (+0x43..+0x4a = 0xff, +0x4d &= 0xcfff) får en ny dato 0x5ab510 og
 *  add_fixture 0x5aa680(kopi, 1). Turneringens resultat (vt+4) springes over – kampen er stadig uspillet. */
export function cmAbandoned(g: GameState, f: Fixture, news = true): void {
  const H = g.clubs[f.home], A = g.clubs[f.away];
  if (news && H && A) {
    const params = { home: H.short ?? H.name, away: A.short ?? A.name, fc: g.comps[f.comp]?.name ?? '' };
    for (const c of [f.home, f.away]) asOwner(c, () => addNews({ cat: 'match', key: 'cmwx.ab', params: { ...params }, link: { kind: 'fixture', id: f.id } }));
  }
  // (den gamle post med +0x43 = 0xfd vises af 0x7d7226 som "<+0x43>:<+0x44>" – ikke ført, da +0x44 i den gamle post ikke er læst)
  delete f.wx;
  delete f.result;
  cmFindNewDate(g, f);
  cmPlaceFixture(g, f);
}

/** 0x6b3d2d–0x6b3d43: den gamle post (kopien før den nye dato) med +0x43 = 0xfe; poster over et år gamle ryddes */
export function cmPPAdd(g: GameState, f: Fixture, iso: string): void {
  const keep = (g.cmPP ?? []).filter((p) => dayNum(p.date) > dayNum(iso) - 400);
  const { wx: _wx, result: _r, ...rest } = f;
  keep.push({ ...rest, id: -(f.id * 1000 + (dayNum(iso) % 1000)) - 1, date: iso, pp: 1 });
  g.cmPP = keep;
}

/** de udsatte kampes "P-P"-poster for en turnering eller en klub (Fixtures/Results/klubbens kampprogram) */
export function cmPPFixtures(g: GameState, pred: (f: Fixture) => boolean): Fixture[] {
  return (g.cmPP ?? []).filter(pred);
}

/** 0x923cc0 / 0x923dd0: overskrift ad5220 "{h} vs {a} {liga} match postponed", brødtekst efter grunden – bit 4 ad5164 (vejret), 8 ad50a0
 *  (vandlidende bane), 0x10 ad4fdc (lyset) */
function cmPostponedNews(g: GameState, f: Fixture, code: number): void {
  const H = g.clubs[f.home], A = g.clubs[f.away];
  if (!H || !A) return;
  const body = code & 4 ? 'weather' : code & 8 ? 'water' : 'lights';
  const params = { home: H.short ?? H.name, away: A.short ?? A.name, fc: g.comps[f.comp]?.name ?? '', body };
  for (const c of [f.home, f.away]) asOwner(c, () => addNews({ cat: 'match', key: 'cmwx.pp', params: { ...params }, link: { kind: 'fixture', id: f.id } }));
}
