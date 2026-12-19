// Computerholdets holdudtagelse før kampen som i originalen: MATCH_MAN::pick_team 0x6dbc50(modstander, 2) – flagene og de tilfældige tal,
// anføreren 0x6e1940, dødboldsskytterne, taktikvalget 0x6e0230 (aiTacticChoice.ts – en af de 45 faste taktikker), bænkpladserne og
// fordelingen 0x6e2000 med bænken (pickTeam.ts) med hele udvælgelsesværdien 0x6e2f20 (roleScore.ts). Kaldes af createGridMatch for
// computerstyrede hold (ctx.ai). Kontrolleret mod den instrumenterede original (scripts/pick-trace-eval.ts/pick-trace-check.ts):
// 0x6e2f20 1.415.898/1.415.898 kald ens af originalens egne input, de 11 og bænken 399/400 ens af originalens værdier.
//
// Vores spillerdata → originalens poster (playerRecord/roleDataOf): spillerposten bygges af Player (CA/PA, omdømmet efter spilstartens udfyldning
// ×50 (cmRepMem, sub_535a80), positionerne og Free Role (+0x1a, cmFree) som i databasen, de viste egenskaber regnet tilbage til de interne –
// intrinsicFromShown, moralen +0x45, fødderne), personposten af alder/klub/ankomst (+0x59 Loyalty, +0x5b Professionalism). Originalens
// spilsystemer holdes i spiltilstanden (game/cmPlayerData.ts): kampstatistikken pr. kategori 0x7c1e30 og formens nibbles (0x7c0d70), spillets
// karaktersnit [0xb74350]+0x10/+0x18, kontraktens +0x3e/+0x3f/+0x44 (0x4ca6d0) og taktiklistens statistik (0x896290, GameState.aiTacticStats).
// Konditionen 0x62c590, trætheden 0x62c3d0 og skaden 0x62ed70 fra originalens konditionsmodul (game/cmFitness.ts, Player.cmFit).
// Kontraktposten (+0x3e/+0x3f/+0x44/+0x45 og +0x4f: trupstatus i høj nibble – computerens trupplan eller Player.squadStatus – og sprognibblen,
// cmLanguage.ts) af Player.cmContract (cmPlayerData.ts); 0x8c7260/0x8c7560 (arbejdstilladelsens kampe spillet/ikke spillet) fra cmPermit.ts.
// *estimeret* (findes ikke uden for originalen): ikke-spillerpostens adresse mod 20 (anføreren) = id mod 20. Uden for den originale database:
// kondition = Player.condition, ingen træthed/skade.

import { FNP } from '../../fnProbe';
import { NO_CARRY, registerCarry } from '../../carry';
import type { GameState, Player, Staff } from '../../types';
import { ATTRS } from '../../attributes';
import { ageOn } from '../../dates';
import { CM_INT_OFFSETS } from '../../playerInit';
import { AI_TACTIC_LIST, chooseAiTactic, type AiTacticEntry, type ChoiceManager, type ChoicePlayer, type TacticStat } from './aiTacticChoice';
import { assignSquad, benchSlots, pickFlags, quotaFix, setPieceTakers, type Rand } from './pickTeam';
import { gs, hasGame } from '../../state';
import { benchSize } from '../../rules';
import { cmGeneratedNow, cmLogic, cmMediaOn, cmContractOf, cmFormRatings, leagueAverage, statAvg, statusCode } from '../../cmPlayerData';
import { cmFitOn, cmFitRead, setMatchSquad } from '../../cmFitnessGame';
import { cmPermitHistory } from '../../cmPermit';
import { newTacticStats, recordTacticResult } from './aiTacticChoice';
import { chooseCaptain, judgeAbility, recentForm, roleScore, tacticScorer, staffIntrinsic, staffShown, type CaptainInput, type Day, type HolidayPick, type RoleData, type RoleInput } from './roleScore';
import { gridTacOf, npShown } from '../../cmStaffInit';
import { isHumanClub } from '../../humans';
import { holidayPickList } from '../../cmHoliday';
import { nationalManager, natOfClub } from '../../cmVirtual';
import { cmForeign } from '../../cmNewsScope';
import { s16 } from '../../cmMem';
import { clubRepMem } from '../../cmPlayerData';

/** spillerens 12 positionsevner som spillerposten +0x0f..+0x1a: GK SW D DM M AM F WB, højre (+0x17, maske 0x800), venstre (+0x18, 0x80),
 *  midt (+0x19, 0x200), fri rolle (+0x1a). Vores Player.side er [L, C, R]. */
export function recordRatings(p: Player): number[] {
  return [...p.pos.slice(0, 8), p.side[2], p.side[0], p.side[1], p.cmFree ?? 1];
}

/** spillerpostens +0x1b..+0x44 (alfabetisk som player.dat) → vores egenskab; de 18 med * er interne værdier i hukommelsen */
const REC_ATTRS: [number, string, boolean][] = [
  [0x1b, 'acceleration', false], [0x1c, 'aggression', false], [0x1d, 'agility', false], [0x1e, 'anticipation', true], [0x1f, 'balance', false],
  [0x20, 'bravery', false], [0x21, 'consistency', false], [0x22, 'corners', false], [0x23, 'crossing', true], [0x24, 'decisions', true],
  [0x25, 'dirtiness', false], [0x26, 'dribbling', true], [0x27, 'finishing', true], [0x28, 'flair', false], [0x29, 'freeKicks', false],
  [0x2a, 'handling', true], [0x2b, 'heading', true], [0x2c, 'importantMatches', false], [0x2d, 'injuryProneness', false], [0x2e, 'jumping', false],
  [0x2f, 'influence', false], [0x31, 'longShots', true], [0x32, 'marking', true], [0x33, 'offTheBall', true], [0x34, 'naturalFitness', false],
  [0x35, 'oneOnOnes', true], [0x36, 'pace', false], [0x37, 'passing', true], [0x38, 'penalties', true], [0x39, 'positioning', true],
  [0x3a, 'reflexes', true], [0x3c, 'stamina', false], [0x3d, 'strength', false], [0x3e, 'tackling', true], [0x3f, 'teamwork', false],
  [0x40, 'technique', false], [0x41, 'throwIns', true], [0x42, 'versatility', false], [0x43, 'creativity', true], [0x44, 'workRate', false],
];
/** målmandsvarianten (0,1·CA) for disse, når GK = 20 (sub_5442f0 via sub_543540); Handling/Reflexes/One on Ones med 0,1·CA for markspillere */
const GK_LOW = new Set(['crossing', 'creativity', 'dribbling', 'finishing', 'marking', 'offTheBall', 'throwIns']);
const OUT_LOW = new Set(['handling', 'reflexes', 'oneOnOnes']);
/** REC_ATTRS med egenskabens indeks og de to flag slået op én gang (playerRecord kaldes for alle spillere hver dag) */
const REC_IDX: [number, number, boolean, boolean, boolean][] = REC_ATTRS.map(([o, k, intr]) => [o, ATTRS.indexOf(k as never), intr, GK_LOW.has(k), OUT_LOW.has(k)]);
// Når de interne værdier findes, skrives disse bytes direkte fra cmInt nedenfor.
const REC_SHOWN = REC_IDX.filter(([o]) => !CM_INT_OFFSETS.some((k) => k === o));

