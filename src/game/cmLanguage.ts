// Originalens sprog (player_stats.cpp, læst i cm0102.exe 3.9.68 – runde 9b, 12/11-2026; sikkert): PlayerStats' sprogtabel (+0x3c: poster à 6
// bytes – staff-id, sprog, flydende 0..10, sorteret), kontraktens +0x4f lave nibble (= flydende i klubbens sprog, 0x53ce90 = nibble − 10 i
// kampværdierne sub_6ec010) og den daglige indlæring i 0x5ce2d0.
//
//   0x7c6930 get_native_language_points(staff, L): nation +0x78 = L → 500, +0x79 = L → 300; Sverige L 22/32, Norge L 30/32, Danmark L 22/30
//            → 500, Belgien L 7 → 1000 (nøglelandene [0x9cf4a8]/[0x9cf408]/[0x9cf2c0]/[0x9cf244]); ellers anden nationalitet +0x1e: samme med
//            300/300/100 (Belgien L 7 → 500). Hovedsproget +0x77 giver 0 (0x7c6830 svarer 10 for det uden tabellen).
//   0x7bfd50 PlayerStats::PlayerStats (spilstarten, create_game 0x828ebb): for hver stab og L = 1..64: p = point, t = (20 − Adaptability)·10;
//            p ≠ 0 og p ≥ t → add_language(L, min(10, (p − t)/50)). (Ikke-spillere uden spillerpost i en udenlandsk klub: år i klubben ·
//            Adaptability · 0,05 – kun stab, ikke porteret: spillets stab har ingen sprog.)
//   0x7c6830 get_language_fluency(staff, club, L, brug kontrakten): klubbens land har samme sprog (+0x77) som spillerens land eller anden
//            nationalitet → 10; spillerens land/anden nationalitet har sproget L → 10; ellers tabellen (0 uden post).
//   0x85e960 generate_initial_contract / 0x866ee0 reset_morale_state: +0x4f lave nibble = min(10, 0x7c6830(staff, klub, klubbens sprog, 0)).
//   0x5ce2d0 0x5d2fb3: nibble < 10 og rand(ftol(100 − Adaptability·3,5)) = 0 → nibble + 1; nibble 1 → add_language(klubbens sprog, 1),
//            ellers improve_language(+1, højst 10).
// Forkørslen 1/1–14/7-2001 (0x5cc850, hele spillet dag for dag) er ikke med: målt mod ls20 (396 kampspillere 18.–25/8) passer kontraktens
// nibble bedst UDEN indlæring i forkørslen (351/396 ens, Σ(spil − orig) +21; med daglig indlæring 1/1→ 342/396, +180; fra ankomstdatoen
// 348, +58) – formentlig fordi 0x5ce2d0 kun kører dagligt for klubber, hvis division har en tabelpost [0xadadfc] (0x5ce46d), og 2001/02's
// tabeller først oprettes ved sæsonstarten (*antaget*, ikke læst).
// Spillets data: Nation.lang = [+0x77, +0x78, +0x79] (world-filen), GameState.cmLangTab = hele tabellen (alle personer, også hovedsprogene;
// ikke-spillerne – 0x7bfd50 nedenfor), Player.cmNation2 (+0x1e), Adaptability (+0x56).
import type { GameState, Player, Staff } from './types';
import { msvcQsort } from './engine/grid/subs';
import { ATTRS } from './attributes';

const s8 = (v: number) => (v << 24) >> 24;
export const adaptOf = (p: Player) => s8(p.attrs[ATTRS.indexOf('adaptability' as never)] || 10);
type Nat = { name: string; lang?: number[] } | undefined;

