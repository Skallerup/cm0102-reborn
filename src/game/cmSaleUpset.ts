// Originalens holdkammeraters reaktion på et klubskifte 0x758200 (cm0102.exe 3.9.68; kaldt sidst i TRANSFER_MANAGER::move_player_to_club 0x8c9720
// @0x8ca879 – this = mediet [0xb6b7c8]; argumenterne: spilleren P, den nye klub NY, den gamle klub GL og [esp+0x38] = "han spillede fast" (0x8c97f9:
// den gamle kontrakts +0x3d > 0 og +0x3e < 5)).
//   0x758200–0x75820d  P, NY, spillerpost, P over 18 år og nuværende omdømme ≥ 4250 – ellers intet
//   0x758244–0x75839e  mediets første logpost (+0x13 = 0xbd0, +0x11 = 0x25, NY = klub 0x25) – mediets log findes ikke hos os (ikke porteret)
//   0x7583a2–0x758657  NY's trup (+0xd7, 50 pladser): konkurrenterne på P's plads får klagen 0x80000000 / begivenhederne +0x40 0x200/0x80;
//                      0x400 ryddes, når truppen har fået plads; en stjerne (omdømme > 5250 / klubbens − 1250) RYDDER klagen 0x20000000
//   0x75865d–0x7586e7  P's verdensomdømme > 6250 og (omdømme + 750 > NY's eller > 8750): bestyrelsesposten [0xb67a44] NY +8 += 500 (1..10000)
//                      og historien 0x75b6e0(P, NY, 1, 1, 0) – NewsItem 0xbe5 (g.cmSaleStory, cmStoriesGame.ts cmSaleStory)
//   0x7586e7–0x758800  historien 0x75b6e0(P, NY, 2, 1, T) om den holdkammerat T, der vinder rand(omdømme + 20·(Prof + Loy) ± alder)
//   0x758800–0x758cab  GL's trup: klagerne 0x20000000 (solgt en stjerne) / 0x40000000 (solgt et talent), ellers +0x44 −25 (0x548810: T havde
//                      valgt P som sin beundrede holdkammerat i NY); begivenhederne 0x400/0x200/0x800 og klagen 0x80000000 ryddes
//   0x758cb1–0x758dd3  historien 0x75cfc0(GL, NY, P, T) – NewsItem 0xbe4 til GL (g.cmSaleStory); teksterne 0x75b9c0/0x75d210 er ikke porteret
// Kun spil startet med modulet (g.cmSaleUpset – databaseuafhængig kontakt, nye spil). transfers.ts completeTransfer kalder (køb, klubløs og
// forkontrakten – ikke lejen og ikke byttespillerne).
import type { Club, GameState, Player } from './types';
import type { CmMem } from './cmMem';
import { ATTRS } from './attributes';
import { ageOn } from './dates';
import { dayNum } from './cmFitness';
import { loanedOut, squad } from './state';
import { cmContractOf, cmFlagClear, cmFlagSet, cmGenerated, cmRand, clubRepMem, curRep, leagueAverage, statAvg, withFlagCtx, type CmContract } from './cmPlayerData';
import { dislikesPerson, favoursPerson, personKey } from './cmRelations';
import { posGroup } from './cmFutureMore';
import { deservedStatus_4ca470 } from './cmContractWant';
import { cmSaleStoryGen } from './cmStoriesGame';
import type { DayGen } from './dayProgress';

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
const sh = (p: Player, k: string) => s8(Math.round(p.attrs[ATTRS.indexOf(k as never)] || 10));
const worldRep = (p: Player) => Math.round((p.cmRepMem ?? p.cmRep ?? [p.rep * 2, p.rep * 2, p.rep * 2])[2] * 50);
const daysJoined = (g: GameState, p: Player) => { const d = p.joined ?? p.cmJoined; return d ? dayNum(g.date) - dayNum(d.slice(0, 10)) : 10000; };

/** 0x548150's/0x53c590's liste: klubbens +0xd7 (truppen og de udlejede – kun personer, der findes i originalen) */
function slots(g: GameState, c: number): Player[] {
  return squad(c).concat(loanedOut(g, c)).filter((p) => !cmGenerated(g, p)).sort((a, b) => a.id - b.id).slice(0, 50);
}
/** 0x4cf5f0(staff, klub): kontrakten med klubben (lejeklubben: lejekontrakten) – null = ingen */
function contractWith(p: Player, club: number): CmContract | null {
  if (p.loan) {
    if (p.club === club) return (p.loan.cmK ?? null) as CmContract | null;
    return p.loan.from === club ? cmContractOf(p) : null;
  }
  return p.club === club ? cmContractOf(p) : null;
}
const evOf = (k: CmContract) => k.b40 ?? 0;                                        // 0x8676f0
const evSet = (k: CmContract, f: number) => { k.b40 = (evOf(k) | f) >>> 0; };       // 0x867560
const evClr = (k: CmContract, f: number) => { k.b40 = (evOf(k) & ~f) >>> 0; };      // 0x8676d0

