// Originalens "for sent til træning" og "kom i dårlig form" – computerklubbernes bøder (Fine::fine_player 0x5a5980 fra AI'en, kontraktens
// +0x45 0x200 via cmFinePlayer). Kun spil startet med modulet (g.cmLate – databaseuafhængig kontakt, nye spil).
//
//   0x5d6aa0 (dagligt fra 0x5cccd0, efter 0x5d6d10): n = [0xae2364]/250 staffposter fra rand([0xae2364] − n − 1) (staff-tabellen som 0x62b7b0's
//            træk – cmFitLateOps). Spiller (+0x61) med job +0x3d = 0xb, kontrakt og klub, ikke udeblevet (0x418f60), træningsskemaets type
//            (0x8b39f0 +0x15) ≠ 0, ikke skadet (0x62c400 ≠ 2). s = Prof + alder + Influence (+0x2f) + Work Rate (+0x44), −5 for Prof = 1, −5 for
//            WR = 1, −5 når han ikke kan lide manageren (0x547840), +2 når han kan (0x547810) – alt i en byte. Prof < 8, Influence < 8 og s < 43 →
//            r = Prof + 100/50/25 (dage siden han kom til klubben, +0x3e: < 30/90/180) og rand(r) = 0 → 0x41a360. Ellers Prof < 10: klagerne
//            +0x45 0x8000 / 0x30000 → rand(Prof) = 0, Prof < 5 og 0x7800 → rand(Prof) = 0 → 0x41a360.
//   0x41a360(staff) for sent: ikke genereret, kontrakt og klub, bit 2 i [AWOL+0xc]+id ikke sat. +0x44 ≤ −100: klagen 0x2000 (ellers 0x800) og
//            rand(Prof + 10) = rand(Loy + 10) = 0 → udebliver (0x419840, cmFine.ts goAwol) og intet mere. Ellers bit 2, nyheden 0x41a630 (0xbc9),
//            indkøringsbyten +rand(10), konditionen 0x62c590 − (25·(21 − Natural Fitness) + rand(samme) + 100) → 0x62bd10, posten {staff, i dag}
//            på listen [AWOL+4] (0x68d0d0, 13 byte); computerklub (0x600a50 = 0) med manager (+0xcf, ikke-spillerpost +0x69) og
//            rand(np +0x14) ≠ 0 → 0x5a5980(staff, rand(Man Management) > rand(5) ? 1 : 2, 1).
//   0x4190d0 (dagligt, før 0x5a5820): den første post på [AWOL+4], hvis dato + 1 < i dag. Postens +0xc = 0 (oraklet) → grenen 0x4192c1: holdkammeraterne og
//            spilleren selv (rand(Prof) < rand(15) + 1 → Prof/WR −1 og 0x41a360 igen) – se lateListDay.
//   0x5ce2d0 0x5d3786–0x5d38f4 (hver spiller hver dag, før udviklingens dagtjek 0x5d38f9): ren spiller (ingen +0x69), skemaets type ≠ 0, ikke
//            skadet, rand(max(20, ftol(Prof³ + 30) + rand(WR))) = 0, ingen skade (0x62ed70), ikke udeblevet → fald = rand(40)·100 / max(1,
//            rand(Natural Fitness)); kampkonditionen 0x62c510 − fald → 0x62bd10; fald ≥ rand(750) + 1000, ny ≤ 8000 og ikke hos landsholdet
//            (0x7757d0) → 0x41add0(staff, klub): nyheden 0x138f (menneskets klub) og computerklubben rand(np +0x14) > rand(10) → bøden som ovenfor.
// [AWOL+8] (0x41add0's post {staff, klub, dato}, 17 byte): 0x419070 (fineDeserved) og 0x4190d0's tredje løkke. Mediehistorien 0x72c1f0 (type 8) efter 0x4194c2: cmStoriesGame.ts lateStory.

