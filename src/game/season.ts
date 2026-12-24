// Sæsonskifte: priser, historik, op/nedrykning, kontrakter, pensioneringer, regens.
import { cmOfficialsSeasonStart } from './cmOfficials';
import { bumpScan } from './scanEpoch';
import { cmDiscSeason, cmDiscSeasonDay } from './cmDiscipline';
import { cmBoardOn, cmBoardSeasonSetup } from './cmBoardGame';
import { archiveCmStats, cmActive, cmLogic, cmMarketOn, cmMediaOn, cmRand } from './cmPlayerData';
import { applyInitialContract, initContractBytes, initContractInput, initialContract_85e960 } from './cmContractInit';
import { cmVirtualOn } from './cmVirtual';
import { cmShortlistOn, cmSlLoanBatchBegin, cmSlLoanBatchDirty, cmSlLoanBatchEnd, cmSlLoanEnded, cmSlLoanPrepGen } from './cmShortlistGame';
import { cmRetireOn } from './cmRetire';
import { addFavClub, chairAddFav, movePersonRefs, personKey } from './cmRelations';
import { cmRegenDue, cmRegenPlan, repMem as cmRegenRepMem, STAFF_ATTRS } from './cmRegen';
import { ATTRS } from './attributes';
import { CM_INT_OFFSETS } from './playerInit';
import { REC_KEYS, cmIntSync, recOf, regenRebalanceRec } from './cmTraining';
import { cmCmOn, cmCmScope } from './cmContractManager';
import { cmRegenWage, cmRegenWages, withRegenScan } from './cmWageGame';
import { cmGbp } from './cmMoney';
import { splitReserves } from './reserves';
import { hasReserveTeam } from './cmBTeam';
import { storeSeasonRecords } from './clubHistory';
import { storeCompRecords } from './compHistory';
import { boardEventsSeason, isOriginal2001, noteLoanEnd } from './rules2001';
import { recordsAfterMove, recordsSeasonEnd, retireIntoStaff } from './records';
import { cmNpAssignGen } from './cmStaffRetire';
import { achievementsSeasonEnd, unlock } from './achievements';
import { storyAdd, storySeasonEnd } from './story';
import { finalOrder, promotionOrder, leagueRows } from './competitions';
import { ageOn } from './dates';
import { emptyStats, makePlayer, randomDob, randomName, randomSub, type SubPos } from './data/generate';
import { LEAGUE_RULES } from './leagues';
import { cmNonLeagueRollover } from './cmNonLeague';
import { Rng, hash, hash01, rng } from './rng';
import { addNews, addPlayer, newsRelevant, gs, movePlacement, pushCareerLine, rebuildIndexes, removePlayer, setClub, squad } from './state';
import { cmLeagueNewsOn } from './cmLeagueNews';
export { pushCareerLine };
import { fansOnDeparture } from './fans';
import { boardSeasonEnd, setBoardExpectation, strengthRank } from './board';
import { seasonCareers } from './careers';
import { computeSeasonScore, recordSeasonScore, startScoreSeason } from './rating';
import { cmBeforeRollover, cmFinOn, cmLeagueTv, nationLoaded } from './cmFinance';
import { cmCrowdSeason } from './cmCrowdSeason';
import { ffpReview, newSeasonBudgets, seasonPrizeMoney, sponsorSeasonBonus } from './finance';
import { fillSquad, setupSeasonComps } from './newgame';
import { aiFillSquads, exerciseLoanOption } from './transfers';
import { seasonWageClauses } from './clauses';
import { clubLevel } from './scouting';
import { CHALLENGES } from './challenges';
import { monthlyAwards, seasonGala, surpriseOfSeason, teamOfYear } from './awards';
import { cmAwardsRollover, cmAwOn } from './cmAwards';
import { initKnowledge, knowFull } from './scouting';
import { cmKnowOn } from './cmKnow';
import type { Club, Competition, GameState, Player, RegenSeed, SeasonFinance, SeasonSummary } from './types';
import { subPos } from './data/cm0102';
import { asOwner, forEachHuman, isHumanClub } from './humans';
import { econ } from './econ';
import { legacyExtended } from './rules';
import { cmEuroPrepareNext, cmEuroRolloverStart } from './cmEurope';
import { cmMainNation, cmNatSeason, cmSeasonDue, cmSeasonOn, seasonYearAfter } from './cmSeason';
import { compHooks } from './hooks';
import { drain, type DayGen } from './dayProgress';

const pname = (p: Player) => `${p.first} ${p.last}`.trim();

export function avgRating(p: Player) {
  return p.stats.ratingCount ? p.stats.ratingSum / p.stats.ratingCount : 0;
}

/** Tilskuere til hver klubs hjemmekampe i ligaen denne sæson */
export function homeAttendance(): Map<number, { sum: number; n: number }> {
  const g = gs();
  const map = new Map<number, { sum: number; n: number }>();
  for (const f of Object.values(g.fixtures)) {
    if (!f.result?.att || g.comps[f.comp]?.type !== 'league') continue;
    const e = map.get(f.home) ?? { sum: 0, n: 0 };
    e.sum += f.result.att;
    e.n++;
    map.set(f.home, e);
  }
  return map;
}

/** Sæsonens priser og historik pr. turnering */
function seasonAwards(sc: Scope | null = null): SeasonSummary {
  const g = gs();
  const sum: SeasonSummary = { season: g.season, comps: [] };
  const att = homeAttendance();
  for (const comp of Object.values(g.comps)) {
    if (!comp.winner || (sc && !sc.comps.has(comp.id))) continue;
    const entry: SeasonSummary['comps'][number] = { id: comp.id, name: comp.name, winner: comp.winner };
    if (comp.type === 'league') {
      const order = finalOrder(comp);
      entry.runnerUp = order[1];
      const players = order.flatMap((cid) => squad(cid));
      const top = players.slice().sort((a, b) => b.stats.lgGoals - a.stats.lgGoals)[0];
      if (top) entry.topScorer = [top.id, top.stats.lgGoals];
      const eligible = players.filter((p) => p.stats.lgApps >= Math.max(8, comp.table[0]?.p * 0.5));
      const best = eligible.slice().sort((a, b) => avgRating(b) + b.stats.lgGoals * 0.02 - (avgRating(a) + a.stats.lgGoals * 0.02))[0];
      if (best) entry.best = best.id;
      const young = eligible.filter((p) => ageOn(p.dob, g.date) <= 21).sort((a, b) => avgRating(b) - avgRating(a))[0];
      if (young) entry.young = young.id;
      entry.teamOfYear = teamOfYear(comp);
      entry.surprise = surpriseOfSeason(comp);
      // klubhistorik (med sæsonens økonomi og tilskuere)
      order.forEach((cid, i) => {
        const row = comp.table.find((r) => r.club === cid);
        const c = g.clubs[cid];
        const f = c.finance;
        const a = att.get(cid);
        const fin: SeasonFinance = {
          gate: Math.round(f.gate), tv: Math.round(f.tv), sponsor: Math.round(f.sponsor), merch: Math.round(f.merch), prize: Math.round(f.prize),
          wages: Math.round(f.wages), sales: Math.round(f.transfersIn), buys: Math.round(f.transfersOut), other: Math.round(f.other),
          avgAtt: a ? Math.round(a.sum / a.n) : 0, seats: c.seats, homeGames: a?.n ?? 0, ticket: c.ticketPrice, balance: Math.round(c.balance),
        };
        c.history.push({ season: g.season, league: comp.id, pos: i + 1, pts: row?.pts ?? 0, fin });
      });
      forEachHuman(() => {
        if (!g.userClub || !order.includes(g.userClub)) return;
        if (best) addNews({ cat: 'award', key: 'award.playerOfYear', params: { player: pname(best), comp: comp.name }, link: { kind: 'player', id: best.id } });
        if (top) addNews({ cat: 'award', key: 'award.topScorer', params: { player: pname(top), goals: top.stats.lgGoals, comp: comp.name }, link: { kind: 'player', id: top.id } });
      });
    } else {
      entry.runnerUp = comp.meta?.runnerUp as number | undefined;
    }
    forEachHuman(() => {
      if (g.userClub && comp.winner === g.userClub && comp.type !== 'playoff') {
        g.manager.trophies.push({ season: g.season, comp: comp.name, club: g.userClub });
        storyAdd({ k: 'trophy', w: comp.type === 'league' || comp.type === 'continental' ? 12 : 9, p: { comp: comp.name } });
        unlock(comp.type === 'league' && comp.tier === 1 ? 'title' : comp.type === 'cup' ? 'cup' : comp.id === 'CL' ? 'clWin' : comp.type === 'league' ? 'promotion' : 'europe');
      }
    });
    sum.comps.push(entry);
  }
  return sum;
}

