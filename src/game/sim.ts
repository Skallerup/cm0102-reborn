// Spillets dag-for-dag-løkke.
import { cmTransferRulesDay } from './cmTransferRules';
import { cmBoardAfterMatch, cmBoardDaily, cmBoardOn, cmFaDisciplineAfterMatch } from './cmBoardGame';
import './cmQuickMatch';   // engine+0 (0x6b66a0) – registrerer postHooks.quick
import { cmAbandoned, cmPPAdd, cmWxDaily, cmWxFix, cmWxPostponeDay } from './cmWeather';
import { cmClubRepWeekly } from './cmClubRepWeek';
import { cmOwnStaffContractsDaily, cmStaffOffersDaily } from './cmStaff';
import { cmStaffMovesDailyGen, cmStaffNpDailyGen } from './cmStaffMove';
import { cmActive, cmGenerated, cmLogic, cmMarketOn, cmMediaOn, cmStaffOn, cmAfterMatch, clubRepMem, cmContractDailyGen, cmFlagSet, cmRand, cmSquadMoraleDaily, MORALE_OFF, withFlagCtx } from './cmPlayerData';
import { HOLIDAY_AI } from './cmHoliday';
import { cmCupTiedAfterMatch, cmIneligible, cmSquadCounts, cmSquadRule } from './cmEligibility';
import { quotaFix } from './engine/grid/pickTeam';
import { cmFitAfterMatch, cmFitDay, cmFitMatch, cmFitOn, cmFitPreMatch, setMatchSquad } from './cmFitnessGame';
import { cmNeedsPermit, cmPermitAfterMatch, cmPermitDaily, cmPermitOn } from './cmPermit';
import { cmScoutDaily, cmScoutMatch } from './cmScout';
import { cmSquadPlanDailyGen } from './cmSquadPlanGame';
import { cmDevDaily } from './cmDevelop';
import { cmClublessRepDaily } from './cmClublessRep';
import { cmRelDaily } from './cmRelations';
import { cmFineDaily } from './cmFine';
import { cmBanPreMatch, cmDiscAfterMatch, cmDiscDaily, cmDiscOn } from './cmDiscipline';
import { cmAwardsAfterMatch, cmAwardsDailyGen, cmAwOn } from './cmAwards';
import { cmRecordsDaily } from './cmMedia';
import { cmMediaLogDaily, cmRumoursDaily } from './cmRumours';
import { cmTrainSquads } from './cmTraining';
import { recordAiTactics } from './engine/grid/aiTeam';
import { promoteIfShort } from './reserves';
import { intlDayResults, intlDailyGen } from './international';
import { reservesDaily } from './reserves';
import { awolMonthly } from './rules2001';
import { squadNumbersDaily } from './squadNumbers';
import { euroRegistered, euroSquadDaily } from './euroSquad';
import { cmEuroRegDaily } from './cmEuroReg';
import { packReport } from './miniReport';
import { draftDay, draftInjuryDays, draftSeasonCheck } from './draft';
import { boardAfterMatch, boardMonthly, aiSackings, completeProjects, fillVacancies, processJobTalks, summerManagerChanges, applyForJob } from './board';
import { A } from './attributes';
import { cmDatabase, cmPlayStartOverdue } from './newgame';
import { aggregateFor, cmFaCupDay, cmVansDay, needsWinnerFn, recordResult, setupLeague, leagueRows } from './competitions';
import { t } from '../i18n';
import { addDays, ageOn, day, month, weekday, daysBetween } from './dates';
import { MatchSim, type EngineOptions, type EngineTeam } from './engine/match';
import { GRID_ENGINE_DEFAULT, getGridFactory, setGridFactory, type LiveSim } from './engine/liveSim';
import { gridFactory } from './engine/grid/adapter';
import type { Rng } from './rng';
import { pitchFor, refereeFor, weatherFor, type Pitch, type Weather } from './weather';
import { benchSize, fixtureSubRule, maxSubs, legacyExtended, origLogic } from './rules';
import { recordsAfterMatch } from './records';
import { campDaily } from './camp';
import { trialsDaily } from './trials';
import { cmTrialDaily } from './cmTrial';
import { friendliesDaily } from './friendlies';
import { cmFriendlyDay, cmFriendlyPrerunDay } from './cmFriendly';
import { achievementsAfterMatch } from './achievements';
import { storyAfterMatch } from './story';
import { addPrize, gateReceipts, januaryBudgetTopUp, monthlyIncome, snapshotFinanceMonth, sponsorWinBonus, weeklyWages } from './finance';
import { rng, Rng as RngClass, hash } from './rng';
import { addNews, fixturesOn, gs, hasGame, squad, unindexFixture } from './state';
import { cmFrCancel, FRIENDLY_COMP } from './cmFriendlyOffers';
import { counterPlan, type CounterPlan } from './aitactics';
import { autoSelect, available, lineupComplete, newTactic, slotValue, validateTactic } from './tactics';
import type { Fixture, GameState, MatchReport, MatchResultShort, NewsItem, Player, PlayerMatchLine, Tactic } from './types';
import { monthlyDevelopment, monthlyTrainingReport, monthlyValues, weeklyDevelopment } from './training';
import { DAY_AT, dayProg, dayStep, drain, IN_DAY, SLICE_STATS, type DayGen } from './dayProgress';
import { aiLoanOptions, aiPursuits, aiBidsForListed, aiBosman, aiFillSquads, aiReleaseClauses, aiRenewals, aiTransferTick, answerPendingRenewals, contractReminders, processOffers, refreshShortlistsGen, resolveAuctions, resolveSignings, weeklyTransferDigest, windowNews, respondToOffer, askingPrice, cmMonthlyInstalments, cmAppsAfterMatch, holidaySignings, cmHolidayAnswerBids } from './transfers';
import { afterAppearance } from './clauses';
import { cmBonusPaid } from './cmContractInit';
import { knowledgeAfterMatch, scoutDaily } from './scouting';
import { cmCalendarDay, cmFindNewDate, cmPlaceFixture } from './cmCalendar';
import { cmFinanceDay, cmFinOn, cmMatchIncome } from './cmFinance';
import { cmGbp } from './cmMoney';
import { fixtureCodesOf, gameCrowd } from './engine/grid/gameInputs';
import { cmEuroCatchUp, cmEuroDay, cmEuroNextSeason, cmEuroPlayDay, cmEuroGroupsDaily } from './cmEurope';
import { compHooks, finHooks, intlHooks } from './hooks';
import { cmCmOn, cmContractManagerDayGen } from './cmContractManager';
import { cmReceivershipValues, cmValuesDailyGen } from './cmValueGame';
import { cmContractsDailyGen, cmExpireOutsideDaily, cmSeasonDaily, endDueLoansDaily, freeAgentDrift, monthlyClubReps, seasonRollover, spawnDueRegensGen, youthIntake, youthPreview } from './season';
import { cmMainNation, cmSeasonForNewNation, cmSeasonOn } from './cmSeason';
import { cmRefreshTransferBudgets, cmTransferBudgetRaw, humanClubIds as cmHumanClubIds } from './cmBudget';
import { cmInMemory, cmRetireDailyGen } from './cmRetire';
import { cmShortlistOn } from './cmShortlistGame';
import { squadStrength } from './board';
import { chemistryMorale, monthlyPersonality } from './personality';
import { monthlyWill, weeklyPlayerContact } from './will';
import { recordRivalry } from './careers';
import { boardMeeting, fansAfterMatch, fansMonthly } from './fans';
import { beat } from './beat';
import { expirePress, invitePress, motivation, resolvePressPromise } from './press';
import { monthlyColumn, weeklyRumours } from './media';
import { monthlyAwards, snapshotMonth } from './awards';
import { asOwner, forEachHuman, isHumanClub, isMultiplayer, ownerOf, withHuman } from './humans';
import { cmVirtualClear, cmVirtualDrop, cmVirtualHumans, cmVirtualMatch } from './cmVirtual';
import { cmResDailyGen, cmResOn, RES_SKIP, setResMatchPlayer } from './cmReserves';
import { cmRsvDaily, cmRsvOn, cmRsvRecord, cmRsvTake, RSV_CM_ID, RSV_COMP, rsvClearSelection, rsvControlled, rsvDefaultTactic, rsvSenior, type CmRsvFixture } from './cmReserveMatches';
import { reserveExclusion, aiPickCtx } from './engine/grid/aiTeam';
import { hasReserveTeam } from './cmBTeam';
import { botsDaily, isBotClub } from './bots';
import { botsAfterMatch } from './chat';
import { recordH2H } from './h2h';
import { resolveStaffBids } from './staff';
import { rivalryAfterMatch } from './rivalry';
import { unhappyMult } from './squadStatus';
import { econIncome, modern26 } from './econ';
import { euroPrize } from './econ26';
import './cmHomesick'; // registrerer homesickHook – kun spil med g.cmHomesick
import { cmLateDaily, cmLateListDaily } from './cmLate'; // registrerer unfitHook – kun spil med g.cmLate
import './cmStoriesGame'; // (medieporten trin 5f) registrerer storyHook – kun spil med g.cmStories
import { prerunSubProgress } from './cmPrerun';

export const INJURIES: [string, number, number, number][] = [
  // nøgle, min dage, max dage, vægt
  ['bruise', 2, 6, 30], ['twisted-ankle', 5, 14, 18], ['hamstring', 10, 28, 16], ['groin', 8, 21, 10], ['calf', 7, 18, 10],
  ['knee', 14, 45, 6], ['back', 5, 14, 6], ['concussion', 7, 12, 3], ['broken-foot', 40, 80, 2], ['cruciate', 180, 270, 1], ['broken-leg', 100, 160, 1],
];

const pname = (p: Player) => `${p.first} ${p.last}`.trim();

// ---------- holdudtagelse ----------

/** 0x4ca6d0's betingelse for clean sheet-bonussen (0x4ca9b7–0x4ca9c6): pladsens positionsord (resultatet +0x154 = taktikkens +0x12d) = 1 –
 *  keeperens plads i startopstillingen – og linjen +0x22 (mål imod, MATCH_PLAYER +0xf) ≠ 0. Ja, originalen betaler kun, når keeperen har
 *  lukket mål ind (sic), og ganger med assisttallet (sic) – derfor næsten aldrig. */
function cmKeeperConceded(line: PlayerMatchLine, rep: MatchReport): boolean {
  if (line.sub || line.slot !== 0) return false;
  return (line.cmr ? line.cmr[0] : rep.stats[1 - line.team].goals) > 0;
}

export function aiTactic(clubId: number, oppId?: number, home = true, players?: Player[]): Tactic {
  const g = gs();
  const club = g.clubs[clubId];
  const m = g.staff[club.manager];
  const formation = m?.style?.formation ?? '4-4-2';
  let mentality = m?.style?.mentality ?? 2;
  let plan: CounterPlan = { team: {} };
  if (oppId !== undefined) {
    const diff = squadStrength(clubId) - squadStrength(oppId) + (home ? 3 : -3);
    if (diff > 12) mentality = Math.min(4, mentality + 1);
    else if (diff < -12) mentality = Math.max(0, mentality - 1);
    plan = counterPlan(clubId, oppId, diff, formation, mentality);
  }
  const base = newTactic(plan.formation ?? formation, mentality);
  if (mentality <= 1) base.team.counter = true;
  base.team = { ...base.team, ...plan.team };
  const t = autoSelect(base, players ?? squad(clubId));
  // roller: en kreativ midtbanespiller styrer spillet, og en stærk angriber i luften bliver target-angriber
  const xi = t.lineup.map((id) => g.players[id]).filter(Boolean);
  const slotOf = (id: number) => t.slots[t.lineup.indexOf(id)];
  const pm = xi.filter((p) => ['M', 'AM', 'DM'].includes(slotOf(p.id).pos) && slotOf(p.id).side === 'C').sort((a, b) => b.attrs[A.creativity] + b.attrs[A.passing] - a.attrs[A.creativity] - a.attrs[A.passing])[0];
  if (pm && pm.attrs[A.creativity] + pm.attrs[A.passing] >= 29) t.team.playmaker = pm.id;
  const air = (p: Player) => p.attrs[A.heading] + p.attrs[A.jumping] + p.attrs[A.strength];
  const tm = xi.filter((p) => slotOf(p.id).pos === 'ST').sort((a, b) => air(b) - air(a))[0];
  if (tm && air(tm) >= 46) { t.team.targetMan = tm.id; t.individual[t.lineup.indexOf(tm.id)] = { ...t.individual[t.lineup.indexOf(tm.id)], holdUp: true }; }
  return t;
}

/** `only`: kun disse spillere kan spille (European Squad) – taktikken gemmes så ikke */
export function userTactic(auto = false, only?: Set<number> | null, fixture?: Fixture): Tactic {
  const g = gs();
  const players = only ? squad(g.userClub).filter((p) => only.has(p.id)) : squad(g.userClub);
  if (!g.tactic) g.tactic = assistantSelect(newTactic('4-4-2'), g.userClub, players, fixture);
  let t = validateTactic(g.tactic, players);
  if (auto) t = assistantSelect(t, g.userClub, players, fixture);
  else if (!lineupComplete(t)) {
    // assistenten udfylder tomme pladser med bedste ledige spiller
    const used = new Set(t.lineup.filter(Boolean));
    const lineup = t.lineup.slice();
    lineup.forEach((id, i) => {
      if (id) return;
      const best = players.filter((p) => available(p) && !used.has(p.id)).sort((x, y) => slotValue(y, t.slots[i]) - slotValue(x, t.slots[i]))[0];
      if (best) { lineup[i] = best.id; used.add(best.id); }
    });
    const bench = t.bench.filter((id) => !used.has(id));
    if (bench.length < 3) {
      for (const p of players.filter((x) => available(x) && !used.has(x.id) && !bench.includes(x.id)).sort((x, y) => y.ca - x.ca)) {
        if (bench.length >= (fixtureSubRule(fixture)?.named ?? 5)) break;
        bench.push(p.id);
      }
    }
    t = { ...t, lineup, bench };
  }
  if (!only) g.tactic = t;
  // SB6–SB9 fra en venskabskamp kan stadig stå i taktikken. Kun kampens
  // navngivne udskiftere kommer med på holdkortet (som matchSquadIds).
  const named = fixtureSubRule(fixture)?.named ?? benchSize();
  return fixture && t.bench.length > named ? { ...t, bench: t.bench.slice(0, named) } : t;
}

/** `only`: kun disse kan spille (European Squad) – gittermotorens egen holdudtagelse (aiTeamSetup) vælger blandt `players` */
export function engineTeam(clubId: number, tactic: Tactic, only?: Set<number> | null): EngineTeam {
  const map = new Map<number, Player>();
  for (const p of squad(clubId)) if (!only || only.has(p.id)) map.set(p.id, p);
  const g = gs();
  const talk = clubId === g.userClub && g.matchTalk && g.matchTalk.fixture === g.pendingFixture ? g.matchTalk.boosts : undefined;
  return { club: clubId, tactic, players: map, morale: chemistryMorale(tactic) + motivation(clubId, g.date), talk };
}

function importance(f: Fixture): number {
  const g = gs();
  const comp = g.comps[f.comp];
  if (!comp) return 0.3;
  if (f.stage === 'F') return 1;
  if (comp.type === 'continental') return f.stage?.startsWith('G') || f.stage === 'LP' ? 0.6 : 0.85;
  if (comp.type === 'playoff') return 0.9;
  return comp.type === 'cup' ? 0.5 : 0.4;
}

/** Turneringer med VAR (videodommer): de største ligaer og de europæiske turneringer */
const VAR_LEAGUES = new Set(['GB1', 'ES1', 'IT1', 'L1', 'FR1', 'NL1', 'PO1', 'BE1', 'DK1', 'TR1', 'SC1', 'A1', 'C1', 'GR1', 'SE1', 'NO1', 'PL1', 'MLS1', 'BRA1', 'SA1', 'JAP1', 'MEX1', 'ARG1']);
function usesVar(f: Fixture): boolean {
  if (origLogic()) return false; // VAR fandtes ikke i 2001
  const c = gs().comps[f.comp];
  return !!c && (c.type === 'continental' || VAR_LEAGUES.has(c.id) || (c.type === 'cup' && (f.stage === 'F' || f.stage === 'SF')));
}