/** sub_544380's omvendte: den interne værdi (midten af dem, der vises som `shown`) for X = (CA eller 0,1·CA) + 2·intern */
const IFS_MEMO = new Map<number, number>();
export function intrinsicFromShown(shown: number, ca: number, low: boolean): number {
  // (runde 10B) ren funktion af (shown, ca, low) – svaret gemmes for heltallige inddata (samme tal, uden løkken over 251 værdier hver gang)
  if (Number.isInteger(shown) && Number.isInteger(ca) && shown >= -1000 && shown <= 1000 && ca >= -100000 && ca <= 100000) {
    const key = ((ca + 100000) * 2001 + (shown + 1000)) * 2 + (low ? 1 : 0);
    let v = IFS_MEMO.get(key);
    if (v === undefined) { v = intrinsicFromShown0(shown, ca, low); IFS_MEMO.set(key, v); }
    return v;
  }
  // (ikke-heltallig shown: midten af løsningerne afhænger kun af round(shown) – gemt; uden løsninger regnes reserven med shown som før)
  if (Number.isInteger(ca) && ca >= -100000 && ca <= 100000 && Number.isFinite(shown)) {
    const rs = Math.round(shown);
    if (rs >= -1000 && rs <= 1000) {
      const key = ((ca + 100000) * 2001 + (rs + 1000)) * 2 + (low ? 1 : 0);
      let v = IFS_MID.get(key);
      if (v === undefined) { v = okMid(rs, ca, low); IFS_MID.set(key, v); }
      return Number.isNaN(v) ? intrinsicFromShown0(shown, ca, low) : v;
    }
  }
  return intrinsicFromShown0(shown, ca, low);
}
const IFS_MID = new Map<number, number>();
/** intrinsicFromShown0's løsninger for round(shown) = rs: midten, eller NaN uden løsninger */
function okMid(rs: number, ca: number, low: boolean): number {
  const base = low ? 0.1 * ca : ca;
  const ok: number[] = [];
  for (let v = -125; v <= 125; v++) if (displayX(base + 2 * v) === rs) ok.push(v);
  return ok.length ? ok[ok.length >> 1] : NaN;
}
function intrinsicFromShown0(shown: number, ca: number, low: boolean): number {
  const base = low ? 0.1 * ca : ca;
  const ok: number[] = [];
  for (let v = -125; v <= 125; v++) if (displayX(base + 2 * v) === Math.round(shown)) ok.push(v);
  return ok.length ? ok[ok.length >> 1] : Math.max(-125, Math.min(125, Math.round((10 * shown - base) / 2)));
}
function displayX(X: number): number {
  const t = X * 0.05 + 10;
  const v = (t * t * 0.1 + t) * (1 / 3) + 0.5;
  return v <= 1 ? 1 : v >= 20 ? 20 : Math.trunc(v);
}

/** Spillerposten (0x46 bytes) af vores Player – som originalen har den i hukommelsen under kampen */
export function playerRecord(p: Player): number[] {
  return playerRecordInto(p, new Array(0x46));
}
/** playerRecord i et givet array (0x46 pladser, nulstilles) – uden de midlertidige arrays (kaldes for alle spillere hver dag i ønskelisterne) */
// (hukommelse, 22/11) uden lukninger og destrukturering pr. kald – kaldes millioner af gange ved spilstarten (~2 GB affald i Safari)
const recW = (r: number[], o: number, v: number) => { r[o] = v & 0xff; r[o + 1] = (v >> 8) & 0xff; };
const recB = (r: number[], o: number, v: number) => { r[o] = Math.round(v) & 0xff; };
export function playerRecordInto(p: Player, r: number[]): number[] {
  r.fill(0, 0, 0x46);
  recB(r, 4, p.number ?? 0); recW(r, 5, p.ca); recW(r, 7, p.pa);
  // omdømmet: spilstartens udfyldte værdier (sub_535a80, cmRepMem) ×50 (0x536e8e); uden dem databasens (cmRep) eller vores 0–100 ×2
  const rp = p.cmRepMem ?? p.cmRep;
  if (rp) { recW(r, 9, rp[0] * 50); recW(r, 0xb, rp[1] * 50); recW(r, 0xd, rp[2] * 50); }
  else { const v = p.rep * 2 * 50; recW(r, 9, v); recW(r, 0xb, v); recW(r, 0xd, v); }
  // positionerne og Free Role som i databasen (1 = ingen – originalens spor har 01, ikke 0) – som recordRatings
  const np = Math.min(8, p.pos.length);
  for (let k = 0; k < np; k++) recB(r, 0xf + k, p.pos[k]);
  recB(r, 0xf + np, p.side[2]); recB(r, 0xf + np + 1, p.side[0]); recB(r, 0xf + np + 2, p.side[1]); recB(r, 0xf + np + 3, p.cmFree ?? 1);
  const gk = p.pos[0] >= 20;
  const ci = p.cmInt, fields = ci ? REC_SHOWN : REC_IDX;
  for (let i = 0; i < fields.length; i++) {
    const e = fields[i], o = e[0], ix = e[1], intr = e[2];
    const shown = p.attrs[ix] || 10;
    recB(r, o, intr ? intrinsicFromShown(shown, p.ca, gk ? e[3] : e[4]) : shown);
  }
  // originalens interne værdier (Player.cmInt, sub_535a80 ved spilstarten – playerInit.ts), når vi har dem
  if (ci) for (let k = 0; k < CM_INT_OFFSETS.length; k++) recB(r, CM_INT_OFFSETS[k], ci[k]);
  recB(r, 0x30, p.feet?.[0] ?? (p.foot === 'L' || p.foot === 'B' ? 18 : 8));
  recB(r, 0x3b, p.feet?.[1] ?? (p.foot === 'R' || p.foot === 'B' ? 18 : 8));
  recB(r, 0x45, p.morale ?? 10);
  return r;
}

