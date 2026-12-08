// Kamprapporten efter slutfløjt (postMatch.ts: 0x6d1cc0/0x6d26b0/0x7172d0/0x6d3610/0x6d3de0 og 0x6d4a20) i spillets kampe: strukturerne bygget
// af spillets data, resultaterne som MatchReport.cmPost (cmPlayerData.ts cmApplyPost overfører dem til spillerne og klubberne).
//
// Kilderne (originalens felt → spillets data):
//   MATCH_PLAYER-felterne          gittermotorens tilstand (postMatchInputs.ts pmPlayerOf – kontrolleret felt for felt mod oraklet)
//   staffposten +0x18/+0x57..+0x5d  GP.staffRaw (gameInputs.ts staffBytes: alder, de skjulte egenskaber), +0x1a = Player.nation
//   spillerposten +5/+9/+0xb/+0xd  GP.recRaw (aiTeam.ts playerRecord: CA og cmRepMem ×50)
//   kontrakten 0x4cf5f0 +0x3d/+0x4f Player.cmContract (cmPlayerData.ts), trupstatus (statusCode) uden den
//   klub +0x80 / +0x53             cmPlayerData.ts clubRepMem / Club.nation; turneringen +0x69 / +0x5d: gameInputs.ts fixtureInfoOf / Competition.nation
//   [0xb74350] +0x10/+0x18         GameState.cmRatingAvg (cmPlayerData.ts – 680/100 ved spilstart)
// Forholdene staff+0x65 og club +0x9b..+0xaf: Player.cmRel / Club.cmPrefs (cmRelations.ts). Findes ikke i spillet (ENGINE_PORT_PLAN.md, runde 9c):
// klubbens rivaler (club +0xb3..+0xbb), club +0xcf, landshold (0x53b900 – landskampene spilles ikke i gittermotoren),
// de store landsholdsturneringer (0x76d940), rundekoderne fixture +0x30/+0x32 (= 0), prøvespillerlisten engine+0x478e (ingen) og managerens
// omdømme i ikke-spillerposten (+8/+0xa/+0xc – Staff har det ikke: 0x6d3610 springes over).
import type { CmPostResult, Fixture, Player } from '../../types';
import { gs, hasGame } from '../../state';
import { clubRepMem, cmGeneratedNow, newCmContract, postHooks, statusCode } from '../../cmPlayerData';
import { fixtureCodesOf, recordBytes, staffBytes } from './gameInputs';
import type { GP, GridMatch, Rand } from './gridMatch';
import { matchReport6d1cc0, playerReport6d26b0, refereeReport6d4a20, type PmManager, type PmClub, type PmEnv, type PmFixture, type PmPlayer, type PmStaff } from './postMatch';
import { isResFixture } from '../../cmReserves';
import { pmPlayerOf, pmSides, refereeInputs } from './postMatchInputs';
import { natClubId, natOfClub, nationalManager } from '../../cmVirtual';
import { RSV_COMP } from '../../cmReserveMatches';
import type { StoryPost } from './matchStories';
import '../../cmMatchStoriesGame';
import { FNP } from '../../fnProbe';   // efterkampsfunktionen 0x6b74a0 (postHooks.stories)

const s8 = (v: number) => (v << 24) >> 24;
const u16 = (a: Int8Array, o: number) => ((a[o] & 0xff) | ((a[o + 1] & 0xff) << 8));
const s16a = (a: Int8Array, o: number) => (u16(a, o) << 16) >> 16;
const s16 = (v: number) => (v << 16) >> 16;

/** turneringen "Friendly" (club_comp.dat 72 – crowd1.txt: A-venskabskampene) */
const FRIENDLY_COMP = 72;

function clubOfGame(id: number): PmClub {
  const g = gs();
  // landsholdet (0x53b900): nat_club.dat's id, omdømme +0x80 (g.intl.info) og landet
  const n = natOfClub(id);
  if (n !== null) { const cid = natClubId(g, n, false); return { key: cid + 1, id: cid, rep: g.intl?.info?.[n]?.rep ?? 0, nation: n + 1, ground: cid + 1, disStaff: [], favStaff: [], rivals: [], cf: 0, national: true, manager: null }; }
  const c = g.clubs[id];
  // club +0x9b..+0xa3 / +0xa7..+0xaf (Club.cmPrefs – personnøglen er person-id + 1 som staffOfGame)
  const cp = c?.cmPrefs, keys = (a: number) => (cp ? cp.slice(a, a + 3).filter((x) => x > 0).map((x) => x + 1) : []);
  return { key: id + 1, id, rep: clubRepMem(g, id), nation: c ? c.nation + 1 : 0, ground: id + 1, disStaff: keys(0), favStaff: keys(3), rivals: [], cf: 0, national: false, manager: null };
}

