// Landsholdsfodbold (CM 01/02: national_teams.cpp): landskampe i landsholdsvinduerne, VM hvert fjerde år (2002, 2006 …)
// og EM imellem (2004, 2008 …). Landene udtager deres bedste spillere, kampene spilles i kampmotoren, og landskampe,
// mål og skader tæller for spillerne. Datoer og udvælgelse er *estimeret* (originalens regler er ikke læst).
// Importerer ikke sim.ts (cirkulære imports) – sim.ts kalder intlDaily().
import { ageOn, addDays } from './dates';
import { MatchSim } from './engine/match';
import { cmFitMatch, cmFitOn, cmFitSync, setIntlDuty } from './cmFitnessGame';
import { naturalRole } from './attributes';
import { asOwner, forEachHuman, isHumanClub } from './humans';
import { regionOf } from './leagues';
import { Rng, hash, rng } from './rng';
import { addNews, gs, hasGame, onGameSwitch, playerListOf } from './state';
import { NO_CARRY, registerCarry } from './carry';
import { cmAppsAfterMatch } from './transfers';
import { autoSelect, newTactic } from './tactics';
import type { GameState, MatchReport, MiniReport, Player } from './types';
import { getGridFactory } from './engine/liveSim';
import { cmBanLeft, cmDiscIntlMatch, cmDiscOn } from './cmDiscipline';
import { cmNationalFillers, natClub } from './cmVirtual';
import { packReport } from './miniReport';
import { cmIntlOn, postHooks, recordPlayerMatch, repMemOf } from './cmPlayerData';
import { intlHooks } from './hooks';
import { cmSquadOf, cmIntlMatchReport, cmIntlRetiredFrom, selectFinals, selectSquad, type FixName } from './cmIntlSquad';
import { cmFifaRanking, cmFifaRecord, type FifaComp } from './cmFifa';
import { cmWpFifaRecord, cmWpIntlMatch } from './cmPermit';
import { drain, type DayGen } from './dayProgress';

export interface IntlRow { n: number; p: number; w: number; d: number; l: number; gf: number; ga: number; pts: number }
export interface IntlTie { stage: string; a: number; b: number; hg?: number; ag?: number; pens?: boolean; winner?: number }
export type IntlName = 'wc' | 'euro' | 'copa' | 'afcon' | 'asian';
export interface IntlTournament {
  name: IntlName; year: number; groups: number[][]; table: Record<number, IntlRow>; ko: IntlTie[]; stage: string; winner?: number; runnerUp?: number;
  /** spilledage (MM-DD): gruppespillets runder og knockoutrunderne – udeladt = VM/EM i juni/juli */
  days?: { g: string[]; ko: Record<string, string> };
  /** gruppekampe, der allerede er spillet uden for rundedagen (forkørslen 0x5cc850 – cmPrerunMatches.ts): "a-b" */
  played?: string[];
  /** (ægte tilstand, cmIntlFinals.ts) originalens kampprogram for slutrunden – VM 2002, Afrikamesterskabet 2002, Copa América 2001 */
  cm?: import('./cmIntlFinals').CmFinals;
}
/** VM-kvalifikationen i Oceanien (OFC) i forkørslen: to grupper à fem og en dobbeltkamp mellem gruppevinderne (cmPrerunMatches.ts) */
export interface OfcQual { year: number; groups: number[][]; table: Record<number, IntlRow>; final: IntlTie[]; winner?: number;
  /** gruppekampene [dag i året, hjemme, ude] (cmPrerunMatches.ts – 0x6835c0) */ fx?: [number, number, number][] }
/** Kvalifikationen til næste VM/EM: grupper af fire i hver verdensdel, spillet i landsholdsvinduerne (*estimeret* format) */
export interface IntlQual { name: 'wc' | 'euro'; year: number; groups: number[][]; region: string[]; table: Record<number, IntlRow>; round: number; qualified?: number[];
  /** (ægte tilstand, cmIntl.ts) originalens kvalifikation: rundedatoerne, kampene pr. runde og playoff */
  cm?: 1; dates?: string[]; sched?: [number, number][][]; po?: IntlTie[]; poDates?: string[];
  /** værtslandene (HostCountry::find_hosts 0x5fa730) – kvalificeret på forhånd */
  hosts?: number[] }
export interface IntlResult { date: string; home: number; away: number; hg: number; ag: number; kind: 'friendly' | 'wc' | 'euro' | 'copa' | 'afcon' | 'asian' | 'wcq' | 'euroq' | 'u21'; stage?: string;
  /** slutrundekampenes kompakte rapport (miniReport.ts) – målscorere, kort, opstillinger, statistik; resultatet i Afternoon Results åbner den */
  mini?: MiniReport; pens?: [number, number] }
export interface NatInfo { stadium: string; cap: number; fifa: number; coach: string; rep: number; titles: Record<string, number> }
export interface PastFinal { c: string; y: number; w: string; r: string; t?: string; h: string }
export interface IntlState {
  results: IntlResult[]; tournament?: IntlTournament; history: { year: number; name: IntlName; winner: number; runnerUp: number }[];
  /** kontinentale slutrunder (Copa América, Afrikamesterskabet, Asian Cup) */
  cont?: IntlTournament[];
  qual?: IntlQual;
  /** (forkørslen) Oceaniens VM-kvalifikation i foråret 2001 */
  ofcq?: OfcQual;
  /** originalens data (kun den originale database): stadion, FIFA-koefficient, landstræner, titler og slutrunder før 2001 */
  info?: Record<number, NatInfo>; past?: PastFinal[];
  /** FIFA-point pr. nation (start: originalens koefficient eller styrken; opdateres efter hver landskamp – *estimeret* Elo) */
  fifa?: Record<number, number>;
  /** næste vindues venskabskampe, lagt fast ved udtagelsen (så nyheden kan nævne modstanderen) */
  plan?: { date: string; friendlies: [number, number][] };
  /** (ægte tilstand) originalens landskampkalender – cmIntl.ts */
  cm?: import('./cmIntl').CmIntlState;
  /** (ægte tilstand) originalens udtagelse (cmIntlSquad.ts – national_teams.cpp) */
  cmSq?: import('./cmIntlSquad').CmIntlSquads;
  /** (ægte tilstand) originalens FIFA-rangliste (cmFifa.ts) */
  cmFifa?: import('./cmFifa').CmFifa;
  /** (ægte tilstand) NationalTeams' aktuelle turnering pr. land og de forudsagte/opnåede placeringer (cmNatTeams.ts) */
  ntc?: import('./cmNatTeams').NtState;
}


const WINDOWS = ['09-05', '10-09', '11-13', '03-26'];
const GROUP_DAYS = ['06-10', '06-14', '06-18'];
const KO_DAYS: Record<string, string> = { R16: '06-23', QF: '06-27', SF: '07-01', F: '07-05' };
const INJ = ['bruise', 'hamstring', 'groin', 'calf', 'knee', 'back'];

const state = (): IntlState => (gs().intl ??= { results: [], history: [] });
export const intlState = state;
const play = (...a: Parameters<typeof playNation>) => playNation(...a);

/** Landsholdenes fyldspillere under kampen (virtual_staff.cpp 0x90dae0, landsholdsgrenen 0x90dc66 – cmVirtual.ts cmNationalFillers, sat af
 *  playNation før hver landskamp som 0x90d2f0). De ligger kun her, aldrig i g.players. */
let fillers: Map<number, Player[]> | null = null;
/** `keepBase`: spillerne er ikke ændret, siden listerne uden fyldspillere sidst blev bygget (cmPrerunMatches.ts withFillers – lige efter
 *  udtagelserne) – de genbruges, og kun fyldspillerne flettes ind */
export function setNationFillers(m: Map<number, Player[]> | null, keepBase = false): void { fillers = m; cache = null; if (!keepBase) base = null; }