/** staff +0x3e/+0x40: datoen han kom til klubben – skiftet i spillet (Player.joined), ellers databasens (Player.cmJoined) */
export const joinedOf = (p: Player): string | undefined => p.joined ?? p.cmJoined;

const DAY_MEMO = new Map<string, Day>();
/** (runde 10B) gemt pr. dato (ren funktion); hvert kald får sit eget objekt som før */
const dayOf = (iso: string): Day => {
  let r = DAY_MEMO.get(iso);
  if (!r) {
    const d = new Date(iso + 'T00:00:00Z'), y = d.getUTCFullYear();
    r = { day: Math.round((d.getTime() - Date.UTC(y, 0, 1)) / 86400000), year: y };
    DAY_MEMO.set(iso, r);
  }
  return { day: r.day, year: r.year };
};

/** Holdets kontekst ud over truppen (alt valgfrit – mangler noget, bruges originalens "uden"-grene) */
export interface AiPickCtx {
  /** spildatoen (ISO) – alder, dage i klubben, året før (0x54c8e0) */
  date?: string;
  /** spillets frø [0xdd7120] (GameState.seed) – 0x6e86d0's spredning */
  gameSeed?: number;
  /** navngivne udskiftere (turneringens +0x4d & 0xf; Premier League 2001/02: 5) */
  benchSize?: number;
  /** manageren (hold+0x1b, ikke-spiller +0x17/+0x18 vist via 0x544410): id, viste Judging Ability/Potential, ankomst */
  judge?: { id: number; ja: number; jp: number; joined?: string } | null;
  /** turneringen tæller klubben (0x48f150 ≠ 0 – ligakamp) */
  leagueMember?: boolean;
  national?: boolean;
  /** klubben (taktiklistens indeks gemmes pr. klub – 0x8967d0) */
  clubId?: number;
  /** taktiklistens statistik (0x896290, GameState.aiTacticStats) – samme liste for alle hold */
  tacticStats?: TacticStat[];
  /** spillets karaktersnit [0xb74350]+0x10/+0x18 (standard 6,8) */
  leagueAvg?: number;
  /** spillerdataene fra spiltilstanden (cmPlayerData.ts) – kun den originale database i ægte tilstand */
  cm?: boolean;
  /** konditionsmodulet (cmFitness.ts, cmFitOn): 0x62c590/0x62c3d0/0x62ed70 og kamptruppen til 0x62c080 – 2001 og 2026/27 i ægte tilstand */
  fit?: boolean;
  /** managerens taktiske egenskaber (team+0x1f, Staff.tac) – omrokeringens taktikvalg 0x6e1aa0 → 0x6e0230/0x6ddab0 */
  manager?: { id: number; ca: number; tac: number[] } | null;
  /** holdarkets grænse for kampen (0x8cf7e0, cmEligibility.ts cmSquadRule): højst `limit` spillere, for hvem `counts` (0x8cf880's tælling) er sand */
  quota?: { limit: number; counts: (p: Player) => boolean } | null;
  /** menneskets klub på ferie med "Use current team selection when possible" (pick_team 0x6dd2cc–0x6dd31e: 0x600a50(klub, 1, 1, 0, 0), hold +0x19 = 0,
   *  0x5fd210 og 0x5fea50(3) → flag 0x400000 efter taktikvalget; 0x6e2000 0x6e21c1 henter så listen 0x5fed50 til 0x6e2f20's arg15) */
  holidaySel?: { list: HolidayPick[]; useTactics: boolean } | null;
}

export interface AiTeamInput {
  /** kandidaterne i truppens rækkefølge: uden skadede/udelukkede/reserver (pick_teams liste) */
  squad: Player[];
  /** managerens taktiske egenskaber (Staff.tac: [Attacking, Directness, Free Roles, Marking, Offside, Pressing, Tactics, yndlingsformation]) */
  tac: number[] | null;
  /** computerens tilstand før kampen (0x6df460 med inMatch = false) */
  mode: number;
  /** klubbens og modstanderens omdømme i originalens skala (club +0x80, 0–10000) */
  rep: number;
  oppRep?: number;
  /** turneringstypen (+0x3a; 1/9 venskabskamp) */
  compType?: number;
  stats?: TacticStat[];
  /** motorens rand (0x90cfc0) – flagenes og bænkpladsernes tilfældige tal; uden: ingen trækkes (rand = 0) */
  rand?: Rand;
  pick?: AiPickCtx;
  /** kun sammenligning med sporet: flagene fra originalen (ellers trukket med rand, pickFlags) */
  flags?: number;
  /** reservesiden (hold +0x19 = 1 – cmReserveMatches.ts): flagene 0x20100 ^ 0x80000 uden tilfældige tal (0x6dcdb9); udelukkelsen af de 14
   *  (reserveExclusion) er gjort af kalderen (squad er uden dem) */
  reserve?: boolean;
  /** pick_teams rotation (0x6dbdc4–0x6dc597): hold +0x1a (3 = ingen) og +0x16 – flagene 0x6dcd90 */
  b1a?: number; b16?: boolean;
}
export interface AiTeamResult {
  index: number; entry: AiTacticEntry; presetIndex: number;
  /** de 11 (staff-id pr. taktikkens plads) og bænken i pladsrækkefølge (idx 11..) */
  lineup: (number | null)[]; bench: number[];
  captain: number | null; setPieces: number[]; flags: number;
}

