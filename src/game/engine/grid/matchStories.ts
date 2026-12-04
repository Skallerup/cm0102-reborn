// init_matchs historieposter 0x6b8d2c–0x6b9745 (cm0102.exe 3.9.68; noten ~/cm0102-engine/notes/6b74a0-match-stories.md): før afsparkets
// rand(2) (0x6b974d) gennemgår init_match begge holds 20 kampspillere og lægger "historier" i listen engine+0x478e (0x68d020/0x68d0d0),
// som efterkampsfunktionen 0x6b74a0 bruger (fx "dårlig dag"-klagen 0x40000). Tallene trækkes af kampens talrække (0x90cfc0) i præcis
// denne rækkefølge: pr. spiller evt. rand(30) (blok 1, 0x6b9120), ALTID rand(7) (blok 2, 0x6b918f), evt. rand(15)/rand(+0xb)/rand(klub +0x80),
// evt. rand(t) (blok 3, 0x6b940a), ALTID rand(Temperament) (blok 4, 0x6b95f1), evt. rand(200)/rand(4).
// Ren funktion af inddata: låsetrinet (scripts/lockstep.ts, sporets RC/RS/R/CL-linjer) og spillet bygger dem hver for sig.

const s8 = (v: number) => (v << 24) >> 24;
const s16 = (v: number) => (v << 16) >> 16;

/** én kampspiller (slot = MATCH_PLAYER, staff = slot+0x69, spillerposten = staff+0x61 = slot+0x6d) */
export interface StoryPlayer {
  /** staff-id (+0) – postens +0 */
  staff: number;
  /** spillerposten (bytes; null = ingen spillerpost → spilleren springes over) */
  rec: ArrayLike<number> | null;
  /** staffposten: +0x18 alder, +0x22 landskampe, +0x3d job, +0x57 Ambition, +0x5a Pressure, +0x5b Professionalism, +0x5d Temperament */
  st: ArrayLike<number>;
  /** kontrakten 0x4cf5f0(staff, klub) (null = ingen): +0x40 (0x8676f0), +0x45 (dword), +0x3f (byte) */
  contract: { w40: number; w45: number; b3f: number } | null;
  /** slot +0x1bc (0x717400, word) og 0x717450 (angrebspositionsordet) */
  a: number; b: number;
  /** 0x54cdb0(i dag, staff +0x3e/+0x42): dage siden han kom til klubben */
  daysAt: number;
  /** 0x547d60(staff, klub): klubben er blandt hans yndlingsklubber */
  favClub: boolean;
  /** 0x547810(staff, klub +0xcf): spilleren er blandt MANAGERENS yndlingspersoner (managerens +0x65 +0x1c..+0x24; false uden manager) */
  favMgr: boolean;
  /** PlayerStats 0x7c1e30([0xb74350], post, 6, art, 6,5): art 1 og 0x11 (kun læst for A < 23 / A > 32) */
  stat: (art: number) => number;
}

export interface StorySide {
  /** 0x53b900(klub) ≠ 0 (landshold) eller klub +0x53 = 0 → hele siden springes over (0x6b9736) */
  skip: boolean;
  /** klub +0x80 (omdømmet, s16) */
  rep: number;
  /** de 20 pladser (engine+0x4796 + side·20·0x1be); null = slot +0x19 < 0 */
  slots: (StoryPlayer | null)[];
}

export interface StoryInput {
  sides: [StorySide, StorySide];
  /** [0xb74350]+0x18 ≠ 0 ? +0x10/+0x18 : 6,8 (karaktersnittet) */
  mean: number;
  /** fixture +0x40 ≠ 0 */
  fx40: boolean;
}

/** posten (0x19 bytes): +0 staff, +4 klub (her siden), +8 dword, +0xd side, +0x13 type – +0xc (anførerpladsen 0x897590) udelades */
export interface StoryPost { staff: number; side: 0 | 1; b8: number; type: number; slot: number }

