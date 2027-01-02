// GridSim: gittermotoren (originalens kampmotor, gridMatch.ts) med LiveSim-fladen, så spillet (sim.ts makeMatch) og
// kampskærmene kan bruge den som zonemotoren. Registreres med setGridFactory (liveSim.ts) – kun når gridEngineOn(g).
//
// Ét step() = ét tik af originalens løkke (sub_6b98c0); minuttet = floor(tik/11) + 1 (990 tik ≈ 90 min, som m.clock), højst 45/90/105/120.
// Begivenheder kommer fra GridListener (ingen tilfældige tal), så tallene er de samme som runGridMatch.
// Udskiftninger (matchSubs.ts): computeren skifter selv (opts.aiSubs), menneskets substitute() sker ved næste dødbold; skadede bæres ud
// (sub_6d0b60). Forlænget spilletid og straffesparkskonkurrence som originalen (sub_6bd930, sub_6be710 – shootout.ts), når opts.needsWinner.
// Assisten = MATCH_PLAYER +0x10 (R4.ts: afleveren 0x707107, straffens vinder 0x706e44, retningsændret 0x706f7d); holdsnak findes ikke i originalen (applyTalk gør intet).
// Kommentaren: originalens kommentarkø (Match_Events, matchEvents.ts) kører inde i motoren ved originalens kaldsteder og trækker dens tilfældige
// tal; efter hvert tik læses de nye poster (drain) og bliver til linjer med begivenheden og varianten (CommentaryLine.ev/v), som UI'et viser
// uden eget valg (ui/matchTexts.ts). Begivenheder, hvis kaldsted endnu ikke er porteret (skud/mål, kort, frispark, udskiftninger, skader,
// straffesparkskonkurrencen), får stadig de *estimerede* linjetyper via MAP – se ENGINE_PORT_PLAN.md.
// Kampstatistikken (runde 10C) er originalens egne tællere: spillerens MATCH_PLAYER +0x1/+0x2 afleveringer (forsøgt/nået en medspiller),
// +0x4/+0x5 tacklinger (forsøgt/vundet), +0x7/+0x8 hovedstødsdueller (forsøgt/vundet) – holdets tal er summen af spillernes, som originalens
// sub_6ce460 (0x6ce4b3–0x6ce5ed: holdblokken engine+0xf5e2… = Σ spillerne) – og holdblokkens indkast +0xf5c8 (sub_6c4290). Originalen har
// ingen tæller for besiddelse, varmekort, zonekontrol eller momentum: de er *visning* af motorens faktiske tilstand efter hvert tik (boldens
// felt og holdet med bolden), talt her i adapteren uden at røre motoren.

import { nationLanguage } from './nationLanguage';
import { Rng } from '../../rng';
import type { CommentaryLine, MatchEvent, MatchReport, MatchStatsSide, Player, ShootoutKick, ShotRecord, Tactic } from '../../types';
import type { EngineOptions, EngineTeam } from '../match';
import type { LiveSim, LiveSimPlayer, LiveSimTeam, LiveTeamView, PitchSnap } from '../liveSim';
import { createGridMatch, randOf, randOfRng, type GP, type GridManager, type GridMatch, type GridSideStats } from './gridMatch';
import { gs, hasGame } from '../../state';
import { cmTrainSquads } from '../../cmTraining';
import { fixtureSubRule } from '../../rules';
import { aiPickCtx, engineManager, perceivedFor, type AiPickCtx } from './aiTeam';
import { EVENT_NAMES } from './eventTable';
import { gameInputsCtx } from './gameInputs';
import type { StoryPost } from './matchStories';
import { gridTacOf } from '../../cmStaffInit';
import { gamePostReport } from './postMatchGame';
import { natOfClub } from '../../cmVirtual';
import { cmQuickMatch } from '../../cmQuickMatch';
import { cmMediaOn, contractBl } from '../../cmPlayerData';
import { cmSquadCounts, cmSquadRule } from '../../cmEligibility';
/** cmReserves.ts RES_COMP (baggrundskampene, fixture −2) */
const RES_COMP = 'RES';
import type { CmPostResult } from '../../types';

/** originalens begivenheder → UI'ets linjetype (fremhævning/lyd/mål-blink); resten er spil-for-spil ('pl-o', kun klassisk + playByPlay) */
const SEM: Record<string, { k: string; hi?: boolean }> = {
  START_MATCH: { k: 'kickoff', hi: true }, HALF_TIME_WHISTLE: { k: 'halftime', hi: true }, FINAL_WHISTLE: { k: 'fulltime', hi: true },
  END_OF_NINETY_MINUTES: { k: 'extratime', hi: true }, TIME_ADDED_ON: { k: 'added-time' }, RESTART_OFFSIDE: { k: 'offside' },
  RESTART_CORNER: { k: 'corner' }, PLAYER_KNACKERED: { k: 'knackered' }, KICK_OFF: { k: 'kick-off' },
  // kortene fra de forseelser, der er koblet til køen (sub_6f09f0, sub_716e10, sub_716c90) og computerens udskiftninger (sub_6e1090)
  YELLOW_CARD: { k: 'yellow' }, SECOND_YELLOW_CARD: { k: 'red' }, SENT_OFF: { k: 'red' }, SENT_OFF_FOR_PROFESSIONAL_FOUL: { k: 'red' },
  SUBSTITUTION: { k: 'sub' }, REPLACING_INJURED_PLAYER: { k: 'sub' },
  // skuddet sub_702050 (takeShot.ts): målet, redningerne, afbrænderne og blokeringerne står i køen – adapterens *estimerede* linjer er væk
  GOAL_SCORED: { k: 'goal', hi: true }, ILLEGAL_GOAL_ONE: { k: 'goal-offside', hi: true }, ILLEGAL_GOAL_TWO: { k: 'goal-offside', hi: true },
  GOAL_DISALLOWED: { k: 'goal-offside', hi: true },
  GOALKEEPER_PARRY: { k: 'save' }, GOALKEEPER_TIPPED: { k: 'save' }, GOALKEEPER_HELD: { k: 'save' }, GOOD_SAVE_HELD: { k: 'save' },
  GOOD_SAVE_NOT_HELD: { k: 'save' }, GREAT_SAVE_HELD: { k: 'save' }, GREAT_SAVE_NOT_HELD: { k: 'save' }, SAVES_PENALTY: { k: 'pen-saved', hi: true },
  MISSED_PENALTY: { k: 'pen-miss', hi: true },
  SHOT_WIDE: { k: 'wide' }, SHOT_WELL_WIDE: { k: 'wide' }, SHOT_JUST_WIDE: { k: 'wide' }, SHOT_OVER: { k: 'wide' }, SHOT_WELL_OVER: { k: 'wide' },
  SHOT_JUST_OVER: { k: 'wide' }, SHOT_OVER_WIDE: { k: 'wide' }, SHOT_WELL_OVER_WIDE: { k: 'wide' }, SHOT_WELL_OVER_HEADER: { k: 'wide' },
  SHOT_HITS_POST: { k: 'wide' }, SHOT_HITS_BAR: { k: 'wide' }, SHOT_CLIPS_POST: { k: 'wide' }, SHOT_CLIPS_BAR: { k: 'wide' },
  BLOCK_SHOT: { k: 'shot-blocked' }, BLOCK_SHOT_HEADER: { k: 'shot-blocked' }, RICHOCHET_SHOT: { k: 'shot-blocked' }, RICHOCHET_SHOT_HEADER: { k: 'shot-blocked' },
  WIN_THE_SHOOTOUT: { k: 'shootout-end', hi: true },
  WALL_BLOCKS_SHOT: { k: 'shot-blocked' }, WALL_DEFLECTS_SHOT: { k: 'shot-blocked' }, CLEARED_OFF_LINE: { k: 'shot-blocked' }, BLOCKED_ON_LINE: { k: 'shot-blocked' },
};

