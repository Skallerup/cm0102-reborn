// Mediets historier – TRIN 5f: indkoblingen af udløseren (cmStories.ts storyTrigger) og kæden 0x72c1f0 (cmMediaGame.ts) bag g.cmStories
// (~/cm0102-engine/notes/media-morale.md, "Trin 5f").
//
// contractDayPlayer (cmPlayerData.ts) kalder cmStoryDay på originalens sted i 0x5ce2d0 (efter 0x5cfa64, før R6) med 0x5ce2d0's talrække. Udløser
// storyTrigger en type, kører kæden 0x72c1f0(staff, klub, type, 0, 0) på mediets hukommelse (buildMediaMem – bygget højst én gang pr. dag;
// klubbens kontrakter +0x44/+0x45 og moral skrives ind før hvert kald, og kun det, kæden ændrede, skrives tilbage). Grænser mod spillets kode:
// 0x4d8610 (transferønsket) → 0 (spillets egen port tager over), 0x4afd80 → 0 (originalens "ikke fundet" 0x4afe9e – tabellen [0xae23d4] er tom
// i hukommelsen), leveringen 0x7861e0 → addNews('cmmh.<overskrift>') til menneskets manager. Mediets log [0xb6b7c8] = g.cmMediaLog.
import type { GameState, NewsItem, Player } from './types';
import { storyB42, storyTrigger, type StoryIn } from './cmStories';
import { staffFavourite_547810 } from './cmMaxWage';
import { buildMediaMemGen, clubTable, natClubIdx, storyCall_sale, storyCall_72c1f0, storyCall_741020, storyCall_744240, storyCall_pre, MEDIA_OBJ, type MediaMem } from './cmMediaGame';
import { formSum_7c1950 } from './cmPlayerData';
import { cmGeneratedNow, cmHid, cmRand, clubRepMem, curRep, leagueAverage, staffJoined, statAvg, storyHook, lateStoryHook, ratingByte, type CmContract } from './cmPlayerData';
import { punditList, type PunditRec } from './cmPundits';
import { addNews, gs, hasGame } from './state';
import { cmSlOfferInlineGen } from './cmShortlistGame';
import { asOwner, forEachHuman, isHumanClub } from './humans';
import { intlHooks } from './hooks';
import { natClub } from './cmVirtual';
import { cmBdd33HeadKey, cmBdd34HeadKey, cmBddTypeHeadKey, csAddMatch, FINALS_COMPS, FINALS_NAMES, story34Trigger, type S34Side } from './cmStory34';
import { dayStep, SLICE_STATS, drain, type DayGen } from './dayProgress';

const s8 = (v: number) => (v << 24) >> 24;
const dayNumOf = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);

/** målinger (scripts): udløsninger, kæder, stop og leverede nyheder pr. type */
export const storyStats = { trig: 0, b42: 0, calls: 0, ret: 0, stops: {} as Record<string, number>, errs: 0, news: {} as Record<string, number>, mem: 0, deliv: 0, own: 0, toHuman: 0, b2b: 0, bde: 0, bdeHuman: 0, wide: 0, noText: 0, sl842: 0, s34: 0, bdd34: [] as number[], bdd33: [] as number[], bdd33to: 0, pre: {} as Record<string, number>, sale: {} as Record<string, number> };

export { formSum_7c1950 } from './cmPlayerData';
/** 0x7c1a60: seneste karakter (+0x26 lav nibble), uden kamp 6,5 */
export function lastRating_7c1a60(p: Player): number {
  const n = ((p.cmForm ?? 0) >>> 16) & 0xf;
  return n ? n : 6.5;
}

/** overskriften (0x7325c0: plads 9 = typen, plads 5 = varianten) */
export function storyHeadline(t: number, v: number, rivalMgr?: string): string {
  if (t === 0) return ['a18c60', 'a18c2c', 'a18bf8'][((v % 3) + 3) % 3];
  if (t === 4) return 'a18da4';
  if (t === 7) return 'a18a34';
  if (t === 8) return 'a18ad4';
  if (t === 9) return rivalMgr ? 'a18b50' : 'a18bb4';
  if (t === 0xc) return 'a18990';
  if (t === 0xd) return 'a18d64';
  if (t === 0xe) return 'a18dd4';
  if (t === 0x22) return 'a18b18';
  if (t === 0x23) return 'a18e14';
  if (t === 0x21 || t === 0x13 || t === 0xa) return 'a188d8';
  return 'a18910';
}

interface DayMem { date: string; M: MediaMem; order: number[]; idOf: Map<number, Player>; pundits: PunditRec[]; rand: (n: number) => number }
const DAY = new WeakMap<GameState, DayMem>();
const LOG = 0x7f800000, LOG_CAP = 0x8000;
type LogRec = [number, number, number, number, number, number];

/** (hukommelse, 6/12 – 2 GB-telefoner, Continue i hovedtråden) dagens mediehukommelse slippes efter dagen: den bygges alligevel igen for en ny dato
 *  (dayMem), så spillet er det samme – før lå gårsdagens (Maximum ~50 MB sider) i live, til den næste var bygget. Siderne går tilbage til puljen. */
export function dropStoriesDayMem(g: GameState): void {
  const d = DAY.get(g);
  if (!d) return;
  DAY.delete(g);
  (d.M.c.m as { release?: () => void }).release?.();
}
function dayMem(g: GameState): DayMem { return drain(dayMemGen(g)); }
/** (13/12) dayMem som en dags generator: den daglige opbygning af mediets (og ønskelisternes) hukommelse yielder – samme hukommelse */
function* dayMemGen(g: GameState): DayGen<DayMem> {
  const d = DAY.get(g);
  if (d && d.date === g.date) return d;
  const order = clubTable(g);
  const x: DayMem = { date: g.date, M: null as unknown as MediaMem, order, idOf: new Map(), pundits: [], rand: () => 0 };
  const ph0 = SLICE_STATS.phase; dayStep('contracts.mediaMem');
  x.M = yield* buildMediaMemGen(g, order, (n) => x.rand(n), order);
  dayStep(ph0);
  storyStats.mem++;
  const m = x.M.c.m;
  for (const [p, st] of x.M.W.W.players) x.idOf.set(m.s32(st), p);
  x.pundits = punditList(g, order, m.s32(0x9cf2e4));
  // mediets log: +0 poster (0x17 bytes: +0 Date, +8 staff, +0xc klub, +0x10, +0x11 undertype, +0x13 type – 0x757a50), +4 pladser, +8 antal
  const memStaff = new Map<number, number>();
  for (const [id, p] of x.idOf) memStaff.set(p.id, id);
  const clubIx = new Map(order.map((c, i) => [c, i]));
  // landsholdenes A-hold (0x34/0x33): spillets natClub(n) = −1000 − n ↔ klubtabellens indeks (writeNatClubs)
  g.nations.forEach((_n, i) => clubIx.set(natClub(i), natClubIdx(order.length, i)));
  const log = (g.cmMediaLog ?? []).filter((e) => memStaff.has(e[1]) && clubIx.has(e[2]));
  m.w32(MEDIA_OBJ, LOG); m.w32(MEDIA_OBJ + 4, LOG_CAP); m.w32(MEDIA_OBJ + 8, log.length);
  log.forEach((e, i) => {
    const a = LOG + 0x17 * i, y = new Date(e[0] * 86400000).getUTCFullYear();
    m.w16(a, e[0] - dayNumOf(`${y}-01-01`)); m.w16(a + 2, y); m.w32(a + 4, y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0) ? 1 : 0);
    m.w32(a + 8, memStaff.get(e[1])!); m.w32(a + 0xc, clubIx.get(e[2])!); m.w8(a + 0x10, e[5] ?? 0); m.w16(a + 0x11, e[3]); m.w32(a + 0x13, e[4]);
  });
  DAY.set(g, x);
  return x;
}

