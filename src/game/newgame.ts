// Opret et nyt spil ud fra world.json
import { cmTransferRulesDay } from './cmTransferRules';
import { cmLeagueRules, cmPlayoffRules } from './cmCalendar';
import { cashRound } from './cmTransferBid';
import { CLUB_INFO_2026 } from './data/clubInfo2026';
import { capCA, cmFeet, fillMissing, freeAgentCA, makePool, poolSet, makeRand, type InitRec, missingCA, paSwap, repairPositions, resolvePA, shownFromStored } from './playerInit';
import { splitReserves } from './reserves';
import { clubsChanged, hasReserveTeam, trimLinkedSquads } from './cmBTeam';
import { initialTransferList } from './transfers';
import { cmHumanTakesOver } from './cmCancelOffers';
import { startScoreSeason } from './rating';
import { ATTRS, naturalRole } from './attributes';
import { cmNatCupPrerun, cupFirstDate, europeanQualifiers, setupChampionsLeague, setupCmCharity, setupCmLeagueCup, setupCmVans, setupCup, setupLeague, setupSuperCup, setupUefaCup } from './competitions';
import { addDays, ageOn } from './dates';
import {
  caFromValue, defaultTraining, makePlayer, makeStaff, randomDob, randomName, SUB_ROLE, valueFromCA, wageFor, type SubPos,
} from './data/generate';
import { formulaValueGbp, originalValueGbp, repTriple } from './originalValue';
import { rulesFor, LEAGUE_RULES } from './leagues';
import { legacyExtended, origLogic } from './rules';
import { Rng, hash, rng } from './rng';
import { setEconomy, setModern26 } from './econ';
import { calibrateWages } from './econ26';
import { addNews, addPlayer, ensureNumbers, gs, rebuildIndexes, setAutoNumbers, setGame, squad } from './state';
import { asOwner } from './humans';
import { initReleaseClauses } from './clauses';
import { refreshShortlists, windowLastDay, windowOpen } from './transfers';
import { autoSelect, dropForeignRoles, neutralPlayerInstructions, newTactic, ALL_FORMATIONS as FORMATIONS } from './tactics';
import { cmLoadPreset } from './engine/grid/tacticTable';
import type { Club, GameState, Lang, Player, Role, Staff, StaffRole } from './types';
import { cmRandomDob, cmStaffDob, subPos, type CMTrim, type CMWorld } from './data/cm0102';
import { setBoardExpectation } from './board';
import { appointBody, cmBoardHumanAppoint, cmBoardInit, cmBoardOn, cmInitStaffRep } from './cmBoardGame';
import { initStaffRep } from './cmBoard';
import { fairTicketPrice, transferBudgetFor } from './finance';
import { initKnowledge } from './scouting';
import { CHALLENGES } from './challenges';
import { monthlyDevelopment, recordDevelopment } from './training';
import { cmRand, fillReputation } from './cmPlayerData';
import { npFromWorld, npTemplate, personality_535ea4, staffConvert, staffInitRecord, type NpRec, type NpTemplate } from './cmStaffInit';
import { buildLangTable } from './cmLanguage';
import { cmActive, cmLogic, cmMarketOn, cmMatchOn, cmMediaOn } from './cmPlayerData';
import { cmAwNewGame } from './cmAwards';
import { cmResNewGame } from './cmReserves';
import { cmRsvNewGame } from './cmReserveMatches';
import { cmGbpMeasure } from './cmMoney';
import { cmStartDate, cmWithCalToday } from './cmCalendar';
import { cmMainNation, cmSeasonOn } from './cmSeason';
import { cmEuroOn, cmEuroRestoreNext, cmSetupEurope } from './cmEurope';
import { compHooks } from './hooks';
import { cmFitNewGame, cmFitSetupDay, cmSetupLoanPlaces, cmSetupLoans } from './cmFitnessGame';
import { nation01, nation01ByName } from './cmFitness';
import './cmIntl';                                              // landskampkalenderen i ægte tilstand (intlHooks, registerPrerun 'comps1')
import './cmNatTeams';                                          // landstrænerne i bestyrelsessystemet (intlHooks.ntStart/ntEnd/boardMatch …)
import './cmPrerunMatches';                                      // forkørslens konkurrencekampe (registerPrerun 'matches')
import './cmFriendly';                                              // forkørslens venskabskampe (registerPrerun 'comps1')
import { cmRelNewGame } from './cmRelations';
import { cmClubDataFill_829960, cmFinanceNewGame, cmFinanceWageBills, cmDbBalanceGbp } from './cmFinance';
import { cmContractsNewGame } from './cmContractInit';
import { cmContractEnd } from './cmContractEnd';
import { cmEuCitizenIn, cmPermitNewGame } from './cmPermit';
import { cmSquadPlanStart, SQUADPLAN_PROGRESS } from './cmSquadPlanGame';
import { PRERUN_PROGRESS } from './cmPrerun';
import { cmMemNumber, cmStaffWageNewGame, cmStaffWagePrepare, cmStandardWages, cmWageFillNewGame, resetScan } from './cmWageGame';
import { cmShortlistStart, cmShortlistStartPart, SL_START_PROGRESS, type SlResume } from './cmShortlistGame';
import { cmValuesApply } from './cmValueGame';
import { cmRefreshTransferBudgets } from './cmBudget';
import { cmRetireInit } from './cmRetire';
import { cmContractManagerDay } from './cmContractManager';
import { GRID_ENGINE_DEFAULT } from './engine/liveSim';
import { buildCmOfficials } from './cmOfficials';
import { crtAfterRngInit, firstName0x539c60, secondName0x53a1b0, type NameCtx } from './cmNames';
import { initCoachSlots } from './cmCoachSlots';

export interface WorldData {
  version: number;
  source: string;
  season: number;
  /** lang = nation.dat +0x77/+0x78/+0x79 (sproget og to andre sprog – den originale database, cmLanguage.ts) */
  nations: { name: string; code: string; lang?: number[]; /** nationalitetsordet fra nation.dat (+87) – kun den originale database */ adj?: string; /** (original DB) titelbjælkens farver [baggrund, tekst] fra nation.dat +0x94/+0xa0 */ col?: [string, string]; /** (original DB) klubløse personers titelbjælke [flade +0x94, tekst +0x90] */ pcol?: [string, string] }[];
  /** `hidden`: klubber uden for de spilbare ligaer (originalens ikke-spilbare lande) – ligaen spilles aldrig */
  leagues: { id: string; name: string; nation: number; tier: number; hidden?: boolean }[];
  clubs: [number, string, string, number, string, string, number, string][];
  playerFields: string[];
  players: (string | number)[][];
  names: Record<string, [string[], string[]]>;
  /** landsholdsdata fra originalen (build-national.py): pr. nation-indeks og tidligere slutrunder */
  nationalTeams?: { nations: Record<number, import('./international').NatInfo>; history: import('./international').PastFinal[] };
  /** databaseeditoren: saldo ved start og klubber med selvvalgt omdømme (intet loft for 2. række) */
  clubBalance?: Record<number, number>;
  clubRepEdited?: number[];
}

export interface NewGameOptions {
  managerName: string;
  managerNation: number;
  clubId: number;
  activeNations: number[];
  lang: Lang;
  masking: boolean;
  seed: number;
  challenge?: string;
  /** (docs/ALWAYS_ORIGINAL.md) nye spil er altid originale – 'extended' (den arvede udvidede tilstand) bruges kun af tests/scripts, der afprøver
   *  den gamle model, og udviklerserverens e2e-krog (Start.tsx). Standard: 'authentic' */
  mode?: 'authentic' | 'extended';
  /** Online: frist pr. træk i timer (0 = ingen) */
  deadlineHours?: number;
  /** Nyt-spil-forløbets midlertidige verden (Select Team viser klubbens ægte skærme): klubben "ejes" kun til visning – ingen ansættelse, ingen bestyrelse */
  preview?: boolean;
  /** (medieporten trin 5f) mediets historier 0x5ce2d0 → 0x72c1f0 (cmStories.ts) – databaseuafhængig kontakt g.cmStories; standard til
   *  (ejeren 5/12) i alle nye spil med originalens medier (cmMediaOn) – false slår dem fra (tests/scripts) */
  cmStories?: boolean;
}

/** originalens systemer ved spilstarten – gemte spil uden (eller med en lavere) kan konverteres (cmConvert.ts) */
export const CM_SAVE_VER = 1;

/** Indtægtsniveau i den originale database (kalibreret med scripts/econ-run.ts: løn ≈ 60 % af omsætningen) */
export let ORIGINAL_INCOME = 0.55;
export const setOriginalIncome = (v: number) => { ORIGINAL_INCOME = v; };

/** pund → spillets interne euro (samme kurs som valutavisningen i i18n) */
const GBP = 0.86;
/** personpostens +0x56..+0x5d (sub_535a80 0x535ea4) → egenskabernes indeks */
const PERS_IX = (['adaptability', 'ambition', 'determination', 'loyalty', 'pressure', 'professionalism', 'sportsmanship', 'temperament'] as const).map((k) => ATTRS.indexOf(k));

const PALETTE = ['#c8102e', '#003399', '#ffffff', '#111111', '#ffd200', '#00843d', '#6cabdd', '#7a263a', '#f68b1f', '#5c2d91', '#0057b8', '#e30613'];

export const START_DATE = (season: number) => `${season}-07-01`;

/** Hvilken CM-database et spil bruger ('original' = 3.9.60 fra 2001 – ældre gemte spil: 3.9.68, 'cm' = 2026/27); null = den moderne database */
export function cmDatabase(g: GameState): 'cm' | 'original' | null {
  if (g.dbKind !== 'cm0102') return null;
  const start = g.dbYear ?? g.seasonHistory?.[0]?.season ?? g.season;
  return start < 2020 ? 'original' : 'cm';
}

/** status under oprettelsen (trinets nøgle, 0..1) – Start.tsx viser den, når createGame kører i en Web Worker (ui/newGameWorker.ts) */
type ProgressCallback = (step: string, frac: number, detail?: string) => void;
let progressCb: ProgressCallback | null = null;
export function setNewGameProgress(cb: ProgressCallback | null) { progressCb = cb; }
const progress: ProgressCallback = (step, frac, detail) => progressCb?.(step, frac, detail);

export function createGame(world: WorldData, o: NewGameOptions): GameState {
  const ctx = createGameBase(world, o);
  for (const ph of NEW_GAME_PHASES) createGamePhase(ph, ctx);
  return gs();
}

/** (hukommelse, iPhone 22/11) spilstarten i trin: ui/newGameWorker.ts kører hvert tungt trin i sin egen kortlivede Web Worker (Safaris heap
 *  fragmenteres – levende ~0,3–0,65 GB, men kapaciteten voksede til 2,4 GB). Mellem trinene følger spillet med modulernes tilstand (carry.ts) og
 *  talrækken (g.rng); `ctx` er de lokale værdier, de senere trin bruger. createGame = samme trin i ét forløb. */
export interface NewGameCtx { o: NewGameOptions; season: number; cmRawLogic: boolean; unsetWages: number[];
  /** ønskelisternes klubløkke i portioner ('shortlists:k/n'): tilstanden fra forrige portion (cmShortlistGame.ts SlResume) */
  sl?: SlResume | null }
export const NEW_GAME_PHASES = ['fitness', 'plan', 'shortlists', 'rest'] as const;
/** 'shortlists:k/n' = portion k (0 … n − 1) af ønskelisternes klubløkke – alle n efter hinanden = 'shortlists' (hver i sin egen Web Worker) */
export type NewGamePhase = (typeof NEW_GAME_PHASES)[number] | `shortlists:${number}/${number}`;
/** (30/11) spilstartens arbejdere i browseren (ui/startGame.ts newGameStages): ét trin-sæt pr. arbejder, spillet overdrages mellem dem – ønskelisternes
 *  sidste portion og 'rest' i samme arbejder (cmWageGame.ts scanOf: 'rest' genbruger gennemløbet fra portionen). scripts/newgame-bytes-check.ts og
 *  tests/newGameHandoff.test.ts følger samme opdeling, så spillernes spil er det, vi måler. */
/** (5/12) `parts` = 0: alt efter 'base' i én arbejder (desktop med ≥ 8 GB – startGame.ts roomyDesktop): hvert arbejderskift (scriptet, kopien af hele
 *  spillet, ønskelisternes hukommelse bygget igen) kostede ~1,3 s af en portions ~2,6 s (Chromium, Maximum, Mac mini) – Take Control 42,7 → 22,6 s */