/** Landets spillere pr. nation (bygges én gang pr. dag) */
let cache: { date: string; g: unknown; by: Map<number, Player[]> } | null = null;
/** listerne uden fyldspillere (samme nøgle som `cache`) */
let base: { date: string; g: unknown; by: Map<number, Player[]> } | null = null;
onGameSwitch(() => { cache = null; base = null; });
function byNation(): Map<number, Player[]> {
  const g = gs();
  // også spillet selv: et nyt GameState-objekt samme dag (indlæst spil, dagens Web Worker – ui/dayRunner.ts) har nye spillerobjekter
  if (cache?.date === g.date && cache.g === g) return cache.by;
  if (!(base?.date === g.date && base.g === g)) {
    const by = new Map<number, Player[]>();
    // (hastighed) alderen 17–36 som tekstsammenligning af ISO-datoerne: alder ≥ 17 ⇔ dob ≤ (år − 17)-MM-DD, alder > 36 ⇔ dob ≤ (år − 37)-MM-DD
    // (samme som ageOn for datoer på formen ÅÅÅÅ-MM-DD; andre former går gennem ageOn)
    const Y = Number(g.date.slice(0, 4)), md = g.date.slice(4, 10), lo = `${Y - 17}${md}`, hi = `${Y - 37}${md}`, isoD = g.date.length >= 10 && Y >= 1037;
    // (hastighed) samme rækkefølge som Object.values (heltalsnøgler stigende) – den genbrugte spillerliste (state.ts playerListOf; 28/11 – før for…in
    // over alle nøgler ved hver opbygning: i forkørslen to gange pr. landskamp)
    const all = playerListOf(g);
    for (let i = 0; i < all.length; i++) {
      const p = all[i];
      if (p.injury || p.ca < 60) continue;
      const dob = p.dob;
      if (isoD && dob.length === 10 && dob[4] === '-' && dob[7] === '-') { if (dob > lo || dob <= hi) continue; }
      else { const age = ageOn(dob, g.date); if (age < 17 || age > 36) continue; }
      (by.get(p.nation) ?? by.set(p.nation, []).get(p.nation)!).push(p);
    }
    for (const list of by.values()) list.sort((a, b) => b.ca - a.ca);
    base = { date: g.date, g, by };
  }
  let by = base.by;
  // fyldspillerne bagerst før sorteringen (stabil: de sorterede rigtige spillere står i samme indbyrdes rækkefølge som før sorteringen)
  if (fillers) {
    by = new Map(by);
    for (const [n, list] of fillers) by.set(n, [...(by.get(n) ?? []), ...list].sort((a, b) => b.ca - a.ca));
  }
  cache = { date: g.date, g, by };
  return by;
}

/** Landsholdstruppen: de 23 bedste, mindst 3 målmænd – eller landstrænerens egen udtagelse (skadede melder afbud) */
export function nationSquad(n: number): Player[] {
  const g = gs();
  const nj = g.manager?.national;
  if (nj?.nation === n && nj.picks?.length) {
    const picked = nj.picks.map((id) => g.players[id]).filter((p): p is Player => !!p && !p.injury && p.nation === n);
    // afbud: fyld op med de bedste, der ikke er udtaget
    const extra = (byNation().get(n) ?? []).filter((p) => !picked.includes(p)).slice(0, Math.max(0, 20 - picked.length));
    return [...picked, ...extra];
  }
  // ægte tilstand (original DB): originalens udtagelse 0x76c120 (cmIntlSquad.ts) – skadede er trukket (0x775cd0) eller spiller ikke; under kampen
  // landsholdets fyldspillere (0x90dc66, cmVirtual.ts – sat af playNation)
  const cq = cmIntlOn(g) ? cmSquadOf(g, n, 0) : null;
  if (cq) return withFill(cq.ids.map((id) => g.players[id]).filter((p): p is Player => !!p && !p.injury), n, poolSkip ? () => byNation().get(n) ?? [] : byNation().get(n) ?? []);
  const all = byNation().get(n) ?? [];
  const gk = all.filter((p) => naturalRole(p) === 'GK').slice(0, 3);
  const out = all.filter((p) => naturalRole(p) !== 'GK').slice(0, 23 - gk.length);
  return [...gk, ...out];
}

/** (ægte tilstand) truppen med kampens fyldspillere (0x90dc66). Zonemotoren (gittermotoren slået fra) kræver en målmand: har hverken truppen eller
 *  fyldspillerne en, tages landets bedste målmand med (kun zonemotoren – gittermotoren spiller som originalen uden) */
function withFill(sq: Player[], n: number, pool: Player[] | (() => Player[])): Player[] {
  const fill = fillers?.get(n) ?? [];
  const out = fill.length ? [...sq, ...fill.filter((p) => !sq.includes(p))] : sq.slice();
  if (!zoneNeedsGk || out.some((p) => naturalRole(p) === 'GK')) return out;
  const gk = (typeof pool === 'function' ? pool() : pool).find((p) => naturalRole(p) === 'GK' && !out.includes(p) && !p.virtual);
  if (gk) out.push(gk);
  return out;
}
/** playNation: kampen spilles i zonemotoren (MatchSim kræver en målmand) */
let zoneNeedsGk = true;
/** (hastighed 27/11) playNation i gittermotoren: holdenes trupper (team) bygger ikke landenes lister (byNation) for withFill's målmand, som
 *  gittermotoren ikke bruger. Listerne kasseres alligevel efter kampen (setNationFillers(null)), og ingen læser dem inden da – undtagen dagens
 *  landsholdsophold (dutyIds via konditionens aflæsning cmFitSync), så kun når det allerede er regnet for i dag (dutyCache). Bit for bit som før. */
let poolSkip = false;

/** Landets styrke: snit af de 16 bedste (bruges til udvælgelse af deltagere og seedning) */
export function nationStrength(n: number): number {
  const sq = nationSquad(n).slice(0, 16);
  // uden målmand kan landet ikke spille (kampmotoren kræver en)
  if (!sq.some((p) => naturalRole(p) === 'GK')) return 0;
  return sq.length >= 14 ? sq.reduce((s, p) => s + p.ca, 0) / sq.length : 0;
}

export function ranked(filter?: (n: number) => boolean): number[] {
  const g = gs();
  return g.nations.map((_, i) => i).filter((i) => (!filter || filter(i)) && nationStrength(i) > 0).sort((a, b) => nationStrength(b) - nationStrength(a));
}

/** club_comp.dat-id'erne for landskampene (comp +0 – KEY_COMP_GLOBALS): Friendly 72, U21 401, VM-kval. Oceanien 390, EM-kval. 396, slutrunderne */
const INTL_COMP: Record<IntlResult['kind'], number> = { friendly: 72, u21: 401, wcq: 390, euroq: 396, wc: 404, euro: 406, copa: 407, afcon: 408, asian: 399 };
/** fixture-posten for en landskamp (målt i oraklet crowd1.txt: +0x3a = 9 for venskabskampe og U21, 10 i turneringerne; +0x3c = 1 i slutrundernes
 *  og Oceaniens samlede gruppespil; +0x30 = 120/130/140/150 i kvart-/semifinaler, bronzekamp og finale, 153/154 i Oceaniens dobbeltkamp; VM's
 *  ottendedelsfinale 20 – 0x92c95d) */
export function intlCodes(kind: IntlResult['kind'], stage?: string): { b3a: number; w30: number; b3c: number; compId: number } {
  const compId = INTL_COMP[kind];
  if (kind === 'friendly' || kind === 'u21') return { b3a: 9, w30: 0, b3c: 0, compId };
  const finals = kind === 'wc' || kind === 'euro' || kind === 'copa' || kind === 'afcon' || kind === 'asian';
  const w30 = stage === 'F' ? 150 : stage === '3P' ? 140 : stage === 'SF' ? 130 : stage === 'QF' ? 120 : stage === 'R16' ? 20
    : stage === 'F1' || stage === 'PO' ? 153 : stage === 'F2' ? 154 : 0;
  return { b3a: 10, w30, b3c: finals || (kind === 'wcq' && stage === 'G') ? 1 : 0, compId };
}