export function prepareMatch(f: Fixture, userAuto = false): { home: EngineTeam; away: EngineTeam; neutral: boolean; needsWinner?: (h: number, a: number) => boolean; importance: number; var: boolean; weather: Weather; aggregate?: { prior: [number, number]; awayGoals: boolean }; finish: number; homeAdv?: number; finSlope?: number; squash?: number; squashAtt?: number; squashDef?: number; ease?: number; cards?: number; corners?: number; countBlocked?: boolean; close?: number; closeSlope?: number; onTarget?: number; offside?: number; shotSpread?: number; oneOnOneK?: number; level?: [number, number]; openDamp?: [number, number]; rules?: 'current' | 'original'; pitch: Pitch; referee: { name: string; strict: number } } {
  // originalens fyldspillere (0x90d2f0 før kampen – cmVirtual.ts; kun den originale database i ægte tilstand): klubber med for få spillere
  cmVirtualMatch(gs(), f.home, f.away);
  // konditionsmodulet (original database, ægte tilstand): holdenes kondition og skader læses før udtagelsen (0x62c590/0x62c400)
  cmFitPreMatch(gs(), [f.home, f.away]);
  // 0x55d270/0x7e85b0: udelukket i netop denne turnering (cmDiscipline.ts – organ 0 og turneringens organ)
  cmBanPreMatch(gs(), f);
  // init_match 0x6b8042/0x6b8055: originalens vejr og bane for kampen (cmWeather.ts; kun den originale database i ægte tilstand)
  cmWxFix(gs(), f);
  // reservekampene (cmReserveMatches.ts): reservesidernes kandidater – computerens uden de 14 udelukkede (pick_team 0x6dc5b4), menneskets
  // (assistenten) kun spillerne uden for førsteholdet
  const rsv = f.comp === RSV_COMP ? [rsvCands(f.home), rsvCands(f.away)] : null;
  // (zonemotorens udtagelse tæller ikke reserverne som ledige – tactics.ts available) reservesidens kandidater er alle spilleklare
  const free = (ps: Player[]) => ps.map((p) => (p.reserves ? { ...p, reserves: undefined } : p));
  // "Control Reserve Team" (0x6db8cc → 0x6dbb80): mennesket stiller selv reservesiden op (g.resTactic) – kun de spilleklare bliver, intet fyldes op
  const own = rsv ? [rsvOwn(f.home), rsvOwn(f.away)] : null;
  if (rsv && own) for (const i of [0, 1]) if (own[i]) rsv[i] = rsvOpen(i ? f.away : f.home);
  const g = gs(), previous = g.tactic;
  const others = g.humans?.filter(h => h.pid !== g.active && (h.userClub === f.home || h.userClub === f.away))
    .map(h => ({ h, tactic: h.tactic }));
  const promoted: Player[] = [];
  const ht = rsv ? own![0] ?? aiTactic(f.home, f.away, true, free(rsv[0])) : tacticFor(f.home, f.away, true, userAuto, f, promoted);
  const at = rsv ? own![1] ?? aiTactic(f.away, f.home, false, free(rsv[1])) : tacticFor(f.away, f.home, false, userAuto, f, promoted);
  const teams = {
    home: engineTeam(f.home, ht, rsv ? new Set(rsv[0].map(p => p.id)) : euroOnly(f.home, f.comp, f)),
    away: engineTeam(f.away, at, rsv ? new Set(rsv[1].map(p => p.id)) : euroOnly(f.away, f.comp, f)),
  };
  // En afvist kampstart kan gentages fra trupskærmen. Den skal ikke tælle
  // som træning eller erstatte sidste kamptrup for nogen af klubberne.
  const ready = emptyMatchSide(teams) === undefined;
  if (!ready) {
    g.tactic = previous;
    for (const { h, tactic } of others ?? []) h.tactic = tactic;
    for (const p of promoted) p.reserves = true;
  }
  if (ready && cmFitOn(gs())) { setMatchSquad(f.home, [...ht.lineup, ...ht.bench].filter(Boolean)); setMatchSquad(f.away, [...at.lineup, ...at.bench].filter(Boolean)); }
  // MATCH_PLAYER::setup (0x6eb045): træningen 0x8b1750 for begge kamptrupper (cmTraining.ts; kun den originale database i ægte tilstand).
  // I gittermotoren vælger pick_team 0x6dbc50 (aiTeam.ts) truppen selv – træningen sker dér på motorens 11 + bænk (adapter.ts), ikke på
  // zonemotorens autoSelect (før: CM Reborns egen udtagelse med 5 på bænken også i venskabskampe → for få unge trænet)
  const viaGrid = gridEngineOn(gs()) && !!getGridFactory() && (!gs().fixtures[f.id] || gridFixture(f.home, f.away, f.id));
  if (ready && !viaGrid) cmTrainSquads(gs(), [...ht.lineup, ...ht.bench, ...at.lineup, ...at.bench].filter(Boolean) as number[], f.id);
  if (ready) labHooks.preMatch?.(f);
  return {
    ...teams,
    neutral: f.cm ? f.cm.b3c === 1 : f.stage === 'F',
    needsWinner: needsWinnerFn(f),
    weather: weatherFor(f),
    importance: importance(f),
    var: usesVar(f),
    aggregate: aggregateFor(f),
    pitch: pitchFor(f),
    referee: refereeFor(f),
    // zonemotorens konstanter: originalens (ORIGINAL) for den originale database og (20/11, "Altid som originalen") spil startet med originalens
    // kampregler (g.cmMatch – også 2026/27 i ægte tilstand); MODERN kun for den moderne database og ældre 2026/27-spil
    ...(origMatch() ? ORIGINAL : MODERN),
    ...(origMatch() && origLogic() ? ORIGINAL_LOWER : {}),
  };
}

/** originalens kampkonstanter (ORIGINAL/ORIGINAL_LOWER): den originale database eller et spil startet med originalens kampregler (g.cmMatch) */
const origMatch = (): boolean => { const g = gs(); return cmDatabase(g) === 'original' || (g.cmMatch === 1 && g.dbKind === 'cm0102'); };

/** Kalibrering af den moderne database mod virkeligheden (scripts/benchmark.ts; MODERN_JSON='{…}' overskriver ved målinger) */
// genkalibreret 9/11-2026, da egenskaberne blev rettet (før var de oppustede og SQUASH 0,76 dæmpede dem): 3 sæsoner 2,69 mål, H/U/B 44/25,5/30,6
export const MODERN: { finish: number; squash?: number; squashAtt?: number; squashDef?: number; homeAdv?: number } = { finish: 1.1, squash: 1 };
/** Kalibrering af den originale 2001/02-database mod det originale CM 01/02 (scripts/original-lab.ts) */
export const ORIGINAL = { finish: 2.1, homeAdv: 2.2, finSlope: 20, squash: 0.48, squashAtt: 0.3, squashDef: 0.72, ease: 0.12, shotSpread: 0.25, oneOnOneK: 0.5, cards: 0.11, rules: 'original' as const, corners: 0.7, countBlocked: false, close: 0.2, closeSlope: 2, onTarget: 0.25, offside: 1.8 };
/** (ægte tilstand) zonemotorens kampe i de lavere rækker: profilen er kalibreret på Premier League, og svage hold scorede for meget
 *  (Division 3: 3,98 mål, 13,6 % med 7+, op til 12 – originalen 3,15/4 %/10). `level` løfter de tekniske egenskaber, når begge holds
 *  snit ligger under Premier Leagues (11,1), `openDamp` dæmper afslutningerne fra 7. mål. Målt med scripts/lower-divs-lab.ts (*estimeret*). */
export const ORIGINAL_LOWER: { level: [number, number]; openDamp: [number, number] } = { level: [11.1, 1], openDamp: [7, 0.6] };
export const ORIGINAL_FINISH = ORIGINAL.finish;

/** Taktik for en klub: menneskets egen (via dets slot) eller AI'ens */
/** De spillere, der må spille kampen for klubben (null = alle). Originalens logik (cmLogic): pick_team 0x6dbc50's kandidatregler 0x6dcb16–0x6dcbed
 *  – arbejdstilladelsen 0x8c7560(spiller, klub, 0) (ikke landshold; menneskets klub kun uden for venskabskampe som Team Selection 0x7263a8)
 *  og 0x8cf5e0 (cmEligibility.ts: pokalbundne, Europas tilmelding, lejeklausuler, udeblevne); skade og karantæne tester udtagelsen selv.
 *  Uden originalens logik: kun den tilmeldte trup i europæiske kampe – med færre end 11 spilleklare tilmeldte gælder tilmeldingen ikke. */
export function matchOnly(club: number, comp?: string, f?: Fixture): Set<number> | null {
  const g = gs();
  if (!f || !cmLogic(g)) {
    const reg = comp && g.comps[comp]?.type === 'continental' ? euroRegistered(club) : null;
    return reg && squad(club).filter((p) => reg.has(p.id) && available(p)).length >= 11 ? reg : null;
  }
  const permit = cmPermitOn(g) && club > -1000 && (!isHumanClub(club) || !!g.comps[f.comp]);
  const sq = squad(club);
  // 0x6dcbc9: landsholdsopholdet 0x7757d0 (cmIntl.ts intlHooks.ntAway – menneskets klub aldrig)
  const out = sq.filter((p) => cmIneligible(g, p, f) === 0 && !(permit && cmNeedsPermit(g, p, club, false)) && !intlHooks.ntAway?.(p, club, f.date));
  return out.length === sq.length ? null : new Set(out.map((p) => p.id));
}
const euroOnly = matchOnly;

/** klubbens næste kamp (0x5acbe0): dagens ventende kamp, ellers den første uspillede fra i dag */
export function nextClubFixture(club: number): Fixture | undefined {
  const g = gs();
  const pf = g.pendingFixture ? g.fixtures[g.pendingFixture] : undefined;
  if (pf && !pf.result && pf.comp !== RSV_COMP && (pf.home === club || pf.away === club)) return pf;
  let best: Fixture | undefined;
  for (const f of Object.values(g.fixtures)) {
    if (f.result || f.date < g.date || f.comp === RSV_COMP || (f.home !== club && f.away !== club)) continue;
    if (!best || f.date < best.date) best = f;
  }
  return best;
}
/** Udtagelsesskærmene bruger samme bænk som kontrollen før kampen. */
export function nextBenchSize(): number {
  const g = gs();
  return (g.cmFrSubs && g.userClub ? fixtureSubRule(nextClubFixture(g.userClub))?.named : undefined) ?? benchSize();
}
/** assistentens udtagelse for mennesket ("Pick Team" – pick_team 0x6dbc50 med klubbens næste kamp fra 0x5acbe0): kun spillere, der må spille
 *  kampen (matchOnly – pokalbundne, Europas tilmelding, lejeklausuler, arbejdstilladelse); skade/karantæne frasorterer autoSelect selv */
export function pickableFor(club: number, ps: Player[]): Player[] {
  const f = nextClubFixture(club);
  const only = f ? matchOnly(club, f.comp, f) : null;
  return only ? ps.filter((p) => only.has(p.id)) : ps;
}

/** Assistentens udtagelse med holdarkets grænse (pick_team 0x6dd44e → 0x6e8910 for menneskets klub, hold +0x19): autoSelect og derefter 0x6e8910
 *  (pickTeam.ts quotaFix, højst to gange) med autoSelects egne værdier (slotValue; bænken efter CA og kondition) – ellers kunne assistenten selv
 *  sætte et hold, Team Selection 0x7272b7 stopper. `f` = kampen (standard klubbens næste, 0x5acbe0). */
export function assistantSelect(t: Tactic, club: number, players: Player[], f: Fixture | undefined = nextClubFixture(club), considerCondition = true): Tactic {
  const nb = fixtureSubRule(f)?.named ?? benchSize();
  const sel = autoSelect(t, players, considerCondition, nb);
  const g = gs();
  const rule = cmSquadRule(g, f);
  if (!rule) return sel;
  const ps = players.filter(available);
  const idx = new Map(ps.map((p, i) => [p.id, i]));
  const counted = ps.map((p) => cmSquadCounts(g, rule, p, club));
  const out: (number | null)[] = [...sel.lineup.map((id) => idx.get(id) ?? null), ...Array.from({ length: nb }, (_, j) => idx.get(sel.bench[j]) ?? null)];
  const xi = (i: number, s: number) => Math.round(slotValue(ps[i], sel.slots[s], considerCondition) * 1000);
  const bn = (i: number) => Math.round(ps[i].ca * (0.6 + 0.4 * ps[i].condition / 100) * 1000);
  for (let pass = 0; ; pass++) {
    let c11 = 0, cb = 0;
    out.forEach((i, s) => { if (i !== null && counted[i]) { if (s < 11) c11++; else cb++; } });
    if (c11 + cb <= rule.limit || pass === 2) break;
    quotaFix(out, nb, ps.length, counted, rule.limit, c11, cb, xi, bn, (i) => ps[i].pos[0], (s) => sel.slots[s]?.pos === 'GK', () => false);
  }
  const lineup = out.slice(0, 11).map((i) => (i === null ? 0 : ps[i].id));
  const bench = out.slice(11).filter((i): i is number => i !== null).map((i) => ps[i].id);
  const keep = (id: number | undefined) => (id && lineup.includes(id) ? id : 0);
  const byXi = (f2: (p: Player) => number) => lineup.map((id) => g.players[id]).filter(Boolean).sort((a, b) => f2(b) - f2(a))[0]?.id ?? 0;
  return { ...sel, lineup, bench,
    captain: keep(sel.captain) || byXi((p) => p.attrs[21] * 2 + p.ca / 20), penalties: keep(sel.penalties) || byXi((p) => p.attrs[8] + p.attrs[2] * 0.3),
    freeKicks: keep(sel.freeKicks) || byXi((p) => p.attrs[10]), corners: keep(sel.corners) || byXi((p) => p.attrs[11]) };
}

function tacticFor(club: number, opp: number, home: boolean, userAuto: boolean, f: Fixture, promoted: Player[]): Tactic {
  const g = gs();
  const only = euroOnly(club, f.comp, f);
  if (club === g.userClub && g.userClub) return userTactic(userAuto, only, f);
  if (isHumanClub(club)) {
    const o = ownerOf(club);
    if (o) return withHuman(o, () => userTactic(userAuto, only, f));
  }
  promoteIfShort(club, 18, promoted);
  // Når gittermotoren ikke kan stille elleve, bruger den denne udtagelse.
  // Vælg fra kampens kandidater fra starten: ellers kan én gyldig starter
  // stå alene på banen, selv om resten af holdet kan hentes fra reserverne.
  if (only) {
    const eligible = squad(club).filter(p => only.has(p.id));
    const short = g.cmPickRes === 1 && eligible.filter(available).length < 11;
    return aiTactic(club, opp, home, short ? eligible.map(p => p.reserves ? { ...p, reserves: undefined } : p) : eligible);
  }
  return aiTactic(club, opp, home);
}

// ---------- kampmotoren ----------

/** Gittermotoren (porten af originalens kampmotor) i stedet for zonemotoren? Kun en CM-database i ægte tilstand (cmLogic – den originale og,
 * fra 17/11, 2026/27-opdateringen),
 * og kun når spillet har valgt den (Options.engine – standard i nye spil, når GRID_ENGINE_DEFAULT er sand) eller udviklerkontakten
 * localStorage `cm0102.engine` = 'original' er sat ('zone' slår den fra). */
// gittermotoren (originalens kampmotor) – bruges kun, når gridEngineOn(g) er sand
setGridFactory(gridFactory);
// landskampene (international.ts playNation) spiller også i gittermotoren, når den er slået til – som originalen (alle kampe i den fulde motor)
intlHooks.gridOn = () => gridEngineOn(gs());