export function newGamePhaseGroups(parts: number): ('base' | NewGamePhase)[][] {
  if (parts === 0) return [['base'], ['fitness', 'plan', 'shortlists:0/1', 'rest']];
  return [['base'], ['fitness'], ['plan'], ...Array.from({ length: parts }, (_, k): NewGamePhase[] => (k === parts - 1 ? [`shortlists:${k}/${parts}`, 'rest'] : [`shortlists:${k}/${parts}`]))];
}
export function createGameBase(world: WorldData, o: NewGameOptions): NewGameCtx {
  progress('clubs', 0.02);
  const mode = o.mode ?? 'authentic';
  // (20/11, "Altid som originalen") 2026/27 i ægte tilstand: de europæiske landes klubber uden liga i world.json (world-cm.json euroClubs) som skjulte
  // klubber – originalen har dem i hukommelsen, og Europas pladser (cmEurope.ts) går til dem i stedet for de næste klubber fra de store lande
  const ex = mode === 'authentic' && (world as Partial<CMWorld>).kind === 'cm0102' ? (world as CMWorld).cmRaw?.euroClubs : undefined;
  if (ex?.clubs.length) {
    const cw = world as CMWorld;
    world = { ...cw, leagues: [...cw.leagues, ...ex.leagues], clubs: [...cw.clubs, ...ex.clubs], players: [...cw.players, ...ex.players],
      ratings: { ...cw.ratings, ...ex.ratings }, clubRep: { ...cw.clubRep, ...ex.clubRep } } as CMWorld as WorldData;
  }
  // ligaer, der kun kører, når landet er valgt (world-filens cmRaw.runWith – Danish Second Division, build-cm-data.mts RUN_HIDDEN): med landet blandt de
  // valgte bliver den skjulte liga (H<id>) en kørende liga (<id>) med sine regler; ellers forbliver den skjult som før
  const rw = (world as Partial<CMWorld>).kind === 'cm0102' ? (world as CMWorld).cmRaw?.runWith : undefined;
  if (rw) {
    const cw = world as CMWorld;
    const on = Object.entries(rw).filter(([hid]) => { const l = cw.leagues.find((x) => x.id === hid); return !!l && o.activeNations.includes(l.nation); });
    if (on.length) {
      const map = new Map(on.map(([hid, r]) => [hid, r]));
      const rules = { ...cw.rules } as Record<string, Record<string, unknown>>;
      for (const [, r] of on) for (const [lid, patch] of Object.entries(r.rules)) rules[lid] = { ...(rules[lid] ?? {}), ...patch };
      world = { ...cw, rules, leagues: cw.leagues.map((l) => { const r = map.get(l.id); return r ? { id: r.id, name: l.name, nation: l.nation, tier: r.tier } : l; }),
        clubs: cw.clubs.map((c) => { const r = map.get(c[4] as string); if (!r) return c; const x = c.slice() as typeof c; x[4] = r.id; return x; }) } as CMWorld as WorldData;
    }
  }
  const season = world.season;
  // (runde 10A) den originale database i ægte tilstand: originalens spilstart 0x830520 − 4 uger for det først valgte land (England 14/7-2001;
  // cmCalendar.ts) – før 1/7 (Danmark, Polen, Kroatien og forårsligaerne) beholdes spillets 1/7, da sæsonskiftet ligger 1/7
  // (20/11, "Altid som originalen") også 2026/27 (en CM-database med world-cm.json): hovedlandets række efter navnet (nation01ByName)
  const cmCalStart = (world as Partial<CMWorld>).kind === 'cm0102' && mode === 'authentic' && (season < 2020 || !!(world as Partial<CMWorld>).cmRaw);
  const cmStart = cmCalStart ? cmStartDate(season < 2020 ? o.activeNations[0] : nation01ByName(world.nations[o.activeNations[0]]?.name), season) : null;
  const date = cmStart && cmStart > START_DATE(season) ? cmStart : START_DATE(season);
  const seed = o.seed >>> 0;
  rng.state = seed || 1;
  const names: Record<number, [string[], string[]]> = {};
  for (const [k, v] of Object.entries(world.names)) names[Number(k)] = v;

  const g: GameState = {
    version: 1,
    id: `save-${Date.now().toString(36)}`,
    seed,
    rng: rng.state,
    date,
    season,
    lang: o.lang,
    userClub: o.clubId,
    manager: { name: o.managerName, nation: o.managerNation, rep: 40, history: [], trophies: [], sacked: 0 },
    board: { confidence: 60, expectation: 'mid', expectedPos: 10, warnings: 0 },
    options: { masking: o.masking, autosave: true, matchSpeed: 650, fullCommentary: true, rules: mode === 'authentic' || world.source.startsWith('Championship Manager 01/02') ? 'classic' : 'modern', mode },
    activeNations: o.activeNations.slice(),
    nations: world.nations,
    leagueOrder: world.leagues.map((l) => l.id),
    leagues: Object.fromEntries(world.leagues.map((l) => [l.id, { name: l.name, nation: l.nation, tier: l.tier, ...(l.hidden ? { hidden: true } : {}) }])),
    players: {},
    clubs: {},
    staff: {},
    comps: {},
    fixtures: {},
    news: [],
    knowledge: {},
    shortlist: [],
    offers: [],
    tactic: null,
    savedTactics: [],
    reports: {},
    seasonHistory: [],
    challenge: null,
    names,
    nextId: { player: 10_000_000, staff: 1, news: 1, fixture: 1, offer: 1, tie: 1 },
    pendingFixture: null,
    dayDone: false,
    vacancies: [],
    jobOffers: [],
  };
  const cm = (world as Partial<CMWorld>).kind === 'cm0102' ? (world as CMWorld) : null;
  if (cm) { g.dbKind = 'cm0102'; g.dbYear = season; if (season < 2020) g.dbVersion = world.source.match(/3\.9\.6\d/)?.[0] ?? '3.9.60'; g.cmPlayoff = 1; g.cmCupPort = 1; g.cmClash = 1; g.cmClashNt = 1; g.cmFrSubs = 1; g.cmPickRes = 1; g.cmPickNt = 1; g.cmVans = 1; g.cmNatCups = 1; g.cmLcSeed = 1; g.cmVirtRes = 1; g.customRules = cmPlayoffRules(cmLeagueRules(cm.rules as GameState['customRules'])); if (cm.officials?.length) g.officials = cm.officials; }
  if (world.nationalTeams) g.intl = { results: [], history: [], info: world.nationalTeams.nations, past: world.nationalTeams.history };
  // den originale 01/02-database spilles i 2001-priser (econ.ts); ligaernes niveau måles, når trupperne er klar
  if (cm && season < 2020) g.econ = { k: 0.5, leagues: {} };
  // originalens rå omdømme (club +0x80, nation +0x8e) – computerens holdudtagelse i gittermotoren (cmPlayerData.ts)
  // (17/11, MODERN_PARITY) 2026/27 i ægte tilstand (cmLogic): kampmotorens inddata fra databasen (world-cm.json) – omdømmerne, turneringernes
  // omdømme, tilskuerposterne og byerne; resten (økonomi, trupplan, sprog …) hører til 2001-verdenens moduler (cmActive)
  const cmRawLogic = !!cm?.cmRaw && season >= 2020 && mode === 'authentic';
  if (cmRawLogic) {
    const raw = cm!.cmRaw!;
    g.cmClubRep = { ...raw.clubRep }; g.cmNationRep = raw.nationRep.slice();
    if (raw.compRep) g.cmCompRep = { ...raw.compRep };
    if (raw.crowd) g.cmCrowd = Object.fromEntries(Object.entries(raw.crowd).map(([k, v]) => [k, v.slice()])) as GameState['cmCrowd'];
    if (raw.stadNear) g.cmStadNear = { ...raw.stadNear };
    // (24/11) stadium.dat +64/+68 siddepladserne og udvidelsen (0x599e00 Conference-oprykkerens stadionkrav, 0x59ed70 tribunelukningen) – som 2001
    if (raw.seats) g.cmStadium = Object.fromEntries(Object.entries(raw.seats).map(([k, v]) => [k, v.slice()])) as GameState['cmStadium'];
    if (raw.cities) g.cmCities = raw.cities.slice();
    if (raw.cityNames) g.cmCityNames = { ...raw.cityNames };
    if (raw.nation7e) g.cmNation7e = raw.nation7e.slice();
    if (raw.cityNat) g.cmCityNat = { ...raw.cityNat };
    // (MODERN_PARITY 1+4) kontrakt-/lønlaget og spillerens vilje 0x846920 (cmWageGame/cmSlMem/cmContractGame): klubstatus +0x64, divisionen og
    // PLC (club.dat), nation +0x85/+0x76
    if (raw.clubStat) g.cmClubStat = { ...raw.clubStat };
    if (raw.fin) g.cmFinRaw = Object.fromEntries(Object.entries(raw.fin).map(([k, v]) => [k, v.slice()]));
    if (raw.nation85) g.cmNation85 = raw.nation85.slice();
    if (raw.nation76) g.cmNation76 = raw.nation76.slice();
    // (MODERN_PARITY 9) nation +0x7f (EU/EØS) – spejdernes dækning 0x7b7490 (cmScout.ts)
    if (raw.nation7f) g.cmNation7f = raw.nation7f.slice();
    g.cmLowerDiv = raw.lowerDiv ?? -1;
    if (raw.confDiv !== undefined) g.cmConfDiv = raw.confDiv;
    // (MODERN_PARITY 7) bestyrelse/managerjob – viljen 0x844780: nation +0x71 (verdensdelen), "Europe"s id og byernes +0x33
    if (raw.nationCont) { g.cmNationCont = raw.nationCont.slice(); g.cmEurope = raw.europe ?? -1; }
    if (raw.city33) g.cmCity33 = raw.city33.slice();
    // (MODERN_PARITY 12) originalens vejr (cmWeather.ts): opdateringens weather.cfg og byerne – forkørslen 0x5cc850 kører 0x922ee0 fra 1/1
    if (raw.cupModern) g.cmCupModern = true;
    if (raw.wx) g.cmWxTab = { r: raw.wx.r, c: { ...raw.wx.c } };
    // (MODERN_PARITY 12) originalens priser (cmAwards.ts) og databasens tidligere vindere
    cmAwNewGame(g, raw.awHist);
    // (MODERN_PARITY 12) baggrundskampene 0x84b940/0x84be20 (cmReserves.ts) og B-holdene/reserveholdet 0x540a50/0x542740/0x541e60 (cmBTeam.ts)
    cmResNewGame(g);
    g.cmBTeams = true;
    // (MODERN_PARITY 12) venskabskampene (cmFriendly.ts): opdateringens nation.dat-felter
    // (MODERN_PARITY 12) sprogene (nation +0x77/+0x78/+0x79 – cmLanguage.ts: PlayerStats 0x7bfd50, kontraktens +0x4f, indlæringen 0x5d2fb3)
    if (raw.nationLang) g.nations = g.nations.map((n, i) => ({ ...n, lang: raw.nationLang![i]?.slice() ?? [0, 0, 0] }));
    if (raw.nationFr) g.cmNationFr = Object.fromEntries(Object.entries(raw.nationFr).map(([k, v]) => [k, v.slice()]));
    // (20/11, "Altid som originalen") originalens kalender – ligaernes skemaer, pokalerne, sæsonskiftet pr. land og Europas turneringer (cmCalendarOn,
    // cmEurope.ts) – med databasens koefficienter, euro.cfg og sidste sæsons vindere (world-cm.json `euro`)
    g.cmCal = 1;
    // (20/11, MODERN_PARITY §0 C+D) originalens kampregler – 3 udskiftninger/5 på bænken (rules.ts) og zonemotorens kampkonstanter (sim.ts ORIGINAL)
    g.cmMatch = 1;
    // (20/11, MODERN_PARITY §0 B) originalens CONTRACT_MANAGER – startkontrakterne 0x4c7560 (cmContractEnd) og computerklubbernes daglige
    // forlængelser, udløb og frigivelser 0x4c7ac0 (cmContractManager.ts cmCmOn)
    g.cmCmMgr = 1;
    // (20/11, MODERN_PARITY §0 E) originalens fyldspillere 0x90dae0 (cmVirtual.ts cmVirtualOn) – i stedet for spillets reservehold
    g.cmVirt = 1;
    // (20/11, MODERN_PARITY §0 A) originalens landshold (cmIntl.ts cmIntlOn): landskampkalenderen, U21, udtagelsen, FIFA-listen, fyldspillerne,
    // landstrænerne i bestyrelsen og EM-kvalifikationens kampagner – med databasens landshold (world-cm.json natTeams: omdømme, stadion, FIFA)
    g.cmIntl = 1;
    if (raw.natTeams) g.intl = { results: [], history: [], info: JSON.parse(JSON.stringify(raw.natTeams.nations)) as Record<number, import('./international').NatInfo>, past: raw.natTeams.history.slice() };
    if (raw.euro) g.cmEuroDb = JSON.parse(JSON.stringify(raw.euro)) as GameState['cmEuroDb'];
  }
  if (cm?.cmRaw && season < 2020) {
    g.cmClubRep = { ...cm.cmRaw.clubRep }; g.cmNationRep = cm.cmRaw.nationRep.slice();
    // club.dat +100/+119 og club_comp.dat +105 – computerens trupplan 0x83cb40/0x7bca90 (cmSquadPlanGame.ts)
    if (cm.cmRaw.clubStat) g.cmClubStat = { ...cm.cmRaw.clubStat };
    if (cm.cmRaw.compRep) g.cmCompRep = { ...cm.cmRaw.compRep };
    // (runde 9) tilskuertallet sub_85cba0 (engine/grid/crowd.ts)
    if (cm.cmRaw.crowd) g.cmCrowd = Object.fromEntries(Object.entries(cm.cmRaw.crowd).map(([k, v]) => [k, v.slice()])) as GameState['cmCrowd'];
    if (cm.cmRaw.stadNear) g.cmStadNear = { ...cm.cmRaw.stadNear };
    if (cm.cmRaw.seats) g.cmStadium = Object.fromEntries(Object.entries(cm.cmRaw.seats).map(([k, v]) => [k, v.slice()])) as GameState['cmStadium'];
    if (cm.cmRaw.cities) g.cmCities = cm.cmRaw.cities.slice();
    if (cm.cmRaw.cityNames) g.cmCityNames = { ...cm.cmRaw.cityNames };
    if (cm.cmRaw.nation7e) g.cmNation7e = cm.cmRaw.nation7e.slice();
    if (cm.cmRaw.cityNat) g.cmCityNat = { ...cm.cmRaw.cityNat };
    if (cm.cmRaw.nation85) g.cmNation85 = cm.cmRaw.nation85.slice();
    if (cm.cmRaw.nation76) g.cmNation76 = cm.cmRaw.nation76.slice();
    if (cm.cmRaw.nationCont) { g.cmNationCont = cm.cmRaw.nationCont.slice(); g.cmEurope = cm.cmRaw.europe ?? -1; }
    if (cm.cmRaw.city33) g.cmCity33 = cm.cmRaw.city33.slice();
  }
  setGame(g);

  const leagueById = new Map(world.leagues.map((l) => [l.id, l]));

  // (den originale database) de skjulte ligaers klubber kun med mindst én spiller i hukommelsen for de valgte lande (CMRatings.tc – fx Englands
  // non-league, når England er valgt); de øvrige spilbare landes inaktive divisioner kommer ikke med
  // (28/11, "Altid som originalen") 2026/27 i ægte tilstand: samme trim fra world-cm.json (cmRaw.mem26 – 0x524d70/0x5267c0 som den originale database)
  const mem26 = cmRawLogic ? cm?.cmRaw?.mem26 : undefined;
  const tcOk = (id: number) => {
    const tc = mem26 ? (mem26.p[id] === undefined ? 1 : mem26.p[id]) : cm?.ratings[id]?.tc;
    return tc === undefined || tc === 1 || (Array.isArray(tc) && tc.some((n) => o.activeNations.includes(n)));
  };
  const hiddenWithPlayers = new Set<number>();
  if (cm) { const Fp = Object.fromEntries(world.playerFields.map((f, i) => [f, i])); for (const r of world.players) if (r[Fp.club] && tcOk(r[Fp.id] as number)) hiddenWithPlayers.add(r[Fp.club] as number); }
  // 0x5267c0 database_trim_club_table (world-filens cmRaw.clubMem: 1 = altid, ellers de nationer, hvis valg beholder klubben) – de spilbare
  // landes skjulte klubber også uden spillere i hukommelsen (fx Englands non-league med omdømme over 500)
  const clubMem = mem26 ? mem26.c : cm?.cmRaw?.clubMem;
  const memAll = !!mem26 || (!!cm?.cmRaw?.memAll && !!clubMem);
  const memKeep = (id: number) => { const v = clubMem?.[id]; return v === undefined ? hiddenWithPlayers.has(id) : v === 1 || v.some((n) => o.activeNations.includes(n)); };
  // Klubber
  for (const [id, name, short, nation, league, stadium, seats] of world.clubs) {
    // (20/11, UEFA-pladserne 0x904580) undtagen Europas lande uden spillet liga (HE<land>, build-cm-data.mts): originalen har deres klubber i
    // hukommelsen også uden spillere, og Europas pladser går til dem (fyldspillerne 0x90d2f0 stiller holdet)
    // (24/11) world-filer med klubtrimmet (clubMem) har det for alle lande – dér afgør det også HE<land>
    if (cm && leagueById.get(league)?.hidden && !memKeep(id) && !(mode === 'authentic' && league.startsWith('HE') && clubMem?.[id] === undefined)) continue;
    // (24/11) world-filer med trimmet for alle klubber (cmRaw.memAll): også de spilbare, ikke-valgte landes ligaer (fx Serie A uden Italien) – kun
    // klubberne, 0x5267c0 beholder for de valgte lande; deres spillere kun dem, 0x524d70 beholder (tcOk nedenfor)
    if (memAll && !memKeep(id)) continue;
    const h = hash(id);
    g.clubs[id] = {
      id, name, short, nation, league, stadium: stadium || `${short} Stadium`, seats: seats || 5000,
      rep: 30, balance: 0, transferBudget: 0, wageBudget: 0, youth: 10, facilities: 10,
      colors: [PALETTE[h % PALETTE.length], PALETTE[(h >>> 8) % PALETTE.length]],
      manager: 0, tactic: null,
      finance: emptyFinance(),
      history: [],
      ticketPrice: 25,
    };
    if (g.clubs[id].colors[0] === g.clubs[id].colors[1]) g.clubs[id].colors[1] = g.clubs[id].colors[0] === '#ffffff' ? '#111111' : '#ffffff';
  }
  clubsChanged(g);
  // (11/12) 0x5267c0: klubberne uden land, originalen har i klubtabellen (cmRaw.clubMemNoNat – kun hukommelsens nummerering, clubTable)
  const noNat = !mem26 && clubMem ? cm?.cmRaw?.clubMemNoNat : undefined;
  if (noNat) {
    const l = Object.entries(noNat).filter(([, v]) => v === 1 || v.some((n) => o.activeNations.includes(n))).map(([k]) => +k).sort((a, b) => a - b);
    if (l.length) g.cmMemNoNat = l;
  }

  progress('players', 0.02);
  // Spillere (trøjenumrene uddeles samlet, når trupperne er fyldt op)
  setAutoNumbers(false);
  const F = Object.fromEntries(world.playerFields.map((f, i) => [f, i]));
  // originalens ugentlige lønninger (£, staff.dat 78) – kun den originale database bruger dem (2001-økonomien)
  const dbWage = new Map<number, number>(), dbWageGbp = new Map<number, number>();
  // (2026/27 i ægte tilstand: kun som originalens staff +0x4e og til pengefaktoren cmGbp – spillets lønninger forbliver de moderne)
  if ((g.econ || cmRawLogic) && F.wage !== undefined) for (const r of world.players) if ((r[F.wage] as number) > 0) { if (g.econ) dbWage.set(r[F.id] as number, Math.round((r[F.wage] as number) / GBP)); dbWageGbp.set(r[F.id] as number, r[F.wage] as number); }
  // originalens spilstart (create_game: 0x524d70's trim og reserveposter, sub_535a80's manglende/klubløses CA, ankomstdatoerne, ingen opdigtede
  // spillere i fulde trupper) – (28/11, "Altid som originalen") alle CM-databaser i ægte tilstand, før kun den originale (season < 2020)
  const cmStartGame = !!cm && mode === 'authentic';
  // reserveposternes trim: den originale databases world-fil, 2026/27's world-cm.json (cmRaw.cmTrim – build-cm-data.mts)
  const cmTrim = cm?.cmTrim ?? (cmRawLogic ? cm?.cmRaw?.cmTrim : undefined);
  const initRng = new Rng(1);
  let initPool: ReturnType<typeof makePool> | undefined;
  // (den originale database i ægte tilstand) 0x524d70's reserveposter 0x52638a: trunc(1 % (Maximum; størrelse 2: 2 %) af de beholdte personer) klubløse, født 1982, med
  // nationaliteten fra en tilfældig beholdt person, CA 0, alle egenskaber 0 og PA −2 (1/100), −1 (1/50) eller 0 – sub_535a80 udfylder dem som de
  // andre (databasestørrelsen fra world-filen – Maximum; CMTrim). Navnene er spillets egne pr. land (originalen: 0x539c60's lister – *estimeret*)
  const extraRt: Record<number, CMWorld['ratings'][number]> = {};
  // reserveposterne lægges til, når 0x527240's antal kendes (skabelonpuljen nedenfor): 0x525f84 regner dem af alle beholdte inkl. dens poster
  let rows: WorldData['players'] = world.players;
  const rtOf = (id: number) => cm?.ratings[id] ?? extraRt[id];
  if (cmStartGame && cmTrim?.pct === 0.01) g.cmMaxMem = true;
  if (cmStartGame && !o.preview) g.cmSaveVer = CM_SAVE_VER;
  // (2/12) fremdriftsbjælken gennem spillerne (højst hvert 250. ms; rører intet i spillet) – før stod den stille hele trinnet (~1 s, 8+ s på en telefon)
  let pgT = 0, pgN = 0;
  // de rækker, spillet opretter som spillere
  const keepRow = (r: (typeof rows)[number]): boolean => {
    const club = r[F.club] as number;
    if (club && !g.clubs[club]) return false;
    // de klubløse (CMRatings.tf): i ægte tilstand dem, originalens 0x524d70 beholder for de valgte lande; ellers som før kun CA 120+
    // de skjulte ligaers spillere uden for talentudvalget (CMRatings.tc – fx Englands non-league): kun når 0x524d70 beholder dem for de valgte lande
    // (2026/27, mem26) også de klubløse: samme 0x524d70 (world-cm.json har hans svar som klubspiller eller klubløs)
    if ((club || mem26) && !tcOk(r[F.id] as number)) return false;
    const tf = club ? undefined : rtOf(r[F.id] as number)?.tf;
    if (tf !== undefined) {
      if (cmStartGame ? tf === 0 || (Array.isArray(tf) && !tf.some((n) => o.activeNations.includes(n))) : rtOf(r[F.id] as number)!.ca < 120) return false;
    }
    return true;
  };
  // (4/12) stabens forberedelse (hukommelsen 0x524d70, 0x527240's pladser) før spillerne: skabelonpuljen 0x537640 tæller 0x527240's genererede poster
  // Staff – med den originale/CM-database: de rigtige trænere, spejdere og fysioterapeuter fra databasen (CMWorld.staff)
  const dbStaff = new Map<number, NonNullable<CMWorld['staff']>>();
  for (const row of cm?.staff ?? []) dbStaff.set(row[0], [...(dbStaff.get(row[0]) ?? []), row]);
  // originalens spilstart for ikke-spillerposten (cmStaffInit.ts): skabelonpuljen = world-filens stab med hele posten (staff[11])
  npDone.clear();
  npInit = cm?.cmRaw && season < 2020 && cm.staff?.some((r) => r[11])
    ? { pool: cm.staff.filter((r) => r[11]).map((r) => npTemplate(npFromWorld(r[7], r[11]!, r[11]![23] ?? r[10]?.[7] ?? 0))), nations: world.nations.map((n) => n.name), seed,
      sel: cm.staffX ? new Set(o.activeNations) : null }
    : null;
  // (MODERN_PARITY 5+6) 2026/27 i ægte tilstand: samme spilstart for ikke-spillerposten (CA/PA, de manglende egenskaber, de interne) af world-cm.json's
  // staffNp – træningens trænerbytes 0x8b2880, udviklingens trænere og fysioterapeuterne i injury.cpp læser Staff.cmNp; resten af 2001-stabens
  // spilstart (løn, person-id, omdømme, hukommelse) hører til 2001-verdenen (npInit)
  const sNp = cmRawLogic ? cm!.cmRaw!.staffNp : undefined;
  npLogic = sNp && cm!.staff?.some((r) => sNp[r[9]])
    ? { pool: cm!.staff!.filter((r) => sNp[r[9]]).map((r) => npTemplate(npFromWorld(r[7], sNp[r[9]], sNp[r[9]][23] ?? r[10]?.[7] ?? 0))), nations: world.nations.map((n) => n.name), seed, np: sNp,
      bx: cm!.cmRaw!.staffBx, natOff: cm!.cmRaw!.natOff }
    : null;
  // (MODERN_PARITY 13) stabens modul på 2026/27: hukommelsen 0x524d70 (world-cm.json staffMem – Staff Search 0x7afa70), person-id'erne, databasens
  // løn (startkontrakterne 0x4c7560/0x83a1b0) og stabsskifterne (cmStaffOn); kræver bestyrelsens poster (staffBx – omdømmerne, viljen 0x844780)
  const staffLogic = !!npLogic?.bx && !!cm!.cmRaw!.staffMem;
  memSel = npInit?.sel ?? (staffLogic ? new Set(o.activeNations) : null);
  memFlags = staffLogic ? cm!.cmRaw!.staffMem! : null;
  if (npLogic && staffLogic) npLogic.staff = true;
  natDb = {};
  staffDbWage.clear();
  // 0x527240 tæller klubbens pladser (+0x19f/+0x1b3/+0x1cf) med databasens folk – også dem, der her kun er i Staff Search (staffX: klubber uden for
  // spillets ligaer), så de genererede kun fylder op
  extraSlots = new Map();
  // 0x524d70/0x5267c0: en klub i spillet uden for spillets ligaer (de skjulte – fx Englands non-league, bygget efter databasens stab: staffX med
  // klubben i [16]) har databasens stab, når personen er i originalens hukommelse – klubbens manager +0xcf, trænere +0x19f, spejdere +0x1b3 og
  // fysioterapeuter +0x1cf er databasens personer, som i spillets ligaer (oraklet 14/7-01, størrelse 2: 122 af Englands 174 non-league-klubber har
  // databasens manager). Før fik de en genereret manager uden for hukommelsen (+0xcf = 0 i cmValueMem/trupplanen: omdømmet 0x5407e0 med kendskab
  // 4 = verdensomdømmet, så fx Bill Edwards/Margate +0x52 £5.562 mod oraklets £24.601)
  const clubX = new Set<NonNullable<CMWorld['staff']>[number]>();
  if (memSel && cm?.staffX) for (const row of cm.staffX) {
    const cj = row[16];
    if (!cj || cj[0] <= 0 || !g.clubs[cj[0]] || ![5, 6, 8, 9, 10, 12].includes(ldJob(cj[1])) || !memOf(row)) continue;
    clubX.add(row);
    const l = dbStaff.get(cj[0]);
    if (l) l.push(row); else dbStaff.set(cj[0], [row]);
  }
  if (memSel && cm?.staffX) for (const row of cm.staffX) {
    const cj = row[16];
    // (19/11-backloggen) databasens spillende trænere (job 15, staffX/cmExtra) står også på en trænerplads +0x19f (oraklet 14/7-01: Leicester
    // Andrews/Flowers, Cambridge Taylor, Sheffield W. Pressman) – før fik deres klubber en genereret træner for meget
    if (!cj || cj[0] < 0 || ![8, 9, 10, 15].includes(cj[1]) || (cj[1] === 15 && cm.cmRaw?.coach15) || !memOf(row) || clubX.has(row)) continue;
    const e = extraSlots.get(cj[0]) ?? extraSlots.set(cj[0], { 8: 0, 9: 0, 10: 0 }).get(cj[0])!;
    e[(cj[1] === 15 ? 8 : cj[1]) as 8 | 9 | 10]++;
  }
  // job 15 fra databasen selv (cmRaw.coach15): alle klubbens spillende trænere tæller, også dem uden for hukommelsen
  if (memSel && cm?.cmRaw?.coach15) for (const [k, v] of Object.entries(cm.cmRaw.coach15)) {
    const id = Number(k);
    if (!g.clubs[id]) continue;
    (extraSlots.get(id) ?? extraSlots.set(id, { 8: 0, 9: 0, 10: 0 }).get(id)!)[8] += v;
  }
  // sub_535a80's skabelonpulje (0x537640): originalens staff-tabel i hukommelsen – personerne i staff-id-orden (spillerne, som 0x524d70 beholder, og
  // ikke-spillerne i hukommelsen: staffMem/row[15] for de valgte lande), så reserveposterne 0x52638a og de 16 menneskepladser. Levende: hver spiller
  // skrives tilbage, når han er behandlet (poolSet), så de senere skabeloner ser de udfyldte værdier (0x53a610 læser spillerposten).
  const poolSlot = new Map<number, number>();
  if (cm) {
    const sel = new Set(o.activeNations), flags = cm.cmRaw?.staffMem;
    const pids = new Set<number>(world.players.map((r) => r[F.id] as number));
    const ids: [number, InitRec | null][] = [];
    for (const r of world.players) {
      const id = r[F.id] as number, rt = rtOf(id);
      if (!rt || !keepRow(r) || (cmStartGame && !(rt.tm === 1 || rt.tf === 1 || memAll))) continue;
      ids.push([id, { ca: rt.caRaw ?? rt.ca, pos: rt.pos, side: rt.side, attrs: rt.attrs, stored: cm.attrScale === 'stored', feet: rt.feet, fr: rt.fr }]);
    }
    for (const row of [...(cm.staff ?? []), ...(cm.staffX ?? [])]) {
      const f = row[15] ?? flags?.[row[9]];
      if (pids.has(row[9]) || !(f === 1 || (Array.isArray(f) && f.some((n) => sel.has(n))))) continue;
      ids.push([row[9], null]);
    }
    ids.sort((a, b) => a[0] - b[0]);
    const slots = ids.map(([, x]) => x);
    ids.forEach(([id, x], k) => { if (x) poolSlot.set(id, k); });
    // 0x527240 kører først i 0x524d70 (0x524ea0) og lægger sine poster efter databasens; trimningen bevarer rækkefølgen – oraklet 14/7-01 frø 1:
    // databasens 8.359 poster, 0x527240's 355 (8359..8713), reserveposterne 0x52638a (174) og de 16 menneskepladser
    const n527 = count0x527240(g, dbStaff);
    if (cmStartGame && cmTrim) rows = [...world.players, ...reserveRows(cm, cmTrim, o.activeNations, names, seed, F, world.playerFields.length, extraRt, n527)];
    for (let k = n527.n; k > 0; k--) slots.push(null);
    for (const r of rows.slice(world.players.length)) {
      const id = r[F.id] as number, rt = rtOf(id);
      if (!rt || !keepRow(r)) continue;
      poolSlot.set(id, slots.length);
      slots.push({ ca: rt.caRaw ?? rt.ca, pos: rt.pos, side: rt.side, attrs: rt.attrs, stored: cm.attrScale === 'stored', feet: rt.feet, fr: rt.fr });
    }
    for (let k = 0; k < 16; k++) slots.push(null);
    initPool = makePool(slots);
    // ikke-spillerpostens skabelonpulje 0x538200 er den samme staff-tabel: rand([0xae2364]) over alle poster, og posten +0x69 læses levende –
    // hovedløkken i sub_535a80 går tabellen igennem i rækkefølge, så de tidligere personer (også spillere med ikke-spillerpost, staffX) har
    // deres udfyldte værdier, de senere databasens. Før: kun world-filens stab (4.448, heraf 1.790 helt tomme) med de rå værdier – de genererede
    // egenskaber blev for lave (npdist 14/7: +0x1c 6,5 mod oraklets 8,4, +0x20 6,7/8,9 …). Resultatet gemmes pr. person-id (npDone) til addDbStaff.
    if (npInit) {
      const npRows = new Map<number, NonNullable<CMWorld['staff']>[number]>();
      const xs = new Set(cm.staffX ?? []);
      for (const row of [...(cm.staff ?? []), ...(cm.staffX ?? [])]) if (row[11] && !npRows.has(row[9])) npRows.set(row[9], row);
      const live: (NpTemplate | null)[] = new Array(slots.length).fill(null);
      const pend: [number, NonNullable<CMWorld['staff']>[number]][] = [];
      ids.forEach(([id], k) => {
        const row = npRows.get(id);
        if (row) { live[k] = npTemplate(npFromWorld(row[7], row[11]!, row[11]![23] ?? row[10]?.[7] ?? 0)); pend.push([k, row]); }
      });
      for (const [k, row] of pend) {
        const np = npFromWorld(row[7], row[11]!, row[11]![23] ?? row[10]?.[7] ?? 0);
        const club = xs.has(row) ? row[16]?.[0] ?? 0 : row[0];
        const pl = pids.has(row[9]);
        const job = staffInitRecord({ np, job: row[11]![22], nation: npInit.nations[row[3]] ?? null, clubRep: club > 0 ? (g.cmClubRep?.[club] ?? null) : null,
          name: row[1] ? `${row[1]} ${row[2]}` : row[2], hasPlayer: pl }, live, cmRand(npInit.seed, row[9], 537));
        live[k] = npTemplate(np);
        // også spillere med ikke-spillerpost: de spillende trænere/assistenter (staffX, job 13/15 – addDbStaff med club 0) får hovedløkkens post
        // med klubbens omdømme (0x537f75: CA = +0x80 / 50; oraklet 14/7-01 Bristol City Mercer/Tinnion 100, Halifax Redfearn/Lee 60) – før
        // regnede addDbStaff dem igen uden klub (CA rand(100) + 1), så Englands trænerpladser var for svage (udviklingens K 0x5d4384)
        npDone.set(row[9], { np, job });
      }
      npInit.pool = live; npInit.genAt = ids.length;
    }
  }
  for (const r of rows) {
    if (progressCb && (pgN++ & 255) === 0) { const t = typeof performance !== 'undefined' ? performance.now() : 0; if (t - pgT >= 250) { pgT = t; progress('players', 0.02 + 0.09 * (pgN / rows.length)); } }
    const club = r[F.club] as number;
    if (!keepRow(r)) continue;
    // (den originale database) kun fødselsåret i databasen: dag og måned trækkes ved hvert nyt spil som originalens indlæsning
    // (sub_535a80 0x536859, cmRandomDob – egen talrække, så spillets øvrige tal ikke flytter sig)
    const rd = cm && season < 2020 ? rtOf(r[F.id] as number)?.rd : undefined;
    const dob = rd ? cmRandomDob(Number((r[F.dob] as string).slice(0, 4)), cmRand(seed, r[F.id] as number, 536)) : r[F.dob] as string;
    const age = ageOn(dob, date);
    const value = r[F.value] as number;
    const league = club ? g.clubs[club].league : '';
    const wealth = league ? rulesFor(league, 20).wealth : 0.5;
    const p = makePlayer({
      id: r[F.id] as number, first: r[F.first] as string, last: r[F.last] as string, dob, nation: r[F.nation] as number,
      club, sub: r[F.pos] as SubPos, foot: r[F.foot] as Player['foot'], height: r[F.height] as number,
      ca: rtOf(r[F.id] as number)?.ca ?? caFromValue(value, age), value, caps: r[F.caps] as number, intGoals: r[F.intGoals] as number,
      stats: { apps: r[F.apps] as number, minutes: r[F.minutes] as number, goals: r[F.goals] as number, assists: r[F.assists] as number, yellows: r[F.yellows] as number, reds: r[F.reds] as number },
      // originalens startkontrakt 0x4c7560: databasens dato som den er (trukket, hvis den mangler; +52 uger, hvis for tidlig) – cmContractEnd.ts
      contractEnd: club && cm && (cmStartGame || g.cmCmMgr === 1) ? cmContractEnd((r[F.contract] as string) || '', date, g.nations[g.leagues[g.clubs[club].league]?.nation]?.name, seed, r[F.id] as number)
        : (r[F.contract] as string) || undefined, date, seed, wealth,
    });
    // CM 01/02: originalens evner, potentiale og positioner
    const rt = rtOf(p.id);
    if (rt) {
      // originalens "Player Initialisation" (playerInit.ts, sub_535a80): PA-reglerne (−2/−1, manglende PA og de tilfældige
      // omslag i hvert nyt spil), CA over PA, og manglende egenskaber kopieret fra en lignende skabelonspiller
      const rand = makeRand(() => initRng.next());
      initRng.state = hash(seed, p.id, 91) || 1;
      // 0x5362c4: klubbens omdømmes lave byte (klub +0x80, movsx – databasens rå omdømme); 0 → rand(4) + 1, uden klub rand(2) + 1.
      // (rand(4) trækkes altid her – talrækken er spillets egen pr. spiller, og de øvrige træk i kæden står, hvor de stod)
      const repByte = club ? ((((cm?.cmRaw?.clubRep[club] ?? 0) & 0xff) << 24) >> 24) : 0;
      const lvl0 = club ? rand(4) + 1 : rand(2) + 1;
      const clubLevel = repByte || lvl0;
      // alderen i sub_535a80 (0x536804/0x536dee, staff +0x18) regnes på databasens dato 1/1 – create_game indlæser før forkørslen 1/1 → spilstarten
      // (oraklet: staff +0x18 = alder pr. 1/1). Før brugte vi alderen på spilstartsdagen, så alle født 1/1–14/7 var et år ældre i PA-grenene
      // (under 25: 1/25 ny PA; > 140: alder < rand(30)), CA mangler (|top − alder|), klubløses CA (over 32) og skabelonen (under 22).
      const ageDb = ageOn(dob, `${date.slice(0, 4)}-01-01`);
      const paSw = paSwap(rt.paRaw ?? rt.pa, rand);
      const pa = resolvePA(paSw, rt.ca, ageDb, clubLevel, rand);
      // ægte tilstand: CA mangler (0x536c72 – reserveposterne) og klubløses CA (0x536e19) før CA over PA
      let ca0 = rt.ca;
      if (cmStartGame && (rt.caRaw ?? ca0) < 1) ca0 = missingCA(pa, ageDb, clubLevel, rand);
      if (cmStartGame && !club) ca0 = freeAgentCA(ca0, p.caps, ageDb, rand);
      const ca = capCA(ca0, pa, rand);
      const stored = cm!.attrScale === 'stored';
      // positioner (sub_535a80 0x536f01): reparation, tabellen rand(182) og siderne – [GK SW D DM M AM F WB R L C]
      const pos11 = [...rt.pos, rt.side[2], rt.side[0], rt.side[1]];
      if (stored) repairPositions(pos11, rand);
      // fødderne efter positionsreparationen (sub_535a80 0x5374f4–0x537636) – før skabelonen 0x537640, som sammenligner dem (+0x30/+0x3b)
      const feet = stored ? cmFeet(rt.feet ? [rt.feet[0], rt.feet[1]] : [0, 0], pos11[9], pos11[8], rand) : undefined;
      const rec: InitRec = { ca, pos: pos11.slice(0, 8), side: [pos11[9], pos11[10], pos11[8]], attrs: rt.attrs.slice(), stored, feet: feet ?? rt.feet, fr: rt.fr };
      // sub_535a80 0x535ea4–0x536195 (før PA og skabelonen): personpostens personlige egenskaber – de manglende (0 i databasen) trækkes, og
      // Sportsmanship/Temperament flyttes efter nationens +0x76 (cmStaffInit.ts personality_535ea4). Alle CM-databaser i ægte tilstand; egen
      // talrække, så kædens øvrige træk står, hvor de stod. Determination er udfyldt, før skabelonen (0x537640) ser den.
      if (mode === 'authentic') {
        const n76 = p.nation >= 0 && g.nations[p.nation] ? cm?.cmRaw?.nation76?.[p.nation] ?? 0 : null;
        const pv = personality_535ea4(PERS_IX.map((i) => rec.attrs[i] ?? 0), n76, cmRand(seed, p.id, 0x535ea4));
        PERS_IX.forEach((i, k) => { rec.attrs[i] = pv[k]; });
      }
      fillMissing(rec, ageDb, initPool!, rand);
      const slot = poolSlot.get(p.id);
      if (slot !== undefined) poolSet(initPool!, slot, rec);
      if (rt.rep) p.cmRep = rt.rep;
      // sub_535a80 0x536270–0x536ec6: manglende omdømme udfyldes (egen talrække – spillets rng røres ikke) og Free Role (+0x1a)
      if (cm!.cmRaw && (season < 2020 || cmRawLogic)) {
        const cr = club ? cm!.cmRaw.clubRep[club] : undefined;
        // CA som spillerposten +5 står ved 0x536270 – databasens rå værdi (< 1 = mangler; 0x536c72 fylder den først bagefter): før blev de manglende
        // læst som 1 (rt.ca), så de fik rand(25) + 1 i stedet for grenen rand(di) + 1 (di af klubbens omdømmes lave byte – oftest 1)
        p.cmRepMem = fillReputation({ rep: rt.rep ?? [0, 0, 0], ca: rt.caRaw ?? rt.ca, pa: paSw, club: club ? { rep: cr ?? 0, sameNation: g.clubs[club]?.nation === p.nation } : null,
          nationRep: cm!.cmRaw.nationRep[p.nation] ?? 0, caps: p.caps }, cmRand(seed, p.id, 535));
        if (rt.fr !== undefined) p.cmFree = rt.fr;   // (dq-03) også databasens 0 (ikke sat) – spillerpost +0x1a
        // staff +0x1e (anden nationalitet) og +0x3e (kom til klubben) – arbejdstilladelsens historik (cmPermit.ts)
        if (rt.n2 !== undefined) p.cmNation2 = rt.n2;
        // (24/11) med trimmet for alle (memAll) er alle, der kommer med, i originalens hukommelse – også fx en englænder i Celtic (tc [England])
        if (cmStartGame && (rt.tm === 1 || rt.tf === 1 || memAll)) p.cmMem = 1;
        // oraklet (K8): ankomstdatoen står som databasens, dog højst 5 uger før spilstarten (9/6-2001 for 14/7: databasens senere datoer, fx 27/7,
        // klippes); klubløse får databasens indlæsningsdato (1/1) – før stod de fremtidige datoer og 1996-01-02 uændret
        // (2026/27) databasens ankomstdato står med 2001-uret – skubbes som fødsels- og kontraktdatoerne (build-cm-data.mts SHIFT)
        // (oraklet: ALLE 277 klubløse har staff +0x3e = 1/1-2001 – også dem uden dato i databasen; før fik 60 % ingen dato, så 0x7a8050's år uden
        // klub talte fra spilstarten og hukommelsens +0x3e var 0)
        if (cmStartGame && !club) p.cmJoined = `${date.slice(0, 4)}-01-01`;
        else if (rt.j) {
          // sub_535a80 0x535c96–0x535cfc: databasens 2/1-1996 (+0x40 = 1996, +0x3e = 1) hos en klub i et europæisk land (klub +0x53 → +0x71 =
          // [0x9cfa10]), hvor han ikke er EU-borger (0x53d740(staff, land)), bliver 2/1 i (indlæsningsåret − rand(2) − 1) – oraklet 14/7-01:
          // 1999-01-02/2000-01-02 (fx Turan Ali/Fenerbahçe, Ayew/Sporting); før stod 1996, så naturaliseringen 0x8c5880 11/4-02 tog dem.
          // (datoer før 1970 med klub bliver 2/1-1996 ved 0x535c70 og springer reglen over – S.date giver dem ikke)
          const cl = g.clubs[club];
          let raw = rt.j;
          if (raw === '1996-01-02' && cl && cl.nation >= 0 && g.cmNationCont?.[cl.nation] === g.cmEurope && !cmEuCitizenIn(g, p, cl.nation)) {
            const y0 = Number(date.slice(0, 4)) - (season >= 2020 ? season - 2001 : 0);   // indlæsningsdatoens år med databasens 2001-ur
            raw = `${y0 - cmRand(seed, p.id, 0x535cd7)(2) - 1}-01-02`;
          }
          // (28/11) 2026/27 klippes også (oraklet: Q. Timber 2026-07-20 → 159/2001 = spilstarten − 35 dage)
          const j = season >= 2020 ? `${Number(raw.slice(0, 4)) + season - 2001}${raw.slice(4)}` : raw;
          p.cmJoined = cmStartGame && j > addDays(date, -35) ? addDays(date, -35) : j;
        }
      }
      let attrs = rec.attrs;
      if (stored && feet) {
        // de viste værdier ved spilstart: intern → sub_538ec0 → sub_538bc0 → sub_544380 (playerInit.ts)
        const internals: number[] = [];
        attrs = shownFromStored(attrs, ca, pos11[0], feet, internals);
        // originalens interne værdier i spillerposten (Player.cmInt) – samme betingelse som cmRepMem
        if (cm!.cmRaw && (season < 2020 || cmRawLogic)) p.cmInt = internals;
        p.foot = feet[0] >= 15 && feet[1] >= 15 ? 'B' : feet[0] > feet[1] ? 'L' : 'R';
        p.feet = feet;
      }
      // de få, originalen heller ikke udfylder her (adaptability, ambition, loyalitet …), beholder den genererede værdi
      p.ca = ca; p.pa = pa; p.attrs = attrs.map((v, i) => (v > 0 ? v : p.attrs[i])); p.pos = rec.pos.slice(); p.side = rec.side.slice();
      if (extraRt[p.id]) p.training = defaultTraining(SUB_ROLE[subPos(p.pos, p.side) as SubPos]);
    }
    // den originale database: originalens egen værdiformel (evne, alder, klubbens omdømme, løn og liga – originalValue.ts)
    if (!value) {
      const lg = club ? g.leagues[g.clubs[club].league] : undefined;
      const vc = g.econ && cm ? cm.valueClub?.[club] : undefined;
      // originalens sub_4d0c60, når databasen har klubbens felter (bygget efter 9/11-2026); ellers den tilpassede kurve
      p.value = vc && rt?.rep
        ? cashRound(formulaValueGbp({ pa: p.pa, age, pos: p.pos, attrs: p.attrs, rep: rt.rep, caps: p.caps, staffId: p.id, clubId: club, vc }) / GBP)
        : g.econ && cm
        ? cashRound(originalValueGbp(p.ca, age, cm.clubRep[club] ?? 30, (r[F.wage] as number) || 0, lg ? g.nations[lg.nation]?.name : undefined, lg?.tier ?? 9, rt?.rep ?? repTriple(p.rep)) / GBP)
        : valueFromCA(p.ca, p.pa, age);
    }
    // CM 01/02: trøjenummeret fra databasen (dubletter og manglende numre ordnes efter, at trupperne er fyldt op)
    if (F.number !== undefined && (r[F.number] as number) > 0) p.number = r[F.number] as number;
    addPlayer(p);
  }

  progress('squads', 0.11);
  // Fyld trupper op
  const incoming = cmSetupLoanPlaces(g);
  const leagueLevel = new Map<string, number>();
  const clubList = Object.values(g.clubs);
  for (const l of world.leagues) {
    const cas: number[] = [];
    for (const c of clubList) {
      if (c.league !== l.id) continue;
      const sq = squad(c.id);
      if (sq.length >= 12) cas.push(median(sq.map((p) => p.ca)));
    }
    leagueLevel.set(l.id, cas.length ? median(cas) : l.tier === 2 ? 85 : 95);
  }
  for (const c of Object.values(g.clubs)) {
    // skjulte klubber (spiller ingen kampe) beholder databasens trup
    if (g.leagues[c.league]?.hidden) continue;
    const sq = squad(c.id);
    // ægte CM 01/02 med den originale database: truppen er databasens (Man Utd 48 på listen club+0xd7, ikke 50 – 0x8cd450 tæller dem mod
    // grænsen på 50, så opdigtede positionsfyld gav "not enough space" ved hvert køb); kun tynde trupper fyldes op
    if (cmStartGame && sq.length >= 22) continue;
    // (24/11) trimmet for alle (memAll): de ikke-valgte landes klubber har kun hukommelsens spillere (0x524d70) – som de skjulte klubber ingen opdigtede
    // (oraklet 14/7-01, England valgt: Italiens klubber 222 spillere); kampene stiller fyldspillerne 0x90dae0 (cmVirtual.ts)
    if ((cmStartGame || mem26) && memAll && !o.activeNations.includes(c.nation)) continue;
    const lvl = sq.length >= 12 ? median(sq.map((p) => p.ca)) : (leagueLevel.get(c.league) ?? 90) - 4;
    fillSquad(c, sq, lvl, date, seed, 22, incoming.get(c.id));
  }
  // ægte CM 01/02 (create_game 0x541e60): moderklub + B-hold højst 48 spillere tilsammen (cmBTeam.ts)
  if (cmStartGame || cmRawLogic) trimLinkedSquads(g, cm?.cmRaw?.squadOrd);
  // trøjenumre: originalens spilstart uddeler ingen – staff +0x61 → +0x4 er databasens byte uændret (0 og dubletter i samme klub bliver stående;
  // oraklet 14/7-01: 3511/3511 numre = databasens, 3010/3010 nuller = 0); i sæsonen ændres byten ikke ved klubskifte/indtag (cmNumbersOn, state.ts) –
  // menneskets kamptrup får numre via før-kampens Squad Numbers (0x474e00). Ellers (udvidet tilstand): alle i hver trup får et unikt nummer
  if (cmStartGame && !g.draft) g.cmNum = 1;
  else for (const c of Object.values(g.clubs)) ensureNumbers(c.id);
  // førstehold og reservehold (CM 01/02): de 25 bedste på førsteholdet, resten i reserverne – ægte CM 01/02: kun klubber med reservehold
  // (0x542740: ikke klubber med B-hold eller i Spanien/Tyskland/Portugal)
  for (const c of Object.values(g.clubs)) if (!g.leagues[c.league]?.hidden && hasReserveTeam(g, c.id)) splitReserves(c.id);
  setAutoNumbers(true);

  // 2001-priser: pengeniveauet pr. liga = forholdet mellem klubbernes trupværdier (top 20) i 2001-priser og i
  // nutidens priser – så TV-penge, sponsorer, præmier og billetpriser passer til spillerværdierne i hver liga
  if (g.econ) {
    const top = (vals: number[]) => vals.sort((a, b) => b - a).slice(0, 20).reduce((x, v) => x + v, 0);
    const per: Record<string, number[]> = {};
    for (const c of Object.values(g.clubs)) {
      const sq = squad(c.id);
      if (sq.length < 11) continue;
      const wealth = rulesFor(c.league, 20).wealth;
      // med originalens lønninger: forholdet mellem klubbens rigtige lønsum i 2001 og den lønsum, nutidens
      // formel ville give – så indtægterne passer til de lønninger, originalen faktisk betaler
      const paid = sq.filter((p) => dbWage.has(p.id));
      if (paid.length >= 11) {
        const real = paid.reduce((x, p) => x + dbWage.get(p.id)!, 0);
        setEconomy(null);
        const now = paid.reduce((x, p) => x + wageFor(valueFromCA(p.ca, p.pa, ageOn(p.dob, date)), wealth), 0);
        setEconomy(g.econ);
        (per[c.league] ??= []).push(real / Math.max(1, now));
        continue;
      }
      const old = top(sq.map((p) => p.value));
      setEconomy(null);
      const now = top(sq.map((p) => valueFromCA(p.ca, p.pa, ageOn(p.dob, date))));
      setEconomy(g.econ);
      (per[c.league] ??= []).push(old / Math.max(1, now));
    }
    const med = (xs: number[]) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
    for (const [l, xs] of Object.entries(per)) g.econ.leagues[l] = Math.round(med(xs) * 1000) / 1000;
    const tops = world.leagues.filter((l) => l.tier === 1 && g.econ!.leagues[l.id]).map((l) => g.econ!.leagues[l.id]);
    if (tops.length) g.econ.k = Math.round(med(tops) * 1000) / 1000;
    // indtægterne i forhold til lønningerne (originalens lønninger er sat ud fra databasen, se econ.ts)
    g.econ.income = ORIGINAL_INCOME;
    // nye kontrakter: lønformlen kalibreret til originalens egne lønninger (median af rigtig løn / formel)
    if (dbWage.size) {
      setEconomy(g.econ);
      // log(løn) = a[liga] + b·log(værdi): fælles hældning b (inden for ligaerne), niveau a pr. liga
      // [log værdi, klubomdømme, log løn] pr. liga; hældningerne b og c findes inden for ligaerne (mindste kvadrater)
      const pts: Record<string, [number, number, number][]> = {};
      for (const c of Object.values(g.clubs)) for (const p of squad(c.id)) {
        if (dbWage.has(p.id) && p.ca >= 80 && p.value > 0) (pts[c.league] ??= []).push([Math.log(Math.max(20_000, p.value)), cm?.clubRep[c.id] ?? c.rep, Math.log(dbWage.get(p.id)!)]);
      }
      let s11 = 0, s12 = 0, s22 = 0, s1y = 0, s2y = 0;
      const ok = Object.keys(pts).filter((l) => pts[l].length >= 15);
      for (const l of ok) {
        const xs = pts[l], n = xs.length;
        const m = [0, 1, 2].map((k) => xs.reduce((a, v) => a + v[k], 0) / n);
        for (const v of xs) {
          const x1 = v[0] - m[0], x2 = v[1] - m[1], y = v[2] - m[2];
          s11 += x1 * x1; s12 += x1 * x2; s22 += x2 * x2; s1y += x1 * y; s2y += x2 * y;
        }
      }
      const det = s11 * s22 - s12 * s12;
      if (ok.length && det > 0) {
        const b = Math.round(((s1y * s22 - s2y * s12) / det) * 1000) / 1000;
        const cr = Math.round(((s2y * s11 - s1y * s12) / det) * 10000) / 10000;
        const a: Record<string, number> = {}, rep: Record<string, number> = {};
        // niveauet rammer ligaens samlede lønsum (ikke snittet af logaritmerne, der ville ramme stjernerne for lavt)
        for (const l of ok) {
          const xs = pts[l];
          a[l] = Math.round(Math.log(xs.reduce((s2, v) => s2 + Math.exp(v[2]), 0) / xs.reduce((s2, v) => s2 + Math.exp(b * v[0] + cr * v[1]), 0)) * 1000) / 1000;
          rep[l] = Math.round(xs.reduce((s2, v) => s2 + v[1], 0) / xs.length);
        }
        const firsts = world.leagues.filter((l) => l.tier === 1 && a[l.id] !== undefined).map((l) => a[l.id]);
        g.econ.wageFit = { b, c: cr, a, rep, a0: firsts.length ? med(firsts) : med(Object.values(a)) };
      }
    }
    setEconomy(g.econ);
  }

  progress('economy', 0.12);
  // den kalibrerede moderne økonomi (econ26.ts): ligaernes lønkurve måles mod virkelighedens løn/omsætning, før lønningerne sættes
  if (!g.econ) {
    for (const c of Object.values(g.clubs)) {
      const sv = squad(c.id).map((p) => p.value).sort((a, b) => b - a).slice(0, 20).reduce((s, v) => s + v, 0);
      c.rep = cm?.clubRep[c.id] ?? Math.round(Math.max(5, Math.min(98, (Math.log10(Math.max(sv, 1e6)) - 6) * 30)));
      if (leagueById.get(c.league)?.tier === 2 && !world.clubRepEdited?.includes(c.id)) c.rep = Math.min(c.rep, 62);
      if (!c.seats || (c.seats < 1000 && !cmStartGame)) c.seats = Math.round(2000 + c.rep * c.rep * 6);
    }
    g.m26 = calibrateWages(g, (cid) => squad(cid).map((p) => p.value));
    setModern26(g.m26);
  }
  // Reputation og økonomi
  for (const c of Object.values(g.clubs)) {
    const sq = squad(c.id);
    const values = sq.map((p) => p.value).sort((a, b) => b - a).slice(0, 20);
    const sv = values.reduce((s, v) => s + v, 0);
    c.rep = cm?.clubRep[c.id] ?? Math.round(Math.max(5, Math.min(98, (Math.log10(Math.max(sv, 1e6)) - 6) * 30)));
    const lg = leagueById.get(c.league);
    if (lg?.tier === 2 && !world.clubRepEdited?.includes(c.id)) c.rep = Math.min(c.rep, 62);
    if (cm?.clubColors[c.id]) c.colors = cm.clubColors[c.id];
    const wealth = rulesFor(c.league, 20).wealth;
    for (const p of sq) if (p.contract) p.contract.wage = dbWage.get(p.id) ?? wageFor(p.value, wealth, c.league, c.rep);
    const wages = sq.reduce((s, p) => s + (p.contract?.wage ?? 0), 0);
    c.wageBudget = Math.round((wages * 1.08) / 1000) * 1000;
    // moderne økonomi: kassen ≈ 10 % af trupværdien + 14 ugers løn (Premier League-medianen ca. €70 mio. – Deloitte: likvide midler ca. 20 % af omsætningen)
    c.balance = g.m26 ? Math.round((sv * 0.1 + wages * 14) / 100_000) * 100_000 : Math.round((sv * 0.12 + wages * 30) / 100_000) * 100_000;
    // databaseeditoren kan sætte klubbens saldo ved start
    const bal = world.clubBalance?.[c.id];
    if (bal !== undefined) c.balance = bal;
    c.transferBudget = transferBudgetFor(sv, wealth, c.balance);
    c.youth = clampInt(4 + c.rep / 7 + (hash(c.id, 3) % 5) - 2, 1, 20);
    c.facilities = clampInt(3 + c.rep / 6 + (hash(c.id, 4) % 5) - 2, 1, 20);
    // originalens saldo og træningsanlæg (club.dat 101/127)
    const fin = cm?.clubFinance?.[c.id];
    if (g.econ && cm?.valueClub?.[c.id]) c.vc = cm.valueClub[c.id];
    if (fin && g.econ) {
      // målt i ejerens CM 01/02 (3.9.60, 13 engelske klubber 14/7-01): saldoen er databasens beløb ±8 % (spredningen
      // *estimeret*); klubber uden beløb (0) får ca. 35 ugers lønsum (Bury: £829K ved £23,5K/uge)
      const cash = fin[0] !== 0 ? fin[0] : 35 * wages * GBP;
      const noise = 0.92 + (hash(seed, c.id, 31) % 1601) / 10_000;
      if (world.clubBalance?.[c.id] === undefined) c.balance = Math.round((cash * noise) / GBP);
      if (fin[2] > 0) c.facilities = clampInt(fin[2], 1, 20);
      // (foreløbigt – cmRefreshTransferBudgets sætter originalens 0x598800, når økonomien er bygget)
      c.transferBudget = originalTransferFunds(c.balance);
    }
    // (MODERN_PARITY 4) 2026/27 i ægte tilstand: træningsanlægget +0x7f fra club.dat (world-cm.json cmRaw.clubFin) som for den originale database –
    // originalens økonomi (træningsanlæggets månedlige udgift 0x59c438, transferbudgettet 0x598800) og træningen læser det
    const fin26 = cmRawLogic && !g.draft ? cm?.cmRaw?.clubFin?.[c.id] : undefined;
    if (fin26 && fin26[2] > 0) c.facilities = clampInt(fin26[2], 1, 20);
    c.ticketPrice = fairTicketPrice(c.rep, c.league);
    // originalens spilstart beholder databasens kapacitet (oraklet 14/7-01: Lordswood 600) – kun en manglende udfyldes
    if (!c.seats || (c.seats < 1000 && !cmStartGame)) c.seats = Math.round(2000 + c.rep * c.rep * 6);
  }

  // (MODERN_PARITY pengeprincip B) 2026/27 i ægte tilstand: € → originalens £ pr. liga = databasens løn / spillets løn (cmMoney.ts)
  if (cmRawLogic) g.cmGbp = cmGbpMeasure(g, dbWageGbp);
  progress('staff', 0.12);
  // (hukommelse, iPhone 22/11) staben før løkken pr. klub (id-orden) – createClubStaff skal kun se dem og sine egne nye (id'erne fra g.nextId.staff)
  const preStaff = new Map<number, Staff[]>();
  for (const s of Object.values(g.staff)) { const l = preStaff.get(s.club); if (l) l.push(s); else preStaff.set(s.club, [s]); }
  for (const c of Object.values(g.clubs)) createClubStaff(c, world, seed, date, dbStaff.get(c.id) ?? [], preStaff.get(c.id) ?? []);
  // 0x527240's navne (+4 0x539c60, +8 0x53a1b0 med CRT'en efter 0x90d0a0's srand(frø) + 2 træk): løkke 1 trænerne (+0x19f), 2 spejderne (+0x1b3),
  // 3 fysioterapeuterne (+0x1cf), hver gang alle klubberne i tabellens rækkefølge – navnene sættes her bagefter (spillets egne træk er uændrede)
  if (gen527.length && cm?.cmRaw?.names539) {
    const ctx: NameCtx = { ...cm.cmRaw.names539, lang: g.nations.map((n) => n.lang?.[0] ?? 0), natByName: new Map(g.nations.map((n, i) => [n.name, i])) };
    const crt = crtAfterRngInit(seed);
    const LOOP: Partial<Record<StaffRole, number>> = { coach: 0, scout: 1, physio: 2 };
    for (const st of gen527.slice().sort((a, b) => LOOP[a.role]! - LOOP[b.role]!)) {
      st.first = firstName0x539c60(crt, ctx, st.nation);
      st.last = secondName0x53a1b0(crt, ctx, st.nation);
    }
  }
  // 0x527240's poster er puljens (0x527a85: personposten med en tom ikke-spillerpost +0x69), så spilstartens sub_535a80 (0x828894, efter
  // indlæsningen 0x524d70) behandler dem som databasens stab: CA = klubbens omdømme / 50, PA, egenskaberne af skabelonen, jobreglerne og de 8 interne
  // (staffInitRecord/staffConvert), omdømmerne 0x537d59 (tomme → 0,35 · klubbens omdømme over 5750, ellers 1 – initStaffRep) og de skjulte
  // egenskaber 0x535ea4. Oraklet 14/7-01: Burnley (5000) Cliff Roberts CA 100, omd. 1/1/1; Arsenal (9000) Scott Warner CA 180, omd. 3150.
  // Før havde de ingen post (np = NULL) og var aldrig stabsmål – oraklets spejdermål 14/7–15/9 er 20 % af dem
  const npGen = npInit ?? npLogic;
  if (npGen) for (const [gi, st] of gen527.entries()) {
    const np = npFromWorld(0, new Array(24).fill(0), 0);
    const clubRep = st.club ? (g.cmClubRep?.[st.club] ?? null) : null;
    const job = staffInitRecord({ np, job: st.role === 'coach' ? 8 : st.role === 'scout' ? 9 : 10, nation: npGen.nations[st.nation] ?? null, clubRep,
      name: st.first ? `${st.first} ${st.last}` : st.last, hasPlayer: false }, npGen.pool, cmRand(npGen.seed, st.id, 0x527a85));
    // 0x527240's poster ligger efter databasens i staff-tabellen (npInit.genAt) – også de er levende skabeloner for de senere
    if (npInit?.genAt !== undefined && npInit.genAt + gi < npInit.pool.length) npInit.pool[npInit.genAt + gi] = npTemplate(np);
    staffConvert(np, job);
    st.ca = np.ca; st.cmPa = np.pa; st.cmNp = [...np.a, np.f43];
    st.cmRep = initStaffRep([0, 0, 0], clubRep !== null ? [clubRep, g.clubs[st.club]?.nation ?? -1] : null, st.nation);
    const n76 = st.nation >= 0 && g.nations[st.nation] ? g.cmNation76?.[st.nation] ?? 0 : null;
    st.cmHid = [...personality_535ea4([0, 0, 0, 0, 0, 0, 0, 0], n76, cmRand(seed, st.id, 0x535ea4)), 0];
  }
  gen527 = [];
  // ledige stabsfolk fra databasen (CA 100+): rollen efter deres bedste egenskab
  for (const row of dbStaff.get(0) ?? []) {
    const [, , , , , , a] = row;
    const role: StaffRole = a[3] >= 12 && a[3] >= Math.max(a[0], a[1], a[2]) ? 'physio' : a[1] + a[2] > 2 * a[0] + 2 ? 'scout' : 'coach';
    const s = addDbStaff(row, 0, role, date, seed);
    // personpostens jobkode +0x3d (staff[11][22] = databasens job): en ledig beholder sit job i hukommelsen (0x68f130 rører kun +0x3d = 0) –
    // oraklets gemte spil 15/7-2001: Billy Davies/Ron Newman 5, Kit Carson/John Dungworth 9 uden klub
    if (npInit && row[11]) s.cmDbJob = ldJob(row[11][22] ?? 0);
    else if (npLogic?.bx && npLogic.np[row[9]]) s.cmDbJob = ldJob(npLogic.np[row[9]][22] ?? 0);
  }
  // Staff Search (0x7afa70 tager alle personer med ikke-spillerpost i hukommelsen): de øvrige ikke-spillere, som originalens 0x524d70 beholder
  // med de valgte lande – formænd, direktører, stab i klubber uden for spillet, ledige … Kun til søgningen og profilen (cmExtra): de er ikke en
  // del af spillets stab (club = 0, ingen løn i klubberne); jobbet og klubben står i cmJob/cmClub.
  if (staffLogic) g.cmStaffMem = true;
  if (memSel && cm?.staffX) {
    g.cmStaffMem = true;
    g.cmClubNames = {};
    const ROLE: Record<number, StaffRole> = { 5: 'manager', 12: 'manager', 6: 'assistant', 13: 'assistant', 7: 'coach', 8: 'coach', 14: 'coach', 15: 'coach', 9: 'scout', 10: 'physio' };
    for (const row of cm.staffX) {
      if (!memOf(row) || clubX.has(row)) continue;
      const s = addDbStaff(row, 0, ROLE[ldJob(row[5])] ?? 'coach', date, seed);
      const club = row[16]?.[0] ?? -1;
      s.cmExtra = true;
      // uden klub viser originalen "Unemployed" (jobbet følger klubben – *antaget* efter Terzi/Ferguson i ejerens billede)
      s.cmJob = club >= 0 ? ldJob(row[5]) : 0;
      // 0x4cb990 læser jobkoden +0x3d – databasens job, også uden klub (en ledig fysioterapeut kan ansættes som fysioterapeut)
      s.cmDbJob = ldJob(row[5]);
      s.cmMem = true;
      s.wage = 0;
      if (club >= 0 && row[5]) {
        s.cmClub = club;
        if (!g.clubs[club] && cm.clubNames?.[club]) g.cmClubNames[club] = cm.clubNames[club];
        // staff +0x3e: med en klub i hukommelsen databasens dato, højst spilstarten − 5 uger (som addDbStaff for stabens folk – oraklet pre-194:
        // fx staff 164/315/824 2/1-1996, ikke 1/1-2001), så 0x7c0174's år i klubben tæller
        if (row[13]) s.cmJoined = row[13] > addDays(date, -35) ? addDays(date, -35) : row[13];
      }
    }
  }
  // (30/11) klubbernes trænerpladser +0xd3/+0x19f (cmCoachSlots.ts) – med stabens hukommelse (spillende trænere/assistenter er cmExtra-personer)
  if (memSel) initCoachSlots(g, cm?.cmRaw?.slots);
  npDone.clear(); npInit = null; npLogic = null; memSel = null; memFlags = null; extraSlots = new Map();
  const natDbGame = natDb; natDb = null;
  // (den originale database) turneringernes tidligere vindere fra club_comp_history.dat – "<turnering> History" → Winners
  if (cm?.compHist && season < 2020) {
    g.cmCompHist = cm.compHist;
    for (const rows of Object.values(cm.compHist)) for (const [, a, b] of rows) for (const c of [a, b]) {
      if (c >= 0 && !g.clubs[c] && cm.clubNames?.[c]) (g.cmClubNames ??= {})[c] = cm.clubNames[c];
    }
  }
  // (20/11, Bosman 0.7.2-tjeklisten punkt 4) 2026/27 i ægte tilstand (nye spil): databasens tidligere vindere på samme måde – world-cm.json
  // compHist (årene i spillets ur) og navnene på klubberne uden for spillet (histNames)
  const rawHist = cmRawLogic ? cm!.cmRaw!.compHist : undefined;
  if (rawHist) {
    g.cmCompHist = rawHist;
    const names = cm!.cmRaw!.histNames ?? {};
    for (const rows of Object.values(rawHist)) for (const [, a, b] of rows) for (const c of [a, b]) {
      if (c >= 0 && !g.clubs[c] && names[c]) (g.cmClubNames ??= {})[c] = names[c];
    }
  }
  for (let i = 0; i < 160; i++) {
    const r = new Rng(hash(seed, 5000 + i));
    const nation = rng.pick(o.activeNations.length ? o.activeNations : [0]);
    const [first, last] = randomName(names, nation, r);
    const role: StaffRole = (['coach', 'coach', 'scout', 'physio', 'assistant', 'manager'] as StaffRole[])[i % 6];
    const s = makeStaff({ id: g.nextId.staff++, first, last, nation, club: 0, role, level: r.int(15, 70), date, seed });
    g.staff[s.id] = s;
  }

  progress('comps', 0.16);
  // (19/11) ligaernes kampprogram som originalens League::create_fixtures 0x6835c0 (cmFixtures.ts) – alle databaser og tilstande
  g.cmPairs = true;
  // (20/11) originalens reservekampe for de spilbare klubber (cmReserveMatches.ts – FIXTURE_MANAGER 0x5aaf00/0x7e6380) – alle databaser og tilstande
  cmRsvNewGame(g);
  // (21/11) ønskelisterne har fra start originalens del af klubskiftet 0x8c9720 (cmSlMoved) – save.ts repairOldMarket er for ældre spil
  g.cmSlFix = 1;
  // Turneringer for aktive nationer
  // (22/11) create_game opretter kampene på databasens dato (1/1) – FIXTURE_MANAGER's "i dag" (cmCalendar.ts' sammenstødsregel, g.cmClash)
  cmWithCalToday(`${season}-01-01`, () => setupSeasonComps(season, {}));
  // (16/11) sæsonskiftet pr. land (cmSeason.ts): de spilbare lande med egen sæsondag (Norge, Sverige, Japan …) starter i spillets første år
  if (cmSeasonOn(g)) for (const n of g.activeNations) if (!cmMainNation(g, n)) (g.cmNatSeason ??= {})[n] = season;
  // create_game 0x82992b: klubbernes manglende omdømme, tilskuertal og træningsanlæg (cmFinance.ts – kun den originale database i ægte tilstand)
  if (cm) cmClubDataFill_829960(g, cm, seed);
  // originalens bestyrelse: init_club_board_records 0x68f130 på databasens dato (cmBoardGame.ts – kun den originale database i ægte tilstand)
  // formændenes præferencepost (0x547810/0x547840 i 0x697c40 §15 og 0x69d1b0)
  if (cm?.cmRaw?.chairPrefs) g.cmChairPrefs = { ...cm.cmRaw.chairPrefs };
  cmBoardInit(g, cm?.cmRaw?.chairBoard, cm?.cmRaw?.nationBoard, natDbGame ?? undefined, cm ? (c) => cmDbBalanceGbp(g, cm, c) : undefined);
  // formændenes navne (0x6a1190's brødtekster) – kun med bestyrelsens poster
  if (g.cmBoard && cm?.cmRaw?.chairName) g.cmChairName = { ...cm.cmRaw.chairName };
  if (g.cmBoard && cm?.cmRaw?.chairId) g.cmChairId = { ...cm.cmRaw.chairId };
  // (6/12) hjemve-/tilpasningsklagerne 0x5ce2d0 0x5d304e (cmHomesick.ts) – nye spil med nationernes +0x75/+0x71 (bestyrelsens data); gemte spil uændrede
  if (!g.draft && g.cmNationBoard?.length && g.cmNationCont?.length) g.cmHomesick = 1;
  // (6/12) klub i krise 0x59c212 (cmFinCrisis.ts: +0x45 0x400000 og nyheden 0x74ae60) – nye spil; gemte spil uændrede
  // (6/12) computerklubbernes bøder: for sent til træning 0x5d6aa0/0x41a360 og dårlig form 0x5d3786/0x41add0 (cmLate.ts) – nye spil
  if (!g.draft) g.cmLate = 1;
  // (6/12) 0x5ce2d0: "vil til udlandet" 0x5d20d5 (+0x45 0x100) og klagernes aftagen 0x5d2d9f (cmPlayerData.ts) – nye spil; gemte spil uændrede
  if (!g.draft) g.cmGrievDecay = 1;
  // (7/12) 0x5ce2d0 0x5d11aa: spiller uden trupstatus mister +0x44 −20 pr. dag efter managerens ankomst + ventetid – nye spil (2 = også
  // menneskets klub med nyheden 0xbc1 0x4d9840; 1 = kun computerklubber, spil fra v0.48.37)
  if (!g.draft) g.cmSquadSt0 = 2;
  if (!g.draft) g.cmFinCrisis = 1;
  // (6/12) holdkammeraternes reaktion på et klubskifte 0x758200 (cmSaleUpset.ts: +0x45 0x20000000/0x40000000/0x80000000) – nye spil
  if (!g.draft) g.cmSaleUpset = 1;
  // (7/12) 0x5ce2d0: holdkammerat-klagernes aftagen 0x5cf6dc (+0x45 0x40000000/0x20000000/0x80000000) og hjemvens 0x5d24b3 (0x20000) – nye spil
  if (!g.draft) g.cmFlagDecay = 1;
  // (7/12) sæsonskiftets tilskuersnit 0x5d6280 (club +0x73 af placeringen og hjemmekampenes tilskuere – cmCrowdSeason.ts) – nye spil
  if (!g.draft) g.cmCrowdSeason = 1;
  // (6/12) 0x758200's mediedel: bestyrelsesposten +8 og historierne 0x75b6e0/0x75cfc0 (cmStoriesGame.ts cmSaleStory) – nye spil
  if (!g.draft) g.cmSaleStory = 1;

  progress('board', 0.17);
  // Brugerens klub
  const club = g.clubs[o.clubId];
  if (o.preview) previewClub(g, club.id); else takeOverClub(club);
  // originalens konditionsmodul (cmFitness.ts): posterne, skaderne fra databasens dato og startens Fitness (kun original DB i ægte tilstand)
  // (runde 10A) sub_535a80 0x536285: spillerpostens moral +0x45 = 10 for alle databasens spillere ved spilstarten (forkørslen 0x5cc850 kører ikke
  // 0x5ce2d0's daglige moral – først fra spillets start: cmPlayerData.ts moraleDay/cmSquadMoraleDaily)
  // (MODERN_PARITY 8) nye 2026/27-spil i ægte tilstand: originalens forhold, medier, rygter, moral og nyhedsomfang (cmMediaOn) – også startens moral
  if (cmRawLogic && !g.draft) g.cmMedia = 1;
  // (medieporten trin 5f) mediets historier (cmStories.ts) – fra 5/12 standard i nye spil med originalens medier (alle databaser, som cmMedia);
  // gemte spil uden feltet er uændrede. Game Options → Settings kan slå dem fra (g.cmStories = 0, CM Reborns egen kontakt)
  if (o.cmStories !== false && !o.preview && !g.draft && cmMediaOn(g)) { g.cmStories = 1; g.cmMediaLog = []; }
  if (cmMediaOn(g)) for (const p of Object.values(g.players)) if (!p.regen) p.morale = 10;
  // forholdene staff+0x65 og club +0x9b..+0xaf fra databasen (cmRelations.ts – ikke-indlæste id'er bliver 0)
  if (cm?.cmRaw && (season < 2020 || cmRawLogic)) cmRelNewGame(g, cm.cmRaw.prefs, cm.cmRaw.clubPrefs);
  // Flere forskellige trin står på 17 % i UI'et. Skeln i fejlloggen,
  // især før arbejdere skifter: selve fitness starter først i næste fase.
  progress('fitness', 0.17, 'finance');
  // create_game 0x828110 FØR forkørslen 0x5cc850 (0x829fd9): FinanceTable 0x59a370 (0x82976f – init_for_club 0x5961d0), kontrakterne 0x4c7560
  // (0x829809 – startkontrakterne 0x85e960) og refresh_all_wage_bills 0x59cf50 (0x829852). Forkørslens kampe (Intertoto, CL's 1. kvalifikationsrunde)
  // bogfører derfor kampindtægterne 0x59a5d0 og bonusserne 0x4ca6d0 (FinanceTable::daily_update 0x59b9c0 selv bogfører intet før [0xdd6ec8]).
  // Før 19/11 kom de tre efter forkørslen, så de kampe gav hverken gate/tv eller bonusser, og ugens lønsum blev regnet uden stabens løn.
  // originalens økonomi (cmFinance.ts): Finance::init_for_club 0x5961d0 – CM-database i ægte tilstand (den originale database og,
  // MODERN_PARITY 4, nye 2026/27-spil med world-cm.json's club.dat-økonomi)
  if (cm) { g.cmFinStartYear = season; cmFinanceNewGame(g, cm, seed); }
  if (g.cmVans && !g.comps['VT-60']) setupCmVans(season);
  // originalens startkontrakter 0x85e960 (cmContractInit.ts): bonusser, klausuler og deltid – kun den originale database i ægte tilstand
  // staben: 0x4c7560's startkontrakter – managerne ingen, de andre databasens løn eller −1 (cmWageGame.ts)
  // 0x524d70/0x527240's numre i hukommelsen (staff +0 / [0xae2364] i lønnen 0x864550/0x862720 og dermed bonusserne 0x85f12d)
  if (cm) cmMemNumber(g);
  // originalens sprogtabel ved spilstarten (PlayerStats 0x7bfd50 – cmLanguage.ts, alle personer efter deres nummer i hukommelsen): kontraktens
  // +0x4f lave nibble regnes af den
  if (cm?.cmRaw && (season < 2020 || cmRawLogic)) { const hist = new Set(cm.cmRaw.hist ?? []); g.cmLangTab = buildLangTable(g, (p) => rtOf(p.id)?.lg, (s) => s.cmId !== undefined && hist.has(s.cmId)); }
  progress('fitness', 0.17, 'contracts');
  cmStaffWagePrepare(g, staffDbWage);
  staffDbWage.clear();
  const unsetWages = cm ? cmContractsNewGame(g, dbWageGbp, seed).unset : new Set<number>();
  // ugens lønsum ved start (0x59cf50 efter kontrakterne): kontrakterne med løn −1 tæller med standardlønnen 0x864550 (0x598370)
  progress('fitness', 0.17, 'wages');
  cmFinanceWageBills(g, unsetWages.size ? cmStandardWages(g, [...unsetWages].map((id) => g.players[id]).filter((p) => !!p?.contract), unsetWages) : undefined);
  // PLAYER_REGEN's første pensioneringsliste 0x7a58f0 ved indlæsningen – før forkørslen (cmRetire.ts)
  if (!g.draft && cmLogic(g)) progress('fitness', 0.17, 'retire');
  cmRetireInit(g);
  // officials-managerens konstruktør 0x79b580 → 0x79bf60: dommerpuljerne pr. land og turnering (cmOfficials.ts – egne talrækker)
  if (g.officials?.length) {
    progress('fitness', 0.17, 'officials');
    g.cmRefs = buildCmOfficials(g, { names539: cm?.cmRaw?.names539 }) ?? undefined;
  }
  return { o, season, cmRawLogic, unsetWages: [...unsetWages] };
}

