// Originalens klub i krise (FinanceTable 0x59b9c0, månedens slutning @0x59c212–0x59c3b5): formuebåndet 0x5986b0 = −2 og rand(omdømme) >
// rand(20000) → nyheden Media 0x74ae60 (NewsItem 0x1790, tekst 0x74af60) og truppens spillere får klagen +0x45 0x400000 (vil sælges).
// Kun spil startet med modulet (g.cmFinCrisis – databaseuafhængig kontakt, nye spil). cmFinance.ts monthEndClub kalder.

import type { Club, GameState, Player } from './types';
import { ATTRS } from './attributes';
import { ageOn } from './dates';
import { addNews, squad } from './state';
import { cmContractOf, cmFlagSet, curRep, statusCode, withFlagCtx } from './cmPlayerData';
import { dislikesPerson, favoursPerson, managerStaff, personKey } from './cmRelations';
import { finCrisisNewsToMe } from './cmNewsScope';

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;
const sh = (p: Player, k: string) => s8(Math.round(p.attrs[ATTRS.indexOf(k as never)] || 10));

/** 0x74ae60(klub): NewsItem 0x1790 – p0 klubben, p1 omdømmet (+0x80), p2 rand(2) (læses ikke af teksten 0x74af60). Omdømme ≥ 9000 og
 *  divisionens +0x69 > 12 → alle (0x786780), ellers landet +0x53 (0x7863f0). Teksten: omdømme > 6750 0xa43560/0xa436fc, > 3250
 *  0xa43528/0xa43644, ellers 0xa43528/0xa43594 */
function crisisNews(g: GameState, c: Club, rep: number, rand: (n: number) => number): void {
  if (!c.league || c.nation === undefined) return;                             // 0x74ae7c: +0x53/+0x69/+0x57
  rand(2);                                                                      // 0x74aecf
  if (!finCrisisNewsToMe(g, c, rep)) return;
  const v = rep > 6750 ? 0 : rep > 3250 ? 1 : 2;
  addNews({ cat: 'finance', key: `cmfc.${v}`, params: { club: c.name }, link: { kind: 'club', id: c.id } });
}

/** 0x59c212–0x59c3b5: nyheden og truppens klager (klubbens 50 pladser +0xd7) */
export function cmFinCrisis(g: GameState, c: Club, rep: number, rand: (n: number) => number): void {
  crisisNews(g, c, rep, rand);
  const mgr = managerStaff(g, c.id), mk = personKey(mgr);
  for (const p of squad(c.id)) {
    const k = cmContractOf(p);                                                  // 0x4cf5f0(staff, klub)
    const st = statusCode(p);
    if (st === 7) continue;                                                     // 0x59c29d: +0x4f & 0xf0 = 0x70
    if ((k.b4e ?? 0) & 9) continue;                                             // 0x544520(staff, klub)
    const age = ageOn(p.dob, g.date), rc = curRep(p);
    let n: number;
    if (age < 21) n = 15;
    else if (age < 24) n = 13;
    else if (age > 32) n = 11;
    else {                                                                      // 0x59c2dd
      n = 10;
      if ((st === 1 || st === 2 || st === 3) && rc > 3250 && (rc < 4750 || rc < rep)) n = 5;
    }
    if (sh(p, 'ambition') > 15) {                                               // 0x59c313
      n += 21 - sh(p, 'loyalty');
      if (mk && dislikesPerson(p, mk)) n += 20 - sh(p, 'professionalism');            // 0x547840(manager, staff)
    }
    if (mk && favoursPerson(p, mk)) n += Math.trunc(sh(p, 'loyalty') * -0.5);         // 0x547810(manager, staff), _ftol
    if (rc > 5750 && sh(p, 'ambition') < 10) n -= 3;
    n -= sh(p, 'pressure');
    const a = rand(s16(n));
    if (a > rand(20)) withFlagCtx(g, p, rand, () => cmFlagSet(k, 0x400000));   // 0x59c3ad: 0x867700(0x400000, 0)
  }
}