/** 0x76d940: de ni store landsholdsturneringer (VM 404, OL 405, EM 406, Copa 407, ACN 408, Asian Cup 399, Asian Games 398, OFC 402, Confed 403) */
const MAJOR_COMPS = new Set([404, 405, 406, 407, 408, 399, 398, 402, 403]);

const TICKS_PER_MIN = 11;
const TOTAL_TICKS = 990;

const emptyStats = (): MatchStatsSide => ({
  goals: 0, shots: 0, onTarget: 0, xg: 0, possession: 50, corners: 0, fouls: 0, yellows: 0, reds: 0, offsides: 0, passes: 0, passesCompleted: 0,
  throwIns: 0, tackles: 0, tacklesWon: 0, headers: 0, headersWon: 0,
});

const SHOT_OUT: Record<string, ShotRecord['outcome']> = {
  goal: 'goal', goalInOffWoodwork: 'goal', parried: 'saved', held: 'saved', tippedForCorner: 'saved', blocked: 'blocked', deflectedWide: 'blocked',
};

/** xG (*visning*, ingen RNG): sparkets afstand og vinkel til mål fra gitterfeltet (9 × 12 felter ≈ 68 × 105 m; side 0 angriber række 11, side 1 række 0) */
function shotXg(side: number, x: number, y: number): number {
  const dl = (side === 0 ? 11 - y : y) * 8.75 + 4, dw = (x - 4) * 7.5;
  const d = Math.hypot(dl, dw);
  const ang = Math.atan2(7.32 * dl, dl * dl + dw * dw - 3.66 * 3.66);
  const a = ang < 0 ? ang + Math.PI : ang;
  const v = 1 / (1 + Math.exp(-(-1.9 - 0.07 * d + 2.2 * a)));
  return Math.round(Math.min(0.8, Math.max(0.01, v)) * 100) / 100;
}

export class GridSim implements LiveSim {
  readonly engine = 'original' as const;
  readonly teams: [LiveSimTeam, LiveSimTeam];
  readonly opts: EngineOptions;
  minute = 0;
  half = 1;
  moment = 0;
  totalMoments = TOTAL_TICKS;
  finished = false;
  get abandoned(): boolean { return this.g?.abandoned ?? false; }
  commentary: CommentaryLine[] = [];
  events: MatchEvent[] = [];
  shots: ShotRecord[] = [];
  highlights: LiveSim['highlights'] = [];
  corners: LiveSim['corners'] = [];
  shootout?: { score: [number, number]; kicks: ShootoutKick[] };
  private g: GridMatch;
  private byId = new Map<number, LiveSimPlayer>();
  private gpById = new Map<number, GP>();
  /** spillerne på banen pr. plads (som MatchSim's t.on – en udskiftet erstattes af den nye) */
  private on: [LiveSimPlayer[], LiveSimPlayer[]] = [[], []];
  private off = new Set<number>();
  private bench: [number[], number[]] = [[], []];
  /** engine+0 (cmQuickMatch.ts 0x6b66a0 + init_match 0x6b8ade) – regnet første gang, den bruges */
  private quick?: 0 | 1;
  private quickOf!: () => 0 | 1;
  private pens?: [number, number];
  private extra = false;
  /** hurtigkampen (quick_simulate_match 0x6beeb0) er kørt – den viste karakter er +0x1b fra den (quickSim.ts) */
  private quickDone = false;
  /** hurtigkampens engine+0x8ed0 ved slutningen (minutter: 90/120) */
  private quickMin = 90;
  /** ctx.ai – samme array hele kampen, så UI'ets ændring af opts.aiSubs (fællesspil) når motoren */
  private ai: [boolean, boolean];
  private byIdx: [GP[], GP[]] = [[], []];
  /** kampens tal (rand) – også kamprapporten efter slutfløjtet bruger dem */
  private rand: ReturnType<typeof randOf>;
  /** originalens kamprapport efter slutfløjt (postMatchGame.ts: 0x6d1cc0 og 0x6d4a20) */
  private post?: CmPostResult | null;
  /** init_matchs historieposter (engine+0x478e) */
  private stories: StoryPost[] = [];
  /** *visning* (ingen tæller i originalen): tik med bolden pr. hold, boldens felt (zonemotorens 15 zoner) pr. hold med bolden, momentum pr.
   *  5 minutter og holdet med bolden pr. tik (Match Overview's "sidste 5 minutter") – talt af motorens tilstand efter hvert tik */
  readonly heat: [number[], number[]] = [Array(15).fill(0), Array(15).fill(0)];
  readonly possLog: number[] = [];
  /** engine+0x8ed4 (periodens slut 495/990/1155/1320; 0/1 = slut) – skærmen stopper, når den skifter (0x6b98c0 giver 4 ved hver pause) */
  get periodEnd(): number { return this.g.m.periodEnd; }
  /** sub_6cf750: tik med bolden i spil pr. periode (0 = 1. halvleg, 1 = 2., 2 = forlænget, 3 = samlet) */
  get ballInPlay(): readonly number[] { return this.g.ballInPlay; }
  private possTicks: [number, number] = [0, 0];
  private zonePoss = Array(15).fill(0) as number[];
  private zoneTotal = Array(15).fill(0) as number[];
  private momentum: number[] = [];
  private lastPoss: 0 | 1 = 0;