export function createGamePhase(phase: NewGamePhase, ctx: NewGameCtx): void {
  const g = gs(), o = ctx.o, season = ctx.season, cmRawLogic = ctx.cmRawLogic;
  // (27/11) trinene, der i browseren starter i en ny arbejder (ui/startGame.ts newGameStages – 'rest' kører i ønskelisternes sidste), ser spillet uden
  // gennemløbet fra det forrige trin (cmWageGame.ts scanOf): ét forløb (createGame) = trinene i browseren, bit for bit
  if (phase !== 'rest') resetScan(g);
  if (phase === 'fitness') {
  progress('fitness', 0.17);
  PRERUN_PROGRESS.cb = (f) => progress('fitness', 0.17 + 0.19 * f);
  // (26/11, 2 GB-telefoner) den midlertidige verden til Select Team: posterne på databasens dato uden forkørslen 0x5cc850 – den viser databasens
  // klubber før create_game (forkørslen, trupplanen og ønskelisterne kører først i det rigtige spil efter klubvalget)
  try { cmFitNewGame(g, !!o.preview); } finally { PRERUN_PROGRESS.cb = undefined; }
  // originalens arbejdstilladelses-historik (0x8c6e60 – cmPermit.ts)
  cmPermitNewGame(g);
  return;
  }
  if (phase === 'plan') {
  // computerens trupplan 0x83a1b0 → 0x83cb40 for alle klubber: trupstatus, lejeliste, +0x3d/+0x3e/+0x3f (cmSquadPlanGame.ts)
  progress('plan', 0.38);
  SQUADPLAN_PROGRESS.cb = (f) => progress('plan', 0.38 + 0.2 * f);
  // (26/11) ikke i den midlertidige verden til Select Team (se 'fitness')
  if (!o.preview) try { cmSquadPlanStart(g); } finally { SQUADPLAN_PROGRESS.cb = undefined; }
  // 0x83a1b0 efter trupplanen: lønnen for kontrakterne uden løn (0x862720 – cmWageGame.ts)
  cmWageFillNewGame(g, new Set(ctx.unsetWages));
  // staben: 0x83a1b0's udfyldning af lønnen −1 med 0x862720 (cmWageGame.ts)
  cmStaffWageNewGame(g);
  return;
  }
  if (phase === 'shortlists' || phase.startsWith('shortlists:')) {
  // 0x83a1b0's slutning: positionslisterne 0x83a780 og budgettets fordeling/målene 0x83b6e0 for alle klubber (cmShortlistGame.ts)
  // (nyt spil-forløbets midlertidige verden: ikke – den bruges kun til Select Team, og spillet bygges igen ved Take Control)
  if (!o.preview) {
    const pm = /^shortlists:(\d+)\/(\d+)$/.exec(phase);
    if (!pm || pm[1] === '0') progress('shortlists', 0.59);
    SL_START_PROGRESS.cb = (f) => progress('shortlists', 0.59 + 0.36 * f);
    try {
      if (!pm) cmShortlistStart(g);
      else { const r = cmShortlistStartPart(g, +pm[1], +pm[2], ctx.sl ?? null); ctx.sl = r.resume; }
    } finally { SL_START_PROGRESS.cb = undefined; }
  }
  return;
  }
  const club = g.clubs[o.clubId];
  // 0x5ccc9c: player_setup.cfg 0x7a30c0 efter 0x83a1b0 – lejeaftalerne (0x8bf400) og skaderne, så 0x5cccaa: Injury::init_squad_fitness 0x62a920
  // (cmFitnessGame.ts). Trupplanen ovenfor har læst konditionen (0x62c680 op til startdagen – helede skader er slut) før startens skader.
  cmSetupLoans(g);
  cmFitSetupDay(g);
  // startdagens CONTRACT_MANAGER::daily_update 0x4c7ac0 (originalen kører den også på [0xdd6ec8] – cmContractManager.ts)
  cmContractManagerDay(g);
  // Setup 0x82cd83: FIFA's nye transfersystem – et spil, der starter efter 31/8-2001, får nyheden og [0xa83608] = 5 fra start (cmTransferRules.ts)
  g.cmFifa = 0;
  cmTransferRulesDay(g);
  // spillernes værdi = originalens +0x52 (0x4d0c60 – cmValueGame.ts)
  cmValuesApply(g);
  // Transfer Funds = Finance::get_transfer_budget 0x598800 for alle klubber (cmBudget.ts) – erstatter skønnet originalTransferFunds
  cmRefreshTransferBudgets(g);
  progress('scouting', 0.95);
  // (MODERN_PARITY 9+10) 2026/27 i ægte tilstand: originalens kendskab 0x5aff00 og SCOUT_MANAGER (cmScoutLogic) samt karantæner/appel og bøder
  // (discipline.cpp/Fine.cpp – cmDiscLogic) for nye spil; den originale database har dem altid (cmActive)
  if (cmRawLogic && cmLogic(g) && !cmActive(g) && !g.draft) { g.cmScoutStart = g.date; g.cmDiscStart = g.date; }
  initKnowledge();
  monthlyDevelopment();
  if (o.challenge) {
    const ch = CHALLENGES.find((c) => c.id === o.challenge);
    if (ch) {
      g.challenge = { id: ch.id, deadlineSeason: season + ch.seasons - 1, club: o.clubId };
      ch.setup?.(g, o.clubId);
    }
  }
  initReleaseClauses();
  refreshShortlists();
  startScoreSeason();
  addNews({ cat: 'general', key: 'news.welcome', params: { manager: o.managerName, club: club.name } });
  g.manager.onboard = {};
  if (!cmMarketOn(g) && windowOpen()) addNews({ cat: 'transfer', key: 'window.opened', params: { date: windowLastDay() ?? g.date } });
  // sponsorvalget findes ikke i ægte CM 01/02
  if (legacyExtended(g)) addNews({ cat: 'finance', key: 'sponsor.offers', params: {} });
  // ægte CM 01/02 starter med tre nyheder (målt i originalen): ansættelsen, bestyrelsens mål og kampprogrammet
  if (origLogic(g)) {
    const board = g.news.filter((n) => n.key.startsWith('board.exp.') || n.key === 'board.cm');
    g.news = [];
    // 0x6a3060: "Man Utd appoint m m as manager" / "Manchester United have appointed m m as manager." (ingen forrige klub)
    if (cmBoardOn(g)) addNews({ cat: 'general', key: 'news.cmAppoint', params: { club: club.short, manager: o.managerName, full: club.name, prev: '', body: appointBody(club.name, o.managerName, '') }, link: { kind: 'club', id: club.id } });
    else addNews({ cat: 'general', key: 'news.managerHired', params: { club: club.short, manager: o.managerName }, link: { kind: 'club', id: club.id } });
    for (const b of board) g.news.unshift(b);
    const lg = g.leagues[club.league];
    // 0x77bc80 type 0xd: brødteksten med klubbens tre første ligakampe (modstander, hjemme/ude, dato) – pladserne 3–14
    const first3 = Object.values(g.fixtures).filter((f) => f.comp === club.league && (f.home === club.id || f.away === club.id))
      .sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id).slice(0, 3);
    const games: Record<string, number | string> = { club: club.short };
    if (first3.length === 3) first3.forEach((f, i) => { games[`o${i + 1}`] = f.home === club.id ? f.away : f.home; games[`h${i + 1}`] = f.home === club.id ? 1 : 0; games[`fd${i + 1}`] = f.date; });
    if (lg) addNews({ cat: 'match', key: 'comp.fixturesOut', params: { season: `${season}/${String(season + 1).slice(2)}`, comp: lg.name, ...games }, link: { kind: 'comp', id: club.league } });
  }
  rebuildIndexes();
  progress('done', 0.97);
  initialTransferList();
  // runde 8: originalens kampmotor (gittermotoren) som standard i ægte tilstand med en CM-database (cmLogic – 2026/27 fra 17/11) – én konstant (liveSim.ts)
  if (GRID_ENGINE_DEFAULT && cmLogic(g)) g.options.engine = 'original';
  // (runde 10C) forkørslen: de europæiske kampe før startdatoen (sim.ts registrerer krogen)
  // (26/11) den midlertidige verden til Select Team: ingen kampe før start (forkørslen kører kun i det rigtige spil – se 'fitness')
  if (o.preview) return;
  compHooks.euroCatchUp?.(g);
  // (16/11) forkørslen 0x5cc850 spiller alle turneringers kampe fra databasens dato til starten – ligaer og pokaler, der begyndte før startdatoen
  // (Norge/Sverige/Japan/USA/Rusland fra marts–april, Brasiliens pokal): (3/12) spilles dag for dag i forkørslen (competitions.ts – trinnet
  // 'matches'); her kun resten på én gang (sim.ts playOverdue – nyt spil uden forkørslen, fx draft)
  // (arbejderen ui/newGameWorker.ts har ikke sim.ts' kroge – så tager continueGame dem: g.cmOverdue)
  if (cmSeasonOn(g)) { if (compHooks.playOverdue) cmPlayStartOverdue(g); else g.cmOverdue = true; }
}