/** 0x90d2f0 for en landskamp: begge holds trupper (0x76bab0 – er ingen udtaget til kampen, vælges den nu uden nyhed, fx forkørslens kampe) og
 *  fyldspillerne 0x90dc66 (cmVirtual.ts) med truppens største størrelse 0x7754c0 og landsholdets omdømme club +0x80 */
function prepareFillers(g: GameState, nations: number[], u21: boolean, kind: IntlResult['kind'], stage?: string): void {
  const slot = u21 ? 2 : 0;
  const finals = kind === 'wc' || kind === 'euro' || kind === 'copa' || kind === 'afcon' || kind === 'asian';
  const m = new Map<number, Player[]>();
  for (const n of nations) {
    let q = cmSquadOf(g, n, slot);
    const human = slot === 0 && g.manager?.national?.nation === n;   // 0x76c58b: U21 vælges af computeren (uden "Control All Teams")
    if (!human && (!q || q.until < g.date)) q = selectSquad(g, n, slot, { d: g.date, h: nations[0], a: nations[1], kind: finals || kind === 'euroq' || kind === 'wcq' ? kind : 'friendly', slot, finals });
    const real = human ? nationSquad(n) : (q?.ids ?? []).map((id) => g.players[id]).filter((p): p is Player => !!p);
    const list = cmNationalFillers(g, n, u21, real, q?.max ?? (finals ? 23 : u21 ? 22 : 26), human, g.intl?.info?.[n]?.rep ?? g.cmNationRep?.[n] ?? 0);
    if (list.length) m.set(n, list);
  }
  void stage;
  setNationFillers(m.size ? m : null);
}

/** 0x6b6cc0 efter landskampen i gittermotoren: kamprapportens moral og omdømme til spillerne (fyldspillerne findes ikke bagefter), landsholdenes
 *  omdømme (nat_club +0x80 – g.intl.info) og landstrænernes omdømme (0x6d3610 → ikke-spillerposten, når landsholdene er i bestyrelsen). */
function applyNationalPost(g: GameState, home: number, away: number, rep: MatchReport): void {
  const post = rep.cmPost!;
  for (const [id, v] of Object.entries(post.players)) {
    const p = g.players[+id]; if (!p) continue;
    p.morale = v.morale;
    p.cmRepMem = [repMemOf(v.rep[0]), repMemOf(v.rep[1]), repMemOf(v.rep[2])];
  }
  [home, away].forEach((n, i) => { const v = post.clubRep[i]; const inf = g.intl?.info?.[n]; if (v !== null && inf) inf.rep = v; });
  // landstrænernes omdømme (0x6d3610 → ikke-spillerposten +8/+0xa/+0xc) – bestyrelsens landstrænere (cmBoardGame.ts postHooks.managerRep)
  if (intlHooks.boardOn?.()) [home, away].forEach((n, i) => { const v = post.managers?.[i]; if (v) postHooks.managerRep?.(g, natClub(n), v); });
}