/** 0x7c6930: point for sproget L af spillerens land og anden nationalitet */
export function nativePoints(nat: Nat, nat2: Nat, L: number): number {
  if (!nat) return 0;
  const a = keyedPoints(nat, L, 500);
  if (a !== null) return a;
  if (nat.lang?.[1] === L) return 500;
  if (nat.lang?.[2] === L) return 300;
  if (!nat2) return 0;
  const b = keyedPoints(nat2, L, 300);
  if (b !== null) return b;
  if (nat2.lang?.[1] === L) return 300;
  return nat2.lang?.[2] === L ? 100 : 0;
}
/** nøglelandene i 0x7c6930 (uden lukning pr. kald – hukommelse ved spilstarten, 22/11) */
function keyedPoints(n: NonNullable<Nat>, L: number, hit: number): number | null {
  if (n.name === 'Sweden') { if (L === 0x16 || L === 0x20) return hit; }
  else if (n.name === 'Norway') { if (L === 0x1e || L === 0x20) return hit; }
  else if (n.name === 'Denmark') { if (L === 0x16 || L === 0x1e) return hit; }
  else if (n.name === 'Belgium') { if (L === 7) return hit === 500 ? 1000 : 500; }
  return null;
}

/** originalens startdato for England (0x830520: lørdagen nærmest 10/8 − 4 uger) – [0xdd6ec8], da PlayerStats bygges */
export const ORIGINAL_START = '2001-07-14';
const dayNo = (iso: string) => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86400000);

// ---- PlayerStats' sprogtabel (+0x3c/+0x40/+0x44): ÉN global liste over alle personer, poster à 6 bytes [staff-id (u32), sprog (s8), flydende
// (s8)], i GameState.cmLangTab pakket som id·0x10000 + (L & 0xff)·0x100 + (v & 0xff). Nøglen er personens nummer i originalens hukommelse
// (staff +0 = cmMemId; personer uden nummer – spil uden nummereringen – får 1e7 + id / 2e7 + id). add_language 0x7c6a30 lægger altid bagerst
// (dubletter kan opstå) og sorterer hele listen med qsort 0x945333 + 0x7c6d40, kun når flaget er sat; opslagene går via bsearch 0x946464.
const PK = 0x10000;
const eId = (e: number) => Math.floor(e / PK);
const eL = (e: number) => Math.floor((e % PK) / 0x100);
const eV = (e: number) => s8(e % 0x100);
const pack = (id: number, L: number, v: number) => id * PK + (L & 0xff) * 0x100 + (v & 0xff);
/** personens nøgle i tabellen (staff +0) */
export const langKey = (x: { id: number; cmMemId?: number; pos?: unknown }) => x.cmMemId ?? ('pos' in x ? 1e7 : 2e7) + x.id;
/** 0x7c6d40: id'erne, så sprogene (0xff = alle) */
function langCmp(aId: number, aL: number, bId: number, bL: number): number {
  if (aId !== bId) return aId - bId;
  if (aL === 0xff || bL === 0xff) return 0;
  return s8(aL) - s8(bL);
}
// Ved den daglige sortering er de fleste sammenligninger mellem forskellige
// personer. Pak kun sprogbytene ud ved samme id; behold dubletternes qsort-orden.
const entryCmp = (a: number, b: number) => {
  const x = eId(a), y = eId(b);
  return x !== y ? x - y : langCmp(x, eL(a), y, eL(b));
};
/** bsearch 0x946464 (MSVC 6 bsearch.c) med 0x7c6d40: pladsen for (id, L) – ikke nødvendigvis den første af flere – eller −1 */
function langFind(t: readonly number[], id: number, L: number): number {
  let lo = 0, hi = t.length - 1, num = t.length;
  L &= 0xff;
  while (lo <= hi) {
    const half = num >>> 1;
    if (half) {
      const mid = lo + (num & 1 ? half : half - 1);
      const r = langCmp(id, L, eId(t[mid]), eL(t[mid]));
      if (!r) return mid;
      if (r < 0) { hi = mid - 1; num = num & 1 ? half : half - 1; } else { lo = mid + 1; num = half; }
    } else return num && !langCmp(id, L, eId(t[lo]), eL(t[lo])) ? lo : -1;
  }
  return -1;
}
/** add_language 0x7c6a30(staff, L, v, sorter): bagerst [id, L, min(v, 10)], sorter = qsort af hele listen */
export function langAdd(g: GameState, id: number, L: number, v: number, sort: boolean): void {
  const t = (g.cmLangTab ??= []);
  v = s8(v);
  t.push(pack(id, L, v > 10 ? 10 : v));
  if (sort) msvcQsort(t, entryCmp);
}
/** improve_language 0x7c6ca0(staff, L, n, sorter): tom liste → add_language; fundet → + n (byte, højst 10); ellers add_language */
export function langImprove(g: GameState, id: number, L: number, n: number, sort: boolean): void {
  const t = g.cmLangTab;
  const i = t?.length ? langFind(t, id, L) : -1;
  if (i < 0) { langAdd(g, id, L, n, sort); return; }
  const v = s8(eV(t![i]) + n);
  t![i] = pack(id, L, v > 10 ? 10 : v);
}
/** tabellens værdi for (id, L) via bsearch (0x7c6830's opslag); undefined uden post */
export function langGet(g: GameState, id: number, L: number): number | undefined {
  const t = g.cmLangTab;
  if (!t?.length) return undefined;
  const i = langFind(t, id, L);
  return i < 0 ? undefined : eV(t[i]);
}
/** personens poster [L, v] i tabellens rækkefølge (visning/konvertering) */
export function langEntries(g: GameState, id: number): [number, number][] {
  const out: [number, number][] = [];
  for (const e of g.cmLangTab ?? []) if (eId(e) === id) out.push([s8(eL(e)), eV(e)]);
  return out;
}
/** sorteret indsættelse – samme resultat som add_language(…, 1) i 0x7bfd50, hvor listen er sorteret uden dubletter (bsearch går forud) */
function insertSorted(t: number[], id: number, L: number, v: number): void {
  const e = pack(id, L, v > 10 ? 10 : v);
  let lo = 0, hi = t.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (entryCmp(t[m], e) < 0) lo = m + 1; else hi = m; }
  t.splice(lo, 0, e);
}
/** bsearch + læg n til (højst 10), ellers add_language(…, 1) – 0x7c0228–0x7c0258 og 0x7c0958–0x7c098c */
function addOrBump(t: number[], id: number, L: number, n: number): void {
  const i = t.length ? langFind(t, id, L) : -1;
  if (i >= 0) { const v = s8(eV(t[i]) + n); t[i] = pack(id, L, v > 10 ? 10 : v); }
  else insertSorted(t, id, L, s8(n));
}