/** Op- og nedrykning. Returnerer nye ligatilhørsforhold */
function promotionRelegation(sc: Scope | null = null) {
  const g = gs();
  const moves = new Map<number, string>();
  for (const [upper, rules] of Object.entries(LEAGUE_RULES)) {
    if (!rules.below || (sc && !sc.comps.has(upper))) continue;
    const U = g.comps[upper];
    const L = g.comps[rules.below];
    if (!U?.finished || !L?.finished) continue;
    const uOrder = finalOrder(U);
    const lOrder = promotionOrder(L);
    const lRules = LEAGUE_RULES[rules.below];
    const down = uOrder.slice(uOrder.length - (rules.relegated ?? 0));
    const up = lOrder.slice(0, lRules?.promoted ?? 0);
    // playoff i nederste liga (fx Championship)
    const poLower = g.comps[`PO-${rules.below}`];
    if (poLower?.winner && poLower.playoffFor === upper) {
      up.push(poLower.winner);
    }
    // relegationsplayoff (fx 16. i Bundesliga mod 3. i 2. Bundesliga)
    const poUpper = g.comps[`PO-${upper}`];
    if (poUpper?.winner && lOrder.includes(poUpper.winner)) {
      up.push(poUpper.winner);
      const loser = (poUpper.clubs.find((c) => uOrder.includes(c)));
      if (loser) down.push(loser);
    }
    // ligastørrelserne skal bevares: lige så mange op som ned
    for (const c of uOrder.slice().reverse()) { if (up.length <= down.length) break; if (!down.includes(c)) down.push(c); }
    for (const c of lOrder) { if (down.length <= up.length) break; if (!up.includes(c)) up.push(c); }
    for (const c of down) moves.set(c, rules.below);
    for (const c of up) moves.set(c, upper);
    // CM 01/02: "[klub] avoid relegation" (lige over stregen) og "[klub] fail to win promotion" (lige under)
    const safe = uOrder.slice(Math.max(0, uOrder.length - down.length - 2), uOrder.length - down.length);
    // ikke i ligaerne med originalens statusnyheder (cmLeagueNews.ts – 0x48c6d0 har ingen "avoid relegation"/"fail to win promotion")
    if (!cmLeagueNewsOn(g, upper)) for (const c of safe) if (!down.includes(c)) asOwner(c, () => addNews({ cat: 'general', key: 'comp.avoidRelegation', params: { club: g.clubs[c].name, comp: U.name }, link: { kind: 'comp', id: U.id } }));
    if (!cmLeagueNewsOn(g, rules.below)) for (const c of lOrder.slice(up.length, up.length + 3)) if (!up.includes(c)) asOwner(c, () => addNews({ cat: 'general', key: 'comp.missedPromotion', params: { club: g.clubs[c].name, comp: L.name }, link: { kind: 'comp', id: L.id } }));
  }
  for (const [cid, league] of moves) {
    const club = g.clubs[cid];
    const wasUp = (g.leagues[league]?.tier ?? 1) < (g.leagues[club.league]?.tier ?? 1);
    const oldLeague = club.league;
    club.league = league;
    // nedrykkede AI-klubber må sælge stjernerne (nedrykningsklausuler, lønninger) – ellers vinder de næste liga med 110+ point
    if (!wasUp && !isHumanClub(cid) && !cmMarketOn(g)) {
      for (const p of squad(cid).filter((x) => !x.loan && x.contract).sort((a, b) => b.ca - a.ca).slice(0, 8)) {
        p.listed = true;
        p.listPrice = Math.max(10_000 * econ(), Math.round(p.value * 0.65 / 50_000) * 50_000);
      }
    }
    // originalen: op-/nedrykningen meldes, når 0x684cd0 sætter status 0/3 (cmLeagueNews.ts) – ikke ved sæsonskiftet
    if (!cmLeagueNewsOn(g, oldLeague)) forEachHuman(() => {
      // kun op-/nedrykninger, der berører ens egen liga (eller ens land/verden, hvis man har valgt det)
      const me = g.clubs[g.userClub];
      const scope = g.options.newsScope ?? 'league';
      const relevant = cid === g.userClub || scope === 'world'
        || (scope === 'nation' ? g.leagues[league]?.nation === me?.nation : !!me && (league === me.league || oldLeague === me.league));
      if (relevant) {
        addNews({ cat: 'general', key: wasUp ? 'news.promoted' : 'news.relegated', params: { club: club.name, comp: g.leagues[league]?.name ?? league } });
      }
    });
  }
}

// Ældre gem kan have en længere leje end hovedaftalen. Hjemkomst skal ske før kontraktbehandlingen.
function loanDue(p: Player, today: string) {
  return !!p.loan && (p.loan.until <= today || !!(p.club && p.contract && p.contract.expires <= today));
}
function endLoanIfDue(p: Player, today: string) { drain(endLoanIfDueGen(p, today)); }
/** endLoanIfDue som generator: lejeløkkens hukommelse (første leje på dagen) bygges med yield (cmSlLoanPrepGen) */
function* endLoanIfDueGen(p: Player, today: string): DayGen {
  const g = gs();
  // CONTRACT_MANAGER 0x4c8077: lejekontraktens slutdato = i dag → end_loan 0x4d07e0 (samme dag, ikke dagen efter – oraklets billeder: lejen med
  // slut D er væk i billedet D+1, taget før dagens 0x4c7ac0)
  if (!p.loan || !loanDue(p, today)) return;
  if (!p.club && !p.contract) {
    // Allerede frigivet i et gammelt gem: fjern restposten uden at tildele spilleren en klub.
    bumpScan(); p.loan = null;
    cmSlLoanBatchDirty();
    return;
  }
  if (!p.loan.ended && p.contract && p.loan.until <= p.contract.expires && exerciseLoanOption(p)) {
    cmSlLoanBatchDirty(); return;
  }
  {
    // CM 01/02: "[person]'s loan finishes" – til begge klubbers managere
    const loanClub = p.club, from = p.loan.from;
    // (art 7 – afbrudt af Recall/Terminate 0x4ccca0: 0x4c8077 springer 0x4da590(staff, 6, 0) over)
    if (!p.loan.ended) for (const c of [from, loanClub]) asOwner(c, () => addNews({ cat: 'transfer', key: 'transfer.loanEnded', params: { player: `${p.first} ${p.last}`.trim(), club: g.clubs[loanClub]?.name ?? '', from: g.clubs[from]?.name ?? '' }, link: { kind: 'player', id: p.id } }));
    yield* cmSlLoanPrepGen(g, p);
    cmSlLoanEnded(g, p);   // end_loan 0x4d07e0 @0x4d0a56: lejeklubbens plads med ham → 0x843e10(staff, lejeklub, 4, 0)
    setClub(p, p.loan.from);
    bumpScan(); p.loan = null;
    noteLoanEnd(loanClub);
  }
}

/** (den originale database i ægte tilstand) lejeaftalerne (køberlandets lejeperiode 0x8d0590 – cmLoan.ts) slutter på slutdatoen
 *  (CONTRACT_MANAGER 0x4c8077 → end_loan 0x4d07e0 – også 30/6) */
export function endDueLoansDaily() {
  const g = gs();
  // (8/12) hukommelsen til cmSlLoanEnded bygges én gang for hele løkken – ikke pr. leje (14/6-2027: 893 lejer, 141 s)
  cmSlLoanBatchBegin();
  try { for (const p of Object.values(g.players)) if (loanDue(p, g.date)) endLoanIfDue(p, g.date); } finally { cmSlLoanBatchEnd(); }
}

function contractsAndLoans() { drain(contractsAndLoansGen()); }
/** contractsAndLoans som generator (telefonernes hovedtråd, dayProgress.ts): yield pr. 64 spillere – samme rækkefølge og tal */
function* contractsAndLoansGen(): DayGen {
  const g = gs();
  const today = g.date; // 1. juli (den originale database i ægte tilstand: hver dag)
  const cmOn = cmCmOn(g);
  let k = 0;
  cmSlLoanBatchBegin();   // (8/12) én hukommelse til løkkens cmSlLoanEnded (endDueLoansDaily)
  try {
  for (const p of Object.values(g.players)) {
    if ((++k & 63) === 0) yield;
    if (loanDue(p, today)) yield* endLoanIfDueGen(p, today);
    // den originale database i ægte tilstand: computerklubbernes udløb styres af CONTRACT_MANAGER 0x4c7ac0 (cmContractManager.ts – spilleren bliver
    // med den udløbne kontrakt, til han vil væk eller er sat fri)
    if (p.contract && p.contract.expires < today && !(cmOn && cmCmScope(g, p))) {
      // originalens marked: et aftalt fremtidigt skifte (add_future_transfer 0x8cb9a0 – computerens og menneskets forkontrakt) gennemføres af
      // process_due_future_transfers 0x8cbbe0 på datoen (transfers.ts cmFutureDue/cmHumanFreeDue – sign_contract 0x4cf720 med tilbuddets
      // trupstatus +0x4f), ikke her. Før kom Bosman-grenen ofte først (dagen efter udløbet) og gav den nye kontrakt trupstatus 0
      if (p.contract.futureClub && g.offers.some((o) => o.player === p.id && o.status === 'accepted' && !!o.cmFut)) continue;
      if (p.contract.futureClub && g.clubs[p.contract.futureClub]) {
        const to = p.contract.futureClub;
        const fromName = g.clubs[p.club]?.name ?? '-';
        const fromClub = p.club;
        // sign_contract 0x4cf720: den nye kontrakts trupstatus +0x4f er kontrakttilbuddets (menneskets Set Role At Club)
        const role = p.contract.futureRole;
        p.contract = { wage: p.contract.futureWage ?? p.contract.wage, expires: p.contract.futureExpires ?? `${g.season + 3}-06-30`, ...(p.futureClauses ?? {}) };
        p.futureClauses = undefined;
        p.sellOn = undefined;
        p.addOn = undefined;
        recordMove(p, to, 0, false, false, true);
        setClub(p, to);
        p.squadStatus = role;
        movePlacement(g, p);   // 0x8ca7d9–0x8ca81f: forkontrakten går også gennem 0x8c9390 → 0x8c9720
        p.joined = today;
        const msg = { cat: 'transfer' as const, key: 'transfer.bosmanDone', params: { player: pname(p), from: fromName, to: g.clubs[to].name } };
        asOwner(to, () => { knowFull(p.id); addNews(msg); });
        if (fromClub !== to) asOwner(fromClub, () => addNews(msg));
      } else leaveOnFree(p);
      cmSlLoanBatchDirty();   // (klubskiftet uden om lejeløkkens fælles hukommelse)
    }
  }
  } finally { cmSlLoanBatchEnd(); }
}