import type { GameState, Player } from './types';
import { ATTRS } from './attributes';
import { ageOn } from './dates';
import { addNews, squad } from './state';
import { asOwner, isHumanClub } from './humans';
import { cmContractOf, cmGenerated, cmRand, curRep, lateStoryHook, statusCode, unfitHook } from './cmPlayerData';
import { dislikesPerson, favoursPerson, managerStaff, personKey } from './cmRelations';
import { npShown } from './cmStaffInit';
import { coachSlots as coachSlots0 } from './cmCoachSlots';
import { clubSchedules, playerSlot } from './cmTraining';
import { cmFitLateOps, cmFitOn, intlOnDuty } from './cmFitnessGame';
import { cmFinePlayer, goAwol, lateHook } from './cmFine';

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
const u8 = (v: number) => v & 0xff;
const dayNum = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);
const AI = (k: string) => ATTRS.indexOf(k as never);
const sh = (p: Player, k: string) => s8(Math.round(p.attrs[AI(k)] || 10));
const dec = (p: Player, k: string) => { const i = AI(k); if (i >= 0) p.attrs[i] = Math.max(1, Math.round(p.attrs[i] || 10) - 1); };
/** klubpostens assistent (+0xd3) og fem trænere (+0x19f) – uden tabellen (ældre spil) ingen */
const coachSlots = (g: GameState, cid: number) => (g.cmCoachSlot ? coachSlots0(g, cid) : [null, null, null, null, null, null]);
const pname = (p: Player) => `${p.first} ${p.last}`.trim();

/** [AWOL+4]'s poster {staff, dato} og bit 2 i [AWOL+0xc]+id (for sent i dag) */
export interface CmLateState { recs: { pid: number; d: string }[]; late: number[]; l8?: { pid: number; club: number; d: string }[] }
const st = (g: GameState): CmLateState => (g.cmLateS ??= { recs: [], late: [] });
/** pensioneringen 0x7a59e0 @0x7a5ca1–0x7a5cb4 (efter 0x7aace0/0x4d0b50, før 0x56a090; spillere og stab): AWOL [0xad9c6c] 0x4196a0(staff) – bit 1 i
 *  [+0xc]+id sat → slettes, og hans post på listen +0 (de udeblevne, 0x419840 – i spillet skaden 'awol') fjernes; 0x4197c0(staff) – bit 2 → slettes,
 *  og den første post med ham på listen +4 (de forsinkede, 0x68d1f0) fjernes. Listen +8 (0x41add0) røres ikke. */
export function cmLateRetired(g: GameState, p: Player): void {
  if (p.injury?.key === 'awol') p.injury = null;                                // 0x4196a0
  const s = g.cmLateS;
  if (!s || !s.late.includes(p.id)) return;                                     // 0x4197db: bit 2
  s.late = s.late.filter((x) => x !== p.id);
  const i = s.recs.findIndex((r) => r.pid === p.id);
  if (i >= 0) s.recs.splice(i, 1);
}
/** 0x419070(staff): staff har en post på [AWOL+8] (0x41add0 – kom i dårlig form) – cmFine.ts fineDeserved */
export const cmUnfitListed = (g: GameState, id: number): boolean => !!g.cmLateS?.l8?.some((r) => r.pid === id);
/** målinger: bøderne pr. kilde (0x41a360 / 0x41add0) */
export const LATE_COUNT = { late: 0, unfit: 0 };
/** målinger: 0x5d6aa0's led (scripts) */
export const LATE_DIAG: Record<string, number> = {};
const dg = (k: string) => { LATE_DIAG[k] = (LATE_DIAG[k] ?? 0) + 1; };

type Ops = ReturnType<typeof cmFitLateOps>;
/** (hastighed) konditionens funktioner og staff-tabellen én gang pr. spil og dag */
let opsMemo: { g: GameState; date: string; ops: Ops } | null = null;
function opsOf(g: GameState): Ops {
  if (opsMemo?.g !== g || opsMemo.date !== g.date) opsMemo = { g, date: g.date, ops: cmFitLateOps(g) };
  return opsMemo.ops;
}

/** 0x8b39f0's skema +0x15 (typen): menneskets klub pladsens skema, computerens den faste type 1/6 (skadet: TM+0, type 0) */
function schedType(g: GameState, p: Player, ops: Ops): number {
  if (isHumanClub(p.club)) return u8(clubSchedules(g, p.club)[playerSlot(g, p)]?.t ?? 0);
  return ops.status(p) === 2 ? 0 : 1;
}