/** loggen ud af hukommelsen (efter et kald) → g.cmMediaLog i spillets id'er */
function readLog(g: GameState, x: DayMem): void {
  const m = x.M.c.m, n = m.s32(MEDIA_OBJ + 8), base = m.u32(MEDIA_OBJ);
  const out: LogRec[] = [];
  for (let i = 0; i < n; i++) {
    const a = base + 0x17 * i, p = x.idOf.get(m.s32(a + 8)), ix = m.s32(a + 0xc);
    const cid = ix >= x.order.length && ix < x.order.length + g.nations.length ? natClub(ix - x.order.length) : x.order[ix];
    if (!p || cid === undefined) continue;
    out.push([dayNumOf(`${m.u16(a + 2)}-01-01`) + m.s16(a), p.id, cid, m.s16(a + 0x11), m.s32(a + 0x13), m.u8(a + 0x10)]);
  }
  g.cmMediaLog = out;
}

const nameOf = (s: { first: string; last: string } | undefined) => (s ? `${s.first} ${s.last}`.trim() : '');
function mgrOf(g: GameState, cid: number): { first: string; last: string } | undefined {
  const c = g.clubs[cid];
  if (!c) return undefined;
  if (cid === g.userClub && g.manager) {
    const n = String((g.manager as { name?: string }).name ?? ''), i = n.lastIndexOf(' ');
    return { first: i > 0 ? n.slice(0, i) : '', last: i > 0 ? n.slice(i + 1) : n };
  }
  return g.staff[c.manager];
}