  constructor(home: EngineTeam, away: EngineTeam, opts: EngineOptions, r: Rng) {
    this.opts = opts;
    // engine+0: kun klubkampe i spillet med originalens omdømme/moral (cmMediaOn); trupperne = prepareMatch's udtagelse (11 + bænken)
    const watchedFlag = !!opts.commentary && !((opts.aiSubs?.[0] ?? true) && (opts.aiSubs?.[1] ?? true));
    const quickOf = () => {
      if (this.quick !== undefined) return this.quick;
      const g = hasGame() ? gs() : null, f = g && opts.fixtureId !== undefined ? g.fixtures[opts.fixtureId] : undefined;
      const sq = (t: EngineTeam) => [...t.tactic.lineup, ...(t.tactic.bench ?? [])].map((id) => t.players.get(id)).filter((p): p is Player => !!p);
      // baggrundskampen (fixture −2, cmReserves.ts): init_match(kampen, 1, 0, 0) 0x84c3e8 – engine+0 = 1
      return (this.quick = g && f && !opts.intl && cmMediaOn(g) ? (f.comp === RES_COMP ? 1 : cmQuickMatch(g, f, [sq(home), sq(away)], watchedFlag)) : 0);
    };
    this.quickOf = quickOf;
    const mk = (t: EngineTeam, idx: number): LiveSimTeam => {
      const all: LiveSimPlayer[] = [];
      t.tactic.lineup.forEach((id, slot) => {
        const p = t.players.get(id); if (!p) return;
        const sp = this.makeSP(p, idx, slot, 0);
        all.push(sp); this.on[idx].push(sp);
      });
      return { club: t.club, tactic: t.tactic, stats: emptyStats(), all };
    };
    this.teams = [mk(home, 0), mk(away, 1)];
    // (ydelse 14/11) spillets Rng: mulberry32 skrevet ind i rand (samme tal); andre generatorer (underklasser, test) som før
    const rand = this.rand = r instanceof Rng && r.next === Rng.prototype.next ? randOfRng(r) : randOf(() => r.next());
    this.ai = [opts.aiSubs?.[0] ?? true, opts.aiSubs?.[1] ?? true];
    // fixture +0x4d (rules.ts fixtureSubRule): venskabskampen 0x5c5f40 – 9 navngivne udskiftere og 9 udskiftninger; ellers turneringens (opts.subs)
    const fxRule = opts.fixtureId !== undefined && !opts.intl && hasGame() ? fixtureSubRule(gs().fixtures[opts.fixtureId]) : null;
    const subs = fxRule?.used ?? opts.subs ?? 3;
    this.g = createGridMatch({ players: home.players, tactic: home.tactic }, { players: away.players, tactic: away.tactic }, rand, {
      ownGround: !opts.neutral,
      // klubbernes lands sprog (nation.dat +0x77, 8 = engelsk) – protesten sub_716e10's kommentar 0x20f5
      clubLang: [home.club, away.club].map((c) => nationLanguage(gs().nations[natOfClub(c) ?? gs().clubs[c]?.nation ?? -1]?.name)) as [number, number],
      // klubbernes omdømme club +0x80 kommer fra gameInputsCtx (databasens rå værdi); managerne fra den originale database (Staff.tac)
      // (Staff.cmNp: ikke-spillerposten efter originalens spilstart, +0x21 som intern værdi – gridTacOf, cmStaffInit.ts)
      managers: [home.club, away.club].map((c, i) => { const st = engineManager(c, this.ai[i]); const tac = gridTacOf(st); return st && tac ? { id: st.id, ca: st.ca ?? st.rep * 2, tac } : null; }) as [GridManager | null, GridManager | null],
      // hold+0x1b's bedømmelse 0x6e86d0 (computerens styrke under kampen, 0x6df4ae)
      perceived: [home.club, away.club].map((c, i) => perceivedFor(c, this.ai[i])) as [((p: Player) => number) | null, ((p: Player) => number) | null],
      // computerens holdudtagelse (aiTeam.ts): dato, spillets frø [0xdd7120] og managerens bedømmelse (viste Judging Ability/Potential)
      // (27/11) + holdarkets grænse for kampen (0x8cf7e0/0x8cf880 → pick_team's 0x6e8910, cmEligibility.ts) – ikke landskampe
      pick: [home.club, away.club].map((c, i) => {
        const x = aiPickCtx(c, this.ai[i]);
        const f = opts.fixtureId !== undefined && !opts.intl ? gs().fixtures[opts.fixtureId] : undefined;
        const rule = x && !x.national ? cmSquadRule(gs(), f) : null;
        if (x && fxRule) x.benchSize = fxRule.named;
        if (x && rule) x.quota = { limit: rule.limit, counts: (p) => cmSquadCounts(gs(), rule, p, c) };
        return x;
      }) as [AiPickCtx | null, AiPickCtx | null],
      // computerstyret hold: sub_6c54a0 retter og skifter kun dem (menneskets hold ændres aldrig af motoren)
      ai: this.ai,
      subs: [subs, subs],
      needsWinner: opts.needsWinner,
      // engine+0x8ebb: originalen sætter den kun for kampen på kampskærmen (init_match's 4. argument fra match_screens.cpp, 0x6b53ba) –
      // de øvrige kaldere (dagens kampe 0x6b4af2, 0x6b5ca7, 0x6b6b71, 0x84c3e8) giver 0. Her: kampen med kommentar, hvor et menneske styrer
      // mindst ét hold (createLiveMatch); ferien (quickPlayUserMatch, begge hold computerstyrede), computerens kampe og laboratoriet: 0
      watched: !!opts.commentary && !(this.ai[0] && this.ai[1]),
      // spillets egne inddata (gameInputs.ts): spiller-/staffposterne, sub_6ec010's omgivelser, klubbernes omdømme club +0x80, fixture-posten
      ...(() => { const f = opts.fixtureId !== undefined ? gs().fixtures[opts.fixtureId] : undefined;
        return gameInputsCtx(home.club, away.club, { compId: f?.comp, stage: f?.stage, date: gs().date, fixtureId: opts.fixtureId, ai: [this.ai[0], this.ai[1]], intl: opts.intl, quick: quickOf }); })(),
      // init_matchs historieposter (engine+0x478e, matchStories.ts) → kamprapporten 0x6d1cc0 (postMatchGame.ts gamePostReport)
      onStories: (posts) => { this.stories = posts; },
      on: {
        goal: (p, assister, pen) => {
          const s = this.byId.get(p.src.id), a = assister ? this.byId.get(assister.src.id) : undefined;
          if (s) s.line.goals++;
          if (a) a.line.assists++;                                                    // +0x10 (0x706e44) – efter kampen sat af tælleren (cmr[3])
          this.events.push({ m: this.minute, t: p.side, k: 'goal', p: p.src.id, ...(a ? { p2: a.p.id } : {}), ...(pen ? { pen: true } : {}) });
          // målets kommentar er originalens (GOAL_SCORED/GOAL_ONE/SCORED_PENALTY i køen, sub_702050) – kun stillingslinjen (UI'et) står her
          this.line('score', null, null, true);
        },
        // selvmål (sub_70c040 → onOwnGoal): målet tæller for modstanderne – som MatchSim ({ k: 'goal', og: true }, t = holdet der får målet)
        ownGoal: (p) => {
          this.events.push({ m: this.minute, t: (1 - p.side) as 0 | 1, k: 'goal', p: p.src.id, og: true });
          this.line('score', null, null, true);
        },
        shot: (p, outcome) => {
          const s = this.byId.get(p.src.id); if (s) { s.line.shots++; if (outcome !== 'blocked' && outcome !== 'deflectedWide' && outcome !== 'wide' && outcome !== 'overBar') s.line.on = (s.line.on ?? 0) + 1; }
          const o = SHOT_OUT[outcome] ?? 'off';
          this.shots.push({ m: this.minute, t: p.side, zone: this.zoneOf(p.x, p.y), xg: shotXg(p.side, p.x, p.y), outcome: o, p: p.src.id, kind: 'normal' });
          this.bump(p.side, o === 'goal' ? 1.2 : o === 'saved' ? 0.6 : 0.3);                   // momentumgrafen (*visning*)
          // redningen/afbrænderen/blokeringen står i køen (sub_702050, sub_70dfd0) – ingen gættet linje oveni
        },
        card: (p, code, commented) => {
          const s = this.byId.get(p.src.id);
          // commented: originalens kortkommentar står i køen (originalLines) – ingen gættet linje oveni
          if (code === 2) { if (s) s.line.yellow++; this.events.push({ m: this.minute, t: p.side, k: 'yellow', p: p.src.id }); if (!commented) this.line('yellow', p, null); }
          else { if (s) s.line.red = true; this.events.push({ m: this.minute, t: p.side, k: 'red', p: p.src.id }); if (!commented) this.line('red', p, null); }
        },
        // hjørnet, offside, pausen og forlænget spilletid: kommentaren er originalens (RESTART_CORNER/RESTART_OFFSIDE/HALF_TIME_WHISTLE/END_OF_NINETY_MINUTES)
        corner: (side) => { this.corners.push({ m: this.minute, t: side, taker: 0, lane: 0, moment: this.moment }); },
        extraTime: () => { this.extra = true; },
        // computerens udskiftninger (menneskets er registreret ved substitute())
        sub: (inn, out, auto) => { if (auto) this.recordSub(inn.side, out.src.id, inn.src.id, false); },   // SUBSTITUTION står i køen (0x6e18b9)
        // sub_6d0b60: båret ud skadet – rapportens skade (spillet giver ham en skade ud fra linjen)
        carriedOff: (p) => {
          const sp = this.byId.get(p.src.id); if (!sp || sp.line.injured) return;
          sp.line.injured = true;
          this.events.push({ m: this.minute, t: p.side, k: 'injury', p: p.src.id });
          this.line('injury', p, null);
        },
        penKick: (k, st) => {
          if (!this.shootout) { this.shootout = { score: [0, 0], kicks: [] }; this.line('shootout', null, null, true); }
          const out: ShootoutKick['outcome'] = k.goal ? 'goal' : SHOT_OUT[k.outcome] === 'saved' ? 'saved' : 'off';
          this.shootout.kicks.push({ t: k.side, p: k.taker.src.id, gk: k.keeper?.src.id ?? 0, outcome: out });
          this.shootout.score = [st.score[0], st.score[1]];
          // sparkets kommentar er originalens (sub_702050 med param 3 og sub_6be710's 0x2005/0x2006) – ingen gættet linje
        },
      },
    });
    for (const p of this.g.m.gp) this.gpById.set(p.src.id, p);
    // MATCH_PLAYER::setup 0x6eb045 → TRAINING_MANAGER 0x8b1750 for hver spiller i begge kamptrupper (0x6e0d00: de 11 + turneringens bænk,
    // fixture +0x4d & 0xf – 9 i venskabskampe) – motorens egen udtagelse (pick_team 0x6dbc50), ikke prepareMatch's (sim.ts viaGrid)
    if (opts.fixtureId !== undefined && !opts.intl && hasGame() && gs().fixtures[opts.fixtureId]) cmTrainSquads(gs(), this.g.m.gp.map((q) => q.src.id), opts.fixtureId);
    this.bench = [0, 1].map((s) => this.g.m.gp.filter((q) => q.side === s && q.slot === -1).map((q) => q.src.id)) as [number[], number[]];
    // computerens holdudtagelse (pick_team 0x6dbc50, aiTeam.ts) vælger sin egen opstilling og bænk – UI'ets lister og rapportens
    // spillerlinjer skal følge motorens 11 (før stod spillets opstilling i rapporten: målscorere uden linje, spillere uden minutter)
    [home, away].forEach((t, idx) => {
      const tac = this.g.m.tactics[idx];
      if (tac.lineup.length === t.tactic.lineup.length && tac.lineup.every((id, i) => id === t.tactic.lineup[i])) return;
      const team = this.teams[idx];
      for (const sp of team.all) this.byId.delete(sp.p.id);
      team.all.length = 0;
      this.on[idx] = [];
      tac.lineup.forEach((id, slot) => {
        const p = t.players.get(id) ?? this.gpById.get(id)?.src; if (!p) return;
        const sp = this.makeSP(p, idx, slot, 0);
        team.all.push(sp); this.on[idx].push(sp);
      });
      team.tactic = { ...tac, lineup: tac.lineup.slice(), bench: this.bench[idx].slice() };
    });
    // spillerne efter indeks på holdet (MATCH_PLAYER+0x2e) – samme rækkefølge som gridMatch's idxOf
    this.byIdx = [0, 1].map((s) => this.g.m.gp.filter((q) => q.side === s)) as [GP[], GP[]];
    // kampposten holdblok +0x35 + 2·i (0x729ff0 0x72a711–0x72a743: 0x5b2ae0(i, 0) på engine+0xc3a8 + 6371·side = starttaktikken,
    // kopieret i init_match 0x6b8b0f) – startertes pladsmaske (+0x12d), som Team of the Week 0x769c70 læser (+0x404)
    for (const t of this.teams) for (const sp of t.all) { const q = this.gpById.get(sp.p.id); if (!sp.line.sub && q && q.slot >= 0) sp.line.pm = q.pos & 0xffff; }
  }