/** `only` (16/11, sæsonskiftet pr. land – cmSeason.ts): kun disse lande; `euro` = Europas turneringer (hovedskiftet); `keepCups` = lande, hvis pokal
 *  stadig har kampe forude (den hører til den nye sæson); pokalens år = det første, hvis første kamp ikke ligger i fortiden */
/** (16/11) kampene før startdatoen (createGame/continueGame) */
export function cmPlayStartOverdue(g: GameState): void {
  delete g.cmOverdue;
  // landenes pokaler, der begynder før starten (Norge), trækkes og spilles dag for dag som i forkørslen (competitions.ts cmNatCupPrerun)
  cmNatCupPrerun(g, g.date);
  compHooks.playOverdue?.(Object.values(g.comps).filter((c) => c.nation >= 0).map((c) => c.id), g.date);
}

export function setupSeasonComps(season: number, prevTables: Record<string, number[]>, cupWinners: Record<number, number> = {},
  only?: { nations: Set<number>; euro: boolean; keepCups: Set<number> }) {
  const g = gs();
  const active = only ? only.nations : new Set(g.activeNations);
  // sidste sæsons pokalfinalister (til supercuppen – setupCup nedenfor overskriver pokalen)
  const prevRunner: Record<number, number> = {};
  for (const c of Object.values(g.comps)) if (c.id.startsWith('CUP-') && c.meta?.runnerUp) prevRunner[c.nation] = c.meta.runnerUp as number;
  const byLeague = new Map<string, number[]>();
  for (const c of Object.values(g.clubs)) {
    if (!byLeague.has(c.league)) byLeague.set(c.league, []);
    byLeague.get(c.league)!.push(c.id);
  }
  const leaguesMeta = new Map(Object.entries(g.leagues).filter(([id]) => byLeague.has(id)));
  for (const [id, m] of leaguesMeta) {
    if (!active.has(m.nation) || m.hidden) continue;
    setupLeague(id, m.name, m.nation, m.tier, byLeague.get(id)!, season);
  }
  for (const nation of active) {
    const leagues = [...leaguesMeta.entries()].filter(([, m]) => m.nation === nation && !m.hidden).map(([id]) => id);
    const cupName = leagues.map((l) => LEAGUE_RULES[l]?.cup).find(Boolean);
    const clubs = leagues.flatMap((l) => byLeague.get(l) ?? []);
    if (only?.keepCups.has(nation)) continue;
    const year = only ? [season - 1, season, season + 1].find((y) => cupFirstDate(nation, clubs.length, y) >= g.date) ?? season : season;
    if (clubs.length >= 8) setupCup(nation, cupName ?? `${g.nations[nation].name} Cup`, clubs, year);
  }
  // (runde 10C) den originale database i ægte tilstand: Champions League, UEFA Cup og Super Cup i originalens 2001/02-format (cmEurope.ts)
  if (cmEuroOn(g)) {
    if (only && !only.euro) return;
    // (16/11) næste sæsons turneringer blev oprettet i juni (cmEuroNextSeason) – de bruges; ellers som før
    if (!cmEuroRestoreNext(g, season)) cmSetupEurope(season, prevTables, cupWinners);
    // (runde 10D) England: Liga Cup og Charity Shield efter originalens rundetabeller (competitions.ts / cmCups.ts)
    // England = 60 i den originale database (nation01 – 2026/27: 61)
    const eng = [...active].find((n) => nation01(n) === 60);
    if (eng !== undefined && g.comps.CM7) {
      // EngCcCup::collect_entrants 0x56ccc0: club +0x1db ≠ −1 – også Intertoto (spil med g.cmCupPort; oraklet 2001: 8 = Villa og Newcastle med)
      const inEurope = new Set([...(g.comps.CL?.clubs ?? []), ...(g.comps.UEFA?.clubs ?? []), ...(g.cmCupPort ? g.comps.UIC?.clubs ?? [] : [])]);
      setupCmLeagueCup(season, inEurope);
      // (30/11) Vans Trophy: klubbernes division +0x57 for ikke-ligaklubberne er Finance-posten (cmFinRaw) – i spilstarten først efter
      // cmFinanceNewGame nedenfor (ctor'en 0x56aa30 kører i spilstarten med databasens divisioner)
      if (g.cmFinRaw) setupCmVans(season);
      const byName = (nm: string) => Object.values(g.clubs).find((c) => c.name === nm)?.id;
      const pl = prevTables.CM7;
      // første sæson: databasens sidste mester og FA Cup-vinder (club_comp_history.dat: 2000/01 = Manchester United og Liverpool; 2026/27 fra
      // world-cm.json – turneringerne 7 og 351)
      const last = g.cmEuroDb?.last;
      const champ = pl ? pl[0] : last ? last[7]?.[1] : byName('Manchester United');
      setupCmCharity(season, champ, pl ? cupWinners[eng] : last ? last[351]?.[1] : byName('Liverpool'), pl ? pl[1] : last?.[7]?.[2]);
    }
    return;
  }
  // Supertaça de Portugal (kun den originale database i udvidet tilstand; første sæson har ingen forgænger)
  if (g.dbKind === 'cm0102' && (g.dbYear ?? season) < 2020) {
    const pt = [...active].find((n) => g.nations[n]?.name === 'Portugal');
    const lg = pt === undefined ? undefined : [...leaguesMeta.entries()].find(([, m]) => m.nation === pt && m.tier === 1 && !m.hidden)?.[0];
    if (pt !== undefined && lg && prevTables[lg]) setupSuperCup(season, pt, 'Portuguese Super Cup', prevTables[lg][0], cupWinners[pt], prevRunner[pt]);
  }
  const { cl, uefa, conf } = europeanQualifiers(prevTables, cupWinners);
  // "[klub] qualify for [turnering]"
  for (const [ids, name] of [[cl, 'Champions League'], [uefa, season >= 2009 ? 'Europa League' : 'UEFA Cup'], [conf, 'Conference League']] as const) {
    for (const c of ids) asOwner(c, () => addNews({ cat: 'match', key: 'comp.qualified', params: { club: g.clubs[c]?.name ?? '', comp: name }, link: { kind: 'club', id: c } }));
  }
  setupChampionsLeague(cl, season);
  setupUefaCup(uefa, season);
  // Conference League: ligafase med kun 6 runder
  setupUefaCup(conf, season, 'UECL', 'Conference League', 6);
}