/** udviklerkontakten `cm0102.engine`, sat af dagens Web Worker (undefined = læs localStorage) */
export const ENGINE_DEV: { v?: string | null } = {};
export function gridEngineOn(g: GameState): boolean {
  if (!cmLogic(g)) return false;
  // udviklerkontakten localStorage `cm0102.engine`: 'original' slår gittermotoren til, 'zone' fra (også i nye spil, hvor den er standard –
  // GRID_ENGINE_DEFAULT i engine/liveSim.ts)
  let dev: string | null = null;
  // (Web Worker – ui/dayRunner.ts) arbejderen har ingen localStorage: hovedtrådens værdi sendes med
  if (ENGINE_DEV.v !== undefined) dev = ENGINE_DEV.v;
  else try { dev = typeof localStorage !== 'undefined' ? localStorage.getItem('cm0102.engine') : null; } catch { dev = null; }
  if (dev === 'zone') return false;
  // GRID_ENGINE_DEFAULT (staging, 12/11 – ejerens ønske): også spil uden valg (gemt før runde 8) får gittermotoren; 'zone' fravælger den
  // (17/11) 2026/27: kun spil, der er startet med den (newgame.ts sætter Options.engine) – ældre 2026/27-spil i ægte tilstand bliver på zonemotoren
  return g.options.engine === 'original' || dev === 'original' || (g.options.engine === undefined && GRID_ENGINE_DEFAULT && cmActive(g));
}

/** Hvilke kampe spiller gittermotoren? Menneskets egne kampe og alle hjemlige kampe (liga, pokal, play-off) i de spilbare (valgte) lande –
 *  som originalen, der spiller alle kampe i de indlæste ligaer med den fulde motor – og (21/11) også Europa uden mennesket og venskabskampene
 *  (landskampene: international.ts). (14/11) Før kun lande med en menneskeklub (og slet ikke, når mennesket var uden job): målt med fem valgte lande
 *  (Man Utd + Spanien, Italien, Tyskland, Frankrig) og alle hjemlige kampe på gittermotoren tager en lørdag (54–68 kampe) 2,6–4,0 s efter
 *  ydelsesrunden (søndagens lønsum i cmFinance.ts, managerens personer i cmBoardGame.ts, motoren) – før 2,8–4,9 s, søndage 5,5–9,3 s → 1,1–2,7 s. */
export function gridFixture(home: number, away: number, fixtureId?: number): boolean {
  const g = gs();
  if (isHumanClub(home) || isHumanClub(away)) return true;
  // (21/11) originalen spiller ALLE kampe med den fulde motor (MATCH_DAY 0x6b4360 → init_match/run_match_steps); 0x6b66a0 vælger kun engine+0
  // (cmQuickMatch.ts). Venskabskampe og Europa uden mennesket gik på zonemotoren af hensyn til tiden – deres karakterer (≈ 0,3–0,4 lavere) trak
  // spillets karaktersnit [0xb74350]+0x10/+0x18 ned og dermed klubbernes omdømme op (0x6d3de0). Kun hjemlige kampe i ikke-spillede lande (findes
  // ikke i den originale database – baggrundskampene er cmReserves.ts) bliver på zonemotoren.
  const f = fixtureId !== undefined ? g.fixtures[fixtureId] : undefined;
  if (!f) return false;                                                       // kampe uden for kampprogrammet (analysen, laboratoriet)
  const comp = g.comps[f.comp];
  if (!comp || comp.type === 'continental' || comp.nation < 0) return true;
  return g.activeNations.includes(comp.nation);
}

/** Alle klubkampe laves her: zonemotoren (MatchSim), eller gittermotoren, når den er slået til og registreret
 * (setGridFactory i engine/liveSim.ts – sim.ts importerer den ikke, så bundlen er uændret). */
export function makeMatch(home: EngineTeam, away: EngineTeam, opts: EngineOptions, r: Rng): LiveSim {
  const grid = getGridFactory();
  if (grid && gridEngineOn(gs()) && gridFixture(home.club, away.club, opts.fixtureId)) return grid(home, away, opts, r);
  return new MatchSim(home, away, opts, r);
}

/** Hurtig kamp uden kommentar – som quickMatch i engine/match.ts, men gennem fabrikken */
export function makeQuickMatch(home: EngineTeam, away: EngineTeam, opts: Omit<EngineOptions, 'commentary'>, r: Rng): MatchReport {
  return makeMatch(home, away, { ...opts, commentary: false, aiSubs: opts.aiSubs ?? [true, true] }, r).runToEnd();
}

/** Kampen man ser live; playByPlay = løbende spil-for-spil som i CM 01/02 (klassisk udseende) */
/** menneskets kamp: spillets talrække – en styret reservekamp får kampens tal af frøet og kampen som baggrundens reservekampe (playReserveMatch) */
function userRng(f: Fixture): Rng {
  return f.comp === RSV_COMP ? new RngClass(hash(gs().seed ?? 0, -f.id, 0x6b98c0)) : rng;
}

/** Tæl kun spillere, motoren kan slå op. En bænk eller en gammel liste med
 * spiller-id'er er ikke et hold (pick_taker 0x3e89 ved første dødbold). */
export function emptyMatchSide({ home, away }: { home: EngineTeam; away: EngineTeam }): number | undefined {
  for (const team of [home, away]) {
    if (!team.tactic.lineup.some(id => id && team.players.has(id))) return team.club;
  }
}

/** Kun en lokal karriere, også med lokale AI-managere. Et fællesspils
 * kampdag kan ikke flyttes af én manager. */
export function localOpponent(f: Fixture): number | undefined {
  const g = gs();
  if (f.result || f.date !== g.date || g.pendingFixture !== f.id || !g.userClub ||
      (g.humans?.length && !g.localMp) || (f.home !== g.userClub && f.away !== g.userClub)) return;
  const opp = f.home === g.userClub ? f.away : f.home;
  if (opp === g.userClub || (isHumanClub(opp) && !isBotClub(opp))) return;
  return opp;
}

function postponeUnplayable(g: GameState, f: Fixture) {
  cmPPAdd(g, f, f.date);
  delete f.wx;
  cmFindNewDate(g, f);
  cmPlaceFixture(g, f);
}

/** Efter bekræftelse: kun en tom computer-modstander i dagens lokale kamp.
 * Kontrollér kandidaterne igen uden at træne eller vælge menneskets hold.
 * Reservekampe uden hold udgår som i playReserveMatch. En turneringskamp
 * beholder sit id og flyttes af kalenderen uden at få et resultat. */
export function resolveUnavailableOpponent(id: number): 'ok' | 'none' {
  const g = gs(), f = g.fixtures[id];
  const opp = f && localOpponent(f);
  if (opp === undefined) return 'none';
  if (f.comp === RSV_COMP) {
    if (rsvCands(opp).length) return 'none';
    // Efter genindlæsning er også den midlertidige reservekamp indekseret.
    unindexFixture(id, f.date);
    delete g.fixtures[id];
  } else {
    const only = matchOnly(opp, f.comp, f);
    if (squad(opp).some(p => (!only || only.has(p.id)) && !p.injury && p.banned <= 0 && (!p.reserves || g.cmPickRes === 1))) return 'none';
    if (f.comp === FRIENDLY_COMP) {
      if (cmFrCancel(g, { fixture: id }, true) !== 'ok') return 'none';
    } else {
      if (!g.comps[f.comp]) return 'none';
      postponeUnplayable(g, f);
    }
  }
  cmVirtualDrop(g, f.home);
  cmVirtualDrop(g, f.away);
  if (g.matchTalk?.fixture === id) delete g.matchTalk;
  g.pendingFixture = null;
  g.dayDone = true;
  return 'ok';
}

export function createLiveMatch(f: Fixture, o: { playByPlay?: boolean } = {}): LiveSim {
  const result = tryLiveMatch(f, o);
  if ('unavailable' in result) throw new Error(`Empty match squad: ${f.comp} ${result.unavailable === f.home ? 'home' : 'away'}`);
  return result;
}

export function tryLiveMatch(f: Fixture, o: { playByPlay?: boolean } = {}): LiveSim | { unavailable: number } {
  const m = prepareMatch(f);
  const empty = emptyMatchSide(m);
  if (empty !== undefined) return { unavailable: empty };
  const g = gs();
  const rsv = f.comp === RSV_COMP;
  const r = userRng(f);
  return makeMatch(m.home, m.away, {
    // udvikling: window.__cmForcePens tvinger forlænget spilletid og straffespark (til test af visningen)
    commentary: true, playByPlay: !!o.playByPlay, neutral: rsv ? false : m.neutral, needsWinner: rsv ? undefined : import.meta.env?.DEV && (globalThis as { __cmForcePens?: boolean }).__cmForcePens ? () => true : m.needsWinner, importance: m.importance, var: rsv ? false : m.var, weather: m.weather, aggregate: rsv ? undefined : m.aggregate, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, date: g.date,
    aiSubs: [f.home !== g.userClub, f.away !== g.userClub],
  }, r);
}

function skipEmptyFixture(g: GameState, f: Fixture) {
  if (f.result || g.fixtures[f.id] !== f) return;
  if (f.comp === FRIENDLY_COMP || f.comp === RSV_COMP) {
    unindexFixture(f.id, f.date);
    delete g.fixtures[f.id];
  } else if (g.comps[f.comp]) postponeUnplayable(g, f);
  cmVirtualDrop(g, f.home);
  cmVirtualDrop(g, f.away);
}

export function simulateFixture(f: Fixture, userAuto = true, commentary = false): MatchReport | null {
  beat(); // (27/11) spilstartens arbejder: hjerteslag (forkørslens kampe – beat.ts)
  const m = prepareMatch(f, userAuto);
  if (emptyMatchSide(m) !== undefined) {
    // Baggrundskampe (også efter jobskifte) har ingen kampskærm.
    // En ventende managers kamp afgøres fortsat fra skærmen.
    const g = gs();
    if (g.pendingFixture !== f.id && !g.humans?.some(h => h.pid !== g.active && h.pendingFixture === f.id)) skipEmptyFixture(g, f);
    return null;
  }
  const opts = { neutral: m.neutral, needsWinner: m.needsWinner, importance: m.importance, var: m.var, weather: m.weather, aggregate: m.aggregate, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, date: gs().date };
  const rep = commentary
    ? makeMatch(m.home, m.away, { ...opts, commentary: true, aiSubs: [true, true] }, rng).runToEnd()
    : makeQuickMatch(m.home, m.away, opts, rng);
  applyMatchResult(f, rep);
  // computerklubbernes kampe (CM 01/02 viser enhver spillet kamp som kampskærmen): en kompakt rapport for sæsonen – menneskets står i g.reports.
  // Venskabskampe mellem computerklubber (ingen turnering) gemmes ikke (~¼ af kampene i august).
  const g = gs();
  if (!g.reports[f.id] && !g.draft && g.comps[f.comp]) (g.miniReports ??= {})[f.id] = packReport(rep, (id) => g.players[id]?.number);
  return rep;
}

/** originalens baggrundskamp (fixture −2, 0x84c339–0x84c493 – cmReserves.ts): fyldspillerne, kampmotoren og kun de efterfølgende kald,
 *  originalen laver for −2-kampe – PlayerStats 0x7c0d70 (kategori pr. hold rand(9) ? 2 : 3), kontrakten og bonusserne 0x4ca6d0, konditionen
 *  0x62c080 og arbejdstilladelsen 0x8c39f0. Ingen tabel, økonomi, karantæner, bestyrelse eller nyheder; spillets egen talrække røres ikke
 *  (kampens tal af frøet og kampen – se cmReserves.ts). Gittermotorens hurtigkamp (0x6beeb0); zonemotoren kun i spil uden gittermotoren. */
function playResMatch(f: Fixture): MatchReport | null {
  const g = gs();
  const m = prepareMatch(f);
  if (m.home.tactic.lineup.filter(Boolean).length < 7 || m.away.tactic.lineup.filter(Boolean).length < 7) { cmVirtualDrop(g, f.home); cmVirtualDrop(g, f.away); return null; }
  const r = new RngClass(hash(g.seed ?? 0, -f.id, 0x6b98c0));
  const opts = { neutral: false, needsWinner: undefined, importance: m.importance, var: false, weather: m.weather, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, date: g.date };
  // originalens motor (gittermotoren): init_match(kampen, 1, 0, 0) 0x84c3e8 → engine+0 = 1 → run_match_steps' hurtigkamp quick_simulate_match
  // 0x6beeb0 (engine/grid/quickSim.ts). Kampen ligger kun i g.fixtures, mens den spilles (motoren slår fixture-posten op dér)
  const grid = gridEngineOn(g) ? getGridFactory() : null;
  let rep: MatchReport;
  if (grid) {
    g.fixtures[f.id] = f;
    try { rep = grid(m.home, m.away, { ...opts, commentary: false, aiSubs: [true, true] }, r).runToEnd(); } finally { delete g.fixtures[f.id]; }
  } else rep = new MatchSim(m.home, m.away, { ...opts, commentary: false, aiSubs: [true, true] }, r).runToEnd();
  const pick = cmRand(g.seed ?? 0, -f.id, 0x7c0d70);
  const cats: [number, number] = [pick(9) ? 2 : 3, pick(9) ? 2 : 3];
  for (const line of rep.players) {
    const p = g.players[line.id];
    if (!p || p.virtual) continue;
    const s = p.stats;
    if (line.sub) s.subs++; else s.apps++;
    if (cats[line.team] === 2) { s.lgApps++; s.lgGoals += line.goals; s.lgAssists = (s.lgAssists ?? 0) + line.assists; s.lgRatingSum = (s.lgRatingSum ?? 0) + line.rating; s.lgRatingCount = (s.lgRatingCount ?? 0) + 1; if (rep.mom === p.id) s.lgMom = (s.lgMom ?? 0) + 1; }
    s.minutes += line.minutes; s.goals += line.goals; s.assists += line.assists; s.ratingSum += line.rating; s.ratingCount++;
    if (rep.mom === p.id) s.mom++;
    if (line.yellow) s.yellows++;
    if (line.red) { s.reds++; p.lastRed = g.date; }
    p.form = [...p.form, line.rating].slice(-5);
    // 0x4ca6d0: +0x3a = 2 (ikke venskabskamp) – bonusserne betales
    if (p.contract?.goalBonus || p.contract?.cleanSheetBonus || p.contract?.cmAssistBonus || p.addOn) afterAppearance(p, line.goals, cmKeeperConceded(line, rep), { assists: line.assists, pay: true });
  }
  // 0x7c0d70 i de «hurtige» kampes snit (engine+0 = 1) – kun personer i hukommelsen (id < [0xae2364]; databasestørrelsens udvalg, cmInMemory)
  cmAfterMatch(g, f, rep, squad, { cats, avg: true, quick: true, post: false, avgOf: (p) => cmInMemory(g, p) }, (p) => cmInMemory(g, p));
  cmPermitAfterMatch(g, f, rep, (p) => !!p.injury || p.banned > 0);
  cmFitMatch(g, rep, true, f.id, [f.home, f.away]);
  // 0x84c339–0x84c493 kalder ikke spejderne (0x7f8c00) – og 0x7b5be0 ser ingen hurtige kampe (resultatposten +0x4c = engine+0 = 1)
  // 0x90d6b0: fyldspillerne ud igen
  cmVirtualDrop(g, f.home); cmVirtualDrop(g, f.away);
  return rep;
}
setResMatchPlayer(playResMatch);

/** pick_team 0x6dbc50's kandidater til reservesiden (cmReserveMatches.ts): klar (ikke skadet/udelukket i reservekampen – cmBanPreMatch har
 *  synkroniseret p.banned efter turneringen); menneskets klub (assistenten) kun spillerne uden for førsteholdet (+0x5e & 1 = 0 – seniorerne i
 *  reserveudtagelsen 0x8972c0 findes ikke i spillet), computerens uden de 14, udelukkelsen 0x6dc5b4–0x6dc9ca vælger (aiTeam.ts reserveExclusion) */
function rsvCands(club: number): Player[] {
  const g = gs();
  const ps = squad(club).filter((p) => !p.injury && !(p.banned > 0));
  if (isHumanClub(club)) return hasReserveTeam(g, club) ? ps.filter((p) => !rsvSenior(p)) : ps;
  const ctx = aiPickCtx(club, true);
  if (!ctx) return ps;
  const ex = reserveExclusion(ps, ctx, clubRepMem(g, club));
  return ps.filter((p) => !ex.has(p.id));
}

/** 0x6dbb80's kandidater for menneskets egen reserveudtagelse: alle klubbens spillere (også seniorerne), der ikke er skadede/udelukkede */
function rsvOpen(club: number): Player[] {
  return squad(club).filter((p) => !p.injury && !(p.banned > 0));
}

