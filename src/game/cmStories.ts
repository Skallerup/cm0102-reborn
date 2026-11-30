// Mediets historier – TRIN 5e (1): udløseren i 0x5ce2d0 (0x5d0601–0x5d0b3d), der vælger historietypen til 0x72c1f0(staff, klub, type, 0, 0)
// (~/cm0102-engine/notes/media-morale.md, "Trin 5e"). INTET er koblet på spillet endnu: funktionen er ren (alle originalens læsninger kommer
// ind som StoryIn), så den kan kobles i contractDayPlayer's talrække, når kæden (cmMediaGame.ts) kan køre på spillets data med tilbageskrivning.
//
// Hvor i 0x5ce2d0: efter 0x5cfa64 (skade med +0x2c > 30 springer hele blokken over) og efter de tidligere historiegrene, der ikke er porteret –
// 0x5cfe6d (type 0x23), 0x5d0041–0x5d02b0 (unge under 22: 0x744240 type 0x2b) og 0x5d02b5–0x5d05fc (hver 30. dag: 0x744240 type 0x33) – som
// alle hopper hertil (0x5d0601), når de ikke skriver en historie; bagefter 0x5d0e27 (0x866f60 …) og R6 0x5d1119.
// 0x5d0b42 (de samme formtests fejler, eller ikke en spiller) er en anden gren (0x547810/0x589300/0x744240 type 0x2b) – ikke porteret: 'b42'.
const f32 = Math.fround;
const s8 = (v: number) => (v << 24) >> 24;

/** originalens læsninger (alt i hukommelsens skala) */
export interface StoryIn {
  /** staff +0x61 ≠ 0 (har en spillerpost) og staff +0x3d = 0xb (job: spiller) */
  post: boolean; player: boolean;
  /** [esp+0x27]: staff +0x39 ≠ kontraktens klub (lejet ud) */
  loan: boolean;
  /** kontraktens klub ([esp+0x1c]) findes og har en manager (+0xcf) */
  club: boolean; manager: boolean;
  /** kontrakt +0x3d og +0x3f (s8) */
  b3d: number; b3f: number;
  /** 0x62c400 (0 rask, 1, 2 skadet) */
  injury: number;
  /** [0xae2c90] (dag i året, s16) og staff-id */
  doy: number; id: number;
  /** 0x547770(klub, i dag): klubbens land er i sæson */
  inSeason: boolean;
  /** staff +0x5b Professionalism, +0x5a Pressure (s8) */
  prof: number; pres: number;
  /** 0x735840(staff): spilleren står i mediets log */
  inLog: () => boolean;
  /** [0xb74350]+0x10/+0x18 (6,8 når +0x18 = 0) */
  mean: number;
  /** PlayerStats 0x7c1e30(post, 6, art, 6,5): art 1 (kampe), 0x11 (karaktersnit), 2, 5 */
  s1: number; s11: number; s2: number; s5: number;
  /** 0x7c1950 (formen, s8) og 0x7c1a60 (seneste karakter, 6,5 uden) */
  form: number; last: number;
  /** klubtabellen [0xae2d14] + 6·klub + 4 (s8 – stemningen) */
  mood: number;
  /** spillerpost +0xb (nuværende omdømme) og klub +0x80 (s16) */
  repCur: number; clubRep: number;
  /** 0x8cca10(staff, 0): aftalt fremtidigt skifte */
  futureMove: () => boolean;
  /** 0x54cdb0(i dag, staff +0x3e): dage siden han kom til klubben */
  daysAt: number;
  /** [0xae2d0c] + 79·id + 0xa (u8) */
  staffState: number;
}

/** 0x5d0601–0x5d0b3d: historietypen til 0x72c1f0 (0 formkritik, 2 plads i truppen, 0xc aftalt skifte, 0xd selvtilfreds), null = ingen
 *  (0x5d0e23/0x5d0e27), 'b42' = grenen 0x5d0b42 (ikke porteret). rand = 0x90cfc0 i 0x5ce2d0's talrække. */
export function storyTrigger(i: StoryIn, rand: (n: number) => number): number | null | 'b42' {
  if (!i.post || i.loan) return null;                                           // 0x5d0601/0x5d060c → 0x5d0e23
  if (!i.club || !i.manager) return null;                                       // 0x5d0618/0x5d0624 → 0x5d0e27
  if (s8(i.b3d) <= 0x2d || i.injury === 2 || s8(i.b3f) <= 1) return null;      // 0x5d0632/0x5d0643/0x5d0650
  if ((i.doy + i.id) % 5 !== 3 || !i.inSeason) return null;                     // 0x5d065a (idiv) / 0x5d067d 0x547770
  if (rand(Math.trunc(s8(i.prof) / 2)) !== 0 && !i.inLog()) return null;        // 0x5d068d rand(+0x5b / 2), ellers 0x735840
  const M = f32(i.mean);                                                        // [esp+0x20]
  const A = f32(i.s1), F = f32(s8(i.form) * 0.2);                               // [esp+0x2c], [esp+0x58]
  const S2 = f32(i.s2), S5 = f32(i.s5), L = f32(i.last);                        // [esp+0x60], [esp+0x30], [esp+0x44]
  // 0x5d07e5: stemningen · 0,025, klippet til ±0,2 (float-konstanterne 0x96b028/0x96b024)
  const x = s8(i.mood) * 0.025;
  const K = x > 0.2 ? f32(0.2) : x < -0.2 ? f32(-0.2) : x;
  const R = f32(K + f32(i.s11));                                                // 0x5d082e: [esp+0x28] += K
  // 0x5d0832–0x5d08b5: formtestene (alle fejl → 0x5d0b42)
  if (!i.player || !(A > 1) || !(M - 0.35 > K + F) || !(S2 < 10) || !(S5 < 10) || !(S5 + S2 < 15) || s8(i.mood) >= 0) return 'b42';
  let trig = false;
  // 0x5d08c1: rand(5)
  if (M - 0.3 + rand(5) * 0.1 > R && rand(10) + 5 < A) trig = true;
  // 0x5d0918
  else if (M + 0.1 > R && M - 0.7 > F && rand(10) + 5 < A) trig = true;
  else {
    // 0x5d096a: min(F, R) mod omdømmet i klubben
    const mn = F < R ? F : R;
    if (!((i.repCur - i.clubRep) * (1 / 7000) + M + 0.1 > mn)) return null;
    if (!(M + 0.35 > R)) return null;
    if (!(rand(15) + 5 < A)) return null;
    if (L > 6) return null;
    trig = true;
  }
  if (!trig) return null;
  // 0x5d0a0d: aftalt skifte → rand(5): type 0xc
  if (i.futureMove() && M - rand(5) * 0.1 > F) return 0xc;
  // 0x5d0a6e: nyankommen (dage < 180 − Pressure) og rand(10) ≠ 0 → type 2
  if (i.daysAt < 0xb4 - s8(i.pres) && rand(10) !== 0) return 2;
  // 0x5d0ab5: type 0xd (rand(+0xa + 20) > rand(50)), ellers 0
  if (M + 0.3 > F && R > F + 0.3) {
    const a = rand((i.staffState & 0xff) + 0x14), b = rand(0x32);
    if (a > b) return 0xd;
  }
  return 0;
}