/**
 * Transfer Funds ved start i originalen: ca. 70 % af saldoen, rundet ned til £250K (under £5M: £25K) – målt på 13 klubber
 * (Man Utd £30,6M → £21,5M, Liverpool £19,5M → £13,75M, Crewe £2,48M → £2,4M). Enkelte afviger (Newcastle får mere end
 * saldoen, Fulham og Middlesbrough mindre) – den del af formlen kender vi ikke (*estimeret*). Negativ saldo = 0.
 */
export function originalTransferFunds(balance: number): number {
  const gbp = balance * GBP;
  if (gbp <= 0) return 0;
  const step = gbp >= 5_000_000 ? 250_000 : 25_000;
  return (Math.floor((gbp * 0.7) / step) * step) / GBP;
}

/** Nyt-spil-forløbet: vis en klubs egne skærme (trup, kampe …) uden at ansætte nogen – manageren og stillingen røres ikke */
export function previewClub(g: GameState, clubId: number) {
  g.userClub = clubId;
  if (!g.tactic) g.tactic = newTactic('4-4-2');
}

export function takeOverClub(club: Club, viaJob = false) {
  const g = gs();
  const old = g.staff[club.manager];
  if (old) {
    old.club = 0;
    // 0x690890 remove_staff_from_club beholder jobkoden +0x3d (oraklets gemte spil: Arsène Wenger 5 uden klub) – kun den originale database
    if (old.cmNp && !old.cmExtra) old.cmDbJob = 5;
  }
  club.manager = -1;
  g.userClub = club.id;
  g.resTactic = undefined;                                                                 // reserveudtagelsen hører til klubben (0x8982b0(klub, 1))
  const sq = squad(club.id);
  // vælg formationen der passer bedst til truppen
  let best = newTactic('4-4-2');
  let bestScore = -1;
  for (const f of FORMATIONS) {
    const t = autoSelect(newTactic(f), sq, false);
    const score = t.lineup.reduce((s, id) => s + (g.players[id]?.ca ?? 0), 0);
    if (score > bestScore + 5) { bestScore = score; best = t; }
  }
  // ægte CM 01/02: ingen er udtaget fra start – manageren (eller assistenten, før kampen) udtager holdet; formationen passer til truppen
  // den originale database i ægte tilstand: taktikken hører til manageren (0x5fbd00) – ved spilstart forudindstillingen "4-4-2" (442_default,
  // human_manager.dat i oraklets gemte spil – tacticTable.ts cmLoadPreset), ved et jobskifte hans egen taktik uden udtagelse
  if (cmMatchOn(g)) g.tactic = viaJob && g.tactic ? dropForeignRoles({ ...g.tactic, lineup: g.tactic.lineup.map(() => 0), bench: [] }, new Set(sq.map((p) => p.id))) : cmLoadPreset(newTactic('4-4-2'), neutralPlayerInstructions);
  else g.tactic = origLogic(g) ? newTactic(best.formation) : best;
  for (const p of sq) recordDevelopment(p);
  g.board = { confidence: 65, expectation: 'mid', expectedPos: 10, warnings: 0 };
  // 0x694c80 0x69512a → TRANSFER_MANAGER::cancel_club_offers 0x8c4950: klubbens bud og buddene på dens spillere falder (cmCancelOffers.ts) – før
  // 0x84abe0's trupplan (0x695147), der læser de åbne bud
  cmHumanTakesOver(club.id);
  // den originale database i ægte tilstand: 0x826f20 → 0x69ebc0 → 0x694c80 (cmBoardGame.ts); ellers spillets egne forventninger
  if (cmBoardOn(g)) { if (!viaJob) cmBoardHumanAppoint(g, club, !!old); }
  else setBoardExpectation();
  // Funds med den nye managers omdømme (0x598800 – under createGame findes økonomien endnu ikke, og cmRefreshTransferBudgets springer over)
  cmRefreshTransferBudgets(g, [club.id]);
}