/** Spil en landskamp i kampmotoren og bogfør landskampe, mål og skader */
export function playNation(home: number, away: number, kind: IntlResult['kind'], stage?: string, needsWinner: boolean | ((hg: number, ag: number) => boolean) = false): IntlResult & { pens?: [number, number] } {
  return drain(playNationGen(home, away, kind, stage, needsWinner));
}
/** playNation som generator: yield før dagens medie-/ønskelistehukommelse bygges første gang (story34g) */
export function* playNationGen(home: number, away: number, kind: IntlResult['kind'], stage?: string, needsWinner: boolean | ((hg: number, ag: number) => boolean) = false): DayGen<IntlResult & { pens?: [number, number] }> {
  const g = gs();
  const u21 = kind === 'u21';
  const cm = cmFitOn(g);
  const r = new Rng(hash(g.seed, home, away, Number(g.date.replace(/-/g, '')), u21 ? 21 : 0));
  const caps: [number | undefined, number | undefined] = [undefined, undefined];
  // ægte tilstand: originalens kampstart for landshold – gittermotoren (når den er slået til) med landsholdene som hold (0x53b900), fixture-koderne
  // (intlCodes) og kampens fyldspillere 0x90dc66 (0x90d2f0 før kampen, cmVirtual.ts)
  const cmOn = cmIntlOn(g);
  const grid = cmOn && intlHooks.gridOn?.() ? getGridFactory() : null;
  zoneNeedsGk = !grid;
  if (cmOn) prepareFillers(g, [home, away], u21, kind, stage);
  const team = (n: number) => {
    // klubbens reservehold og karantæner gælder ikke på landsholdet (før kunne et U21-hold af reservespillere stille med
    // så få, at der efter skader ingen var tilbage på banen – MatchSim fandt ingen målmand)
    poolSkip = !!grid && dutyCache?.g === g && dutyCache.date === g.date;
    let real: Player[];
    try { real = u21 ? u21Squad(n) : nationSquad(n); } finally { poolSkip = false; }
    cmFitSync(g, real.filter((p) => !p.virtual));                           // konditionsmodulet (ægte tilstand, original DB): 0x62c590 før kampen
    // 0x55d270 for landskampen: organ 0 (overfaldet) og turneringens organ – 390–408 har organ 0 (alle FIFA-karantæner), Friendly/U21 intet
    const rb = kind === 'friendly' || u21 ? -1 : 0;
    const sq = real.map((p) => ({ ...p, reserves: false, banned: cmDiscOn(g) && !p.virtual ? cmBanLeft(g, p, rb) : 0, attrs: p.attrs.slice(), condition: cm ? p.condition : Math.max(80, p.condition) }) as Player);
    const tactic = autoSelect(newTactic('4-4-2'), sq);
    caps[n === home ? 0 : 1] = tactic.captain;
    return { club: grid ? natClub(n) : -1 - n, tactic, players: new Map(sq.map((p) => [p.id, p])) };
  };
  const opts = { commentary: false, aiSubs: [true, true] as [boolean, boolean], importance: kind === 'friendly' ? 0.3 : 1, neutral: kind !== 'friendly', ...(needsWinner ? { needsWinner: typeof needsWinner === 'function' ? needsWinner : (hg: number, ag: number) => hg === ag } : {}), date: g.date };
  let rep: MatchReport;
  try {
    const H = team(home), A = team(away);
    rep = grid ? grid(H, A, { ...opts, intl: intlCodes(kind, stage) }, r).runToEnd() : new MatchSim(H, A, opts, r).runToEnd();
  } finally { setNationFillers(null); zoneNeedsGk = true; }
  // engine+0 for landskampen (0x6b66a0 → 0x48dd70: et landshold → række 1 → 0, fuld kamp) – undtagen init_match 0x6b8ade: færre end 5
  // databasespillere (ikke fyldspillere/genererede) i de to trupper (11 + bænken). Karaktererne tæller i spillets snit [0xb74350]+0x10/+0x18
  // (engine+0 = 0) eller +0x20/+0x28 (0x7c1061 – resultatposten +0x4c); før talte landskampene slet ikke med.
  const intlQuick = (() => {
    const ids = [...rep.players.map((l) => l.id), ...(rep.bench?.[0] ?? []), ...(rep.bench?.[1] ?? [])];
    return ids.filter((id) => { const p = g.players[id]; return !!p && !p.virtual && !p.regen; }).length < 5;
  })();
  // 0x6b6cc0 @0x6b7017 (før postens moral/omdømme 0x6b7165): historietype 0x34 efter en slutrundekamp – kun spil med cmStories (cmStory34.ts)
  if (grid && rep.cmPost && g.cmStories && !u21 && kind !== 'friendly') { if (intlHooks.story34g) yield* intlHooks.story34g(home, away, rep, INTL_COMP[kind], intlQuick); else intlHooks.story34?.(home, away, rep, INTL_COMP[kind], intlQuick); }
  // 0x6b6cc0 for landskampen: spillernes moral og omdømme og landsholdenes omdømme (nat_club +0x80) efter kamprapporten 0x6d1cc0
  if (grid && rep.cmPost) applyNationalPost(g, home, away, rep);
  // (ægte tilstand) bestyrelsen efter kampen 0x6951e0 for landsholdene (forbundets tillid – cmBoardGame.ts/cmNatTeams.ts)
  if (cmOn) intlHooks.boardMatch?.(home, away, rep, kind, stage);
  const [hs, as] = rep.stats;
  // ægte tilstand (original DB): klubbernes nyhed efter kampen 0x7706c0 og FIFA-ranglisten 0x58cf70 (cmIntlSquad.ts, cmFifa.ts) i stedet for spillets egne
  const cmRep = cmIntlOn(g) && !u21;
  // 0x62c080 også for landskampe: kampkondition, træthed og skader (venskabskampe halvt) – i stedet for spillets egne nedenfor
  // 0x55ca00 (før 0x62c080): FIFA-organets karantæner for turneringerne 390–408 (cmDiscipline.ts)
  cmDiscIntlMatch(g, [home, away], kind, rep);
  if (cm) cmFitMatch(g, rep, kind !== 'friendly', -1);
  for (const line of rep.players) {
    const p = g.players[line.id];
    if (!p || line.minutes <= 0) continue;
    // 0x7c0d70 @0x7c0e9a: turneringerne Reserve [0x9cf684], Under 21 International [0x9cf798] og 'B' International [0x9cf794] → kategori 1
    // (som venskabskampe) – U21-kampene tæller i spillerens statistik, men ikke som landskampe (caps, kat. 5)
    if (u21) { if (cmIntlOn(g)) recordPlayerMatch(g, p, 1, line, line.team === 0 ? hs.goals : as.goals, line.team === 0 ? as.goals : hs.goals, rep.mom === p.id, true, intlQuick); continue; }
    // staff +0x22 (landskampe) og +0x23 (landsholdsmål) er bytes: de starter forfra ved 256 i originalen (Bosman 0.7.0 retter det) – gengivet
    p.caps = ((p.caps ?? 0) + 1) & 0xff;
    // originalens spillerstatistik 0x7c0d70: landskampe i kategori 5 (International – tæller ikke i Senior Club)
    if (cmIntlOn(g)) recordPlayerMatch(g, p, 5, line, line.team === 0 ? hs.goals : as.goals, line.team === 0 ? as.goals : hs.goals, rep.mom === p.id, true, intlQuick);
    // CM 01/02 0x8c39f0: "Fee after N International Apps." tæller landskampe
    if (p.cmApps) cmAppsAfterMatch(p, 'int');
    p.intGoals = ((p.intGoals ?? 0) + line.goals) & 0xff;
    p.stats.intApps = (p.stats.intApps ?? 0) + 1;
    p.stats.intGoals = (p.stats.intGoals ?? 0) + line.goals;
    // kampreferat til spillerens klub (CM 01/02: "scored", "hat-trick", "sent off", "man of the match")
    if (cmRep) continue;
    const pk = line.goals >= 3 ? 'intl.p.hattrick' : line.red ? 'intl.p.red' : line.goals > 0 ? 'intl.p.scored' : rep.mom === p.id ? 'intl.p.mom' : '';
    if (pk && isHumanClub(p.club)) asOwner(p.club, () => addNews({ cat: 'general', key: pk, params: { player: `${p.first} ${p.last}`.trim(), nation: g.nations[p.nation]?.name ?? '', opp: g.nations[p.nation === home ? away : home]?.name ?? '', n: line.goals }, link: { kind: 'player', id: p.id } }));
    if (cm) continue;
    p.condition = Math.max(50, p.condition - 8);
    if (line.injured && !p.injury) {
      const days = rng.int(4, 21);
      p.injury = { key: INJ[rng.int(0, INJ.length - 1)], days, total: days };
      (p.injuryLog ??= []).push({ d: g.date, k: p.injury.key, days });
      if (isHumanClub(p.club)) asOwner(p.club, () => addNews({ cat: 'injury', key: 'intl.injured', params: { player: `${p.first} ${p.last}`.trim(), nation: g.nations[p.nation]?.name ?? '', days }, link: { kind: 'player', id: p.id } }));
    }
  }
  // NationalTeams 0x76b600: landenes kamptal og (A-landskampe) arbejdstilladelsens landskampshistorik 0x8ce920 – cmPermit.ts (spil med porten)
  cmWpIntlMatch(g, home, away, !u21, rep.players.filter((l) => l.minutes > 0).map((l) => ({ id: l.id, side: l.team })));
  const res: IntlResult & { pens?: [number, number] } = { date: g.date, home, away, hg: hs.goals, ag: as.goals, kind, stage, ...(rep.pens ? { pens: rep.pens } : {}), ...(TOUR_KINDS.has(kind) ? { mini: packReport(rep, (id) => g.players[id]?.number) } : {}) };
  const st = state();
  st.results = [res, ...st.results].slice(0, 150);
  // 0x76b600 @0x76ba80 kalder 0x7706c0 for alle landsholdets hold (A, 'B', U21 – 0x5409b0/+0x40) – også U21-kampene får klubbernes nyhed 0x24
  // (oraklet, frø 1: 31/8 og 5/10-01 med turnering 401); navnet er holdets land (0x53b3d0 → 0x542100), runden 0x4bff70 = friendly
  if (u21) { if (cmIntlOn(g)) cmIntlMatchReport(g, rep, home, away, res.hg, res.ag, 'friendly', caps); return res; }
  if (cmRep) {
    const fc: FifaComp = kind === 'friendly' ? 'friendly' : kind === 'wc' ? 'wc' : kind === 'euro' ? 'euro' : kind === 'wcq' ? 'world' : kind === 'euroq' ? 'qual' : 'finals';
    cmFifaRecord(g, home, away, res.hg, res.ag, fc, kind === 'friendly' || kind === 'euroq' || kind === 'wcq', g.date);
    const fx: FixName = kind === 'friendly' ? 'friendly' : kind === 'euroq' || kind === 'wcq' ? 'qual' : !stage ? 'group' : (stage as FixName);
    cmIntlMatchReport(g, rep, home, away, res.hg, res.ag, fx, caps);
  } else updateFifa(home, away, res.hg, res.ag, kind);
  // 0x58cf70's resultatliste til 0x8c7950's 0x58d710 i spil uden originalens FIFA-liste (2026/27 – cmPermit.ts)
  cmWpFifaRecord(g, home, away, g.date);
  // brugerens landshold: resultat og statistik
  const board = !!intlHooks.boardOn?.();
  forEachHuman(() => {
    const nj = g.manager.national;
    if (!nj || (nj.nation !== home && nj.nation !== away)) return;
    const mine = nj.nation === home ? res.hg : res.ag, theirs = nj.nation === home ? res.ag : res.hg;
    nj.played++; if (mine > theirs) nj.won++;
    nj.form = [...(nj.form ?? []), mine > theirs ? 3 : mine === theirs ? 1 : 0].slice(-6);
    // ægte tilstand: forbundets tillid og fyringen er originalens (cmBoard.ts afterMatch/considerDeparture), omdømmet 0x6d3610
    if (board) return;
    // CM 01/02: forbundet fyrer landstræneren "following a run of poor results" (grænsen er *estimeret*)
    if (nj.played >= 6 && nj.form.length >= 5 && nj.form.reduce((s2, v) => s2 + v, 0) <= 3) {
      g.manager.national = undefined;
      addNews({ cat: 'job', key: 'intl.sacked', params: { nation: g.nations[nj.nation]?.name ?? '', played: nj.played, won: nj.won } });
      return;
    }
    g.manager.rep = Math.max(0, Math.min(100, g.manager.rep + (mine > theirs ? 0.4 : mine < theirs ? -0.3 : 0)));
    addNews({ cat: 'match', key: mine > theirs ? 'intl.my.won' : mine < theirs ? 'intl.my.lost' : 'intl.my.drew', params: { nation: g.nations[nj.nation]?.name ?? '', opp: g.nations[nj.nation === home ? away : home]?.name ?? '', score: `${mine}-${theirs}`, intl: intlMatchKey(res) } });
  });
  return res;
}

/** CM 01/02: én nyhed pr. landshold med brugerens spillere – "Giggs selected in Wales squad" / "Man Utd players selected in
 *  England squad" – "… have been called up to the England squad for the match against Holland." (to dage før vinduet) */
