// TRANSFER_MANAGER::build_exchange_offer_option 0x8c8860 (cm0102.exe 3.9.68) – computerens bytte-mulighed i svaret på et bud (ai_respond_to_bid
// 0x8c8090 @0x8c84a8, mellem kontant-muligheden 0x8c8740 og klausul-muligheden 0x8c8fd0). Kaldet (this = TRANSFER_MANAGER):
//   0x8c8860(køber, staff, buddet, &mulighed, &appel, P) – P = den pris, sælgeren regner med (asking price/rivalbud/buddet uden bytte, £).
// Gangen (0x8c8860–0x8c8fa0):
//   sælgeren = staffs kontrakt 0x4cf5a0; sælgerens trupplanpost [Shortlist_Manager +0xdc] + 9·klub: tilstanden +4 = 0 → 0 (ingen mulighed).
//   Køberens trupliste 0x541f90(køber, liste, 0) (højst 50). Et nyt bud 0x8e78f0(staff, køber, P): beløbet +0x1b = P, appel 50,
//   rammen B = ftol(1,1 · P).
//   For i = −1 … 24, så længe buddet har under 3 bytte-spillere: referencen R = staff selv (i = −1, kontraktens +0x4f >> 4 ≠ 7) eller
//   planens plads i (+0xf ≥ 0, ikke en af sælgerens egne: +0x39 ≠ sælger). Trupstatus s = kontraktens +0x4f >> 4 (i = −1) eller pladsens
//   (+0x24 >> 1) & 0xf. For j = −1 … 49:
//     j = −1: maske = 0x5b7d20(R's spillerdata), flag 0x4800 (s ∉ {2,3}: 0x4900), s ≠ 5: | 0x80 | {0x40, 0x50, 0x10, 0x30, 0x20}[0x5408c0(R,
//       sælger +0xcf)]; Rp = 0x6e2f20(R, data, 0, maske, flag, sælger, NULL, NULL, −1, …). Kandidaten K = R.
//     j ≥ 0: K = listen[j] (en rigtig person, med spillerdata og samme maske).
//     K: kontrakt 0x4cf5f0(K, R's kontraktklub), K +0x39 = køber, ikke på leje (0x4cf6d0), rækken [0xae2d0c] + 79·id +0xb & 0x30 = 0, kontrakttype
//     ≠ 5, udbudsprisen 0x4d1600(køber, 0, K, 0, 1, 1) ≤ B, ikke i andre bud (0x8c5cf0(K, 0, 0) / 0x8c5e40(K, &liste) / 0x8c5fc0(staff, 0) –
//     ellers kun dette bud: listen har netop ét, buddets +0x20), 0x8ce990(K, sælger, 0, 1) ≠ 0, viljen 0x846920(K, sælger, 1, 0, s, 0) ≥ 3,15,
//     Kp = 0x6e2f20(K, … flag med K's 0x5408c0); Kp ≠ 0, Rp ≠ 0 og Kp / Rp > 0,9 → appel + 20 (Kp > Rp) eller + 5 (højst 100); står K ikke
//     allerede i buddet: tilføj {K, 0, s}, B −= og beløbet −= 0x840d80(sælger, K, plads i, &ud, −1, 1) (beløbet ≥ 0) – og videre til næste i.
//   Svaret 1 (også uden bytte-spillere: så er muligheden kontant-buddet med appel 50).
// Med j = −1 er K = R (hos sælgeren eller en tredje klub, ikke køberen), så den gren bruges kun til masken og Rp; kandidaterne er køberens
// spillere, der har kontrakt med R's klub – R er en af sælgerens plan-mål, der spiller hos køberen.
// 0x6e2f20 er cmEuroRoleScorer (cmSquadPlanGame.ts – samme kald med hold NULL og manager NULL, dommeren sælgerens +0xcf); resten kører de
// oversatte funktioner i ønskelisternes hukommelse (SlMem).

import type { GameState } from './types';
import { G, getContract } from './cmMem';
import { contractForClub_4cf5f0 } from './cmContractWant';
import { slCall } from './cmShortlist';
import { buildSlMem, cmShortlistOn, refreshClub, shared, writeSlots, type SlMem } from './cmShortlistGame';
import { cmEuroRoleScorer, entryOf } from './cmSquadPlanGame';
import { clubSquadList } from './cmBTeam';
import { cmRand } from './cmPlayerData';
import type { SparseMem } from './cmMem';