/** (16/11) Den originale database i ægte tilstand: sæsonskiftet sker pr. land (cmSeason.ts), så kontrakter og lejeaftaler udløber dagen efter
 *  datoen i stedet for ved sæsonskiftet 1/7 (originalens CONTRACT_MANAGER kører dagligt – computerklubberne i hukommelsen: cmContractManager.ts) */
export function cmContractsDaily() { drain(cmContractsDailyGen()); }
export function* cmContractsDailyGen(): DayGen {
  if (cmSeasonOn(gs())) yield* contractsAndLoansGen();
}

/** kontrakten er udløbet: spilleren forlader klubben uden kontrakt */
function leaveOnFree(p: Player) {
  const g = gs();
  asOwner(p.club, () => addNews({ cat: 'contract', key: 'contract.left', params: { player: pname(p) } }));
  if (g.clubs[p.club]) fansOnDeparture(p, g.clubs[p.club], 'free');
  setClub(p, 0);
  p.contract = null;
}

/** (den originale database i ægte tilstand) computerklubbernes spillere, som originalen ikke har i hukommelsen (0x524d70 – uden for
 *  CONTRACT_MANAGER, cmCmScope): i originalen findes de ikke, så intet afgør deres kontrakter. Spillets eget udløb gælder dem, men dagen efter
 *  udløbsdatoen i stedet for næste 1/7 – datoerne følger landets sæsonslut (cmContractEnd.ts), og ellers stod de med en udløbet kontrakt i op
 *  til et år (langtidstesten 15/11: 520 spillere i lande med sæsonslut i november–december). Forlængelserne: transfers.ts aiRenewals. *estimeret* */
export function cmExpireOutsideDaily() {
  const g = gs();
  if (!cmCmOn(g)) return;
  for (const p of Object.values(g.players)) {
    const k = p.contract;
    if (!p.club || p.loan || !k || k.futureClub || k.expires >= g.date || isHumanClub(p.club) || cmCmScope(g, p)) continue;
    leaveOnFree(p);
  }
}

function retirements() {
  const g = gs();
  const reborn: Player[] = [];
  for (const p of Object.values(g.players)) {
    const age = ageOn(p.dob, g.date);
    let prob = 0;
    const keeper = p.pos[0] >= 15;
    if (age >= (keeper ? 42 : 40)) prob = 1;
    else if (age >= 35) prob = (age - 34) * 0.16 + (p.ca < 100 ? 0.12 : 0) - (keeper ? 0.12 : 0);
    else if (age === 34) prob = p.ca < 90 ? 0.15 : 0.05;
    else if (!p.club && age >= 32) prob = 0.4;
    else if (!p.club && p.ca < 55 && age >= 24) prob = 0.5;
    // 0x7a7f20 (konditionsmodulet, cmFitness.ts): skaden har sluttet karrieren – originalen sætter en dato få dage frem; her ved sæsonslut
    if (p.cmRetire) prob = 1;
    if (prob > 0 && rng.chance(prob)) {
      const msg = { cat: 'general' as const, key: 'news.retired', params: { player: pname(p), age } };
      if (p.rep >= 75) forEachHuman(() => { if (newsRelevant(p.club)) addNews(msg); });
      else if (isHumanClub(p.club)) asOwner(p.club, () => addNews(msg));
      retireIntoStaff(p);
      // CM 01/02: gode spillere "genopstår" som et ungt talent med et fiktivt navn (en regen) ved næste ungdomsårgang.
      // Ægte CM 01/02 med den originale database: ALLE pensionerede bliver genfødt (player_regen.cpp sub_7a59e0)
      if ((p.pa >= 120 || originalRegens()) && p.pa > 0 && !g.draft) reborn.push(p);
      removePlayer(p);
    }
  }
  for (const p of reborn) queueRegen(p);
}

function queueRegen(p: Player) {
  (gs().regenQueue ??= []).push({ from: pname(p), nation: p.nation, pos: p.pos.slice(), side: p.side.slice(), foot: p.foot === 'L' ? 'L' : p.foot === 'B' ? 'B' : 'R', pa: p.pa, attrs: p.attrs.map((a) => Math.round(a)) });
}

/** En spiller forlader fodbolden: i ægte CM 01/02 (original database) bliver han også til en regen */
function leaveFootball(p: Player) {
  if (originalRegens() && p.pa > 0 && !gs().draft) queueRegen(p);
  removePlayer(p);
}

/**
 * Ægte CM 01/02 med den originale database: originalens model for nye spillere (Bosman-projektets
 * player_generation/PLAYER_GENERATION.md, player_regen.cpp). Nye unge spillere er KUN regens – hver pensioneret spiller
 * genfødes én gang med samme PA – og der er ingen ungdomsårgange skabt af ingenting. Ellers (udvidet spil, moderne
 * database): ungdomsårgange i marts + regens af de gode (PA 120+).
 */
// (MODERN_PARITY 11) også 2026/27 i ægte tilstand, når spillet er startet med PLAYER_REGEN's liste (cmRetireOn): originalen skaber aldrig
// spillere af ingenting – en regen overtager den pensioneredes post (0x7abac0), som CA-omfordelingen 0x5d587a forudsætter
export const originalRegens = () => (isOriginal2001() && !legacyExtended()) || cmRetireOn(gs());

function spawnRegenQueue() {
  const g = gs();
  const all = g.regenQueue ?? [];
  // (cmRetire.ts) queue_staff_for_regen 0x7a87d0's dato: kun de forfaldne – resten venter i køen
  const queue = all.filter((s) => !s.due || s.due <= g.date);
  g.regenQueue = all.filter((s) => s.due && s.due > g.date);
  queue.forEach((seed, n) => {
    const p = spawnRegen(seed, n);
    // originalens genfødsel sub_7abac0 sender ingen nyhed (player_regen.cpp) – "X – the new Y?" kun i udvidet spil
    if (p.club && isHumanClub(p.club)) asOwner(p.club, () => { knowFull(p.id); if (!originalRegens()) addNews({ cat: 'youth', key: 'youth.regen', params: { player: pname(p), legend: seed.from }, link: { kind: 'player', id: p.id } }); });
  });
}

/** (den originale database i ægte tilstand) PLAYER_REGEN::process_regen_queue 0x7a65d0 hver dag (0x5cda7a): de forfaldne regens (cmRetire.ts) */
export function spawnDueRegens() { drain(spawnDueRegensGen()); }
/** (13/12) spawnDueRegens som en dags generator (sim.ts newDayGen): yield i reservepuljens løkke (cmNpAssignGen) – samme rækkefølge og tal */
export function* spawnDueRegensGen(): DayGen {
  const g = gs();
  if (originalRegens() && g.regenQueue?.some((s) => !s.due || s.due <= g.date)) spawnRegenQueue();
  // (cmRegen.ts) køens forfaldne poster med puljens første spillerpost (0x7a65d0 → 0x7abac0)
  if (originalRegens() && g.cmRegenQ?.length) withRegenScan(g, () => {
    // 0x7abac0 på den pensioneredes plads: pegerne til ham følger pladsen (movePersonRefs – klubberne/formændene før 0x7a6f10's 0x547d90/0x547a10,
    // personernes +0x1c..+0x30 samlet efter dagens regens)
    const mv = new Map<number, number>();
    // positionslisternes poster (0x83a780/0x844300: staff-id'er) peger ligeledes på pladsen – til næste opbygning står regen'en dér
    // (g.cmPosLists' nøgle: spillerens id / −1 − stabens id; før forsvandt posten, når den pensionerede var væk – exact-posnomem 14/12)
    const pmv = new Map<number, number>();
    for (const { q, rec, key } of cmRegenDue(g)) pmv.set(q.st ? -1 - q.id : q.id, spawnCmRegen(rec, q.id, q.s, q.mem, q.rel, key, mv));
    movePersonRefs(g, mv, true);
    if (pmv.size && g.cmPosLists) for (const L of [...g.cmPosLists.a, ...g.cmPosLists.b]) for (let i = 0; i < L.length; i += 3) { const t = pmv.get(L[i]); if (t !== undefined) L[i] = t; }
  });
  // (cmStaffRetire.ts) 0x7a66bd: reservepuljens poster ud over 2 til aktive spillere på 31+
  if (originalRegens() && g.cmNpRes) yield* cmNpAssignGen(g);
}

/** 0x7abac0: en regen af puljens spillerpost rec på den pensioneredes plads (cmRegen.ts cmRegenPlan): spillerpostens bytes arves (de 13 af
 *  0x7ac76e–0x7ace62 nye), staffpostens egenskaber er køpersonens (s). Puljeposter uden de interne (gemte spil fra før 25/11): spillets profil */