/** menneskets egen reserveudtagelse (0x6dbb80 med hold +0x19 = 1), når han styrer reserveholdet (rsvControlled): pladserne fra
 *  reserveudtagelsen, en spiller, der ikke kan spille, lades tom (validateTactic). Uden kontrol: null (assistenten 0x600e90 → pick_team) */
function rsvOwn(club: number): Tactic | null {
  const g = gs();
  if (!rsvControlled(g, club)) return null;
  // uden en gemt reserveudtagelse: den, reserveskærmen (SquadClassic) viser første gang – reservespillerne i 4-4-2
  const t = g.resTactic ?? rsvDefaultTactic(g, club);
  return validateTactic(t, rsvOpen(club).map((p) => (p.reserves ? { ...p, reserves: undefined } : p)));
}

/** originalens reservekamp (cmReserveMatches.ts): MATCH_DAY's kamp med reservesiderne (+0x40 = +0x41 = 0, +0x3a = 1, turneringen Reserve)
 *  og 0x6b5f00's kæde for den – omdømme/moral (0x6b6cc0) og PlayerStats kategori 1 (0x7c0d70), ingen kontrakttællere (0x4ca6d0: +0x40 = 0),
 *  karantænerne som en venskabskamp (0x55ca00), halv træthed (0x62c080), økonomien uden tilskuere (0x59a5d0) og spejderne (0x7b5be0).
 *  Kampen ligger kun i g.fixtures, mens den spilles (motoren og kamprapporten slår kampens koder op dér). Spillets egen talrække røres ikke:
 *  kampens tal af frøet og kampen (som baggrundskampene). */
function playReserveMatch(r: CmRsvFixture): MatchReport | null {
  const g = gs();
  const f: Fixture = { id: r.id, comp: RSV_COMP, date: r.date, home: r.home, away: r.away, round: 0 };
  g.fixtures[f.id] = f;
  try {
    const m = prepareMatch(f);
    if (m.home.tactic.lineup.filter(Boolean).length < 7 || m.away.tactic.lineup.filter(Boolean).length < 7) { cmVirtualDrop(g, f.home); cmVirtualDrop(g, f.away); return null; }
    const rr = new RngClass(hash(g.seed ?? 0, -f.id, 0x6b98c0));
    const opts = { neutral: false, needsWinner: undefined, importance: m.importance, var: false, weather: m.weather, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, date: g.date };
    const grid = gridEngineOn(g) ? getGridFactory() : null;
    // "Control Reserve Team": menneskets reserveside er hans egen (0x6dbb80 – ingen computerudtagelse/-taktik, holdets manager er hans); genvalget
    // 0x6c57b1–0x6c581d skifter ikke for et menneske, der styrer reserverne (0x5fd480 ≠ 0) – uden kontrol/på ferie skifter computeren
    const ai: [boolean, boolean] = [!rsvControlled(g, f.home), !rsvControlled(g, f.away)];
    const rep = grid ? grid(m.home, m.away, { ...opts, commentary: false, aiSubs: ai }, rr).runToEnd() : new MatchSim(m.home, m.away, { ...opts, commentary: false, aiSubs: ai }, rr).runToEnd();
    rsvAfterMatch(f, rep);
    cmVirtualDrop(g, f.home); cmVirtualDrop(g, f.away);
    return rep;
  } finally {
    delete g.fixtures[f.id];
  }
}

/** reservekampens efterbehandling (0x6b5f00's kæde for reservesiderne – se playReserveMatch); også for menneskets egen, styrede reservekamp */
function rsvAfterMatch(f: Fixture, rep: MatchReport): void {
  const g = gs();
  const r: CmRsvFixture = { id: f.id, date: f.date, home: f.home, away: f.away };
  cmRsvRecord(g, r, rep.stats[0].goals, rep.stats[1].goals, rep);
  // run_match_steps 0x6b992e/0x6baad3: 0x896fe0(klub, 1, 0, 0) – et menneske, der ikke styrer reserverne, får reserveudtagelsen tømt
  rsvClearSelection(g, f.home); rsvClearSelection(g, f.away);
  // 0x6b6cc0 (kamprapportens omdømme/moral) og 0x7c0d70 (kategori 1, karaktersnittet tæller) – ingen kontrakttællere (0x4ca6d0)
  cmAfterMatch(g, f, rep, squad, { cats: [1, 1], avg: true, contract: false });
  // 0x55ca00: venskabsgrenen (ligaorganerne uden afsoning) + reservekampens lige røde kort (0x7e8278)
  cmDiscAfterMatch(g, f, rep);
  // 0x62c080: halv træthed (fixture +0x40 = 0)
  cmFitMatch(g, rep, false, f.id, [f.home, f.away]);
  // 0x59a5d0: ingen tilskuere (init_match 0x6b86c9) – omkostningerne og driften delt (ikke hjemmeklubbens liga), ingen tv-penge
  if (cmFinOn(g)) cmMatchIncome(g, f, 0, { b3a: 1, b3b: 0xff, b3c: 0, compRep: g.cmCompRep?.[RSV_CM_ID] ?? 0, friendly: true, leagueOfHome: false, reserve: true });
  // 0x7f8c00 → 0x7b5be0: spejderne ser også reservekampene
  cmScoutMatch(g, f, rep);
}

/** dagens reservekampe (efter dagens øvrige kampe – originalens tidspunkt 1, som lørdagens) */
function playReserveDay(stopFor?: number): number | undefined { return drain(playReserveDayGen(stopFor)); }
/** (13/12) som generator: yield før hver reservekamp – samme rækkefølge og tal */
function* playReserveDayGen(stopFor?: number): DayGen<number | undefined> {
  const g = gs();
  if (!cmRsvOn(g)) return;
  let mine: number | undefined;
  for (const r of cmRsvTake(g)) {
    yield;
    // MATCH_DAY 0x6b4546–0x6b45f8: 0x600a50(klub, 0, fixture+0x44/+0x45, mgr, 0) er for en reserveside kun sand, når mennesket styrer
    // reserverne og ikke er på ferie (rsvControlled) → 0x765480(mgr)+0xe2 = kampen, +0xe6 = klubben, 0x4542f0(mgr, reserve = 1): dagsløkken
    // stopper, og kampen bliver menneskets egen (kampskærmen i reservetilstand – han laver selv udskiftningerne). Én kamp pr. manager og dag.
    if (stopFor && mine === undefined && (r.home === stopFor || r.away === stopFor) && rsvControlled(g, stopFor)) {
      g.fixtures[r.id] = { id: r.id, comp: RSV_COMP, date: r.date, home: r.home, away: r.away, round: 0 };
      mine = r.id;
      continue;
    }
    playReserveMatch(r);
  }
  return mine;
}

/** menneskets styrede reservekamp er spillet (live eller hurtigt): efterbehandlingen som i baggrunden; kampen bliver i g.fixtures (med
 *  resultat og rapport til kampskærmen) til næste dag (rsvDropPlayed) */
function finishRsvMatch(f: Fixture, rep: MatchReport): void {
  const g = gs();
  rsvAfterMatch(f, rep);
  cmVirtualDrop(g, f.home); cmVirtualDrop(g, f.away);
  f.result = { hg: rep.stats[0].goals, ag: rep.stats[1].goals, scorers: rep.events.filter((e) => e.k === 'goal').map((e) => (e.og ? [e.m, e.t, e.p!, 1] : [e.m, e.t, e.p!])) as MatchResultShort['scorers'] };
  g.reports[f.id] = rep;
}

/** næste dag: menneskets spillede reservekamp fjernes fra g.fixtures/g.reports (reservekampene står ellers kun i g.cmRsv) */
function rsvDropPlayed(): void {
  const g = gs();
  for (const f of Object.values(g.fixtures)) if (f.comp === RSV_COMP && f.result && f.id !== g.pendingFixture) { delete g.fixtures[f.id]; delete g.reports[f.id]; }
}

// ---------- resultatbehandling ----------

/** Målekrog til scripts (original-lab.ts): kaldes med hver kamps rapport. Påvirker intet i spillet. */
export const labHooks: { report?: (f: Fixture, rep: MatchReport) => void; preMatch?: (f: Fixture) => void } = {};

/** original DB i ægte tilstand: tilskuerne sub_85cba0 (crowd.ts) og kampens økonomi FinanceTable::process_match_income 0x59a5d0 (cmFinance.ts) */
function cmGate(f: Fixture, rep?: MatchReport): { att: number; income: number } {
  const g = gs();
  const codes = fixtureCodesOf(g, f, f.comp, f.home);
  // gittermotoren har regnet kampens tilskuertal ved kampstart (init_match) – samme tal går til økonomien som i originalen
  const att = rep?.crowd ?? (gameCrowd(g, f.home, f.away, codes, cmRand(g.seed ?? 0, f.id, 0x85cba0))?.total ?? 0);
  const comp = g.comps[f.comp];
  const gate = cmMatchIncome(g, f, att, { b3a: codes.b3a, b3b: codes.b3b, b3c: codes.b3c, compRep: codes.compRep, friendly: !comp,
    leagueOfHome: !!comp && comp.type === 'league' && g.clubs[f.home]?.league === f.comp });
  return { att, income: gate / cmGbp(g, f.home) };
}