/** 0x5d0601–0x5d0b3d (+ 0x72c1f0) for spilleren p (kontrakt c) i 0x5ce2d0 – kun med g.cmStories */
export function cmStoryDay(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, injury: number, inSeason: boolean): void { drain(cmStoryDayGen(g, p, c, rand, injury, inSeason)); }
export function* cmStoryDayGen(g: GameState, p: Player, c: CmContract, rand: (n: number) => number, injury: number, inSeason: boolean): DayGen {
  // 0x5cfa8b–0x5d0601 (trin 5j): klagerne og historierne 0x23/0x2b/0x33 – kun 0x5d0601 fører videre til udløseren
  if ((yield* storyPreGen(g, p, c, rand)) !== 0x5d0601) return;
  const club = p.club, cl = g.clubs[club];
  const d = new Date(`${g.date}T00:00:00Z`), doy = Math.round((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000);
  const joined = staffJoined(p);
  const inp: StoryIn = {
    post: true, player: true, loan: !!p.loan, club: !!cl, manager: !!cl && (cl.manager > 0 || club === g.userClub),
    b3d: c.b3d, b3f: c.b3f, injury, doy, id: p.id, inSeason,
    prof: s8(cmHid(p, 'professionalism')), pres: s8(cmHid(p, 'pressure')),
    inLog: () => (g.cmMediaLog ?? []).some((e) => e[1] === p.id),
    mean: leagueAverage(g), s1: statAvg(p, 6, 1, 6.5), s11: statAvg(p, 6, 0x11, 6.5), s2: statAvg(p, 6, 2, 6.5), s5: statAvg(p, 6, 5, 6.5),
    form: cmGeneratedNow(p) ? 0 : formSum_7c1950(p), last: lastRating_7c1a60(p), mood: g.cmClubMood?.[club] ?? 0,
    repCur: curRep(p), clubRep: clubRepMem(g, club), futureMove: () => !!p.contract?.futureClub,
    daysAt: joined ? dayNumOf(g.date) - dayNumOf(joined) : 0, staffState: p.cmStaffState ?? 0,
    staffState2: g.cmCm?.row[p.id] ?? 0, loy: s8(cmHid(p, 'loyalty')),
  };
  const typ = storyTrigger(inp, rand);
  if (typ === 'b42') {
    storyStats.b42++;
    // 0x5d0b42: den gode periode (cmStories.ts storyB42) – 0x547810 læses i mediets hukommelse (managerens blandt spillerens yndlinge)
    const k = storyB42(inp, rand, () => favMgr(g, p));
    if (k === '2b') { storyStats.b2b++; try { yield* storyChainGen(g, p, 0x2b, rand, 0x744240); } catch { storyStats.errs++; } }
    else if (k === 'bde') { storyStats.bde++; storyBde(g, p); }
    return;
  }
  if (typ === null) return;
  storyStats.trig++;
  try { yield* storyChainGen(g, p, typ, rand); } catch { storyStats.errs++; }
}

/** 0x5cfa8b–0x5d0601 i 0x5ce2d0 (oversat stykke, cmMediaGame.ts storyCall_pre) på dagens mediehukommelse med spillerens kontrakt skrevet ind;
 *  svar = stopadressen (0x5d0601 → udløseren 0x5d0601–0x5d0b3d; 0x5d0e23/0x5d0e21 → ingen historie i dag). Kontrakten +0x44/+0x45 skrives
 *  tilbage; 0x842c00 (spilleren tilbydes klubberne, 0x5cfaf6) køres i ønskelisternes hukommelse efter stykket (som trin 5h). */
const FRAME = new Array<number>(0x8b0 / 4).fill(0);
function* storyPreGen(g: GameState, p: Player, c: CmContract, rand: (n: number) => number): DayGen<number> {
  const x = yield* dayMemGen(g), M = x.M, m = M.c.m, W = M.W.W;
  const st = W.staffOf(p), k = W.contractOf(p), owner = p.loan?.from ?? p.club;
  const cnt = (key: string) => { storyStats.pre[key] = (storyStats.pre[key] ?? 0) + 1; };
  if (!st || !k) { cnt('nomem'); return 0x5d0601; }
  const ca = owner ? W.clubOf(owner) ?? 0 : 0;
  const frame = FRAME.fill(0);
  frame[0] = k; frame[1] = st; frame[6] = ca; frame[8] = p.loan ? 1 << 24 : 0; frame[15] = m.u32(st + 0x61);
  const offered: [number, number][] = [];
  const sl = (s: number, flag: number) => { const q = x.idOf.get(m.s32(s)); if (q) offered.push([q.id, flag]); };
  // 0x7c3a40: kampe for klubben i karrieren (spillets karrierelinjer – originalens historikfil findes ikke i hukommelsen)
  const apps = (s: number, cp: number) => {
    const q = x.idOf.get(m.s32(s)), cid = cp ? x.order[m.s32(cp)] : undefined;
    return q && cid !== undefined ? (q.history ?? []).reduce((n, h) => n + (h.club === cid ? h.apps : 0), 0) : 0;
  };
  let resume = false;
  for (;;) {
    m.w8(k + 0x3d, c.b3d); m.w8(k + 0x3e, c.b3e); m.w8(k + 0x3f, c.b3f); m.w8(k + 0x44, c.b44); m.w32(k + 0x45, c.b45);
    if (c.b4e !== undefined) m.w8(k + 0x4e, c.b4e);
    const b44 = m.u8(k + 0x44), b45 = m.u32(k + 0x45);
    x.rand = rand;
    let r: { ret?: number; stop?: number };
    try { r = storyCall_pre(M.c, frame, resume, sl, apps); } catch { r = { stop: -1 }; } finally { x.rand = () => 0; }
    if (m.u8(k + 0x44) !== b44) c.b44 = m.u8(k + 0x44);
    if (m.u32(k + 0x45) !== b45) c.b45 = m.u32(k + 0x45);
    if (offered.length) yield* queueOffersGen(g, offered.splice(0));
    if (r.stop !== undefined) { cnt(`stop${r.stop.toString(16)}`); return 0; }
    const at = r.ret!;
    cnt(at.toString(16));
    if (at === 0x5cff43) {
      // 0x72c1f0(staff, klub, 0x23, 0, 0), derefter videre ved 0x5cff5e (edi = klubben)
      storyStats.trig++;
      try { yield* storyChainGen(g, p, 0x23, rand); } catch { storyStats.errs++; }
      frame[2] = ca; resume = true; continue;
    }
    if (at === 0x5d029b) { try { yield* storyChainGen(g, p, 0x2b, rand, 0x744240); } catch { storyStats.errs++; } return 0; }
    if (at === 0x5d05e8) { try { yield* storyChainGen(g, p, 0x33, rand, 0x744240, m.u32(st + 0x24)); } catch { storyStats.errs++; } return 0; }
    return at;
  }
}

/** 0x842c00-tilbuddene fra dagens historier (0x5cfaf6, 0x744eee) køres straks i ønskelisternes hukommelse (cmShortlistGame.ts cmSlOfferInline –
 *  originalens rækkefølge og dagens fælles talrække; hukommelsen genbrugt inden for dagen, trin 5l). Ønskelisternes hukommelse er adskilt fra
 *  mediets. */
function* queueOffersGen(g: GameState, offered: [number, number][]): DayGen {
  storyStats.sl842 = (storyStats.sl842 ?? 0) + offered.length;
  yield* cmSlOfferInlineGen(g, offered);
}

type ClubSnap = Map<Player, [number, number, number]>;
/** spillets tilstand ind i mediets hukommelse: kontrakt +0x44/+0x45 og moralen (spillerposten +0x45) for klubbens spillere */
function clubIn(x: DayMem, club: number): ClubSnap {
  const m = x.M.c.m, W = x.M.W.W, snap: ClubSnap = new Map();
  for (const q of x.idOf.values()) {
    if (q.club !== club && q.loan?.from !== club) continue;
    const k = W.contractOf(q), s = W.staffOf(q), post = s ? m.u32(s + 0x61) : 0;
    if (k && q.cmContract) { m.w8(k + 0x44, q.cmContract.b44); m.w32(k + 0x45, q.cmContract.b45); }
    if (post) m.w8(post + 0x45, q.morale ?? 10);
    snap.set(q, [k ? m.u8(k + 0x44) : 0, k ? m.u32(k + 0x45) : 0, post ? m.u8(post + 0x45) : 0]);
  }
  return snap;
}
/** tilbage: kun det, kaldet ændrede (kontrakter, moral, spillerens omdømme ×50), og mediets log */
function clubOut(g: GameState, x: DayMem, p: Player, snap: ClubSnap, post: number, rep0: number[]): void {
  const m = x.M.c.m, W = x.M.W.W;
  for (const [q, [b44, b45, mor]] of snap) {
    const k = W.contractOf(q), s = W.staffOf(q), qp = s ? m.u32(s + 0x61) : 0;
    if (k && q.cmContract) {
      if (m.u8(k + 0x44) !== b44) q.cmContract.b44 = m.u8(k + 0x44);
      if (m.u32(k + 0x45) !== b45) q.cmContract.b45 = m.u32(k + 0x45);
    }
    if (qp && m.u8(qp + 0x45) !== mor) q.morale = m.s8(qp + 0x45);
  }
  // omdømmet (0x744240: +0x9/+0xb/+0xd, ×50 i hukommelsen) – kun ændringen
  if (post) {
    const d = [m.s16(post + 9) - rep0[0], m.s16(post + 0xb) - rep0[1], m.s16(post + 0xd) - rep0[2]];
    if (d.some((v) => v !== 0)) {
      const r0 = p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2];
      p.cmRepMem = [r0[0] + d[0] / 50, r0[1] + d[1] / 50, r0[2] + d[2] / 50];
    }
  }
  readLog(g, x);
}