function spawnCmRegen(rec: RegenSeed, slot: number, s?: number[], mem?: number, rel?: number[], key?: number, mv?: Map<number, number>): number {
  const g = gs();
  const plan = cmRegenPlan(g, rec, slot);
  const r = new Rng(hash(g.seed, slot, dayNo(g.date), rec.pa, 0x7abac0));
  const club = plan.club;
  const [first, last] = randomName(g.names, plan.nation, r);
  const sub = subPos(rec.pos, rec.side) as SubPos;
  const pa = rec.pa;
  const p = makePlayer({
    id: g.nextId.player++, first, last, dob: plan.dob, nation: plan.nation, club: club?.id ?? 0, sub,
    foot: rec.foot === 'L' ? 'L' : 'R', height: 0, ca: Math.max(1, Math.min(plan.ca, pa)), pa, date: g.date, seed: g.seed, regen: true, contractEnd: plan.contractEnd,
  });
  // 0x7abac0: CA (pr +5) og PA (pr +7) er præcis stiens tal og puljepostens PA – makePlayer lægger støj N(0,3) på CA, klemmer den til ≥ 20 og
  // løfter PA til CA (spillets egen generator), så en puljepost med PA 10–19 gav CA/PA ≥ 20 (K7 dag 80 2002: oraklets regens CA < 10: 59 af 182,
  // vores 2–5; PA 10–19: 34 mod 0)
  p.ca = Math.max(1, Math.min(plan.ca, pa)); p.pa = pa;
  if (rec.cmInt) regenInherit(g, p, rec, s, plan.rb); else regenProfile(p, rec, r);
  p.cmMem = 1;                                                     // posten er i originalens hukommelse
  if (mem !== undefined) p.cmMemId = mem;                          // på den pensioneredes plads i staff-tabellen (kø-posten, cmRegen.ts CmRegenQ.mem)
  if (rel) p.cmRel = rel.slice();                                  // og hans præferencepost +0x65 med indholdet (CmRegenQ.rel)
  p.cmRepMem = cmRegenRepMem(plan.rep);
  if (plan.n2 >= 0) p.cmNation2 = plan.n2;
  if (!club) { p.cmFreeSince = g.date; }
  const cmWs = p.contract && club ? cmRegenWages(g, p, club) : null;
  // 0x7a7078 0x4c7950 → 0x85e960 (grenen 0x85ec97: ingen databaseløn, +0xc = −1 til 0x8626e0): klausulerne og bonusserne (mål/assist/clean
  // sheet = trunc(w/20) − rand(trunc(w/40)) + 25 af standardlønnen 0x864550) med spillerpostens omdømme +0xb og alderen +0x18. Skygget mod
  // oraklet (scripts/regen-shadow.ts CONTRACT=1, ph-7abac0-keep-snap 16/82-2002): 115/115 kontrakter bit for bit (B-hold: moderklubben, initContractInput + cmRegenWages); spillet gav regens ingen bonusser
  // (oraklet 82-2002: mål 23, assist 65, clean sheet 7 af 113)
  if (cmWs && p.contract && club) {
    const x = initContractInput(g, p, 0);
    if (x) {
      x.fallbackWage = cmWs.std; x.age = plan.age; x.rep = (plan.rep[1] << 16) >> 16;
      applyInitialContract(p.contract, initialContract_85e960(x, cmRand(g.seed ?? 0, dayNo(g.date), slot, 0x85e960)), cmGbp(g, club.id));
    }
  }
  const cmW = cmWs?.wage ?? null;
  if (p.contract) p.contract.wage = cmW !== null ? cmW / cmGbp(g, club!.id) : Math.max(150, Math.round(p.contract.wage * 0.3 / 50) * 50);
  // 0x7a6f10: kontrakten oprettes af 0x4c7950 → STAFF_CONTRACT 0x85e960 (+0x4f høj nibble 2 = trupstatus 2, +0x4e = 4, sprogets nibble –
  // cmContractInit.ts initContractBytes); menneskets klub (0x600a50, 0x7a70a9): trupstatus 6. Før stod regens' trupstatus på 0, og CONTRACT_MANAGER
  // 0x4c7ac0 forlængede dem aldrig (tilbuddet kræver trupstatus 1–3/5) – K7b: sæson 3's udløbende regens 0 forlænget af 204
  if (p.contract && club && cmLogic(g)) {
    // 0x85e960 (grenen 0x85ecf8, ingen databaseløn): kontraktens start +0x25 = ankomsten staff +0x3e = i dag (oraklet s1-3.9.60-y23-e14 2/11-03:
    // regens' +0x25 = oprettelsesdagen, udløb dag-for-dag et år senere). Før stod +0x25 på 0 (1/1-1900), så 0x868210 regnede den unge regen
    // uden for FIFA-perioden, og build_bid 0x8e5d60 gav forkontraktbuddene kompensation (K7 o3: u24-forkontrakter 0x13 ~3× oraklet)
    p.contract.cmStart = g.date;
    initContractBytes(g, p);
    if (isHumanClub(club.id)) { const c = p.cmContract!; c.b4f = 0x60 | ((c.b4f ?? 0) & 0xf); }
  }
  if (key && mv) { const one = new Map([[key, personKey(p)]]); movePersonRefs(g, one, false); mv.set(key, personKey(p)); }
  addPlayer(p);
  // 0x7a6f98: rand(4) = 0 → 0x547d90(regen, klub, 0) – klubben bliver hans yndlingsklub (skyggen ph-7abac0-keep-snap 82-2002: 25/25)
  if (plan.favClub && club) addFavClub(g, p, club.id, false, () => 0);
  // 0x7acf11: 0x547a10(formand, regen, 0) – formandens yndlingsperson (cmRegenPlan.chairFav)
  if (plan.chairFav && club) chairAddFav(g, club.id, personKey(p), false, () => 0);
  if (p.club && isHumanClub(p.club)) asOwner(p.club, () => knowFull(p.id));
  return p.id;
}
const dayNo = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);

/** 0x7abac0: regen'en på puljens spillerpost – alle postens bytes (egenskaber, interne, positioner, sider, fødder, Free Role) uændret, de 13 bytes
 *  fra 0x7ac76e–0x7ace62 (rb) skrevet; staffpostens egenskaber (STAFF_ATTRS) er køpersonens. De viste af de interne efter den nye CA (cmIntSync). */
function regenInherit(g: GameState, p: Player, rec: RegenSeed, s: number[] | undefined, rb: Record<number, number>) {
  p.attrs = rec.attrs.slice();
  if (s) STAFF_ATTRS.forEach((k, i) => { p.attrs[ATTRS.indexOf(k)] = s[i]; });
  p.cmInt = rec.cmInt!.slice();
  p.pos = rec.pos.slice(); p.side = rec.side.slice();
  if (rec.feet) p.feet = [rec.feet[0], rec.feet[1]];
  if (rec.cmFree !== undefined) p.cmFree = rec.cmFree;
  for (const [o, v] of Object.entries(rb)) {
    const j = (CM_INT_OFFSETS as readonly number[]).indexOf(+o);
    if (j >= 0) p.cmInt[j] = v;
    else { const k = REC_KEYS.find((x) => x[0] === +o)![1]; p.attrs[ATTRS.indexOf(k as never)] = v; }
  }
  // 0x7acf9b/0x7acfa1: sub_538ec0 + sub_538bc0 på posten (omkring postens træningseffekter – pladsen følger posten, 0x8b3640). Skygget mod
  // oraklet (scripts/regen-shadow.ts, ph-7abac0-keep-snap 264-2001/16-2002/82-2002): 178/178 regens bit for bit; uden 169/178 forkerte bytes
  if (rec.train) p.cmTrain = { ...rec.train };
  const r = recOf(p);
  r.b[0x30] = p.feet?.[0] ?? (p.foot === 'L' || p.foot === 'B' ? 18 : 8);   // som aiTeam.ts' spillerpost
  r.b[0x3b] = p.feet?.[1] ?? (p.foot === 'R' || p.foot === 'B' ? 18 : 8);
  const before = r.b.slice();
  regenRebalanceRec(r, p.cmTrain ?? null);
  for (const [o, k] of REC_KEYS) {
    if (r.b[o] === before[o]) continue;
    const j = (CM_INT_OFFSETS as readonly number[]).indexOf(o);
    if (j >= 0) p.cmInt![j] = r.b[o]; else p.attrs[ATTRS.indexOf(k as never)] = r.b[o];
  }
  cmIntSync(g, p);
  if (rec.fromId !== undefined) p.regenOf = rec.fromId;
  if (rec.rec !== undefined) p.cmRec = rec.rec;                                     // 0x7abac0: den pensioneredes spillerpost
  p.value = Math.max(10_000, p.value);
}

/** samme profil som forbilledet (spillets egen – 0x7abac0's egenskaber 0x7ac7c5–0x7ace62 er ikke porteret): hans relative styrker og svagheder
 *  går igen på regen'ens eget niveau, positionerne er de samme, og personligheden ligner hans med lidt støj */
function regenProfile(p: Player, old: RegenSeed, r: Rng) {
  const mean = (xs: number[]) => xs.reduce((s2, v) => s2 + v, 0) / Math.max(1, xs.length);
  const mOld = mean(old.attrs.slice(0, 33)), mNew = mean(p.attrs.slice(0, 33));
  for (let i = 0; i < 33; i++) p.attrs[i] = Math.max(1, Math.min(20, mNew + 0.4 * (p.attrs[i] - mNew) + 0.6 * (old.attrs[i] - mOld)));
  for (let i = 36; i < p.attrs.length && i < old.attrs.length; i++) p.attrs[i] = Math.max(1, Math.min(20, Math.round(old.attrs[i] + r.normal(0, 2))));
  p.pos = old.pos.slice(); p.side = old.side.slice();
  if (old.fromId !== undefined) p.regenOf = old.fromId;
  if (old.rec !== undefined) p.cmRec = old.rec;
  p.value = Math.max(10_000, p.value);
}