export function applyMatchResult(f: Fixture, rep: MatchReport) {
  const g = gs();
  labHooks.report?.(f, rep);
  // run_match_steps 0x6ba906 → MATCH_DAY 0x6b6021 (fixture +0x43 = 0xfd): nyheden 0x924050 og kopien på en ny dato (cmWeather.ts cmAbandoned);
  // turneringens resultat (vt+4) og alt efter 0x6b6112 (0x7c0d70 statistikken, 0x8c39f0, 0x4134c0/0x868830, 0x6951e0, 0x59a5d0, 0x7f8c00) og
  // 0x76b600 springes over. 0x6b6cc0 har ingen kamprapport (0x6d1cc0 kørte ikke); 0x4ca6d0 (uafgjort 0xfd–0xfd), 0x55ca00 og 0x62c080 kører
  if (rep.abandoned) {
    const fd = { ...rep, stats: [{ ...rep.stats[0], goals: 0xfd }, { ...rep.stats[1], goals: 0xfd }] as MatchReport['stats'] };
    cmAfterMatch(g, f, fd, squad, { cats: [0, 0], stats: false }, (p) => cmInMemory(g, p));
    cmDiscAfterMatch(g, f, fd);
    if (cmFitOn(g)) cmFitAfterMatch(g, f, fd);
    cmAbandoned(g, f);
    return;
  }
  const [hs, as] = rep.stats;
  const scorers: MatchResultShort['scorers'] = rep.events.filter((e) => e.k === 'goal').map((e) => (e.og ? [e.m, e.t, e.p!, 1] : [e.m, e.t, e.p!]));
  const gate = cmFinOn(g) ? cmGate(f, rep) : gateReceipts(f);
  recordResult(f, { hg: hs.goals, ag: as.goals, et: rep.et, ...(rep.et && rep.goals90 ? { ag90: rep.goals90[1] } : {}), pens: rep.pens, scorers, att: gate.att, gate: Math.round(gate.income), cards: [hs.yellows + as.yellows, hs.reds + as.reds] });
  recordsAfterMatch(f, rep, gate.att);
  achievementsAfterMatch(f, rep, gate.att);
  storyAfterMatch(f, rep, isBigMatch(f.home, f.away));
  if (g.humans) { recordH2H(f); botsAfterMatch(f); rivalryAfterMatch(f); }
  const comp = g.comps[f.comp];
  const isLeague = comp?.type === 'league';
  const played = new Set<number>();
  // (MODERN_PARITY 4) bonusserne 0x4ca6d0 (Finance::add_bonus) følger originalens økonomi – også nye 2026/27-spil (cmFinOn)
  const cm = (cmActive(g) && !g.draft) || cmFinOn(g);
  // (MODERN_PARITY 10) karantænerne efter originalens organer (cmDiscipline.ts): 2001-verdenen og nye 2026/27-spil i ægte tilstand (cmDiscOn –
  // for den originale database = cm); bonusserne nedenfor følger cm
  const disc = cmDiscOn(g);
  // konditionsmodulet (cmFitnessGame.ts): 2001-verdenen og 2026/27-spil i ægte tilstand (cmBodyOn) – karantænerne/bonusserne ovenfor følger cmActive
  const fit = cmFitOn(g);
  for (const line of rep.players) {
    const p = g.players[line.id];
    if (!p) continue;
    played.add(p.id);
    const s = p.stats;
    if (line.sub) s.subs++; else s.apps++;
    if (isLeague) { s.lgApps++; s.lgGoals += line.goals; s.lgAssists = (s.lgAssists ?? 0) + line.assists; s.lgRatingSum = (s.lgRatingSum ?? 0) + line.rating; s.lgRatingCount = (s.lgRatingCount ?? 0) + 1; if (rep.mom === p.id) s.lgMom = (s.lgMom ?? 0) + 1; }
    s.minutes += line.minutes;
    s.goals += line.goals;
    s.assists += line.assists;
    s.ratingSum += line.rating;
    s.ratingCount++;
    if (rep.mom === p.id) s.mom++;
    p.form = [...p.form, line.rating].slice(-5);
    if (p.contract?.appBonus || p.contract?.goalBonus || p.contract?.cleanSheetBonus || p.contract?.cmAssistBonus || p.addOn) afterAppearance(p, line.goals, cm ? cmKeeperConceded(line, rep) : rep.stats[1 - line.team].goals === 0, cm ? { assists: line.assists, pay: cmBonusPaid(g, f, line.team) } : undefined);
    // CM 01/02 "Fee after N League Apps.": PlayerStats 0x7c0d70 tæller hovedkontraktens word +0x3b (0x7c12b7–0x7c12de, ikke udlejet 0x4cf6d0)
    // kun i ligagrenen (kategori 2 eller 0x4b0700 – samme gren som indekset +0x20, ligakampene); 0x8c39f0 (0x8c3bda–0x8c3c44) læser +0x3b og
    // betaler via 0x8cb340, når klausulens N (post +8) = +0x3b. Før talte alle konkurrencekampe (også pokalkampe) klausulen ned.
    if (p.cmApps && isLeague) cmAppsAfterMatch(p, 'lg');
    // draft-liga: ingen træthed eller moral, der hænger ved – mange kampe kan spilles samme dag
    // (konditionsmodulet sætter konditionen og skaderne efter kampen i ægte tilstand med den originale database – cmFitAfterMatch nedenfor)
    if (!fit) p.condition = g.draft ? 100 : Math.max(20, Math.min(100, line.cond));
    const bannedBefore = p.banned;
    // den originale database i ægte tilstand: karantænerne efter originalens organer (cmDiscipline.ts, efter løkken)
    if (disc) { if (line.yellow) s.yellows++; if (line.red) { s.reds++; p.lastRed = g.date; } }
    if (line.yellow && !disc) {
      s.yellows++;
      p.yellowCount++;
      if (p.yellowCount >= 5) { p.banned = Math.max(p.banned, 1); p.yellowCount = 0; (p.banLog ??= []).push({ d: g.date, n: 1, red: false }); }
      else if (p.yellowCount === 4 && isHumanClub(p.club)) asOwner(p.club, () => addNews({ cat: 'injury', key: 'ban.oneAway', params: { player: pname(p) }, link: { kind: 'player', id: p.id } }));
    }
    if (line.red && !disc) { s.reds++; p.banned = Math.max(p.banned, rng.int(1, 3)); p.lastRed = g.date; p.appealed = false; (p.banLog ??= []).push({ d: g.date, n: p.banned, red: true }); if (p.banLog.length > 30) p.banLog.shift(); }
    // karantæne (CM 01/02: "[spiller] banned for [n] matches") – til spillerens egen manager
    if (disc && comp && line.red && isHumanClub(p.club) && (line.team === 0 ? hs.goals < as.goals : as.goals < hs.goals))
      asOwner(p.club, () => addNews({ cat: 'general', key: 'media.redCostly', params: { player: pname(p), club: g.clubs[p.club]?.name ?? '' }, link: { kind: 'player', id: p.id } }));
    if (!disc && p.banned > bannedBefore && isHumanClub(p.club)) {
      const n = p.banned;
      asOwner(p.club, () => addNews({ cat: 'injury', key: line.red ? 'ban.red' : 'ban.yellows', params: { player: pname(p), n, pid: p.id }, link: { kind: 'player', id: p.id } }));
      // "[spiller] indiscipline costs [klub] dear": rødt kort i et tabt opgør
      const lost = line.team === 0 ? hs.goals < as.goals : as.goals < hs.goals;
      if (line.red && lost) asOwner(p.club, () => addNews({ cat: 'general', key: 'media.redCostly', params: { player: pname(p), club: g.clubs[p.club]?.name ?? '' }, link: { kind: 'player', id: p.id } }));
    }
    // unge spillere: debut og en stor kamp ("Talented [spiller] given boost", "Youngster [spiller] praised")
    if (isHumanClub(p.club) && !g.draft) {
      const age = ageOn(p.dob, g.date);
      if (age <= 19 && s.apps + s.subs === 1 && (p.history?.length ?? 0) === 0 && !cmMediaOn(g)) // ægte tilstand: debutnyheden findes ikke i exe'en
        asOwner(p.club, () => addNews({ cat: 'youth', key: 'youth.debut', params: { player: pname(p), age }, link: { kind: 'player', id: p.id } }));
      // ægte tilstand: "Youngster <X> praised" (a398cc) er en mediehistorie – NewsItem 0xbdd fra 0x744240, overskriften i 0x744f80 (push @0x74a4a6),
      // ikke en kampkarakter-regel; skønnet (≤ 20 år, karakter ≥ 8,5) gav nyheder, originalen ikke har (divergenskø dq-29, 7/12)
      else if (age <= 20 && line.rating >= 8.5 && !cmMediaOn(g)) asOwner(p.club, () => addNews({ cat: 'general', key: 'media.youngsterPraised', params: { player: pname(p), age, rating: line.rating.toFixed(1) }, link: { kind: 'player', id: p.id } }));
    }
    if (line.injured && !fit) injure(p);
    const res = line.team === 0 ? Math.sign(hs.goals - as.goals) : Math.sign(as.goals - hs.goals);
    if (!g.draft) p.morale = Math.max(1, Math.min(20, p.morale + res * 0.8 + (line.rating >= 7.5 ? 0.6 : line.rating < 5.8 ? -0.5 : 0)));
  }
  // originalens spillerdata efter kampen (0x7c0d70 statistikken, 0x4ca6d0 kontraktens tællere) – kun den originale database i ægte tilstand,
  // ingen tal fra spillets rng (cmPlayerData.ts)
  cmAfterMatch(g, f, rep, squad, undefined, (p) => cmInMemory(g, p));
  // Discipline::process_match 0x55ca00 (0x6b60df – lige efter 0x4ca6d0, før konditionsmodulet 0x62c080): karantænerne (cmDiscipline.ts)
  cmDiscAfterMatch(g, f, rep);
  // AWARD_MANAGER::process_fixture 0x4134c0 + Staff_Records 0x868830: priserne (månedens karakterer, ligaens tal, managernes point – cmAwards.ts)
  cmAwardsAfterMatch(g, f, rep);
  // 0x8c39f0: arbejdstilladelsens historik (kampe spillet/ikke spillet – cmPermit.ts)
  cmPermitAfterMatch(g, f, rep, (p) => !!p.injury || p.banned > 0);
  // Comp_Stats::record_match_result 0x4a070f–0x4a08bc: forbundets bøde for holdets kort i turneringen (cmBoardGame.ts)
  cmFaDisciplineAfterMatch(g, f, rep);
  // Comp_Stats::record_match_result 0x4a0bdb: klubben, spillerne sidst spillede for i pokalen (pokalbundne – cmEligibility.ts)
  cmCupTiedAfterMatch(g, f, rep);
  // 0x62c080: kampkonditionen, trætheden og kampens skader (konditionsmodulet, cmFitness.ts)
  if (fit) cmFitAfterMatch(g, f, rep);
  // 0x6951e0: bestyrelsen efter kampen (efter tabellen) – begge hold (cmBoardGame.ts)
  cmBoardAfterMatch(g, f, rep);
  // 0x7f8c00 (0x6b6195): menneskenes spejdere ser kampen, når en anmodet spiller er med (cmScout.ts)
  cmScoutMatch(g, f, rep);
  // 0x896290: taktiklistens statistik efter en kamp mellem to computerhold (gittermotorens valg fra pick_team/omrokeringen)
  if (cmLogic(g)) recordAiTactics(f.home, f.away, hs.goals, as.goals, (c) => isHumanClub(c) || c === g.userClub);
  // karantæner afsones for spillere der ikke spillede
  for (const club of [f.home, f.away]) {
    for (const p of squad(club)) {
      if (!disc && !played.has(p.id) && p.banned > 0) p.banned--;
      if (!played.has(p.id) && isHumanClub(club)) p.unhappy = Math.min(100, (p.unhappy ?? 0) + (p.attrs[42] > 13 ? 3 : 1) * unhappyMult(p));
      else if (played.has(p.id)) p.unhappy = Math.max(0, (p.unhappy ?? 0) - 5);
    }
  }
  // holdstatistik for ligaen (til Statistik-fanen)
  if (isLeague) {
    for (const [cid, me, opp] of [[f.home, hs, as], [f.away, as, hs]] as const) {
      const c = g.clubs[cid];
      if (!c) continue;
      const st = (c.lgStats ??= { n: 0, shots: 0, sot: 0, xg: 0, xga: 0, poss: 0, cs: 0, yel: 0, red: 0 });
      st.n++; st.shots += me.shots; st.sot += me.onTarget; st.xg += me.xg; st.xga += opp.xg; st.poss += me.possession;
      if (opp.goals === 0) st.cs++;
      st.yel += me.yellows; st.red += me.reds;
    }
  }
  // præmiepenge i Europa
  if (comp?.type === 'continental' && cmFinOn(g) && typeof comp.meta?.cmEuro === 'string') {
    // originalens økonomi og originalens Europa (cmEurope.ts): præmierne betales kun af originalens kode – Cup::pay_round_prize_money 0x522240
    // (cmFinance.ts cupTieDone) og gruppe-/pointpengene (compHooks.prize). UEFA-fordelingen nedenfor kom oveni (PL £82m af £160m, orakel fin2026 £84m i alt).
    // dq-05 (7/12): også på 2001-databasen – CM Reborns egne sejrs-/rundepenge nedenfor (2,8M/800k) gik i saldoen uden nogen post (oraklet: saldoen
    // = posternes sum på hver dag; hos os +0,98M/+1,45M/+1,04M uden post for Aston Villa/Liverpool/Newcastle til 1/9-01, frø 1)
  } else if (comp?.type === 'continental' && modern26() && !g.econ) {
    // den kalibrerede moderne økonomi (econ26.ts): UEFA's 2025/26-fordeling – deltagelse og værdisøjle i ligafasen, resultatpræmier, runde-/finalebeløb
    const tie = f.tieId !== undefined ? comp.ties.find((t) => t.id === f.tieId) : undefined;
    const nLP = Number((comp.meta as { matchdays?: number } | undefined)?.matchdays ?? 8);
    for (const [cid, gf, ga] of [[f.home, hs.goals, as.goals], [f.away, as.goals, hs.goals]] as const) {
      const c = g.clubs[cid];
      const amount = Math.round(euroPrize(comp.id, f.stage, tie?.legs ?? 1, c.rep, nLP, gf, ga));
      // (MODERN_PARITY 4) med originalens økonomi (cmFinOn) i Prize Money-posten (£ med klubbens faktor) – ellers som før
      addPrize(c, amount);
    }
  } else if (comp?.type === 'continental') {
    const win = (comp.id === 'CL' ? 2_800_000 : 800_000) * econIncome();
    const draw = (comp.id === 'CL' ? 900_000 : 300_000) * econIncome();
    for (const [cid, gf, ga] of [[f.home, hs.goals, as.goals], [f.away, as.goals, hs.goals]] as const) {
      const c = g.clubs[cid];
      const amount = gf > ga ? win : gf === ga ? draw : 0;
      c.balance += amount + (f.stage?.startsWith('G') || f.stage === 'LP' ? 0 : win / 2);
      c.finance.prize += amount;
    }
  }
  // sponsorernes sejrsbonus
  if (isLeague && hs.goals !== as.goals) sponsorWinBonus(hs.goals > as.goals ? f.home : f.away);
  // menneskelige managere i kampen
  for (const club of [f.home, f.away]) {
    if (!isHumanClub(club) && club !== g.userClub) continue;
    asOwner(club, () => userMatchResult(f, rep));
  }
}

function userMatchResult(f: Fixture, rep: MatchReport) {
  const g = gs();
  const [hs, as] = rep.stats;
  const comp = g.comps[f.comp];
  {
    const userHome = f.home === g.userClub;
    const opp = userHome ? f.away : f.home;
    const scored = userHome ? hs.goals : as.goals;
    const conceded = userHome ? as.goals : hs.goals;
    // draft-liga: ingen bestyrelse, presse eller fans
    if (!g.draft) {
      if (!cmBoardOn(g)) boardAfterMatch(scored, conceded, opp, comp?.type ?? 'league', f.id);
      // "A scout from [klub] was spotted at your last match" (nyheden 0xfbd) kommer KUN fra ønskelisternes 0x83f3a0 → 0x587220 (cmShortlistGame.ts).
      // Det tidligere estimat her (30 % efter hver kamp) er fjernet; trækket bevares, så tilfældighederne i gamle spil er uændrede.
      rng.chance(0.3);
      recordRivalry(opp, scored, conceded);
      resolvePressPromise(f.id, scored, conceded);
      if (legacyExtended()) invitePress(f, 'post');
      if (legacyExtended()) fansAfterMatch(g.userClub, scored, conceded, squadStrength(g.userClub), squadStrength(opp), isBigMatch(g.userClub, opp));
    }
    knowledgeAfterMatch(opp, rep.players.filter((l) => l.team === (userHome ? 1 : 0)).map((l) => l.id));
    g.reports[f.id] = rep;
    const key = scored > conceded ? 'match.won' : scored === conceded ? 'match.drew' : 'match.lost';
    // ægte CM 01/02 (den originale database): ingen nyhed om egne kampresultater – resultatet står på kampdagen
    if (!cmMediaOn(g)) addNews({ cat: 'match', key, params: { opp: g.clubs[opp].name, score: `${scored}-${conceded}`, comp: comp?.name ?? '', club: g.clubs[g.userClub]?.short ?? '', ha: userHome ? 'h' : 'a' }, link: { kind: 'fixture', id: f.id } });
    for (const line of rep.players) {
      // den originale database i ægte tilstand: konditionsmodulet sender originalens ene skadenyhed (cmFitnessGame.ts) – ikke også denne
      if (line.injured && g.players[line.id]?.club === g.userClub && !cmFitOn(g)) {
        const p = g.players[line.id];
        addNews({ cat: 'injury', key: 'news.injury', params: { fid: f.id, player: pname(p), injury: p.injury?.key ?? 'bruise', days: p.injury?.days ?? 0, club: g.clubs[g.userClub]?.short ?? '', opp: g.clubs[opp].name, score: `${scored}-${conceded}`, comp: comp?.name ?? '', res: key.slice(6) }, link: { kind: 'player', id: p.id } });
      }
    }
  }
}

/** Storkamp/topopgør: to af ligaens fire største klubber med næsten samme omdømme */
export function isBigMatch(a: number, b: number): boolean {
  const g = gs();
  const A = g.clubs[a], B = g.clubs[b];
  if (!A || !B || A.league !== B.league || Math.abs(A.rep - B.rep) > 6) return false;
  const top = Object.values(g.clubs).filter((c) => c.league === A.league).sort((x, y) => y.rep - x.rep).slice(0, 4).map((c) => c.id);
  return top.includes(a) && top.includes(b);
}

function injure(p: Player) {
  const g = gs();
  const [key, lo, hi] = rng.weighted(INJURIES, (x) => x[3])!;
  let days = rng.int(lo, hi);
  // fysioterapeuter forkorter skader
  const physios = Object.values(g.staff).filter((s) => s.club === p.club && s.role === 'physio');
  const best = Math.max(5, ...physios.map((s) => s.attrs.physio));
  days = Math.max(1, Math.round(days * (1.15 - best / 40)));
  if (g.draft) { days = draftInjuryDays(days); if (!days) return; }
  p.injury = { key, days, total: days };
  (p.injuryLog ??= []).push({ d: g.date, k: key, days });
  if (p.injuryLog.length > 30) p.injuryLog.shift();
}

// ---------- dagsløkke ----------

export interface DayResult {
  match?: number; // brugerens kamp skal spilles
  stop?: string; // vigtig begivenhed ('dayStart'/'dayEnd': en kampdag, man følger – se `watchedDay`)
}

/**
 * CM 01/02: på dage, hvor ens liga, ens turneringer eller en europæisk finale spiller, stopper spillet ved
 * "Evening Fixtures" før kampene og ved resultaterne bagefter – også uden egen kamp. Dage med egen kamp går
 * den sædvanlige vej (kampdagen før kampen). Returnerer en af dagens kampe (til kampdagsskærmen) eller undefined.
 */
export function watchedDay(date: string): number | undefined {
  const g = gs();
  if (!g.userClub || g.draft) return undefined;
  const me = g.clubs[g.userClub];
  const fx = fixturesOn(date).map((id) => g.fixtures[id]).filter((f): f is Fixture => !!f);
  if (fx.some((f) => f.home === g.userClub || f.away === g.userClub)) return undefined; // egen kamp i dag
  const hit = fx.find((f) => {
    const c = g.comps[f.comp];
    return f.comp === me?.league || c?.clubs.includes(g.userClub) || (f.stage === 'F' && (c?.nation === -1 || c?.nation === me?.nation));
  });
  return hit?.id;
}