function* storyChainGen(g: GameState, p: Player, typ: number, rand: (n: number) => number, fn: 0x72c1f0 | 0x744240 = 0x72c1f0, caMem?: number,
  fixture?: (m: MediaMem['c']['m'], x: DayMem) => number): DayGen {
  const x = yield* dayMemGen(g), M = x.M, m = M.c.m, W = M.W.W;
  const st = W.staffOf(p), ca = caMem ?? W.clubOf(p.club);
  if (!st || !ca) { storyStats.stops.nomem = (storyStats.stops.nomem ?? 0) + 1; return; }
  const snap = clubIn(x, p.club);
  // 0x7861e0(item, klub): modtagerne fra 0x8d1da0 er KLUBBER (spillerens klub + menneskene med ham på ønskelisten); nyheden når kun en klub
  // med en menneskelig manager (isHumanClub = manager −1)
  const delivered: [number, number, number?][] = [];
  x.rand = rand;
  const c0 = M.c;
  const c = { ...c0, call: (adr: number, ...a: number[]): number => {
    if (adr === 0x4d8610 || adr === 0x4afd80) return 0;
    // 0x786780 (alle) / 0x786640 (verdensdelen): kun 0x744240 type 0x33/0x34 – NewsItem 0xbdd-teksten er ikke porteret → ingen nyhed
    // 0x34 (0x744e4b): 0x786780(this, item) til alle menneskene – leveret som nyhed hos hvert menneske (deliverBdd, to = −1)
    // 0x33 (0x744df3): spillerens verdensomdømme + landsholdets +0x80 > 14006 → 0x786780 (alle), ellers 0x786640(this, item, verdensdel = landets +0x71)
    if (adr === 0x786780 || adr === 0x786640) {
      storyStats.wide++;
      if (adr === 0x786780 && (typ === 0x34 || typ === 0x33)) delivered.push([a[1] >>> 0, -1]);
      if (adr === 0x786640 && typ === 0x33) delivered.push([a[1] >>> 0, -2, a[2] >>> 0]);
      return 0;
    }
    if (adr === 0x7861e0) { storyStats.deliv++; const cid = a[1] ? x.order[m.s32(a[1] >>> 0)] : undefined;
      if (cid === p.club) storyStats.own++;
      if (cid !== undefined && isHumanClub(cid)) { storyStats.toHuman++; delivered.push([a[0] >>> 0, cid]); }
      return 0; }
    return c0.call(adr, ...a);
  } };
  let r: { ret?: number; stop?: number };
  storyStats.calls++;
  const post = m.u32(st + 0x61), rep0 = post ? [m.s16(post + 9), m.s16(post + 0xb), m.s16(post + 0xd)] : [];
  const offered: [number, number][] = [];
  const sl = (s: number, flag: number) => { const q = x.idOf.get(m.s32(s)); if (q) offered.push([q.id, flag]); };
  const fx = fixture ? fixture(m, x) : 0;
  try { r = fn === 0x744240 ? storyCall_744240(c, M.media, st, ca, typ, fx, sl) : storyCall_72c1f0(c, M.media, st, ca, typ); } finally { x.rand = () => 0; }
  if (r.stop !== undefined) { const k = r.stop.toString(16); storyStats.stops[k] = (storyStats.stops[k] ?? 0) + 1; } else storyStats.ret++;
  clubOut(g, x, p, snap, post, rep0);
  // 0x744eee: Shortlist_Manager 0x842c00(staff, 1) – i ønskelisternes hukommelse (som kontraktmanagerens kald, cmContractManager.ts)
  if (offered.length) yield* queueOffersGen(g, offered);
  // 0x744240's NewsItem 0xbdd: teksten 0x744f80 er porteret for type 0x2b (src/ui/cmMediaNews.ts cmBddBody) – andre typer talt, ingen nyhed
  if (fn === 0x744240) for (const [item, to, cont] of delivered) deliverBdd(g, x, p, item, to, cont);
  else for (const [item, to] of delivered) deliver(g, x, p, item, to);
}

/** klubskiftets historier fra 0x758200 (cmSaleUpset.ts, kun g.cmSaleStory): 0x75b6e0(P, NY, art, 1, T) – NewsItem 0xbe5 til P's (nye) klub – og
 *  0x75cfc0(GL, NY, P, T) – NewsItem 0xbe4 til den gamle klub – kørt i dagens mediehukommelse med 0x758200's talrække (rand(2), 0x757fa0/
 *  0x757f30 medietypen, 0x75cfc0's rand(5)/rand(2), 0x735870 NY-managerens svar). Hukommelsen bygges på ny (P står i NY – klubskiftet er sket i
 *  dagens løb). Leveringen 0x7861e0 når kun en menneskelig manager; teksterne 0x75b9c0 (0xbe5) / 0x75d210 (0xbe4) er ikke porteret endnu → talt
 *  (storyStats.news.be5/be4), ingen nyhed. */
const saleCnt = (k: string) => { storyStats.sale[k] = (storyStats.sale[k] ?? 0) + 1; };
/** (telefoner, 14/12) som generator: mediehukommelsens opbygning (~200 ms på 2026-databasen) yielder – samme hukommelse og tal */
export function* cmSaleStoryGen(g: GameState, fn: 0x75b6e0 | 0x75cfc0, P: Player, ny: number, gl: number | undefined, kind: number, T: Player | null,
  rand: (n: number) => number): DayGen {
  dropStoriesDayMem(g);
  const x = yield* dayMemGen(g), M = x.M, m = M.c.m, W = M.W.W;
  yield;
  const sp = W.staffOf(P), cNy = W.clubOf(ny), cGl = gl !== undefined ? W.clubOf(gl) : 0, sT = T ? W.staffOf(T) ?? 0 : 0;
  if (!sp || !cNy || (fn === 0x75cfc0 && (!cGl || !sT))) { storyStats.stops.sale = (storyStats.stops.sale ?? 0) + 1; return; }
  const snaps = [clubIn(x, ny), ...(gl !== undefined ? [clubIn(x, gl)] : [])];
  const delivered: [number, number][] = [];
  x.rand = rand;
  const c0 = M.c;
  const c = { ...c0, call: (adr: number, ...a: number[]): number => {
    if (adr === 0x7861e0) { storyStats.deliv++; const cid = a[1] ? x.order[m.s32(a[1] >>> 0)] : undefined;
      saleCnt(`${fn.toString(16)}deliv`);
      if (cid !== undefined && isHumanClub(cid)) { storyStats.toHuman++; delivered.push([a[0] >>> 0, cid]); }
      return 0; }
    return c0.call(adr, ...a);
  } };
  saleCnt(`${fn.toString(16)}${fn === 0x75b6e0 ? `k${kind}` : ''}`);
  const post = m.u32(sp + 0x61), rep0 = post ? [m.s16(post + 9), m.s16(post + 0xb), m.s16(post + 0xd)] : [];
  storyStats.calls++;
  let r: { ret?: number; stop?: number };
  try { r = storyCall_sale(c, M.media, fn, fn === 0x75b6e0 ? [sp, cNy, kind, 1, sT] : [cGl, cNy, sp, sT]); } finally { x.rand = () => 0; }
  if (r.stop !== undefined) { const k = r.stop.toString(16); storyStats.stops[k] = (storyStats.stops[k] ?? 0) + 1; } else storyStats.ret++;
  for (const s of snaps) clubOut(g, x, P, s, 0, []);
  if (post) clubOut(g, x, P, new Map(), post, rep0);
  const k = fn === 0x75b6e0 ? 'be5' : 'be4';
  for (const [item, to] of delivered) {
    storyStats.news[k] = (storyStats.news[k] ?? 0) + 1;
    deliverSale(g, x, fn, item, to, P, T, gl);
  }
}

/** NewsItem 0xbe5/0xbe4 → spillets nyhed 'cmbe.<overskrift>'; pladserne gemmes, brødteksten 0x75b9c0/0x75d210 laves ved visningen (cmMediaNews.ts
 *  cmSaleBody). 0xbe5: 4 klubben, 5 varianten (rand(2)), 6 medietypen, 7 medielistens id, 8 positionsmasken (0x5b7d20), 9 arten, ved art 2 0xb T,
 *  derefter klubbens +0x80 > 7250 og managerens id/navn. 0xbe4: 0xc GL, 0xd NY, 0xe varianten (0..3). Overskriften: 0xbe5 art 1 a587b0 / art 2
 *  a587f4 (0x75c1d4–); 0xbe4 variant 0–1 a59dd4, ellers a59d70 (0x75d91e). Te-damens tekster (0xbe5 art ∉ {1,2}, 0xbe4 plads 0x11 ≠ 2) rammes
 *  ikke herfra. */