/** Originalens alder og CA for en regen (sub_7abac0, "sti 2"): PA arves uændret, CA = rand(PA·k)+PA·b med loft efter alder */
function originalRegenAgeCa(old: RegenSeed, r: Rng): { age: number; ca: number } {
  const pa = old.pa;
  const rnd = (n: number) => (n > 0 ? r.int(0, Math.floor(n) - 1) : 0);
  const [GK, SW, D, , , , F] = old.pos;
  let ca = F >= 20 ? rnd(pa * 0.6) + pa * 0.3 : D >= 20 || SW >= 20 ? rnd(pa * 0.55) + pa * 0.25 : GK >= 20 ? rnd(pa * 0.5) + pa * 0.25 : rnd(pa * 0.6) + pa * 0.25;
  const x = rnd(10000);
  let age: number;
  const cap = (lim: number, odds: number) => { if (ca > lim && rnd(odds) !== 0) ca = lim; };
  if (x === 0) { age = 15 + rnd(4); if (age === 15) cap(80, 250); else cap(100, 150); }
  else if (x < 5000) { age = 16 + rnd(3); if (age < 18) cap(80, 250); else cap(100, 150); }
  else if (x > 9975) age = 21 + rnd(6);
  else { age = 17 + rnd(4); if (age === 17) cap(90, 250); else cap(110, 150); }
  return { age, ca: Math.max(1, Math.round(ca)) };
}

/**
 * En regen: et 15-16-årigt talent fra samme land, på samme position og med potentiale omkring den pensionerede
 * spillers niveau – så verdens spillerbestand og kvalitet holdes oppe, som i CM 01/02. Han kommer til en klub i
 * landet (gode ungdomsafdelinger oftere); findes ingen, bliver han fri agent.
 */
function spawnRegen(old: RegenSeed, n: number) {
  const g = gs();
  const r = new Rng(hash(g.seed, n, g.season, old.pa, 91));
  // ægte CM 01/02: også de skjulte klubber (højst 16 spillere) – i originalen findes alle databasens klubber, og regens går til klubber i landet
  const orig0 = originalRegens();
  const clubs = Object.values(g.clubs).filter((c) => c.nation === old.nation && (g.leagues[c.league]?.hidden ? orig0 && squad(c.id).length < 16 : squad(c.id).length < 40));
  const club = clubs.length ? r.weighted(clubs, (c) => 1 + c.youth * c.youth / 20) ?? clubs[0] : undefined;
  const orig = originalRegens() ? originalRegenAgeCa(old, r) : undefined;
  const pa = orig ? old.pa : Math.max(90, Math.min(195, Math.round(old.pa + r.normal(0, 10))));
  const ca = orig ? Math.min(orig.ca, pa) : Math.max(30, Math.min(80, Math.round(pa * 0.3 + r.normal(0, 6))));
  const [first, last] = randomName(g.names, old.nation, r);
  const sub = subPos(old.pos, old.side) as SubPos;
  const p = makePlayer({
    id: g.nextId.player++, first, last, dob: randomDob(orig?.age ?? r.int(15, 16), g.date, r), nation: old.nation, club: club?.id ?? 0, sub,
    foot: old.foot === 'L' ? 'L' : 'R', height: 0, ca, pa, date: g.date, seed: g.seed, regen: true, contractEnd: club ? `${g.season + 3}-06-30` : undefined,
  });
  // samme profil som forbilledet: hans relative styrker og svagheder (teknik, mentalt, fysik) går igen på regen'ens
  // eget niveau, positionerne er de samme, og personligheden (skjulte egenskaber) ligner hans med lidt støj
  regenProfile(p, old, r);
  // ægte CM 01/02 med den originale database: player_regen_sign_for_club 0x7a6f10 → set_default_wage 0x8626e0 (0x862720 – cmWageGame.ts)
  const cmW = p.contract && club ? cmRegenWage(g, p, club) : null;
  if (p.contract) p.contract.wage = cmW !== null ? cmW / cmGbp(g, club!.id) : Math.max(150, Math.round(p.contract.wage * 0.3 / 50) * 50);
  addPlayer(p);
  return p;
}

const PA_BASE = 30, PA_Q = 55, PA_SD = 22;

/** Datoen for årets ungdomsdag (15. marts) */
export function intakeDate(): string {
  const g = gs();
  return `${g.season + 1}-03-15`;
}

interface IntakeSpec { first: string; last: string; nation: number; dob: string; sub: SubPos; foot: 'L' | 'R'; ca: number; pa: number }

/** Årets ungdomsårgang for en klub – deterministisk, så den kan forudsiges i en rapport inden ungdomsdagen */
export function planIntake(c: Club): IntakeSpec[] {
  const g = gs();
  const date = intakeDate();
  const r = new Rng(hash(g.seed, c.id, g.season, 31));
  // ekstra ungdomsrekruttering (bestyrelsesønske): én spiller mere og en bedre årgang
  const drive = c.youthDrive === g.season;
  const n = r.int(3, 4) + (drive ? 1 : 0);
  const out: IntakeSpec[] = [];
  for (let i = 0; i < n; i++) {
    const nation = r.chance(0.88) ? c.nation : r.pick(Object.keys(g.names).map(Number));
    const [first, last] = randomName(g.names, nation, r);
    const age = r.int(15, 17);
    const sub: SubPos = randomSub(r);
    const quality = (c.youth / 20) * 0.6 + (c.rep / 100) * 0.4 + (drive ? 0.12 : 0);
    const ca = Math.round(28 + quality * 45 + r.normal(0, 8));
    // kalibreret (scripts/player-pool.ts): nok talenter til at erstatte dem der stopper, uden at oversvømme toppen
    let pa = Math.round(ca + PA_BASE + quality * PA_Q + r.normal(0, PA_SD));
    if (r.chance(0.006 + quality * 0.01)) pa = r.int(160, 195); // wonderkid
    const dob = randomDob(age, date, r);
    const foot = r.chance(0.25) ? 'L' : 'R';
    out.push({ first, last, nation, dob, sub, foot, ca, pa: Math.min(200, Math.max(ca + 5, pa)) });
  }
  return out;
}

export type IntakeVerdict = 'golden' | 'good' | 'average' | 'poor';

/** Hvor god er årgangen i forhold til klubbens niveau? */
export function intakeVerdict(specs: { pa: number }[], level: number): IntakeVerdict {
  const best = Math.max(0, ...specs.map((s) => s.pa));
  const strong = specs.filter((s) => s.pa >= level).length;
  if (best >= level + 15 || strong >= 2) return 'golden';
  if (best >= level - 5) return 'good';
  if (best >= level - 25) return 'average';
  return 'poor';
}

const VERDICTS: IntakeVerdict[] = ['poor', 'average', 'good', 'golden'];

/** 1. februar: ungdomschefens rapport om den kommende årgang (kun menneskestyrede klubber) */
export function youthPreview() {
  const g = gs();
  if (originalRegens()) return; // originalen har ingen ungdomsårgange
  forEachHuman(() => {
    const c = g.clubs[g.userClub];
    if (!c) return;
    const specs = planIntake(c);
    const level = clubLevel(c.id);
    // rapporten kommer fra den bedste talentbedømmer i staben – en svag bedømmer kan tage fejl
    const staff = Object.values(g.staff).filter((s) => s.club === c.id && (s.role === 'assistant' || s.role === 'coach'));
    const judge = staff.sort((a, b) => b.attrs.judgingPotential - a.attrs.judgingPotential)[0];
    const skill = judge?.attrs.judgingPotential ?? 8;
    let idx = VERDICTS.indexOf(intakeVerdict(specs, level));
    const miss = hash01(g.seed, c.id, g.season, 41);
    if (miss < (20 - skill) / 40) idx = Math.max(0, Math.min(3, idx + (hash01(g.seed, c.id, g.season, 42) < 0.5 ? -1 : 1)));
    const verdict = VERDICTS[idx];
    const best = specs.slice().sort((a, b) => b.pa - a.pa)[0];
    const standout = best && best.pa >= level - 5 ? best.sub : undefined;
    g.board.youthPreview = { season: g.season, verdict, n: specs.length, standout, wonderkid: !!best && best.pa >= 160 && skill >= 12 };
    addNews({
      cat: 'youth', key: `youth.preview.${verdict}`,
      params: { coach: judge ? `${judge.first} ${judge.last}` : '', n: specs.length, pos: standout ?? '' },
    });
  });
}