/** computerklubbens bøde (0x41a5ad / 0x41af9d) */
function aiFine(g: GameState, p: Player, rand: (n: number) => number, unfit: boolean): void {
  if (isHumanClub(p.club)) return;                                             // 0x600a50(klub, 0, 1, 0, 0) ≠ 0
  const m = managerStaff(g, p.club);
  if (!m?.cmNp) return;                                                        // +0xcf, +0x69
  const disc = s8(m.cmNp[0x14 - 0x0e]);
  if (unfit ? !(rand(disc) > rand(10)) : rand(disc) === 0) return;
  const mm = npShown(m, 0x19) ?? 0;
  const sev = rand(s8(mm)) > rand(5) ? 1 : 2;
  LATE_COUNT[unfit ? 'unfit' : 'late']++;
  cmFinePlayer(g, p, sev, 1);
}

/** 0x41a630: NewsItem 0xbc9 – p5 rand(3), p7 manageren (computerklub) eller en træner (+0x19f, rand(2) ≠ 0) / assistenten (+0xd3) / −1.
 *  Menneskets klub → klubben (0x7861e0); ellers spillerens nuværende omdømme > 7250 → landets managere (0x7863f0). */
function lateNews(g: GameState, p: Player, rand: (n: number) => number): void {
  const club = g.clubs[p.club];
  if (!club) return;
  const human = isHumanClub(p.club);
  const v = rand(3);
  let by: { first?: string; last?: string; name?: string } | null = null;
  if (!human) by = managerStaff(g, p.club);
  else if (rand(2) !== 0) {
    const slots = coachSlots(g, p.club).slice(1);
    for (let i = 0; i < 1000; i++) { const s = slots[rand(5)]; if (s) { by = s; break; } }
  } else by = coachSlots(g, p.club)[0] ?? null;
  const me = g.clubs[g.userClub];
  const toMe = human ? isHumanClub(g.userClub) && g.userClub === p.club
    : Math.round((p.cmRepMem?.[1] ?? 0) * 50) > 7250 && ((!!me && me.nation === club.nation) || g.manager.national?.nation === club.nation);
  if (!toMe) return;
  const h = human ? 0 : v !== 0 ? 1 : 2;
  const coach = by ? (by.name ?? `${by.first ?? ''} ${by.last ?? ''}`.trim()) : '';
  const b = human ? `cmlate.b.o${v}${by ? 'b' : 'a'}` : !by ? 'cmlate.b.x3' : `cmlate.b.x${v}`;
  asOwner(p.club, () => addNews({ cat: 'general', key: `cmlate.h${h}`, params: { player: pname(p), last: p.last, club: club.name, coach, b }, link: { kind: 'player', id: p.id } }));
}

/** 0x41a360(staff) – for sent til træning */
function late(g: GameState, p: Player, ops: Ops, rand: (n: number) => number): void {
  if (cmGenerated(g, p) || !p.club || !g.clubs[p.club] || !p.contract) return;
  const s = st(g);
  if (s.late.includes(p.id) || p.injury?.key === 'awol') return;              // bit 2 / bit 1
  const c = cmContractOf(p);
  if (s8(c.b44) <= -100) {                                                     // 0x41a415
    const prof = sh(p, 'professionalism'), loy = sh(p, 'loyalty');
    if (c.b45 & 0x2000 && rand(prof + 10) === 0 && rand(loy + 10) === 0) { goAwol(g, p, rand); return; }
    if (c.b45 & 0x800 && rand(prof + 10) === 0 && rand(loy + 10) === 0) { goAwol(g, p, rand); return; }
  }
  s.late.push(p.id);                                                           // 0x41a4c6
  lateNews(g, p, rand);                                                        // 0x41a4fd
  p.cmStaffState = u8((p.cmStaffState ?? 0) + rand(10)) || undefined;          // 0x41a513: [0xae2d0c] + 79·id + 0xa
  const cond = ops.condition(p);                                               // 0x62c590(staff, 0)
  const k = 25 * (21 - sh(p, 'naturalFitness'));
  ops.setCondition(p, s16(cond - (k + rand(s16(k)) + 100)));                   // 0x62bd10
  s.recs.push({ pid: p.id, d: g.date.slice(0, 10) });                          // 0x68d0d0(post, 0xd)
  aiFine(g, p, rand, false);
}