/** Udtagelsesnyhed pr. landshold; `tour` = slutrunde (CM 01/02: "France squad chosen for FIFA World Cup") */
export function callUpNews(nations: number[], opp: Map<number, number> = new Map(), tour?: string) {
  const g = gs();
  const squads = new Map(nations.map((n) => [n, new Set(nationSquad(n).map((p) => p.id))]));
  forEachHuman(() => {
    const club = g.clubs[g.userClub];
    if (!club) return;
    for (const [n, ids] of squads) {
      const mine = Object.values(g.players).filter((p) => p.club === g.userClub && ids.has(p.id));
      if (!mine.length) continue;
      const o = opp.get(n);
      addNews({ cat: 'general', key: tour ? 'intl.tourSel' : mine.length === 1 ? 'intl.sel1' : 'intl.selN', params: {
        player: mine[0].last, club: club.short, nation: g.nations[n]?.name ?? '', opp: o !== undefined ? g.nations[o]?.name ?? '' : '',
        names: mine.length <= 3 ? mine.map((p) => `${p.first} ${p.last}`.trim()).join(' & ') : '', n: mine.length, ...(o === undefined ? { noOpp: 1 } : {}), ...(tour ? { tour } : {}),
      }, link: mine.length === 1 ? { kind: 'player', id: mine[0].id } : { kind: 'club', id: club.id } });
    }
  });
}

/** Næste vindues kampe: kvalifikationsrunden (fast rækkefølge) og venskabskampene (trukket nu og gemt i state().plan) */
function planWindow(date: string): Map<number, number> {
  const opp = new Map<number, number>();
  const q = state().qual;
  const busy = new Set<number>();
  if (q && q.round < 4) {
    const pairs = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]], [[1, 0], [3, 2]]][q.round];
    for (const grp of q.groups) for (const [i, j] of pairs) { opp.set(grp[i], grp[j]); opp.set(grp[j], grp[i]); busy.add(grp[i]); busy.add(grp[j]); }
  }
  const pairs = friendlyPairs(busy);
  state().plan = { date, friendlies: pairs };
  for (const [a, b] of pairs) { opp.set(a, b); opp.set(b, a); }
  return opp;
}

function friendlyPairs(busy: Set<number>): [number, number][] {
  // de 64 stærkeste lande spiller én kamp hver, mod et land fra samme verdensdel (lande i kvalifikation spiller den)
  const g = gs();
  const pool = ranked().slice(0, 64).filter((n) => !busy.has(n));
  const byRegion = new Map<string, number[]>();
  for (const n of pool) { const r = regionOf(g.nations[n]?.name); (byRegion.get(r) ?? byRegion.set(r, []).get(r)!).push(n); }
  const out: [number, number][] = [];
  for (const list of byRegion.values()) {
    const sh = rng.shuffle(list.slice());
    for (let i = 0; i + 1 < sh.length; i += 2) out.push([sh[i], sh[i + 1]]);
  }
  return out;
}

function friendlies(busy: Set<number> = new Set()) {
  // kampene, der blev trukket ved udtagelsen (ellers trækkes de nu)
  const plan = state().plan;
  const pairs = plan?.date === gs().date ? plan.friendlies.filter(([a, b]) => !busy.has(a) && !busy.has(b)) : friendlyPairs(busy);
  state().plan = undefined;
  for (const [a, b] of pairs) play(a, b, 'friendly');
}

/** VM 2002 i Sydkorea og Japan: de rigtige 32 deltagere og grupper A-H */
export const WC2002 = [['France', 'Senegal', 'Uruguay', 'Denmark'], ['Spain', 'Slovenia', 'Paraguay', 'South Africa'], ['Brazil', 'Turkey', 'China PR', 'Costa Rica'],
  ['South Korea', 'Poland', 'United States', 'Portugal'], ['Germany', 'Saudi Arabia', 'Republic of Ireland', 'Cameroon'], ['Argentina', 'Nigeria', 'England', 'Sweden'],
  ['Italy', 'Ecuador', 'Croatia', 'Mexico'], ['Japan', 'Belgium', 'Russia', 'Tunisia']];

function startTournament(name: 'wc' | 'euro', year: number) {
  const g = gs();
  const real = name === 'wc' && year === 2002 ? WC2002.map((grp) => grp.map((nm) => g.nations.findIndex((x) => x.name === nm))) : null;
  const realOk = real && real.flat().every((n) => n >= 0 && nationSquad(n).length >= 11);
  // feltet: VM 2002 = de rigtige 32; ellers kvalifikationens vindere, fyldt op efter styrke
  const q = state().qual?.name === name && state().qual?.year === year ? state().qual!.qualified ?? [] : [];
  const size = name === 'wc' ? 32 : 16;
  const pool = name === 'wc' ? ranked() : ranked((n) => regionOf(g.nations[n]?.name) === 'europe');
  const qualified = [...q, ...pool.filter((n) => !q.includes(n))].slice(0, size).sort((a, b) => nationStrength(b) - nationStrength(a));
  const field = realOk ? real!.flat() : qualified;
  if (field.length < 16) return;
  const pots = [0, 1, 2, 3].map((k) => rng.shuffle(field.slice(k * field.length / 4, (k + 1) * field.length / 4)));
  const groups = realOk ? real! : pots[0].map((_, i) => pots.map((pot) => pot[i]));
  const t: IntlTournament = { name, year, groups, table: {}, ko: [], stage: 'G1' };
  for (const n of field) t.table[n] = { n, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  state().tournament = t;
  state().qual = undefined;
  intlHooks.ntStart?.(name, year, field);                                // (ægte tilstand) NationalTeams: set_predicted_positions + 0x775220
  if (cmIntlOn(g)) selectFinals(g, field, name, `${year}-${GROUP_DAYS[0]}`, `${year}-${KO_DAYS.F}`);
  else callUpNews(field, new Map(), name);
  forEachHuman(() => addNews({ cat: 'general', key: `intl.start.${name}`, params: { year, n: field.length } }));
}

/** Kontinentale slutrunder: Afrikamesterskabet (januar, lige år), Copa América og Asian Cup (juli hvert 3. år fra 2004) */
const CONT: Record<'copa' | 'afcon' | 'asian', { regions: string[]; days: { g: string[]; ko: Record<string, string> } }> = {
  afcon: { regions: ['africa'], days: { g: ['01-20', '01-24', '01-28'], ko: { QF: '02-01', SF: '02-05', F: '02-09' } } },
  copa: { regions: ['southAmerica', 'northAmerica'], days: { g: ['07-08', '07-11', '07-14'], ko: { QF: '07-18', SF: '07-21', F: '07-25' } } },
  asian: { regions: ['asia'], days: { g: ['07-09', '07-12', '07-15'], ko: { QF: '07-19', SF: '07-22', F: '07-26' } } },
};
function startContinental(name: 'copa' | 'afcon' | 'asian', year: number) {
  const g = gs();
  const c = CONT[name];
  // Copa: Sydamerika først, gæster fra Nord- og Mellemamerika fylder op
  const pool = c.regions.flatMap((r) => ranked((n) => regionOf(g.nations[n]?.name) === r));
  // få lande med spillere nok i databasen: 8 (to grupper) eller 4 (én gruppe, nr. 1 og 2 spiller finalen)
  const size = pool.length >= 16 ? 16 : pool.length >= 8 ? 8 : pool.length >= 4 ? 4 : 0;
  if (!size) return;
  const field = pool.slice(0, size).sort((a, b) => nationStrength(b) - nationStrength(a));
  const pots = [0, 1, 2, 3].map((k) => rng.shuffle(field.slice(k * size / 4, (k + 1) * size / 4)));
  const groups = pots[0].map((_, i) => pots.map((pot) => pot[i]));
  const t: IntlTournament = { name, year, groups, table: {}, ko: [], stage: 'G1', days: c.days };
  for (const n of field) t.table[n] = { n, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  const st = state();
  st.cont = [...(st.cont ?? []).filter((x) => x.name !== name), t];
  if (cmIntlOn(g)) selectFinals(g, field, name, `${year}-${c.days.g[0]}`, `${year}-${c.days.ko.F}`);
  else callUpNews(field, new Map(), name);
  forEachHuman(() => addNews({ cat: 'general', key: `intl.start.${name}`, params: { year, n: field.length } }));
}

/** Kvalifikationen begynder i august året før slutrunden: grupper af fire pr. verdensdel (EM: kun Europa) */
function startQualification(name: 'wc' | 'euro', year: number) {
  const g = gs();
  const regions = name === 'wc' ? ['europe', 'southAmerica', 'africa', 'asia', 'northAmerica'] : ['europe'];
  const groups: number[][] = [], region: string[] = [];
  for (const r of regions) {
    const pool = ranked((n) => regionOf(g.nations[n]?.name) === r).slice(0, r === 'europe' ? 52 : 24);
    const n4 = Math.floor(pool.length / 4);
    if (!n4) continue;
    const use = pool.slice(0, n4 * 4);
    const pots = [0, 1, 2, 3].map((k) => rng.shuffle(use.slice(k * n4, (k + 1) * n4)));
    for (let i = 0; i < n4; i++) { groups.push(pots.map((pot) => pot[i])); region.push(r); }
  }
  if (!groups.length) return;
  const table: Record<number, IntlRow> = {};
  for (const n of groups.flat()) table[n] = { n, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 };
  state().qual = { name, year, groups, region, table, round: 0 };
  forEachHuman(() => addNews({ cat: 'general', key: `intl.qual.start.${name}`, params: { year } }));
}

/** En kvalifikationsrunde (i hvert landsholdsvindue); efter fjerde runde er de kvalificerede fundet */
function qualRound() {
  const g = gs();
  const q = state().qual;
  if (!q || q.round >= 4) return new Set<number>();
  const pairs = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]], [[1, 0], [3, 2]]][q.round];
  for (const grp of q.groups) for (const [i, j] of pairs) {
    const r = playNation(grp[i], grp[j], q.name === 'wc' ? 'wcq' : 'euroq');
    const a = q.table[grp[i]], b = q.table[grp[j]];
    a.p++; b.p++; a.gf += r.hg; a.ga += r.ag; b.gf += r.ag; b.ga += r.hg;
    if (r.hg > r.ag) { a.w++; a.pts += 3; b.l++; } else if (r.hg < r.ag) { b.w++; b.pts += 3; a.l++; } else { a.d++; b.d++; a.pts++; b.pts++; }
  }
  q.round++;
  if (q.round === 4) {
    // pladser pr. verdensdel (VM: Europa 14, Sydamerika 5, Afrika 5, Asien 4, Nord- og Mellemamerika 3 · EM: 16)
    const slots: Record<string, number> = q.name === 'wc' ? { europe: 14, southAmerica: 5, africa: 5, asia: 4, northAmerica: 3 } : { europe: 16 };
    const qualified: number[] = [];
    for (const [r, n] of Object.entries(slots)) {
      const gs2 = q.groups.filter((_, i) => q.region[i] === r).map((grp) => rowsOf2(q.table, grp));
      const firsts = gs2.map((x) => x[0]), seconds = gs2.map((x) => x[1]).sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga));
      qualified.push(...[...firsts, ...seconds].slice(0, n).map((x) => x.n));
    }
    q.qualified = qualified;
    forEachHuman(() => {
      const mine = g.clubs[g.userClub]?.nation;
      for (const n of qualified.filter((x) => x === mine || x === g.manager.national?.nation)) addNews({ cat: 'general', key: `intl.qual.done.${q.name}`, params: { nation: g.nations[n]?.name ?? '', year: q.year } });
    });
  }
  return new Set(q.groups.flat());
}
const rowsOf2 = (table: Record<number, IntlRow>, grp: number[]) => grp.map((n) => table[n]).sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf);