/** kun diagnose (dq-05g, scripts/dq05g-role0714.mts): oraklets id'er/CA/PA ind i 0x6e86d0 – null i spillet */
export const JUDGE_OVR: { f: ((p: Player) => { id: number; judgeId: number; ca: number; pa: number } | null) | null } = { f: null };
/** 0x6e86d0's spillerdel: id, CA, PA, alder, GK */
function judgeFor(p: Player, ctx: AiPickCtx, age: number) {
  return (kind: 1 | 2, hint: number) => {
    const o = JUDGE_OVR.f?.(p);
    const r = judgeAbility({ playerId: o?.id ?? p.id, ca: o?.ca ?? p.ca, pa: o?.pa ?? p.pa, age, gk: p.pos[0], gameSeed: ctx.gameSeed ?? 0,
      judge: ctx.judge ? { id: o?.judgeId ?? ctx.judge.id, ja: ctx.judge.ja, jp: ctx.judge.jp } : null, kind, hint, repSeen: repOf(p)[1] * 50 });
    FNP.on?.(0x6e86d0, { id: p.id, kind, hint, ret: r, ca: p.ca, pa: p.pa, age, gk: p.pos[0], seed: ctx.gameSeed ?? 0, jid: ctx.judge?.id ?? -1,
      ja: ctx.judge?.ja ?? -1, jp: ctx.judge?.jp ?? -1, rep: repOf(p)[1] * 50 });   // fnreplay/dq-05g
    return r;
  };
}
/** RoleData af vores spiller (se filhovedet for de *estimerede* dele) */
export function roleDataOf(p: Player, ctx: AiPickCtx, age: number): RoleData {
  const st = p.stats, last = p.history ? [...p.history].reverse().find((h) => h.apps > 0) : undefined;   // ikke findLast (ældre browsere)   // (nul-linjerne i Playing Career – state.ts pushCareerLine – tæller ikke)
  const c = ctx.cm && p.contract ? cmContractOf(p) : null;
  // konditionsmodulet (cmFitness.ts): 0x62c590 (konditionen efter dagens opdatering 0x62c680), 0x62c3d0 (trætheden), 0x62ed70 (skaden)
  const fit = (ctx.cm || ctx.fit) && hasGame() ? cmFitRead(gs()) : null;
  return {
    contract: p.contract ? { b3e: c?.b3e ?? 0, b3f: c?.b3f ?? 0, b44: c?.b44 ?? 0, b45: c?.b45 ?? 0, b4f: (statusCode(p) << 4) | (c?.b4f !== undefined ? c.b4f & 0xf : 10) } : null,
    condition: fit ? fit.condition(p) : Math.round((p.condition ?? 100) * 100),
    load: fit ? () => fit.fatigue(p) : () => 0,
    injury: fit ? () => fit.injury(p) : () => null,
    form: () => recentForm(ctx.cm ? cmFormRatings(p) : (p.form ?? []).map((r) => Math.round(r))),
    repSeen: repOf(p)[1] * 50,
    judge: judgeFor(p, ctx, age),
    contractClubIsOwn: () => !p.loan,
    // 0x7c1e30 af spiltilstandens PlayerStats-poster (cmPlayerData.ts); uden dem *estimeret* af sæsonens/sidste sæsons snit
    avg: ctx.cm ? (cat, kind, def) => statAvg(p, cat, kind, def) : (cat, kind, def) => {
      if (kind !== 0x12) return def;
      if (cat === 1) return last && last.apps > 0 && last.avg > 0 ? last.avg : def;
      return st && st.ratingCount > 0 ? st.ratingSum / st.ratingCount : def;
    },
    leagueAvg: ctx.leagueAvg ?? 6.8,
    sameNation: true,
    // 0x8c7260/0x8c7560: arbejdstilladelsens historik (cmPermit.ts)
    history: ctx.cm && hasGame() ? () => cmPermitHistory(gs(), p) : () => null,
  };
}
const repOf = (p: Player) => p.cmRepMem ?? p.cmRep ?? [0, p.rep * 2, 0];
const shAttr = (p: Player, k: string) => p.attrs[ATTRS.indexOf(k as never)] || 10;