  private makeSP(p: Player, team: number, slot: number, enteredAt: number): LiveSimPlayer {
    const sp: LiveSimPlayer = {
      p, slot, cond: Math.max(0.3, Math.min(1, (p.condition ?? 100) / 100)), rating: 6.1, enteredAt,
      line: { id: p.id, team, rating: 6.1, goals: 0, assists: 0, minutes: 0, yellow: 0, red: false, injured: false, sub: enteredAt > 0, slot, shots: 0, tackles: 0, passes: 0, passesOk: 0, cond: p.condition ?? 100, tckA: 0, hea: 0, heaW: 0, on: 0 },
    };
    this.byId.set(p.id, sp);
    return sp;
  }

  /** en udskiftning i UI'ets lister (on/all/bænk/opstilling), begivenheden 'sub' og kommentaren */
  private recordSub(team: number, outId: number, inId: number, withLine = true) {
    const t = this.teams[team];
    const out = this.byId.get(outId), q = this.gpById.get(inId);
    if (!q) return;
    const slot = out?.slot ?? Math.max(0, q.slot);
    const sp = this.makeSP(q.src, team, slot, Math.max(1, this.minute));
    t.all.push(sp);
    const i = this.on[team].findIndex((s) => s.p.id === outId);
    if (i >= 0) this.on[team][i] = sp; else this.on[team].push(sp);
    if (out) out.line.minutes = Math.max(1, this.minute - out.enteredAt);
    this.off.add(outId);
    this.bench[team] = this.bench[team].filter((id) => id !== inId);
    t.tactic = { ...t.tactic, lineup: t.tactic.lineup.map((id) => (id === outId ? inId : id)), bench: t.tactic.bench.filter((id) => id !== inId) };
    this.events.push({ m: this.minute, t: team, k: 'sub', p: inId, p2: outId });
    if (withLine) this.line('sub', q, out ? this.gpById.get(outId) ?? null : null);
  }