function staffOfGame(q: GP): PmStaff | null {
  if (cmGeneratedNow(q.src) || !q.staffRaw || !q.recRaw) return null;                // 0x6d20d6: genererede spillere (id ≥ [0xae2364]) får ingen rapport
  return staffOf(q.src, q.staffRaw, q.recRaw);
}
function staffOf(p: Player, S: Int8Array, R: Int8Array): PmStaff {
  return { key: p.id + 1, id: p.id, age: s8(S[0x18]), nation: (p.nation ?? -1) + 1, ambition: S[0x57], determination: S[0x58], pressure: S[0x5a],
    professionalism: S[0x5b], temperament: S[0x5d], rec: { ca: s16a(R, 5), r9: s16a(R, 9), rb: s16a(R, 0xb), rd: s16a(R, 0xd) },
    // staff+0x65 +4..+0xc og +0x10..+0x18 (Player.cmRel – klubnøglen er klub-id + 1 som clubOfGame; postMatch.ts' navne følger låsetrinets felter)
    prefs: p.cmRel ? { disClubs: p.cmRel.slice(0, 3).filter((x) => x > 0).map((x) => x + 1), favClubs: p.cmRel.slice(3, 6).filter((x) => x > 0).map((x) => x + 1) } : null };
}

type PostOpts = { home: number; away: number; fixtureId?: number; neutral?: boolean; intl?: { b3a: number; w30: number; compId: number; major: boolean }; quick?: number;
  /** init_matchs historieposter engine+0x478e (matchStories.ts) */ stories?: StoryPost[] };

/** kampposten (fixture) af spillets kamp – `fix`, når kampen ikke (længere) ligger i g.fixtures (baggrundskampene efter kampen) */
function fixtureOfGame(o: PostOpts, goals: [number, number], fix?: Fixture): PmFixture {
  const g = gs();
  const f = fix ?? (o.fixtureId !== undefined ? g.fixtures[o.fixtureId] : undefined);
  // fixture +0x14 (turneringen) og +0x3a/+0x30/+0x32 som kampens egne koder (fixtureCodesOf): spillets egne turneringer har originalens
  // club_comp-post (CM_COMP_ID – Champions League 326 omdømme 20, UEFA Cup 18, FA Cup 15, League Cup 10, Charity Shield 1; læst i oraklets
  // øjebliksbillede 31/1-02) og Europa +0x3a = 8; venskabskampene har turneringen "Friendly" (club_comp 72, +0x3a = 1 – oraklets crowd1.txt;
  // is_friendly_comp 0x5c6710 = special); baggrundskampen (fixture −2) ingen
  const compId = o.intl ? undefined : f?.comp ?? g.clubs[o.home]?.league;
  const codes = o.intl ? null : fixtureCodesOf(g, f, compId, o.home);
  const friendly = !o.intl && !!compId && compId === 'FRIENDLY';
  const info = o.intl ? { fx3a: o.intl.b3a, comp: o.intl.compId >= 0 ? { rep: g.cmCompRep?.[o.intl.compId] ?? 0 } : null }
    : friendly ? { fx3a: codes!.b3a, comp: { rep: g.cmCompRep?.[FRIENDLY_COMP] ?? 0 } }
    : { fx3a: codes!.b3a, comp: codes!.compId >= 0 && !isResFixture(f) ? { rep: codes!.compRep } : null };
  const comp = o.intl ? undefined : compId ? g.comps[compId] : undefined;
  const home = clubOfGame(o.home), away = clubOfGame(o.away);
  return {
    // baggrundskampene (cmReserves.ts 0x84be20): fixture +0 = −2 (0x84c339) – 0x6d26b0's vægt 5
    id: isResFixture(f) ? -2 : o.fixtureId ?? 0, home, away, ground: o.neutral ? 0 : home.ground, w30: o.intl?.w30 ?? codes!.w30, w32: o.intl ? 0 : codes!.w32, b3a: info.fx3a, b40: f?.comp === RSV_COMP ? 0 : 1,
    // reservekampen (cmReserveMatches.ts): +0x40 = 0 → 0x6d26b0/0x6d3610/0x6d3de0 vejer med turneringens +0x69 alene (Reserve)
    // landsholdsturneringerne: +0x5d = ingen nation; 0x76d940 (de store slutrunder) = major; venskabskampe (0x5c6710) = special
    comp: info.comp ? { rep: info.comp.rep, nation: comp && comp.nation >= 0 ? comp.nation + 1 : 0, major: !!o.intl?.major, special: friendly || (!!o.intl && o.intl.b3a === 9 && o.intl.compId === FRIENDLY_COMP) } : null,
    goals: [goals[0] & 0xff, goals[1] & 0xff],
  };
}