/** 0x4ca470 på spillerens felter (staff +0x18/+0x57/+0x59, spillerposten +0xb/+0xd, kontrakten +0x35/+0x3d/+0x4f) */
function deserved(g: GameState, p: Player, k: CmContract): number {
  const S = 0x1000, PR = 0x2000, K = 0x3000;
  const b: Record<number, number> = {
    [S + 0x18]: ageOn(p.dob, g.date), [S + 0x57]: sh(p, 'ambition'), [S + 0x59]: sh(p, 'loyalty'),
    [K + 0x35]: (p.contract?.cmType ?? 2) & 0xff, [K + 0x3d]: k.b3d & 0xff, [K + 0x4f]: (k.b4f ?? 0) & 0xff,
  };
  const w: Record<number, number> = { [PR + 0xb]: curRep(p), [PR + 0xd]: worldRep(p) };
  const m = {
    u8: (a: number) => (b[a] ?? 0) & 0xff, s8: (a: number) => s8(b[a] ?? 0), s16: (a: number) => s16(w[a] ?? 0),
    u32: (a: number) => (a === S + 0x61 ? PR : 0),
  } as unknown as CmMem;
  return s8(deservedStatus_4ca470(m, S, K));
}

/** 0x548810(A, klub, B): B er den holdkammerat i klubben, A ville beundre (A's betingelser som 0x548da0; B's score ≥ alle andres) */
function wouldAdmire(g: GameState, A: Player, club: Club, B: Player): boolean {
  const r = A.id % 6;
  if (sh(A, 'loyalty') < r + 6 || sh(A, 'ambition') > 15 - r) return false;    // 0x548848–0x54886e
  const dj = daysJoined(g, A);
  if (dj < (A.id % 28) + 14) return false;                                        // 0x548874–0x548899
  const aAge = ageOn(A.dob, g.date), crep = clubRepMem(g, club.id), mean = leagueAverage(g);
  const score = (s: Player): number | null => {
    if (cmGenerated(g, s) || s === A || (s.id + A.id) % 3 === 0) return null;     // [0xae2364], 0x5488c2
    if (dislikesPerson(A, personKey(s))) return null;                             // A +0x65 +0x28..+0x30
    const cs = contractWith(s, club.id);
    if (!cs) return null;
    const rcs = curRep(s);
    if (rcs <= 0x109a || rcs <= crep - 0x2ee) return null;
    if (s.contract?.futureClub) return null;                                      // 0x8cca10(s, 0)
    if (s.ca <= 100) return null;
    let v = rcs;
    const rating = statAvg(s, 6, 0x11, 6.5), games = statAvg(s, 6, 1, 6.5);
    if (games > 5) { if (mean + 0.2 < rating) v += 500; else if (mean + 0.1 < rating) v += 250; }
    if (favoursPerson(A, personKey(s))) v += 0x4e2;
    const cons = sh(s, 'consistency');
    if (cons === 20) v += 0x4b; else if (cons > 15) v += 0x32;
    const pr = sh(s, 'professionalism');
    if (pr > 15) v += 0xfa; else if (pr < 6) v -= 0x64;
    v += (s.id + A.id) % 500;
    const st = s8(cs.b4f ?? 0) >> 4;
    if (st === 1) v += 0x2ee; else if (st === 2) v += 0x12c; else if (st === 3) v += 0x96;
    if (A.nation !== club.nation && s.nation === A.nation) {
      if (cs.b45 & 0x20020) v += 0x6d6;
      else if (dj < 0x15e && aAge < 0x18) v += 0xfa; else v += 0x7d;
    }
    return v;
  };
  const mine = score(B);
  if (mine === null) return false;
  for (const s of slots(g, club.id)) {                                            // 0x548af4–0x548d84
    const v = score(s);
    if (v !== null && v > mine) return false;
  }
  return true;
}

/** 0x7587e4/0x758db6: den holdkammerat, der vinder rand(omdømme + 20·(Prof + Loy) ± alder) – historiens emne */
function storyPick(g: GameState, list: Player[], P: Player, rand: (n: number) => number): Player | null {
  let best = 0, who: Player | null = null;
  for (const s of list) {
    if (s === P) continue;
    const rc = curRep(s);
    if (rc <= 0x109a) continue;
    let n = rc + 20 * (sh(s, 'professionalism') + sh(s, 'loyalty'));
    const a = ageOn(s.dob, g.date);
    if (a < 0x13) n -= 0x5dc; else if (a < 0x17) n -= 0x2ee; else if (a < 0x1c) n -= 0xfa; else if (a < 0x22) n += 0xfa;
    const x = rand(n);
    if (x > best) { best = x; who = s; }
  }
  return who;
}