/** bytte-muligheden: spillerne (spillets id'er, i rækkefølge), beløbet (£, +0x1b) og appellen */
export interface SwapOpt { swap: number[]; fee: number; appeal: number }

const LIST = 0x5e7f0600, OUT = 0x5e7f0620;
const SIDE = [0x40, 0x50, 0x10, 0x30, 0x20];
const dayNum = (iso: string) => Math.round(Date.parse(iso.slice(0, 10) + 'T00:00:00Z') / 86400000);

/** 0x8c8860 i hukommelsen S: `pid` = spilleren, der bydes på, `buyer` = køberen, `offerId` = buddets indeks (+0x20), `P` = prisen (£).
 *  null = svaret 0 (sælgerens trupplan uden tilstand) eller spilleren/klubben findes ikke i hukommelsen. */
export function swapOption_8c8860(S: SlMem, pid: number, buyer: number, offerId: number, P: number): SwapOpt | null {
  const { m, g } = S;
  const p = g.players[pid], tid = S.memOf.get(pid), bc = S.clubAdr(buyer) >>> 0;
  if (!p || tid === undefined || !bc) return null;
  const seller = p.loan?.from ?? p.club;
  if (!seller || !S.clubAdr(seller)) return null;
  const STAFF = m.u32(G.STAFF), CLUBS = m.u32(G.CLUBS);
  const stOf = (id: number) => (STAFF + 0x6e * id) >>> 0;
  const clubOfK = (k: number) => (k ? (CLUBS + 581 * m.s32(k + 4)) >>> 0 : 0);
  const target = stOf(tid);
  const sc = clubOfK(getContract(m, target));
  if (!sc) return null;
  S.M.setRand(cmRand(g.seed ?? 0, pid, buyer, dayNum(g.date), 0x8c8860));
  return shared(() => {
    const tk = contractForClub_4cf5f0(S.c, target, sc) >>> 0;
    const ent = (m.u32(S.slm + 0xdc) + 9 * m.s32(sc)) >>> 0;
    if (m.u8(ent + 4) === 0) return null;
    const slots = m.u32(ent);
    // køberens trupliste 0x541f90(køber, liste, 0): de 50 pladser (personer uden for hukommelsen = tomme)
    const sq = clubSquadList(g, buyer, 0).map((q) => { const id = S.memOf.get(q.id); return id === undefined ? 0 : stOf(id); });
    const tm = m.u32(0xde1f54) >>> 0, cm = m.u32(G.CM) >>> 0, judge = m.u32(sc + 0xcf) >>> 0;
    const score = cmEuroRoleScorer(g, seller);
    const scoreOf = (st: number, mask: number, flags: number) => { const q = S.byMem.get(m.s32(st)); return q ? score(q, mask, flags) | 0 : 0; };
    const side = (st: number, flags: number, prev: number) => {
      const r = (slCall(S.c, 0x5408c0, 0, st, judge) << 24) >> 24;
      return r >= 0 && r <= 4 ? flags | SIDE[r] : prev;   // (0x8c8b15: ja → ebp uændret)
    };
    const swap: number[] = [];
    let fee = P | 0, appeal = 50, budget = Math.trunc(P * 1.1);
    // rammens felter lever fra plads til plads (originalens stak)
    let mask = 0, refScore = 0, flags = 0, ebp = 0, status = 0;
    slCall(S.c, 0x68d020, LIST);
    for (let i = -1; i < 25 && swap.length < 3; i++) {
      let ref: number;
      if (i !== -1) {
        const sid = m.s32(slots + 0x25 * i + 0xf);
        if (sid <= -1) continue;
        ref = stOf(sid);
        if ((m.u32(ref + 0x39) >>> 0) === sc) continue;
      } else {
        if ((m.u8(tk + 0x4f) & 0xf0) === 0x70) continue;
        ref = target;
      }
      const rcl = clubOfK(getContract(m, ref));
      const rk = contractForClub_4cf5f0(S.c, ref, rcl) >>> 0;
      for (let j = -1; j < 50; j++) {
        let cand: number;
        if (j === -1) {
          const pd = m.u32(ref + 0x61);
          if (!pd) continue;
          mask = slCall(S.c, 0x5b7d20, 0, pd) | 0;
          flags = 0x4800;
          status = i === -1 ? m.u8(rk + 0x4f) >> 4 : (m.u8(slots + 0x25 * i + 0x24) >> 1) & 0xf;
          if (status !== 2 && status !== 3) flags = 0x4900;
          if (status !== 5) { flags |= 0x80; ebp = side(ref, flags, ebp); } else ebp = flags;
          refScore = scoreOf(ref, mask, ebp);
          cand = ref;
        } else {
          cand = sq[j] ?? 0;
          if (!cand || m.s32(cand) >= m.s32(0xae2364)) continue;
          const pd = m.u32(cand + 0x61);
          if (!pd || ((slCall(S.c, 0x5b7d20, 0, pd) ^ mask) & 0xffff) !== 0) continue;
        }
        const k = contractForClub_4cf5f0(S.c, cand, clubOfK(getContract(m, ref))) >>> 0;
        if (!k || (m.u32(cand + 0x39) >>> 0) !== bc) continue;
        if (slCall(S.c, 0x4cf6d0, cm, cand)) continue;
        if (m.u8(m.u32(0xae2d0c) + 79 * m.s32(cand) + 0xb) & 0x30) continue;
        if ((m.u8(k + 0x35) & 0x3f) === 5) continue;
        if ((slCall(S.c, 0x4d1600, cm, bc, 0, cand, 0, 1, 1) | 0) > budget) continue;
        slCall(S.c, 0x68d080, LIST);
        if (slCall(S.c, 0x8c5cf0, tm, cand, 0, 0) || slCall(S.c, 0x8c5e40, tm, cand, LIST) || slCall(S.c, 0x8c5fc0, tm, target, 0)) {
          if (m.u16(LIST) !== 1 || m.s32(m.u32(m.u32(LIST + 2))) !== offerId) continue;
        }
        if (!slCall(S.c, 0x8ce990, tm, cand, sc, 0, 1)) continue;
        if (slCall(S.c, 0x846920, S.slm, cand, sc, 1, 0, status, 0) < 3.15) continue;
        if (status !== 5) { flags |= 0x80; ebp = side(cand, flags, ebp); } else ebp = flags;
        const cs = scoreOf(cand, mask, ebp);
        if (!cs || !refScore || !(cs / refScore > 0.9)) continue;
        appeal = Math.min(100, appeal + (cs > refScore ? 20 : 5));
        const q = S.byMem.get(m.s32(cand));
        if (!q || swap.includes(q.id)) continue;
        swap.push(q.id);
        m.w32(OUT, 0);
        const v = slCall(S.c, 0x840d80, S.slm, sc, cand, (slots + 0x25 * i) >>> 0, OUT, -1, 1) | 0;
        budget -= v; fee -= v;
        if (fee < 0) fee = 0;
        break;
      }
    }
    return { swap, fee, appeal };
  }, S);
}