/** originalens spilstart for ikke-spillerposten (sat i createGame, mens databasens stab oprettes) */
let npInit: { pool: (NpTemplate | null)[]; nations: string[]; seed: number; sel: Set<number> | null; genAt?: number } | null = null;
/** sub_535a80's hovedløkke i staff-tabellens rækkefølge (den levende skabelonpulje): ikke-spillerposten efter staffInitRecord + jobkoden pr. person-id */
const npDone = new Map<number, { np: NpRec; job: number }>();
/** 2026/27 i ægte tilstand: ikke-spillerpostens spilstart af cmRaw.staffNp (pr. person-id) */
let npLogic: { pool: NpTemplate[]; nations: string[]; seed: number; np: Record<number, number[]>; bx?: Record<number, [number[], string, number[]]>; natOff?: number;
  /** (MODERN_PARITY 13) stabens modul: person-id, databasens løn og hukommelsen som den originale database */
  staff?: boolean } | null = null;
/** 0x524d70: de valgte lande (den originale database med staffX, eller 2026/27 med stabens modul) og (2026/27) hukommelsen pr. person-id */
let memSel: Set<number> | null = null;
/** 0x527240's genererede stab i oprettelsesrækkefølgen (navnene sættes efter klubløkken) */
let gen527: Staff[] = [];
let memFlags: Record<number, 1 | number[]> | null = null;
/** databasens trænere/spejdere/fysioterapeuter (job 8/9/10) pr. klub, der kun er i staffX (0x527240's pladser) */
let extraSlots = new Map<number, { 8: number; 9: number; 10: number }>();
/** (MODERN_PARITY 7) 2026/27: databasens landstrænere (staff +0x24/+0x28 med job 5/12) → bestyrelsens nd (cmBoardInit) */
let natDb: Record<number, [number, number]> | null = null;
/** 0x524d70: har originalen personen i hukommelsen med de valgte lande (world-rækkens [15]: 1 = altid, ellers nationerne) */
// 0x528540 (indlæsningen, 0x52d33f/0x52d349): databasens job 7 bliver assistent (job 6) – klubjobbet +0x3d og landsholdsjobbet +0x28, før
// opfyldningen 0x527240 (oraklet 14/7-01: 20 af databasens 22 job 7 i spillets klubber er klubbens assistent +0xd3; de 2 øvrige er navnefæller)
const ldJob = (j: number) => (j === 7 ? 6 : j);
// 0x528540 (0x52d371/0x52d780, indlæsningen med 3. argument 0): en ikke-spillerpost bevarer kun landsholdet (+0x24) som landstræner (+0x28 = 5);
// alle andre (assistent/træner/fysioterapeut/talentspejder …) mister landsholdet og jobbet (+0x24 = 0, +0x28 = 0). Oraklet frø 1 (fnt trim524):
// 107 job 5 beholdt, 142 andre ryddet – ingen undtagelser
const ldNat = (nc: number, j: number): [number, number] => (nc >= 0 && ldJob(j) === 5 ? [nc, 5] : [-1, 0]);
const memFlag = (row: NonNullable<CMWorld['staff']>[number]) => row[15] ?? memFlags?.[row[9]];
const memOf = (row: NonNullable<CMWorld['staff']>[number]): boolean => { const f = memFlag(row); return !!memSel && (f === 1 || (Array.isArray(f) && f.some((n) => memSel!.has(n)))); };