  private line(k: string, a: GP | null, b: GP | null, hi = false) {
    if (!this.opts.commentary) return;
    this.commentary.push({ m: this.minute, k, a: a ? a.src.last || a.src.first : undefined, b: b ? b.src.last || b.src.first : undefined, t: a ? a.side : undefined, hi });
  }

  /** originalens kommentarposter fra tikket (Match_Events, læst passivt) → linjer med begivenhed og variant. Minuttet: uret ved tikkets start,
   *  højst periodens sidste minut (45/90/105/120) – pausens fløjt og et afspark i samme tik står begge på 45. */
  private originalLines(pe0: number) {
    const ents = this.g.events.drain();
    if (!this.opts.commentary) return;
    const cap0 = pe0 === 495 ? 45 : pe0 === 990 || pe0 === 0 ? 90 : pe0 === 1155 ? 105 : 120;
    const name = (side: number, idx: number) => { const q = idx >= 0 && (side === 0 || side === 1) ? this.byIdx[side][idx] : undefined; return q ? q.src.last || q.src.first : undefined; };
    for (const e of ents) {
      const ev = EVENT_NAMES[e.id - 8000];
      if (!ev) continue;
      const sem = SEM[ev];
      if (!sem && !this.opts.playByPlay) continue;
      this.commentary.push({
        m: Math.min(cap0, Math.floor(e.tick / TICKS_PER_MIN) + 1), k: sem?.k ?? 'pl-o', a: name(e.s1, e.p1), b: name(e.s2 >= 0 ? e.s2 : e.s1, e.p2), t: e.s1,
        ...(e.s2 >= 0 ? { t2: e.s2 } : {}), ...(e.extra ? { x: e.extra } : {}), ev, v: e.variant, ...(sem?.hi ? { hi: true } : {}),
      });
    }
  }

  /** gitterets felt → zonemotorens 15 zoner (5 bånd langs banen fra hjemmeholdets mål × 3 baner) */
  private zoneOf(x: number, y: number): number {
    const b = Math.max(0, Math.min(4, Math.floor(((y + 0.5) / 12) * 5)));
    const l = Math.max(0, Math.min(2, Math.floor(x / 3)));
    return b * 3 + l;
  }

  /** minuttet spilleren er ude af kampen (skiftet ud/udvist/båret ud), ellers det nuværende */
  private minutesOf(p: GP, sp: LiveSimPlayer): number {
    const st = this.g.subState(p);
    const end = st && !p.active ? [st.minuteOff, st.minuteRed, st.minuteInjured].filter((x) => x >= 0).sort((a, b) => a - b)[0] : undefined;
    const now = Math.min(this.extra ? 120 : 90, this.minute);
    // menneskets udskiftning bestilles straks, men sker først ved næste dødbold (0x6c54a0): motorens minuteOn tæller
    const start = st && st.minuteOn >= 0 ? st.minuteOn : sp.enteredAt;
    return Math.max(0, (end !== undefined ? Math.max(end, start) : now) - start);
  }