export function aiTeamSetup(o: AiTeamInput): AiTeamResult {
  const ctx = o.pick ?? {};
  const rand: Rand = o.rand ?? (() => 0);
  const date = ctx.date ?? '2001-08-18';
  const today = dayOf(date), yearAgo = dayOf(`${+date.slice(0, 4) - 1}${date.slice(4)}`);
  const mgrJoined = ctx.judge ? (ctx.judge.joined ? dayOf(ctx.judge.joined) : { day: 0, year: 1900 }) : null;
  const ps = o.squad;
  const ages = ps.map((p) => ageOn(p.dob, date));
  const recs = ps.map((p) => playerRecord(p));
  const data = ps.map((p, i) => roleDataOf(p, ctx, ages[i]));
  // 0x6dcd90: flagene (rand)
  const flags = o.flags ?? pickFlags(rand, { national: !!ctx.national, assisted: !!o.reserve, compType: o.compType ?? 0, ownRep: o.rep, oppRep: o.oppRep ?? o.rep, leagueMember: ctx.leagueMember ?? true, b1a: o.b1a, b16: o.b16 });
  // 0x6dced9: anføreren over kandidaterne
  const capIn = ps.map((p, i) => ({ id: p.id, age: ages[i], rec: recs[i], a: 0, clubRep: o.rep, contract: data[i].contract ? { b44: data[i].contract!.b44, b4f: data[i].contract!.b4f } : null,
    days: joinedOf(p) ? Math.max(0, Math.round((Date.parse(date) - Date.parse(joinedOf(p)!)) / 86400000)) : 1000, b59: shAttr(p, 'loyalty'), b5b: shAttr(p, 'professionalism') }));
  const judgeJa = ctx.judge ? { ja: ctx.judge.ja, npMod20: ctx.judge.id % 20 } : null;
  let capIdx = chooseCaptain(capIn, judgeJa);
  // 0x6dcf5f: dødboldsskytterne
  const sp = flags & 0x80000 ? setPieceTakers(recs.map((r, i) => ({ worldRep: (r[0xd] | (r[0xe] << 8)), curRep: (r[0xb] | (r[0xc] << 8)), real: !cmGeneratedNow(ps[i]) }))) : [];
  // (runde 10B) ankomstdatoen pr. spiller regnes én gang (roleScore læser den kun)
  const joinedDays = ps.map((p) => (joinedOf(p) ? dayOf(joinedOf(p)!) : { day: 0, year: 1990 }));
  // 0x6dd31e: flag 0x400000 (kun 0x6e2000 – taktikvalget 0x6e0230 og holdarkets 0x6e8910 får ingen liste)
  const hol = !o.reserve && !o.flags ? ctx.holidaySel ?? null : null;
  const fl2 = hol ? flags | 0x400000 : flags;
  const input = (i: number, slot: { pos: number; att: number; lo: number; hi: number; tb: number; tf: number }, fl: number): RoleInput => ({
    id: ps[i].id, age: ages[i], atClub: true, joined: joinedDays[i], realPlayer: !cmGeneratedNow(ps[i]), nationFlag11c: ps[i].virtual ? ps[i].virtual === 'active' : true,
    rec: recs[i], pos: slot.pos, att: slot.att, lo: slot.lo, hi: slot.hi, tb: slot.tb, tf: slot.tf, flags: fl, mgrJoined, today, yearAgo, captain: i === capIdx, setPiece: sp.indexOf(i) + 1, data: data[i],
    ...(hol && fl & 0x400000 ? { list: hol.list, listTactics: hol.useTactics } : {}),
  });
  // 0x6dd057: taktikken
  const players: ChoicePlayer[] = ps.map((p, i) => ({
    ratings: recordRatings(p), b30: recs[i][0x30], b3b: recs[i][0x3b], quality: 0,
    score: FNP.on || JUDGE_OVR.f
      ? (mask: number) => roleScore(input(i, { pos: mask, att: 0, lo: 0, hi: 0, tb: 0, tf: 0 }, flags))
      : tacticScorer(input(i, { pos: 0, att: 0, lo: 0, hi: 0, tb: 0, tf: 0 }, flags)),
  }));
  const manager: ChoiceManager | null = o.tac ? { attacking: o.tac[0], freeRoles: o.tac[2], marking: o.tac[3], offside: o.tac[4], pressing: o.tac[5], favourite: o.tac[7] } : null;
  const { index } = chooseAiTactic({ players, mode: o.mode, manager, stats: o.stats ?? ctx.tacticStats, divisor: Math.max(8 * o.rep, 2000), flags });
  // 0x6e0b8e: 0x8967d0 gemmer klubbens indeks (0x896290 lægger kampens resultat til det efter kampen)
  setChosenTactic(ctx.clubId, index);
  const entry = AI_TACTIC_LIST[index];
  // 0x6dd07f: pladserne (11 fra taktikken, bænken med rand) og 0x6e2000
  const bench = ctx.benchSize ?? 5;
  const bpos = benchSlots(rand, bench);
  const slot = (j: number) => j < 11 ? { pos: entry.masks[j], att: entry.masks2[j], lo: entry.lo[j] >>> 0, hi: 0, tb: entry.tb[j], tf: entry.flags }
    : { pos: bpos[j - 11], att: 0, lo: 0, hi: 0, tb: 0, tf: entry.flags };
  // Én nøgle pr. forskellig plads, ikke én streng pr. spiller og opslag.
  // Beregn stadig først ved opslaget, i udtagelsens rækkefølge.
  const memo = new Map<string, (i: number) => number>();
  const row = (s: ReturnType<typeof slot>, fl: number) => {
    const k = `${s.pos}|${s.att}|${s.lo}|${s.hi}|${s.tb}|${s.tf}|${fl}`;
    let get = memo.get(k);
    if (!get) {
      const values: number[] = [];
      get = (i) => values[i] ??= roleScore(input(i, s, fl));
      memo.set(k, get);
    }
    return get;
  };
  const rows = Array.from({ length: 11 + bench }, (_, j) => row(slot(j), fl2));
  const benchRows = bpos.map((_, j) => row({ ...slot(11 + j), lo: entry.lo[j] >>> 0, tb: entry.tb[j] }, fl2 | 0x200));
  const out = assignSquad(ps.length, 11, bench, (j, i) => rows[j](i),
    (j, i) => benchRows[j](i),
    (i) => ps[i].pos[0], (j) => (slot(j).pos & 1) === 1);
  // 0x6dd44e–0x6dd61c: holdarkets grænse – 0x8cf880 over de 11 og bænken, for mange → 0x6e8910 (højst to gange, 0x6dd488)
  const q = ctx.quota;
  if (q) {
    const counted = ps.map((p) => q.counts(p));
    // 0x6e8910's værdier: holdets +0x584 = 0 og intet MATCH_MAN (arg16 = 0 fra pick_team); bænkpladserne uden instruktioner/taktikbyte
    const xiRows = Array.from({ length: 11 }, (_, s) => row({ ...slot(s), tf: 0 }, flags));
    const bRows = bpos.map((pos) => row({ pos, att: 0, lo: 0, hi: 0, tb: 0, tf: 0 }, flags));
    for (let pass = 0; ; pass++) {
      let xi = 0, b = 0;
      out.forEach((i, s) => { if (i !== null && counted[i]) { if (s < 11) xi++; else b++; } });
      if (xi + b <= q.limit || pass === 2) break;
      quotaFix(out, bench, ps.length, counted, q.limit, xi, b, (i, s) => xiRows[s](i), (i, j) => bRows[j](i),
        (i) => ps[i].pos[0], (s) => (slot(s).pos & 1) === 1, (j) => (bpos[j] & 1) === 1);
    }
  }
  // 0x6dd6bf: anføreren over de 11
  const xi = out.slice(0, 11);
  const c2 = chooseCaptain(xi.map((i) => (i === null ? null : capIn[i])), judgeJa);
  capIdx = c2 >= 0 ? xi[c2] ?? -1 : -1;
  // kamptruppen (de 11 + bænken) til konditionsmodulets 0x62c080 efter kampen (de ubrugte udskiftere får også træthed)
  if ((ctx.cm || ctx.fit) && ctx.clubId !== undefined) setMatchSquad(ctx.clubId, out.filter((i): i is number => i !== null).map((i) => ps[i].id));
  return {
    index, entry, presetIndex: entry.preset, flags,
    lineup: xi.map((i) => (i === null ? null : ps[i].id)),
    bench: out.slice(11).filter((i): i is number => i !== null).map((i) => ps[i].id),
    captain: capIdx >= 0 ? ps[capIdx].id : null, setPieces: sp.map((i) => ps[i].id),
  };
}

/** pick_team 0x6dc5b4–0x6dc9ca's 14 pladser for reservesidens udelukkelse (hold +0x1a = 0): målmand, forsvar, midtbane, angreb (listens
 *  15. ord 0x40 bruges ikke – antallet er 14) */
const RSV_EXCL_MASKS = [1, 0x804, 0x84, 0x204, 0x204, 0x204, 0x810, 0x90, 0x210, 0x210, 0x210, 0x40, 0x40, 0x40];
/** pick_team 0x6dbc50 for computerens reserveside (hold +0x19 = 1, +0x1a = 0 – 0x6db7d9; ikke menneske/landshold): de spillere, der IKKE
 *  må spille reservekampen. Listen (0x6dc6b9): truppens spillere med spillerpost uden skade (0x62c400 = 2), karantæne i turneringen
 *  (0x55d270) og landsholdsophold (0x7757d0) – spillets kandidater `ps` – og under 16 år kun når turneringens +0x69 ≤ 10 (Reserve: 1);
 *  anføreren 0x6e1940 over listen (hold +0x3b); 0x6e2000(listen, n, de 14 masker, 14, ingen bænk, flag 0x8520c2, klub, hold, manager) –
 *  de 14 valgte udelukkes (0x6dcae7). Dødboldsskytterne er ikke valgt endnu (0x6dcf5f kommer efter) – 0. */