/** Ungdomsårgang – kaldes i marts */
export function youthIntake() {
  const g = gs();
  // regens fra sidste sommers pensioneringer dukker op sammen med årgangene
  const queue = g.regenQueue ?? [];
  g.regenQueue = [];
  queue.forEach((seed, n) => {
    const p = spawnRegen(seed, n);
    // originalens genfødsel sub_7abac0 sender ingen nyhed (player_regen.cpp) – "X – the new Y?" kun i udvidet spil
    if (p.club && isHumanClub(p.club)) asOwner(p.club, () => { knowFull(p.id); if (!originalRegens()) addNews({ cat: 'youth', key: 'youth.regen', params: { player: pname(p), legend: seed.from }, link: { kind: 'player', id: p.id } }); });
  });
  if (originalRegens()) return; // originalen: kun regens (de kommer ved pensioneringen) – ingen årgange skabt af ingenting
  const active = new Set(g.activeNations);
  for (const c of Object.values(g.clubs)) {
    if (!active.has(c.nation) && rng.chance(0.3)) continue; // inaktive nationer får lidt færre
    if (g.leagues[c.league]?.hidden) continue; // skjulte klubber (spiller ingen kampe) beholder databasens trup
    const specs = planIntake(c);
    const human = isHumanClub(c.id);
    const added: [Player, SubPos][] = [];
    for (const sp of specs) {
      // (tidligere supporternes navne – betalingen er fjernet; kaldet bevares, så tilfældighederne i gamle spil er de samme)
      const sr = active.has(c.nation) && rng.chance(0.04) ? g.supporterRegens?.find((x) => !x.used) : undefined;
      if (sr) { sr.used = true; sp.first = sr.first; sp.last = sr.last; }
      const p = makePlayer({
        id: g.nextId.player++, first: sp.first, last: sp.last, dob: sp.dob, nation: sp.nation, club: c.id, sub: sp.sub,
        foot: sp.foot, height: 0, ca: sp.ca, pa: sp.pa, date: g.date, seed: g.seed, regen: true,
        contractEnd: `${g.season + 3}-06-30`,
      });
      p.value = Math.max(10_000, p.value);
      if (p.contract) p.contract.wage = Math.max(150, Math.round(p.contract.wage * 0.3 / 50) * 50);
      if (sr) p.supporterNamed = sr.by;
      addPlayer(p);
      added.push([p, sp.sub]);
      // årgangen samles i én nyhed ("youth.intakeDay") – ikke én pr. spiller
      if (human) asOwner(c.id, () => { knowFull(p.id); });
    }
    if (human && added.length) {
      const [best, pos] = added.slice().sort((a, b) => b[0].pa - a[0].pa)[0];
      asOwner(c.id, () => {
        addNews({ cat: 'youth', key: 'youth.intakeDay', params: { n: added.length, player: pname(best), pos }, link: { kind: 'player', id: best.id } });
        // pressemeddelelsen: tonen afhænger af, hvor god årgangen er i forhold til klubbens niveau
        const verdict = intakeVerdict(added.map(([p]) => p), clubLevel(c.id));
        g.board.lastIntake = { season: g.season, ids: added.map(([p]) => p.id), verdict };
        addNews({ cat: 'youth', key: `youth.press.${verdict}`, params: { club: c.name, n: added.length, player: pname(best), pos } });
      });
    }
  }
}

/** Bogfør et klubskifte (til karriereoversigten) – kaldes før spilleren skifter */
export function recordMove(p: Player, to: number, fee: number, loan = false, swap = false, bosman = false) {
  const g = gs();
  // club_records 0x448760 kaldes én gang pr. handel (finalise_transfer 0x8c9390 @0x8c9496) med buddets gebyr +0x1b – bytte-spillerne flyttes
  // bagefter af 0x8c9720 uden rekorder (+0x33b markerer kun, at rekordkøbet var med bytte). Før gav bytte-spillerens værdi "købt for 4.750.000 –
  // det mest klubben nogensinde har betalt" for et byttekøb til 0 (ejerens fund 4/12, Hyde)
  recordsAfterMove(p, to, swap ? 0 : fee, loan);
  // club_records 0x448760 (finalise_transfer 0x8c9390): købets gebyr +0x1b (£, køberens penge) over klubbens rekord +0x313 – kun med en sælgerklub
  if (!swap && !loan && p.club && fee > 0) {
    const gbp = Math.round(fee * cmGbp(g, to));
    if (gbp > (g.cmRecFee?.[to] ?? -1)) (g.cmRecFee ??= {})[to] = gbp;
  }
  (p.moves ??= []).push({ season: g.season, date: g.date, from: p.club, to, fee, ...(loan ? { loan: true } : {}), ...(swap ? { swap: true } : {}), ...(bosman ? { bosman: true } : {}) });
  if (p.moves.length > 20) p.moves.shift();
}

function archiveStats(sc: Scope | null = null) {
  const g = gs();
  for (const p of Object.values(g.players)) {
    if (sc && !sc.player(p)) continue;
    // sæsonens tal for den nuværende klub (minus det der er bogført på en tidligere klub)
    if (p.stats.apps + p.stats.subs > 0) pushCareerLine(p, p.club, !!p.loan);
    p.split = undefined;
    p.stats = emptyStats();
    // originalens PlayerStats-poster ved sæsonslut (0x7c1350 → 0x7c5fe0; formens nibbles bliver): kun truppernes spillere i landets klubber
    // (club+0xd7; en udlejet hos klubben, han spiller for, +0x39) – klubløse beholder deres poster med tallene; posterne nulstilles, men bliver
    if (p.club) archiveCmStats(p);
    p.yellowCount = 0;
    p.banned = 0;
    p.form = [];
  }
  // CM 01/02 0x7e7ed0: organernes tællere nulstilles, men karantænerne fortsætter ind i den nye sæson (cmDiscipline.ts) – med sæsonskiftet pr.
  // land (cmSeasonDaily) pr. organ på originalens dag (cmDiscSeasonDay), ellers alle på én gang
  if (!sc) cmDiscSeason(gs());
}

/**
 * Det omdømme en placering "er værd" i ligaen: omdømmet hos den klub der normalt ligger der
 * (ligaens omdømmer sorteret). Mesteren får lidt ekstra.
 */
export function repTargets(clubIds: number[]): number[] {
  const g = gs();
  const reps = clubIds.map((id) => g.clubs[id]?.rep ?? 0).sort((a, b) => b - a);
  return reps.map((r, i) => r + (i === 0 ? 3 : 0));
}

/** Flyt omdømmet en brøkdel mod målet; brøkdele opspares, så små ændringer ikke forsvinder i afrunding */
function driftRep(cid: number, target: number, rate: number) {
  const c = gs().clubs[cid];
  if (!c) return;
  c.repDrift = (c.repDrift ?? 0) + (target - c.rep) * rate;
  const whole = Math.trunc(c.repDrift);
  if (whole !== 0) {
    c.rep = Math.max(3, Math.min(99, c.rep + whole));
    c.repDrift -= whole;
  }
}

/** Ægte tilstand: klubbens omdømme (0-99) afledes af originalens club +0x80 (opdateres af 0x6d3de0 efter hver kamp) – med originalens omdømme/moral
 *  (cmMediaOn: 2001-verdenen og nye spil med en CM-database i ægte tilstand, MODERN_PARITY §0 E) */
function syncClubRepsFromCm(g: ReturnType<typeof gs>) {
  for (const [id, v] of Object.entries(g.cmClubRep ?? {})) {
    const c = g.clubs[+id];
    if (c) c.rep = Math.max(3, Math.min(99, Math.round(v / 100)));
  }
}

/** Den 1. i måneden: omdømmet følger den aktuelle tabelplacering (når der er spillet nok kampe) */
export function monthlyClubReps() {
  const g = gs();
  if (cmMediaOn(g)) { syncClubRepsFromCm(g); return; }
  for (const comp of Object.values(g.comps)) {
    if (comp.type !== 'league' || comp.finished) continue;
    const rows = leagueRows(comp);
    if ((rows[0]?.p ?? 0) < 6) continue;
    const targets = repTargets(comp.clubs);
    rows.forEach((r, i) => driftRep(r.club, targets[i], 0.06));
  }
}

/** Hvilken vej går klubbens omdømme lige nu? (til visning) */
export function repTrend(cid: number): -1 | 0 | 1 {
  const g = gs();
  const c = g.clubs[cid];
  const comp = c ? g.comps[c.league] : undefined;
  if (!c || !comp || comp.type !== 'league') return 0;
  const rows = leagueRows(comp);
  if ((rows[0]?.p ?? 0) < 3) return 0;
  const target = repTargets(comp.clubs)[rows.findIndex((r) => r.club === cid)] ?? c.rep;
  return target >= c.rep + 3 ? 1 : target <= c.rep - 3 ? -1 : 0;
}

function updateClubReps() {
  const g = gs();
  if (cmMediaOn(g)) { syncClubRepsFromCm(g); return; }
  // sæsonslut: et større skridt mod det omdømme slutplaceringen er værd (løbende ændringer er sket hver måned)
  for (const comp of Object.values(g.comps)) {
    if (comp.type !== 'league') continue;
    const order = finalOrder(comp);
    const targets = repTargets(comp.clubs);
    order.forEach((cid, i) => {
      driftRep(cid, targets[i], 0.4);
      if (i === 0) driftRep(cid, g.clubs[cid].rep + 2, 1);
    });
  }
  const bump = (cid: number | undefined, d: number) => { const c = cid ? g.clubs[cid] : undefined; if (c) c.rep = Math.max(3, Math.min(99, c.rep + d)); };
  // pokaltitler
  for (const comp of Object.values(g.comps)) if (comp.type === 'cup' && comp.finished) bump(comp.winner, 1);
  // Europa: jo længere, jo mere omdømme (kvartfinale +1, semifinale +2, finale +3, CL-sejr +5 / UEFA-sejr +3)
  for (const [id, win] of [['CL', 5], ['UEFA', 3], ['UECL', 2]] as const) {
    const comp = g.comps[id];
    if (!comp) continue;
    const reached = new Map<number, number>();
    for (const t of comp.ties) {
      const lvl = t.stage === 'QF' ? 1 : t.stage === 'SF' ? 2 : t.stage === 'F' ? 3 : 0;
      for (const c of [t.a, t.b]) reached.set(c, Math.max(reached.get(c) ?? 0, lvl));
    }
    for (const [cid, lvl] of reached) bump(cid, cid === comp.winner ? win : id === 'UECL' ? Math.max(0, lvl - 1) : lvl);
  }
}

/**
 * Når transfervinduet lukker (2/9 og 2/2): frie agenter, ingen har skrevet kontrakt med, finder klubber i lavere
 * rækker eller i udlandet og forlader spillet. Stjerner og store talenter bliver i puljen, så de kan hentes.
 */