function deliverSale(g: GameState, x: DayMem, fn: 0x75b6e0 | 0x75cfc0, item: number, to: number, P: Player, T: Player | null, gl: number | undefined): void {
  const m = x.M.c.m, slot = (i: number) => m.s32(item + 5 + 4 * i);
  const tp: Record<string, string | number> = T ? { tName: nameOf(T), tLast: T.last || nameOf(T) } : {};
  const base = { player: nameOf(P), playerLast: P.last || nameOf(P), ...tp };
  if (fn === 0x75b6e0) {
    const kind = slot(9), b = kind === 2 ? 0xf : 0xb, club = x.order[slot(4)] ?? P.club, mid = slot(7);
    const pr = x.pundits.find((q) => q.id === mid), mg = mgrOf(g, club);
    const params: Record<string, string | number> = { ...base, w: 0xbe5, kind, v: slot(5), big: slot(b) ? 1 : 0, club, mk: slot(6), pm: slot(8),
      mgr: nameOf(mg), ...(pr ? { mname: pr.name } : {}) };
    asOwner(to, () => addNews({ cat: 'general', key: `cmbe.${kind === 2 ? 'a587f4' : 'a587b0'}`, params, link: { kind: 'player', id: P.id } }));
    return;
  }
  const v = slot(0xe), sell = x.order[slot(0xc)] ?? gl ?? -1, buy = x.order[slot(0xd)] ?? P.club, mg = mgrOf(g, sell);
  const params: Record<string, string | number> = { ...base, w: 0xbe4, v, sell, buy, mgr: nameOf(mg), mgrLast: mg?.last || nameOf(mg) };
  asOwner(to, () => addNews({ cat: 'general', key: `cmbe.${v === 0 || v === 1 ? 'a59dd4' : 'a59d70'}`, params, link: { kind: 'player', id: P.id } }));
}

/** NewsItem 0xbdd (0x744240) → spillets nyhed: pladserne gemmes, teksten 0x744f80 laves ved visningen (cmMediaNews.ts cmBddBody) */
function deliverBdd(g: GameState, x: DayMem, p: Player, item: number, to: number, cont?: number): void {
  const m = x.M.c.m, slot = (i: number) => m.s32(item + 5 + 4 * i);
  if (t33(g, x, p, item, to, cont)) return;
  const t = slot(5), v = slot(8), c4 = slot(4), cid = x.order[c4] ?? p.club;
  storyStats.news[`bdd${t.toString(16)}`] = (storyStats.news[`bdd${t.toString(16)}`] ?? 0) + 1;
  // 0x34: kampens post fra 0x7e4750/0x7e4de0 (plads 0x11 = 1, 0x12/0x13 dag/år, 0x14 turnering, 0x17 bane, 0x18/0x19 holdene, 0x1a målene)
  if (t === 0x34) storyStats.bdd34 = Array.from({ length: 0x1e }, (_, i) => slot(0x11 + i));
  if (t === 0x34 && slot(0x11) !== 0) { deliverBdd34(g, x, p, item, to); return; }
  // plads 0x11 ≠ 0 forskyder pladserne fra 0x12 (0x7e4fa0) – for 0x2b sker det ikke; typer uden porteret tekst tælles
  if ((t !== 0x2a && t !== 0x2b && t !== 0x2f && t !== 0x31) || slot(0x11) !== 0) { storyStats.noText++; return; }
  const st = x.M.W.W.staffOf(p) ?? 0, s0 = slot(0), sp = st >>> 0;
  const s23 = slot(0x23) >>> 0, mg = mgrOf(g, cid), mid = slot(0x21);
  const pr = x.pundits.find((q) => q.id === mid);
  const params: Record<string, string | number> = {
    t, v, s0, c4, club: cid, own: to === cid ? 1 : 0, player: nameOf(p), playerLast: p.last || nameOf(p), mgr: nameOf(mg),
    F: slot(0xe), m: slot(0xf), s13: slot(0xd), age: slot(0x22), pm: s23 === 0 ? 0 : s23 === sp ? 2 : 1, mk: slot(0x20),
    a18: st ? m.s8(st + 0x18) : 0, b22: st ? m.u8(st + 0x22) : 0, ...(pr ? { mname: pr.name } : {}),
  };
  // 0x31 (0x745ed9): den tidligere stjerne (plads 0x17, staff), hans job (0x1e) og klub (0x1f) – som 0x33
  if (t === 0x31) {
    const sid = slot(0x17), sq = sid > -1 ? x.idOf.get(sid) : undefined, sc = slot(0x1f);
    Object.assign(params, { st17: sid, sj: slot(0x1e), s1f: sc, sc: sc > -1 && x.order[sc] !== undefined ? x.order[sc] : -1,
      ...(sq ? { star: nameOf(sq), snat: sq.nation } : {}) });
  }
  const head = cmBddTypeHeadKey(t, v, s0);
  asOwner(to, () => addNews({ cat: 'general', key: `cmbh.${head}`, params, link: { kind: 'player', id: p.id } }));
}

/** type 0x33 (0x744240 @0x744df3): pladserne gemmes (storyStats.bdd33), modtagerne – 0x786780 alle menneskene, 0x786640(verdensdel): de 16
 *  menneskepladser, hvis klubs land (+0x39 → +0x53) eller egen nationalitet (+0x1a) ligger i verdensdelen (+0x71) – får nyheden; teksten 0x744f80
 *  (0x7483d2-grenen, cmMediaNews.ts cmBdd33Body) laves ved visningen. Pladserne (ingen 0x11-forskydning): 4 landsholdet, 8 varianten, 0x10 turneringen,
 *  0x12 spillerens klub, 0x13 skiftet, 0x14/0x15 skiftedatoen, 0x16 interessen, 0x17 den tidligere stjerne (staff), 0x1b/0x1c værterne (0x5fa7d0),
 *  0x1e/0x1f stjernens job/klub, 0x20 medietypen, 0x21 skribenten. */