  /** gitterets tal og spillernes karakter/kondition → UI'ets genstande (de samme genstande hele kampen) */
  private sync() {
    this.syncSlots();
    if (!this.headless) { this.syncStats(); return; }
    // (hukommelse 6/12) runToEnd: ingen ser kampen – tallene skrives først ved slutfløjtet (end()); motoren læser dem ikke. En linje,
    // der endnu ikke har tal (kampens start, indskiftet), får dem straks som før, så linjens felter står i samme rækkefølge i det gemte
    // spil (cy/cw kommer til senere ved det første kort). Før skrev hvert tik alle tal (~220 MB affald pr. 3 dage, Maximum).
    for (const p of this.g.m.gp) { const sp = this.byId.get(p.src.id); if (sp && sp.line.cmr === undefined) this.syncLine(p, sp); }
  }
  private headless = false;
  private syncStats() {
    const m = this.g.m;
    this.teams.forEach((t, i) => {
      const s: GridSideStats = m.stats[i];
      // sub_6ce460: holdets afleveringer/tacklinger/hovedstød = summen af spillernes tællere (alle 20 i kamptruppen)
      let pa = 0, pc = 0, ta = 0, tw = 0, ha = 0, hw = 0;
      for (const q of this.byIdx[i]) { pa += q.c01 & 0xff; pc += q.c02 & 0xff; ta += q.tacklesTried & 0xff; tw += q.tacklesWon & 0xff; ha += q.b7 & 0xff; hw += q.b8 & 0xff; }
      // hurtigkampen tæller kun holdblokkens ord (+0xf5e2… afleveringer, tacklinger, hovedstød) – ikke spillernes
      if (this.quickDone) { const b = this.g.teamBlock(i as 0 | 1); pa = b[0x26]; pc = b[0x28]; ta = b[0x2a]; tw = b[0x2c]; ha = b[0x2e]; hw = b[0x30]; }
      Object.assign(t.stats, { goals: s.goals, shots: s.shots, onTarget: s.onTarget, corners: s.corners, fouls: s.fouls, yellows: s.yellows, reds: s.reds, offsides: s.offsides,
        xg: Math.round(this.shots.filter((q) => q.t === i).reduce((a, q) => a + q.xg, 0) * 100) / 100,
        passes: pa, passesCompleted: pc, throwIns: s.throwIns, tackles: ta, tacklesWon: tw, headers: ha, headersWon: hw });
    });
    // besiddelsen: andelen af tikkene med bolden (*visning*)
    const tot = this.possTicks[0] + this.possTicks[1];
    if (tot > 0) { this.teams[0].stats.possession = Math.round((100 * this.possTicks[0]) / tot); this.teams[1].stats.possession = 100 - this.teams[0].stats.possession; }
    for (const p of m.gp) {
      const sp = this.byId.get(p.src.id); if (sp) this.syncLine(p, sp);
    }
  }

  /** spillerlinjens tal (rapporten/kampskærmen) – kun visning; motoren læser dem ikke */
  private syncLine(p: GP, sp: LiveSimPlayer) {
      // MATCH_PLAYER-tællerne (se filens hoved); tckA/tackles = forsøgt/vundet som zonemotorens linjer (Team Stats: Tck · Won)
      const l = sp.line;
      if (p.yellows || p.reasons[0] || p.reasons[1]) { l.cy = p.yellows; l.cw = [p.reasons[0], p.reasons[1]]; }   // kampposten +0x9d/+0x9f/+0xa0 (Fine 0x5a69b0)
      { const st = this.g.subState(p);
        l.cmr = [p.b0f & 0xff, p.pensTaken & 0xff, p.penGoals & 0xff, p.penGoalsWon & 0xff, p.shots & 0xff, p.shotsOnTarget & 0xff, p.dribblesPast & 0xff,
          p.yellows & 0xff, st && st.minuteRed >= 0 ? 1 : p.b23 ? p.b23 & 0xff : 0]; }                                   // 0x729ff0: resultatpostens +0x22..+0x2d (spillerstatistikken)
      // 0x729ff0: resultatpostens +0x40/+0x43/+0x46/+0x47 (MP +3/+6/+9/+0x12) og +0x29/+0x2a/+0x2b (+0x14/+0x15/+0x13) – kun spejdernes noter
      l.assists = p.penGoalsWon & 0xff;                                                // 0x729ff0: resultatpostens +0x27 = MP +0x10
      l.cmx = [p.assists & 0xff, p.b6 & 0xff, p.b9 & 0xff, p.blocks & 0xff, p.fouls & 0xff, p.foulsSuffered & 0xff, p.offsidesCaught & 0xff];
      l.passes = p.c01 & 0xff; l.passesOk = p.c02 & 0xff; l.tckA = p.tacklesTried & 0xff; l.tackles = p.tacklesWon & 0xff; l.hea = p.b7 & 0xff; l.heaW = p.b8 & 0xff;
      // den viste karakter +0x1b (sub_6ce460: trunc((+0x35 + 500)/1000) klemt 1..10 – originalens Player Ratings og 0x6d26b0's karakter)
      // hurtigkampen: +0x1b = ftol((+0x35 + 6000)·0,0004 + 1,83) (quickSim.ts 0x6c05a2)
      sp.rating = this.quickDone ? p.b1b : Math.max(1, Math.min(10, Math.trunc((((p.rating << 16) >> 16) + 500) / 1000)));
      sp.cond = Math.max(0, Math.min(1, p.condition / 10000));
      sp.line.rating = Math.round(sp.rating * 10) / 10;
      sp.line.cond = Math.round(sp.cond * 100);
      sp.line.cmc = Math.trunc(p.condition);                                                                          // 0x72a934: result +0x36 = ftol(+0x4d)
      sp.line.minutes = this.minutesOf(p, sp);
      // 0x7c0d70 efter hurtigkampen: starterne resultatpost +0x4d = trunc(engine+0x8ed0 / 11) med +0x8ed0 i minutter (types.ts MatchLine.cmMin)
      if (this.quickDone) sp.line.cmMin = sp.line.sub ? 0 : Math.trunc(this.quickMin / 11);
      // 0x4ca6d0 (0x4ca9e4–0x4caa0d) efter hurtigkampen: +0x30/+0x32 skrives ikke (−1) → startere bl = 90 (også udvist/skadet), udskiftere 0.
      // Før faldt cmAfterMatch tilbage på linjens minutter for udviste/skadede startere (exact-phase 321-2001: staff 9753 skadet, exe 90 spil 8)
      if (this.quickDone) sp.line.cmBl = contractBl(!!sp.line.sub, -1, -1);
  }

  private syncSlots() {
    const m = this.g.m;
    // motoren flyttede en spiller ind på en ledig plads (sub_6ce110: den første på banen i mål, når keeperen er udvist/båret ud;
    // 0x6cdd50: computerens markspiller) – UI'ets opstilling følger med: han bytter plads med den, der forlod pladsen. Er pladsen i UI'et
    // stadig en anden på banens (menneskets taktik venter på dødbolden), røres intet.
    for (const p of m.gp) {
      if (!p.active || p.slot < 0 || p.slot > 10) continue;
      const sp = this.byId.get(p.src.id); if (!sp || sp.slot === p.slot) continue;
      const side = p.side, other = this.on[side].find((s) => s !== sp && s.slot === p.slot);
      const oq = other ? this.gpById.get(other.p.id) : undefined;
      if (oq && oq.active && oq.slot >= 0) continue;
      const from = sp.slot, lu = this.teams[side].tactic.lineup.slice();
      // (linjens +0x154-plads – line.slot, clean sheet-bonussen 0x4ca6d0 – røres ikke)
      if (other) { other.slot = from; if (from >= 0 && from < lu.length) lu[from] = other.p.id; }
      sp.slot = p.slot; if (p.slot < lu.length) lu[p.slot] = p.src.id;
      this.teams[side].tactic = { ...this.teams[side].tactic, lineup: lu };
    }
  }