/** 0x8c8860 for menneskets bud (og ferien) i en hukommelse til lejligheden – som cmReviewNow. null uden ønskelisterne (ældre spil/vitest). */
export function cmSwapOptionNow(g: GameState, pid: number, buyer: number, offerId: number, P: number): SwapOpt | null {
  if (!cmShortlistOn(g)) return null;
  const S = buildSlMem(g);
  try {
    // hukommelsen til lejligheden: sælgerens og køberens klub og sælgerens trupplan fra spillet (som cmReviewNow). I dagens ønskeliste-
    // hukommelse (cmShortlistGame.ts' swapOpt) er S den levende tilstand – dér skrev writeSlots spillets ældre pladstæller (+8, e.counter)
    // over dagens, og readSlots tog den med tilbage (fingeraftrykket flyttede sig fra 15/7 uden en eneste bytte-spiller)
    const p = g.players[pid], seller = p ? p.loan?.from ?? p.club : 0;
    if (seller && S.clubAdr(seller)) { refreshClub(S, seller); refreshClub(S, buyer); if (g.cmPlan?.[seller]) writeSlots(S, seller, entryOf(g, seller), true); }
    return swapOption_8c8860(S, pid, buyer, offerId, P);
  } finally { (S.m as SparseMem).release(); }
}