export function reserveExclusion(ps: Player[], ctx: AiPickCtx, rep: number, compRep = 1): Set<number> {
  return keepBack(ps, ctx, rep, compRep, RSV_EXCL_MASKS, 0x8520c2);
}
/** pick_team 0x6dc5b4–0x6dc9ca (hold +0x1a ≠ 3): de spillere, der holdes tilbage – 0x6e2000 over listen `ps` (0x6dc6b9: førsteholdets rotation
 *  = dem, der kan spille den næste kamp; reservesiden = kampens kandidater) på `masks` med flagene 0x8520c2 (reservesiden) / 0xa520c2 */
export function keepBack(ps: Player[], ctx: AiPickCtx, rep: number, compRep: number, masks: readonly number[], FL: number): Set<number> {
  const date = ctx.date ?? '2001-08-18';
  const today = dayOf(date), yearAgo = dayOf(`${+date.slice(0, 4) - 1}${date.slice(4)}`);
  const mgrJoined = ctx.judge ? (ctx.judge.joined ? dayOf(ctx.judge.joined) : { day: 0, year: 1900 }) : null;
  const list = ps.filter((p) => compRep <= 10 || ageOn(p.dob, date) >= 16);
  if (!list.length) return new Set();
  const ages = list.map((p) => ageOn(p.dob, date));
  const recs = list.map((p) => playerRecord(p));
  const data = list.map((p, i) => roleDataOf(p, ctx, ages[i]));
  const capIn = list.map((p, i) => ({ id: p.id, age: ages[i], rec: recs[i], a: 0, clubRep: rep, contract: data[i].contract ? { b44: data[i].contract!.b44, b4f: data[i].contract!.b4f } : null,
    days: joinedOf(p) ? Math.max(0, Math.round((Date.parse(date) - Date.parse(joinedOf(p)!)) / 86400000)) : 1000, b59: shAttr(p, 'loyalty'), b5b: shAttr(p, 'professionalism') }));
  const capIdx = chooseCaptain(capIn, ctx.judge ? { ja: ctx.judge.ja, npMod20: ctx.judge.id % 20 } : null);
  const joinedDays = list.map((p) => (joinedOf(p) ? dayOf(joinedOf(p)!) : { day: 0, year: 1990 }));
  const out = assignSquad(list.length, masks.length, 0, (j, i) => roleScore({
    id: list[i].id, age: ages[i], atClub: true, joined: joinedDays[i], realPlayer: !cmGeneratedNow(list[i]), nationFlag11c: list[i].virtual ? list[i].virtual === 'active' : true,
    rec: recs[i], pos: masks[j], att: 0, lo: 0, hi: 0, tb: 0, tf: 0, flags: FL, mgrJoined, today, yearAgo, captain: i === capIdx, setPiece: 0, data: data[i],
  }), () => 0, (i) => list[i].pos[0], (j) => (masks[j] & 1) === 1);
  return new Set(out.filter((i): i is number => i !== null).map((i) => list[i].id));
}

/** AiPickCtx for en klub af spillets tilstand (adapteren): dato, frø, managerens viste Judging Ability/Potential (0x544410 af databasens
 *  værdi og stabens CA – uden CA: værdien som den er) og ankomst (seneste karrierelinje). */
/** sub_600e90(klub) (sikker, 0x600e90–0x600edf): holdets manager, når assistenten styrer en menneskeklub – kaldt af setupTeam 0x6db500
 *  (0x6db8dd/0x6db952: klub uden landshold og 0x5fd480 = 0, eller landshold og 0x5fd6b0 = 0), som så sætter hold+0x1b = staffen og
 *  hold+0x1f = hans ikke-spillerpost (+0x69, også NULL) før pick_team 0x6dbc50(fixture, 1). Assistenten club +0xd3, ellers blandt de 5 trænere
 *  club +0x19f den første med ikke-spillerpost og så den med det højeste aktuelle omdømme np+0xa (word, kun når større); ingen → ingen manager.
 *  (Oraklets ls20: Arsenals MG-linje på ferie er Pat Rice – staffpostens fødselsdag 17/4-1949 – Arsenals assistent, ikke menneskets egen post.)
 *  Trænernes pladser følger spillets stabsrækkefølge som hukommelsen (cmWageGame.ts byRole). */
export function holidayManager(clubId: number): Staff | undefined {
  const g = gs();
  const own = Object.values(g.staff).filter((s) => s.club === clubId);
  // assistenten fra databasen (job 6/13 – har altid en ikke-spillerpost). Spillets egen genererede assistent til klubber uden en i databasen
  // (newgame.ts mk, uden Staff.cmNp/cmMem – fx FC København) findes ikke i originalens hukommelse: 0x600e90 går så videre til trænerne
  const assistant = own.find((s) => s.role === 'assistant' && s.cmNp);
  if (assistant) return assistant;
  let best: Staff | undefined;
  for (const s of own.filter((x) => x.role === 'coach').slice(0, 5)) {
    if (!s.cmNp) continue;                                                                 // 0x600ebe: træneren uden ikke-spillerpost springes over
    const v = (x: Staff) => (((x.cmRep?.[1] ?? (x.rep ?? 0) * 2) << 16) >> 16);
    if (!best || v(s) > v(best)) best = s;
  }
  return best;
}
/** 0x6df4ae–0x6df59b → 0x6e86d0(hold+0x1b, spiller, egen klub, 2, −1) (sikker, notes/6df460-ai-mode.md): computerens styrke under kampen
 *  bygger på holdets dommer = manageren (hold+0x1b, engineManager), der bedømmer BEGGE holds spillere. Frøet = spillerens nummer i hukommelsen
 *  + [0xdd7120] + dommerens; est = trunc(0x5407e0(spiller, dommer ?: klub +0xcf, 0)/50) med 0x5408c0's kendskab (cmValue.ts: samme klub/klubbernes
 *  land +0x53 → nuværende +0xb, hans land eller ikke udenlandsk 0x53d980 → hjemme +9, klubbens land ikke udenlandsk → halv verden + halv hjemme,
 *  dommerens nummer ≥ [antal] − 16 → verden, ellers hjemme + dommerklubbens +0x80 ≥ 14000 → 3, ellers verden +0xd); Judging Ability = den viste
 *  (0x544410 på ikke-spillerposten +0x17). Kun spillerens data (CA +5, omdømmet) – intet rand; svaret gemmes pr. spiller for kampen. */