export function freeAgentDrift() {
  const g = gs();
  // ønskelisterne: originalen lader de klubløse blive (de skriver under via 0x84a020 eller forbliver klubløse) – kun regens
  // (MODERN_PARITY 11) 2026/27 med PLAYER_REGEN (cmRetireOn uden cmActive): heller ingen udrensning – de klubløse stopper via 0x7a8050/0x7a7310
  if (cmShortlistOn(g) || (cmRetireOn(g) && !cmActive(g))) { if (originalRegens()) spawnRegenQueue(); return; }
  const all = Object.values(g.players);
  const free = all.filter((p) => !p.club && p.ca < 130 && p.pa < 150 && p.rep < 70);
  // selvregulerende: kun det, puljen er over ~6 % af alle spillere, forsvinder (ellers skrumper verden)
  const excess = free.length - all.length * 0.06;
  if (excess <= 0) return;
  const base = Math.min(0.6, excess / free.length);
  for (const p of free) {
    const age = ageOn(p.dob, g.date);
    const prob = age >= 21 ? base : p.pa < 130 ? base * 0.7 : 0;
    if (prob && rng.chance(prob)) leaveFootball(p);
  }
  if (originalRegens()) spawnRegenQueue();
}

function prune(sc: Scope | null = null) {
  const g = gs();
  // fri agenter med lav værdi forsvinder – ikke i den originale database i ægte tilstand: originalens klubløse stopper via PLAYER_REGEN
  // (cmRetire.ts: check_retirement 0x7a7310/check_unemployed_retirement 0x7a8050 på dag 0/80/173/250)
  const free = cmRetireOn(g) || sc ? [] : Object.values(g.players).filter((p) => !p.club);
  for (const p of free) {
    const age = ageOn(p.dob, g.date);
    // klubløse der ikke er gode nok, eller er for gamle til at få kontrakt, forsvinder ud af fodbolden
    if ((p.ca < 85 && age >= 25) || (age >= 33 && p.ca < 100) || age >= 38 || (p.ca < 45 && age >= 21)) leaveFootball(p);
  }
  // gamle kampe og rapporter (klubhistorikken gemmes først)
  storeSeasonRecords(sc ? (cid) => isHumanClub(cid) && sc.club(cid) : isHumanClub);
  if (sc) {
    // sæsonskiftet pr. land: kun de afsluttede turneringers kampe (hovedskiftet også de spillede venskabskampe) – de andre landes sæson kører videre
    for (const f of Object.values(g.fixtures)) {
      if (!(sc.comps.has(f.comp) || (sc.main && f.result && !g.comps[f.comp]))) continue;
      delete g.fixtures[f.id];
      if (g.miniReports) delete g.miniReports[f.id];
    }
  } else {
    g.fixtures = {};
    g.miniReports = {};
  }
  const reportIds = Object.keys(g.reports).map(Number).sort((a, b) => b - a);
  for (const id of reportIds.slice(40)) delete g.reports[id];
}

/** (16/11) Sæsonskiftet pr. land (cmSeason.ts – kun den originale database i ægte tilstand): hvad skiftet omfatter */
export interface Scope {
  /** hovedskiftet (Europa og alle lande uden egen dag): g.season tælles op, Europas turneringer, de globale årsposter */
  main: boolean;
  /** landene, hvis sæson skifter (hovedskiftet: alle undtagen de spilbare lande med egen dag) */
  nations: Set<number>;
  club: (cid: number) => boolean;
  player: (p: Player) => boolean;
  /** de afsluttede turneringer (en pokal, der stadig har kampe forude, hører til den nye sæson og bliver) */
  comps: Set<string>;
  /** den afsluttede og den nye sæsons år */
  label: number;
  next: number;
}

/** Skiftets omfang: hovedskiftet (main) eller ét land med egen dag. Kampe, der skulle have været spillet, spilles først (cmPlayOverdue). */
function makeScope(main: boolean, nation?: number): Scope {
  const g = gs();
  const own = new Set(g.activeNations.filter((n) => !cmMainNation(g, n) && g.cmNatSeason?.[n] !== undefined));
  const nations = new Set<number>();
  if (main) { for (let i = 0; i < g.nations.length; i++) if (!own.has(i)) nations.add(i); } else nations.add(nation!);
  const club = (cid: number) => { const c = g.clubs[cid]; return !!c && nations.has(c.nation); };
  const mine = (c: Competition) => (c.nation >= 0 ? nations.has(c.nation) : main);
  // ligaerne spilles færdig; pokalernes kampe, der skulle være spillet (forkørslen, en runde trukket med en dato i fortiden)
  const open = Object.values(g.comps).filter((c) => mine(c) && !c.finished && c.type !== 'continental');
  compHooks.playOverdue?.(open.filter((c) => c.type === 'league' || c.type === 'playoff').map((c) => c.id), null);
  compHooks.playOverdue?.(open.filter((c) => c.type === 'cup').map((c) => c.id), g.date);
  // en playoff oprettes først, når ligaerne er færdige
  compHooks.playOverdue?.(Object.values(g.comps).filter((c) => mine(c) && !c.finished && c.type === 'playoff').map((c) => c.id), null);
  const future = new Set<string>();
  for (const f of Object.values(g.fixtures)) if (!f.result && f.date >= g.date) future.add(f.comp);
  const comps = new Set(Object.values(g.comps).filter((c) => mine(c) && (c.finished || c.type !== 'cup' || !future.has(c.id))).map((c) => c.id));
  const label = main ? g.season : cmNatSeason(g, nation!);
  return { main, nations, club, player: (p) => (p.club ? club(p.club) : main), comps, label, next: main ? g.season + 1 : seasonYearAfter(g.date) };
}

/** Den originale database i ægte tilstand: dagens sæsonskifter (newDay, før dagens øvrige systemer) – Europa 20/6, de andre lande på deres dag */
export function cmSeasonDaily() {
  const g = gs();
  const due = cmSeasonDue(g);
  if (due.main) seasonRollover(makeScope(true));
  for (const n of due.nations) seasonRollover(makeScope(false, n));
  cmDiscSeasonDay(g, due.main);
}