const SMALL = new Set(['Greece', 'Sweden', 'Wales', 'Finland', 'Republic of Ireland', 'Northern Ireland', 'Australia']);

/** 0x758200(P, NY, GL, fast): se øverst */
/** 0x758200 som generator (historierne 0x75b6e0/0x75cfc0 bygger mediehukommelsen – cmSaleStoryGen) – samme rækkefølge og tal */
export function* cmSaleUpsetGen(g: GameState, P: Player, toId: number, fromId: number | undefined, key: boolean): DayGen {
  const NY = g.clubs[toId];
  if (!NY) return;
  const pAge = ageOn(P.dob, g.date), pRep = curRep(P), pWr = worldRep(P);
  if (pAge < 0x13 || pRep < 0x109a) return;                                       // 0x75822e–0x75823e
  const rand = cmRand(g.seed ?? 0, P.id, dayNum(g.date), 0x758200);
  const mine = posGroup(P), nyRep = clubRepMem(g, toId);
  let told = false;                                                                // [esp+0x12]
  // 0x758244: mediets log (første post) – ikke porteret
  // ---- NY's trup
  const nyList = slots(g, toId);
  const nNy = s8(nyList.length);                                                  // 0x53c590(NY, 0, 0)
  const tNy = nyRep < 0x9c4 ? 20 : nyRep < 0x1482 ? 25 : nyRep >= 0x1c52 ? 32 : 30;
  const sameNy = s8(nyList.filter((q) => posGroup(q) === mine).length);           // 0x548150(NY, 0x5481a0(P))
  for (const T of nyList) {
    if (T === P) continue;
    if (daysJoined(g, T) <= sh(T, 'pressure') + 15) continue;                     // 0x75842c–0x758447
    const K = contractWith(T, toId);
    if (!K) continue;
    const same = posGroup(T) === mine;
    withFlagCtx(g, T, rand, () => {
      if (evOf(K) & 0x800 && same) {                                              // 0x758468–0x7584dc
        told = true;
        evClr(K, 0x800);
        cmFlagSet(K, 0x80000000);
        if (rand(sh(T, 'pressure')) === 0) evSet(K, 0x200);
        if (rand(sh(T, 'professionalism')) === 0) evSet(K, 0x80);
      }
      if (evOf(K) & 0x400 && nNy >= tNy) evClr(K, 0x400);                         // 0x7584e1–0x758500
      if (sameNy > 2 && !(evOf(K) & 0x400) && curRep(T) > 0x109a && same          // 0x758505–0x7585e6
        && (pRep > 0x128e || pRep - 0x5dc > nyRep) && sh(T, 'pressure') < 15 && sh(T, 'professionalism') < 15
        && sh(T, 'pressure') < sameNy + 4 && sh(T, 'ambition') < sameNy + 8) {
        const a = rand(sh(T, 'pressure')), b = rand(6);
        if (a < b) {
          told = true;
          const d = deserved(g, T, K);
          if (d === 1 || d === 2) cmFlagSet(K, 0x80000000); else evSet(K, 0x200);
        }
      }
      if (K.b45 & 0x20000000 && (pRep > 0x1482 || pRep - 0x4e2 > nyRep)) {       // 0x7585eb–0x75863e
        told = true;
        if (nNy > 0x28 || rand(sh(T, 'pressure')) !== 0) cmFlagClear(K, 0x20000000);
      }
    });
  }
  // 0x75865d–0x7586e2: stjernekøbet – bestyrelsesposten [0xb67a44] (NY·0x49) +8 +500 (1..10000) og historien 0x75b6e0(P, NY, 1, 1, 0)
  const story = g.cmSaleStory === 1;
  if (story && pWr > 0x186a && (pRep + 0x2ee > nyRep || pRep > 0x222e)) {
    const B = g.cmBoard?.rec[toId];
    if (B) { const v = s16(B.w8 + 500); B.w8 = v < 1 ? 1 : v > 10000 ? 10000 : v; }
    yield* cmSaleStoryGen(g, 0x75b6e0, P, toId, fromId, 1, null, rand);
  }
  if (told && pWr > 0x186a && pRep + 0x2ee > nyRep && sh(P, 'professionalism') > 10 && sh(P, 'loyalty') > 6 && rand(3) !== 0) {
    const T = storyPick(g, nyList, P, rand);                                      // 0x7587e4–0x7587fb: 0x75b6e0(P, NY, 2, 1, T)
    if (story && T) yield* cmSaleStoryGen(g, 0x75b6e0, P, toId, fromId, 2, T, rand);
  }
  told = false;
  // ---- GL's trup
  const GL = fromId !== undefined ? g.clubs[fromId] : undefined;
  if (!GL || !g.comps[GL.league] || g.leagues[GL.league]?.hidden) return;         // 0x758800–0x758828: [0xadadfc][+0x57]
  const glList = slots(g, GL.id);
  const nGl = s8(glList.length);
  const glRep = clubRepMem(g, GL.id);
  let t13: number, t17: number;
  if (SMALL.has(g.nations[GL.nation]?.name ?? '') || glRep < 0x1482) { t13 = 25; t17 = 45; }
  else if (glRep < 0x1c52) { t13 = 30; t17 = 45; } else { t13 = 35; t17 = 46; }
  const sameGl = s8(glList.filter((q) => posGroup(q) === mine).length);
  const starSale = pRep > 0x1e46 || pRep > s16(nyRep - 0x2ee);
  for (const T of glList) {
    if (T === P) continue;
    const K = contractWith(T, GL.id);
    if (!K) continue;
    const same = posGroup(T) === mine;
    withFlagCtx(g, T, rand, () => {
      let u = (K.b45 ? 3 : 0) + (evOf(K) ? 1 : 0) + (s8(K.b44) < -25 ? 1 : 0);     // 0x758929–0x75894f
      u = s8(u);
      let done = false;
      if (key && !(evOf(K) & 0x200) && !(evOf(K) & 0x800) && !(K.b45 & 0x80000000)   // 0x758953–0x758a51
        && (nGl < 0x28 || sameGl < 6) && !(same && sameGl >= 2) && starSale) {
        const a = rand(6);
        if (sh(T, 'ambition') + u > a + 10 && s8(K.b3d) > 0x19 && curRep(T) > 0x109a && rand(sh(T, 'professionalism')) < u + 5
          && rand(sh(T, 'pressure')) === 0) {
          cmFlagSet(K, pAge < 0x18 && pWr < 0x128e ? 0x40000000 : 0x20000000);
          told = true;
          done = true;
        }
      }
      if (!done && pAge > 0x17 && key && wouldAdmire(g, T, NY, P) && !same          // 0x758a56–0x758af7
        && rand(sh(T, 'professionalism')) < u + 5) {
        if (starSale) { cmFlagSet(K, 0x20000000); told = true; }
        else { const v = s8(K.b44) - 25; K.b44 = v > 100 ? 100 : v < -100 ? -100 : v; }
      }
      const tAge = ageOn(T.dob, g.date);
      if (tAge > 0x17 && !(evOf(K) & 0x400) && sh(T, 'ambition') > 15) {         // 0x758b0b–0x758b66
        const x = s8(rand(10) + 10);
        if (sh(T, 'determination') > x && sh(T, 'professionalism') > 10 && pRep > 0x109a && curRep(T) > 0x109a && nGl < t13) evSet(K, 0x400);
      }
      if ((nGl < t17 || sameGl < 2) && same && evOf(K) & 0x200) evClr(K, 0x200);  // 0x758b6b–0x758ba6
      let clr800 = sameGl < 2;                                                    // 0x758bab–0x758c00
      if (nGl < t17) {
        const a = rand(sh(P, 'pressure')), b = rand(10);
        if (a > b && same) clr800 = true;
      }
      if (clr800 && evOf(K) & 0x800) evClr(K, 0x800);
      if (((nGl < t17 && same) || sameGl < 2) && K.b45 & 0x80000000) cmFlagClear(K, 0x80000000);   // 0x758c05–0x758c3d
      if (evOf(K) & 0x400) {                                                      // 0x758c42–0x758c8e
        if (K.b45 & 0x80000000) cmFlagClear(K, 0x80000000);
        if (evOf(K) & 0x800) evClr(K, 0x800);
        if (evOf(K) & 0x200) evClr(K, 0x200);
      }
    });
  }
  // 0x758cb1: historien 0x75cfc0(GL, NY, P, T) – kun lodtrækningen
  if (told && pAge < 0x23 && P.ca > 100 && pWr > 0x186a && pRep + 0x2ee > glRep && sh(P, 'professionalism') > 10 && sh(P, 'loyalty') > 6
    && rand(3) !== 0) {
    const T = storyPick(g, glList, P, rand);                                      // 0x758db6–0x758dce: 0x75cfc0(GL, NY, P, T)
    if (g.cmSaleStory === 1 && T) yield* cmSaleStoryGen(g, 0x75cfc0, P, toId, GL.id, 0, T, rand);
  }
}