/** 0x6b8d2c–0x6b9745 (globale betingelser 0x6b8d32–0x6b8d95 afgøres af den, der kalder: null-input = ingen løkke) */
export function initMatchStories(inp: StoryInput, rand: (n: number) => number): StoryPost[] {
  const out: StoryPost[] = [];
  for (const side of [0, 1] as const) {
    const S = inp.sides[side];
    if (S.skip) continue;
    const clubRep = s16(S.rep);
    for (let i = 0; i < 20; i++) {
      const q = S.slots[i];
      if (!q || !q.rec) continue;
      const K = q.contract;
      if (!K) continue;
      const r = q.rec, st = q.st;
      const rb = (o: number) => s8(r[o]);
      const rw = (o: number) => s16((r[o] & 0xff) | ((r[o + 1] & 0xff) << 8));
      const age = s8(st[0x18]), caps = s8(st[0x22]), job = s8(st[0x3d]);
      const amb = s8(st[0x57]), pres = s8(st[0x5a]), prof = s8(st[0x5b]), temp = s8(st[0x5d]);
      const pos = posGroupRec(r) & 0xffff, a = q.a & 0xffff, b = q.b & 0xffff, cf = K.w40 | 0, k45 = K.w45 | 0;
      const post = (b8: number, type: number) => out.push({ staff: q.staff, side, b8, type, slot: i });
      // ---- blok 1 (0x6b8e6a–0x6b917a): type 0x13
      block1: {
        if ((cf & 0x40 || k45 & 0x2000000) && pos !== 0) {
          if ((b & pos) === b || (a & pos) !== a) { post(0, 0x13); break block1; }
        }
        if (job === 12 || pos === 0 || (b & pos) === b || (a & pos) === a) break block1;
        const k = pos === 1 ? 6 : rb(0x11) < 10 && rb(0x12) < 10 ? 2 : -1;
        const rep = rw(0xb);
        if (rep <= 3250) break block1;
        if (rep <= 7500 && s16(rep + 25 * (amb + 20 * k)) <= clubRep) break block1;
        if (prof >= 15 || amb <= 5 || temp + prof >= 25) break block1;
        let s = k === 6 ? 25 : k === 2 ? 5 : 0;
        s += prof === 1 ? 20 : prof < 6 ? 10 : 5;
        s -= 5;                                                                   // 0x6b9053: (pos | 4) ≠ 0 altid
        if (amb === 1) s -= 3; else if (amb < 6) s -= 1;
        if (rep > 6250) s += amb > 15 && prof < 6 ? 5 : 3;
        if (pres > 10 && age < 24 && amb > 15) s += 5;
        if (pres === 1) s -= 10; else if (pres < 6) s -= 5;
        if (k45 !== 0) s += 5; else if (cf !== 0) s += 1; else s -= 3;
        if (cf & 0x40) s += 5;
        if (q.favClub) s -= 3;
        if (q.favMgr) s -= 5;
        s = s16(s);
        if (s > 5 && s > rand(30)) post(0x40, 0x13);
      }
      // ---- blok 2 (0x6b917a–0x6b92be): type 0x1e – r2 = slot +0x6d = spillerposten
      {
        const r7 = rand(7);
        if (rb(0x2f) > r7 + 6 && rw(0xb) > 3750 && prof < 7 && prof < rand(15)) {
          const x = rand(rw(0xb)), y = rand(clubRep);
          if (x > y && k45 & 0x2f7a0b) post(k45, 0x1e);
        }
      }
      // ---- blok 3 (0x6b92be–0x6b95ec): justeret alder A og type 5/4
      let A = age;
      if (rb(0xf) === 20) A = s8(A - 2); else if (rb(0x11) === 20) A = s8(A - 1); else if (rb(0x15) === 20 || rb(0x14) === 20) A = s8(A + 1);
      if (rb(0xf) !== 20 && rb(0x3c) > 15) A = s8(A - 2); else if (rb(0x3c) > 10) A = s8(A - 1); else if (rb(0xf) !== 20 && rb(0x3c) < 6) A = s8(A + 1);
      if (A < 23) {
        const f1 = Math.fround(q.stat(1)), f2 = Math.fround(q.stat(0x11));
        let t = s8(prof + pres + age - 30);
        if (t < 4) t = 4;
        else if (A < 18 && t > 25) t = rb(0x3c) < 10 ? s8(25 - rb(0x3c)) : 25;
        if (caps === 0 && rw(0xb) < 7000 && clubRep > 3250 && t < f1 && inp.fx40 && rand(t) === 0 && f2 < inp.mean) post(k45, 5);
      } else if (A > 32) {
        const f1 = Math.fround(q.stat(1)), f2 = Math.fround(q.stat(0x11));
        if (f1 > 2.0 && inp.mean - 1 + Math.min(f1 * 0.1, 1.0) > f2) post(k45, 4);
      }
      // ---- blok 4 (0x6b95ec–0x6b9716): type 6
      if (rand(temp) === 0 && rb(0x25) > 15 && q.daysAt > rand(200) + 50 && A > 23 && s8(K.b3f) > rand(4) + 2) post(k45, 6);
    }
  }
  return out;
}

/** 0x5481a0(staff) af spillerposten (+0xf..+0x15 positionerne, +0x17..+0x19 siderne) – samme som cmFutureMore.ts posGroup */
export function posGroupRec(r: ArrayLike<number>): number {
  const b = (o: number) => s8(r[o]);
  if (b(0xf) === 20) return 1;
  const sw = b(0x10), d = b(0x11), dm = b(0x12), m = b(0x13), am = b(0x14), f = b(0x15), L = b(0x17), C = b(0x18), R = b(0x19);
  let v = 0;
  if (C === 20) v = R > 10 ? 0x180 : 0x80;
  if (L === 20) { v |= 0x800; if (R > 10) v |= 0x400; }
  if (R === 20) v |= 0x700;
  if (sw === 20) v |= 2;
  if (d === 20) v |= 4;
  if (dm === 20) v |= 0x18;
  if (m === 20) v |= 0x38;
  if (am === 20) v |= 0x30;
  if (f === 20) { v |= 0x40; if (am !== f && m !== f && dm !== f && d !== f && sw !== f) v |= 0x700; }
  if (v) return v;
  if (sw >= 15) return 2;
  if (d >= 15) return 4;
  if (dm >= 15) return 0x18;
  if (m >= 15) return 0x38;
  if (am >= 15) return 0x30;
  if (f >= 15) return am === 20 || m === 20 || dm === 20 || d === 20 || sw === 20 ? 0x40 : 0x740;
  return 0x10;
}