/** U21-landsholdet: de 20 bedste spillere på 21 år eller yngre */
export function u21Squad(n: number): Player[] {
  const g = gs();
  const cq = cmIntlOn(g) ? cmSquadOf(g, n, 2) : null;
  if (cq) return withFill(cq.ids.map((id) => g.players[id]).filter((p): p is Player => !!p && !p.injury), n, poolSkip ? () => (byNation().get(n) ?? []).filter((p) => ageOn(p.dob, g.date) <= 21) : (byNation().get(n) ?? []).filter((p) => ageOn(p.dob, g.date) <= 21));
  const all = (byNation().get(n) ?? []).filter((p) => ageOn(p.dob, g.date) <= 21);
  // to målmænd og 18 markspillere (uden målmand kan kampen ikke spilles)
  const gk = all.filter((p) => naturalRole(p) === 'GK').slice(0, 2);
  return gk.length ? [...gk, ...all.filter((p) => naturalRole(p) !== 'GK').slice(0, 18)] : [];
}
/** U21-landskampe i vinduerne for de 32 stærkeste europæiske lande (tæller ikke som landskampe) */
function u21Friendlies() {
  const g = gs();
  const pool = ranked((n) => regionOf(g.nations[n]?.name) === 'europe').filter((n) => u21Squad(n).length >= 14).slice(0, 32);
  const sh = rng.shuffle(pool.slice());
  for (let i = 0; i + 1 < sh.length; i += 2) play(sh[i], sh[i + 1], 'u21');
}

export const rowsOf = (t: IntlTournament, grp: number[]) => grp.map((n) => t.table[n]).sort((a, b) => b.pts - a.pts || b.gf - b.ga - (a.gf - a.ga) || b.gf - a.gf);

/** dagens slutrundekampe som generator (telefoner, 14/12: Copa América-dage ~0,5 s i ét stræk) – yield før hver kamp; samme rækkefølge og tal */
function* tournamentDayGen(t: IntlTournament | undefined): DayGen {
  if (t?.cm) return;                                                       // originalens kampprogram (cmIntlFinals.ts)
  const g = gs();
  if (!t || t.stage === 'done') return;
  const md = g.date.slice(5);
  const gdays = t.days?.g ?? GROUP_DAYS, kdays = t.days?.ko ?? KO_DAYS;
  const round = gdays.indexOf(md);
  if (round >= 0 && t.stage === `G${round + 1}`) {
    // runde 1: 1-2, 3-4 · runde 2: 1-3, 2-4 · runde 3: 1-4, 2-3
    const pairs = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]][round];
    for (const grp of t.groups) for (const [i, j] of pairs) {
      const key = `${grp[i]}-${grp[j]}`;
      if (t.played?.includes(key)) continue;                                  // allerede spillet i forkørslen
      yield;
      const r = yield* playNationGen(grp[i], grp[j], t.name);
      const a = t.table[grp[i]], b = t.table[grp[j]];
      a.p++; b.p++; a.gf += r.hg; a.ga += r.ag; b.gf += r.ag; b.ga += r.hg;
      if (r.hg > r.ag) { a.w++; a.pts += 3; b.l++; } else if (r.hg < r.ag) { b.w++; b.pts += 3; a.l++; } else { a.d++; b.d++; a.pts++; b.pts++; }
    }
    t.stage = round < 2 ? `G${round + 2}` : t.groups.length >= 8 ? 'R16' : t.groups.length >= 4 ? 'QF' : t.groups.length >= 2 ? 'SF' : 'F';
    if (round === 2 && t.groups.length === 1) { const r = rowsOf(t, t.groups[0]); t.ko.push({ stage: 'F', a: r[0].n, b: r[1].n }); return; }
    if (round === 2) {
      // knockout: vinder gruppe A mod toer gruppe B osv.
      const firsts = t.groups.map((grp) => rowsOf(t, grp)[0].n), seconds = t.groups.map((grp) => rowsOf(t, grp)[1].n);
      const ties: IntlTie[] = [];
      for (let i = 0; i < firsts.length; i += 2) { ties.push({ stage: t.stage, a: firsts[i], b: seconds[i + 1] }); ties.push({ stage: t.stage, a: firsts[i + 1], b: seconds[i] }); }
      t.ko.push(...ties);
    }
    return;
  }
  const ko = t.ko.filter((x) => x.stage === t.stage && x.winner === undefined);
  if (!ko.length || kdays[t.stage] !== md) return;
  for (const tie of ko) {
    yield;
    const r = yield* playNationGen(tie.a, tie.b, t.name, tie.stage, true);
    tie.hg = r.hg; tie.ag = r.ag; tie.pens = !!r.pens;
    tie.winner = r.hg > r.ag ? tie.a : r.hg < r.ag ? tie.b : r.pens ? (r.pens[0] > r.pens[1] ? tie.a : tie.b) : rng.chance(0.5) ? tie.a : tie.b;
  }
  const winners = ko.map((x) => x.winner!);
  if (t.stage === 'F') {
    t.winner = winners[0]; t.runnerUp = ko[0].a === t.winner ? ko[0].b : ko[0].a; t.stage = 'done';
    if (t.name === 'wc' || t.name === 'euro') intlHooks.ntEnd?.(t.name, t.year, t);
    state().history.unshift({ year: t.year, name: t.name, winner: t.winner, runnerUp: t.runnerUp });
    forEachHuman(() => addNews({ cat: 'general', key: `intl.winner.${t.name}`, params: { nation: g.nations[t.winner!]?.name ?? '', runnerUp: g.nations[t.runnerUp!]?.name ?? '', year: t.year } }));
    return;
  }
  const next = { R16: 'QF', QF: 'SF', SF: 'F' }[t.stage as 'R16' | 'QF' | 'SF'];
  for (let i = 0; i + 1 < winners.length; i += 2) t.ko.push({ stage: next, a: winners[i], b: winners[i + 1] });
  t.stage = next;
}