function newDay() { drain(newDayGen()); }
/** newDay som en dags generator (dayProgress.ts): yield mellem dagens trin – samme rækkefølge og tal */
function* newDayGen(): DayGen {
  const g = gs();
  // fyldspillerne (cmVirtual.ts) findes kun omkring kampene – de daglige systemer ser dem aldrig (0x90d6b0)
  cmVirtualClear(g);
  // MANAGER_MANAGER::daily_update 0x68f9c0 for dagen, der lige er spillet (efter dagens kampe – cmBoardGame.ts; kun den originale database i ægte tilstand)
  // turneringernes vt+0x14 0x6847c0 (før MANAGER_MANAGER): Champions League-gruppernes 0x684cd0 → statusnyheden (cmEurope.ts)
  cmEuroGroupsDaily(g);
  yield;
  // Cup::update_for_date 0x51f890 → 0x5851d0: Champions League's næste fase, når alle grupper/kvalifikationen er færdigspillet (cmEurope.ts)
  cmEuroDay(g, true);
  yield;
  cmBoardDaily(g);
  yield;
  // Weather::update_city_weather 0x922ee0 (tidspunkt 2, efter dagens kampe – cmWeather.ts)
  cmWxDaily(g);
  // NationalTeams::daily_update 0x76b100 (0x5cda20 – efter dagens kampe 0x5cd2f9 og vejret; udtagelserne ser kontrakternes +0x3d efter dagens kampe – cmIntl.ts)
  if (!g.draft && intlHooks.cmNtDayGen) yield* intlHooks.cmNtDayGen();
  g.date = addDays(g.date, 1);
  // MANAGER_MANAGER 0x6abef0 (appellernes svar) og karantænerne for klubbernes næste kamp (cmDiscipline.ts)
  cmDiscDaily(g);
  g.dayDone = false;
  const d = g.date;
  dayProg(0.01, 'daily');
  yield;
  // draft-liga: kun kondition, moral og skader – ingen økonomi, transfers, bestyrelse eller ny sæson
  if (g.draft) { draftDay(); return; }
  // (16/11) den originale database i ægte tilstand: sæsonskiftet pr. land på nøglelandstabellens dag (cmSeason.ts – Europa 20/6, Norge 27/11 …),
  // kontrakterne og lejeaftalerne udløber dagligt; ellers alle lande 1/7
  if (cmSeasonOn(g)) { cmSeasonDaily(); yield; SLICE_STATS.phase = 'cmContractsDaily'; yield* cmContractsDailyGen(); } else if (month(d) === 7 && day(d) === 1) seasonRollover();
  yield;
  yield* intlDailyGen();
  yield;
  // ægte tilstand med den originale database: originalens baggrundskampe (fixture −2, 0x84be20 – cmReserves.ts); spillets egne reserve-
  // nyheder (reserves.ts – findes ikke i exe'en) kun i ældre spil uden originalens reservekampe (cmReserveMatches.ts)
  if (cmResOn(g)) { if (!RES_SKIP.on) { dayStep('reserves'); yield* cmResDailyGen(g); } } else if (!cmRsvOn(g)) reservesDaily();
  yield;
  // originalens reservekampe for de spilbare klubber (FIXTURE_MANAGER 0x5aaf00 → 0x7e6380 – cmReserveMatches.ts)
  if (cmRsvOn(g)) cmRsvDaily(g);
  // vinduerne lukket: frie agenter, ingen ville have, forsvinder til lavere rækker/udlandet
  if (day(d) === 2 && (month(d) === 9 || month(d) === 2)) freeAgentDrift();
  // daglige ting – i ægte tilstand med den originale database styrer originalens konditionsmodul kondition og skader (cmFitness.ts; AWOL er spillets egen)
  const cmFit = cmFitOn(g);
  // originalens daglige moral (cmPlayerData.ts moraleDay): 2001-verdenen og nye 2026/27-spil i ægte tilstand (cmMediaOn) – ældre 2026/27-spil glider som før
  const cmMorale = cmFit && cmMediaOn(g) && !MORALE_OFF;
  dayProg(0.02, 'daily');
  yield;
  SLICE_STATS.phase = 'cal';
  // League::update_for_date 0x6847c0: tv-flytningerne 4 uger frem (cmCalendar.ts – originalens skema for de engelske ligaer)
  cmCalendarDay(g);
  // (runde 10C) Europas lodtrækninger på deres dato (Cup::update_for_date 0x51f890 – cmEurope.ts); næste sæsons turneringer fra den første
  // lodtrækning i juni (CL-kvalifikationen 26/6 – før sæsonskiftet)
  SLICE_STATS.phase = 'euro';
  cmEuroNextSeason(g);
  cmEuroDay(g);
  SLICE_STATS.phase = 'cups';
  // (22/11) FA Cup'en som originalen: deltagerne 3/10 og runderne på deres lodtrækningsdato (competitions.ts)
  cmFaCupDay(g);
  // (30/11) English Vans Trophy (EngAutoglassTrophy – competitions.ts cmVansDay)
  cmVansDay(g);
  SLICE_STATS.phase = 'fit';
  cmFitDay(g);
  SLICE_STATS.phase = 'permit';
  cmPermitDaily(g);
  SLICE_STATS.phase = 'records';
  // Staff_Records ved turneringernes afslutning (mester/op-/nedrykning/pokal – gårsdagens sidste kampe, cmMedia.ts)
  cmRecordsDaily(g, squad);
  // 0x5cccd0 om tirsdagen: klubbernes omdømme efter ligaplaceringen (cmClubRepWeek.ts – lige før klubtabellen 0x5cd776)
  cmClubRepWeekly(g);
  // 0x5ce2d0's kontraktdel (+0x44/+0x45) og klubtabellen [0xae2d14] (cmPlayerData.ts)
  dayProg(DAY_AT.contracts, 'contracts');
  yield;
  yield* cmContractDailyGen(g, squad);
  // 0x5ce2d0's gren for ikke-spillerne: stabens omdømme og CA (cmStaffMove.ts)
  SLICE_STATS.phase = 'staffNp';
  yield* cmStaffNpDailyGen(g);
  yield;
  dayStep('clublessRep');
  // 0x5ce2d0's blok for spillerne uden kontraktklub (0x5d3539–0x5d366b): omdømmet falder mod CA'en (cmClublessRep.ts)
  cmClublessRepDaily(g);
  yield;
  dayStep('transferRules');
  // 0x5cdb2c (efter 0x4c7ac0): FIFA's nye transfersystem – nyhederne 6/8 og 1/9-2001, [0xa83608] = 5 (cmTransferRules.ts)
  cmTransferRulesDay(g);
  yield;
  // menneskets prøvetid (Offer Trial – 0x4ce4e0-svarene og prøvekontrakternes udløb 0x4c9b76, cmTrial.ts)
  cmTrialDaily(g);
  yield;
  // … og spillets eget udløb for dem, originalen ikke har i hukommelsen (season.ts)
  cmExpireOutsideDaily();
  // lejeaftaler i sæsonen (England: tre måneder, rules2001.ts) slutter – kun ægte tilstand med den originale database
  if (cmShortlistOn(g)) endDueLoansDaily();
  // 0x5ce0b0 (efter 0x5ce2d0): truppens moral efter førernes indflydelse og kontrakternes +0x44 (cmPlayerData.ts, runde 10A)
  cmSquadMoraleDaily(g, squad);
  yield;
  // 0x5ce2d0's udviklingsblok (0x5d38f9–0x5d578d) og træningens ugetæller 0x8b1730 (cmDevelop.ts) – erstatter training.ts' develop()
  dayStep('dev');
  cmDevDaily(g);
  yield;
  // Fine 0x5a5820 (0x5cdb05, lige før 0x5d6d10): de udløbne Discipline Player-poster og trænerens rapport (cmFine.ts)
  // 0x4190d0 (før 0x5a5820): de forsinkedes lister [AWOL+4]/[AWOL+8] (cmLate.ts)
  dayStep('lateList');
  cmLateListDaily(g);
  cmFineDaily(g);
  yield;
  // AWARD_MANAGER::process_date 0x413540 (EnglandAwards 0x579610/0x579900): månedens og årets priser (cmAwards.ts)
  dayStep('awards');
  yield* cmAwardsDailyGen(g);
  yield;
  // game_update_squad_relationships 0x5d6d10 (0x5cdb0a, efter 0x5ce2d0/0x5ce0b0): forholdene i trupperne (cmRelations.ts)
  dayStep('rel');
  cmRelDaily(g, squad, (p, flag) => { const c = p.cmContract; if (c) withFlagCtx(g, p, cmRand(g.seed ?? 0, p.id, Math.round(Date.parse(g.date + 'T00:00:00Z') / 86400000), 0x867700), () => cmFlagSet(c, flag)); });
  // 0x5d6aa0 (efter 0x5d6d10): for sent til træning – computerklubbernes bøder (cmLate.ts)
  cmLateDaily(g);
  yield;
  // FinanceTable::daily_update 0x59b9c0 (cmFinance.ts): søndagens løn/merchandise/sæsonkort, månedens poster, sæsonopdateringen
  dayProg(DAY_AT.finance, 'finance');
  yield;
  cmFinanceDay(g);
  yield;
  // Funds = Finance::get_transfer_budget 0x598800 (cmBudget.ts – originalen gemmer intet budget): menneskets klub(ber) hver dag, alle den 1.
  if (cmFinOn(g)) cmRefreshTransferBudgets(g, day(d) === 1 ? undefined : cmHumanClubIds(g));
  // PLAYER_REGEN (0x5cda73/0x5cda7a/0x5cdaa9, lige efter FinanceTable): pensioneringerne, regen-køen og dag 0/80/173/250's nye kandidater (cmRetire.ts)
  yield* cmRetireDailyGen(g);
  yield;
  yield* spawnDueRegensGen();
  yield;
  // 0x5cccd0's klubløkke (0x5cdcb4–0x5cdd6d: 0x844540, 0x83a730/0x83b6e0, 0x84a020 make_club_bids) kommer EFTER PLAYER_REGEN 0x7a59e0 (0x5cda73),
  // FinanceTable 0x59b9c0 (0x5cda66), 0x5ce2d0 (0x5cd9f1) og CONTRACT_MANAGER 0x4c7ac0 (0x5cd406) – computerens trupplan 0x83cb40 (cmSquadPlanGame.ts).
  // Før (til 4/12) kørte den først på dagen, før pensioneringerne: på spilstartens første dag bød klubberne på de spillende trænere Davis/Leworthy,
  // før pensionen var meldt (rækkens +0xb bit 0x10), og de skiftede i juli – i oraklet afviser 0x4cda70 buddet samme dag (staff-jobs runde 25)
  dayProg(DAY_AT.transfers, 'transfers');
  yield;
  yield* cmSquadPlanDailyGen(g);
  dayProg(DAY_AT.daily, 'daily');
  yield;
  dayStep('daily.players');
  for (const p of Object.values(g.players)) {
    if (p.injury && (!cmFit || p.injury.key === 'awol')) {
      p.injury.days--;
      // CM 01/02: "[spiller] resumes light training" – en uge før comeback fra en længere skade
      if (p.injury.days === 7 && (p.injury.total ?? 0) >= 21 && isHumanClub(p.club)) asOwner(p.club, () => addNews({ cat: 'injury', key: 'injury.lightTraining', params: { player: pname(p) }, link: { kind: 'player', id: p.id } }));
      if (p.injury.days <= 0) {
        const wasAwol = p.injury.key === 'awol';
        const injKey = p.injury.key;
        p.injury = null;
        if (!wasAwol) p.condition = Math.min(p.condition, 75);
        // CM 01/02: "Irwin resumes full training" – "Denis Irwin has begun full training following his foot injury."
        asOwner(p.club, () => addNews({ cat: 'injury', key: wasAwol ? 'awol.back' : 'news.recovered', params: wasAwol ? { player: pname(p), club: g.clubs[p.club]?.name ?? '' } : { player: pname(p), last: p.last, injury: injKey }, link: { kind: 'player', id: p.id } }));
      }
    }
    // restitution: en spiller med Natural Fitness 10 er klar igen 2-3 dage efter en kamp (som i CM 01/02, *estimeret*).
    // Før +4 + NF/4: med to kampe om ugen startede holdene trætte, og originalens knock-regel (< 40 % = sikkert knock) gav op til 10 skader i én kamp
    if (p.condition < 100 && !cmFit) p.condition = Math.min(100, p.condition + 9 + p.attrs[29] / 2);
    // (runde 10A) original DB i ægte tilstand: originalens daglige moral 0x5cf4c8 (cmPlayerData.ts moraleDay) i stedet for glidningen mod 13
    if (p.morale !== 13 && !(cmMorale && p.contract && p.cmContract && p.club && !cmGenerated(g, p))) p.morale += (13 - p.morale) * 0.02;
  }
  yield;
  dayStep('daily.auctions');
  if (g.humans) { resolveAuctions(); resolveSignings(); resolveStaffBids(); }
  yield;
  dayStep('daily.windowNews');
  forEachHuman(windowNews);
  yield;
  dayStep('daily.processOffers');
  forEachHuman(processOffers);
  yield;
  dayStep('daily.renewals');
  answerPendingRenewals();
  yield;
  if (cmStaffOn(g)) { dayStep('staffOffers'); cmStaffOffersDaily(g); yield; dayStep('staffMoves'); yield* cmStaffMovesDailyGen(g); yield; dayStep('ownStaff'); forEachHuman(() => cmOwnStaffContractsDaily(g)); }
  // CONTRACT_MANAGER::daily_update 0x4c7ac0 (0x5cd406) kører i 0x5cccd0 ved hvert tidspunkt lige EFTER TRANSFER_MANAGER 0x8c5880 (0x5cd3ee) –
  // og dermed efter klubløkken (0x5cdc5b–0x5cdd6d, der kører ved datoskiftet før dagens tidspunkt 0). 0x4c7ac0 gør kun noget i tidspunkt 0
  // (de faste datoer) og 2 (personløkken, beslutningerne, frigivelserne, værdierne 0x4c7ec5). Før (til 4/12) kørte den midt i dagsblokken,
  // før klubløkken: dagens frigivne/udløbne spillere var synlige for computerens trupplan og bud samme dag – i originalen først dagen efter.
  // CONTRACT_MANAGER 0x4c7ac0: computerklubbernes forlængelser, udløb og frigivelser (cmContractManager.ts)
  yield;
  dayStep('contractManager');
  yield* cmContractManagerDayGen(g);
  // 0x4c7ec5 (i 0x4c7ac0's tidspunkt 2): spillernes værdi +0x52 (0x4d0c60 – cmValueGame.ts)
  yield;
  dayStep('values');
  yield* cmValuesDailyGen(g);
  yield;
  dayStep('holiday');
  holidayDaily();
  yield;
  dayStep('squadNumbers');
  squadNumbersDaily();
  yield;
  dayStep('euroSquad');
  cmEuroRegDaily(g);   // 0x9058e0 (UefaSeeding 0x9035a0): computerklubbernes tilmelding
  euroSquadDaily();
  dayStep('jobTalks');
  if (!cmBoardOn(g)) forEachHuman(processJobTalks);
  forEachHuman(() => {
    expirePress();
    // pressemøde dagen før kampen
    for (const id of fixturesOn(addDays(d, 1))) {
      const f = g.fixtures[id];
      if (f && g.userClub && (f.home === g.userClub || f.away === g.userClub) && legacyExtended()) invitePress(f, 'pre');
    }
  });
  yield;
  dayStep('projects');
  completeProjects();
  // udvidet spil: træningslejre og prøvespillere (ikke i CM 01/02)
  if (legacyExtended()) { campDaily(); trialsDaily(); }
  dayProg(DAY_AT.market, 'market');
  yield;
  friendliesDaily();
  yield;
  // originalens venskabskampe for computerens klubber (Friendly::update 0x5c2460 – cmFriendly.ts; kun den originale database i ægte tilstand)
  cmFriendlyDay(g);
  yield;
  forEachHuman(aiBidsForListed);
  yield;
  aiPursuits();
  yield;
  if (weekday(d) === 4 && legacyExtended()) forEachHuman(aiLoanOptions);
  aiTransferTick();
  // mediets daglige rygter 0x754a30 (0x5cdd8f): dagens nye bud → køen, rygterne og computerens svar (cmRumours.ts)
  dayProg(DAY_AT.news, 'news');
  yield;
  dayStep('news.rumours');
  cmRumoursDaily(g);
  // 0x757c70 (0x5cdd9a): mediets log ryddes (poster > 100 dage, 0xbdf > rand(40) + 40)
  cmMediaLogDaily(g);
  yield;
  dayStep('news.scout');
  forEachHuman(scoutDaily);
  yield;
  dayStep('news.cmScout');
  // SCOUT_MANAGER::daily_update 0x7f8750: spejderanmodningerne (Scout Player) – originalens rapporter 0x138e (cmScout.ts)
  cmScoutDaily(g);
  yield;
  dayStep('news.tail');
  if (day(d) % 3 === 0 && !cmBoardOn(g)) fillVacancies();
  yield;
  dayStep('news.weekly');
  if (weekday(d) === 1) {
    forEachHuman(weeklyRumours);
    if (legacyExtended()) { forEachHuman(weeklyTransferDigest); forEachHuman(weeklySummary); weeklyPlayerContact(); }
    aiReleaseClauses();
    weeklyDevelopment();
    if (!cmFinOn(g)) weeklyWages();
  }
  yield;
  dayStep('news.monthly');
  if (day(d) === 1) {
    // original DB i ægte tilstand: originalens økonomi (cmFinanceDay nedenfor) i stedet for spillets løn/månedsindtægter
    snapshotFinanceMonth();
    yield; dayStep('m.values');
    if (!cmFinOn(g)) monthlyIncome();
    // CM 01/02 0x8caee0: transfersummernes månedlige rater
    if (cmMarketOn(g)) cmMonthlyInstalments();
    monthlyValues();
    yield; dayStep('m.dev');
    monthlyDevelopment();
    yield; dayStep('m.column');
    if (legacyExtended()) { monthlyPersonality(); monthlyWill(); fansMonthly(); }
    if (month(d) !== 7) monthlyColumn();
    yield; dayStep('m.awards');
    if (legacyExtended()) forEachHuman(boardMeeting);
    // den originale database i ægte tilstand: originalens priser (cmAwardsDaily) i stedet for spillets egne
    if (!cmAwOn(g)) { if (!(month(d) === 7)) monthlyAwards(); else snapshotMonth(); }
    yield; dayStep('m.reps');
    monthlyClubReps();
    yield; dayStep('m.shortlists');
    yield* refreshShortlistsGen();
    yield; dayStep('m.training');
    forEachHuman(() => {
      const { mismatches } = monthlyTrainingReport();
      const asst = Object.values(g.staff).find((s) => s.club === g.userClub && s.role === 'assistant');
      if (mismatches >= 3 && asst && month(d) % 3 === 1 && !cmMediaOn(g)) addNews({ cat: 'general', key: 'news.trainingAdvice', params: { coach: `${asst.first} ${asst.last}`, n: mismatches } });
    });
    // den originale database i ægte tilstand: originalens bestyrelse (cmBoardGame.ts) i stedet for spillets egne fyringer og jobmarked
    if (!cmBoardOn(g)) {
      forEachHuman(boardMonthly);
      if (month(d) >= 9 || month(d) <= 4) aiSackings();
      if (month(d) === 6) summerManagerChanges();
    }
    yield; dayStep('m.awol');
    awolMonthly();
    yield; dayStep('m.renewals');
    // den originale database i ægte tilstand: kun dem uden for CONTRACT_MANAGER, hver måned med fem måneders udsyn (udløbene følger landets sæson)
    if ((month(d) >= 1 && month(d) <= 5) || cmCmOn(g)) aiRenewals();
    if (month(d) === 1 || month(d) === 3) forEachHuman(contractReminders);
  }
  yield;
  dayStep('news.end');
  if (month(d) >= 1 && month(d) <= 5 && weekday(d) === 3) forEachHuman(aiBosman);
  // januar-tillægget til transferbudgettet er en moderne funktion (ikke i ægte CM 01/02)
  if (month(d) === 1 && day(d) === 1 && legacyExtended()) januaryBudgetTopUp();
  if (month(d) === 2 && day(d) === 1) youthPreview();
  if (month(d) === 3 && day(d) === 15) youthIntake();
  // AI-trupper fyldes op i sommer- og vinterpausen
  if ((month(d) === 7 || month(d) === 8 || month(d) === 1) && weekday(d) === 2) aiFillSquads(22);
}