function t33(g: GameState, x: DayMem, p: Player, item: number, to: number, cont?: number): boolean {
  const m = x.M.c.m, slot = (i: number) => m.s32(item + 5 + 4 * i);
  if (slot(5) !== 0x33) return false;
  storyStats.news.bdd33 = (storyStats.news.bdd33 ?? 0) + 1;
  storyStats.bdd33 = Array.from({ length: 0x30 }, (_, i) => slot(i));
  const W = x.M.W.W, inCont = (n: number | undefined) => n !== undefined && n >= 0 && cont !== undefined && m.u32(W.natOf(n) + 0x71) === cont;
  const nO = x.order.length, c4 = slot(4), nat = c4 >= nO && c4 < nO + g.nations.length ? c4 - nO : -1;
  const st = W.staffOf(p) ?? 0, s0 = slot(0), s23 = slot(0x23) >>> 0, sp = st >>> 0, v = slot(8);
  const ix = (i: number) => (i >= 0 && x.order[i] !== undefined ? x.order[i] : -1);
  const sid = slot(0x17), sq = sid > -1 ? x.idOf.get(sid) : undefined, sy = slot(0x15), mid = slot(0x21);
  const pr = x.pundits.find((q) => q.id === mid), comp = FINALS_NAMES[slot(0x10)];
  const params: Record<string, string | number> = {
    t: 0x33, v, s0, F: slot(0xe), m: slot(0xf), a18: st ? m.s8(st + 0x18) : 0, b22: st ? m.u8(st + 0x22) : 0, pm: s23 === 0 ? 0 : s23 === sp ? 2 : 1,
    player: nameOf(p), playerLast: p.last || nameOf(p), nat, h1: slot(0x1b), h2: slot(0x1c), st17: sid, sj: slot(0x1e), sc: ix(slot(0x1f)),
    club: ix(slot(0x12)), sg: slot(0x13) ? 1 : 0, it: slot(0x16), mk: slot(0x20),
    ...(comp ? { compS: comp[1] } : {}), ...(sq ? { star: nameOf(sq), snat: sq.nation } : {}), ...(pr ? { mname: pr.name } : {}),
  };
  if (slot(0x13) && sy > 0) params.date = new Date(Date.UTC(sy, 0, 1 + slot(0x14))).toISOString().slice(0, 10);
  const add = () => addNews({ cat: 'general', key: `cmbh.${cmBdd33HeadKey(v, s0)}`, params, link: { kind: 'player', id: p.id } });
  let n = 0;
  forEachHuman(() => {
    const gg = gs();
    if (to === -1 || inCont(gg.clubs[gg.userClub]?.nation) || inCont(gg.manager?.nation)) { n++; add(); }
  });
  storyStats.bdd33to = (storyStats.bdd33to ?? 0) + n;
  storyStats.news.bdd33text = (storyStats.news.bdd33text ?? 0) + n;
  return true;
}

/** type 0x34 (plads 0x11 ≠ 0: kampens post 0x12–0x1c, derefter 0x1d…) → nyheden; teksten 0x744f80 (cmMediaNews.ts cmBdd34Body) ved visningen */
function deliverBdd34(g: GameState, x: DayMem, p: Player, item: number, to: number): void {
  const m = x.M.c.m, slot = (i: number) => m.s32(item + 5 + 4 * i), nO = x.order.length;
  const params: Record<string, string | number> = {};
  // klubindeks i mediets hukommelse → spillets klub (k) eller landsholdet (kn = nationens navn; writeNatClubs: indeks ≥ antal klubber)
  const team = (ix: number, k: string, kn: string) => {
    if (ix >= nO && ix < nO + g.nations.length) params[kn] = g.nations[ix - nO]?.name ?? '';
    else if (ix >= 0 && x.order[ix] !== undefined) params[k] = x.order[ix];
  };
  const st = x.M.W.W.staffOf(p) ?? 0, s0 = slot(0), s2e = slot(0x2e) >>> 0;
  const v = slot(8), comp = FINALS_NAMES[slot(0x14)], compS = FINALS_NAMES[slot(0x10)];
  const cl = slot(0x1d), star = slot(0x22), sy = slot(0x20);
  Object.assign(params, {
    t: 0x34, v, s0, F: slot(0xe), m: slot(0xf), a18: st ? m.s8(st + 0x18) : 0, b22: st ? m.u8(st + 0x22) : 0, pm: s2e === 0 ? 0 : s2e === st >>> 0 ? 2 : 1,
    player: nameOf(p), playerLast: p.last || nameOf(p),
    // 0x7e4fa0: post +0x19/+0x1a målene (byte), +0xc/+0xe etape/runde (word)
    g0: (slot(0x1a) << 24) >> 24, g1: (slot(0x1b) << 24) >> 24, st: slot(0x15) & 0xffff, rd: slot(0x16) & 0xffff,
    hc: cl > -1 ? 1 : 0, sg: slot(0x1e) ? 1 : 0, it: slot(0x21) ? 1 : 0, pen: slot(0x28),
    ...(comp ? { comp: comp[0] } : {}), ...(compS ? { compS: compS[1] } : {}),
  });
  team(slot(4), 'club', 'cnat'); team(slot(0x19), 'opp', 'onat'); if (cl > -1) team(cl, 'cl', 'clnat');
  // 0x746e1e: 0x549ef0(dag, år) – skiftets dato (plads 0x1f dagen i året, 0x20 året)
  if (slot(0x1e) && sy > 0) params.date = new Date(Date.UTC(sy, 0, 1 + slot(0x1f))).toISOString().slice(0, 10);
  // 0x7456ad: plads 0x22 > −1 → den tidligere stjernes navn (0x53e140), ellers et af de fire navne (cmBdd34Star)
  if (star > -1) { const q = x.idOf.get(star); if (q) params.star = nameOf(q); }
  storyStats.news.bdd34text = (storyStats.news.bdd34text ?? 0) + 1;
  // 0x786780(this, item): til alle menneskene (to = −1)
  const add = () => addNews({ cat: 'general', key: `cmbh.${cmBdd34HeadKey(v, s0)}`, params, link: { kind: 'player', id: p.id } });
  if (to < 0) forEachHuman(add); else asOwner(to, add);
}

/** historietyperne med porteret tekst i src/ui/cmMediaNews.ts (CM_MEDIA_STORY) */
export const STORY_TEXT: ReadonlySet<number> = new Set([0, 2, 4, 7, 8, 9, 0xc, 0xd, 0xe, 0x1e, 0x20, 0x21, 0x22, 0x23]);

/** NewsItem-pladserne (item + 5 + 4i, 0x785790) → spillets nyhed (teksten: src/ui/cmMediaNews.ts) */
function deliver(g: GameState, x: DayMem, p: Player, item: number, to: number): void {
  const m = x.M.c.m, slot = (i: number) => m.s32(item + 5 + 4 * i);
  // kun typer med porteret tekst (0x72d270 del A, src/ui/cmMediaNews.ts CM_MEDIA_STORY) – fx 0x23 (trin 5j, reservespilleren) er talt, ingen nyhed
  if (!STORY_TEXT.has(slot(9))) { storyStats.noText++; storyStats.news[`x${slot(9).toString(16)}`] = (storyStats.news[`x${slot(9).toString(16)}`] ?? 0) + 1; return; }
  const t = slot(9), v = slot(5), mk = slot(6), mid = slot(0x1f), cid = p.loan?.from ?? p.club;
  const rv = slot(0x1b), rix = rv > 0x10000 ? m.s32(rv >>> 0) : rv, rival = t === 9 && rix >= 0 ? x.order[rix] : undefined;
  const mg = mgrOf(g, cid), rmg = rival !== undefined ? mgrOf(g, rival) : undefined;
  const pr = x.pundits.find((q) => q.id === mid);
  const params: Record<string, string | number> = {
    t, v, club: cid, player: nameOf(p), playerLast: p.last, mgr: nameOf(mg), mgrLast: mg?.last ?? '', mk,
    ...(rival !== undefined ? { rival, rivalMgr: rmg?.last ?? '' } : {}), ...(pr ? { mname: pr.name } : {}),
    // plads 0xa: svaret (computerens 0x735870 – menneskets klub 0 = Respond; 0x786d30 skriver menneskets svar)
    ...(slot(0xa) ? { ans: slot(0xa) } : {}),
    // del B (svaret under nyheden, 0x72fbe1): type 0 – kvalitetsmasken (plads 0x12), plads 0x10 (tabellerne 0x732be8/0x732c00/0x732c18) og
    // alderen (plads 0x11); type 4 – plads 0xe (svar 2: a1b4c0/a1b414)
    ...(t === 0 ? { f: slot(0x12), s10: slot(0x10), s11: slot(0x11) } : {}), ...(t === 4 ? { s0e: slot(0xe) } : {}),
  };
  storyStats.news[t] = (storyStats.news[t] ?? 0) + 1;
  const n: Omit<NewsItem, 'id' | 'date' | 'read'> = { cat: 'general', key: `cmmh.${storyHeadline(t, v)}`, params, link: { kind: 'player', id: p.id } };
  asOwner(to, () => addNews(n));
}