/** Landsholdsopholdet til konditionsmodulet (0x62c680 0x62c8c0 og 0x62ce30): originalens staff +0x24 = landsholdets klub, og datoen
 *  0x76e040 ([0xb74318]+4, række nation·110 + type·20 + 0x3a – sat af 0x76bab0 ud fra landsholdets kampe) ligger efter i dag → spilleren
 *  træner fuldt (ingen sommerpause, ingen "lukket sæson"). Hos os: udtaget til næste vindues kamp (de to dage fra udtagelsen, kampdagen =
 *  datoen) eller i truppen til en slutrunde, landet stadig er med i, før dets næste kampdag. U21-holdene (type 2) trækkes først på kampdagen
 *  og har ingen udtagelse før – de tæller ikke. I ægte tilstand kommer kampene fra originalens kalender (cmIntl.ts, intlHooks.dutyNations). */
// (hastighed) pr. spil og dato – kun datoen som nøgle gav et nyt spil i samme proces (samme startdato) det forrige spils udtagelser
// i forkørslen; følger med en kopi/et gem af spillet (carry.ts), da den bygges ved første opslag på dagen og ikke genberegnes
let dutyCache: { g: GameState; date: string; ids: Set<number> } | null = null;
onGameSwitch(() => { dutyCache = null; });
export function onIntlDuty(p: Player): boolean {
  const g = gs();
  if (dutyCache?.g !== g || dutyCache.date !== g.date) dutyCache = { g, date: g.date, ids: dutyIds() };
  return dutyCache.ids.has(p.id);
}
registerCarry('international.duty', () => (dutyCache && hasGame() && dutyCache.g === gs() && dutyCache.date === gs().date ? { date: dutyCache.date, ids: [...dutyCache.ids] } : NO_CARRY),
  (v: { date: string; ids: number[] }) => { dutyCache = hasGame() ? { g: gs(), date: v.date, ids: new Set(v.ids) } : null; }, () => { dutyCache = null; });
function dutyIds(): Set<number> {
  const g = gs();
  const st = g.intl, out = new Set<number>();
  if (!st || g.draft) return out;
  const nations = new Set<number>();
  if (st.plan && st.plan.date > g.date) {
    for (const [a, b] of st.plan.friendlies) { nations.add(a); nations.add(b); }
    if (st.qual && st.qual.round < 4) for (const n of st.qual.groups.flat()) nations.add(n);
  }
  for (const t of [st.tournament, ...(st.cont ?? [])]) {
    if (!t || t.stage === 'done' || t.cm) continue;                     // originalens slutrunder: intlHooks.dutyNations (cmIntlFinals.ts)
    const gdays = t.days?.g ?? GROUP_DAYS, kdays = t.days?.ko ?? KO_DAYS;
    const gi = /^G(\d)$/.exec(t.stage);
    const md = gi ? gdays[+gi[1] - 1] : kdays[t.stage];
    if (!md || `${t.year}-${md}` <= g.date) continue;
    if (gi) for (const k of Object.keys(t.table)) nations.add(+k);
    else for (const x of t.ko) if (x.stage === t.stage && x.winner === undefined) { nations.add(x.a); nations.add(x.b); }
  }
  for (const n of intlHooks.dutyNations?.() ?? []) nations.add(n);
  for (const n of nations) for (const p of nationSquad(n)) out.add(p.id);
  return out;
}
setIntlDuty(onIntlDuty);

/** Hver dag (fra sim.ts): landsholdsvinduer og slutrunder */
export function intlDaily() { drain(intlDailyGen()); }
/** intlDaily som generator (telefonernes hovedtråd, dayProgress.ts – landskampene én ad gangen) */
export function* intlDailyGen(): DayGen {
  const g = gs();
  if (g.draft) return;
  const md = g.date.slice(5);
  const year = Number(g.date.slice(0, 4));
  // ægte tilstand med den originale database: originalens kalender (cmIntl.ts – landskampdatoerne 0x5ca4f0, venskabskampene 0x5cbdf0, U21-kampene
  // 0x7e6720, EM-kvalifikationen) i stedet for de fire vinduer, VM-kvalifikationen i 2001 og de 64 stærkestes venskabskampe
  const cm = !!intlHooks.cmDay && cmIntlOn(g);
  if (cm) { if (intlHooks.cmDayGen) yield* intlHooks.cmDayGen(); else intlHooks.cmDay!(); }
  else {
    if (WINDOWS.some((w) => addDays(g.date, 2).slice(5) === w)) { const opp = planWindow(addDays(g.date, 2)); callUpNews([...opp.keys()], opp); }
    if (WINDOWS.includes(md)) { const busy = qualRound(); friendlies(busy); u21Friendlies(); }
  }
  // kvalifikation i august året før (VM i år ≡ 2, EM i år ≡ 0 mod 4) – ægte tilstand: EM 2004 fra 2002 (cmIntl.ts), VM 2002 har ingen (originalens
  // Europa-/Sydamerika-/Asien-zoner begynder med 2004-kampagnen); de senere er stadig spillets egne (som i udvidet spil)
  // (g.cmIntl, 20/11) EM-kvalifikationens kampagner er originalens hvert fjerde år (cmIntl.ts 0x57ce10/0x57dab0) – kun VM-kvalifikationen er spillets egen
  if (md === '08-20' && year % 2 === 1 && (!cm || year >= 2005) && !(cm && g.cmIntl === 1 && (year + 1) % 4 === 0)) startQualification((year + 1) % 4 === 2 ? 'wc' : 'euro', year + 1);
  // slutrunder: VM i år ≡ 2 (mod 4), EM i år ≡ 0 (mod 4) – lodtrækning 1. juni
  // (ægte tilstand) VM 2002 og Afrikamesterskabet 2002 er originalens (cmIntlFinals.ts – lodtrækning 27/12-2001 og 6/10-2001)
  if (md === '06-01' && (year % 4 === 2 || year % 4 === 0) && !(cm && year === 2002)) startTournament(year % 4 === 2 ? 'wc' : 'euro', year);
  if (md === '01-10' && year % 2 === 0 && !(cm && year === 2002)) startContinental('afcon', year);
  // originalens cyklusser (sweep-international §4): Copa América (år − 1996) % 2 = 1 (2001 i forkørslen, 2003, 2005 …), Asian Cup (år − 1996) % 4 = 0
  if (md === '07-06' && (cm ? year > 2001 && year % 2 === 1 : year % 3 === 0 && year >= 2004)) startContinental('copa', year);
  if (md === '07-06' && (cm ? year % 4 === 0 : year % 3 === 0 && year >= 2004)) startContinental('asian', year);
  yield* tournamentDayGen(state().tournament);
  for (const c of state().cont ?? []) yield* tournamentDayGen(c);
  if (md === '07-10' || md === '01-02') nationalOffers();
}