type Person = Player | Staff;
/** personens klub +0x39 i hukommelsen: klubben – eller for en cmExtra-ikke-spiller databasens klub (cmClub; uden for spillet: cmClubNames) */
function memClubNation(g: GameState, x: Person): number | undefined {
  if (x.club) return g.clubs[x.club]?.nation;
  const c = 'cmClub' in x ? x.cmClub : undefined;
  return c === undefined ? undefined : g.clubs[c]?.nation ?? g.cmClubNames?.[c]?.[1];
}
const isPlayer = (x: Person): x is Player => 'pos' in x;
const adaptOfAny = (x: Person) => isPlayer(x) ? adaptOf(x) : s8(x.cmHid?.[0] ?? 0);

/**
 * PlayerStats::PlayerStats 0x7bfd50 (spilstarten, create_game 0x828ebb): sprogtabellen for alle personer i hukommelsen i staff-rækkefølgen
 * (cmMemId). (1) 0x7c00fe: L = 1..64: p = 0x7c6930, t = (20 − Adaptability)·10; p ≠ 0 og p ≥ t → add_language(L, min(10, (p − t)/50), 0).
 * (2) 0x7c0174: ikke-spiller (+0x61 = 0, +0x69 ≠ 0) i en klub (+0x39) i et andet land end sit (+0x1a): år = [0xdd6eca] − +0x40 (bytes, < 0 →
 * intet, højst 10, 0 → intet), v = ftol(år · Adaptability · 0,05) i klubbens sprog +0x77: bsearch → + v (højst 10), ellers add_language(…, 1).
 * (3) qsort 0x7c0288. (4) 0x7c0880–0x7c098c: historikken (`lg` = CMRatings.lg – dagene pr. sprog, world-filen; klubbens sprog mindst dagene i
 * klubben 0x54cdb0 mod [0xdd6ec8]): dage ≠ 0 og ≥ t → bsearch + min(10, (dage − t)/50), ellers add_language(…, 1). Ingen sprog springes over
 * (også hovedsproget – 0x7c6830 læser dem aldrig, men pladserne i listen følger dem).
 */