/** 0x4cf5f0 for rapporten: spillerens kontrakt med klubben (ikke udlejede) – +0x3d og +0x4f (trupstatus) */
function contractOfGame(st: PmStaff, club: PmClub): { b3d: number; b4f: number } | null {
  const p = gs().players[st.id];
  if (!p || p.club !== club.id || p.loan) return null;
  const c = p.cmContract ?? newCmContract(statusCode(p));
  return { b3d: c.b3d, b4f: c.b4f ?? (statusCode(p) << 4) };
}

/** CONTRACT_MANAGER::update_after_match 0x4ca6d0, 0x4caf77–0x4cafc8: en spiller i truppen, der ikke spillede (0x4cae7d's betingelser – kalderen),
 *  får rapporten 0x6d26b0(NULL, staff, egen klub, modstanderen, kampen, karakter = snittet [0xb74350]+0x10/+0x18 (6,8 uden kampe) − 0,05 som
 *  float, a7 = 0, a8 = 0): omdømmet +9/+0xb/+0xd skrives i spillerposten, moralen md går til 0x544710(staff, md, 1) (0x6d3196). */
export function notPlayedReport(f: Fixture, side: 0 | 1, p: Player, goals: [number, number], rand: Rand): { md: number; rep: [number, number, number] } | null {
  if (!hasGame() || cmGeneratedNow(p)) return null;
  const g = gs();
  const fx = fixtureOfGame({ home: f.home, away: f.away, fixtureId: f.id, neutral: f.cm ? f.cm.b3c === 1 : f.stage === 'F' }, goals, f);
  const st = staffOf(p, staffBytes(p, g.date), recordBytes(p));
  const env: PmEnv = { b0: 0, avg: [...(g.cmRatingAvg ?? [680, 100]), ...(g.cmRatingAvgQ ?? [680, 100])] as [number, number, number, number], clock: 0, momSet: false,
    staffLimit: Infinity, list: true, trials: null, contract: contractOfGame };
  const [s1, n1] = env.avg;
  const a6 = Math.fround((n1 === 0 ? 6.8 : s1 / n1) - 0.05);                         // 0x4caf8d–0x4cafbf: fld, fsub 0,05, fstp dword
  const md = playerReport6d26b0(null, st, side ? fx.away : fx.home, side ? fx.home : fx.away, fx, a6, 0, 0, env, rand);
  const r = st.rec!;
  return { md, rep: [r.r9, r.rb, r.rd] };
}
postHooks.notPlayed = notPlayedReport;