/** 0x4190d0's løkke over [AWOL+4]: den første post med dato + 1 < i dag. Postens +0xc er 0 (oraklet: alle poster på listerne +4/+8 har 0 i
 *  2002-06-30-billedet, frø 2), så grenen 0x4192c1: holdkammeraterne på kontraktklubbens 50 pladser (+0xd7) – Prof > 15 og Ambition > 10:
 *  så længe den FORSINKEDES kontrakt +0x40 & 2 ikke er sat: rand(Prof) > rand(30), hans trupstatus 1/2, holdkammeraten over 23 år og omdømme > 5250
 *  → 0x867560(hans kontrakt, 2) (exact-awol 12/12: før træk altid og intet sat); under 21 år og omdømme > 5250: Prof −1 (> 1, rand(Prof) = 0), Work Rate −1 (> 1, rand(Prof) = 0), Temperament −1 (> 1,
 *  rand = 0). Så spilleren selv (0x41942d): rand(Prof) < rand(15) + 1 → Prof −1 (> 1, rand(Prof) ≠ 0), Work Rate −1 (> 1, rand(WR) ≠ 0), bit 2
 *  ryddes, posten fjernes og 0x41a360 igen, så mediehistorien 0x72c1f0(staff, klub, 8) (lateStoryHook); ellers ryddes bit 2, og posten fjernes. */
function lateListDay(g: GameState, ops: Ops, rand: (n: number) => number): void {
  const s = st(g);
  const today = dayNum(g.date);
  const i = s.recs.findIndex((r) => today > dayNum(r.d) + 1);
  if (i < 0) return;
  const r = s.recs[i];
  const p = g.players[r.pid];
  const clear = () => { s.late = s.late.filter((x) => x !== r.pid); s.recs.splice(i, 1); };
  if (!p) { clear(); return; }
  const edi = !!(p.club && p.contract && g.clubs[p.club]);                    // 0x4192cb: 0x4cf5a0(staff) → kontraktens klub (edi, [esp+0x18])
  if (edi) {
    // 0x41933c: kontrakten er DEN FORSINKEDES (0x4cf5f0(staff, klub) – ebp = ham, esi = holdkammeraten); 0x8676f0 (+0x40) & 2 → ingen træk
    const c = cmContractOf(p);
    for (const t of squad(p.club).slice(0, 50)) {
      if (t === p) continue;                                                   // +0x61 (spillerpost) – alle hos os
      const tp = sh(t, 'professionalism');
      if (!((c.b40 ?? 0) & 2) && tp > 15 && sh(t, 'ambition') > 10                // 0x419352–0x419361
        && rand(tp) > rand(30) && (statusCode(p) === 1 || statusCode(p) === 2)   // 0x419378, kontrakt +0x4f & 0xf0 = 0x10/0x20
        && s8(ageOn(t.dob, g.date)) > 23 && curRep(t) > 5250)                    // 0x419389 holdkammeratens +0x18, +0x61 +0xb
        c.b40 = ((c.b40 ?? 0) | 2) >>> 0;                                      // 0x867560(kontrakt, 2): 'disciplin' (cmTransferList 0x883f89)
      if (s8(ageOn(t.dob, g.date)) < 21 && curRep(t) > 5250) {                 // 0x4193a7
        if (sh(t, 'professionalism') > 1 && rand(sh(t, 'professionalism')) === 0) dec(t, 'professionalism');
        if (sh(t, 'workRate') > 1 && rand(sh(t, 'professionalism')) === 0) dec(t, 'workRate');
        if (sh(t, 'temperament') > 1 && rand(sh(t, 'temperament')) === 0) dec(t, 'temperament');
      }
    }
  }
  const a = s8(rand(sh(p, 'professionalism'))), b = s8(rand(15) + 1);         // 0x41943d
  if (a < b) {
    if (sh(p, 'professionalism') > 1 && rand(sh(p, 'professionalism')) !== 0) dec(p, 'professionalism');
    if (sh(p, 'workRate') > 1 && rand(sh(p, 'workRate')) !== 0) dec(p, 'workRate');
    clear();
    late(g, p, ops, rand);                                                     // 0x4194c2
    // 0x4194c7–0x4194e0: kontraktklub (edi) og spillerpost (+0x61) → mediets historie 0x72c1f0(staff, klub, 8, 0, 0) med samme talrække
    if (edi && g.cmStories === 1) lateStoryHook.f?.(g, p, rand);
    return;
  }
  clear();
}

/** 0x4190d0 (før Fine 0x5a5820): listen over de forsinkede */
export function cmLateListDaily(g: GameState): void {
  if (g.cmLate !== 1 || !cmFitOn(g) || !g.cmLateS) return;
  const rand = cmRand(g.seed ?? 0, dayNum(g.date), 0x4190d0);
  if (g.cmLateS.recs.length) lateListDay(g, opsOf(g), rand);
  if (g.cmLateS.l8?.length) unfitListDay(g, rand);
}