  step(): boolean {
    if (this.finished) return false;
    // run_match_steps 0x6b98ce: engine+0 ≠ 0 → quick_simulate_match 0x6beeb0 i ét kald (ingen trin), så 0x6d0f80/0x6d1cc0 som efter slutfløjtet
    if (this.moment === 0 && this.quickOf() === 1) {
      const r = this.g.quickRun();
      this.quickDone = true; this.quickMin = r.minutes;
      this.extra = r.minutes > 90;
      if (r.pens) this.pens = [r.pens[0], r.pens[1]];
      this.moment = 1;
      this.end();
      return false;
    }
    this.ai[0] = this.opts.aiSubs?.[0] ?? true; this.ai[1] = this.opts.aiSubs?.[1] ?? true;
    const pe0 = this.g.m.periodEnd;
    const ok = this.g.tick();
    this.moment++;
    const m = this.g.m;
    this.half = m.period === 0 ? 1 : 2;
    const cap = m.periodEnd === 495 ? 45 : m.periodEnd === 990 || m.periodEnd === 0 ? 90 : m.periodEnd === 1155 ? 105 : 120;
    this.minute = Math.min(cap, Math.floor(m.clock / TICKS_PER_MIN) + 1);
    this.originalLines(pe0);
    this.sample();
    if (this.extra) this.totalMoments = Math.max(this.totalMoments, this.moment + (m.shootout ? 1 : Math.max(0, 1320 - m.clock)));
    this.sync();
    if (!ok) this.end();
    return !this.finished;
  }

  /** *visning*: holdet med bolden (−1 = ingen → det sidste) og boldens felt efter tikket → besiddelse, varmekort, zonekontrol og momentum.
   *  Ingen tilfældige tal, ingen skrivning i motoren. */
  private sample() {
    const m = this.g.m;
    if (m.poss === 0 || m.poss === 1) this.lastPoss = m.poss;
    const s = this.lastPoss;
    this.possTicks[s]++;
    this.possLog.push(s);
    const z = this.zoneOf(Math.max(0, Math.min(8, m.ballX)), Math.max(0, Math.min(11, m.ballY)));
    this.heat[s][z]++;
    this.zoneTotal[z]++;
    if (s === 0) this.zonePoss[z]++;
    // som zonemotorens momentum (match.ts play()): +0,6 i det sidste bånd før mål, +0,25 i det næstsidste – skaleret til ~240 øjeblikke pr. kamp
    const band = Math.floor(z / 3), rb = s === 0 ? band : 4 - band;
    if (rb >= 3) this.bump(s, (rb === 4 ? 0.6 : 0.25) * (240 / TOTAL_TICKS));
  }

  private bump(side: number, v: number) {
    const b = Math.max(0, Math.floor((Math.max(1, this.minute) - 1) / 5));
    while (this.momentum.length <= b) this.momentum.push(0);
    this.momentum[b] += side === 0 ? v : -v;
  }

  private end() {
    // run_match_steps 0x6ba906 (afbrudt kamp, return 8): hverken kampens spiller 0x6d0f80 eller kamprapporten 0x6d1cc0 – uret står
    this.headless = false;
    if (this.g.abandoned) { this.sync(); this.finished = true; return; }
    this.minute = this.extra ? 120 : 90;
    this.sync();
    // 0x7c0d70 (0x7c11ee–0x7c1251) efter den fulde kamp: minutterne i PlayerStats = resultatposten +0x34 (udvist) > −1 ? den : +0x30 (skiftet ud)
    // > −1 ? den : resultat +0x4d = trunc(engine+0x8ed0 / 11) (0x72a1a4 – uret med tillægstid, fx 91–94); indskiftede (+0x32 ≠ 0xff) minus +0x32
    if (!this.quickDone) {
      const full = Math.trunc(((this.g.m.clock << 16) >> 16) / 11);
      for (const t of this.teams) for (const sp of t.all) {
        const q = this.gpById.get(sp.p.id), st = q ? this.g.subState(q) : undefined;
        const red = st ? st.minuteRed : -1, off = st ? st.minuteOff : -1, on = st ? st.minuteOn : sp.line.sub ? sp.enteredAt : -1;
        const end = red > -1 ? red : off > -1 ? off : full;
        sp.line.cmMin = !sp.line.sub ? end : on < 0 ? 0 : end - on;
        // 0x4ca6d0 (0x4ca9e4–0x4caa0d): kontraktens minutter bl – starter: +0x30 (ud) > −1 ? den : 90 (rød +0x34 og skadet +0x33 bruges ikke);
        // indskiftet: +0x32 > −1 ? max(90 − +0x32, 0) : 0 (hverken ud, rød eller tillægstid)
        sp.line.cmBl = contractBl(!!sp.line.sub, off, on);
      }
    }
    if (this.shootout) {
      this.pens = [this.shootout.score[0], this.shootout.score[1]];
      // WIN_THE_SHOOTOUT (0x2004, sub_6be710 0x6bee52) står i køen – ingen gættet slutlinje
    }
    // 0x6b98c0 ved slutfløjtet (efter 0x6d0f80): kamprapporten 0x6d1cc0 (moral, omdømme) og dommerens karakter 0x6d4a20 med kampens tal
    this.post = gamePostReport(this.g, { home: this.teams[0].club, away: this.teams[1].club, fixtureId: this.opts.fixtureId, neutral: this.opts.neutral, quick: this.quickOf(), stories: this.stories, ...(this.opts.intl ? { intl: { ...this.opts.intl, major: this.opts.intl.b3a === 10 && MAJOR_COMPS.has(this.opts.intl.compId) } } : {}) }, this.rand);
    this.finished = true;
  }

  runToEnd(): MatchReport {
    this.headless = true;
    while (this.step()) { /* tik */ }
    return this.report();
  }