/** kamprapporten for gittermotorens kamp (efter slutfløjtet) med kampens egne tal (rand) – null uden spil */
export function gamePostReport(gm: GridMatch, o: PostOpts, rand: Rand): CmPostResult | null {
  if (!hasGame()) return null;
  const g = gs();
  const fx = fixtureOfGame(o, [gm.m.goals[0], gm.m.goals[1]]);
  const sides = pmSides(gm);
  const players: [(PmPlayer | null)[], (PmPlayer | null)[]] = [Array(20).fill(null), Array(20).fill(null)];
  const byIdx: [Player[], Player[]] = [[], []];
  for (const s of [0, 1] as const) sides[s].forEach((q, i) => { if (i < 20) { players[s][i] = pmPlayerOf(gm, q, staffOfGame(q)); byIdx[s][i] = q.src; } });
  const env: PmEnv = {
    // engine+0 (cmQuickMatch.ts) og spillets to karaktersnit [0xb74350]+0x10/+0x18 og +0x20/+0x28 (cmPlayerData.ts recordPlayerMatch)
    b0: o.quick ?? 0, avg: [...(g.cmRatingAvg ?? [680, 100]), ...(g.cmRatingAvgQ ?? [680, 100])] as [number, number, number, number], clock: gm.m.clock, momSet: !!gm.manOfTheMatch(),
    staffLimit: Infinity, list: true, contract: contractOfGame,
    // engine+0x478e: init_matchs historieposter (0x6d1d1e–0x6d205c kopierer/filtrerer dem til [0xb67dc8]); opslagene [0xae23bc]/[0xae23b4]
    trials: (o.stories ?? []).map((t) => ({ staff: t.staff, club: t.side ? o.away : o.home, d8: t.b8, b0c: 0, b0d: t.side, b0e: 0, d0f: -1, type: t.type })),
    staffById: (id) => { for (const s of sides) for (const q of s) if (q.src.id === id) return { key: id + 1, rb: q.recRaw ? s16a(q.recRaw, 0xb) : 0 }; return null; },
    clubRepById: (id) => (id === fx.home.id ? fx.home.rep : id === fx.away.id ? fx.away.rep : 0),
  };
  // managerens omdømme 0x6d3610: ikke-spillerpostens +8/+0xa/+0xc (Staff.cmRep / ManagerProfile.cmRep – cmBoard.ts); uden post: springes over
  const mgrOf = (club: number): PmManager | null => {
    const n = natOfClub(club);
    if (n !== null) {
      // landstræneren (menneskets landshold: menneskets post)
      const human = g.manager.national?.nation === n;
      const st = human ? null : nationalManager(g, n), rp = human ? g.manager.cmRep : st?.cmRep, nat = human ? g.manager.nation : st?.nation;
      return rp && nat !== undefined ? { nation: nat + 1, w8: rp[0], wa: rp[1], wc: rp[2] } : null;
    }
    const c = g.clubs[club];
    if (!c) return null;
    const rp = c.manager === -1 ? (club === g.userClub ? g.manager.cmRep : g.humans?.find((h) => h.userClub === club)?.manager.cmRep) : g.staff[c.manager]?.cmRep;
    const nat = c.manager === -1 ? g.manager.nation : g.staff[c.manager]?.nation;
    return rp && nat !== undefined ? { nation: nat + 1, w8: rp[0], wa: rp[1], wc: rp[2] } : null;
  };
  // fnreplay (rep-avg 11): kamprapportens indgang 0x6d1cc0 – MATCH_PLAYER-tællerne +0x1..+0x16, +0x35, +0x1b pr. spiller (inert uden lytter)
  if (FNP.on) FNP.on(0x6d1cc0, { home: o.home, away: o.away, gh: gm.m.goals[0], ga: gm.m.goals[1], quick: o.quick ?? 0, clock: gm.m.clock,
    P: sides.flatMap((s, side) => s.slice(0, 20).map((q, i) => ({ side, i, id: q.src.id, slot: q.slot, r: q.rating, rb: q.b1b, mor: q.morale, mca: q.matchCA,
      on: players[side][i]?.minOn ?? -1, c: [q.c01, q.c02, q.assists, q.tacklesTried, q.tacklesWon, q.b6, q.b7, q.b8, q.b9, q.shots, q.shotsOnTarget, q.goals,
        q.pensTaken, q.penGoals, q.b0f, q.penGoalsWon, q.dribblesPast, q.blocks, q.offsidesCaught, q.fouls, q.foulsSuffered, q.b16].map((x) => (x ?? 0) & 0xff) }))) } as unknown as Record<string, number>);
  const res = matchReport6d1cc0({ fx, players, managers: [mgrOf(o.home), mgrOf(o.away)] }, env, rand);
  const refIn = refereeInputs(gm, sides);
  const ref = refereeReport6d4a20({ ref: 0, comp: fx.comp, ...refIn }, rand);
  const out: CmPostResult = { players: {}, clubRep: [res.clubRep[0], res.clubRep[1]], referee: ref ? ref.score : null,
    managers: [res.managers[0] ? [res.managers[0].w0, res.managers[0].w2, res.managers[0].w4] : null, res.managers[1] ? [res.managers[1].w0, res.managers[1].w2, res.managers[1].w4] : null],
    // [0xb67dc8] til efterkampsfunktionen 0x6b74a0 (cmMatchStoriesGame.ts)
    items: res.items.map((it) => ({ staff: it.staff, club: it.club, d8: it.d8 >>> 0, type: s16(it.type) })) };
  for (const s of [0, 1] as const) players[s].forEach((p, i) => {
    if (!p || p.w47 === undefined || !byIdx[s][i]) return;
    // MATCH_PLAYER +0x17 og +0x49/+0x47/+0x4b = spillerpostens +0x45 og +9/+0xb/+0xd (0x6d35d5's gren uden kampspiller skriver dem dér)
    out.players[byIdx[s][i].id] = { morale: p.morale, rep: [p.w49!, p.w47!, p.w4b!] };
  });
  return out;
}