/** Stab fra databasen: navn, nation, alder og de egenskaber, databasen har (resten som en genereret på samme niveau) */
/** stab med databasens egen løn (K8): røres ikke af lønloftet i createClubStaff */
const dbWaged = new WeakSet<Staff>();
/** databasens ugeløn (£) pr. Staff-id – startkontrakterne 0x85e960 (cmStaffWageNewGame) */
const staffDbWage = new Map<number, number>();

function addDbStaff(row: NonNullable<CMWorld['staff']>[number], club: number, role: StaffRole, date: string, seed: number): Staff {
  const g = gs();
  const [, first, last, nation, dob, , a, ca, rep, , tac] = row;
  const s = makeStaff({ id: g.nextId.staff++, first, last, nation, club, role, level: Math.round(ca / 2), date, seed });
  const keys: (keyof Staff['attrs'])[] = ['coaching', 'judgingAbility', 'judgingPotential', 'physio', 'motivating', 'discipline', 'tactics'];
  // 1 står ofte for "ikke sat" (2026/27-opdateringen: Arteta Coaching 1) – så bruges den genererede værdi (*estimeret*)
  keys.forEach((k, i) => { if (a[i] > 1) s.attrs[k] = a[i]; });
  if (dob) s.dob = dob;
  // (den originale database) sub_535a80 0x537c47: en ikke-spiller med alder uden for 29..75 (også uden dato) får en ny fødselsdato – før gav
  // makeStaff dem 38..64 år (oraklet 14/7-01: 609 af 610 uden dato født 1940–65; fødselsår 1967+ kun med året → 1940–65)
  const fx = row[12];
  if (fx && fx.length >= 18 && !fx[17]) { const nd = cmStaffDob(fx[14], fx[15], fx[16], cmRand(seed, row[9], 0x537c47)); if (nd) s.dob = nd; }
  if (rep > 0) s.rep = Math.max(1, Math.min(100, Math.round(rep / 2)));
  if (tac?.some((v) => v > 0)) s.tac = tac.slice();
  if (ca > 0) s.ca = ca;
  // den originale database: databasens ugeløn (staff.dat +78, £) for stab med en – oraklet (K8) har den i startkontrakten (42 af 55); de øvrige får
  // originalens standardløn 0x864550 (cmWage.ts – endnu ikke koblet til stab), her spillets egen
  const dbWage = row[12]?.[11] ?? 0;
  if (npInit && club && dbWage > 0) { s.wage = Math.round(dbWage / GBP); dbWaged.add(s); staffDbWage.set(s.id, dbWage); }
  // (MODERN_PARITY 13) 2026/27: databasens ugeløn (staffBx[0][11], £) til startkontrakterne (cmStaffWagePrepare – lønnen sættes dér) og person-id'et
  else if (npLogic?.staff) { const w26 = npLogic.bx?.[row[9]]?.[0]?.[11] ?? 0; if (club && w26 > 0) staffDbWage.set(s.id, w26); s.cmId = row[9]; }
  // den originale database: kontraktens udløb som spillernes (0x4c7560 → 0x85e960 0x85ec81/0x85ed8f: personpostens +0x46; mangler den,
  // trukket 0x4c7632–0x4c776d; for tidlig +52 uger – cmContractEnd.ts). Oraklet 14/7-01: Martin Foyle/Port Vale 29/6-2002 (databasen),
  // Warwick Rimmer/Tranmere 2/6-2002 (trukket). 2026/27: staffBx[0][12..13]. Ældre world-filer uden feltet: spillets egen (makeStaff)
  const kx = npInit ? row[12] : npLogic?.staff ? npLogic.bx?.[row[9]]?.[0] : undefined;
  const ey = kx?.[13];
  if (club && ey !== undefined) {
    const ed = kx![12] ?? 0;
    const db = ey > 1900 && ey < 2100 ? new Date(Date.UTC(ey, 0, 1 + Math.max(0, ed))).toISOString().slice(0, 10) : '';
    s.expires = cmContractEnd(db, date, g.nations[g.leagues[g.clubs[club]?.league]?.nation]?.name, seed, row[9]);
  }
  // (forholdene) databasens person-id og de skjulte egenskaber +0x56..+0x5d (kun den originale database – cmRelations.ts)
  if (npInit) { s.cmId = row[9]; if (row[12]) s.cmHid = row[12].slice(2, 11); if (row[14]) s.cmNat = ldNat(row[14][0], row[14][1]); }   // [12] = [+8, +0xc, +0x56..+0x5d, +0x22] (cmBoard)
  // den originale database: ikke-spillerposten som i originalens hukommelse efter spilstarten (sub_535a80 – cmStaffInit.ts):
  // CA/PA, de manglende egenskaber (skabelonen, egen talrække pr. staff-id), navnelisten/+0x43, de 8 interne og afbalanceringen 0x539490
  const raw = row[11];
  // (2026/27: world-cm.json's staffNp; Staff Search's øvrige ikke-spillere fra world-cm-staff.json har posten i [11] som den originale database)
  const npRaw = !npInit && npLogic ? npLogic.np[row[9]] ?? (npLogic.staff ? raw : undefined) : undefined;
  const npSrc = npInit && raw ? { ...npInit, raw } : npRaw ? { ...npLogic!, raw: npRaw } : null;
  if (npSrc) {
    // +0x43 fra ikke-spillerposten ([11][23], alle job); ældre world-filer kun managerens [10][7]
    // den originale database: hovedløkkens resultat i staff-tabellens rækkefølge (npDone – den levende skabelonpulje), ellers her
    const done = npInit ? npDone.get(row[9]) : undefined;
    const np = done ? { ...done.np, a: done.np.a.slice() } : npFromWorld(ca, npSrc.raw, npSrc.raw[23] ?? tac?.[7] ?? 0);
    const name = first ? `${first} ${last}` : last;
    const job = done ? done.job : staffInitRecord({ np, job: npSrc.raw[22], nation: npSrc.nations[nation] ?? null, clubRep: club ? (g.cmClubRep?.[club] ?? null) : null, name, hasPlayer: false },
      npSrc.pool, cmRand(npSrc.seed, row[9], 537));
    staffConvert(np, job);
    s.ca = np.ca; s.cmPa = np.pa; s.cmNp = [...np.a, np.f43];
  }
  // personpost +0x1e: anden nationalitet ([14][2]; 2026/27: staffBx[2][2]) – fødselslinjen 0x874d1e
  const n2 = npInit ? row[14]?.[2] : npLogic?.bx?.[row[9]]?.[2]?.[2];
  if (n2 !== undefined && n2 >= 0 && n2 !== nation && n2 < g.nations.length) s.cmNation2 = n2;
  // ikke-spillerpostens omdømmer, de skjulte egenskaber og ankomstdatoen (sub_535a80 0x537d59 – cmBoardGame.ts)
  if (raw && row[12]) cmInitStaffRep(g, s, row);
  // (MODERN_PARITY 7) 2026/27: de samme felter fra world-cm.json (staffBx: [12], [13], [14]) – landstrænerne i natDb (ikke Staff.cmNat: landsholdene
  // følger spillets egne regler)
  else if (!npInit && npSrc && npLogic?.bx?.[row[9]]) {
    const [bx, joined, nat] = npLogic.bx[row[9]];
    const r = row.slice() as typeof row; r[12] = bx; r[13] = joined;
    cmInitStaffRep(g, s, r);
    const n = nat[0] - (npLogic.natOff ?? Infinity);
    if ((nat[1] === 5 || nat[1] === 12) && n >= 0 && n < g.nations.length && natDb) natDb[s.id] = [n, nat[1]];
    // (MODERN_PARITY §0 A) landsholdene i bestyrelsen som den originale database (0x68f130 2a – cmBoardNationalInit): personpost +0x24/+0x28,
    // og landstræneren (+0x28 = 5) i landsholdets data
    if (g.cmIntl === 1) {
      s.cmNat = ldNat(nat[0], nat[1]);
      const inf = nat[1] === 5 && n >= 0 && n < g.nations.length ? g.intl?.info?.[n] : undefined;
      if (inf) inf.coach = `${s.first} ${s.last}`.trim();
    }
  }
  // staff +0x3e for ikke-spillerne som for spillerne (oraklet 14/7-01, pre-194: alle 184 klubløse ikke-spillere 1/1-2001, med klub højst 9/6-2001 =
  // spilstarten − 5 uger – Cúper/Inter databasens 1/7 → 9/6, Zaccheroni/Lazio 28/9 → 9/6; uændret fra indlæsningen pre-0). Før stod databasens dato,
  // så 0x846920 (0x847487: managerens ankomst +0x3e mindre end 150 dage siden → kontraktens status +0x4f, ellers den fortjente 0x4ca470) regnede
  // den nye manager som gammel
  if (s.cmJoined !== undefined) s.cmJoined = !club ? `${date.slice(0, 4)}-01-01` : s.cmJoined && s.cmJoined > addDays(date, -35) ? addDays(date, -35) : s.cmJoined;
  if (memSel && memFlag(row) !== undefined) s.cmMem = memOf(row);
  g.staff[s.id] = s;
  return s;
}