/** menneskenes klubber (fyldspillerne i egen trup – cmVirtual.ts) */
function humanClubIds(): number[] {
  const g = gs();
  return [...new Set([g.userClub, ...(g.humans ?? []).map((h) => h.userClub)])].filter(Boolean);
}

/** Spil dagens kampe (undtagen brugerens) */
function playDay(): DayResult { return drain(playDayGen()); }
/** playDay som en dags generator (yield før hver kamp) */
function* playDayGen(): DayGen<DayResult> {
  const g = gs();
  let userMatch: number | undefined;
  // AI-managere (botter) træffer dagens beslutninger, inden der spilles
  if (g.humans) botsDaily();
  yield;
  // MATCH_DAY 0x6b3c10 → Weather::check_postponement 0x923630: kampe udsat på grund af vejret (cmWeather.ts) får en ny dato før dagens kampe
  dayStep('weather');
  cmWxPostponeDay(g);
  yield;
  const todays = fixturesOn(g.date);
  let fi = 0;
  for (const id of todays) {
    dayProg(DAY_AT.matches + (0.99 - DAY_AT.matches) * (fi++ / todays.length), 'matches', fi, todays.length);
    yield;
    const f = g.fixtures[id];
    if (!f || f.result || f.date !== g.date) continue;
    if ((!isMultiplayer(g) || g.localMp) && g.userClub && (f.home === g.userClub || f.away === g.userClub)) {
      userMatch = f.id;
      continue;
    }
    // multiplayer: menneskenes kampe simuleres med fuld kommentar, så de kan ses bagefter
    const human = isHumanClub(f.home) || isHumanClub(f.away);
    simulateFixture(f, !human, human);
  }
  // MATCH_DAY: en styret reservekamp er menneskets kamp (kun når han ikke allerede har en førsteholdskamp – én kamp pr. manager og dag)
  SLICE_STATS.phase = 'reserves';
  const rsvMine = yield* playReserveDayGen(userMatch === undefined && (!isMultiplayer(g) || g.localMp) ? g.userClub : undefined);
  if (rsvMine !== undefined) userMatch = rsvMine;
  if (userMatch !== undefined) {
    g.pendingFixture = userMatch;
    return { match: userMatch };
  }
  g.dayDone = true;
  return {};
}

/**
 * En menneskelig manager har overtaget en klub i et land, der ikke simuleres (ingen liga).
 * Landet gøres aktivt: ligaerne sættes op for indeværende sæson, og de kampe, der allerede
 * skulle have været spillet, simuleres med det samme (som AI-kampe), så tabellen er realistisk.
 * Pokalturneringen starter fra næste sæson.
 */
export function activateNation(nation: number) {
  const g = gs();
  if (g.activeNations.includes(nation)) return;
  g.activeNations.push(nation);
  const byLeague = new Map<string, number[]>();
  for (const c of Object.values(g.clubs)) if (c.nation === nation) (byLeague.get(c.league) ?? byLeague.set(c.league, []).get(c.league)!).push(c.id);
  const ids: string[] = [];
  // (16/11) den originale database i ægte tilstand: landets nuværende sæson (cmSeason.ts – Norge i januar: næste års sæson)
  const year = cmSeasonOn(g) ? cmSeasonForNewNation(g, nation) : g.season;
  if (cmSeasonOn(g) && !cmMainNation(g, nation)) (g.cmNatSeason ??= {})[nation] = year;
  for (const [id, clubs] of byLeague) {
    const m = g.leagues[id];
    if (!m || m.hidden || g.comps[id] || clubs.length < 4) continue;
    setupLeague(id, m.name, m.nation, m.tier, clubs, year);
    ids.push(id);
  }
  // indhent de kampe, der allerede skulle være spillet – uden at de tæller for menneskelige managere
  playOverdue(ids, g.dayDone ? addDays(g.date, 1) : g.date);
}

/** Turneringernes uspillede kampe før `before` (null = alle) spilles nu – et land, der gøres spilbart, kampene før spilstarten (forkørslen
 *  0x5cc850 spiller dem dag for dag fra 1/1) og ligaer/pokaler, der skal afsluttes ved landets sæsonskifte (cmSeason.ts). Kampene tæller ikke for
 *  menneskelige managere, og skader/karantæner/træthed fra dem rulles tilbage. En pokal trækker sin næste runde, når en runde er spillet –
 *  derfor gentages det, til der ikke er flere. */
/** `live` (3/12, forkørslen 0x5cc850 dag for dag – competitions.ts cmNatPrerunDay): dagens kampe i forkørslen – skader, karantæner og træthed
 *  bliver (Injury 0x62b7b0 heler dem dag for dag i forkørslen som Europas kampe – prerunPlay) */
export function playOverdue(compIds: string[], before: string | null, live = false) {
  const g = gs();
  if (!compIds.length) return;
  const ids = new Set(compIds);
  // Sæsonafslutningen har intet datoloft. Den samme udsatte kamp må
  // ikke flyttes én gang pr. runde i løkken for nye pokal-/playoffkampe.
  const deferred = new Set<number>();
  const due = () => Object.values(g.fixtures)
    .filter((f) => ids.has(f.comp) && !f.result && !deferred.has(f.id) && (before === null || f.date < before))
    .sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  let past = due();
  if (!past.length) return;
  const clubs = new Set<number>();
  for (const id of ids) for (const c of g.comps[id]?.clubs ?? []) clubs.add(c);
  const humans = [...clubs].map((c) => g.clubs[c]).filter((c) => c?.manager === -1);
  for (const c of humans) c.manager = 0;
  const userClub = g.userClub, pending = g.pendingFixture, tactic = g.tactic;
  g.userClub = 0;
  try {
    // kampene spilles alle på samme dag – skader, karantæner og træthed fra dem ville aldrig hele, og til sidst
    // stillede holdene uden spillere (MatchSim uden målmand gik ned). De hører fortiden til, så de rulles tilbage.
    // (den originale database i ægte tilstand: konditionsmodulets post cmFit holder skaden og konditionen – den rulles med tilbage)
    const keep = new Map<number, Pick<Player, 'injury' | 'banned' | 'yellowCount' | 'condition' | 'cmFit'>>();
    if (!live) for (const p of Object.values(g.players)) if (p.club && clubs.has(p.club)) keep.set(p.id, { injury: p.injury, banned: p.banned, yellowCount: p.yellowCount, condition: p.condition, cmFit: p.cmFit && structuredClone(p.cmFit) });
    for (let pass = 0; pass < 40 && past.length; pass++) {
      let k = 0;
      for (const f of past) {
        if (f.result || (before !== null && f.date >= before)) continue;
        if (live && ++k % 8 === 0) prerunSubProgress(k / past.length);
        if (!simulateFixture(f, true, false)) deferred.add(f.id);
        if (!live) for (const cid of [f.home, f.away]) for (const p of squad(cid)) { const b = keep.get(p.id); if (b) Object.assign(p, b, { cmFit: b.cmFit && structuredClone(b.cmFit) }); }
      }
      past = due();
    }
  } finally {
    g.userClub = userClub;
    g.pendingFixture = pending;
    if (live) g.tactic = tactic;
    for (const c of humans) c.manager = -1;
  }
}

/** Lande, der kan gøres spilbare midt i et spil (Game Options → Selected Leagues): mindst én synlig liga med 4+ klubber */
export function addableNations(): number[] {
  const g = gs();
  const count = new Map<string, number>();
  for (const c of Object.values(g.clubs)) count.set(c.league, (count.get(c.league) ?? 0) + 1);
  const out = new Set<number>();
  for (const [id, m] of Object.entries(g.leagues)) {
    if (m.hidden || g.activeNations.includes(m.nation) || (count.get(id) ?? 0) < 4) continue;
    out.add(m.nation);
  }
  return [...out];
}

/** Ligger en menneskelig managers klub i en liga uden turnering? Så startes landets ligaer */
function ensureHumanLeagues() {
  const g = gs();
  forEachHuman(() => {
    const c = g.clubs[g.userClub];
    if (c && !g.comps[c.league] && g.leagues[c.league]) activateNation(c.nation);
  });
}

/**
 * Manageren skifter klub (eller siger op) midt på en kampdag: den kamp, der ventede på ham, spilles
 * automatisk, så turneringen ikke går i stå – og den nye klub starter uden en "fremmed" kamp.
 */
export function playPendingAsAi() {
  const g = gs();
  const id = g.pendingFixture;
  g.pendingFixture = null;
  const f = id ? g.fixtures[id] : undefined;
  if (f && !f.result) simulateFixture(f, true, false);
}

/** Kampe for menneskets klub, hvis dato er passeret uden resultat: playDay venter kun på én kamp pr. dag for mennesket, så en anden kamp samme
 *  dag blev aldrig spillet (20/11: en FA Cup-omkamp lagt oven i en ligakamp – 37/38 ligakampe, og gemte spil står stadig sådan). Originalen
 *  har aldrig to kampe samme dag for en klub (add_fixture 0x5aa680 flytter den ene); sker det alligevel, spilles den med assistenten dagen efter. */
function playMissedUserFixtures() {
  const g = gs();
  if (!g.userClub) return;
  const missed = Object.values(g.fixtures).filter((f) => !f.result && f.date < g.date && f.comp !== 'FRIENDLY' && (f.home === g.userClub || f.away === g.userClub)
    && g.comps[f.comp] && !g.comps[f.comp].finished);
  for (const f of missed.sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id)) simulateFixture(f, true, false);
}

/** "Fortsæt" – én dag frem */
export function continueGame(pauseBefore?: (date: string) => boolean): DayResult { return drain(continueGameGen(pauseBefore)); }
/** continueGame som en dags generator (runUntil sliceMs – hovedtråden giver browseren plads undervejs) */
function* continueGameGen(pauseBefore?: (date: string) => boolean): DayGen<DayResult> {
  const g = gs();
  cmEuroCatchUp(g, (f) => simulateFixture(f, true, false));
  if (g.cmOverdue) cmPlayStartOverdue(g);
  ensureHumanLeagues();
  // gamle saves: en ventende kamp, der ikke er ens egen klubs (efter et jobskifte)
  if (g.pendingFixture) {
    const f = g.fixtures[g.pendingFixture];
    if (!f || f.result || (f.home !== g.userClub && f.away !== g.userClub)) playPendingAsAi();
  }
  if (g.pendingFixture) return { match: g.pendingFixture };
  if (!g.dayDone) return yield* playDayGen();
  playMissedUserFixtures();
  rsvDropPlayed();
  const lastNews = g.nextId.news;
  yield* newDayGen();
  yield;
  dayStep('virtualHumans');
  cmVirtualHumans(g, humanClubIds());
  yield;
  dayStep('pauseBefore');
  // klassisk: stop før dagens kampe (dayDone er stadig false – næste kald spiller dagen)
  if (pauseBefore?.(g.date)) return { stop: 'dayStart' };
  const r = yield* playDayGen();
  if (r.match) return r;
  const fresh = g.news.filter((n) => n.id >= lastNews);
  const important = fresh.find((n) => ['transfer.incomingBid', 'transfer.cmLoanOffer', 'transfer.bidAccepted', 'transfer.cmAccepted', 'transfer.cmLoanAccepted', 'transfer.cmAgrees', 'transfer.cmRejects', 'transfer.bidCountered', 'news.jobOffer', 'job.invite', 'board.sacked', 'board.sackedSeason', 'board.warning'].includes(n.key));
  if (important) return { stop: important.key };
  return {};
}

/** Brugerens kamp er spillet (live eller simuleret) */
export function finishUserMatch(rep: MatchReport) {
  const g = gs();
  const f = g.fixtures[g.pendingFixture!];
  if (f && !f.result) { if (f.comp === RSV_COMP) finishRsvMatch(f, rep); else applyMatchResult(f, rep); }
  g.pendingFixture = null;
  g.dayDone = true;
}

/** Simulér brugerens ventende kamp uden at se den (med kommentar, så kamprapporten har den) */
export function quickPlayUserMatch(): MatchReport | null {
  const g = gs();
  const f = g.fixtures[g.pendingFixture!];
  if (!f) return null;
  // på ferie vælger assistenten holdet, medmindre managerens udtagelse/taktik skal bruges ("Use current team selection/match tactics")
  const h = g.manager?.holiday;
  const assistant = !!h && !h.useSelection;
  const ownTactic = g.tactic;
  if (h && !h.useTactics && !h.useSelection) g.tactic = null;   // assistentens egen formation og elleve (gendannes efter kampen)
  const m = prepareMatch(f, assistant);
  if (h) g.tactic = ownTactic;   // assistentens valg gælder kun kampen – managerens egen taktik røres ikke
  if (emptyMatchSide(m) !== undefined) return null;
  const live = makeMatch(m.home, m.away, { commentary: true, neutral: m.neutral, needsWinner: m.needsWinner, importance: m.importance, var: m.var, weather: m.weather, aggregate: m.aggregate, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, aiSubs: [true, true], date: g.date }, userRng(f));
  // originalens pick_team skriver assistentens udtagelse ind i klubbens taktik: trupskærmen viser bagefter de 11 på pladserne og bænken
  // (SB1–…) – også efter en ferie (ejeren 30/11). Læses før kampen, så udskiftninger ikke tæller; kampen selv røres ikke.
  const picked = h ? live.teams[f.home === g.userClub ? 0 : 1]?.tactic : undefined;
  const pickedLineup = picked?.lineup.slice(), pickedBench = picked?.bench.slice();
  const rep = live.runToEnd();
  if (h && picked && pickedLineup && pickedBench && g.userClub) {
    g.tactic = g.tactic && g.tactic.lineup.length === pickedLineup.length ? { ...g.tactic, lineup: pickedLineup, bench: pickedBench } : { ...picked, lineup: pickedLineup, bench: pickedBench };
  }
  finishUserMatch(rep);
  return rep;
}

/** Spring frem til næste kamp. Kører i bidder så UI'et forbliver responsivt. */
/** Rene informationsnyheder (andre klubbers handler, trænerskifter, klummer, kåringer …) stopper ikke Fortsæt */
const INFO_KEYS = new Set(['res.win', 'res.draw', 'res.loss', 
  'transfer.done', 'transfer.freeDone', 'transfer.loanDone', 'news.managerSacked', 'news.managerHired', 'mgr.poached', 'column.month',
  'award.monthPlayer', 'award.monthManager', 'award.ballonDor', 'news.champions', 'news.cupWin', 'news.playoffWin', 'rumour.interest',
  'news.retired', 'news.youth', 'war.headline', 'war.result', 'war.staffHeadline', 'war.staffResult', 'transfer.digest', 'transfer.digestOne', 'ffp.sanction', 'news.promoted', 'news.relegated', 'news.split', 'press.report', 'press.reportPlain', 'news.recovered',
]);
export function needsAttention(n: NewsItem): boolean {
  if (!INFO_KEYS.has(n.key)) return true;
  // egne handler er vigtige
  const me = gs().clubs[gs().userClub]?.name;
  return !!me && (n.params.to === me || n.params.from === me || n.params.club === me);
}