export function perceivedFor(clubId: number, aiControlled: boolean): ((p: Player) => number) | null {
  if (!hasGame()) return null;
  const g = gs();
  const st = engineManager(clubId, aiControlled);
  // 0x6e8721: dommer ?: klub +0xcf – menneskets post ligger blandt de sidste 16 numre ([0xae2364] = personerne + 16)
  const viewer: { club: number; nation: number; cmNation2?: number; cmMemId?: number; id: number } | undefined = st ?? memManager(g, clubId)
    ?? (isHumanClub(clubId) && g.manager ? { club: clubId, nation: g.manager.nation, id: Infinity } : undefined);
  const shownOf = (v: number, off: number) => npShown(st, off) ?? (st?.ca ? staffShown(st.ca, staffIntrinsic(v, st.ca)) : v);
  const judge = st ? { id: st.cmMemId ?? st.id, ja: shownOf(st.attrs.judgingAbility, 0x17), jp: shownOf(st.attrs.judgingPotential, 0x18) } : null;
  const nationOf = (c: number) => g.clubs[c]?.nation ?? -1;
  const foreign = (n: number) => !viewer || cmForeign(g, viewer.nation, n, viewer.cmNation2);
  const half = (v: number) => (v - (v >> 31)) >> 1;
  const seen = (p: Player): number => {
    const r = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
    const H = s16(Math.round(r[0] * 50)), C = s16(Math.round(r[1] * 50)), W = s16(Math.round(r[2] * 50));
    if (!viewer) return W;                                                                // 0x5408c0: ingen seer → 4
    const sc = p.club, mc = viewer.club;
    if (sc && mc && (sc === mc || nationOf(sc) === nationOf(mc))) return C;               // 0x5408d5–0x5408f4 → 0
    if (p.nation === viewer.nation || !foreign(p.nation)) return H;                       // → 2
    if (sc && !foreign(nationOf(sc))) return s16(half(W) + half(H));                      // → 3
    if ((viewer.cmMemId ?? viewer.id) >= (g.cmMemN ?? Infinity) - 16 || !mc) return W;    // → 4
    return H + s16(clubRepMem(g, mc)) >= 0x36b0 ? s16(half(W) + half(H)) : W;
  };
  const memo = new Map<number, number>();
  return (p: Player) => {
    let v = memo.get(p.id);
    if (v === undefined) {
      v = judgeAbility({ playerId: p.cmMemId ?? p.id, ca: p.ca, pa: p.pa, age: 0, gk: p.pos[0], gameSeed: g.seed ?? 0, judge, kind: 2, hint: -1, repSeen: seen(p) });
      memo.set(p.id, v);
    }
    return v;
  };
}
/** Klubbens manager, som gittermotoren ser ham: computerens fra g.staff; en menneskeklub, som motoren styrer (ferien – quickPlayUserMatch med
 *  aiSubs [true, true]: originalens "computeren vælger" for et menneske med assistent, 0x600a50(klub, 0, …) = 0 med ferietjekket 0x5fe040 –
 *  oraklets HU-linjer: 0 for Arsenal på ferie), får assistenten som manager (0x600e90, holidayManager); hans ikke-spillerpost (Staff.cmNp) giver
 *  de taktiske egenskaber (gridTacOf) – uden post: ingen manager som hold+0x1f = NULL. Et menneske, der selv styrer holdet: ingen (som før). */
/** club +0xcf, som kampmotoren ser den: kun en manager i originalens hukommelse (0x524d70 – Staff.cmMem, når spillet har oplysningen
 *  g.cmStaffMem). Klubber i ikke-indlæste lande har typisk ingen (oraklet s1 20/11-01: Barcelona, Real Madrid, Valencia, PSV, Galatasaray
 *  +0xcf = 0; Deportivo, Bayern, Juventus, Lazio med) → motorens "uden mgr"-grene (hold +0x1b/+0x1f = NULL), som fysioterapeuterne 0x62d5c2. */
export function memManager(g: GameState, clubId: number): Staff | undefined {
  const st = g.staff[g.clubs[clubId]?.manager ?? -1];
  return st && (!g.cmStaffMem || st.cmMem) ? st : undefined;
}

export function engineManager(clubId: number, aiControlled: boolean): Staff | undefined {
  if (!hasGame()) return undefined;
  const nat = natOfClub(clubId);
  // landsholdet (staff +0x24 = holdet, +0x28 = 5); menneskets landshold: som ferien uden assistent – ingen manager
  if (nat !== null && gs().manager?.national?.nation !== nat) return nationalManager(gs(), nat);
  if (nat !== null) return undefined;                                                      // menneskets landshold uden assistent: ingen manager (hold+0x1f = NULL)
  const g = gs(), c = g.clubs[clubId];
  const st = memManager(g, clubId);
  if (st || !aiControlled || !c || !isHumanClub(clubId)) return st;
  const a = holidayManager(clubId);
  if (!a?.cmNp) return undefined;
  return a.tac ? a : { ...a, tac: [] };                                                    // de taktiske egenskaber læses af cmNp (gridTacOf)
}

export function aiPickCtx(clubId: number, aiControlled = false): AiPickCtx | null {
  if (!hasGame()) return null;
  const g = gs();
  const st = engineManager(clubId, aiControlled);
  // med Staff.cmNp (originalens spilstart, cmStaffInit.ts) de interne værdier i hukommelsen; ellers databasens værdi omregnet uden afbalancering
  const shownOf = (v: number, off: number) => npShown(st, off) ?? (st?.ca ? staffShown(st.ca, staffIntrinsic(v, st.ca)) : v);
  // PlayerStats, karaktersnittet og kontrakten (+0x3d/+0x44) føres af cmAfterMatch under cmMediaOn (2001-verdenen og nye CM-spil i ægte tilstand)
  const cm = cmMediaOn(g);
  const tac = gridTacOf(st);
  return {
    date: g.date, gameSeed: g.seed, clubId, ...(natOfClub(clubId) !== null ? { national: true } : {}), manager: st && tac ? { id: st.id, ca: st.ca ?? st.rep * 2, tac } : null,   // ikke-spillerpostens +4 (CA) – 0x6ddab0's 0x544410/0x543f30
    judge: st ? { id: st.id, ja: shownOf(st.attrs.judgingAbility, 0x17), jp: shownOf(st.attrs.judgingPotential, 0x18), joined: st.cmJoined || st.career?.[st.career.length - 1]?.from } : null,   // dommerens staff +0x3e (0x6e2f20: arg6/klub +0xcf)
    // turneringens navngivne udskiftere (fixture +0x4d & 0xf, 0x5bb100/0x48f2fa – rules.ts benchSize: 5 i 2001, 9 på 2026/27)
    benchSize: benchSize(),
    // taktiklistens statistik 0x896290 (ren kampmotor – også 2026/27 i ægte tilstand, cmLogic); PlayerStats/karaktersnittet kun 2001-verdenen
    ...(cmLogic(g) ? { tacticStats: (g.aiTacticStats ??= newTacticStats()) } : {}),
    ...(cm ? { cm, leagueAvg: leagueAverage(g) } : {}),
    // (MODERN_PARITY 6) ældre 2026/27-spil i ægte tilstand: kun konditionsmodulets aflæsninger (PlayerStats/kontrakten kun med cmMediaOn)
    ...(!cm && cmFitOn(g) ? { fit: true } : {}),
    // ferien: menneskets udtagelse fra bekræftelsen (cmHoliday.ts holidayPickList)
    ...(aiControlled ? (() => { const h = holidayPickList(g, clubId); return h ? { holidaySel: h } : {}; })() : {}),
  };
}