/**
 * Landstrænerjobbet (CM 01/02: man kan tage et landshold ved siden af klubben). Efter hver slutrunde og hver 1. januar
 * kan en manager med højt nok omdømme få et tilbud fra et land, hvis styrke passer til hans omdømme (*estimeret*).
 */
export function nationalOffers() {
  const g = gs();
  if (intlHooks.boardOn?.()) return;                                     // ægte tilstand: forbundenes ledige job (cmBoard.ts addVacancy/jobOfferToHuman)
  forEachHuman(() => {
    if (g.manager.national || g.manager.nationalOffer !== undefined || g.manager.rep < 55 || !rng.chance(0.35)) return;
    const own = g.manager.nation;
    const cands = ranked().slice(0, 60).filter((n) => Math.abs(nationStrength(n) - (60 + g.manager.rep)) < 25);
    const pick = cands.includes(own) && rng.chance(0.5) ? own : rng.pick(cands);
    if (pick === undefined) return;
    g.manager.nationalOffer = pick;
    addNews({ cat: 'job', key: 'intl.jobOffer', params: { nation: g.nations[pick]?.name ?? '' } });
  });
}

export function answerNationalOffer(accept: boolean): string {
  const g = gs();
  const cm = intlHooks.nationalAnswer?.(accept);
  if (cm !== null && cm !== undefined) return cm;
  const n = g.manager.nationalOffer;
  if (n === undefined) return 'error';
  g.manager.nationalOffer = undefined;
  if (!accept) return 'ok';
  g.manager.national = { nation: n, since: g.date, played: 0, won: 0 };
  addNews({ cat: 'job', key: 'intl.jobTaken', params: { nation: g.nations[n]?.name ?? '' } });
  return 'ok';
}

export function resignNational(): string {
  const g = gs();
  const cm = intlHooks.nationalResign?.();
  if (cm !== null && cm !== undefined) return cm;
  const nj = g.manager.national;
  if (!nj) return 'error';
  g.manager.national = undefined;
  addNews({ cat: 'job', key: 'intl.jobLeft', params: { nation: g.nations[nj.nation]?.name ?? '', played: nj.played, won: nj.won } });
  return 'ok';
}

/** FIFA-point: start fra originalens koefficient (eller landets styrke), opdateret efter hver landskamp som Elo */
export function fifaPoints(n: number): number {
  const g = gs();
  if (cmIntlOn(g)) return cmFifaRanking(g).find((r) => r.n === n)?.pts ?? 0;
  const st = state();
  st.fifa ??= {};
  if (st.fifa[n] === undefined) st.fifa[n] = Math.round(st.info?.[n]?.fifa || nationStrength(n) * 5);
  return st.fifa[n];
}
function updateFifa(home: number, away: number, hg: number, ag: number, kind: IntlResult['kind']) {
  const a = fifaPoints(home), b = fifaPoints(away);
  const exp = 1 / (1 + Math.pow(10, (b - a) / 200));
  const score = hg > ag ? 1 : hg === ag ? 0.5 : 0;
  const k = kind === 'friendly' ? 10 : 25;
  const st = state();
  st.fifa![home] = Math.round(a + k * (score - exp));
  st.fifa![away] = Math.round(b - k * (score - exp));
}
/** FIFA-ranglisten: alle nationer med en trup, flest point først */
export function fifaRanking(): { n: number; pts: number }[] {
  const g = gs();
  if (cmIntlOn(g)) return cmFifaRanking(g).filter((r) => nationSquad(r.n).length >= 11 || state().info?.[r.n]).map((r) => ({ n: r.n, pts: Math.round(r.pts * 100) / 100 }));
  return g.nations.map((_, n) => n).filter((n) => nationSquad(n).length >= 11 || state().info?.[n]).map((n) => ({ n, pts: fifaPoints(n) })).sort((x, y) => y.pts - x.pts);
}

/** Landstrænerens udtagelse: 20-24 spillere af nationaliteten (CM 01/02: "must have between 20 and 24 players") */
export function selectNationalSquad(pids: number[]): string {
  const g = gs();
  const nj = g.manager.national;
  if (!nj) return 'error';
  // 0x76db00: spillere, der har trukket sig fra landsholdet (0x547d30 – player_setup.cfg INT_RETIREMENT), kan ikke udtages
  const ok = [...new Set(pids)].filter((id) => g.players[id]?.nation === nj.nation && !cmIntlRetiredFrom(g, g.players[id]));
  // ægte tilstand: listen (club +0xd7, 50 pladser) må have et hvilket som helst antal – størrelsen kontrolleres først i Respond-dialogen
  // (0x779a50: "Squad Invalid" uden for 0x775520..0x7754c0)
  if (cmIntlOn(g) ? ok.length > 50 : ok.length < 20 || ok.length > 24) return 'intl.squadSize';
  nj.picks = ok;
  return 'intl.squadSaved';
}

/** Kandidaterne til landsholdet (de 45 bedste af nationaliteten, skadede udeladt) */
export const nationPool = (n: number): Player[] => (byNation().get(n) ?? []).slice(0, 45);

/** Er spilleren udtaget til sit landshold? (mærket "Int" i trupoversigterne som i CM 01/02) – gemt pr. spildag */
let intCache: { date: string; g: unknown; ids: Set<number> } | null = null;
onGameSwitch(() => { intCache = null; });
export function isInternational(p: Player): boolean {
  const g = gs();
  if (!intCache || intCache.date !== g.date || intCache.g !== g) {
    const ids = new Set<number>();
    const nations = new Set(Object.values(g.players).filter((x) => x.club === g.userClub || x.caps > 0).map((x) => x.nation));
    for (const n of nations) for (const x of nationSquad(n)) ids.add(x.id);
    intCache = { date: g.date, g, ids };
  }
  return intCache.ids.has(p.id);
}

const TOUR_KINDS = new Set<IntlResult['kind']>(['wc', 'euro', 'copa', 'afcon', 'asian']);

/**
 * Dagens slutrundekampe (CM 01/02: "FIFA World Cup – Afternoon Result"): resultaterne med gruppe/runde og placering i gruppen.
 * Slutrunderne spilles i newDay, så dagens resultater findes, når spillet stopper på dagen.
 */
/** landskampens rute-id (`intlday`): hjemme:ude:dato:slags – bruges af alle steder, hvor en landskamp kan åbnes som kampskærm */
export const intlMatchKey = (r: IntlResult): string => `${r.home}:${r.away}:${r.date}:${r.kind}`;
/** landskampen bag et rute-id (alle slags: slutrunder, kvalifikation, venskabskampe) */
export function intlMatchByKey(key: string): IntlResult | undefined {
  const [h, a, date, kind] = key.split(':');
  return state().results.find((r) => String(r.home) === h && String(r.away) === a && r.date === date && r.kind === kind);
}

export function intlDayResults(date: string): { r: IntlResult; t?: IntlTournament; group?: number; pos?: [number, number] }[] {
  const st = state();
  const tours = [st.tournament, ...(st.cont ?? [])].filter((x): x is IntlTournament => !!x);
  return st.results.filter((r) => r.date === date && TOUR_KINDS.has(r.kind)).reverse().map((r) => {
    const t = tours.find((x) => x.name === r.kind);
    const group = r.stage ? undefined : t?.groups.findIndex((grp) => grp.includes(r.home));
    const rows = t && group !== undefined && group >= 0 ? rowsOf(t, t.groups[group]).map((x) => x.n) : undefined;
    return { r, t, group: group !== undefined && group >= 0 ? group : undefined, pos: rows ? [rows.indexOf(r.home) + 1, rows.indexOf(r.away) + 1] : undefined };
  });
}