  report(): MatchReport {
    const all = [...this.teams[0].all, ...this.teams[1].all];
    // kampens spiller: sub_6d0f80 ved slutfløjtet (engine+0x477a); før slutfløjt (rapport midt i kampen) den samme regel på stillingen nu
    const mom = this.byId.get(this.g.manOfTheMatch()?.src.id ?? -1) ?? all.slice().sort((a, b) => b.line.rating - a.line.rating)[0];
    return {
      fixture: this.opts.fixtureId ?? 0,
      home: this.teams[0].club,
      away: this.teams[1].club,
      stats: [this.teams[0].stats, this.teams[1].stats],
      players: all.map((s) => s.line),
      events: this.events,
      shots: this.shots,
      momentum: [...this.momentum, ...Array(Math.max(0, 18 - this.momentum.length)).fill(0)].map((v) => Math.round(v * 100) / 100),
      heat: [this.heat[0].slice(), this.heat[1].slice()],
      zoneControl: this.zonePoss.map((v, i) => (this.zoneTotal[i] ? Math.round((v / this.zoneTotal[i]) * 100) / 100 : 0.5)),
      mom: mom?.p.id ?? 0,
      commentary: this.commentary,
      et: this.extra || undefined,
      pens: this.pens,
      shootout: this.shootout?.kicks,
      weather: this.opts.weather,
      pitch: this.opts.pitch,
      referee: this.opts.referee,
      formations: [this.teams[0].tactic.formation, this.teams[1].tactic.formation],
      engine: 'original',
      bench: [this.bench[0].slice(), this.bench[1].slice()],
      ...(this.g.crowdTotal !== null ? { crowd: this.g.crowdTotal } : {}),
      ...(this.post ? { cmPost: this.post } : {}),
      ...(this.quick ? { cmQuick: true } : {}),
      ...(this.g.abandoned ? { abandoned: true } : {}),
      ...(this.g.goals90 ? { goals90: this.g.goals90 } : {}),
    };
  }

  pitch(): PitchSnap {
    const m = this.g.m;
    const last = this.shots[this.shots.length - 1];
    const ax = (y: number) => ((y + 0.5) / 12) * 100, ay = (x: number) => ((x + 0.5) / 9) * 100;
    return {
      zone: this.zoneOf(Math.max(0, Math.min(8, m.ballX)), Math.max(0, Math.min(11, m.ballY))),
      poss: m.poss === 0 || m.poss === 1 ? m.poss : this.lastPoss,
      holder: (m.carrier as GP | null)?.src.id ?? 0,
      moment: this.moment,
      shot: last && last.m === this.minute ? { team: last.t, outcome: last.outcome, zone: last.zone } : null,
      players: m.gp.filter((p) => p.active).map((p) => ({
        id: p.src.id, team: p.side, num: p.src.number ?? p.slot + 1, gk: p.isKeeper, ax: ax(p.y), ay: ay(p.x), dx: ax(p.y), dy: ay(p.x), name: p.src.last,
      })),
    };
  }

  live(teamIdx: number): LiveTeamView {
    const t = this.teams[teamIdx];
    const r1 = (s: LiveSimPlayer) => Math.round(s.rating * 10) / 10;
    return {
      on: this.on[teamIdx].map((s) => {
        const p = this.gpById.get(s.p.id);
        // ude: udvist (en ventende udskiftning tæller allerede som sket). Båret ud skadet (plads −2) står stadig i listen (nedtonet via
        // `injured`), så mennesket kan skifte ham ud – originalen tillader det (matchSubs.human: out.slot === −2)
        const out = p ? !p.active && p.slot !== -2 && !this.isPendingIn(s.p.id) : false;
        return { id: s.p.id, slot: s.slot, num: s.p.number, off: out, cond: Math.round(s.cond * 100), rating: r1(s), yellow: s.line.yellow, injured: s.line.injured, goals: s.line.goals, red: !!s.line.red, enteredAt: s.enteredAt };
      }),
      gone: t.all.filter((s) => !this.on[teamIdx].includes(s)).map((s) => ({ id: s.p.id, slot: s.slot, num: s.p.number, rating: r1(s), yellow: s.line.yellow, goals: s.line.goals, enteredAt: s.enteredAt })),
      bench: this.bench[teamIdx].slice(),
      subsLeft: this.g.subsLeft(teamIdx as 0 | 1),
      stats: t.stats,
      tactic: t.tactic,
    };
  }

  /** spilleren er skiftet ind, men motoren har endnu ikke haft en dødbold */
  private isPendingIn(id: number): boolean {
    const p = this.gpById.get(id);
    return !!p && p.slot === -1 && this.events.some((e) => e.k === 'sub' && e.p === id);
  }

  /** menneskets udskiftning: originalens grænser (udskiftninger tilbage, bænken, spilleren på banen eller båret ud); sker ved næste dødbold */
  substitute(teamIdx: number, outId: number, inId: number): boolean {
    if (this.finished || this.off.has(outId)) return false;
    if (!this.g.substitute(teamIdx as 0 | 1, outId, inId)) return false;
    this.recordSub(teamIdx, outId, inId);
    return true;
  }

  /** menneskets taktik: motorens taktik ændres ved næste dødbold (positionstabellen, instruktionerne, holdflagene) */
  setTactic(teamIdx: number, tactic: Tactic) {
    const t = this.teams[teamIdx];
    const lineup = this.on[teamIdx].map((s) => s.p.id);
    // pladserne i den nye opstilling for dem på banen (bænken og udskiftningerne styres af substitute)
    const slotOf = new Map(tactic.lineup.map((id, i) => [id, i] as [number, number]));
    for (const s of this.on[teamIdx]) { const i = slotOf.get(s.p.id); if (i !== undefined) { s.slot = i; s.line.slot = i; } }
    const lu = tactic.slots.map(() => 0); for (const s of this.on[teamIdx]) if (s.slot < lu.length) lu[s.slot] = s.p.id;
    t.tactic = { ...tactic, lineup: lineup.length ? lu : tactic.lineup.slice(), bench: t.tactic.bench.slice() };
    this.g.setTactic(teamIdx as 0 | 1, t.tactic);
    this.line('tactic-change', null, null);
  }

  /** holdsnak findes ikke i originalens motor (CM 01/02 har ingen) – ingen virkning */
  applyTalk(_teamIdx: number, _boosts: Record<number, number>) { /* ikke i originalens motor */ }
}

/** fabrikken til setGridFactory (liveSim.ts) */
export const gridFactory = (home: EngineTeam, away: EngineTeam, opts: EngineOptions, r: Rng): LiveSim => new GridSim(home, away, opts, r);