/** 0x589300(staff, klub): "X thanks boss" (NewsItem 0xbde) til spillerens klub (0x7861e0(item, klub) – nyheden når kun en menneskelig
 *  manager). Portene: staff +0x61 (spillerpost) og +0x1a (nationalitet), klubbens +0x53 (land), +0x69→+0x38 og +0xcf (manager).
 *  Pladserne: 0 staff, 1–3 navnet, 4 klubben, 5 = 2 når spillerpostens +0xb (omdømmet) > 0x1c52 ellers 1, 6–9 managerens id/navn.
 *  Teksten 0x589480 (ved visning, src/ui/screens/common.tsx): plads 5 = 1 → "local", ellers "national"; ingen tilfældige tal. */
function storyBde(g: GameState, p: Player): void {
  const x = dayMem(g), m = x.M.c.m, W = x.M.W.W;
  const st = W.staffOf(p), ca = W.clubOf(p.club);
  if (!st || !ca) return;
  const post = m.u32(st + 0x61), lg = m.u32(ca + 0x69);
  if (!post || !m.u32(st + 0x1a) || !m.u32(ca + 0x53) || !lg || !m.u32(lg + 0x38) || !m.u32(ca + 0xcf)) return;
  if (!isHumanClub(p.club)) return;
  storyStats.bdeHuman++;
  const mg = mgrOf(g, p.club);
  const params: Record<string, string | number> = { player: nameOf(p), playerLast: p.last || nameOf(p), mgr: nameOf(mg), k: m.s16(post + 0xb) > 0x1c52 ? 2 : 1, club: p.club };
  storyStats.news.bde = (storyStats.news.bde ?? 0) + 1;
  asOwner(p.club, () => addNews({ cat: 'general', key: 'cmbde.9c651c', params, link: { kind: 'player', id: p.id } }));
}

storyHook.f = cmStoryDay;
storyHook.g = cmStoryDayGen;

/** 0x4190d0 @0x4194e0: 0x72c1f0(staff, kontraktklub, 8, 0, 0) efter 0x41a360 (den forsinkede igen for sent) med 0x4190d0's talrække. Dagens
 *  mediehukommelse bygges på ny (som cmSaleStory): siden 0x5ce2d0 har dagen ændret spillerens Prof/WR (0x419438–0x41948f), kontrakt og kondition,
 *  som kæden læser (+0x5b, kontrakt +0x44). Typen 8 har tekst (cmMediaNews 0x8: 0x72f0fe a20244/a20174/a202f8, overskrift a18ad4) → nyhed til mennesket som de øvrige. */
function lateStory(g: GameState, p: Player, rand: (n: number) => number): void {
  dropStoriesDayMem(g);
  storyStats.trig++; storyStats.pre['4194e0'] = (storyStats.pre['4194e0'] ?? 0) + 1;
  try { drain(storyChainGen(g, p, 8, rand)); } catch { storyStats.errs++; }
}
lateStoryHook.f = lateStory;

/** 0x547810(klubbens manager +0xcf, staff) i mediets hukommelse: managerens er blandt spillerens yndlinge (+0x65 → +0x1c/+0x20/+0x24) */
function favMgr(g: GameState, p: Player): boolean {
  const x = dayMem(g), m = x.M.c.m, W = x.M.W.W;
  const st = W.staffOf(p), ca = W.clubOf(p.club);
  return !!st && !!ca && staffFavourite_547810(m, m.u32(ca + 0xcf), st);
}

/** Respond på en pressehistorie (NewsItem 0xbd0 'cmmh.' / 0xbdd 'cmbh.'): historien gælder menneskets klub, og der er intet svar endnu
 *  (0xbd0 plads 0xa, 0xbdd plads 0xd) */
export function cmStoryOpen(g: GameState, n: Pick<NewsItem, 'key' | 'params' | 'link'> | undefined): boolean {
  if (!g.cmStories || !n?.params || n.link?.kind !== 'player') return false;
  const bdd = n.key.startsWith('cmbh.');
  if (!bdd && !n.key.startsWith('cmmh.')) return false;
  if (bdd ? (!n.params.own || Number(n.params.s13) > 0) : Number(n.params.ans) > 0) return false;
  return g.userClub !== undefined && Number(n.params.club) === g.userClub && !!g.players[Number(n.link.id)];
}

/** MSVC bsearch 0x946464 (key, base, antal, 0x17, 0x757ee0) over mediets log i hukommelsen: staff +8, klub +0xc, nyhedstype +0x13, type +0x11 */
function logFind(m: MediaMem['c']['m'], staff: number, club: number, news: number, type: number): number {
  const cmp = (a: number) => {
    let d = (staff - m.s32(a + 8)) | 0; if (staff !== m.s32(a + 8)) return d;
    d = (club - m.s32(a + 0xc)) | 0; if (club !== m.s32(a + 0xc)) return d;
    d = (news - m.s32(a + 0x13)) | 0; if (news !== m.s32(a + 0x13)) return d;
    return ((type << 16) >> 16) - m.s16(a + 0x11);
  };
  let num = m.s32(MEDIA_OBJ + 8), lo = m.u32(MEDIA_OBJ), hi = lo + (num - 1) * 0x17;
  while (lo <= hi) {
    const half = num >>> 1;
    if (half) {
      const mid = lo + ((num & 1) ? half : half - 1) * 0x17, r = cmp(mid);
      if (r === 0) return mid;
      if (r < 0) { hi = mid - 0x17; num = (num & 1) ? half : half - 1; } else { lo = mid + 0x17; num = half; }
    } else if (num) return cmp(lo) ? 0 : lo;
    else break;
  }
  return 0;
}