/** klubbens senest valgte taktik i listen (0x8967d0, pick_team og omrokeringen 0x6e1aa0) til 0x896290 efter kampen */
const chosenTactic = new Map<number, number>();
export function setChosenTactic(clubId: number | undefined, index: number): void { if (clubId !== undefined) { chosenTactic.set(clubId, index); clubTactic.set(clubId, index); } }
/** Tactics +0x601: klubbens taktikindeks (word pr. klub, 0x8967d0 skriver, 0x896290 lader det stå; nulstillet til 0 ved 0x893dc0) –
 *  0x896660(klub, 0) for en computerklub læser det (fx taktikskærmens forudsagte modstanderhold 0x8abe30) */
const clubTactic = new Map<number, number>();
export function clubTacticIndex(clubId: number): number { return clubTactic.get(clubId) ?? 0; }
registerCarry('aiTeam.clubTactic', () => (clubTactic.size ? [...clubTactic] : NO_CARRY), (v: [number, number][]) => { clubTactic.clear(); for (const [k, x] of v) clubTactic.set(k, x); }, () => clubTactic.clear());
// carry.ts: udtagelser uden et efterfølgende 0x896290 bliver liggende (som i originalen) – følger med en kopi/et gemt spil
registerCarry('aiTeam.chosenTactic', () => (chosenTactic.size ? [...chosenTactic] : NO_CARRY), (v: [number, number][]) => { chosenTactic.clear(); for (const [k, x] of v) chosenTactic.set(k, x); }, () => chosenTactic.clear());
/** Tactics::record_tactic_result 0x896290 (kaldt ved 0x6ba9a0 efter kampen): begge holds taktik får resultatet – springes helt over, når et
 *  menneske styrer et af holdene (0x600a50). Kun kampe, gittermotoren spillede (dér er taktikken fra listen); zonemotorens kampe har ingen. */
export function recordAiTactics(home: number, away: number, hg: number, ag: number, human: (club: number) => boolean): void {
  const a = chosenTactic.get(home), b = chosenTactic.get(away);
  chosenTactic.delete(home); chosenTactic.delete(away);
  if (a === undefined || b === undefined || human(home) || human(away) || !hasGame()) return;
  const stats = (gs().aiTacticStats ??= newTacticStats());
  recordTacticResult(stats, a, hg, ag);
  recordTacticResult(stats, b, ag, hg);
}

/** anførerens/samspillets spillerdel (0x6e1cf0/0x6ebd70) af vores spiller: klubbens omdømme, kontraktens +0x44/+0x4f, dage i klubben,
 *  Loyalty (+0x59) og Professionalism (+0x5b) */
export function captainInputOf(p: Player, ctx: AiPickCtx, clubRep: number): CaptainInput {
  const date = ctx.date ?? '2001-08-18';
  const d = roleDataOf(p, ctx, ageOn(p.dob, date));
  return { id: p.id, age: ageOn(p.dob, date), rec: playerRecord(p), a: 0, clubRep, contract: d.contract ? { b44: d.contract.b44, b4f: d.contract.b4f } : null,
    days: joinedOf(p) ? Math.max(0, Math.round((Date.parse(date) - Date.parse(joinedOf(p)!)) / 86400000)) : 1000, b59: shAttr(p, 'loyalty'), b5b: shAttr(p, 'professionalism') };
}

/** 0x6e2f20 under kampen (genvalget 0x6e1090 og omrokeringen 0x6e1aa0, matchSubs.ts): samme værdi som før kampen med kampspilleren
 *  (karakterleddet, konditionen af +0x4d/+0x59) og holdets anfører/dødboldsskytter fra udtagelsen. */
export function matchRoleScore(p: Player, ctx: AiPickCtx, slot: { pos: number; att: number; lo: number; hi: number; tb: number; tf: number }, flags: number,
  match: RoleInput['match'], captain: boolean, setPiece: number, cache?: Map<number, MatchRoleCache>): number {
  const date = ctx.date ?? '2001-08-18';
  let c = cache?.get(p.id);
  // (runde 10B) datoerne (ankomst, i dag, et år før, managerens ankomst) gemmes med posten – roleScore læser dem kun
  if (!c) {
    const age = ageOn(p.dob, date);
    c = { rec: playerRecord(p), data: roleDataOf(p, ctx, age), age, joined: joinedOf(p) ? dayOf(joinedOf(p)!) : { day: 0, year: 1990 },
      mgrJoined: ctx.judge ? (ctx.judge.joined ? dayOf(ctx.judge.joined) : { day: 0, year: 1900 }) : null, today: dayOf(date), yearAgo: dayOf(`${+date.slice(0, 4) - 1}${date.slice(4)}`) };
    cache?.set(p.id, c);
  }
  return roleScore({ id: p.id, age: c.age, atClub: true, joined: c.joined!, realPlayer: !cmGeneratedNow(p), nationFlag11c: p.virtual ? p.virtual === 'active' : true,
    rec: c.rec, pos: slot.pos, att: slot.att, lo: slot.lo, hi: slot.hi, tb: slot.tb, tf: slot.tf, flags, mgrJoined: c.mgrJoined!,
    today: c.today!, yearAgo: c.yearAgo!, captain, setPiece, match, data: c.data });
}
export interface MatchRoleCache { rec: number[]; data: RoleData; age: number; joined?: Day; mgrJoined?: Day | null; today?: Day; yearAgo?: Day }