/** 0x4190d0's tredje løkke 0x419519–0x41968c over [AWOL+8]: posterne med dato + 1 < i dag i rækkefølge. Postens +0x10 er 0 (oraklet), så grenen
 *  0x4195d4: rand(Prof) < rand(5) + 1 → Prof −1 (> 1, rand(Prof) = 0), Work Rate −1 (> 1, rand(WR) = 0) og posten fjernes (dagens eneste);
 *  ellers næste post. Uden spillerpost fjernes posten. */
function unfitListDay(g: GameState, rand: (n: number) => number): void {
  const l = g.cmLateS!.l8!;
  const today = dayNum(g.date);
  for (let i = 0; i < l.length; i++) {
    if (!(today > dayNum(l[i].d) + 1)) continue;                               // 0x54c770(dato, 1) < i dag
    const p = g.players[l[i].pid];
    if (p) {
      const a = s8(rand(sh(p, 'professionalism'))), b = s8(rand(5) + 1);
      if (!(a < b)) continue;                                                  // 0x4195ee
      if (sh(p, 'professionalism') > 1 && rand(sh(p, 'professionalism')) === 0) dec(p, 'professionalism');
      if (sh(p, 'workRate') > 1 && rand(sh(p, 'workRate')) === 0) dec(p, 'workRate');
    }
    l.splice(i, 1);                                                            // 0x419687: 0x68d1f0
    return;
  }
}

/** 0x5d6aa0 (efter 0x5d6d10) */
export function cmLateDaily(g: GameState): void {
  if (g.cmLate !== 1 || !cmFitOn(g)) return;
  const ops = opsOf(g);
  const total = ops.table.length + ops.nonPlayers;
  const n = Math.trunc(total / 250);
  if (n <= 0) return;
  const rand = cmRand(g.seed ?? 0, dayNum(g.date), 0x5d6aa0);
  const start = rand(total - n - 1);
  for (let k = 0; k < n; k++) {
    const p = ops.table[start + k];
    dg('slot');
    if (!p || !p.club || !p.contract || !g.clubs[p.club]) continue;
    dg('club');            // +0x61, +0x3d = 0xb, 0x4cf5a0
    if (p.injury?.key === 'awol') continue;                                    // 0x418f60
    if (schedType(g, p, ops) === 0) continue;                                  // 0x8b39f0 +0x15
    if (ops.status(p) === 2) continue;                                         // 0x62c400
    dg('ok');
    const mk = personKey(managerStaff(g, p.club));
    const j = p.joined ?? p.cmJoined;
    const { go } = lateGo({
      prof: sh(p, 'professionalism'), wr: sh(p, 'workRate'), inf: sh(p, 'influence'), age: s8(ageOn(p.dob, g.date)),
      dis: !!mk && dislikesPerson(p, mk), fav: !!mk && favoursPerson(p, mk),   // 0x547840 / 0x547810(manager, staff)
      days: j ? dayNum(g.date) - dayNum(j) : 0x7fff,                            // 0x54cdb0(i dag, +0x3e)
      b45: () => cmContractOf(p).b45,
    }, rand);
    if (go) { dg('go'); late(g, p, ops, rand); }
  }
}

/** 0x5d6aa0's inddata pr. staff efter adgangstjekkene (0x5d6b7b): Prof (+0x5b), Work Rate/Influence (spillerdata +0x44/+0x2f), alder (+0x18),
 *  0x547840/0x547810(manager, staff), dage siden han kom (0x54cdb0(i dag, +0x3e)) og kontraktens +0x45 (0x4cf5f0; null = ingen kontrakt) */