/** en dag i hovedtråden i bidder: generatoren regner, til der er gået `sliceMs`, og giver så browseren plads (tegning, klik, fremdriftsbjælken);
 *  imens står IN_DAY (autogemmet venter – et gem midt i dagen ville være en halv dag). Rører hverken rækkefølgen eller tilfældighederne. */
async function sliceDay(it: DayGen<DayResult>, sliceMs: number, game: GameState): Promise<DayResult> {
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  let t = now();
  IN_DAY.on = true;
  try {
    for (;;) {
      const t1 = now(), ph = SLICE_STATS.phase;
      const r = it.next();
      const dt = now() - t1;
      if (dt > SLICE_STATS.maxMs) { SLICE_STATS.maxMs = dt; SLICE_STATS.maxAt = `${ph}→${SLICE_STATS.phase}${r.done ? ' (end)' : ''}`; }
      if (r.done) return r.value;
      if (now() - t >= sliceMs) {
        await new Promise((res) => setTimeout(res, 0));
        // Næste trin bruger gs() og de globale indekser. Selv samme gem genindlæst er et andet spilobjekt.
        if (!hasGame() || gs() !== game) return { stop: 'gameChanged' };
        t = now();
      }
    }
  } finally { IN_DAY.on = false; }
}

export async function runUntil(opts: { untilDate?: string; untilMatch?: boolean; untilNews?: boolean; maxDays?: number; autoPlay?: boolean; onProgress?: (date: string) => void; shouldStop?: () => boolean; minOneDay?: boolean; watchDays?: boolean;
  /** (hovedtråden, telefoner) giv browseren plads, når dagen har regnet så mange ms – samme spil (dayProgress.ts) */ sliceMs?: number;
  /** Efter browserens pause, lige før en ny dag: vent på evt. gem ved faneskift. */
  beforeDay?: () => Promise<boolean> | undefined;
  /** efter hver færdig dag (før næste): fx telefonens gem (ui/dayRunner.ts) */ afterDay?: () => Promise<void> }): Promise<DayResult> {
  const g = gs();
  let steps = 0;
  const firstNews = g.nextId.news;
  const startDate = g.date;
  const startClub = g.userClub;
  for (;;) {
    if (!hasGame() || gs() !== g) return { stop: 'gameChanged' };
    // fyret undervejs (fx på ferie): stop, så fyringen ses – før kørte ferien videre, og assistenten søgte job hos klubben, der lige
    // havde fyret ham (ejerens test 16/11; *estimeret*: originalen afbryder ferien ved fyringen)
    if (startClub && !g.userClub && g.dayDone) return { stop: 'news' };
    // stop når der er kommet en ny ulæst besked (Fortsæt: kør til der sker noget)
    if (opts.untilNews && g.dayDone && g.news.some((n) => n.id >= firstNews && !n.read && needsAttention(n))) return { stop: 'news' };
    if (opts.maxDays && g.dayDone && daysBetween(startDate, g.date) >= opts.maxDays) return {};
    // (30/11) et klik før første dag er begyndt afbryder først efter den dag (som originalen: dagen i gang færdiggøres) – aldrig 0 dage
    if ((steps > 0 || !opts.minOneDay) && opts.shouldStop?.()) return {};
    if (opts.untilDate && g.date >= opts.untilDate && g.dayDone && !g.pendingFixture) return {};
    const pending = opts.beforeDay?.();
    if (pending && (!await pending || !hasGame() || gs() !== g)) return { stop: 'gameChanged' };
    const paused = !g.dayDone && !g.pendingFixture;
    const clubWatch = opts.watchDays && !opts.autoPlay ? (d: string) => watchedDay(d) !== undefined : undefined;
    // slutrundedage (VM/EM …) stopper også – på resultaterne, da landskampene spilles i newDay
    const watch = clubWatch ? (d: string) => clubWatch(d) || intlDayResults(d).length > 0 : undefined;
    const r = opts.sliceMs ? await sliceDay(continueGameGen(watch), opts.sliceMs, g) : continueGame(watch);
    if (r.stop === 'gameChanged' || !hasGame() || gs() !== g) return { stop: 'gameChanged' };
    // en fulgt kampdag er spillet færdig: vis resultaterne
    if (paused && clubWatch && g.dayDone && clubWatch(g.date)) return { stop: 'dayEnd' };
    if (r.match !== undefined) {
      if (opts.autoPlay) {
        if (!quickPlayUserMatch()) return r;
      } else return r;
    }
    if (r.stop && !opts.autoPlay) return r;
    if (!g.userClub && opts.untilMatch) {
      // arbejdsløs: stop ved jobtilbud
      if (g.jobOffers.length) return { stop: 'news.jobOffer' };
    }
    // hver dag giver pladsen tilbage, så fremdriftsbjælken kan tegnes og siden ikke fryser
    if (++steps) {
      opts.onProgress?.(g.date);
      if (!hasGame() || gs() !== g) return { stop: 'gameChanged' };
      if (opts.afterDay) await opts.afterDay();
      await new Promise((res) => setTimeout(res, 0));
    }
    if (steps > 800) return {};
  }
}

export function availableForSelection(p: Player) {
  return available(p);
}

// ---------- online multiplayer ----------


/**
 * Ét multiplayer-"træk": spil dage frem til og med næste dag hvor en menneskelig manager har kamp,
 * eller til en manager får noget at forholde sig til – samme regel som Fortsæt i singleplayer (højst 14 dage).
 */
export function mpAdvance(): { days: number; reason: string } {
  const g = gs();
  const startNews = g.nextId.news;
  // forrige træk stoppede på en kampdag: menneskenes kampe er spillet live (resultaterne kom som handlinger) –
  // de kampe, ingen nåede at spille, simuleres nu, og dagen gøres færdig
  if (!g.dayDone) finishMatchDay();
  // draft-liga: sæsonen er slut – næste draft begynder
  if (g.draft && draftSeasonCheck()) return { days: 0, reason: 'season' };
  for (let i = 1; i <= 14; i++) {
    newDay();
    cmVirtualHumans(g, humanClubIds());
    const humanFixtures = fixturesOn(g.date).filter((id) => {
      const f = g.fixtures[id];
      return f && !f.result && ((isHumanClub(f.home) && !isBotClub(f.home)) || (isHumanClub(f.away) && !isBotClub(f.away)));
    });
    if (humanFixtures.length) {
      // kampdag: AI-kampene spilles nu, menneskenes kampe venter – hver manager spiller sin egen live
      if (g.humans) botsDaily();
      for (const id of fixturesOn(g.date)) {
        const f = g.fixtures[id];
        if (!f || f.result || f.date !== g.date || humanFixtures.includes(id)) continue;
        simulateFixture(f, true, false);
      }
      playReserveDay();
      for (const h of g.humans ?? []) {
        if (h.bot) continue;
        withHuman(h.pid, () => {
          const mine = humanFixtures.find((id) => g.fixtures[id].home === g.userClub || g.fixtures[id].away === g.userClub);
          g.pendingFixture = mine ?? null;
        });
      }
      return { days: i, reason: 'match' };
    }
    playDay();
    g.dayDone = true;
    g.pendingFixture = null;
    if (g.draft && draftSeasonCheck()) return { days: i, reason: 'season' };
    let important = false;
    // som i singleplayer: stop så snart en manager får noget at forholde sig til (bud, pressemøde, bestyrelse, jobtilbud …)
    for (const h of g.humans ?? []) if (!h.bot) withHuman(h.pid, () => { if (g.news.some((n) => n.id >= startNews && !n.read && needsAttention(n))) important = true; });
    if (important) return { days: i, reason: 'news' };
  }
  return { days: 14, reason: 'limit' };
}

/** Kampdagen gøres færdig: kampe uden resultat (manageren nåede ikke at spille) simuleres med assistenten */
function finishMatchDay() {
  const g = gs();
  playReserveDay();
  for (const id of fixturesOn(g.date)) {
    const f = g.fixtures[id];
    if (!f || f.result || f.date !== g.date) continue;
    const human = isHumanClub(f.home) || isHumanClub(f.away);
    // Kun værten afslutter den fælles kampdag. En uspillelig kamp, der
    // ventede på en manager, må ikke efterlades på gårsdagens dato.
    if (!simulateFixture(f, true, human) && f.date === g.date) skipEmptyFixture(g, f);
  }
  for (const h of g.humans ?? []) withHuman(h.pid, () => { g.pendingFixture = null; });
  g.pendingFixture = null;
  g.dayDone = true;
}

/**
 * Manageren har spillet sin kamp (live eller hurtigt resultat). I online-spil sendes resultatet som en handling,
 * så værten lægger præcis samme resultat ind – dagen gøres først færdig i næste træk.
 */
export function submitMatchResult(fixture: number, rep: MatchReport) {
  const g = gs();
  const f = g.fixtures[fixture];
  if (!f || f.result || (f.home !== g.userClub && f.away !== g.userClub)) return;
  if (!isMultiplayer(g) || g.localMp) {
    if (g.pendingFixture === fixture) finishUserMatch(rep);
    else applyMatchResult(f, rep);
    return;
  }
  applyMatchResult(f, rep);
  if (g.pendingFixture === fixture) g.pendingFixture = null;
}

/** Hurtigt resultat for den ventende kamp – uden at se den */
export function quickReport(onEmpty?: (club: number) => void): MatchReport | null {
  const g = gs();
  const f = g.fixtures[g.pendingFixture!];
  if (!f) return null;
  const m = prepareMatch(f, false);
  const empty = emptyMatchSide(m);
  if (empty !== undefined) { onEmpty?.(empty); return null; }
  return makeMatch(m.home, m.away, { commentary: true, neutral: m.neutral, needsWinner: m.needsWinner, importance: m.importance, var: m.var, weather: m.weather, aggregate: m.aggregate, finish: m.finish, homeAdv: m.homeAdv, finSlope: m.finSlope, squash: m.squash, squashAtt: m.squashAtt, squashDef: m.squashDef, ease: m.ease, cards: m.cards, corners: m.corners, countBlocked: m.countBlocked, close: m.close, closeSlope: m.closeSlope, onTarget: m.onTarget, offside: m.offside, shotSpread: m.shotSpread, oneOnOneK: m.oneOnOneK, level: m.level, openDamp: m.openDamp, rules: m.rules, pitch: m.pitch, referee: m.referee, subs: maxSubs(), fixtureId: f.id, aiSubs: [true, true], date: g.date }, userRng(f)).runToEnd();
}

/** Mandag: ugens overblik – resultater, placering, økonomi, skader og de næste kampe */
function weeklySummary() {
  const g = gs();
  const c = g.clubs[g.userClub];
  if (!c) return;
  const since = addDays(g.date, -7);
  const mine = Object.values(g.fixtures).filter((f) => (f.home === c.id || f.away === c.id));
  const played = mine.filter((f) => f.result && f.date > since && f.date <= g.date).sort((a, b) => a.date.localeCompare(b.date));
  const results = played.map((f) => {
    const home = f.home === c.id;
    const gf = home ? f.result!.hg : f.result!.ag, ga = home ? f.result!.ag : f.result!.hg;
    const pens = f.result!.pens ? (home ? f.result!.pens[0] > f.result!.pens[1] : f.result!.pens[1] > f.result!.pens[0]) : null;
    const r = gf > ga || pens === true ? t('week.w') : gf < ga || pens === false ? t('week.l') : t('week.d');
    return `${r} ${gf}-${ga} ${g.clubs[home ? f.away : f.home]?.short ?? ''}`;
  }).join(' · ');
  const comp = g.comps[c.league];
  const pos = comp ? leagueRows(comp).findIndex((r) => r.club === c.id) + 1 : 0;
  const prev = g.manager.week;
  const move = !prev || !pos || prev.pos === pos ? t('week.posSame') : prev.pos > pos ? t('week.posUp', { n: prev.pos - pos }) : t('week.posDown', { n: pos - prev.pos });
  const balance = prev ? c.balance - prev.balance : 0;
  const injured = squad(c.id).filter((p) => p.injury).length;
  const next = mine.filter((f) => !f.result && f.date > g.date).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 2)
    .map((f) => `${g.clubs[f.home === c.id ? f.away : f.home]?.short ?? ''} (${f.home === c.id ? t('week.home') : t('week.away')}, ${f.date.slice(8, 10)}/${f.date.slice(5, 7)})`).join(' · ');
  g.manager.week = { pos, balance: c.balance };
  if (!prev || !played.length) return; // første mandag (kun udgangspunktet) og uger uden kampe: ingen besked
  addNews({ cat: 'general', key: 'week.summary', params: { results: results || t('week.noGames'), pos, move, balance, injured, next: next || '–' } });
}

/** CM 01/02 "Go on holiday": assistenten svarer på bud og søger job efter managerens indstillinger */
function holidayDaily() {
  const g = gs();
  const h = g.manager?.holiday;
  if (!h || !g.userClub) return;
  // ægte tilstand: originalens svar (NewsItem::auto_respond 0x784100 → 0x84af00/0x8c8090 med ferievalgene, transfers.ts), og jobsøgningen
  // sker kun, når en stilling bliver ledig (add_job_vacancy 0x69c4e7 → apply_for_job, cmBoard.ts) – ikke ugentligt
  if (cmMarketOn(g)) cmHolidayAnswerBids();
  if (!cmMarketOn(g)) for (const o of g.offers.filter((x) => x.status === 'pending' && x.seller === g.userClub)) {
    const p = g.players[o.player];
    if (h.rejectAll) respondToOffer(o.id, 'reject');
    else if (h.rejectBelow && p && !o.loan && o.fee < askingPrice(p)) respondToOffer(o.id, 'reject');
  }
  // assistentens køb (kun hvis "Do not buy any players" er fra; "Only buy players from shortlist" begrænser til ønskelisten)
  // (med originalens marked byder ønskelisterne 0x84a020 selv for menneskets klub på ferie – cmHoliday.ts holidayClub – ikke assistentens frie agenter herunder)
  if (!h.noBuy && !(cmMarketOn(g) && HOLIDAY_AI)) holidaySignings(!!h.onlyShortlist);
  // søg en ledig stilling i en klub med større omdømme (højst én om ugen)
  const myRep = g.clubs[g.userClub]?.rep ?? 0;
  if (h.applyJobs && g.date.endsWith('1') && !cmBoardOn(g)) {
    const cid = (g.vacancies ?? []).filter((c) => (g.clubs[c]?.rep ?? 0) > myRep + 5 && !g.manager.jobTalks?.[c]).sort((a, b) => g.clubs[b].rep - g.clubs[a].rep)[0];
    if (cid) applyForJob(cid);
  }
}

// (runde 10C) forkørslen af Europas kampe før spillets start (newgame.ts kalder krogen; continueGame tager dem, hvis krogen manglede)
// (28/11) forkørslens kampe ændrer ikke managerens udtagelse: spillet starter med 442_default uden spillere (newgame.ts cmLoadPreset – originalens
// startbillede), også når menneskets klub har en kamp før startdatoen (2026/27 med England først og en dansk klub: venskabskampe 5/7 og 9/7 før
// start 11/7). Før gemte userTactic assistentens elleve fra forkørslen i g.tactic, så holdet var udtaget fra start (e2e/authentic.test).
const prerunPlay = (f: Fixture): void => {
  const g = gs();
  const own = g.tactic;
  try { simulateFixture(f, true, false); } finally { g.tactic = own; }
};
compHooks.euroCatchUp = (g) => cmEuroCatchUp(g, prerunPlay);
compHooks.euroPrerunDay = (g, iso) => cmEuroPlayDay(g, iso, prerunPlay);
compHooks.friendlyPrerunDay = (g, iso, slot) => cmFriendlyPrerunDay(g, iso, slot, prerunPlay);
compHooks.playOverdue = playOverdue;
// klubøkonomiens begivenheder (cmFinEvents.ts): transferbudgettet 0x598800 og betalingsstandsningens værdier
finHooks.budget = cmTransferBudgetRaw;
finHooks.receivership = cmReceivershipValues;