export function buildLangTable(g: GameState, lgOf: (p: Player) => number[] | undefined, histOf: (s: Staff) => boolean = () => false): number[] {
  const people: Person[] = [];
  for (const p of Object.values(g.players)) if (p.cmMemId !== undefined) people.push(p);
  const seen = new Set(people.map((p) => p.cmMemId));
  for (const s of Object.values(g.staff)) if (s.cmMemId !== undefined && !seen.has(s.cmMemId)) people.push(s);
  people.sort((a, b) => a.cmMemId! - b.cmMemId!);
  const t: number[] = [];
  const year = (iso: string | undefined) => iso ? +iso.slice(0, 4) : 0;
  const curYear = (g.dbYear ?? 2001) < 2020 ? 2001 : year(g.date);
  for (const x of people) {
    const id = x.cmMemId!;
    const nat = g.nations[x.nation], nat2 = x.cmNation2 !== undefined ? g.nations[x.cmNation2] : undefined;
    const tt = (20 - adaptOfAny(x)) * 10;
    for (let L = 1; L <= 0x40; L++) {
      const pts = nativePoints(nat, nat2, L);
      if (pts === 0 || pts < tt) continue;
      t.push(pack(id, L, Math.min(10, Math.trunc((pts - tt) / 50))));
    }
    if (!isPlayer(x)) {
      const cnat = memClubNation(g, x);
      const cn = cnat !== undefined ? g.nations[cnat] : undefined;
      if (cn?.lang && cnat !== x.nation) {
        let yrs = s8((curYear & 0xff) - (year(x.cmJoined) & 0xff));
        if (yrs >= 0 && (yrs = Math.min(yrs, 10)) !== 0) {
          const v = s8(Math.trunc(yrs * adaptOfAny(x) * 0.05));
          addOrBump(t, id, cn.lang[0], v);
        }
      }
    }
  }
  msvcQsort(t, entryCmp);
  // 0x7c0748–0x7c0c9b: historiktabellen pr. person i hukommelsens rækkefølge (0x7c05b5). En spiller (+0x61 ≠ 0) ≠ esi → flush(esi) 0x7c085d,
  // dagene nulstilles 0x7c09a0 og tærsklen 0x7c09cf = (20 − Adaptability)·10 for den nye; en ikke-spiller med poster sætter kun esi
  // (0x7c080d → 0x7c0c7d) – den forrige spillers dage og tærskel flushes derfor på ikke-spilleren. Den sidste person flushes aldrig (0x7c0ca1).
  let esi: Person | undefined, days: Int16Array = new Int16Array(65), tt: number | undefined;
  for (const x of people) {
    if (isPlayer(x)) {
      const lg = lgOf(x);
      if (!lg) continue;
      if (esi && tt !== undefined) flushHist(g, t, esi, days, tt);
      days = lgDaysOf(g, x, lg); tt = (20 - adaptOf(x)) * 10;
    } else if (!histOf(x)) continue;
    esi = x;
  }
  return t;
}
/** 0x7c085d–0x7c099a: personens nationalitet +0x1a ≠ 0; klubbens sprog (≠ nationens) mindst dagene i klubben 0x54cdb0 mod [0xdd6ec8];
 *  dage ≠ 0 og ≥ t → bsearch + min(10, (dage − t)/50), ellers add_language(…, 1) */