/** Kaldes 1. juli (udvidet spil, 2026/27) – med `sc` sæsonskiftet pr. land (cmSeasonDaily) */
export function seasonRollover(sc: Scope | null = null) {
  const g = gs();
  const inClub = (cid: number) => !sc || sc.club(cid);
  const inComp = (id: string) => !sc || sc.comps.has(id);
  const humanIn = () => !sc || (g.userClub ? sc.club(g.userClub) : sc.main);
  // et land med egen dag: årstallet i historik, rekorder og statistik er landets afsluttede sæson (Argentina/Australien 31/7: året før g.season)
  const keepSeason = g.season;
  if (sc && !sc.main) g.season = sc.label;
  // den afsluttede sæsons europæiske turneringer tilbage (de nye blev oprettet i juni – cmEurope.ts; ved hovedskiftet 20/6 oprettes de her)
  if (!sc || sc.main) {
    if (sc) cmEuroPrepareNext(g, g.cmLastTables ?? {}, g.cmLastCupWin ?? {});
    cmEuroRolloverStart(g);
  }
  cmBeforeRollover(g, inClub);
  seasonPrizeMoney(sc ? (id) => sc.comps.has(id) : undefined);
  const cmAw = cmAwOn(g);
  if (!cmAw) monthlyAwards(); // juni-kåringer inden arkivering
  const summary = seasonAwards(sc);
  // den originale database i ægte tilstand: originalens priser (cmAwards.ts) – ingen gallaaften/Ballon d'Or-nyheder fra spillet
  if (!cmAw) seasonGala(summary);
  // landets sæsonslut: Comp_Stats for dets turneringer og managernes sæsonpoint (Staff_Records::end_season_for_nation 0x86d6e0)
  cmAwardsRollover(g, sc ? (id) => sc.comps.has(id) : undefined, sc ? sc.club : undefined);
  // historikken: ét afsnit pr. sæson – landene med egen dag lægger deres turneringer i afsnittet for deres sæson
  const prevSum = sc ? g.seasonHistory.find((s) => s.season === summary.season) : undefined;
  if (prevSum) prevSum.comps.push(...summary.comps); else { g.seasonHistory.push(summary); g.seasonHistory.sort((a, b) => a.season - b.season); }
  // Udfordringer og bestyrelsens dom – pr. menneskelig manager
  const challengeResults = new Map<string | undefined, 'won' | 'lost'>();
  if (legacyExtended()) ffpReview(); // FFP kom først i 2011
  forEachHuman(() => {
    if (!humanIn()) return;
    const club = g.clubs[g.userClub];
    if (club) {
      const comp = g.comps[club.league];
      const pos = comp ? finalOrder(comp).indexOf(club.id) + 1 : 99;
      const trophy = Object.values(g.comps).some((c) => c.winner === club.id && c.type !== 'playoff' && inComp(c.id));
      sponsorSeasonBonus(pos, g.board.expectedPos, trophy);
    }
    // Manager Score beregnes før bestyrelsens dom (en fyring ved sæsonslut trækker fra)
    const score = computeSeasonScore(false);
    const verdict = boardSeasonEnd();
    recordSeasonScore(score, verdict === 'sacked');
  });
  seasonCareers((cid) => strengthRank(g.clubs[cid]).rank, sc ? (id) => sc.comps.has(id) : undefined);
  updateClubReps();
  const prevTables: Record<string, number[]> = {};
  for (const comp of Object.values(g.comps)) if (comp.type === 'league' && comp.finished && inComp(comp.id)) prevTables[comp.id] = finalOrder(comp);
  // originalens marked (cmMarketOn – alle CM-databaser i ægte tilstand): klubbens sidste division og placering (club +0x5b/+0x5f – Comp_Stats'
  // udgangsrækkefølge næste sæson; trupplanen/lønnen læser dem)
  if (cmMarketOn(g) && g.cmClubStat) for (const [lid, order] of Object.entries(prevTables)) {
    const cid = +(lid.match(/(\d+)$/)?.[1] ?? NaN);
    order.forEach((club, i) => { const s = g.cmClubStat![club]; if (s) g.cmClubStat![club] = [s[0], s[1], cid, i + 1]; });
  }
  // pokalvindere (pr. nation) får en europæisk plads
  const cupWinners: Record<number, number> = {};
  for (const comp of Object.values(g.comps)) if (comp.type === 'cup' && comp.winner && comp.nation >= 0 && !comp.id.startsWith('SC-') && inComp(comp.id)) cupWinners[comp.nation] = comp.winner;
  // landene med egen dag: tabellerne og pokalvinderen gemmes til Europas seeding ved hovedskiftet (cmEuroPrepareNext)
  if (sc && !sc.main) {
    Object.assign((g.cmLastTables ??= {}), prevTables);
    Object.assign((g.cmLastCupWin ??= {}), cupWinners);
  }
  // rekordbogen: før op/nedrykning (placeringen i den liga, klubben spillede i) og før statistikken nulstilles
  recordsSeasonEnd((c) => (prevTables[c.league] ?? []).indexOf(c.id) + 1, inClub);
  // originalens sæsonopdatering 0x5d5ae0 (0x5d5cfb): klubbernes tilskuersnit af den afsluttede sæson (0x5d6280) – før op-/nedrykningen
  cmCrowdSeason(g, Object.values(g.comps).filter((c) => c.type === 'league' && inComp(c.id) && nationLoaded(g, c.nation)).map((c) => c.id));
  const tierBefore = new Map(Object.values(g.clubs).map((c) => [c.id, g.leagues[c.league]?.tier ?? 9]));
  promotionRelegation(sc);
  // originalens sæsonskifte: Conference ↔ Third Division (eng_prm.cpp 0x574e60, efter ombytningerne 0x5752e0)
  cmNonLeagueRollover(g, inClub);
  // udfordringer tjekkes efter op/nedrykning (så "ryk op" tæller i oprykningssæsonen)
  forEachHuman(() => {
    if (!g.challenge || g.challenge.done || !humanIn()) return;
    const ch = CHALLENGES.find((c) => c.id === g.challenge!.id);
    if (!ch) return;
    // ældre gemte udfordringer har ingen klub – brug managerens
    const club = g.challenge.club ?? g.userClub;
    if (ch.check(g, club)) challengeResults.set(g.active, 'won');
    else if (g.season >= g.challenge.deadlineSeason) challengeResults.set(g.active, 'lost');
  });
  seasonWageClauses(tierBefore, inClub);
  // ægte tilstand: spillets egne præstationer og sæsonfortælling har intet modstykke i originalen (nyhedsomfanget cmMediaOn – alle CM-databaser)
  if (!cmMediaOn(g)) { achievementsSeasonEnd(tierBefore); storySeasonEnd(tierBefore); }
  // ligaer kan have skiftet klubber → opdater prevTables så europæiske pladser kun gives til tier-1
  for (const [lg, order] of Object.entries(prevTables)) prevTables[lg] = order.filter((cid) => g.clubs[cid].league === lg);
  storeCompRecords(sc ? (id) => sc.comps.has(id) : undefined); // før statistikken nulstilles og kampprogrammet ryddes
  archiveStats(sc);
  // den originale database i ægte tilstand: kontrakterne og lejeaftalerne udløber dagligt (cmSeasonOn – sim.ts newDay)
  if (!sc) contractsAndLoans();
  // den originale database i ægte tilstand: pensioneringerne sker dagligt efter originalens liste (cmRetire.ts – PLAYER_REGEN 0x7a59e0)
  if (!cmRetireOn(g)) retirements();
  prune(sc);
  // originalen: regens dukker op lige efter pensioneringen (alder < 30 samme dag, ellers inden for 65 dage) – ikke i marts
  if (originalRegens() && (!sc || sc.main)) spawnRegenQueue();
  if (sc) { for (const id of sc.comps) delete g.comps[id]; } else g.comps = {};
  g.season = keepSeason;
  if (!sc || sc.main) g.season += 1;
  rebuildIndexes();
  // ingen klub må starte sæsonen med for få spillere
  if (!sc || sc.main) aiFillSquads(20);
  for (const c of Object.values(g.clubs)) {
    if (!inClub(c.id)) continue;
    const sq = squad(c.id);
    if (c.manager === -1) {
      // menneskestyret klub: reserveholdet sørger for at der er nok spillere til at stille hold
      // ægte tilstand: originalens fyldspillere (cmVirtual.ts) dækker en for lille trup – ingen opdigtede spillere eller nyhed
      if (sq.length < 16 && !cmVirtualOn(g)) {
        const before = sq.length;
        fillSquad(c, sq, clubLevel(c.id) - 15, g.date, hash(g.seed, g.season, c.id), 16);
        asOwner(c.id, () => addNews({ cat: 'youth', key: 'news.reservesPromoted', params: { n: squad(c.id).length - before } }));
      }
      continue;
    }
    // (27/11) originalens fyldspillere (cmVirtual.ts 0x90dae0) laves før kampen og slettes efter – de ikke-valgte landes klubber får ingen
    // opdigtede spillere ved sæsonskiftet (som ved spilstarten, newgame.ts memAll): før ~7.400 nye, gemte spillere pr. sæson (Normal)
    if (cmVirtualOn(g) && !g.activeNations.includes(c.nation)) continue;
    if (sq.length < 18 && !g.leagues[c.league]?.hidden) fillSquad(c, sq, clubLevel(c.id) - 6, g.date, hash(g.seed, g.season, c.id), 20);
  }
  newSeasonBudgets(sc ? inClub : undefined);
  if (!sc || sc.main) boardEventsSeason();
  const before = new Set(Object.keys(g.comps));
  if (sc) {
    // de spilbare lande i skiftet får deres nye sæson; en pokal, der stadig har kampe forude, er allerede den nye sæsons
    const nations = new Set(g.activeNations.filter((n) => sc.nations.has(n)));
    const keepCups = new Set([...nations].filter((n) => Object.values(g.comps).some((c) => c.type === 'cup' && c.nation === n && c.id.startsWith('CUP-'))));
    setupSeasonComps(sc.next, prevTables, cupWinners, { nations, euro: sc.main, keepCups });
    // landene med egen dag (og i ældre gemte spil dem, der skiftede med Europa) skifter fremover på deres dag
    for (const n of nations) if (!cmMainNation(g, n)) (g.cmNatSeason ??= {})[n] = sc.next;
  } else setupSeasonComps(g.season, prevTables, cupWinners);
  const fresh = Object.values(g.comps).filter((c) => !before.has(c.id));
  // den nye sæsons kampe, der skulle have været spillet (et ældre gemt spil, en sæson der starter før landets dag)
  if (sc) compHooks.playOverdue?.(fresh.filter((c) => c.nation >= 0).map((c) => c.id), g.date);
  // original DB i ægte tilstand: League::pay_tv_rights 0x683010 i ligaernes create_table (cmFinance.ts)
  if (cmFinOn(g)) for (const comp of fresh) if (comp.type === 'league') cmLeagueTv(g, comp.id, comp.clubs);
  for (const c of Object.values(g.clubs)) if (c.manager !== -1 && inClub(c.id)) c.tactic = null;
  // den originale database i ægte tilstand: League::set_club_season_expectations 0x68aa80 for alle ligaklubber (cmBoardGame.ts)
  cmBoardSeasonSetup(g, sc ? new Set(fresh.map((c) => c.id)) : undefined);
  // 0x79cee0 fra hver turnerings sæsonstart: dommernes pensionering og nye dommere (cmOfficials.ts – kun spil med dommerpuljerne)
  cmOfficialsSeasonStart(g, g.date, new Set(fresh.map((c) => c.id)));
  forEachHuman(() => {
    if (!humanIn()) return;
    if (g.userClub) { if (!cmBoardOn(g)) setBoardExpectation(); if (legacyExtended()) addNews({ cat: 'finance', key: 'sponsor.offers', params: {} }); }
    startScoreSeason();
    initKnowledgeKeep();
    const result = challengeResults.get(g.active);
    if (result && g.challenge) {
      g.challenge.done = result;
      addNews({ cat: 'general', key: result === 'won' ? 'challenge.won' : 'challenge.lost', params: { id: g.challenge.id } });
    }
  });
  // AI-klubberne deler truppen igen (førstehold/reserver) efter sommerens handler og ungdomsspillere
  for (const c of Object.values(g.clubs)) if (inClub(c.id) && !isHumanClub(c.id) && !g.leagues[c.league]?.hidden && hasReserveTeam(g, c.id)) splitReserves(c.id);
  if (!sc || sc.main) addNews({ cat: 'general', key: 'news.newSeason', params: { season: `${g.season}/${String(g.season + 1).slice(2)}` } }, { all: true });
  // et land med egen dag: kun til managerne i landet, sæsonen efter året (Norge 2002) – spillets egen nyhed (ægte tilstand filtrerer den fra)
  else forEachHuman(() => { if (humanIn()) addNews({ cat: 'general', key: 'news.newSeason', params: { season: String(sc.next) } }); });
}

function initKnowledgeKeep() {
  const g = gs();
  // CM 01/02's kendskab nulstilles ikke ved sæsonskiftet (0x5b0260 glemmer efter 540 dage)
  if (cmKnowOn(g)) return;
  const old = g.knowledge;
  initKnowledge();
  for (const [k, v] of Object.entries(old)) g.knowledge[Number(k)] = Math.max(g.knowledge[Number(k)] ?? 0, v * 0.85);
}