export interface LateIn { prof: number; wr: number; inf: number; age: number; dis: boolean; fav: boolean; days: number; b45: () => number | null }
/** 0x5d6b7b–0x5d6cf4: bl (0x5d6bcc), r (0x5d6c3b; −1 = A-grenen ikke nået) og om 0x41a360 kaldes. Skygge: scripts/lib/lateAdapters.ts */
export function lateGo(i: LateIn, rand: (n: number) => number): { bl: number; r: number; go: boolean } {
  const { prof, wr, inf } = i;
  let bl = s8(inf + s8(i.age) + prof + wr);
  if (prof === 1) bl = s8(bl - 5);
  if (wr === 1) bl = s8(bl - 5);
  if (i.dis) bl = s8(bl - 5);
  if (i.fav) bl = s8(bl + 2);
  let go = false, r = -1;
  if (prof < 8 && inf < 8 && bl < 0x2b) {
    const d = i.days;
    r = s8(prof + (d < 30 ? 100 : d < 90 ? 50 : d < 180 ? 25 : 0));
    dg('A'); if (d < 180) dg('Anew');
    go = rand(r) === 0;
    if (go) dg('Ahit');
  }
  if (!go) {
    if (prof >= 10) return { bl, r, go };                                       // 0x5d6c4f
    const b45 = i.b45();
    if (b45 === null) return { bl, r, go };                                     // 0x5d6c99: 0x4cf5f0 = 0
    dg('B'); if (b45 & 0x8000) dg('B8000'); if (b45 & 0x30000) dg('B30000'); if (b45 & 0x7800) dg('B7800');
    if (b45 & 0x8000 && rand(prof) === 0) go = true;
    else if (b45 & 0x30000 && rand(prof) === 0) go = true;
    else if (prof < 5 && b45 & 0x7800 && rand(prof) === 0) go = true;
  }
  return { bl, r, go };
}

/** 0x41add0(staff, klub): NewsItem 0x138f (menneskets klub, 0x7875e0) – p2 rand(2), p6 en træner (+0x19f: rand(5) indtil fundet eller rand(20) = 0);
 *  derefter computerklubbens bøde */
function unfitNews(g: GameState, p: Player, rand: (n: number) => number): void {
  const club = g.clubs[p.club];
  (st(g).l8 ??= []).push({ pid: p.id, club: p.club, d: g.date.slice(0, 10) });   // 0x41ae4b: 0x68d0d0([AWOL+8], post, 0x11)
  if (club && isHumanClub(p.club)) {
    const slots = coachSlots(g, p.club).slice(1);
    let by = slots[rand(5)] ?? null;
    while (!by && rand(20) !== 0) by = slots[rand(5)] ?? null;
    const v = rand(2);
    const coach = by ? `${by.first ?? ''} ${by.last ?? ''}`.trim() : '';
    if (g.userClub === p.club) asOwner(p.club, () => addNews({ cat: 'general', key: `cmlfit.h${v ? 0 : 1}`,
      params: { player: pname(p), last: p.last, club: club.name, coach, b: `cmlfit.b.b${by ? (v ? 0 : 1) : v ? 2 : 3}` }, link: { kind: 'player', id: p.id } }));
  }
  aiFine(g, p, rand, true);
}

/** 0x5ce2d0 0x5d3786–0x5d38f4 for én spiller (cmPlayerData.ts contractDayPlayer, efter hjemve-delen) */
export function cmUnfitDay(g: GameState, p: Player, rand: (n: number) => number): void {
  if (g.cmLate !== 1 || !p.club || !g.clubs[p.club] || !cmFitOn(g)) return;
  const ops = opsOf(g);
  if (schedType(g, p, ops) === 0) return;                                      // 0x8b39f0 +0x15 (+0x69 = 0: spillerne har ingen)
  if (ops.status(p) === 2) return;                                             // 0x62c400
  const prof = sh(p, 'professionalism');
  let b = Math.trunc(prof * prof * prof + 30);                                 // 0x945ff0(Prof, 3) + 30, ftol
  b += rand(sh(p, 'workRate'));
  if (b < 20) b = 20;
  if (rand(b) >= 1) return;
  if (ops.injured(p)) return;                                                  // 0x62ed70
  if (p.injury?.key === 'awol') return;                                        // 0x418f60
  let nf = s8(rand(sh(p, 'naturalFitness')));
  if (nf < 1) nf = 1;
  const drop = Math.trunc((rand(40) * 100) / nf);
  const nc = s16(ops.matchCondition(p) - drop);                                // 0x62c510
  ops.setCondition(p, nc);                                                     // 0x62bd10
  if (s16(drop) < rand(750) + 1000) return;
  if (nc > 8000) return;
  if (intlOnDuty(p)) return;                                                   // 0x7757d0
  unfitNews(g, p, rand);                                                       // 0x41add0
}
unfitHook.f = cmUnfitDay;
lateHook.unfitListed = cmUnfitListed;