function flushHist(g: GameState, t: number[], x: Person, days: Int16Array, tt: number): void {
  const nat = g.nations[x.nation];
  if (!nat?.lang) return;
  const id = x.cmMemId!;
  let Lc: number | undefined, dc = 0;
  const L0 = g.nations[memClubNation(g, x) ?? -1]?.lang?.[0];
  if (L0 && L0 !== nat.lang[0]) {
    // [0xdd6ec8] = spillets start: England 14/7-2001; (MODERN_PARITY 12) 2026/27 spillets startdato
    const since = x.cmJoined ? dayNo((g.dbYear ?? 2001) < 2020 ? ORIGINAL_START : g.date) - dayNo(x.cmJoined) : 0;
    const had = days[L0];
    const d = had > since ? had : since;
    Lc = L0; dc = (d << 16) >> 16;
  }
  for (let L = 1; L <= 0x40; L++) {
    const d = L === Lc ? dc : days[L];
    if (d === 0 || d < tt) continue;
    addOrBump(t, id, L, Math.min(10, Math.trunc((d - tt) / 50)));
  }
}
/** 0x7c0b74–0x7c0c51: dagene pr. sprog af world-filens poster (`lg` = [klub, +dage, …]): klubben i hukommelsen (ellers NULL-peger, 0x7c09fb)
 *  i et andet land end personens to (+0x1a/+0x1e) med sproget L = nation +0x77 (1..64): dage[L] += dage (16 bit); er klubben den nuværende
 *  (+0x39): dage[L] = ftol(max(0,7·D, dage[L])), D = 365·(år − +0x40) − +0x3e + [0xae2c90] (databasens 1/1-2001: år 2001, dag 0) af
 *  ankomstdatoen, som den står i hukommelsen ved spilstarten (cmJoined) */
function lgDaysOf(g: GameState, x: Player, lg: number[]): Int16Array {
  const days = new Int16Array(65);
  let D = 0;
  if (x.cmJoined) { const y = +x.cmJoined.slice(0, 4); D = 365 * (2001 - y) - (dayNo(x.cmJoined) - dayNo(`${y}-01-01`)); }
  for (let k = 0; k + 1 < lg.length; k += 2) {
    const c = g.clubs[lg[k]];
    if (!c || c.nation === x.nation || c.nation === x.cmNation2) continue;
    const L = g.nations[c.nation]?.lang?.[0] ?? 0;
    if (L < 1 || L > 64) continue;
    days[L] += lg[k + 1];
    if (x.club === c.id) days[L] = Math.trunc(Math.max(0.7 * D, days[L]));
  }
  return days;
}

/** 0x7c6830(spiller, klub, L, 0): hvor flydende spilleren er i sproget L (0..10) */
export function languageFluency(g: GameState, p: Player, club: number, L: number): number {
  const nat = g.nations[p.nation], nat2 = p.cmNation2 !== undefined ? g.nations[p.cmNation2] : undefined;
  const cn = g.nations[g.clubs[club]?.nation ?? -1];
  if (cn?.lang) {
    const cl = cn.lang[0];
    if (nat?.lang?.[0] === cl || nat2?.lang?.[0] === cl) return 10;
  }
  if (nat?.lang?.[0] === L || nat2?.lang?.[0] === L) return 10;
  return langGet(g, langKey(p), L) ?? 0;
}