/** 0x527240's fødselsdato (0x527538–0x527571, ens i alle fire løkker): år rand(26) + 1940, måned rand(11) (0-baseret → januar–november),
 *  dag rand(27) + 1 – i den rækkefølge – til 0x54a130(+0x10, dag, måned, år, −1). Oraklet 14/7-01 (frø 1, England, de 355 genererede):
 *  født 1940–65, dag i året ≤ 330 (højst 27/11). Talrækken er spillets egen (cmRand pr. staff-id): originalens pulje 0xaa2454 må ikke kopieres
 *  (docs/ORIGINAL-ENGINE-RESEARCH.md §1.3), så den enkelte dato kan ikke blive oraklets – fordelingen er. */
function dob0x527240(rand: (n: number) => number): string {
  const y = rand(26) + 1940, m = rand(11), d = rand(27) + 1;
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** `pre` = klubbens stab fra før løkken over klubberne (id-orden) */
/** 0x527240's mål pr. klub (trænere +0x19f, spejdere +0x1b3, fysioterapeuter +0x1cf) minus databasens folk kun i Staff Search (extraSlots) –
 *  null, når klubben ikke er med (uden for de valgte lande eller Englands med omdømme ≤ 500) */
function targets0x527240(g: GameState, c: Club): { coach: number; scout: number; physio: number } | null {
  const R = g.cmClubRep?.[c.id] ?? c.rep * 100;
  if (!memSel?.has(c.nation) || (g.nations[c.nation]?.name === 'England' && R <= 500)) return null;
  const target = (k: number, max: number) => Math.min(max, Math.max(1, Math.trunc(((R + 500) * k) / 10000)));
  const xs = extraSlots.get(c.id);
  return { coach: target(5, 5) - (xs?.[8] ?? 0), scout: target(7, 7) - (xs?.[9] ?? 0), physio: target(3, 3) - (xs?.[10] ?? 0) };
}
/** Antallet af 0x527240's genererede poster i hukommelsen (createClubStaff opretter dem senere): pr. klub målet minus databasens folk på pladsen
 *  (createClubStaff's have: højst 7 trænere/spejdere, 3 fysioterapeuter) */
function count0x527240(g: GameState, dbStaff: Map<number, NonNullable<CMWorld['staff']>>): { n: number; nat: Record<number, number> } {
  const ROLE: Record<number, 'coach' | 'scout' | 'physio'> = { 8: 'coach', 9: 'scout', 10: 'physio' };
  const MAX = { coach: 7, scout: 7, physio: 3 };
  let n = 0; const nat: Record<number, number> = {};
  for (const c of Object.values(g.clubs)) {
    const t = targets0x527240(g, c);
    if (!t) continue;
    const have = { coach: 0, scout: 0, physio: 0 };
    for (const row of dbStaff.get(c.id) ?? []) { const role = ROLE[ldJob(row[5])]; if (role && have[role] < MAX[role]) have[role]++; }
    const k = Math.max(0, t.coach - have.coach) + Math.max(0, t.scout - have.scout) + Math.max(0, t.physio - have.physio);
    n += k;
    if (k) nat[c.nation] = (nat[c.nation] ?? 0) + k;   // createClubStaff: de genererede har klubbens land
  }
  return { n, nat };
}
function createClubStaff(c: Club, world: WorldData, seed: number, date: string, db: NonNullable<CMWorld['staff']>, pre: Staff[]) {
  const g = gs();
  const firstId = g.nextId.staff;
  const r = new Rng(hash(seed, c.id, 99));
  // 2026/27: cheftrænerne fra CLUB_INFO_2026 (Wikipedia, nov. 2026)
  const info = world.season >= 2026 ? CLUB_INFO_2026[c.id] : undefined;
  const infoNat = info?.[2] ? world.nations.findIndex((n) => n.name === info[2]) : -1;
  // Wikipedias liste (nyere end databasen) går forud; ellers databasens manager (club.dat 207)
  const coach = (info?.[0] ? `${info[0].split(' ')[0]}|${info[0].split(' ').slice(1).join(' ')}${infoNat >= 0 ? `|${infoNat}` : ''}` : '') || world.clubs.find((x) => x[0] === c.id)?.[7] || '';
  const mk = (role: StaffRole, level: number, mem = false) => {
    let first: string, last: string, nation = c.nation;
    if (role === 'manager' && coach) {
      // databasen: "fornavn|efternavn|nation" – ellers første ord som fornavn
      const parts = coach.includes('|') ? coach.split('|') : [coach.split(' ')[0], coach.split(' ').slice(1).join(' ')];
      first = parts[1] ? parts[0].trim() : '';
      last = (parts[1] || parts[0]).trim();
      if (parts[2] !== undefined && world.nations[Number(parts[2])]) nation = Number(parts[2]);
    } else {
      [first, last] = randomName(g.names, c.nation, r);
    }
    const s = makeStaff({ id: g.nextId.staff++, first, last, nation, club: c.id, role, level, date, seed });
    // 0x527240 (database_generate_extra_non_playing_staff): kun dens genererede trænere/spejdere/fysioterapeuter er i originalens hukommelse
    // og dermed i Staff Search (gen0x527240 nedenfor) – spillets øvrige genererede stab (manager/assistent uden databasens) findes ikke dér
    if (mem) { s.cmMem = true; gen527.push(s); s.dob = dob0x527240(cmRand(seed, s.id, 0x527240)); }
    g.staff[s.id] = s;
    return s;
  };
  const lvl = c.rep;
  // databasens folk først (højst som klubbens grænser); managerens navn kommer fra Wikipedia (2026/27) eller clubs[7]
  const ROLE: Record<number, StaffRole> = { 5: 'manager', 6: 'assistant', 8: 'coach', 9: 'scout', 10: 'physio', 12: 'manager' };   // 12 = spillende manager (kun den originale database)
  const MAX: Record<StaffRole, number> = { manager: 1, assistant: 1, coach: 7, physio: 3, scout: 7 };
  const have: Record<StaffRole, number> = { manager: 0, assistant: 0, coach: 0, physio: 0, scout: 0 };
  for (const row of db.slice().sort((x, y) => y[7] - x[7])) {
    const role = ROLE[ldJob(row[5])];
    if (!role || have[role] >= MAX[role]) continue;
    // manageren: kun når det er samme person som klubbens manager (Wikipedias nyere navn går forud)
    if (role === 'manager' && (!coach || !coach.split('|').slice(0, 2).join(' ').trim().endsWith(row[2]))) continue;
    const s = addDbStaff(row, c.id, role, date, seed);
    if (role === 'manager') { c.manager = s.id; if (infoNat >= 0) s.nation = infoNat; }
    have[role]++;
  }
  if (!have.manager) { const m = mk('manager', lvl + r.int(-5, 5)); c.manager = m.id; }
  if (!have.assistant) mk('assistant', lvl - 5);
  // 0x527240 (den originale stabs hukommelse, memSel): klubberne i de valgte lande (nation +0x11c) – ikke Englands med omdømme +0x80 ≤ 500
  // (0x527334/0x527340) – fyldes op til ftol((omd + 500)·k/10000) i 1..max (0x527422/0x527725/0x527a26): trænere k = 5 (+0x19f, højst 5),
  // spejdere k = 7 (+0x1b3, højst 7), fysioterapeuter k = 3 (+0x1cf, højst 3); de nye får job 8/9/10. Ikke porteret: B-holdenes spring
  // (0x540a50) og 0x527d03's ledige managere for klubber uden manager. Ellers spillets egne tal (uden for originalens hukommelse).
  const t527 = targets0x527240(g, c);
  const gen0x527240 = !!t527;
  const coaches = t527 ? t527.coach : 2 + Math.floor(c.rep / 25);
  for (let i = have.coach; i < coaches; i++) mk('coach', lvl - 8 + r.int(-6, 6), gen0x527240);
  if (t527) { for (let i = have.physio; i < t527.physio; i++) mk('physio', lvl - 5 - 5 * i, true); }
  else {
    if (!have.physio) mk('physio', lvl - 5);
    if (c.rep > 55 && have.physio < 2) mk('physio', lvl - 10);
  }
  const scouts = t527 ? t527.scout : 1 + Math.floor(c.rep / 30);
  for (let i = have.scout; i < scouts; i++) mk('scout', lvl - 8 + r.int(-6, 6), gen0x527240);
  // stabens løn følger klubbens lønniveau: højst 20 % af spillernes lønsum (*estimeret*) – ellers kostede seks stabsfolk i en
  // lille klub lige så meget som hele truppen, og hundredvis af små klubber gik i minus i første sæson
  // (K8) databasens egne stabslønninger (oraklet har dem som de står) ligger fast; kun de genererede skaleres ned
  // (hukommelse, iPhone 22/11) klubbens stab = den fra før løkken + de nye her (id'erne firstId … – ingen andre klubbers kald rører dem) i id-orden
  // som Object.values(g.staff).filter(club) – før to Object.values pr. klub (~390 MB affald ved spilstarten)
  const mine: Staff[] = [];
  let fixed = 0;
  const own = (s: Staff | undefined) => { if (!s || s.club !== c.id) return; if (dbWaged.has(s)) fixed += s.wage; else mine.push(s); };
  for (const s of pre) own(g.staff[s.id] === s ? s : undefined);
  for (let id = firstId; id < g.nextId.staff; id++) own(g.staff[id]);
  const total = mine.reduce((x, s) => x + s.wage, 0);
  const cap = Math.max(0, squad(c.id).reduce((x, p) => x + (p.contract?.wage ?? 0), 0) * 0.2 - fixed);
  if (total > cap) for (const s of mine) s.wage = Math.max(50, Math.round((s.wage * cap) / total / 50) * 50);
}

const NEED: [SubPos, number][] = [['GK', 3], ['CB', 4], ['LB', 2], ['RB', 2], ['DM', 2], ['CM', 3], ['LW', 1], ['RW', 1], ['LM', 1], ['RM', 1], ['AM', 1], ['CF', 3]];
const ROLE_OF: Record<SubPos, Role> = { GK: 'GK', CB: 'CB', LB: 'FB', RB: 'FB', DM: 'DM', CM: 'CM', AM: 'AM', LM: 'WM', RM: 'WM', LW: 'W', RW: 'W', CF: 'ST', SS: 'ST' };

/** Generér spillere så truppen dækker alle positioner (bruges til 2. divisioner og tynde trupper) */
export function fillSquad(c: Club, sq: Player[], level: number, date: string, seed: number, min = 22, incoming = 0) {
  const g = gs();
  const have = new Map<Role, number>();
  for (const p of sq) {
    const role = naturalRole(p);
    have.set(role, (have.get(role) ?? 0) + 1);
  }
  const r = new Rng(hash(seed, c.id, 1234));
  const needed: SubPos[] = [];
  const roleNeed = new Map<Role, number>();
  for (const [sub, n] of NEED) roleNeed.set(ROLE_OF[sub], (roleNeed.get(ROLE_OF[sub]) ?? 0) + n);
  for (const [sub, n] of NEED) {
    const role = ROLE_OF[sub];
    const count = have.get(role) ?? 0;
    const want = roleNeed.get(role)!;
    if (count < want) {
      const add = Math.min(n, want - count);
      for (let i = 0; i < add; i++) needed.push(sub);
      have.set(role, count + add);
    }
  }
  let total = sq.length + needed.length;
  while (total < min) { needed.push(r.pick(['CB', 'CM', 'CF', 'DM', 'LB', 'RW'] as SubPos[])); total++; }
  // Kun ved startlån: lad ikke genererede spillere optage lånenes
  // pladser. Hold id'erne for de næste klubbers spillere stabile.
  const skip = incoming ? Math.min(needed.length, Math.max(0, total + incoming - 50)) : 0;
  needed.length -= skip;
  const wealth = rulesFor(c.league, 20).wealth;
  for (const sub of needed) {
    const nation = r.chance(0.9) ? c.nation : r.pick(Object.keys(g.names).map(Number));
    const [first, last] = randomName(g.names, nation, r);
    // Udfyldninger er opdigtede spillere. For at de ikke forveksles med rigtige stjerner (fx en
    // opfundet 3. målmand i en storklub med stjerne-CA) gøres de til unge reserve-/akademispillere
    // tydeligt under førsteholdet. Starterne kommer altid fra de rigtige spillere.
    const age = r.int(17, 23);
    const id = g.nextId.player++;
    const p = makePlayer({
      id, first, last, dob: randomDob(age, date, r), nation, club: c.id, sub, foot: r.chance(0.25) ? 'L' : 'R', height: 0,
      ca: Math.max(40, Math.round(level * 0.72) + r.int(-8, 12)), date, seed, wealth, regen: true,
    });
    addPlayer(p);
  }
  g.nextId.player += skip;
}

function emptyFinance() {
  return { gate: 0, tv: 0, prize: 0, sponsor: 0, merch: 0, transfersIn: 0, transfersOut: 0, wages: 0, other: 0 };
}

export { emptyFinance };

function median(a: number[]) {
  const s = a.slice().sort((x, y) => x - y);
  return s[Math.floor(s.length / 2)] ?? 0;
}

function clampInt(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

export type { Staff };

/** 0x52638a's reserveposter som world-rækker (se createGame) – id 8.900.000 + i */
function reserveRows(cm: CMWorld, T: CMTrim, active: number[], names: Record<number, [string[], string[]]>, seed: number, F: Record<string, number>, nf: number,
  out: Record<number, CMWorld['ratings'][number]>, g527: { n: number; nat: Record<number, number> }): WorldData['players'] {
  const sel = active.filter((n) => T.kn[n] !== undefined);
  // 0x525f84: antal = ftol(K · pct), K = [esp+0x20] = de beholdte databasepersoner + 0x527240's poster + de 16 menneskeposter (oraklet 14/7-01
  // frø 1: 8.359 + 355 + 16 = 8.730 → 174; [0xae2364] = K + antal = 8.904)
  const K = T.k0 + sel.reduce((s, n) => s + T.kn[n], 0) + g527.n + 16;
  const n = Math.trunc(K * (T.pct ?? 0.02));
  const nat0 = Object.entries(T.nat0).map(([k, v]) => [Number(k), v] as const);
  // 0x526402: nationaliteten fra en tilfældig beholdt person (rand(antal − reserver − 16) – de sidste 16 ikke med; uden nationalitet → nyt træk):
  // de altid beholdtes nationaliteter (nat0) plus de valgte landes ændring (kx – de ekstra er ikke kun landets egne)
  let natW: (readonly [number, number])[] | undefined;
  if (T.kx) {
    const w: Record<number, number> = { ...T.nat0 };
    for (const s of sel) for (const [k, v] of Object.entries(T.kx[s] ?? {})) w[Number(k)] = (w[Number(k)] ?? 0) + v;
    // 0x527240's poster står i tabellen foran reserveposterne og trækkes med (rand(antal − reserver − 16))
    for (const [k, v] of Object.entries(g527.nat)) w[Number(k)] = (w[Number(k)] ?? 0) + v;
    natW = Object.entries(w).map(([k, v]) => [Number(k), Math.max(0, v)] as const).filter(([, v]) => v > 0);
  }
  const natTot = natW?.reduce((s, [, v]) => s + v, 0) ?? 0;
  const rr = new Rng(hash(seed, 52638) || 1);
  const rows: WorldData['players'] = [];
  const nAttr = Object.values(cm.ratings)[0]?.attrs.length ?? 0;
  for (let i = 0; i < n; i++) {
    let x = rr.int(0, Math.max(0, (natW ? natTot : K) - 1)), nation = -1;
    if (natW) { for (const [s, v] of natW) { if (x < v) { nation = s; break; } x -= v; } } else {
      // ældre world-filer uden kx: de ekstra for et valgt land regnes som landets egne
      for (const s of sel) { if (x < T.kn[s]) { nation = s; break; } x -= T.kn[s]; }
      if (nation < 0) for (const [s, v] of nat0) { if (x < v) { nation = s; break; } x -= v; }
    }
    if (nation < 0) nation = sel[0] ?? active[0] ?? 0;
    const id = 8_900_000 + i;
    const [first, last] = randomName(names, nation, rr);
    const row: (string | number)[] = new Array(nf).fill(0);
    row[F.id] = id; row[F.first] = first; row[F.last] = last; row[F.nation] = nation; row[F.club] = 0; row[F.pos] = 'CM'; row[F.foot] = 'R';
    row[F.dob] = new Date(Date.UTC(1982, 0, 1 + rr.int(0, 364))).toISOString().slice(0, 10);
    if (F.contract !== undefined) row[F.contract] = '';
    rows.push(row);
    const paRaw = rr.int(0, 99) === 0 ? -2 : rr.int(0, 49) === 0 ? -1 : 0;
    out[id] = { ca: 0, pa: 1, paRaw, attrs: new Array(nAttr).fill(0), pos: [1, 1, 1, 1, 1, 1, 1, 1], side: [1, 1, 1], rep: [0, 0, 0], feet: [0, 0], tf: 1 };
  }
  return rows;
}