/** menneskets svar (Ok 0x742de0, 0x7430ad–0x7432e9): mediets logpost +0x10 = svaret, 0x741020(staff, klub, type, svar) (moral, forhold,
 *  bestyrelse – på mediets hukommelse, ændringerne skrives tilbage) og 0x786d30 → nyhedens plads 0xa (0xbd0) / 0xd (0xbdd).
 *  Svarene (0x735160): 1/2 efter typen (Defend/Criticise Player, Deny/Admit rift, Build up/Play down praise), 3 No Comment. */
export function cmStoryAnswer(g: GameState, newsId: number, ans: number): 'ok' | 'error' {
  const n = g.news.find((x) => x.id === newsId);
  if (!n || !cmStoryOpen(g, n) || ![1, 2, 3].includes(ans)) return 'error';
  const p = g.players[Number(n.link!.id)], bdd = n.key.startsWith('cmbh.'), typ = Number(n.params!.t), club = Number(n.params!.club);
  const x = dayMem(g), M = x.M, m = M.c.m, W = M.W.W;
  const st = W.staffOf(p), ca = W.clubOf(club), cix = x.order.indexOf(club);
  if (st && ca && cix >= 0) {
    const rec = logFind(m, m.s32(st), cix, bdd ? 0xbdd : 0xbd0, typ);
    if (rec) m.w8(rec + 0x10, ans);
    const snap = clubIn(x, club), post = m.u32(st + 0x61), rep0 = post ? [m.s16(post + 9), m.s16(post + 0xb), m.s16(post + 0xd)] : [];
    x.rand = cmRand(g.seed ?? 0, dayNumOf(g.date), p.id, 0x742de0);
    let r: { ret?: number; stop?: number };
    try { r = storyCall_741020(M.c, M.media, st, ca, typ & 0xff, ans); } finally { x.rand = () => 0; }
    if (r.stop !== undefined) { const k = `ans${r.stop.toString(16)}`; storyStats.stops[k] = (storyStats.stops[k] ?? 0) + 1; }
    clubOut(g, x, p, snap, post, rep0);
  }
  n.params = { ...n.params, ...(bdd ? { s13: ans } : { ans }) };
  return 'ok';
}

/** 0x6b6cc0 efter en landskamp i gittermotoren: turneringens Comp_Stats (vtbl[1]) og udløseren af historietype 0x34 (cmStory34.ts). Talrækken:
 *  0x6b6cc0's egne træk (rand(5)/rand(9)) i en egen række pr. kamp (cmRand(frø, dag, 0x6b6cc0, hjemme, ude)).
 *  Historien: 0x744240(staff, landsholdet, 0x34, fixture) på mediets hukommelse med landsholdenes A-hold (cmMediaGame.ts writeNatClubs). */
intlHooks.story34 = (home, away, rep, compId, quick) => { drain(story34Gen(home, away, rep, compId, quick)); };
intlHooks.story34g = (home, away, rep, compId, quick) => story34Gen(home, away, rep, compId, quick);
function* story34Gen(home: number, away: number, rep: import('./types').MatchReport, compId: number, quick: boolean): DayGen {
  if (!hasGame()) return;
  const g = gs();
  if (!g.cmStories || !FINALS_COMPS.has(compId)) return;
  const cs = csAddMatch(g, compId, [home, away], rep, ratingByte);
  if (quick) return;                                                  // 0x6b6de0/0x6b7032: match_summary +0x4c
  const [s0, n0] = g.cmRatingAvg ?? [680, 100];
  const avg = n0 === 0 ? 6.8 : s0 / n0;
  // side +0x11f mål + side +0x120 straffesparkskonkurrencens mål (0x71c270 @0x71cb16: " Pens <%d>-<%d>" fra +0x120/+0x745)
  const side = (s: 0 | 1): S34Side => ({ lines: [], goals: (rep.stats[s].goals & 0xff) + ((rep.pens?.[s] ?? 0) & 0xff) });
  const sides: [S34Side, S34Side] = [side(0), side(1)];
  for (const l of rep.players) {
    const p = g.players[l.id];
    sides[l.team as 0 | 1].lines.push({ id: l.id, rating: l.minutes > 0 ? ratingByte(l.rating) : 0, generated: !p || !!p.virtual || cmGeneratedNow(p) });
  }
  const rnd = cmRand(g.seed, dayNumOf(g.date), 0x6b6cc0, home, away);
  const hit = story34Trigger(sides, [home, away], cs, avg, rnd);
  if (!hit) return;
  storyStats.s34 = (storyStats.s34 ?? 0) + 1;
  const p = g.players[hit[1]];
  if (!p) return;
  // 0x6b715b: 0x744240(staff, landsholdsklubben (sidens hold), 0x34, fixture) – rand fortsætter i kampens række (originalens ene pulje)
  const nat = hit[0] === 0 ? home : away;
  try {
    yield* storyChainGen(g, p, 0x34, rnd, 0x744240, natClubAdr(yield* dayMemGen(g), nat), (m, x) => writeFixture(g, m, x, compId, home, away, rep.stats[0].goals, rep.stats[1].goals));
  } catch { storyStats.errs++; }
}

/** landsholdets A-hold i mediets klubtabel (cmMediaGame.ts writeNatClubs) */
function natClubAdr(x: DayMem, n: number): number {
  return (x.M.c.m.u32(0xae23b4) + 0x245 * natClubIdx(x.order.length, n)) >>> 0;
}

const FIXTURE = 0x7f130000;
/** kampens fixture-post til 0x744240's plads 0x10 (+0 turneringen) og 0x7e4750/0x7e4de0 (pladserne fra 0x11): +0 turneringens id, +0xc/+0x10
 *  hjemme-/udeholdets id, +0x18 = 0 (ingen særskilt bane – 0x4afa80 går til hjemmeholdet +0x1c), +0x1c/+0x20 holdene, +0x28 år, +0x2a dag i
 *  året, +0x43/+0x44 målene, +0x47/+0x48 = −1 (ingen samlet stilling). *Estimeret*: +8 og +0x30/+0x32 (kamptypen) = 0 – ikke kortlagt. */
function writeFixture(g: GameState, m: MediaMem['c']['m'], x: DayMem, comp: number, home: number, away: number, hg: number, ag: number): number {
  const f = FIXTURE, y = +g.date.slice(0, 4);
  m.w32(f, comp); m.w32(f + 8, 0);
  m.w32(f + 0xc, natClubIdx(x.order.length, home)); m.w32(f + 0x10, natClubIdx(x.order.length, away));
  m.w32(f + 0x18, 0); m.w32(f + 0x1c, natClubAdr(x, home)); m.w32(f + 0x20, natClubAdr(x, away));
  m.w16(f + 0x28, y); m.w16(f + 0x2a, dayNumOf(g.date) - dayNumOf(`${y}-01-01`));
  m.w16(f + 0x30, 0); m.w16(f + 0x32, 0);
  m.w8(f + 0x43, hg); m.w8(f + 0x44, ag); m.w8(f + 0x47, 0xff); m.w8(f + 0x48, 0xff);
  return f;
}