/** 0x7c6830(spiller, klub, klubbens sprog +0x77, 1) – sproget i 0x6e6340's alders-/sprogblok (0x6e72c5, planScore.ts): har spilleren en kontrakt
 *  med klubben (0x4cf5f0: hovedkontrakten eller lejekontrakten) og ligger hans klub (+0x39 = moderklubben) i klubbens land → kontraktens +0x4f
 *  lave nibble (lejekontraktens som cmWageGame.ts skriver den); ellers 0x7c6830(…, 0) (languageFluency – sprogtabellen, 0 uden post).
 *  Før (tr-target r10, 5/12): 10, hvis playerLanguages (2 sæsoner i landet) havde sproget, ellers 0 – udlændinge uden 2 sæsoner fik ×0,71–0,84 */
export function planLanguage(g: GameState, p: Player, cid: number): number {
  const club = g.clubs[cid];
  const L = g.nations[club?.nation ?? -1]?.lang?.[0] ?? 0;
  const home = p.loan ? p.loan.from : p.club;
  const k = p.loan && p.club === cid ? 'loan' : home === cid ? 'main' : null;
  if (k && home > 0 && club && g.clubs[home]?.nation === club.nation)
    return k === 'loan' ? contractLanguageNibble(g, p, cid) & 0xf : (p.cmContract?.b4f ?? 0) & 0xf;
  return languageFluency(g, p, cid, L);
}

/** kontraktens +0x4f lave nibble ved en ny kontrakt (0x85e960/0x866ee0): min(10, flydende i klubbens sprog); 10 uden sprogdata */
export function contractLanguageNibble(g: GameState, p: Player, club: number): number {
  const cn = g.nations[g.clubs[club]?.nation ?? -1];
  if (!cn?.lang || !g.nations[p.nation]?.lang) return 10;
  return Math.min(10, languageFluency(g, p, club, cn.lang[0]));
}

/** 0x5ce2d0 0x5d2fb3–0x5d3049: den daglige indlæring af klubbens sprog (kontraktens nibble og tabellen). Svar: true = han lærte (→ 0x5d352d),
 *  false = nibble ≥ 10 eller rand ≠ 0 (→ 0x5d304e, hjemve-/tilpasningsgrenen – cmHomesick.ts) */
export function languageDay(g: GameState, p: Player, c: { b4f?: number }, rand: (n: number) => number): boolean {
  if (c.b4f === undefined) return false;
  if ((c.b4f & 0xf) >= 10) return false;
  if (rand(Math.trunc(100 - adaptOf(p) * 3.5)) !== 0) return false;
  c.b4f = (c.b4f & 0xf0) | ((c.b4f & 0xf) + 1);
  const L = g.nations[g.clubs[p.club]?.nation ?? -1]?.lang?.[0];
  if (L === undefined) return true;
  // nibble 1 → add_language(L, 1, 1) (altid en ny post – en eksisterende bliver stående som dublet, og bsearch finder én af dem);
  // ellers improve_language 0x7c6ca0(+1, højst 10, 1)
  if ((c.b4f & 0xf) === 1) langAdd(g, langKey(p), L, 1, true);
  else langImprove(g, langKey(p), L, 1, true);
  return true;
}

/** gemte spil fra før den globale tabel (12/12): spillernes cmLang-poster flyttes til GameState.cmLangTab (sorteret som efter 0x7bfd50's qsort).
 *  Hovedsprogene og ikke-spillernes poster fandtes ikke dengang og kommer ikke med (0x7c6830 læser dem ikke). */
export function migrateLangs(g: GameState): void {
  let moved = false;
  for (const p of Object.values(g.players)) {
    if (!p.cmLang) continue;
    const id = langKey(p);
    for (const [L, v] of Object.entries(p.cmLang)) (g.cmLangTab ??= []).push(pack(id, +L, v));
    delete p.cmLang;
    moved = true;
  }
  if (moved) msvcQsort(g.cmLangTab!, entryCmp);
}
/** qsort 0x945333 af hele tabellen (0x7c6d40) */
export function langSort(g: GameState): void { if (g.cmLangTab) msvcQsort(g.cmLangTab, entryCmp); }
